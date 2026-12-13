-- Phase 1: remember which language a waitlist sign-up used, so the thank-you email matches.
alter table public.waitlist
  add column if not exists locale text not null default 'en' check (locale in ('en', 'he'));
