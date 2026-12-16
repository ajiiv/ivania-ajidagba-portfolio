# STATE — ivania-ajidagba-portfolio
Updated: 15 Dec 2026

## What this is
Ivania Ajidagba's portfolio and personal-brand site — Next.js 16.5 front end with a small
FastAPI contact API. It is her shop window for freelance and full-time work.

## Where it runs
- Local: `npm run dev` → http://localhost:3000
- Backend: Supabase — table `public.portfolio_messages`, RLS on, written server-side with the
  service role only. Project ref and keys are in `.env` (git-ignored); see `.env.example`.
- API: one Vercel Python function, `api/index.py`, routes under `/api/py/*`
- Deployed: https://ivania-ajidagba.vercel.app — **auto-deploys from `master`, so master is production**

## Done
- Crystal hero (`components/ui/prism-hero.tsx` + `prism-hero-section.tsx`, R3F). Verified live.
- Glass rail nav from `lg` up (`components/site-sidebar.tsx`); `SiteNav` top bar below `lg`.
  Scroll-spy, smooth scroll, hash rewrite — all verified live at 1396px.
- Four projects dealt in on scroll (`components/work-deal.tsx`), five ship steps
  (`components/ship-deal.tsx`), both on `components/ui/card-deal.tsx`.
- Rail-clearance fixes for every section (commits `5c4c957`, `8e6c70b`).
- **Mobile checked on the live site, 15 Dec 2026** (Ivania, on her own phone): below `lg` the
  top bar replaces the rail and its links scroll correctly, the crystal hero renders, and both
  scroll-pinned sections land their cards. Checked by eye, not profiled.
- Full CV text is in `CLAUDE.md` as reference. It is still never published on the site.

## In progress
Nothing half-written. Working tree is clean; `master` == `origin/master` at `8e6c70b`.

## Next
1. **Rotate the 21st.dev API key** (it lives in the MCP config outside this repo). It was read
   into a chat on 15 Dec, so by rule 6 of the recovery workflow it is burned.
2. Run Lighthouse. Never run since the 3D work landed — still the main unknown.
3. Test the *other* mobile platform. One phone passed on 15 Dec (below), but iPhone and Android
   render WebGL and scroll-pinning differently, so one pass does not cover both.
4. Rest of `TASKS.md`: confirm the Duniate 70% figure, Lash by Rita admin password, Nestwell push.

## Gotchas
- `card-deal.tsx` draws **each card face 50 times** (24 strips x 2 copies + the flat face). Use a
  CSS `background-image`, never `<img>`/`next/image`, or you get 200 image elements in one section.
- `PrismHero` renders its headline only as a WebGL texture — no real heading. The `sr-only` `<h1>`
  in `prism-hero-section.tsx` is load-bearing for accessibility and SEO. Do not remove it.
- Its `background`/`tint`/`accent` go into `THREE.Color`, which cannot parse a CSS custom
  property, so those literal hex values cannot be swapped for tokens.
- The rail is fixed at 16px and 68px wide (16–84px). Any new full-bleed section needs left
  clearance past it at `lg`, or its heading ends up under the glass.
- `components/ui/` is eslint-ignored: `tsc` and the browser are the only cover there.
- `components/ui/halo-ring-hero.tsx` and `ringCards()` in `content/projects.ts` are orphaned by
  the hero swap. Left in place deliberately, not dead-code to "clean up" without asking.

## Never do
- Never run `shadcn init` — it overwrites `components.json` and rewrites the tokens in
  `app/globals.css`. Add components with the local 4.23.1 CLI.
- Never publish, link or make the CV downloadable. Never commit anything from `cv/`.
- Never expose the Supabase service-role key to the client; never prefix a secret `NEXT_PUBLIC_`.
- Never run `tests/e2e.mjs` against production — it submits the real contact form.
- Never add an external script, font or API origin without updating the CSP in `next.config.ts`.
- Never commit with the personal gmail — use the GitHub noreply address already set in git config.
