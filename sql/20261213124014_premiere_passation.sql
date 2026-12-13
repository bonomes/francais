-- Conservation du premier résultat à chaque évaluation (appliqué le 13-12-2026).
create table public.premieres_passations (
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  epreuve_id text not null,
  resultats jsonb not null default '[]'::jsonb,
  bilan jsonb,
  abandon boolean not null default false,
  fait_le timestamptz not null default now(),
  primary key (eleve_id, epreuve_id)
);
alter table public.premieres_passations enable row level security;
revoke all on public.premieres_passations from public, anon, authenticated;

create function public._noter_premiere_passation() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'abandons_epreuve' then
    insert into public.premieres_passations (eleve_id, epreuve_id, resultats, bilan, abandon)
    values (new.eleve_id, new.epreuve_id, coalesce(new.resultats, '[]'::jsonb),
            jsonb_build_object('repondues', new.repondues, 'total', new.total), true)
    on conflict do nothing;
  else
    insert into public.premieres_passations (eleve_id, epreuve_id, resultats, bilan)
    values (new.eleve_id, new.epreuve_id, new.resultats, new.bilan)
    on conflict do nothing;
  end if;
  return new;
end $$;
revoke all on function public._noter_premiere_passation() from public, anon, authenticated;

create trigger premiere_passation after insert on public.resultats_epreuves
  for each row execute function public._noter_premiere_passation();
create trigger premiere_passation after insert on public.abandons_epreuve
  for each row execute function public._noter_premiere_passation();

create or replace function public.lire_epreuve_eleve(p_eleve_id uuid, p_epreuve_id text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare r public.resultats_epreuves%rowtype; d public.demandes_validation%rowtype; p public.premieres_passations%rowtype; ens_prenom text; corr_prenom text;
begin
  if not public._eleve_du_compte(p_eleve_id) then return jsonb_build_object('trouve', false); end if;
  select * into r from public.resultats_epreuves where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id;
  if not found then return jsonb_build_object('trouve', false); end if;
  select * into p from public.premieres_passations where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id;
  select * into d from public.demandes_validation where eleve_id = p_eleve_id and epreuve_id = p_epreuve_id order by demandee_le desc limit 1;
  select e.prenom into ens_prenom from public.enseignants e where e.id = coalesce(d.enseignant_id, r.commentaire_par);
  select e.prenom into corr_prenom from public.enseignants e where e.id = d.corrige_par;
  return jsonb_build_object(
    'trouve', true, 'resultats', r.resultats, 'bilan', r.bilan, 'termine_le', r.termine_le, 'passations', r.passations,
    'commentaire_prof', r.commentaire_prof, 'commentaire_le', r.commentaire_le,
    'prof_prenom', ens_prenom,
    'premiere', case when p.eleve_id is null then null else jsonb_build_object('bilan', p.bilan, 'abandon', p.abandon, 'fait_le', p.fait_le) end,
    'demande', case when d.id is null then null else jsonb_build_object(
        'statut', d.statut, 'demandee_le', d.demandee_le, 'validee_le', d.validee_le, 'commentaire_prof', d.commentaire_prof,
        'corrige_par_prenom', corr_prenom) end);
end $$;
