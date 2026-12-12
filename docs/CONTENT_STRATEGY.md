# Content Strategy

## Positioning

**Name:** Rahmat Suhadi  
**Role:** Software Developer  
**Location:** Yogyakarta, Indonesia  
**Core statement:** I build web applications, dashboards, and digital systems by connecting thoughtful interfaces with reliable engineering.

Rahmat’s portfolio should show a developer who can carry interface work into real application behavior: data, API integration, operational workflows, and full-stack implementation when the project calls for it. The voice is direct, specific, and calm. Evidence comes from project screenshots, clear role descriptions, technologies used, and explanations of technical decisions.

The visual reference is an editorial portfolio, but the content identity is that of a software developer. Handwritten details are marginal notes; project interfaces and implementation context remain the main evidence. Avoid designer-only positioning, fabricated client numbers, testimonials, generic productivity claims, and claims of business outcomes absent from the source material.

## Audience and reading path

- **Recruiters and hiring managers:** identify role, location, skills, project scope, and contact method quickly.
- **Engineering leads:** inspect contribution, challenge, implementation choices, and project screenshots.
- **Clients and collaborators:** understand the kinds of systems Rahmat can build and how he approaches ambiguous work.

A quick scan should answer: who is Rahmat, what does he build, which projects show that work, and how can someone contact him? Case studies then provide technical detail without requiring unsupported metrics.

## Language and terminology

- Use concise English for all public-facing copy and metadata.
- Use **Software Developer** as the main role. Explain frontend depth and full-stack experience in supporting copy rather than stacking titles.
- Prefer “web application,” “dashboard,” “digital system,” “frontend,” “full-stack,” “REST API,” and the project’s actual technology names.
- Use “selected projects” for the homepage and “project archive” for the complete `/projects` list.
- Use first person (“I”) for personal statements and “my contribution” for project roles.
- Preserve official project names and library/framework names.
- Never imply a metric, client endorsement, current availability, or project outcome that is not supported by the source data.

## Homepage hierarchy

1. **Hero:** identity and clear developer positioning, primary route into work, secondary route into About, verified location and social links.
2. **About preview:** a short type-led personal introduction, one factual project count, and a link to the full profile. Avoid repeating the hero portrait. The existing résumé PDF is available, so a download action is valid.
3. **What I build:** four capabilities: Frontend Engineering, Full-stack Applications, Dashboards & Digital Systems, and Performance & API Integration. Descriptions should make each concrete.
4. **Selected projects:** three projects chosen to show different engineering challenges: Khayangan (configurable cloud portal and REST API dashboard), Parisada Meet (internal video conferencing with LiveKit SFU and server-side recording), and Karthi Arta (self-directed offline-first PWA with receipt scanning). CDE remains available in the full archive and case studies.
5. **How I work:** three principles focused on clarifying the problem, building a reliable path through the system, and refining real interface states. This replaces testimonial or client-stat sections.
6. **Contact:** direct email invitation and verified links. Do not claim availability.
7. **Footer:** name, location, concise role, route links, verified social links, and current year.

The homepage must prioritize the name/role, a distinct editorial headline, project evidence, and clear contact. Project card count and technical details should not crowd the first viewport.

## About page strategy

Tell a compact, factual story: Rahmat is a developer based in Yogyakarta who works across frontend interfaces and application systems. Explain the practical interest in making complex workflows understandable and maintainable. Include the current project-based work and internship records, skills grouped by the existing data, and education exactly as supported by the résumé/data. Avoid a fabricated origin story or claims about personality beyond the documented work style.

The résumé is available at `/resume.pdf`. Education records include AMIKOM Yogyakarta (Diploma in Informatics Engineering, 2023–2026) and SMK N 1 Bantul (Software Engineering, 2018–2021). The résumé specifies a 3.91/3.91 GPA; include it only if its formatting is confirmed and it remains appropriate in the final profile.

**Experience timeline note:** the portfolio data lists Carakan Sadha Dirgantara beginning November 2021; the résumé says September 2021. Both support the year 2021, so public timeline copy uses year precision and retains the source files unchanged. The résumé also records a Media Visitama role from January to April 2019 that is absent from `src/data/experiences.json`; it is included in the public timeline from the résumé, with its listed responsibilities rewritten without the résumé's unsupported performance percentages. The résumé and JSON use slightly different role labels for Carakan, so public copy uses the résumé's “Full-stack Web Developer” wording while preserving the source data.

## Project archive strategy

Show all eight existing projects with actual thumbnails, official names, concise role-oriented summaries, category, and real technology tags. Keep the archive easy to scan. Filtering is optional and should only be added if it remains useful with eight entries; it is not needed for launch.

Homepage selection:

- **Khayangan** — frontend work on a cloud server portal; configuration and VM monitoring backed by an internal REST API. Stack in source data: Next.js, TypeScript, Tailwind CSS, REST API consumption, Zustand.
- **Parisada Meet** — full-stack work on an internal meeting platform, including room access, LiveKit SFU, and private server-side recording. Stack: Next.js, TypeScript, Node.js, LiveKit SFU, WebRTC, Tailwind CSS, Zustand.
- **Karthi Arta** — creator/full-stack work on a personal finance PWA with IndexedDB, offline behavior, and Gemini receipt scanning. Stack: Next.js, TypeScript, PWA, IndexedDB, Tailwind CSS, Gemini AI API. A GitHub repository URL is recorded.

The complete archive also retains CDE, Sleman Mart, Taman Budaya Yogyakarta, Tridaya Merauke, and Jalanin. Do not remove records or imply that private projects have public demos.

## Project detail strategy

Use a reusable case-study structure that reflects available evidence:

1. **Overview:** purpose, role, and project context.
2. **Challenge:** the user or workflow problem documented in the project record.
3. **My contribution:** explicitly distinguish Rahmat’s role from the wider project/team.
4. **Implementation:** concrete features or modules listed in the source record.
5. **Technical decisions:** stack and the recorded rationale, rewritten in plain English.
6. **Screenshots:** existing project assets with accurate alt text and responsive sizing.
7. **Links and related projects:** only supplied URLs; preserve previous/next navigation.

Do not force goals, results, metrics, client names, testimonial, or a separate “outcome” section when there is no supporting information. It is acceptable to say what was implemented; do not convert that into a claimed business result.

## Contact page strategy

Use a short invitation, an email link to `rahmatsuhadi32@gmail.com`, and links to the recorded GitHub and LinkedIn profiles. There is no contact form or submission service in the repository; retain a direct-contact experience instead of showing a nonfunctional form. Do not publish the phone number from the résumé unless separately requested.

## SEO content strategy

Use English titles and descriptions that identify Rahmat, Software Developer, Yogyakarta, and relevant project subject matter. Keep every page title and description unique, use one clear H1, preserve project-specific metadata and structured data, and expose all public routes in the sitemap. Avoid repetitive keyword lists in visible content.
