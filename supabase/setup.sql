-- Canopy: one-time database setup for Phase 1.
-- Paste all of this into Supabase > SQL Editor and click Run, once.
-- It is migrations 0001 + 0002 and the categories seed, in order.

-- Canopy: initial schema.
-- Money is stored in agorot (integer, 1 ILS = 100 agorot) to avoid rounding errors.
-- Row Level Security is on for every table. Policies are deliberately strict; loosen only on purpose.


-- ---------- Enums
create type public.account_kind as enum ('couple', 'pro', 'producer', 'venue', 'admin');
create type public.application_status as enum ('draft', 'submitted', 'approved', 'rejected');
create type public.day_status as enum ('free', 'hold', 'booked');
create type public.crew_status as enum ('invited', 'confirmed', 'declined');
create type public.booking_status as enum ('quoted', 'deposit_held', 'released', 'cancelled', 'refunded');

-- ---------- Categories (66 roles in 7 groups, seeded from supabase/seed.sql)
create table public.categories (
  id serial primary key,
  slug text unique not null,
  name text not null,
  group_slug text not null,
  group_name text not null,
  sort_order int not null default 0
);

-- ---------- Profiles (one per auth user)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  kind public.account_kind not null default 'couple',
  full_name text not null default '',
  headline text,                      -- e.g. "Photographer, Director"
  city text,                          -- pilot: Tel Aviv area
  serves_cities text[] not null default '{}',
  travel_radius_km int not null default 30,
  travels_abroad boolean not null default false,
  bio text,
  avatar_url text,
  cover_url text,
  application public.application_status not null default 'draft',
  is_pro_member boolean not null default false,   -- paid membership (flat fee, no per-deal cut between pros)
  created_at timestamptz not null default now()
);

create table public.pro_roles (
  profile_id uuid references public.profiles (id) on delete cascade,
  category_id int references public.categories (id),
  primary key (profile_id, category_id)
);

-- Portfolio items ("credits"). Only weddings booked through Canopy get verified = true.
create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  media_url text not null,
  event_id uuid,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- Calendar: a row per day that is NOT free. No row = free.
create table public.availability (
  profile_id uuid references public.profiles (id) on delete cascade,
  day date not null,
  status public.day_status not null,
  primary key (profile_id, day)
);

-- ---------- Events and crew (the event room)
create table public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id),   -- couple or producer
  title text not null,                                      -- e.g. "Maya & Tom"
  event_date date not null,
  venue_name text,
  city text,
  guests int,
  created_at timestamptz not null default now()
);

create table public.event_crew (
  event_id uuid references public.events (id) on delete cascade,
  profile_id uuid references public.profiles (id),
  category_id int references public.categories (id),
  status public.crew_status not null default 'invited',
  primary key (event_id, profile_id, category_id)
);

create table public.run_sheet_items (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  at_time time not null,
  title text not null,
  who text,
  sort_order int not null default 0
);

-- ---------- Smart feed posts ("Looking for a photographer in Tel Aviv 10-15 March")
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  raw_text text not null,
  category_id int references public.categories (id),
  city text,
  start_date date,
  end_date date,
  budget_min_agorot int,
  budget_max_agorot int,
  is_sponsored boolean not null default false,   -- paid boost; always shown with a "Sponsored" label
  created_at timestamptz not null default now()
);

create table public.post_replies (
  post_id uuid references public.posts (id) on delete cascade,
  profile_id uuid references public.profiles (id) on delete cascade,
  message text,
  created_at timestamptz not null default now(),
  primary key (post_id, profile_id)
);

-- ---------- Bookings and payments (the money itself lives with the payment provider)
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events (id),
  client_id uuid not null references public.profiles (id),
  pro_id uuid not null references public.profiles (id),
  category_id int references public.categories (id),
  package_name text,
  amount_agorot int not null check (amount_agorot >= 0),
  deposit_agorot int not null check (deposit_agorot >= 0),
  status public.booking_status not null default 'quoted',
  provider_ref text,                    -- payment provider's transaction id
  created_at timestamptz not null default now()
);

-- Reviews exist only for bookings made through Canopy (one per booking).
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid unique not null references public.bookings (id),
  author_id uuid not null references public.profiles (id),
  pro_id uuid not null references public.profiles (id),
  rating int not null check (rating between 1 and 5),
  body text,
  created_at timestamptz not null default now()
);

-- ---------- Waitlist (public landing page form)
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  kind text not null check (kind in ('couple', 'pro', 'producer', 'venue')),
  city text,
  created_at timestamptz not null default now(),
  unique (email)
);

-- ---------- Matching: who is free, nearby and fits, ranked by shared history then rating
create or replace function public.match_pros(
  p_category int,
  p_city text,
  p_start date,
  p_end date default null,
  p_poster uuid default null,
  p_limit int default 20
)
returns table (profile_id uuid, full_name text, city text, worked_together int, avg_rating numeric)
language sql stable security definer set search_path = public
as $$
  select
    p.id,
    p.full_name,
    p.city,
    coalesce((
      select count(distinct c.event_id)::int
      from event_crew c
      join events e on e.id = c.event_id
      where c.profile_id = p.id and c.status = 'confirmed'
        and p_poster is not null
        and (e.owner_id = p_poster or exists (
          select 1 from event_crew c2
          where c2.event_id = e.id and c2.profile_id = p_poster and c2.status = 'confirmed'))
    ), 0) as worked_together,
    (select round(avg(r.rating)::numeric, 2) from reviews r where r.pro_id = p.id) as avg_rating
  from profiles p
  join pro_roles pr on pr.profile_id = p.id and pr.category_id = p_category
  where p.application = 'approved'
    and (p_poster is null or p.id <> p_poster)
    and (p_city is null or p.city ilike p_city or p_city ilike any (p.serves_cities) or p.travels_abroad)
    and (p_start is null or not exists (
      select 1 from availability a
      where a.profile_id = p.id and a.status in ('hold', 'booked')
        and a.day between p_start and coalesce(p_end, p_start)))
  order by worked_together desc, avg_rating desc nulls last, p.created_at asc
  limit p_limit;
$$;
-- TODO (Phase 4): replace city matching with real distance (PostGIS) using travel_radius_km.

-- ---------- Row Level Security
-- Helpers run with definer rights so event and crew policies do not reference each other (no RLS recursion).
create or replace function public.is_event_owner(p_event uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from events e where e.id = p_event and e.owner_id = auth.uid());
$$;
create or replace function public.is_event_member(p_event uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_event_owner(p_event)
      or exists (select 1 from event_crew c where c.event_id = p_event and c.profile_id = auth.uid());
$$;

alter table public.categories enable row level security;
alter table public.profiles enable row level security;
alter table public.pro_roles enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.availability enable row level security;
alter table public.events enable row level security;
alter table public.event_crew enable row level security;
alter table public.run_sheet_items enable row level security;
alter table public.posts enable row level security;
alter table public.post_replies enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.waitlist enable row level security;

-- Categories: everyone can read.
create policy "categories readable" on public.categories for select using (true);

-- Profiles: approved pros are public; everyone sees their own; only the owner edits.
create policy "profiles public if approved or own" on public.profiles for select
  using (application = 'approved' or id = auth.uid());
create policy "profiles insert own" on public.profiles for insert with check (id = auth.uid());
create policy "profiles update own" on public.profiles for update using (id = auth.uid())
  with check (id = auth.uid());
-- Users may move their own application from draft to submitted, nothing more.
-- Approval and membership change only from the server (service role).
create or replace function public.protect_profile_fields() returns trigger
language plpgsql as $$
begin
  if coalesce(auth.role(), '') = 'service_role' then return new; end if;
  if tg_op = 'INSERT' then
    new.application := 'draft'; new.is_pro_member := false;
    if new.kind = 'admin' then new.kind := 'couple'; end if;
    return new;
  end if;
  if new.is_pro_member is distinct from old.is_pro_member then raise exception 'is_pro_member is server-managed'; end if;
  if new.kind = 'admin' and old.kind <> 'admin' then raise exception 'kind admin is server-managed'; end if;
  if new.application is distinct from old.application
     and not (old.application in ('draft', 'rejected') and new.application = 'submitted') then
    raise exception 'application status is server-managed';
  end if;
  return new;
end $$;
create trigger profiles_protect before insert or update on public.profiles
  for each row execute function public.protect_profile_fields();

create policy "pro_roles readable" on public.pro_roles for select using (true);
create policy "pro_roles own" on public.pro_roles for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());

create policy "portfolio readable" on public.portfolio_items for select using (true);
create policy "portfolio own" on public.portfolio_items for all using (profile_id = auth.uid()) with check (profile_id = auth.uid() and verified = false);

-- Availability: only the owner sees and edits exact days; matching uses the security-definer function.
create policy "availability own" on public.availability for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());

-- Events: the owner and confirmed/invited crew can read; the owner edits.
create policy "events members read" on public.events for select using (public.is_event_member(id));
create policy "events owner write" on public.events for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "crew members read" on public.event_crew for select using (public.is_event_member(event_id));
create policy "crew owner invites" on public.event_crew for insert with check (public.is_event_owner(event_id));
create policy "crew answers own invite" on public.event_crew for update using (profile_id = auth.uid()) with check (profile_id = auth.uid());

create policy "run sheet members read" on public.run_sheet_items for select using (public.is_event_member(event_id));
create policy "run sheet owner write" on public.run_sheet_items for all using (public.is_event_owner(event_id))
  with check (public.is_event_owner(event_id));

-- Feed: signed-in users read all posts; authors write their own; nobody sets is_sponsored from the client.
create policy "posts read signed in" on public.posts for select using (auth.uid() is not null);
create policy "posts insert own" on public.posts for insert with check (author_id = auth.uid() and is_sponsored = false);
create policy "posts delete own" on public.posts for delete using (author_id = auth.uid());

create policy "replies read by author or replier" on public.post_replies for select using (
  profile_id = auth.uid() or exists (select 1 from public.posts p where p.id = post_id and p.author_id = auth.uid()));
create policy "replies insert own" on public.post_replies for insert with check (profile_id = auth.uid());

-- Bookings: both sides read. Creation and status changes happen only on the server (payment webhooks).
create policy "bookings parties read" on public.bookings for select using (client_id = auth.uid() or pro_id = auth.uid());

create policy "reviews readable" on public.reviews for select using (true);
create policy "reviews by booking client" on public.reviews for insert with check (
  author_id = auth.uid() and exists (
    select 1 from public.bookings b where b.id = booking_id and b.client_id = auth.uid() and b.status = 'released'));

-- Waitlist: anyone may join; nobody reads it from the client.
create policy "waitlist anyone inserts" on public.waitlist for insert with check (true);

-- Phase 1: remember which language a waitlist sign-up used, so the thank-you email matches.
alter table public.waitlist
  add column if not exists locale text not null default 'en' check (locale in ('en', 'he'));

-- Generated from src/lib/categories.ts. 66 roles in 7 groups.
insert into public.categories (slug, name, group_slug, group_name, sort_order) values
  ('wedding-planner', 'Wedding Planner', 'planning-and-management', 'Planning & Management', 1),
  ('day-of-coordinator', 'Day-of Coordinator', 'planning-and-management', 'Planning & Management', 2),
  ('event-producer-production-manager', 'Event Producer / Production Manager', 'planning-and-management', 'Planning & Management', 3),
  ('venue-manager', 'Venue Manager', 'planning-and-management', 'Planning & Management', 4),
  ('mc-host', 'MC / Host', 'planning-and-management', 'Planning & Management', 5),
  ('officiant', 'Officiant (Rabbi / Celebrant)', 'planning-and-management', 'Planning & Management', 6),
  ('ketubah-artist', 'Ketubah Artist', 'planning-and-management', 'Planning & Management', 7),
  ('photographer', 'Photographer (+ Second Shooter)', 'photo-and-video', 'Photo & Video', 8),
  ('videographer-filmmaker', 'Videographer / Filmmaker', 'photo-and-video', 'Photo & Video', 9),
  ('drone-operator', 'Drone Operator', 'photo-and-video', 'Photo & Video', 10),
  ('social-media-content-creator', 'Social Media Content Creator (Reels / Stories)', 'photo-and-video', 'Photo & Video', 11),
  ('same-day-edit-editor', 'Same-Day Edit Editor', 'photo-and-video', 'Photo & Video', 12),
  ('livestream-operator', 'Livestream Operator', 'photo-and-video', 'Photo & Video', 13),
  ('photo-booth', 'Photo Booth', 'photo-and-video', 'Photo & Video', 14),
  ('360-video-booth', '360° Video Booth', 'photo-and-video', 'Photo & Video', 15),
  ('polaroid-instant-photographer', 'Polaroid / Instant Photographer', 'photo-and-video', 'Photo & Video', 16),
  ('photo-magnets-station', 'Photo Magnets Station', 'photo-and-video', 'Photo & Video', 17),
  ('album-designer', 'Album Designer', 'photo-and-video', 'Photo & Video', 18),
  ('lighting-designer', 'Lighting Designer', 'production-and-technical', 'Production & Technical', 19),
  ('sound-engineer-av-technician', 'Sound Engineer / AV Technician', 'production-and-technical', 'Production & Technical', 20),
  ('led-screens-and-projection', 'LED Screens & Projection', 'production-and-technical', 'Production & Technical', 21),
  ('stage-and-rigging', 'Stage & Rigging', 'production-and-technical', 'Production & Technical', 22),
  ('special-effects', 'Special Effects (Cold Sparks, Smoke, Confetti, Fireworks)', 'production-and-technical', 'Production & Technical', 23),
  ('power-generator-supplier', 'Power / Generator Supplier', 'production-and-technical', 'Production & Technical', 24),
  ('event-designer-set-designer', 'Event Designer / Set Designer', 'production-and-technical', 'Production & Technical', 25),
  ('florist', 'Florist', 'production-and-technical', 'Production & Technical', 26),
  ('chuppah-designer', 'Chuppah Designer', 'production-and-technical', 'Production & Technical', 27),
  ('furniture-and-equipment-rentals', 'Furniture & Equipment Rentals', 'production-and-technical', 'Production & Technical', 28),
  ('tent-structure-supplier', 'Tent / Structure Supplier', 'production-and-technical', 'Production & Technical', 29),
  ('signage-and-print', 'Signage & Print', 'production-and-technical', 'Production & Technical', 30),
  ('dj', 'DJ', 'music-and-entertainment', 'Music & Entertainment', 31),
  ('live-band', 'Live Band', 'music-and-entertainment', 'Music & Entertainment', 32),
  ('ceremony-musicians', 'Ceremony Musicians (Violin, Sax, Strings)', 'music-and-entertainment', 'Music & Entertainment', 33),
  ('singer', 'Singer', 'music-and-entertainment', 'Music & Entertainment', 34),
  ('dancers-performers', 'Dancers / Performers', 'music-and-entertainment', 'Music & Entertainment', 35),
  ('party-hype-team-dance-leaders', 'Party Hype Team / Dance Leaders', 'music-and-entertainment', 'Music & Entertainment', 36),
  ('magician-stand-up-live-entertainment', 'Magician / Stand-up / Live Entertainment', 'music-and-entertainment', 'Music & Entertainment', 37),
  ('live-painter', 'Live Painter', 'music-and-entertainment', 'Music & Entertainment', 38),
  ('kids-entertainment', 'Kids Entertainment', 'music-and-entertainment', 'Music & Entertainment', 39),
  ('caterer', 'Caterer', 'food-and-drink', 'Food & Drink', 40),
  ('kashrut-supervisor', 'Kashrut Supervisor (Mashgiach)', 'food-and-drink', 'Food & Drink', 41),
  ('bar-service-mixologist', 'Bar Service / Mixologist', 'food-and-drink', 'Food & Drink', 42),
  ('coffee-cart-barista', 'Coffee Cart / Barista', 'food-and-drink', 'Food & Drink', 43),
  ('wedding-cake-pastry-chef', 'Wedding Cake / Pastry Chef', 'food-and-drink', 'Food & Drink', 44),
  ('dessert-table', 'Dessert Table', 'food-and-drink', 'Food & Drink', 45),
  ('food-trucks-live-stations', 'Food Trucks / Live Stations', 'food-and-drink', 'Food & Drink', 46),
  ('late-night-snacks', 'Late-Night Snacks', 'food-and-drink', 'Food & Drink', 47),
  ('waitstaff', 'Waitstaff', 'food-and-drink', 'Food & Drink', 48),
  ('bridal-gown-designer', 'Bridal Gown Designer', 'beauty-and-fashion', 'Beauty & Fashion', 49),
  ('grooms-suit-tailor', 'Groom''s Suit / Tailor', 'beauty-and-fashion', 'Beauty & Fashion', 50),
  ('makeup-artist', 'Makeup Artist', 'beauty-and-fashion', 'Beauty & Fashion', 51),
  ('hair-stylist', 'Hair Stylist', 'beauty-and-fashion', 'Beauty & Fashion', 52),
  ('barber-groom-grooming', 'Barber / Groom Grooming', 'beauty-and-fashion', 'Beauty & Fashion', 53),
  ('jeweler', 'Jeweler (Rings)', 'beauty-and-fashion', 'Beauty & Fashion', 54),
  ('invitation-stationery-designer', 'Invitation / Stationery Designer', 'guests-and-logistics', 'Guests & Logistics', 55),
  ('rsvp-and-guest-management-service', 'RSVP & Guest Management Service', 'guests-and-logistics', 'Guests & Logistics', 56),
  ('seating-chart-planner', 'Seating Chart Planner', 'guests-and-logistics', 'Guests & Logistics', 57),
  ('guest-transportation-shuttles', 'Guest Transportation / Shuttles', 'guests-and-logistics', 'Guests & Logistics', 58),
  ('valet-parking', 'Valet Parking', 'guests-and-logistics', 'Guests & Logistics', 59),
  ('security', 'Security', 'guests-and-logistics', 'Guests & Logistics', 60),
  ('paramedic-first-aid', 'Paramedic / First Aid', 'guests-and-logistics', 'Guests & Logistics', 61),
  ('babysitting-kids-corner', 'Babysitting / Kids Corner', 'guests-and-logistics', 'Guests & Logistics', 62),
  ('cleaning-crew', 'Cleaning Crew', 'guests-and-logistics', 'Guests & Logistics', 63),
  ('event-insurance', 'Event Insurance', 'guests-and-logistics', 'Guests & Logistics', 64),
  ('hotel-accommodation-coordinator', 'Hotel / Accommodation Coordinator', 'guests-and-logistics', 'Guests & Logistics', 65),
  ('favors-and-welcome-bags', 'Favors & Welcome Bags', 'guests-and-logistics', 'Guests & Logistics', 66)
on conflict (slug) do update set name = excluded.name, group_slug = excluded.group_slug, group_name = excluded.group_name, sort_order = excluded.sort_order;

-- Phase 1: this project was created with "expose new tables automatically" off,
-- so the website's public key needs explicit permission. RLS policies still decide which rows.
grant usage on schema public to anon, authenticated;
grant insert on public.waitlist to anon, authenticated;
grant select on public.categories to anon, authenticated;
