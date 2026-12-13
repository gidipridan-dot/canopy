# Canopy — project brief for Claude Code

Read this before every task. The owner, Gidi Pridan, is a wedding photographer and filmmaker in Tel Aviv, and he is not a developer. Explain decisions in plain words, show working screens early, and keep a short decisions log in `docs/DECISIONS.md`.

## What Canopy is
One platform that runs the whole production of a wedding. Couples find their team, producers build crews, venues fill dates, and every creative gets a stage. It is also where the event itself is managed: run sheet, crew and payments.
- Domain: itscanopy.com. Contact: hi@itscanopy.com.
- Pilot: Tel Aviv and the center, then Israelis and diaspora marrying abroad (Italy, Greece, Portugal), then other cities.
- Design reference: Nova (itsnova.com), a curated creative-talent marketplace in LA. Borrow its layout and motion patterns, never its brand, logo or copy.
- Design canvas with every screen: https://claude.ai/artifact/6CGR1a9yb9LJLbmGnQnSGr
- One-pager with the business case: https://claude.ai/artifact/B73FPU4QUJYriLKMXAPoSP

## Users
`couple` · `pro` (any of the 66 roles) · `producer` (event producer or planner) · `venue` · `admin`.

## Product rules that shape the code
1. **Deals stay on Canopy because staying is better, not because leaving is blocked.**
   - Pros pay a flat monthly membership, so repeat bookings between pros cost nothing extra.
   - Couples pay a booking fee.
   - Deposits are held by the payment provider until delivery.
   - Pros are paid within 48 hours of the event.
   - If a pro cancels, Canopy finds a replacement of the same level.
2. **Reputation counts only work done on Canopy.** That covers verified credits, "worked together N times", reviews (one per paid booking) and search ranking.
3. **Contact details unlock after a deposit.** Until then, messages stay in the app. No policing or penalties.
4. **Paid promotion (like Yad2) is always labelled "Sponsored".** It never changes the organic ranking.
5. **Smart feed.** Anyone posts free text such as "Looking for a photographer in Tel Aviv 10–15 March".
   - `src/lib/parsePost.ts` reads the role, city and dates, in Hebrew or English.
   - `match_pros()` in the database finds approved pros who are free, nearby and fit.
   - It ranks crew who have worked with the poster first, then by rating.
6. **Categories.** `src/lib/categories.ts` is the only source of truth: 66 roles in 7 groups. Regenerate `supabase/seed.sql` from it when it changes.

## Stack
- Next.js (App Router, TypeScript, React Server Components) and Tailwind CSS v4.
- Supabase: Postgres, Auth, Storage and Realtime.
- Deploy on Vercel, with the domain itscanopy.com.
- Tests with Vitest. Run `npm run typecheck`, `npm test` and `npm run build` before saying a task is done.
- Money is stored in agorot (integers). Dates are stored as ISO dates and displayed as dd/mm (Israeli order).

## Design language (match the canvas)
- **Light and calm, Apple-like:**
  - background `paper` #F2F2F2 on the web and white in the app
  - cards white or #F2F2F2
  - text `ink` #111 and `muted` #66666B
- **Accents:**
  - lilac #D9C6FF / #C9B4FF
  - violet #7A55D6
  - mauve gradient #8C6A93 → #B693BC
  - night sections #0B0B0C / #1C1C1E
- **Type:** Inter (bundled with the site, never loaded from Google), headlines weight 500 with tight letter spacing. `text-wrap: balance` on headlines, because a single word must never sit alone on a line.
- **Patterns:**
  - a rounded nav that stays on top and looks like frosted glass
  - a glowing black primary button
  - brief cards written as sentences (dark facts, grey connecting words: "DJ *needed in* Jaffa *on* 18/10.")
  - a floating pill tab bar on mobile
  - a white raised pill for the selected filter
  - a side menu on mobile
- **Motion: slow on purpose.**
  - category rows take 90 s to loop and pause on hover
  - the rotating role changes every 4.2 s
  - sections fade in from a blur as they scroll into view
  - numbers count up over 2.8 s
  - always respect `prefers-reduced-motion`
- **Desktop web home and mobile app home are different screens on purpose.** The landing page is for visitors; the Discover feed is for signed-in users.
- **Hebrew and English from day one.** Right-to-left layout, and `dir="auto"` on user text.

## Safety rules
- Never commit `.env.local` or any key. The service role key is used only on the server.
- Row Level Security stays on for every table. Approval (`application`), `is_pro_member` and `is_sponsored` change only from the server.
- Payment status changes only from the payment provider's signed webhook, never from the browser.
- Never hold client money in Canopy's own bank account. Use the payment provider's marketplace or escrow product, and confirm the legal setup with a lawyer before launch.
