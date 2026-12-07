# Global Education Foundation — Website

Next.js 16 (App Router, TypeScript, Tailwind CSS v4), deployed to Vercel via GitHub Actions.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Where things live

| What | File |
| --- | --- |
| Nav items, hero slides, radial menu options, loop panels | `src/lib/site.ts` |
| Header (desktop nav + mobile menu) | `src/components/Header.tsx` |
| Hero carousel (video + images) | `src/components/HeroCarousel.tsx` |
| "Book a Consultation" GSAP radial menu (Curriculum, EdTech, Books) | `src/components/ConsultationFab.tsx` |
| Full-screen infinite looping panels (GSAP Observer) | `src/components/FullPagePanels.tsx` |
| Homepage | `src/app/page.tsx` |
| "Coming soon" page for unbuilt routes | `src/app/not-found.tsx` |

### Replacing placeholders

- **Hero video:** drop your file in `public/videos/` and update `src` in `heroSlides` (`src/lib/site.ts`). Keep it a compressed MP4 (H.264, ideally < 10 MB); add a `poster` image for faster first paint.
- **Hero images:** put images in `public/images/` and use paths like `/images/slide-1.jpg`. Once no remote images remain, delete `images.remotePatterns` from `next.config.ts`.
- The placeholder video is MDN's CC0 sample clip; placeholder photos are from Unsplash.

## CI/CD

`.github/workflows/ci-cd.yml`:

1. **Every push & PR** → lint, typecheck, production build.
2. **Pull requests** → if checks pass, deploy a Vercel **preview** and comment the URL on the PR.
3. **Push to `main`** → if checks pass, deploy to Vercel **production**.

Deploys are gated on CI, so Vercel's own Git auto-deploy is disabled in `vercel.json` to avoid double deployments.
Dependabot keeps npm packages and Actions up to date weekly.

## Deployment setup (one-time)

1. `npx vercel login` then `npx vercel link` in this folder (creates `.vercel/project.json`).
2. Create a token at https://vercel.com/account/tokens.
3. Add three repo secrets (Settings → Secrets and variables → Actions), or with the GitHub CLI:

```bash
gh secret set VERCEL_TOKEN        # paste the token
gh secret set VERCEL_ORG_ID       --body "<orgId from .vercel/project.json>"
gh secret set VERCEL_PROJECT_ID   --body "<projectId from .vercel/project.json>"
```

Until the secrets exist, the deploy jobs skip with a notice and CI still runs.
