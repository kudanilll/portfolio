# Achmad Daniel Syahputra's portfolio

![Portfolio preview](public/images/home/og-image.png)

## About This Portfolio

This is my personal portfolio built with **Next.js 16**. It’s a living space for my work, ideas, and experiments.
All motion is handcrafted with **GSAP** for smooth micro-interactions and delightful transitions.

Live at [achmaddaniel.nielcode.com](https://achmaddaniel.nielcode.com), available in English and Indonesian.

## Tech Stack

- Next.js 16 App Router, React 19 and TypeScript 7
- Tailwind CSS 4 through Turbopack, with Biome for lint and format
- GSAP, Lenis and OGL for scroll animation and WebGL
- English and Indonesian at one URL (`/`). `src/proxy.ts` chooses the language from the cookie or browser and defaults to English.
- Deployed on Vercel

## Getting Started

Use Node.js and [Bun](https://bun.sh). The Vercel project runs Node.js 24, and CI uses Bun 1.4.5.

```bash
# 1) Install deps
bun install

# 2) Copy env vars and fill them in
cp .env.example .env

# 3) Start dev server
bun run dev
```

Other scripts:

```bash
bun run build     # production build
bun run start     # serve the production build
bun run lint      # Biome lint, formatting and import order
bun run format    # format with Biome
bun run test:e2e  # Playwright against the production build
```

Run `bunx playwright install chromium` once and `bun run build` before running the tests. Git hooks are configured by `bun install`.

## Content and deployment

Both language versions live in `src/data/`. Routes are in `src/app/(frontend)/`, and the common styles and fonts are in `src/common/`. The app serves the existing public media URLs through rewrites to the relocated files.

The live site runs on the existing Vercel project. CI runs Biome, the Next.js build, Playwright and Lighthouse on every pull request.

### Environment Variables

| Variable                               | Purpose                                      |
| -------------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_CV_EN`                    | Resume link (English) for the hero button    |
| `NEXT_PUBLIC_CV_ID`                    | Resume link (Indonesian) for the hero button |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token     |

## Get In Touch

Want to collaborate or just say hi? I'm always open to interesting conversations!

- **Email**: <achmaddaniel@nielcode.com>
- **LinkedIn**: [Achmad Daniel](https://www.linkedin.com/in/achmaddaniel)

## Support

If you find value in my projects, consider [buying me a coffee](https://www.buymeacoffee.com/kudanil)! Your support fuels my passion and helps me continue creating.

Made by Achmad Daniel.
