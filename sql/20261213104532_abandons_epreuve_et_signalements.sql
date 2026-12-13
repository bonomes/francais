-- Abandons de l'épreuve (journal, jamais écrasé) et signalements d'erreur (élèves avec assistance active).
-- Appliquée le 13-12-2026 (migration « abandons_epreuve_et_signalements »). Reconstruite d'après les appels de progression.js et professeur.js.
create table if not exists public.abandons_epreuve (
  id uuid primary key default gen_random_uuid(),
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  epreuve_id text not null,
  motif text not null default 'quitter' check (motif in ('quitter','fermeture')),
  repondues int not null default 0,
  total int not null default 0,
  resultats jsonb not null default '[]'::jsonb,
  cree_le timestamptz not null default now()
);
create index if not exists abandons_epreuve_eleve_idx on public.abandons_epreuve (eleve_id, cree_le desc);
alter table public.abandons_epreuve enable row level security;

create table if not exists public.signalements (
  id uuid primary key default gen_random_uuid(),
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  enseignant_id uuid not null,
  epreuve_id text not null,
  cle text,
  type text not null default 'autre' check (type in ('reponse','enregistrement','autre')),
  question text,
  reponse text,
  attendu text,
  message text,
  langue text,
  statut text not null default 'en_attente' check (statut in ('en_attente','traite')),
  note_prof text,
  cree_le timestamptz not null default now(),
  traite_le timestamptz
);
create index if not exists signalements_ens_idx on public.signalements (enseignant_id, statut, cree_le);
create index if not exists signalements_eleve_jour_idx on public.signalements (eleve_id, cree_le desc);
alter table public.signalements enable row level security;

-- ABANDON : compte seulement l'élève du compte connecté. Anti-inondation : 50 par jour au plus.
create or replace function public.enregistrer_abandon_epreuve(
  p_eleve_id uuid, p_epreuve_id text, p_motif text, p_repondues int, p_total int, p_resultats jsonb)
returns boolean language plpgsql security definer set search_path to 'public' as $$
declare res jsonb := coalesce(p_resultats, '[]'::jsonb);
begin
  if not public._eleve_du_compte(p_eleve_id) then return false; end if;
  if coalesce(btrim(p_epreuve_id), '') = '' then return false; end if;
  if (select count(*) from public.abandons_epreuve where eleve_id = p_eleve_id and cree_le > now() - interval '1 day') >= 50 then return false; end if;
  if jsonb_typeof(res) <> 'array' or octet_length(res::text) > 60000 then res := '[]'::jsonb; end if;
  insert into public.abandons_epreuve (eleve_id, epreuve_id, motif, repondues, total, resultats)
  values (p_eleve_id, left(p_epreuve_id, 100), case when p_motif = 'fermeture' then 'fermeture' else 'quitter' end,
          greatest(0, least(coalesce(p_repondues, 0), 1000)), greatest(0, least(coalesce(p_total, 0), 1000)), res);
  return true;
end $$;

-- LECTURE DES ABANDONS (fiche élève du professeur lié)
create or replace function public.lire_abandons_enseignant(p_eleve_id uuid)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare ens uuid := public._enseignant_courant();
begin
  if ens is null or not public._eleve_lie_a(p_eleve_id, ens) then return jsonb_build_object('nombre', 0, 'derniers', '[]'::jsonb); end if;
  return jsonb_build_object(
    'nombre', (select count(*) from public.abandons_epreuve where eleve_id = p_eleve_id),
    'derniers', coalesce((select jsonb_agg(jsonb_build_object('cree_le', x.cree_le, 'motif', x.motif, 'repondues', x.repondues, 'total', x.total, 'epreuve_id', x.epreuve_id) order by x.cree_le desc)
                          from (select * from public.abandons_epreuve where eleve_id = p_eleve_id order by cree_le desc limit 5) x), '[]'::jsonb));
end $$;

-- SIGNALEMENT : assistance active exigée, 10 par jour et par élève, adressé au professeur de l'abonnement.
create or replace function public.envoyer_signalement(
  p_eleve_id uuid, p_epreuve_id text, p_cle text, p_type text, p_question text,
  p_reponse text, p_attendu text, p_message text, p_langue text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare a public.abonnements_enseignant%rowtype;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'erreur'); end if;
  if coalesce(btrim(p_epreuve_id), '') = '' then return jsonb_build_object('ok', false, 'raison', 'erreur'); end if;
  select * into a from public.abonnements_enseignant where eleve_id = p_eleve_id;
  if not found then return jsonb_build_object('ok', false, 'raison', 'pas_abonne'); end if;
  if a.valide_jusqu_au < current_date then return jsonb_build_object('ok', false, 'raison', 'expire'); end if;
  if (select count(*) from public.signalements where eleve_id = p_eleve_id and cree_le > now() - interval '1 day') >= 10 then
    return jsonb_build_object('ok', false, 'raison', 'limite');
  end if;
  insert into public.signalements (eleve_id, enseignant_id, epreuve_id, cle, type, question, reponse, attendu, message, langue)
  values (p_eleve_id, a.enseignant_id, left(p_epreuve_id, 100), left(p_cle, 100),
          case when p_type in ('reponse','enregistrement') then p_type else 'autre' end,
          left(p_question, 1000), left(p_reponse, 1000), left(p_attendu, 1000), left(p_message, 1000), left(p_langue, 20));
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.lire_signalements_enseignant()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare ens uuid := public._enseignant_courant();
begin
  if ens is null then return '[]'::jsonb; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', s.id, 'eleve_id', s.eleve_id, 'prenom', v.prenom, 'epreuve_id', s.epreuve_id, 'cle', s.cle,
             'type', s.type, 'question', s.question, 'reponse', s.reponse, 'attendu', s.attendu, 'message', s.message,
             'langue', s.langue, 'cree_le', s.cree_le) order by s.cree_le)
    from public.signalements s join public.eleves v on v.id = s.eleve_id
    where s.enseignant_id = ens and s.statut = 'en_attente'), '[]'::jsonb);
end $$;

create or replace function public.traiter_signalement(p_id uuid, p_note text)
returns boolean language plpgsql security definer set search_path to 'public' as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return false; end if;
  update public.signalements set statut = 'traite', traite_le = now(),
         note_prof = left(nullif(btrim(coalesce(p_note, '')), ''), 300)
   where id = p_id and enseignant_id = ens and statut = 'en_attente';
  get diagnostics n = row_count;
  return n = 1;
end $$;

-- DROITS : comptes connectés seulement.
revoke all on function public.enregistrer_abandon_epreuve(uuid, text, text, int, int, jsonb) from public, anon;
revoke all on function public.lire_abandons_enseignant(uuid) from public, anon;
revoke all on function public.envoyer_signalement(uuid, text, text, text, text, text, text, text, text) from public, anon;
revoke all on function public.lire_signalements_enseignant() from public, anon;
revoke all on function public.traiter_signalement(uuid, text) from public, anon;
grant execute on function public.enregistrer_abandon_epreuve(uuid, text, text, int, int, jsonb) to authenticated;
grant execute on function public.lire_abandons_enseignant(uuid) to authenticated;
grant execute on function public.envoyer_signalement(uuid, text, text, text, text, text, text, text, text) to authenticated;
grant execute on function public.lire_signalements_enseignant() to authenticated;
grant execute on function public.traiter_signalement(uuid, text) to authenticated;
