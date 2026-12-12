# Rahmat Suhadi Portfolio Design System

## Design read

**Direction:** warm editorial software portfolio. The supplied Zayn Ali reference contributes an ivory paper field, an expressive serif lead, a portrait-led opening, restrained handwritten notes, calm pastel areas, and varied magazine-like compositions. Rahmat’s identity comes through real application screenshots, accurate project roles, technical decisions, and direct language. The interface should feel personal and considered while clearly belonging to a software developer.

**Dials:** ENERGY 5 / RHYTHM 7 / MOTION 2. The energy comes from the large serif typography, image crop, and occasional handwritten note. Rhythm comes from alternating asymmetric, linear, and image-led layouts. Motion stays quiet so project evidence and reading remain central.

## 1. Design philosophy

- **Editorial, not ornamental:** use typography, whitespace, and image composition to establish hierarchy. A decorative mark must point to a heading, project detail, or transition.
- **Warm, not luxury-coded:** ivory and paper white form a friendly reading surface; charcoal remains the main ink. Sage, muted blue, and peach distinguish selected areas without turning the page into a pastel card collection.
- **Developer identity through evidence:** real interface screenshots, role labels, stacks, and implementation notes communicate the work. The portrait and handwritten annotations add personality around that evidence.
- **Asymmetry with a grid underneath:** sections can vary in composition, but align to one shared content grid and spacing scale.
- **One quiet page canvas:** use the light theme throughout. Do not alternate full section themes or add a theme toggle.
- **No invented evidence:** no testimonials, fake client counts, unsupported outcome metrics, availability status, decorative tech-logo wall, or stock/fake portraits.

## 2. Color tokens

The palette follows the requested reference. Semantic foregrounds use charcoal on the pastel fields. Terracotta is an accent for small marks and interactive states, with charcoal text where a filled terracotta button is used.

```css
:root {
  color-scheme: light;
  --color-page: #F7F4EE;
  --color-paper: #FFFEFA;
  --color-ink: #22231F;
  --color-muted: #74736D;
  --color-muted-accessible: #625F59;
  --color-border: #E4DED4;
  --color-sage: #DDE9DC;
  --color-blue: #E8EFF3;
  --color-peach: #F3E5D7;
  --color-terracotta: #C98265;
  --color-focus: #72503E;
}
```

### Usage

| Token | Use |
|---|---|
| `--color-page` | Main background and page gutters |
| `--color-paper` | Navigation, portrait backing, quiet content panels |
| `--color-ink` | Main text, dark button surfaces, icons |
| `--color-muted` | Reference muted-text tone. Use only in large text or where its exact background pairing passes contrast |
| `--color-muted-accessible` | Normal-size supporting copy on ivory, paper, sage, blue, or peach |
| `--color-border` | Fine dividers and image boundaries |
| `--color-sage` | About or contact field, selected project backing |
| `--color-blue` | One project or competency accent field |
| `--color-peach` | One project or competency accent field |
| `--color-terracotta` | Decorative strokes, small marks, or a filled control with charcoal text; never text on a light background |
| `--color-focus` | Visible focus ring against light surfaces |

Do not use all pastel fields side by side by default. A section chooses at most one tinted field as its primary surface. Use charcoal text on each. Do not use terracotta for text on light backgrounds. Charcoal text on a terracotta fill measures 5.17:1, so it can be used for a filled control when a terracotta action is needed.

### Contrast

- Normal copy must reach WCAG AA contrast (4.5:1). Large text and non-text controls must meet WCAG AA thresholds.
- `--color-muted` (`#74736D`) is below 4.5:1 on the warm ivory page ground. Use `--color-muted-accessible` (`#625F59`) for small supporting text; it clears 4.5:1 on all listed light surfaces. Keep the lighter reference tone for large text or non-text decoration only when its pairing is verified.
- Use charcoal on sage, blue, peach, and terracotta fills. Do not use white labels on the pastel colors.
- The focus ring uses `--color-focus` with a visible offset. Never remove the browser outline without a replacement.

## 3. Typography

### Families

- **Display:** DM Serif Display, regular. Use for the hero statement, section titles, project names, and short editorial phrases. Its high contrast gives the portfolio a magazine voice without making the interface look like a design-agency template.
- **Interface and body:** DM Sans, regular and medium. Use for paragraphs, navigation, buttons, metadata, and project detail prose. It stays readable at compact sizes and carries technical language cleanly.
- **Handwritten annotation:** Caveat, regular. Use sparingly for short marginal notes and arrows. Never use it for labels, paragraphs, project information, or controls.

Load fonts locally through `next/font/google` with `display: swap`; do not add a third-party runtime font request. Keep fallbacks in the token definition.

### Type scale

| Role | Desktop | Mobile | Line height | Notes |
|---|---:|---:|---:|---|
| Hero display | `clamp(3.25rem, 6.2vw, 5.5rem)` | `clamp(2.8rem, 13vw, 4rem)` | 0.98–1.04 | Prefer a 2–3 line wrap; avoid overfilling the viewport |
| Page title | `clamp(2.8rem, 5vw, 4.5rem)` | `clamp(2.5rem, 11vw, 3.5rem)` | 1.02–1.08 | One dominant title per page |
| Section heading | `clamp(2rem, 3.2vw, 3rem)` | `clamp(1.9rem, 8vw, 2.5rem)` | 1.08–1.15 | Serif display |
| Project title | `clamp(1.4rem, 2vw, 1.8rem)` | `1.4rem` | 1.15 | Serif display |
| Lead | `1.125–1.25rem` | `1.0625rem` | 1.55 | DM Sans, max width around 56 characters |
| Body | `1rem` | `1rem` | 1.65 | DM Sans, max width around 68 characters |
| Supporting | `0.875rem` | `0.875rem` | 1.5 | Captions and card summaries |
| Eyebrow/metadata | `0.75rem` | `0.75rem` | 1.4 | DM Sans medium; uppercase only when useful, tracking no more than 0.12em |
| Handwritten note | `1.35–1.8rem` | `1.2–1.45rem` | 1.0–1.15 | Caveat; max a short phrase |

Use regular and medium weights for body/UI. Use regular display serif rather than simulated heavy weights. Do not set all headings in uppercase or use monospace as a visual shorthand for engineering.

## 4. Spacing and shape

### Spacing tokens

```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-5: 1.25rem;
--space-6: 1.5rem;
--space-8: 2rem;
--space-10: 2.5rem;
--space-12: 3rem;
--space-16: 4rem;
--space-20: 5rem;
--space-24: 6rem;
```

Use `space-20` to `space-24` between desktop chapters, `space-12` to `space-16` on tablet, and `space-10` to `space-12` on mobile. Keep related controls closer than section boundaries; do not repeat one padding value for every block.

### Radius and depth

- Small controls and tags: 10–14px.
- Project and service surfaces: 18–22px.
- Hero/photo backing and large contact surface: 24–30px, with occasional asymmetric image masks.
- CTA buttons: full pill shape.
- Use a subtle 1px warm border and little or no resting shadow. A slightly lifted shadow is allowed on the floating navigation or an interactive hover only.
- Organic shapes are limited to a few large, quiet backing forms behind the real portrait or imagery. Do not add unrelated blobs, dotted grids, noise, or gradients.

## 5. Layout system

- **Content width:** 1200px maximum, centered.
- **Horizontal gutters:** 64px desktop, 36px tablet, 22px mobile; safe-area inset on narrow devices.
- **Grid:** 12-column desktop grid with 24px gutters; tablet uses 8 columns; mobile uses one primary column. Use asymmetric spans only when the content benefits.
- **Section rhythm:** vary the composition, not the alignment system. Alternate image-led, narrative, service, project, principles, and contact sections. Do not repeat centered heading plus identical card grid for every section.
- **Hero:** two-column composition on wide screens. The text block takes roughly 54%, portrait takes 46%. Use the supplied transparent portrait with `object-fit: contain`, preserve its full aspect, and anchor it to the lower edge over a quiet sage form. Hero text is first in DOM and on mobile.
- **About preview:** use a type-led layout with the personal introduction, résumé action, and one factual project count. Do not repeat the hero portrait or imply client volume or years of experience. Mobile stacks the introduction, links, and archive count.
- **Capabilities:** four areas with varied typographic treatment and restrained pastel accents. Desktop may form a two-by-two editorial arrangement; tablet uses two columns; phone stacks into a single column with compact spacing. Avoid four identical rounded tiles.
- **Projects:** use a three-item composition with varied image proportions and one broader lead image where screenshots allow. Use real project screenshots inside a restrained frame. Tablet uses two columns and mobile uses one. The card includes title, category, one concise description, and a clear link affordance.
- **How I work:** open text-led sequence with numbers and short paragraphs; no testimonial-card treatment. Desktop may use three columns; tablet two plus one; mobile one column.
- **Contact:** one wide sage panel with the supplied workspace still life on the left, text and CTA alongside it, and one short handwritten note at the right. Mobile stacks the image above the copy, removes the peripheral annotation, and keeps the CTA prominent.
- **Footer:** wordmark and short statement, then compact navigation/social links. At mobile, stack into readable groups; no multi-column sitemap.
- **Project detail:** readable article column (68–76ch), wide screenshot frames can break to the 1200px grid. Keep role and technologies adjacent to the title; do not bury ownership beneath a long introduction.

### Responsive states

- **Narrow:** up to 599px. One column, reduced hero scale and vertical gaps, no floating metadata over text, mobile navigation menu with a visible “Menu” label, minimum 44px controls.
- **Tablet:** 600–1023px. Use two-column compositions only where each column remains readable; project lists use two columns when screenshot widths permit; capabilities use two columns.
- **Desktop:** 1024px and above. Use the full asymmetric grid and three project columns only where the image and text retain useful width.
- Test continuously between these widths. No horizontal page overflow; image crop is intentional and never hides text or controls.

## 6. Component guidelines

### Navigation

- Compact warm paper bar, aligned to the page grid. Wordmark “Rahmat.” at left, Home/About/Projects/Contact at center, “Let’s Talk” at right.
- Use a subtle active state and a clear hover/focus state. Keep the bar under 76px tall.
- Mobile uses an explicitly named Menu button and an accessible panel. Close on Escape, route selection, and outside click. Keep focus visible and do not rely on hover.

### Buttons and links

- Primary: charcoal pill with paper text. Secondary: text link or fine warm border, not a second heavy button.
- Contact may use a terracotta fill with charcoal text if contrast passes. Keep one primary action per section.
- Minimum 44px target height, visible hover/active/focus states, and a real destination. Use “Explore My Work,” “Get to Know Me,” “Download Résumé,” and “Let’s Talk” consistently by intent.

### Section headings

- Use one small label only when it adds context, followed by a serif title and optional short supporting sentence.
- Align headings to the content grid. Keep annotations nearby but do not place them over text or controls.

### Project cards

- Build around the actual screenshot. Do not place a large technology badge row over the image.
- Allow image ratio to vary with the section composition; use a stable aspect ratio per image slot to prevent layout shift.
- Use title, category, concise description, and an arrow or “View case study” link. Whole-card linking is allowed only when it has one clear accessible name and no nested controls.
- On hover, image scale stays subtle (maximum about 1.02) and the link state is also visible without color alone.

### Capability blocks

- Use small relevant Phosphor icons or simple typographic marks, not large logos. Include a heading and one short description.
- Vary layout and pastel application intentionally. Do not make four copies of the same card.

### Portrait and image containers

- Use the supplied personal photo and actual project screenshots only. The main portrait is not generated or replaced by stock photography.
- Reserve image dimensions/aspect ratio, set useful alt text for informative images, and use empty alt for decorative imagery.
- Use `next/image` for optimization and lazy-load below-fold images. Only the lead portrait can be high priority.

### Contact and footer

- Contact actions use the verified email. Social destinations use the existing GitHub and LinkedIn URLs. No form unless a working submission mechanism is added.
- Footer links correspond to real routes. Copyright year is computed from the current date.

### Annotations

- Caveat notes should sound like short margin notes, not marketing copy. Limit to one or two visible notes per viewport.
- Use terracotta linework sparingly. Do not generate new decorative image assets unless separately requested; CSS geometry and available photos are sufficient.

## 7. Motion principles

- Motion intensity is 2/10. Use CSS transitions for buttons, links, and small image hover states.
- A one-time hero reveal is optional and must not delay text visibility. Avoid split-text dependencies for ordinary content.
- Use existing GSAP only where it preserves a meaningful, already working behavior or supports a focused reveal. Do not add Framer Motion.
- Respect `prefers-reduced-motion`; in reduced-motion mode remove reveal transforms and smooth scrolling, not just shorten them.
- Do not animate decorative plants or shapes continuously. Avoid parallax, pinned scroll scenes, cursor-following controls, and motion that changes layout.

## 8. Accessibility and implementation rules

- Semantic landmarks and one H1 per route. Headings follow document order.
- All links and buttons work with keyboard and have visible focus. Icon-only controls need an accessible name. Touch targets are at least 44px.
- Normal text contrast is at least 4.5:1, large text 3:1. Verify each pastel/background pairing and each button state.
- Informative images have concise accurate alt text; decorative images use `alt=""`.
- Mobile menu and screenshot lightbox support keyboard use, Escape dismissal, and clear focus behavior.
- Respect reduced motion and avoid hover-only affordances.
- Keep responsive content in DOM reading order. Do not hide factual content on mobile to preserve composition.
- Define image dimensions/aspect ratios and use optimized local assets. Avoid client-side JavaScript where CSS/server rendering is enough.

## 9. Content and technical credibility

- The public site uses English copy and the terminology in `docs/CONTENT_STRATEGY.md` and `docs/COPYWRITING.md`.
- Project roles, stack labels, challenges, and delivered features come from the project records and résumé. Do not invent outcomes or project links.
- Do not add testimonials, client counts, years-in-role badges, availability status, or unsupported security/performance claims.
- Preserve routes, case-study navigation, JSON-LD, metadata routes, resume download, social links, and project screenshots.
- Keep SEO metadata and `html lang` aligned to English copy. Maintain canonical URLs, Open Graph/Twitter data, sitemap, and robots routes.

## 10. Visual quality checks

Before calling an interface complete, check:

1. Does the page feel warm and editorial through type, spacing, portrait composition, and selective color?
2. Does the content still read as a software developer’s portfolio because the real applications and technical work lead?
3. Are project descriptions concise, accurate, and consistent with the data?
4. Does each section have a distinct reason and composition?
5. Are contrast, focus, keyboard behavior, reduced motion, touch targets, image loading, and responsive widths verified?
6. Are all links and calls to action connected to real destinations?
