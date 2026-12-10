# blackstallion.academy

Website for The Black Stallion Academy of Horsemanship (BSAH). Next.js 16 · React 19 · Tailwind CSS 4 · Motion · Lenis.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## Folder map

| Path | What lives there |
| --- | --- |
| `app/` | Routes (one folder per page), `layout.tsx`, `actions.ts` (lead-form server action), self-hosted fonts in `app/fonts/` |
| `components/film/` | Reel grammar: Headline, PinnedScene, FilmImage, EndCard, Intermission |
| `components/motion/` | Smooth scroll, loader, count-up, dust, seal stamp |
| `components/sections/<page>/` | The scenes for each page |
| `components/site/` | Nav and footer |
| `components/brand/` | Crest, monogram, wordmark |
| `lib/content/` | All copy and data, typed (one file per area) |
| `public/` | `brand/` SVGs and `media/` (local images, optional) |
| `scripts/fetch-media.sh` | Downloads the placeholder stills into `public/media` |
| `docs/BLUEPRINT.md` | Source of truth for design, copy and layout |
| `docs/reference/` | Client specs (PRDs, brand, legal, 3D), not shipped |

## Images

By default images load from the Higgsfield CDN, so the site works on Vercel with no extra step. To self-host them: `sh scripts/fetch-media.sh`, set `NEXT_PUBLIC_LOCAL_MEDIA=1`, restart.

## Deploy (Vercel)

Import the repo (or run `npx vercel`). Framework preset: Next.js.

The site builds and runs with no environment variables: forms then say plainly that online submissions are not connected,
and sign-in, registration and passports show their "not switched on" pages. A working deployment needs the variables listed in
`docs/ENVIRONMENT_VARIABLES.md` (names and purposes only; values go in Vercel, never in the repository). The core set is
`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `FORMSPREE_ENDPOINT`,
`RATE_LIMIT_SALT` and `TRUSTEE_SESSION_SECRET`; set `NEXT_PUBLIC_SITE_URL` once the domain is live. Payments stay off until the three `RAZORPAY_*`
variables are set. Search engines index the production deployment only (`NEXT_PUBLIC_ALLOW_INDEXING=0` turns that off); see `docs/SEO.md`.

Launch steps for the owner: `docs/LAUNCH_DAY.md`.

## Tests

`npm test` (unit), `npm run typecheck`, `npm run lint`, `npm run build`, then `npm run test:e2e` against that production
build (set `BSAH_PLAYWRIGHT_MODULE` to a Playwright install if it is not in `node_modules`).
