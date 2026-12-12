---
name: "Creative Paper Portfolio"
description: "A tactile, paper-inspired editorial notebook design system for an independent software developer portfolio."
---

# DESIGN.md — Creative Paper Portfolio

> Visual direction: a playful, tactile, paper-inspired portfolio for an independent software developer. It should feel like a thoughtfully assembled creative notebook or editorial scrapbook — expressive, human, and a little unexpected — while keeping the work easy to explore and the content easy to read.

## 1. Design intent

### Core idea

Build the visual identity around **paper, notes, and collected fragments**. Imagine a personal working notebook that has evolved into a digital portfolio: ruled pages, paper labels, sticky notes, taped photographs, handwritten annotations, stamped metadata, and bold editorial headlines.

The result should feel:
- Creative and expressive, not corporate or overly polished.
- Personal and approachable, without becoming childish or messy.
- Editorial and carefully art-directed, with an intentional visual rhythm.
- Easy to scan, navigate, and trust as a developer portfolio.

### Design balance

Use a **70/20/10 balance**:
- 70%: calm paper surfaces, whitespace, readable typography, and restrained structure.
- 20%: editorial composition, asymmetry, overlapping cards, photo collages, and ruled-paper details.
- 10%: colorful accents, stickers, doodles, stamps, and playful micro-interactions.

The paper aesthetic is a design language, not a literal notebook simulator. Keep content hierarchy and usability stronger than decoration.

### Audience and personality

The portfolio represents a software developer who builds useful web applications, business tools, and digital products. The personality is curious, hands-on, experimental, detail-aware, and friendly.

Avoid the visual language of a corporate agency, enterprise dashboard, crypto landing page, or generic AI-generated tech portfolio.

## 2. Visual principles

1. **Paper is the canvas.** Use warm off-white surfaces with very subtle ruled lines or paper grain. The texture must never reduce text contrast.
2. **Editorial typography leads.** Use large condensed display headings, clear body text, and small monospaced labels for metadata.
3. **Composition should feel collected.** Arrange selected images and notes like objects on a desk: slightly offset, layered, taped, pinned, or placed at varied angles.
4. **Color behaves like stationery.** Use a small set of pastel and vivid paper accents. Color marks importance, category, or personality; it is not decoration on every element.
5. **Keep the grid underneath the playfulness.** Layouts can be asymmetric, but alignment, spacing, and responsive behavior must remain intentional.
6. **Show real work.** Product screenshots, interface details, diagrams, and implementation evidence should take priority over generic stock imagery.
7. **Motion should feel physical but subtle.** Cards may lift, notes may slide into place, and labels may appear with a small handwritten feel. Avoid excessive bouncing or constant animation.

## 3. Color system

Use the following tokens as the initial palette. Keep the page predominantly light and paper-based. Do not revert to the earlier dark/emerald corporate direction.

| Token | Hex | Usage |
|---|---|---|
| `--paper` | `#F8F7F1` | Main page background |
| `--paper-white` | `#FFFDF8` | Cards, sheets, image mounts |
| `--paper-muted` | `#F0EEE5` | Secondary paper panels |
| `--ink` | `#1D1D1B` | Main text, strong borders |
| `--ink-soft` | `#5D5B55` | Secondary text |
| `--rule` | `#DCE1DC` | Ruled-paper lines, subtle dividers |
| `--yellow` | `#F4D35E` | Primary highlight, active nav, sticky notes |
| `--mint` | `#BFE3D0` | Secondary highlight, tags |
| `--pink` | `#F2B8C6` | Accent notes, selected labels |
| `--sky` | `#B9D2F2` | Secondary cards, annotations |
| `--blue` | `#4666B0` | Strong accent used sparingly |
| `--coral` | `#F19A7A` | Small emphasis, decorative marks |
| `--success` | `#4D8A69` | Success states only |
| `--danger` | `#C64E4E` | Error states only |

### Color rules

- Use `--paper` for the global canvas and `--paper-white` for important content sheets.
- Use `--ink` for body text and headings. Avoid low-contrast pastel text for important information.
- Yellow is the main signature accent. Mint, pink, and sky are supporting accents.
- Use one dominant accent per section or card. Do not use every accent color at once.
- Use strong blue and coral for occasional contrast, not as competing primary colors.
- Status labels must remain understandable through text, not color alone.

```yaml
colors:
  primary: "#1D1D1B"
  on-primary: "#F8F7F1"
  paper: "#F8F7F1"
  on-paper: "#1D1D1B"
  paper-white: "#FFFDF8"
  on-paper-white: "#1D1D1B"
  paper-muted: "#F0EEE5"
  on-paper-muted: "#1D1D1B"
  ink: "#1D1D1B"
  on-ink: "#F8F7F1"
  ink-soft: "#5D5B55"
  rule: "#DCE1DC"
  yellow: "#F4D35E"
  on-yellow: "#1D1D1B"
  mint: "#BFE3D0"
  on-mint: "#1D1D1B"
  pink: "#F2B8C6"
  on-pink: "#1D1D1B"
  sky: "#B9D2F2"
  on-sky: "#1D1D1B"
  blue: "#4666B0"
  on-blue: "#FFFDF8"
  coral: "#F19A7A"
  on-coral: "#1D1D1B"
  success: "#4D8A69"
  on-success: "#151414"
  danger: "#C64E4E"
  on-danger: "#FFFEFA"
```

## 4. Typography

Use a small, purposeful type system. The site should combine expressive editorial titles with highly readable body copy.

### Recommended font roles

- **Display / page titles:** `Bebas Neue` — condensed, bold, uppercase editorial headings.
- **Body / UI:** `DM Sans` — clear and friendly for paragraphs, navigation, buttons, and interface labels.
- **Handwritten accent:** `Caveat` — only for short annotations, arrows, tiny notes, and playful labels.
- **Technical metadata:** `IBM Plex Mono` — dates, stack labels, project indexes, small overlines, and code-related details.

If a font is unavailable, use a visually similar sans-serif fallback. Never use the handwritten face for paragraphs or essential instructions.

### Type hierarchy

- Hero title: oversized, condensed, high-impact; allow intentional line breaks.
- Page title: large display type, usually uppercase.
- Section title: bold and clear, smaller than the page title.
- Body: comfortable line-height around 1.55–1.75 and readable measure.
- Metadata: small uppercase or monospaced text with clear contrast.
- Handwritten notes: short, irregular accents that add personality without carrying essential meaning.

### Typography rules

- Prefer short, confident headings over long marketing slogans.
- Do not set long paragraphs in all caps.
- Do not overuse handwritten fonts, outline text, or extreme letter spacing.
- Maintain a clear hierarchy between display headings, section headings, body copy, and metadata.

```yaml
typography:
  display-xl:
    fontFamily: "Bebas Neue"
    fontSize: 88px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: 0.5px
  display-xl-mobile:
    fontFamily: "Bebas Neue"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: 0.25px
  display-lg:
    fontFamily: "Bebas Neue"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: 0.5px
  display-lg-mobile:
    fontFamily: "Bebas Neue"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: 0.25px
  headline-lg:
    fontFamily: "Bebas Neue"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: 0.5px
  headline-lg-mobile:
    fontFamily: "Bebas Neue"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: 0.25px
  headline-md:
    fontFamily: "Bebas Neue"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.5px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.25px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.2px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0.3px
  hand-lg:
    fontFamily: "Caveat"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0px
  hand-md:
    fontFamily: "Caveat"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0px
  hand-sm:
    fontFamily: "Caveat"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.5px
```

## 5. Paper surfaces and texture

### Main canvas

The default page background is warm off-white. A subtle horizontal ruled-paper pattern may be created with a low-opacity repeating linear gradient. Lines should be barely visible and should not pass strongly through text or dense content.

Suggested CSS treatment:

```css
.paper-canvas {
  background-color: var(--paper);
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 31px,
    rgba(105, 125, 120, 0.12) 32px
  );
}
```

Use the ruled pattern selectively. For sections with a lot of screenshots or dense copy, use a clean paper surface instead.

### Paper cards

- Use warm white or muted paper backgrounds.
- Prefer thin ink borders, subtle shadows, and slightly imperfect visual details.
- Use small corner radius values; cards should feel like paper objects, not glossy SaaS panels.
- A few cards may have a tiny rotation (roughly `-1deg` to `1deg`). Keep the text and interactive controls upright.
- Use tape, paper clips, pins, or folded-corner details sparingly and only as decorative layers.

### Sticky notes and labels

- Sticky notes may use yellow, mint, pink, or sky surfaces.
- Slightly offset or rotate them to create a collected-notes effect.
- Use them for brief annotations, project tags, small facts, or playful calls to action.
- Keep labels compact and readable; do not place long paragraphs on a tilted note.

### Photo treatment

- Use real project screenshots, product previews, workspace imagery, and purposeful portraits.
- Photos may sit inside paper mounts with a border, caption, tape, or offset shadow.
- Use varied aspect ratios for editorial rhythm, but keep project thumbnails consistent within the same grid.
- Avoid generic stock photos of programmers, neon code screens, and random 3D illustrations.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 6px
  full: 9999px
```

## 6. Layout and composition

### Global layout

- Use a centered content area with a maximum width around `1200–1280px` on large screens.
- Use a responsive 12-column grid on desktop.
- Maintain generous whitespace around hero and section headings.
- Alternate between balanced grids and asymmetric editorial compositions.
- Use deliberate overlap only where it does not obscure content or interaction.

### Composition patterns

Use a small collection of repeatable patterns:

- **Notebook spread:** a wide paper sheet with a small side annotation or pinned image.
- **Editorial hero:** large display name or headline, short positioning statement, a compact CTA, and 1–3 small paper labels.
- **Scrapbook collage:** a controlled cluster of screenshots, photographs, and notes with different sizes and slight offsets.
- **Project index:** clear numbered or dated list with a strong image preview and concise project summary.
- **Case-study sheet:** project title, status/date/role metadata, a large project image, then clearly structured content sections.
- **Contact note:** a simple message-like paper card with a clear action and a small playful accent.

### Responsive behavior

- Desktop: use layered collages and asymmetric columns where appropriate.
- Tablet: reduce overlapping elements and simplify multi-column layouts.
- Mobile: stack content into a clear single-column flow; do not preserve desktop collage overlap at the cost of readability.
- Decorative rotations should be reduced or removed on small screens.
- Keep navigation simple and all touch targets at least 44px high where practical.
- Prevent horizontal scrolling caused by oversized headings, decorative stickers, or collage images.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## 7. Navigation and shared components

### Navigation

Create a compact navigation bar that feels like a small printed index or notebook toolbar.

- Links: Home, About, Work, Playground, Contact.
- Use short labels and a clear active state, such as a yellow highlight, small dot, or underline.
- The navigation should remain visually quiet compared with the page title.
- On mobile, collapse into a clear menu with accessible labels and visible focus states.

### Buttons and links

- Primary CTA: dark ink background with light text, or a yellow paper surface with a strong ink border. Choose one treatment consistently.
- Secondary CTA: outlined paper button or simple underlined text link.
- Use clear action labels such as “View project”, “Explore the work”, and “Get in touch”.
- Hover states may shift a button slightly, reveal a small arrow, or lift the paper surface. Do not make the entire interface wobble.

### Tags and metadata

- Use compact paper labels for technology, category, role, and project status.
- Use monospaced or uppercase labels for dates, indexes, and technical metadata.
- Keep technology tags selective; show the technologies that matter instead of listing every tool used.
- Distinguish project status with explicit text: `Live`, `In development`, `Prototype`, or `Concept`.

### Cards

- Cards should look like pieces of paper placed on the canvas.
- Use strong image previews and concise text.
- Keep card layouts consistent enough to compare projects.
- Make hover and focus states obvious; do not rely on rotation alone to indicate interactivity.

## 8. Imagery and graphic elements

### Preferred imagery

1. Actual screenshots of applications and websites.
2. Product mockups that faithfully represent the implemented or designed interface.
3. Detail crops of UI components, workflows, and responsive layouts.
4. Personal workspace or portrait images, only when available and intentionally used (specifically `uploads/gemini_generated_image_9zn6s29zn6s29zn6-1b4428.png` — a clean studio portrait of the developer, mounted in a paper frame with subtle tape or offset shadow on the About or Hero spread).
5. Small original doodles, icons, diagrams, and abstract marks.

### Decorative vocabulary

Use a restrained selection of:
- Hand-drawn arrows and underlines.
- Small stars, circles, ticks, and scribbles.
- Tape strips, paper clips, pins, and page tabs.
- Stamps, issue numbers, dates, and handwritten side notes.
- Cut-paper shapes and imperfect rectangular frames.

Decorative elements should support the composition and never compete with the project itself. Avoid emoji as a substitute for a coherent icon system.

## 9. Motion and interaction direction

Motion should reinforce the physical paper metaphor while remaining fast and unobtrusive.

### Recommended interactions

- Page content: gentle fade plus small vertical movement on entry.
- Paper cards: lift by a few pixels on hover, with a subtle shadow change.
- Sticky notes: slight positional shift or tiny rotation on hover.
- Image collage: controlled staggered entrance, not a long animation sequence.
- Navigation: smooth highlight or underline transition.
- Project transitions: simple directional movement or fade; preserve orientation and context.

### Timing and accessibility

- Typical micro-interactions: around `160–240ms`.
- Larger entrance transitions: around `300–500ms`.
- Use restrained easing; avoid elastic or exaggerated bounce by default.
- Respect `prefers-reduced-motion` and provide a usable reduced-motion experience.
- Never hide important content behind an animation or require hover to reveal essential information.
- Avoid continuous floating, spinning, or parallax on every decorative element.

```yaml
motion:
  paper-lift:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
  note-shift:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
  page-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
```

## 10. Content and portfolio conventions

The visual design must serve a credible software developer portfolio. Creative presentation must not invent project facts.

### Project information

Use only verified information for:
- Project name and description.
- Project status.
- Role and responsibilities.
- Technology stack.
- Screenshots and links.
- Outcomes, metrics, and testimonials.

Do not fabricate client names, users, revenue, performance improvements, team size, awards, testimonials, or project results.

### Current project status guidance

Use honest status labels based on the actual state of each project:
- **Motuba:** Live website.
- **Pendar:** In development.
- **Retail Stock Opname:** Prototype / in development, depending on the current build state.
- **Fuel Track:** In development.
- **EduCore:** Include only if there is enough real work to show; otherwise omit or label clearly as a concept.

Do not present planned features as shipped features. Separate implemented capabilities from ideas or future work.

### Writing tone

- First-person, direct, friendly, and specific.
- Explain the problem, what was built, and the decisions made.
- Prefer concrete descriptions over exaggerated claims.
- Keep the copy human and concise; do not fill space with generic statements such as “passionate about innovation”.

## 11. Accessibility and usability

- Maintain WCAG-conscious contrast for all text and interactive elements.
- Never use pastel colors as the only text color on a light paper background.
- Provide visible keyboard focus states with a clear ink outline or high-contrast highlight.
- Give meaningful images descriptive alt text; decorative images should use empty alt text.
- Use semantic headings in logical order.
- Ensure controls have accessible names and links are distinguishable from plain text.
- Make project status and feedback states understandable without color alone.
- Keep body text comfortably readable on mobile.

## 12. Design tokens

Use these as the shared starting point for implementation. Components may introduce additional tokens only when they solve a clear, reusable need.

```css
:root {
  /* Paper and ink */
  --paper: #F8F7F1;
  --paper-white: #FFFDF8;
  --paper-muted: #F0EEE5;
  --ink: #1D1D1B;
  --ink-soft: #5D5B55;
  --rule: #DCE1DC;

  /* Stationery accents */
  --yellow: #F4D35E;
  --mint: #BFE3D0;
  --pink: #F2B8C6;
  --sky: #B9D2F2;
  --blue: #4666B0;
  --coral: #F19A7A;

  /* Semantic states */
  --success: #4D8A69;
  --danger: #C64E4E;

  /* Typography */
  --font-display: "Bebas Neue", sans-serif;
  --font-body: "DM Sans", sans-serif;
  --font-hand: "Caveat", cursive;
  --font-mono: "IBM Plex Mono", monospace;

  /* Layout */
  --content-width: 1240px;
  --page-gutter: clamp(20px, 4vw, 64px);
  --section-space: clamp(72px, 10vw, 140px);

  /* Shape and depth */
  --border-ink: 1px solid var(--ink);
  --shadow-paper: 3px 5px 0 rgba(29, 29, 27, 0.10);
  --shadow-paper-hover: 5px 8px 0 rgba(29, 29, 27, 0.14);
  --radius-paper: 2px;

  /* Motion */
  --ease-paper: cubic-bezier(0.2, 0.7, 0.2, 1);
  --duration-fast: 180ms;
  --duration-normal: 260ms;
}
```

## 13. Do / Don't

### Do

- Make the site feel like a personal creative notebook.
- Use ruled paper, paper mounts, labels, and selected handwritten annotations.
- Let large typography and real project visuals create the main impact.
- Build asymmetry with a clear underlying grid.
- Keep the same visual language across Home, Work, About, Playground, Contact, and project detail pages.
- Use whitespace to prevent the scrapbook aesthetic from becoming cluttered.

### Don't

- Do not copy the reference layout pixel-for-pixel, including its exact arrangement, wording, or assets.
- Do not turn every section into a collage; some sections should be calm and minimal.
- Do not use dark corporate panels, neon gradients, glassmorphism, or generic tech-dashboard styling as the dominant visual language.
- Do not rotate important text, buttons, or form fields.
- Do not fill the page with random stickers, emoji, doodles, or decorative noise.
- Do not use illegible handwriting for real content.
- Do not use fake project screenshots or invented results.
- Do not let the paper texture reduce readability or performance.

## 14. Quality checklist

Before finalizing any screen, verify:

- [ ] Does it feel like part of the same paper-inspired portfolio?
- [ ] Is the visual hierarchy clear within a few seconds?
- [ ] Is there enough whitespace around the primary content?
- [ ] Are collage layers and decorative details intentional rather than random?
- [ ] Are real projects and their status represented accurately?
- [ ] Are text contrast, keyboard focus, and mobile readability acceptable?
- [ ] Does the layout work without hover, animation, or decorative imagery?
- [ ] Does the screen feel creative and personal without looking childish or unprofessional?

---

**North star:** a developer portfolio that feels like opening someone's beautifully organised creative notebook — full of real work, experiments, little discoveries, and personality.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
