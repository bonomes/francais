-- Correction réponse par réponse (appliquée le 13-12-2026).
alter table public.demandes_validation add column if not exists corrections jsonb;

create or replace function public.corriger_demande(p_demande_id uuid, p_corrections jsonb, p_commentaire text default '')
returns jsonb language plpgsql security definer set search_path = public as $$
declare ens uuid := public._enseignant_courant(); d public.demandes_validation%rowtype;
begin
  if ens is null then return jsonb_build_object('ok', false, 'raison', 'interdit'); end if;
  select * into d from public.demandes_validation where id = p_demande_id for update;
  if not found or d.statut <> 'en_attente' then return jsonb_build_object('ok', false, 'raison', 'indisponible'); end if;
  if d.enseignant_id <> ens and not (coalesce(d.en_commun, false) and d.prise_par is not distinct from ens
       and exists (select 1 from public.eleves v where v.id = d.eleve_id and v.partage_entraide is true)) then
    return jsonb_build_object('ok', false, 'raison', 'interdit');
  end if;
  if jsonb_typeof(coalesce(p_corrections, '{}'::jsonb)) <> 'object' or octet_length(coalesce(p_corrections, '{}'::jsonb)::text) > 30000 then
    return jsonb_build_object('ok', false, 'raison', 'valeur');
  end if;
  if exists (select 1 from jsonb_array_elements(d.resultats) r
             where (r->>'statut' = 'libre' or r->>'type' = 'libre')
               and coalesce(p_corrections -> (r->>'cle') ->> 'verdict', '') not in ('ok', 'revoir')) then
    return jsonb_build_object('ok', false, 'raison', 'incomplet');
  end if;
  update public.demandes_validation
     set corrections = coalesce(p_corrections, '{}'::jsonb), statut = 'validee', validee_le = now(), corrige_par = ens,
         commentaire_prof = left(nullif(btrim(coalesce(p_commentaire, '')), ''), 2000)
   where id = p_demande_id;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.corriger_demande(uuid, jsonb, text) from public, anon;
grant execute on function public.corriger_demande(uuid, jsonb, text) to authenticated;

do $$
declare def text;
begin
  select pg_get_functiondef('public.lire_evaluations_enseignant(text)'::regprocedure) into def;
  def := replace(def, 'as commentaire_prof,', 'as commentaire_prof,
           case when d.enseignant_id = ens or d.corrige_par = ens then d.corrections end as corrections,');
  execute def;
  select pg_get_functiondef('public.lire_epreuve_eleve(uuid, text)'::regprocedure) into def;
  def := replace(def, '''corrige_par_prenom'', corr_prenom)', '''corrige_par_prenom'', corr_prenom, ''corrections'', d.corrections)');
  execute def;
end $$;
