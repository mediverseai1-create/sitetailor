# SiteTailor

Next.js 16 (App Router, webpack), Tailwind CSS 4, Supabase, Gemini.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. In the Supabase SQL editor run `supabase/schema.sql`, then `supabase/grants.sql`.
4. `npm run dev`

## Hostinger (Node.js Web App, connected to GitHub)
- Framework: Next.js
- Node.js: 22
- Package manager: npm
- Build command: `npm run build` (runs `next build --webpack`)
- Start command: `npm run start`
- Output directory: `.next`

Environment variables (set in the Hostinger dashboard):

| Name | Scope |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public, needed at build time |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public, needed at build time |
| `SUPABASE_SERVICE_ROLE_KEY` | server only (not used yet) |
| `GEMINI_API_KEY` | server only |

Custom domain: add it to the website in hPanel, enable SSL, then in Supabase under
Authentication > URL Configuration set the Site URL and add `https://<domain>/dashboard` and `https://<domain>/reset-password`
as redirect URLs.

## Not built yet
- Payment confirmation (a Stripe webhook that updates `profiles.plan`)

