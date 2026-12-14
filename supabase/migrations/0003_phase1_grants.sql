-- Phase 1: this project was created with "expose new tables automatically" off,
-- so the website's public key needs explicit permission. RLS policies still decide which rows.
grant usage on schema public to anon, authenticated;
grant insert on public.waitlist to anon, authenticated;
grant select on public.categories to anon, authenticated;
