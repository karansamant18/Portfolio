# Karan Samant — Portfolio

Single-page portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion. It is a static export, so it deploys anywhere.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in ./out
```

## Edit content

Everything lives in [`src/data/content.ts`](src/data/content.ts). Components don't hold copy, so you rarely need to touch them.

- Store, website and GitHub links that are still `REPLACE_ME` stay hidden on their card until you fill them in.
- The intro (`site.tagline`, `site.support`) and About text (`about.paragraph`, `about.stats`) are in the same file.
- Toggle the "Open to opportunities" pill with `openToWork`.
- `site.description` is the short text used for search results and share previews.

### Links still to fill in

| Where (`content.ts`) | What to provide |
|---|---|
| `workApps[0].links.appStore` / `playStore` (Blinkx Edge) | App Store and Google Play URLs |
| `featuredProject.links.live` | GrowthLens live site |
| `featuredProject.links.appStore` / `playStore` | GrowthLens store URLs |
| `featuredProject.links.github` | GrowthLens repo URL |

LinkedIn, GitHub, the JM Pro store links and the research paper link are already set.

## Images and files

- `public/Karan_Samant_CV.pdf`: the Download CV file. Replace it to update your CV.
- `public/og.png`: the 1200×630 share preview shown on LinkedIn, WhatsApp and similar. Re-make it if your headline changes.
- `public/images/jmpro/`, `public/images/edge/`: app screenshots. Both sets already include a phone bezel, so no extra frame is drawn.
- `public/images/growthlens/`: GrowthLens screens. They are design mockups. To use real screenshots, replace the files or edit `featuredProject.webImages` / `mobileImages`.

## Background dots

`src/components/DotField.tsx` draws the dotted background on a canvas. Dots near the cursor swell and ease away, and dots are left out near any text. Size, reach and push are constants at the top of that file. With reduced motion on, the grid is static.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo. Vercel detects Next.js; keep the defaults.
3. Deploy. Every push to `main` redeploys.

Share previews, `robots.txt` and the sitemap use the site URL. On Vercel this is picked up automatically from the project's production URL. With a custom domain, set the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://karansamant.dev`) in the Vercel project settings and redeploy.

For GitHub Pages, run `npm run build` and publish the `out/` folder (set `basePath` in `next.config.mjs` if serving from a sub-path).
