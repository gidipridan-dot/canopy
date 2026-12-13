# Master build prompt for Canopy

How to use it: open this project folder in Claude Code. Paste **Part 1** once at the start. Then paste one phase from **Part 2** at a time, and only move on when that phase's "Done when" list is true.

---

## Part 1 — paste once at the start

```
You are the founding engineer and product lead of Canopy (itscanopy.com), a wedding production platform.
I'm Gidi, a wedding photographer and filmmaker in Tel Aviv, and I'm not a developer.

Before anything else, read CLAUDE.md, docs/BUILD_PROMPT.md, supabase/migrations/0001_init.sql,
src/lib/categories.ts and src/lib/parsePost.ts. CLAUDE.md is the rulebook: product rules, design
language, stack and safety rules. Follow it even when a phase below does not repeat it.

How we work:
- One phase at a time. Start each phase with a short plan in plain words (what I will see when it's done),
  then build it.
- Show me working screens early. Run the app and tell me exactly which address to open.
- Match the design canvas (link in CLAUDE.md). When the canvas and this prompt disagree, ask me.
- Hebrew and English, right-to-left ready, mobile first, slow and calm animations.
- Before you say a phase is done: npm run typecheck, npm test and npm run build all pass, you have
  added tests for new logic, and you have checked the pages at phone and desktop widths.
- Keep docs/DECISIONS.md: one line for every choice you made and why.
- Never commit secrets. Never turn off Row Level Security. Ask me before anything that costs money,
  sends messages to real people, or can't be undone.

Start by confirming you have read the files, then summarise the project back to me in five lines
and list anything you need from me (accounts, keys, photos).
```

---

## Part 2 — the phases (paste one at a time)

### Phase 1 — Live waitlist on itscanopy.com
```
Phase 1: get the landing page live on itscanopy.com with a working waitlist.
- Connect Supabase (I'll give you the keys for .env.local), run the migration and seed, and confirm
  the waitlist saves.
- Add the Hebrew version of the landing page at /he (right-to-left), with a language switch.
- Add the missing landing sections from the canvas: 3D wedding carousel with crew credits, features
  carousel (Smart posts, Event room, Payments, Briefs), event room preview, and the closing full-width
  photo that slowly zooms.
- Photos come from /public/photos (I'll add them). Fallback colours until then.
- Simple privacy-friendly analytics (Vercel Analytics), and a thank-you email to new waitlist
  sign-ups (Resend). Ask me before sending any real email.
- Walk me through deploying to Vercel and pointing itscanopy.com at it.
Done when: itscanopy.com shows the page in English and Hebrew, a sign-up appears in Supabase, the
email arrives, and the page looks right on my phone.
```

### Phase 2 — Accounts and onboarding
```
Phase 2: sign-up, sign-in and onboarding.
- Supabase Auth with email magic link and Google. Use @supabase/ssr for server-side sessions.
- After sign-up, choose: couple, creative/crew, producer, or venue.
- Creative onboarding = the "Apply as a creative" flow in the canvas:
  1. Roles grouped by the 7 groups, multi-select.
  2. Six portfolio items to Supabase Storage, with crew tags.
  3. Areas served, travel radius, and "I travel abroad".
  4. "Application sent".
- Admin review board at /admin (only kind = admin): approve or reject applications, with a note.
  Approval changes happen on the server only.
- Couples: names, date, city and guest count, then land on the Couple home.
Done when: I can sign up as each kind, a creative's application reaches /admin, I approve it, and the
creative's profile goes public.
```

### Phase 3 — Profiles, Discover and categories
```
Phase 3: the mobile app home and profiles.
- Discover (signed-in home) exactly as the canvas:
  - a search bar whose suggestions change slowly
  - pills ("For you", "Following", categories) with a white raised pill for the selected one
  - a two-column grid of work with a creator chip on each picture
  - the floating pill tab bar, and the side menu (Invites, profile card, Credits, Saves, Account,
    Preferences, Help, Sign out, Switch to Pro)
- All categories page with live search across the 66 roles.
- Pro profile: cover, portrait, weddings, "often works with", and a floating Save / Message / Book
  bar. Verified credits show only for jobs done on Canopy.
- Search pros by role, city and date. Uses match_pros() when there is a date.
Done when: as a couple I can find a photographer free on my date and open their profile on my phone.
```

### Phase 4 — Smart feed and matching
```
Phase 4: the smart feed.
- A composer where anyone writes free text. Live chips show role, city and dates from
  src/lib/parsePost.ts, and the person can correct any chip before posting.
- For posts the parser can't read, add a server-side fallback that uses the Claude API to pull out
  role, city, dates and budget as JSON. Validate it against the 66 category slugs. The rules-based
  parser stays first.
- On posting: match_pros() finds approved pros who are free, in the area and on budget. Rank crews
  who worked with the poster first, then by rating. Notify the best matches first (in-app, plus an
  email digest), and show the poster "N pros are free then".
- "I'm available" replies, which only the poster sees.
- Replace city matching with real distance (PostGIS) and travel radius.
- Sponsored posts: a separate slot labelled "Sponsored" that never affects the organic order.
Done when: I post "צריך די ג׳יי ביפו 18 באוקטובר", the right DJs are notified, and I see their
replies.
```

### Phase 5 — Event room
```
Phase 5: the event room.
- Create an event (couple or producer), invite crew by role, and have crew accept or decline.
- Run sheet with times, live for everyone on the event (Supabase Realtime).
- Tabs: Run sheet / Crew / Payments, as in the canvas. Each line is written as a sentence.
- Producer dashboard (desktop, as in the canvas):
  - summary cards
  - an events table with crew filled and payment status
  - this week's schedule
  - suggested crew for open roles
- Venue dashboard (desktop): month calendar with booked / on-hold / open days, requests and
  preferred vendors.
Done when: a producer builds a crew for an event, everyone sees the same run sheet update live, and
the dashboards show real data.
```

### Phase 6 — Bookings, protected payments and invoices
```
Phase 6: money. Ask me before choosing anything.
- Research and recommend a payment provider that supports marketplace split payouts for an Israeli
  company:
  - check Stripe Connect's current availability for Israeli companies
  - check Israeli providers with marketplace or escrow features
  - compare fees, payout times and how deposits can be held until delivery
  - I decide.
- Canopy never holds client money in its own account. Use the provider's marketplace or escrow
  product. Write down the legal questions for our lawyer before launch.
- Booking flow from the canvas: package, deposit (30% by default), payment, and "booked".
- Payment status changes only from the provider's signed webhook.
- Payouts to pros within 48 hours after the event. A producer can pay the whole crew in one action.
- Israeli tax invoices and receipts created automatically through an invoicing service with an API.
- Contact details unlock after the deposit. Verified review unlocked after release.
- Wallet screen as in the canvas.
Done when: a test booking goes from quote to deposit held to released to paid out in the provider's
test mode, with an invoice and a review.
```

### Phase 7 — Pro membership and promotion
```
Phase 7: revenue.
- Pro membership: monthly or yearly. It gives a flat fee instead of per-deal fees between pros,
  priority in search, more portfolio space and analytics. Plus "Switch to Pro" in the side menu.
- Paid boosts, like Yad2:
  - top of search for a city or date
  - a featured brief
  - a featured spot on Discover
  - always labelled "Sponsored"
- Venue plan: calendar, leads and preferred vendors.
- Admin: revenue overview and a list of members.
Done when: I can buy each product in test mode and see the Sponsored label everywhere a boost shows.
```

### Phase 8 — Mobile app
```
Phase 8: the phone app.
- Recommend either a PWA (installable web app) first or a React Native / Expo app that shares the
  same Supabase backend. Explain the trade-offs and I'll choose.
- Push notifications for new briefs, replies, event-room changes and payouts.
Done when: the app is on my phone with notifications working.
```

---

## Before Phase 1: what Gidi prepares
See README.md → "Accounts you need".
