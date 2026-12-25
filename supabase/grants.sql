-- Run after schema.sql. Safe to re-run.
drop policy if exists "own profile insert" on public.profiles;
revoke all on public.profiles, public.experiences from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.profiles to authenticated;
grant select, insert on public.experiences to authenticated;
grant all on public.profiles, public.experiences to service_role;
