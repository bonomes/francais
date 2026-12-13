-- Entraide entre professeurs (13-12-2026). Accord de l'élève, pot commun, prise en charge, validation par un autre professeur.

alter table public.eleves
  add column if not exists partage_entraide boolean,
  add column if not exists partage_entraide_le timestamptz;

alter table public.demandes_validation
  add column if not exists en_commun boolean not null default false,
  add column if not exists en_commun_le timestamptz,
  add column if not exists prise_par uuid references public.enseignants(id),
  add column if not exists prise_le timestamptz,
  add column if not exists corrige_par uuid references public.enseignants(id);

create index if not exists demandes_validation_commun_idx on public.demandes_validation (statut, en_commun) where en_commun;

-- Accord de l'élève
create or replace function public.lire_accord_entraide(p_eleve_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v boolean;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  select e.partage_entraide into v from public.eleves e where e.id = p_eleve_id;
  return jsonb_build_object('ok', true, 'accord', v);
end $$;

create or replace function public.definir_accord_entraide(p_eleve_id uuid, p_accord boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if p_accord is null then return jsonb_build_object('ok', false, 'raison', 'valeur'); end if;
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.eleves set partage_entraide = p_accord, partage_entraide_le = now() where id = p_eleve_id;
  if not p_accord then
    update public.demandes_validation set en_commun = false, en_commun_le = null, prise_par = null, prise_le = null
     where eleve_id = p_eleve_id and statut = 'en_attente' and en_commun;
  end if;
  return jsonb_build_object('ok', true, 'accord', p_accord);
end $$;

-- Lecture pour le professeur : 'a_corriger' | 'corrigees'
create or replace function public.lire_evaluations_enseignant(p_vue text default 'a_corriger')
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); r jsonb;
begin
  if ens is null then return '[]'::jsonb; end if;
  select coalesce(jsonb_agg(to_jsonb(x) order by x.tri), '[]'::jsonb) into r
  from (
    select d.id, d.eleve_id, v.prenom, d.epreuve_id, d.statut, d.demandee_le, d.validee_le,
           (d.enseignant_id = ens) as a_moi, d.en_commun,
           tp.prenom as prise_par_prenom, (d.prise_par = ens) as prise_par_moi,
           tc.prenom as corrige_par_prenom, (d.corrige_par = ens) as corrige_par_moi,
           case when d.enseignant_id = ens or d.prise_par = ens or d.corrige_par = ens then d.resultats end as resultats,
           case when d.enseignant_id = ens or d.prise_par = ens or d.corrige_par = ens then d.bilan end as bilan,
           case when d.enseignant_id = ens or d.corrige_par = ens then d.commentaire_prof end as commentaire_prof,
           case when p_vue = 'corrigees' then -extract(epoch from d.validee_le) else extract(epoch from d.demandee_le) end as tri
      from public.demandes_validation d
      join public.eleves v on v.id = d.eleve_id
      left join public.enseignants tp on tp.id = d.prise_par
      left join public.enseignants tc on tc.id = d.corrige_par
     where case when p_vue = 'corrigees' then d.statut = 'validee' and (d.enseignant_id = ens or d.corrige_par = ens)
                else d.statut = 'en_attente' and (d.enseignant_id = ens or (d.en_commun and v.partage_entraide is true)) end
  ) x;
  return r;
end $$;

-- Mettre en commun / retirer (le professeur de l'élève seulement, et seulement avec l'accord de l'élève)
create or replace function public.mettre_en_commun_demande(p_demande_id uuid, p_commun boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); d public.demandes_validation%rowtype; accord boolean;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  select * into d from public.demandes_validation where id = p_demande_id and enseignant_id = ens for update;
  if not found then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  if d.statut <> 'en_attente' then return jsonb_build_object('ok', false, 'raison', 'deja_traitee'); end if;
  select partage_entraide into accord from public.eleves where id = d.eleve_id;
  if p_commun and accord is not true then return jsonb_build_object('ok', false, 'raison', 'pas_d_accord'); end if;
  update public.demandes_validation
     set en_commun = coalesce(p_commun, false),
         en_commun_le = case when p_commun then now() end,
         prise_par = case when p_commun then prise_par end,
         prise_le = case when p_commun then prise_le end
   where id = p_demande_id;
  return jsonb_build_object('ok', true, 'en_commun', coalesce(p_commun, false));
end $$;

-- Prise en charge (un seul professeur à la fois ; une prise expire après 48 h)
create or replace function public.prendre_en_charge_demande(p_demande_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.demandes_validation d set prise_par = ens, prise_le = now()
   where d.id = p_demande_id and d.statut = 'en_attente'
     and ( d.enseignant_id = ens
        or (d.en_commun and exists (select 1 from public.eleves v where v.id = d.eleve_id and v.partage_entraide is true)) )
     and (d.prise_par is null or d.prise_par = ens or d.prise_le < now() - interval '48 hours');
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.liberer_demande(p_demande_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.demandes_validation set prise_par = null, prise_le = null
   where id = p_demande_id and prise_par = ens and statut = 'en_attente';
  get diagnostics n = row_count;
  return jsonb_build_object('ok', n = 1);
end $$;

-- Valider une demande du pot commun (l'accord de l'élève doit tenir jusqu'au bout)
create or replace function public.valider_demande_entraide(p_demande_id uuid, p_commentaire text default '')
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  update public.demandes_validation d
     set statut = 'validee', validee_le = now(), corrige_par = ens,
         commentaire_prof = left(nullif(btrim(coalesce(p_commentaire, '')), ''), 2000)
   where d.id = p_demande_id and d.statut = 'en_attente' and d.en_commun and d.prise_par = ens
     and exists (select 1 from public.eleves v where v.id = d.eleve_id and v.partage_entraide is true);
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- Fonctions existantes étendues (mêmes retours qu'avant)
create or replace function public.valider_demande_epreuve(p_demande_id uuid, p_commentaire text)
returns boolean language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); n int;
begin
  if ens is null then return false; end if;
  update public.demandes_validation
     set statut = 'validee', validee_le = now(), corrige_par = ens,
         commentaire_prof = left(nullif(btrim(coalesce(p_commentaire, '')), ''), 2000)
   where id = p_demande_id and enseignant_id = ens and statut = 'en_attente';
  get diagnostics n = row_count;
  return n = 1;
end $$;

create or replace function public.demander_validation_epreuve(p_eleve_id uuid, p_epreuve_id text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare a public.abonnements_enseignant%rowtype; r record;
begin
  if not public._eleve_du_compte(p_eleve_id) then
    return jsonb_build_object('ok', false, 'raison', 'erreur');
  end if;
  select * into a from public.abonnements_enseignant where eleve_id = p_eleve_id;
  if not found then return jsonb_build_object('ok', false, 'raison', 'pas_abonne'); end if;
  if a.valide_jusqu_au < current_date then return jsonb_build_object('ok', false, 'raison', 'expire'); end if;

  select re.resultats, re.bilan into r
    from public.resultats_epreuves re where re.eleve_id = p_eleve_id and re.epreuve_id = p_epreuve_id;
  if not found then return jsonb_build_object('ok', false, 'raison', 'erreur'); end if;

  insert into public.demandes_validation (eleve_id, enseignant_id, epreuve_id, resultats, bilan)
  values (p_eleve_id, a.enseignant_id, p_epreuve_id, coalesce(r.resultats, '[]'::jsonb), coalesce(r.bilan, '{}'::jsonb))
  on conflict (eleve_id, epreuve_id) where statut = 'en_attente'
  do update set resultats = excluded.resultats, bilan = excluded.bilan, demandee_le = now(),
                enseignant_id = excluded.enseignant_id,
                prise_par = null, prise_le = null;      -- nouvel instantané : à relire
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.lire_epreuve_eleve(p_eleve_id uuid, p_epreuve_id text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare r public.resultats_epreuves%rowtype; d public.demandes_validation%rowtype; ens_prenom text; corr_prenom text;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('trouve', false); end if;
  select * into r from public.resultats_epreuves where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id;
  if not found then return jsonb_build_object('trouve', false); end if;
  select * into d from public.demandes_validation where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id order by demandee_le desc limit 1;
  select e.prenom into ens_prenom from public.enseignants e
   where e.id = coalesce(d.enseignant_id, r.commentaire_par);
  select e.prenom into corr_prenom from public.enseignants e where e.id = d.corrige_par;
  return jsonb_build_object(
    'trouve', true, 'resultats', r.resultats, 'bilan', r.bilan, 'termine_le', r.termine_le, 'passations', r.passations,
    'commentaire_prof', r.commentaire_prof, 'commentaire_le', r.commentaire_le,
    'prof_prenom', ens_prenom,
    'demande', case when d.id is null then null else jsonb_build_object(
        'statut', d.statut, 'demandee_le', d.demandee_le, 'validee_le', d.validee_le, 'commentaire_prof', d.commentaire_prof,
        'corrige_par_prenom', corr_prenom) end);
end $$;

-- Droits : comptes connectés seulement
do $$ declare f text; begin
  foreach f in array array[
    'lire_accord_entraide(uuid)', 'definir_accord_entraide(uuid, boolean)',
    'lire_evaluations_enseignant(text)', 'mettre_en_commun_demande(uuid, boolean)', 'prendre_en_charge_demande(uuid)',
    'liberer_demande(uuid)', 'valider_demande_entraide(uuid, text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
