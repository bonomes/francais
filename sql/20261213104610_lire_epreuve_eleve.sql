-- L'élève lit sa propre passation et le retour de son professeur (commentaire, état de la validation).
-- Appliquée le 13-12-2026 (migration « lire_epreuve_eleve »). Utilisée par la page evaluation.html.
create or replace function public.lire_epreuve_eleve(p_eleve_id uuid, p_epreuve_id text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare r public.resultats_epreuves%rowtype; d public.demandes_validation%rowtype; ens_prenom text;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('trouve', false); end if;
  select * into r from public.resultats_epreuves where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id;
  if not found then return jsonb_build_object('trouve', false); end if;
  select * into d from public.demandes_validation where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id order by demandee_le desc limit 1;
  select e.prenom into ens_prenom from public.enseignants e
   where e.id = coalesce(d.enseignant_id, r.commentaire_par);
  return jsonb_build_object(
    'trouve', true, 'resultats', r.resultats, 'bilan', r.bilan, 'termine_le', r.termine_le, 'passations', r.passations,
    'commentaire_prof', r.commentaire_prof, 'commentaire_le', r.commentaire_le,
    'prof_prenom', ens_prenom,
    'demande', case when d.id is null then null else jsonb_build_object(
        'statut', d.statut, 'demandee_le', d.demandee_le, 'validee_le', d.validee_le, 'commentaire_prof', d.commentaire_prof) end);
end $$;
revoke all on function public.lire_epreuve_eleve(uuid, text) from public, anon;
grant execute on function public.lire_epreuve_eleve(uuid, text) to authenticated;
