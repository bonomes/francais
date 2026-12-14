-- Enregistrements de voix (14-12-2026).
-- Principe : l'élève s'enregistre dans son navigateur (gratuit, rien n'est envoyé). Un élève ABONNÉ, dont le parent a signé le consentement,
-- peut envoyer ses enregistrements à son professeur. Une seule mémoire « à vérifier » à la fois (verrou). Le professeur classe chaque phrase :
-- très bon / bon  -> l'audio est supprimé aussitôt ; passable / à revoir -> l'audio est gardé jusqu'au prochain cours, puis « clos » (supprimé) par le professeur.
-- Sécurité : l'audio de l'élève n'est lisible que par SON professeur (jamais dans l'entraide). Suppression automatique de sécurité après 30 jours.
-- Volume : ~30 à 60 Ko par phrase de 5 s, stocké en base64 dans la colonne audio (limite de 400 000 caractères par phrase). Aucune politique côté client : tout passe par des RPC.

alter table public.eleves
  add column if not exists consentement_voix boolean,
  add column if not exists consentement_voix_le timestamptz;

create table if not exists public.enregistrements_voix (
  id uuid primary key default gen_random_uuid(),
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  enseignant_id uuid not null references public.enseignants(id),
  memoire_id text not null,
  phrase_id text not null,
  mime text not null,
  duree_ms integer not null,
  audio text,                                   -- base64 ; NULL = supprimé (classé « bon », clos, expiré ou retiré)
  cree_le timestamptz not null default now(),
  expire_le timestamptz not null default now() + interval '30 days',
  verdict text check (verdict in ('tres_bon', 'bon', 'passable', 'a_revoir')),
  classe_le timestamptz,
  unique (eleve_id, memoire_id, phrase_id)
);
create index if not exists enregistrements_voix_ens_idx on public.enregistrements_voix (enseignant_id) where audio is not null;
create index if not exists enregistrements_voix_eleve_idx on public.enregistrements_voix (eleve_id);

alter table public.enregistrements_voix enable row level security;      -- aucune politique : accès par RPC seulement
revoke all on public.enregistrements_voix from anon, authenticated;

-- Suppression de sécurité (appelée au début des lectures ; aucune tâche planifiée nécessaire)
create or replace function public._purger_voix()
returns void language sql security definer set search_path = public as $$
  update public.enregistrements_voix set audio = null where audio is not null and expire_le < now();
$$;
revoke all on function public._purger_voix() from public, anon, authenticated;

-- ===== Côté élève =====
create or replace function public.lire_enregistrements_eleve(p_eleve_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare cons boolean; a public.abonnements_enseignant%rowtype; abonne boolean := false; liste jsonb; verrou text;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  perform public._purger_voix();
  select consentement_voix into cons from public.eleves where id = p_eleve_id;
  select * into a from public.abonnements_enseignant where eleve_id = p_eleve_id;
  if found and a.valide_jusqu_au >= current_date then abonne := true; end if;
  select coalesce(jsonb_agg(jsonb_build_object('memoire_id', memoire_id, 'phrase_id', phrase_id, 'duree_ms', duree_ms,
           'verdict', verdict, 'a_audio', audio is not null, 'cree_le', cree_le, 'classe_le', classe_le) order by cree_le), '[]'::jsonb)
    into liste from public.enregistrements_voix where eleve_id = p_eleve_id;
  select memoire_id into verrou from public.enregistrements_voix where eleve_id = p_eleve_id and audio is not null order by cree_le limit 1;
  return jsonb_build_object('ok', true, 'abonne', abonne, 'consentement', cons is true, 'enregistrements', liste, 'verrou', verrou);
end $$;

create or replace function public.envoyer_enregistrement_voix(p_eleve_id uuid, p_memoire_id text, p_phrase_id text, p_mime text, p_duree_ms integer, p_audio text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare a public.abonnements_enseignant%rowtype; cons boolean; autre text;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  if p_memoire_id is null or p_phrase_id is null or length(p_memoire_id) > 60 or length(p_phrase_id) > 80
     or p_mime is null or p_mime not like 'audio/%' or length(p_mime) > 80
     or p_duree_ms is null or p_duree_ms < 200 or p_duree_ms > 30000
     or p_audio is null or length(p_audio) < 100 or length(p_audio) > 400000 then
    return jsonb_build_object('ok', false, 'raison', 'invalide');
  end if;
  perform public._purger_voix();
  select * into a from public.abonnements_enseignant where eleve_id = p_eleve_id;
  if not found then return jsonb_build_object('ok', false, 'raison', 'pas_abonne'); end if;
  if a.valide_jusqu_au < current_date then return jsonb_build_object('ok', false, 'raison', 'expire'); end if;
  select consentement_voix into cons from public.eleves where id = p_eleve_id;
  if cons is not true then return jsonb_build_object('ok', false, 'raison', 'pas_de_consentement'); end if;
  -- verrou : une seule mémoire à vérifier à la fois
  select memoire_id into autre from public.enregistrements_voix
   where eleve_id = p_eleve_id and audio is not null and memoire_id <> p_memoire_id limit 1;
  if autre is not null then return jsonb_build_object('ok', false, 'raison', 'verrou', 'memoire_id', autre); end if;

  insert into public.enregistrements_voix (eleve_id, enseignant_id, memoire_id, phrase_id, mime, duree_ms, audio)
  values (p_eleve_id, a.enseignant_id, p_memoire_id, p_phrase_id, p_mime, p_duree_ms, p_audio)
  on conflict (eleve_id, memoire_id, phrase_id)
  do update set enseignant_id = excluded.enseignant_id, mime = excluded.mime, duree_ms = excluded.duree_ms, audio = excluded.audio,
                cree_le = now(), expire_le = now() + interval '30 days', verdict = null, classe_le = null;
  return jsonb_build_object('ok', true);
end $$;

-- L'élève (ou son parent, depuis le compte) retire son consentement : tout est supprimé
create or replace function public.retirer_consentement_voix(p_eleve_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.eleves set consentement_voix = false, consentement_voix_le = now() where id = p_eleve_id;
  update public.enregistrements_voix set audio = null where eleve_id = p_eleve_id;
  return jsonb_build_object('ok', true);
end $$;

-- ===== Côté professeur =====
-- Le professeur note que le document de consentement a été signé (ou le retire : l'audio de l'élève est alors supprimé)
create or replace function public.definir_consentement_voix(p_eleve_id uuid, p_consentement boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant();
begin
  if ens is null or p_consentement is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  if not exists (select 1 from public.abonnements_enseignant where eleve_id = p_eleve_id and enseignant_id = ens) then
    return jsonb_build_object('ok', false, 'raison', 'interdit');
  end if;
  update public.eleves set consentement_voix = p_consentement, consentement_voix_le = now() where id = p_eleve_id;
  if not p_consentement then update public.enregistrements_voix set audio = null where eleve_id = p_eleve_id; end if;
  return jsonb_build_object('ok', true, 'consentement', p_consentement);
end $$;

create or replace function public.lire_consentements_voix()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); r jsonb;
begin
  if ens is null then return '[]'::jsonb; end if;
  select coalesce(jsonb_agg(jsonb_build_object('eleve_id', e.id, 'prenom', e.prenom, 'consentement', e.consentement_voix is true,
           'consentement_le', e.consentement_voix_le) order by e.prenom), '[]'::jsonb) into r
    from public.abonnements_enseignant a join public.eleves e on e.id = a.eleve_id where a.enseignant_id = ens;
  return r;
end $$;

-- Enregistrements à vérifier ou à retravailler de SES élèves (sans l'audio : il se charge à la demande)
create or replace function public.lire_enregistrements_enseignant()
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); r jsonb;
begin
  if ens is null then return '[]'::jsonb; end if;
  perform public._purger_voix();
  select coalesce(jsonb_agg(jsonb_build_object('id', v.id, 'eleve_id', v.eleve_id, 'prenom', e.prenom, 'memoire_id', v.memoire_id, 'phrase_id', v.phrase_id,
           'duree_ms', v.duree_ms, 'verdict', v.verdict, 'cree_le', v.cree_le, 'expire_le', v.expire_le) order by e.prenom, v.memoire_id, v.cree_le), '[]'::jsonb) into r
    from public.enregistrements_voix v join public.eleves e on e.id = v.eleve_id
   where v.enseignant_id = ens and v.audio is not null;
  return r;
end $$;

create or replace function public.lire_audio_enregistrement(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); v public.enregistrements_voix%rowtype;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  select * into v from public.enregistrements_voix where id = p_id and enseignant_id = ens and audio is not null and expire_le >= now();
  if not found then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  return jsonb_build_object('ok', true, 'mime', v.mime, 'audio', v.audio);
end $$;

-- Classer une phrase. très bon / bon : l'audio est supprimé tout de suite. passable / à revoir : gardé jusqu'à ce que le professeur le « clôture ».
create or replace function public.classer_enregistrement(p_id uuid, p_verdict text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null or p_verdict not in ('tres_bon', 'bon', 'passable', 'a_revoir') then return jsonb_build_object('ok', false, 'raison', 'invalide'); end if;
  update public.enregistrements_voix
     set verdict = p_verdict, classe_le = now(), audio = case when p_verdict in ('tres_bon', 'bon') then null else audio end
   where id = p_id and enseignant_id = ens and audio is not null;
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- Clôturer (après le travail fait en cours) : supprime l'audio d'une phrase « passable » ou « à revoir » et déverrouille l'élève quand il n'en reste plus
create or replace function public.clore_enregistrement(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.enregistrements_voix set audio = null
   where id = p_id and enseignant_id = ens and verdict in ('passable', 'a_revoir') and audio is not null;
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  return jsonb_build_object('ok', true);
end $$;

do $$ declare f text; begin
  foreach f in array array[
    'lire_enregistrements_eleve(uuid)', 'envoyer_enregistrement_voix(uuid, text, text, text, integer, text)', 'retirer_consentement_voix(uuid)',
    'definir_consentement_voix(uuid, boolean)', 'lire_consentements_voix()', 'lire_enregistrements_enseignant()',
    'lire_audio_enregistrement(uuid)', 'classer_enregistrement(uuid, text)', 'clore_enregistrement(uuid)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
