# Rahmat Suhadi Portfolio

An editorial portfolio for Rahmat Suhadi, a software developer based in Yogyakarta. Built with Next.js App Router, React, TypeScript, and Tailwind CSS 4.

## Requirements

- Node.js 20 or later
- pnpm

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). To build for production and run the production server:

```bash
pnpm build
pnpm start
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical public origin when deploying. It defaults to `https://www.mattz.my.id` and is used for canonical links, structured data, the sitemap, robots, and generated social images.

## Project structure

- `src/app` contains the homepage, About, Projects, project case studies, Contact, and metadata routes.
- `src/components/sections` contains the shared navigation, footer, and homepage sections.
- `src/data` contains the profile, project, experience, education, and skill records.
- `public/images` contains the personal photo and project screenshots.
- `docs/REDESIGN_AUDIT.md`, `docs/CONTENT_STRATEGY.md`, `docs/COPYWRITING.md`, and `DESIGN.md` document the redesign decisions.

## Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Deployment

Deploy as a standard Next.js application on Vercel or another Node.js host. Build with `pnpm build`, then run `pnpm start` behind the host's HTTPS proxy. Point the public domain at the deployment and set `NEXT_PUBLIC_SITE_URL` to that canonical origin.
