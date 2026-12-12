# Portfolio Redesign Audit

**Audit date:** 2026-12-12  
**Scope:** Repository and existing implementation before this redesign pass. The worktree already contained uncommitted edits at audit time; those edits are retained and are not treated as a clean baseline.

## 1. Current architecture

- **Framework:** Next.js 16.2.6 App Router, React 19.2.4, TypeScript 5, Tailwind CSS 4.
- **Package manager:** pnpm workspace/lockfile; scripts provide `dev`, `build`, `start`, `lint`, and formatting. Biome supplies lint/format checks.
- **Routing:** App Router under `src/app`; project case studies use `/projects/[slug]` with static params generated from JSON data.
- **Styling:** Tailwind utility classes plus CSS custom properties in `src/app/globals.css`. There is no component CSS framework beyond Tailwind.
- **Data:** Local JSON under `src/data` for profile, projects, experiences, education, and skills; typed accessors live in `src/lib/data.ts`.
- **Images:** `public/images`, including real project screenshots, a candid portrait at `public/images/me.webp`, a plant detail image, and generated portrait assets. `public/images/me-portrait.png` is byte-identical to `Gemini_Generated_Image_b2t2shb2t2shb2t2.png`; it is not suitable for the brief's real-photo requirement. Case-study images are WebP. `public/resume.pdf` exists and is a one-page PDF.
- **Fonts:** Next Font Google currently loads Bricolage Grotesque, Plus Jakarta Sans, and IBM Plex Mono. CSS currently assigns Georgia as display despite loading Bricolage. The requested DM Serif Display / DM Sans / Caveat system is not configured.
- **Motion/interactions:** GSAP 3.15 and `@gsap/react`, with ScrollTrigger, SplitText, ScrambleText, ScrollTo, and Flip registered in `src/lib/gsap.ts`. Existing usage includes hero animation, reading progress, footer and case-study reveals, and screenshot lightbox motion. No Framer Motion dependency is installed.
- **Image rendering:** `next/image` is used on project thumbnails and hero/profile imagery. Most project assets are already WebP.

## 2. Existing page structure and routes

| Route | Current implementation | Notes |
|---|---|---|
| `/` | `src/app/page.tsx`; hero plus `HomeShowcase` | Includes JSON-LD Person/ProfilePage/WebSite data. Global footer is rendered from homepage. |
| `/about` | `src/app/about/page.tsx` | Experience, skills, and education rendered from data; currently a compact single-file implementation. |
| `/projects` | `src/app/projects/page.tsx` | Archive grid, all eight project records. |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` plus `client.tsx` | Case-study content, tech stack, screenshots/lightbox, previous/next links, per-project metadata and JSON-LD. |
| `/contact` | `src/app/contact/page.tsx` | Verified email, GitHub, LinkedIn links; no form. |
| not found | `src/app/not-found.tsx` | Custom 404 with return-home link. |
| error boundary | `src/app/error.tsx` | Retry control for route-level errors. |
| sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` | Generated using current project list and site URL. |
| metadata images | `opengraph-image.tsx`, `twitter-image.tsx`, project equivalents, icon routes | Existing generated metadata image routes should be retained and checked after redesign. |
| other routes | `/llms.txt`, `/manifest`, `/apple-icon`, `/icon` | Existing routes/features to preserve. |

The root layout currently supplies the fixed navigation, reading-progress indicator, skip link, global font setup, and base metadata. The footer is currently rendered from the homepage rather than the root layout, so inner pages do not share it consistently.

## 3. Current design and consistency problems

- `DESIGN.md` documents a dark-first “Systems Monograph” with Bricolage Grotesque, Plus Jakarta Sans, IBM Plex Mono, vermilion, and a manual theme toggle. This conflicts with the warm ivory, serif-led editorial direction requested in the brief and with the uncommitted warm palette already present in `globals.css` and the homepage components.
- The current stylesheet defines a warm ivory background and terracotta accent, but its muted colors and heading font usage are not yet a complete semantic token system. `layout.tsx` still loads fonts that the CSS no longer uses as the main display font.
- Some homepage composition has begun moving toward the reference (warm background, portrait, rounded image areas, serif headings), but the current content uses a three-item service list and broad promotional phrases rather than the requested four developer capabilities and concise positioning.
- Existing archive and detail pages retain a more utilitarian card/grid system than the reference. On project cards, long names and tech chips add visual density; detail pages are text-first but currently use Indonesian labels and a narrow single column.
- Existing warm elements risk becoming decoration without a defined visual grammar. The design system needs to specify restrained handwritten accents, pastel usage, image framing, varied editorial layouts, and developer-specific visual evidence (screenshots, systems, stacks) rather than designer-centric portfolio tropes.
- Mobile navigation exists, but the final responsive behavior and section-specific layouts are not documented as a coherent system.

## 4. Content and factuality problems

- UI copy and profile/project records are primarily Indonesian, while the requested portfolio copy is natural, concise English. Content needs a consistent language decision and a complete copy set for every route.
- Profile positioning is currently “Frontend & Fullstack Developer,” while the requested public role is “Software Developer.” The revised language should show frontend depth and end-to-end capability without overclaiming.
- Project data is useful and detailed, but it is written in long, jargon-heavy Indonesian sentences. Rewrite for scanability and explain actual contributions in plain English.
- There are eight project entries with real screenshots. Four are marked featured: Khayangan, Parisada Meet, CDE, and Karthi Arta. These are the strongest first candidates for the homepage because they span cloud provisioning, realtime communication, construction document workflows, and a self-directed PWA. Sleman Mart is also credible and has screenshots, but its data currently marks it unfeatured.
- All project live URLs are null; only Karthi Arta has a repository URL. Do not add demo/repository links to other projects without confirmation.
- Some source descriptions contain claims that need cautious wording (for example, encryption, adaptive bitrate, security, and claimed operational outcomes). Keep only implementation facts present in data, and avoid outcomes or metrics not documented.
- Experience and education records exist, but their dates and credentials should be presented exactly as supplied. The résumé includes a Media Visitama role (January to April 2019) not present in `src/data/experiences.json`; this role can be added to the public timeline from the résumé while omitting its unsupported performance percentages. The Carakan start month differs between résumé and JSON (September versus November 2021); display only the shared year unless reconciled. Do not derive a years-of-experience badge from the earliest role because it can overstate or become stale.
- Email, GitHub, LinkedIn, a one-page resume, and a location in Yogyakarta are present in project data. Availability is not present and should not be claimed.
- No testimonials or client metrics are recorded; do not create them.

## 5. Technical and accessibility problems

- Global metadata has a canonical URL for `/`, but page-specific metadata is inconsistent. About, projects archive, and contact lack explicit canonical/Open Graph coverage; project detail does better.
- The root metadata uses Indonesian title descriptions and locale (`id_ID`), while the requested copy direction is English. Metadata and document language need to match the chosen content language.
- `sitemap.ts` currently lists the homepage and project details but omits `/about`, `/projects`, and `/contact`.
- The web manifest still advertises a dark `#0C0E12` theme even though current CSS and requested redesign use a warm light palette.
- The homepage creates `knowsAbout` from project stacks, which is useful structured data, though it calls `getProjects()` twice and should use one source variable.
- The hero supplies a fixed image size and high priority; project images use `sizes`. Check crop/alt text and layout stability as layouts change.
- The screenshot lightbox is keyboard-dismissible and has carousel keys, but focus is not trapped/restored and the dialog content is not a native `<dialog>`. Verify keyboard behavior and improve if touched.
- Mobile menu supports Escape and `aria-expanded`; it should also close on route selection (currently does) and preserve visible focus.
- The app has reduced-motion handling in several GSAP paths and CSS scroll behavior, but behavior is implemented unevenly. Consolidate motion policy and avoid animation dependencies where static/CSS behavior is sufficient.
- Some page markup is compressed into long JSX lines, making content/accessibility review difficult. Refactor affected pages into maintainable components during implementation.
- Contact has functional mailto/social links and no form. Keep that behavior; do not show a nonfunctional form.

## 6. SEO and performance baseline

- Positive: Next metadata API is in use; project pages generate static params, project-specific titles/descriptions/canonicals, Open Graph/Twitter metadata, JSON-LD, and image sitemap entries. `robots.ts`, `sitemap.ts`, route metadata image generators, and an `llms.txt` route already exist.
- Risks: canonical coverage and sitemap route coverage are incomplete; English copy should be reflected in metadata locale/document language; the manifest theme is stale; homepage schema currently uses project stack terms as `knowsAbout` rather than the profile skills data.
- Positive: local assets avoid third-party image requests; project screenshots are mostly WebP; static JSON-backed pages should be straightforward to prerender.
- Risks: the current motion stack is broader than necessary for the brief. Preserve GSAP only where it provides a useful existing interaction; avoid adding Framer Motion or other packages without need.
- No site build or accessibility/performance report was run during this read-only audit.

## 7. Recommended implementation strategy

1. Preserve Next.js App Router, JSON-backed content, existing route URLs, metadata image routes, generated sitemap/robots, project detail static generation, resume, social links, screenshots, screenshot lightbox, and custom 404.
2. Complete the factual content inventory first. Establish the homepage narrative and English copy before restructuring components. Treat project JSON, résumé, and available assets as source of truth.
3. Replace the contradictory dark monograph guidance in `DESIGN.md` with a warm editorial system based on the supplied reference: ivory ground, charcoal type, DM Serif Display / DM Sans / Caveat, selective pastel fields, restrained terracotta marks, asymmetry, and technical project evidence.
4. Keep the visual identity recognizable as a software developer’s portfolio: product screenshots and case-study context carry the visual weight; handwritten notes are annotations, not the main visual language; avoid designer services, fabricated client stats, testimonial cards, and software-logo walls.
5. Rework the homepage in the specified sequence using reusable section components. Use the actual portrait assets and project screenshots. Keep the project list as a curated selection plus a clear archive route.
6. Redesign About, Projects, case-study, Contact, and 404 pages under the same content and layout rules. Use explicit unknowns sparingly; do not create placeholder facts.
7. Consolidate palette/font/layout tokens in `globals.css` and `DESIGN.md`; keep interactions keyboard accessible and honor reduced motion. Prefer CSS transitions and existing GSAP where appropriate.
8. Complete SEO coverage for every route, align language and metadata, retain generated image routes and JSON-LD, and include static routes in the sitemap.
9. Validate after implementation using the repository’s available lint, typecheck, build, link/asset, and responsive checks. Record results in `docs/REDESIGN_PROGRESS.md`.

## 8. Existing features and data that must be preserved

- Routes: `/`, `/about`, `/projects`, `/projects/[slug]`, and `/contact`, plus the custom 404.
- Eight project slugs and all supplied project summaries, challenge/solution details, stacks, role descriptions, screenshots, and available links.
- Existing project categories and featured flags unless the curated homepage selection is intentionally changed based on content evidence.
- Existing experience, education, and skills records.
- Profile name, Yogyakarta location, portrait URL, email, GitHub, LinkedIn, and résumé PDF.
- Project case-study static generation, metadata, JSON-LD, screenshots, lightbox, and adjacent project navigation.
- Sitemap, robots, manifest, icons, Open Graph/Twitter image routes, and `/llms.txt`.
- Accessible skip link, mobile navigation, visible focus styles, and reduced-motion support.
- Existing screenshots and portrait assets. No random stock/fake person images should replace them.

## Worktree note

At audit time, Git reported pre-existing staged, unstaged, and untracked changes, including edits to the warm homepage, styles, profile tagline, added images, About/Contact/Projects routes, and a Stitch design exploration directory. These changes were inspected but not overwritten. Any subsequent edits must preserve unrelated work and build on the current workspace state.

## Visual refinement addendum

- The supplied transparent portrait is stored as `public/images/me-casual.webp` and now leads the homepage. The About route uses the separate real portrait `public/images/me.webp`; the homepage About preview is typography-led to avoid repeating the hero photo.
- The supplied workspace still life was optimized to `public/images/workspace-still-life.webp` (1920×1080, 181 KB) and replaces the prior plant detail in the contact CTA.
- Homepage work now features Khayangan, Parisada Meet, and Karthi Arta with existing screenshots. CDE remains in the complete projects archive.
