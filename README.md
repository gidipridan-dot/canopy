# Canopy

The starter code for itscanopy.com: the landing page with a working waitlist, a feed preview that reads posts in Hebrew and English, the full database design, and the 66 categories.

## What's inside
| Part | Where |
| --- | --- |
| Landing page (sticky glass nav, floating briefs, rotating role, count-up, moving category rows, waitlist) | `src/app/page.tsx` |
| Feed preview: type a post, see role, place and dates picked out | `src/app/feed/` |
| Post reader (Hebrew and English) and its tests | `src/lib/parsePost.ts` |
| The 66 categories in 7 groups | `src/lib/categories.ts` |
| Database: tables, security rules, matching function | `supabase/migrations/0001_init.sql` |
| Categories for the database | `supabase/seed.sql` |
| Rulebook for Claude Code | `CLAUDE.md` |
| The prompt to keep building, phase by phase | `docs/BUILD_PROMPT.md` |

## Accounts you need (all have free tiers to start)
1. **GitHub** (github.com): where the code lives.
2. **Supabase** (supabase.com): the database, sign-in and file storage. Create a project in the EU (Frankfurt) region.
3. **Vercel** (vercel.com): hosts the site. Sign up with your GitHub account.
4. **Your domain registrar** (where you bought itscanopy.com): you will add two records there that Vercel gives you.
5. **Claude Code**: to keep building with the prompt in `docs/BUILD_PROMPT.md`.
6. Later:
   - **Resend** (emails)
   - a payment provider: chosen in Phase 6, ask a lawyer first
   - an Israeli invoicing service with an API

## Step by step
1. **Put the code on GitHub.**
   - Unzip this folder.
   - In Claude Code, open the folder and say: "Create a private GitHub repo called canopy and push this code."
2. **Set up the database.**
   - In Supabase, open **SQL Editor**.
   - Paste everything from `supabase/migrations/0001_init.sql` and run it.
   - Then paste `supabase/seed.sql` and run it.
3. **Connect the keys.**
   - In Supabase, go to **Project Settings → API**.
   - Copy the Project URL and the anon public key.
   - Copy `.env.example` to a new file called `.env.local` and paste them in.
4. **Try it on your computer.**
   - Ask Claude Code: "Install and run the site."
   - Open http://localhost:3000 and http://localhost:3000/feed.
5. **Go live.**
   - In Vercel, choose **Add New → Project**, pick the canopy repo, and add the same keys under Environment Variables. Then deploy.
   - Then go to **Settings → Domains → add itscanopy.com**, and copy the records it shows into your registrar.
6. **Add your photos.**
   - Put wedding photos in `public/photos/` with these names:
     - `hero-left.jpg`, `hero-right.jpg`: portrait, beside the headline
     - `wedding-1.jpg` … `wedding-5.jpg`: portrait, the 3D "Real weddings" carousel
     - `closing.jpg`: landscape, the full-width photo at the end
   - Until a photo is there, its spot shows a soft colour.

## Commands (Claude Code runs these for you)
- `npm install` installs everything
- `npm run dev` runs the site locally at http://localhost:3000
- `npm test` runs the tests
- `npm run typecheck` and `npm run build` check that everything compiles

## Never
- Never share or commit `.env.local` or the Supabase service role key.
- Never turn off Row Level Security in Supabase.
