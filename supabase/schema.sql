-- À coller une seule fois dans Supabase > SQL Editor, puis "Run".
-- Crée la table des résultats et ses règles d'accès :
--   étudiants (non connectés) : peuvent seulement ENVOYER une ligne ;
--   enseignant (connecté)     : peut LIRE et supprimer.

create table if not exists public.resultats (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  session     text not null,
  matiere     text not null,
  pseudo      text not null check (char_length(pseudo) between 3 and 20),
  nom         text not null check (char_length(nom) between 1 and 80),
  prenom      text not null check (char_length(prenom) between 1 and 80),
  type        text not null check (type in ('reponse', 'fin')),
  question    text,
  reponse     text,
  bonne       text,
  correct     boolean,
  temps       integer,
  score       numeric,
  total       integer
);

create index if not exists resultats_session_idx on public.resultats (session, created_at);

alter table public.resultats enable row level security;

revoke all on public.resultats from anon, authenticated;
grant insert on public.resultats to anon, authenticated;
grant select, delete on public.resultats to authenticated;

drop policy if exists "etudiants envoient" on public.resultats;
create policy "etudiants envoient" on public.resultats
  for insert to anon, authenticated with check (true);

drop policy if exists "enseignant lit" on public.resultats;
create policy "enseignant lit" on public.resultats
  for select to authenticated using (true);

drop policy if exists "enseignant supprime" on public.resultats;
create policy "enseignant supprime" on public.resultats
  for delete to authenticated using (true);

-- Tableau projeté en direct
do $$ begin
  alter publication supabase_realtime add table public.resultats;
exception when duplicate_object then null; end $$;

-- Ajout du 2026-12-13 : code de la formation saisi par l'étudiant.
alter table public.resultats add column if not exists promo text;
