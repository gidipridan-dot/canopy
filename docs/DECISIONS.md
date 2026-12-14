# Decisions log

One line per decision: date — decision — why.

- 2026-12-13 — Next.js + Supabase + Vercel — fast to build, free tiers, Hebrew/English and realtime supported.
- 2026-12-13 — Money stored in agorot (integers) — no rounding errors.
- 2026-12-13 — Inter bundled with the site (@fontsource-variable/inter), not loaded from Google — works offline and in builds, no third-party request.
- 2026-12-13 — Rules-based post reader first, AI fallback later (Phase 4) — predictable, free, testable.
- 2026-12-13 — Matching by city for now; real distance with PostGIS in Phase 4.
- 2026-12-13 — Approval, membership, sponsored flags and payment status change only on the server — users can't grant themselves status or fake payments.
- 2026-12-13 — Payment provider not chosen yet — decided in Phase 6 with a lawyer; Canopy never holds client money itself.
- 2026-12-13 — Hebrew at /he with its own root layout (`<html lang="he" dir="rtl">`), English at / — each page is right-to-left or left-to-right from the first byte, and search engines see two clean addresses (hreflang links both).
- 2026-12-13 — All landing copy in `src/lib/i18n.ts` (English + Hebrew side by side) — one place to edit words; a test checks both languages have the same pieces.
- 2026-12-13 — Heebo (bundled, @fontsource-variable/heebo) for Hebrew letters, Inter for Latin — Inter has no Hebrew; Heebo is clean and close to Inter in feel.
- 2026-12-13 — Hebrew headlines get looser letter spacing than English — tight negative tracking hurts Hebrew legibility.
- 2026-12-13 — Nav shows "Join the waitlist" and a language switch, not "Log in / Sign up" from the canvas — there are no accounts until Phase 2.
- 2026-12-13 — Light/dark switch from the canvas left out of Phase 1 — CLAUDE.md asks for a light site; can return later.
- 2026-12-13 — "Creatives, get your stage" card merged into the waitlist card — Phase 1 has no apply flow yet; every call to action goes to the waitlist.
- 2026-12-13 — Waitlist stores the visitor's language (migration 0002) — so the thank-you email can be sent in the same language.
- 2026-12-13 — Photo spots only ask for files that exist in public/photos — no broken requests before photos arrive.
- 2026-12-13 — Vercel Analytics added (cookie-free) — simple, privacy-friendly visit counts.
- 2026-12-14 — Explicit table grants (migration 0003) — the Supabase project doesn't expose new tables automatically; grant only what Phase 1 needs (waitlist insert, categories read), RLS still on.
- 2026-12-14 — Thank-you email through Resend's HTTP API (no extra package), sent only for new sign-ups, in the visitor's language, tailored to who they are; turned on only by setting RESEND_API_KEY in Vercel, and a failed email never fails the sign-up.
- 2026-12-14 — Hero "moving through space", after Nova's home screen — each floating card has a depth: far cards are softer and move less, near cards are sharp and move more with the pointer and the scroll; cards slowly drift nearer and further (17–25 s). Pointer movement only on desktop; nothing moves with reduced motion.
- 2026-12-14 — Selected filter is a white raised pill that glides between choices (one `PillTabs` component) — matches the canvas and CLAUDE.md; on phones the row scrolls sideways instead of wrapping to two lines.
- 2026-12-14 — Cards in a row fade in from blur one after another; the stagger moves with `translate`, so the hover lift still works.
- 2026-12-14 — Smaller headline sizes on phones and on mid-size screens, checked by a script at 6 widths in both languages — no headline line holds a single word.
- 2026-12-14 — Hover details, one shared listener (`Interactions.tsx`): a soft lilac light follows the pointer inside cards with a glowing edge, cards lean a few degrees toward the pointer, primary buttons drift slightly toward it and a light sweeps across them. Desktop pointers only, off with reduced motion.
- 2026-12-14 — Hero role pill, after Nova: grey frame on a lilac glow inside a faint halo; the frame glides to each new word's width (0.9 s).
- 2026-12-14 — Nav settles into slimmer, clearer glass after scrolling; links draw a thin underline. Category rows dim the others on hover. Event room: rows arrive one by one, the held-payment bar fills, a slow "now" pulse on the current step.
- 2026-12-14 — Marquees move at a fixed calm pace (about 18 px a second, roughly 6× slower than before) instead of a fixed 90 s per loop: the long category rows were racing. Gidi: "movement is too fast". Hero cards drift slower too (24–34 s).
- 2026-12-14 — Nav and footer links hover like Nova: the word rolls up through a soft blur while a copy rolls in from below (replaces the underline).
- 2026-12-14 — Category rows: each of the 66 roles has its own line icon (Lucide, free ISC licence; generated into src/lib/roleIcons.ts) on a soft gradient tile. Random wedding photos there did not match the roles (Gidi). A photo at public/photos/cat-<role slug>.jpg replaces a role's icon.
- 2026-12-14 — First real pro featured: Omri Bar (chef, catering), in his own words from Gidi; Hebrew close to his text, English translated. Photo slot public/photos/pro-omri-bar.jpg.
- 2026-12-14 — Real photos from Gidi's own studio, Weddings by FAM (weddingsbyfam.com), with his OK: hero, wedding carousel, closing image. Resized and compressed (all photos ≈1.1 MB together). Carousel captions now describe the photos and credit Weddings by FAM instead of sample names.
- 2026-12-14 — Favicon set from the canopy mark (white on ink): favicon.ico, icon.svg, apple-touch-icon, 192/512 and maskable icons, web manifest, paper theme colour; share images og-en.jpg / og-he.jpg (1200×630) for WhatsApp, Facebook and X.
- 2026-12-14 — Omri Bar's photo (from Gidi): cropped to him for the crew card, plus a tight face crop for his avatar.
- 2026-12-14 — Crew section holds a list of pros (i18n featured.pros); second pro Itay Silberstein, DJ, bio expanded from Gidi's one line without invented facts. Cards alternate photo side. Photos: public/photos/pro-<slug>.jpg and pro-<slug>-face.jpg.
- 2026-12-14 — Third pro: Alice David, cake designer (photo of her cake from Gidi; avatar is a crop of the cake). Text describes her work without invented facts.
- 2026-12-14 — Removed the "Launching in" cities strip (Gidi: confusing, no reason for it). The footer still says where Canopy launches.
