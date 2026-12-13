# Decisions log

One line per decision: date — decision — why.

- 2026-12-13 — Next.js + Supabase + Vercel — fast to build, free tiers, Hebrew/English and realtime supported.
- 2026-12-13 — Money stored in agorot (integers) — no rounding errors.
- 2026-12-13 — Inter bundled with the site (@fontsource-variable/inter), not loaded from Google — works offline and in builds, no third-party request.
- 2026-12-13 — Rules-based post reader first, AI fallback later (Phase 4) — predictable, free, testable.
- 2026-12-13 — Matching by city for now; real distance with PostGIS in Phase 4.
- 2026-12-13 — Approval, membership, sponsored flags and payment status change only on the server — users can't grant themselves status or fake payments.
- 2026-12-13 — Payment provider not chosen yet — decided in Phase 6 with a lawyer; Canopy never holds client money itself.
