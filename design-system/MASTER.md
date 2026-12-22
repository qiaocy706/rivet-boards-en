# RIVET Design System — MASTER

**Scope:** English product showcase for industrial control boards and embedded modules.  
**Version:** 2.0 · Neon Grove · RIVET concept identity  
**Live reference:** https://qiaocy706.github.io/rivet-boards-en/

> RIVET replaces the previous technical-archive presentation. Do not reintroduce the old supplier name, orange cube logo, white-only background or SPA hash navigation.

---

## 1. Brand foundation

**Name:** RIVET  
**Descriptor:** Control / Embedded  
**Tagline:** Boards that click.  
**Positioning:** A friendly front door to serious hardware. RIVET makes industrial boards and embedded modules feel approachable to makers, product teams and curious buyers, while keeping specifications honest and easy to scan.

### Voice

- Short sentences, active verbs, plain English.
- Quiet confidence: *“Built for control. Made to connect.”* Not corporate jargon or hard-sell superlatives.
- Helpful and a little playful in microcopy: *“Where to?”*, *“No jargon. Promise.”*, *“Start with a hello.”*
- Never invent unpublished performance figures. If the supplied material does not state it, label it as something to confirm in the official datasheet.

**Do:** Explain the job to be done, then point to the board.  
**Don’t:** Call it a “one-stop comprehensive solution provider”, use unexplained acronyms as headlines, or hide the concept-badge caveat.

---

## 2. Logo and brandmark

### Construction

- Artboard: `64 × 64` SVG viewBox.
- Container: 58 px rounded square, radius 19 px, inset 3 px.
- Fill: lime → mint diagonal gradient `#E9FF83 → #C9FF60 → #4CE6B1`.
- Glyph: custom rounded ink `R` drawn as separate vector shapes (stem, bowl, descending leg) in `#06150F`; a 3 px ink rivet dot in the upper-right corner gives the mark its “rivet” signature.
- Wordmark: **RIVET**, Bricolage Grotesque 800, tight tracking (−0.03 em), in warm off-white `#F3F7EC` on dark surfaces.

### Assets

| Asset | Use |
| --- | --- |
| `assets/img/rivet-mark.svg` | Primary icon + favicon; vector master |
| `assets/img/rivet-touch-icon.png` | 180 × 180 app icon with transparent corners |
| `assets/img/rivet-og.png` | 1200 × 630 social share card (OG/Twitter) |

### Usage rules

- Keep at least the **height of the R counter** clear around the mark; never crowd it into a text block.
- Minimum icon size: **24 px** for print/digital clarity; header uses 42 px, footer uses 45–46 px.
- Use the mark on the dark header/footer, or the reversed lockup on light; the gradient mark is self-contained so it works on both.
- Do not recolour the R, rotate the badge, stretch it, add a drop shadow thicker than the soft lime glow used on web, or place it on a busy photograph.
- The header lockup is mark + wordmark + optional mono descriptor separated by a 1 px rule. The descriptor hides below 1240 px to protect navigation; the wordmark never hides.
- Wordmark lockup is not to be edited into “Rivet Labs”, “Rivet PCBA” or any other sub-brand.

---

## 3. Colour system — Neon Grove

### Core tokens

| Token | Hex | Role |
| --- | --- | --- |
| `--bg` | `#04110C` | Deep ink-green page canvas |
| `--bg-2` | `#06170F` | Secondary dark surface |
| `--bg-3` | `#0A2016` | Raised dark panel |
| `--panel` | `#0B2419` | Glass/panel base |
| `--lime` | `#D6FF5C` | Primary accent, CTA fill, highlight |
| `--lime-bright` | `#E7FF87` | Gradient start, hover lift |
| `--mint` | `#78EBC0` | Secondary accent, gradient end, focus ring |
| `--cream` | `#F4F6E9` | Warm light section / form surface |
| `--cream-2` | `#EAF0E1` | Light section lower stop |
| `--cream-3` | `#FBFCF5` | Product cards, light panels |
| `--ink` | `#071D14` | Headline/body on light; dark button fill |
| `--text` | `#213B2F` | Body copy on cream |
| `--muted` | `#566F62` | Secondary copy on cream |
| `--on-dark` | `#F3F7EC` | Primary text on dark |
| `--on-dark-muted` | `#A8C1B3` | Secondary text on dark |
| `--danger` | `#B43C2F` | Validation errors |
| `--success` | `#146B4F` | Copy/download success (on light) |

### Colour rhythm per page

1. **Ink hero** — dark gradient, lime/mint radial orbs, faint 64 px grid.
2. **Bright ribbon** — lime-to-mint stats/guide/CTA blocks for high-energy moments.
3. **Cream reading field** — warm off-white cards for catalogue and long-form copy.
4. **Dark support section** — glass cards, mint/lime numbers, quiet depth.
5. **Ink footer** — low-opacity oversized RIVET wordmark and tiny disclaimer.

This sequence is the antidote to a “manual”: every page alternates dark, cream and bright surfaces, and even long pages have at least three backgrounds.

### Contrast guardrails

- Do not put small cream text on a lime block; use ink `#071D14` for text on lime/mint.
- Body text on cream is `#213B2F`; metadata is `#566F62` or darker. Product model labels use `#526B5E`; factory captions use `#3F6B56` to pass AA at their tiny size.
- White-on-dark large text may use `#BED3C5` only at ≥16 px. Tiny metadata on dark should stay at `#9DB7A8` or brighter.
- Decorative borders are low contrast, but focus rings are always high-visibility: mint `#78EBC0` on dark, deep green `#12684A` on cream.
- Never use colour alone for state; filter tabs use `aria-pressed`, validation uses text + border + summary links.

---

## 4. Typography

### Families

| Token | Family | Use |
| --- | --- | --- |
| `--font-display` | Bricolage Grotesque Variable (200–800, OFL) | H1/H2, product titles, big stat numbers, logo wordmark |
| `--font-body` | Plus Jakarta Sans Variable (200–800, OFL) | Paragraphs, labels, navigation, buttons |
| `--font-mono` | Consolas / SFMono / Cascadia Mono | Eyebrows, product codes, coordinate-style metadata, micro-labels |

Fonts are self-hosted in `assets/fonts/`; do not switch to remote CDN Google Fonts if offline use matters.

### Scale and behaviour

- Hero H1: `clamp(2.8rem, 4.85vw, 4.4rem)`, weight 800, line-height 0.95, tracking −0.04 em. At ≤940 px it stacks above the product card; at ≤560 px it drops to `clamp(2.05rem, 9.1vw, 3.2rem)`.
- Inner-page H1: `clamp(3.05rem, 5.7vw, 5.9rem)`, same weight/leading; mobile override `clamp(2.25rem, 10.1vw, 3.65rem)`.
- Section H2: `clamp(2.15rem, 3.65vw, 3.55rem)`, 700, line-height 1, tracking −0.032 em.
- Card title: `clamp(1.25rem, 1.6vw, 1.42rem)`, 700, line-height 1.17.
- Body: 16 px root, 1.7 line-height default; long copy 0.84–0.95 rem with 1.72–1.86 leading depending on context.
- Eyebrow: mono 0.7 rem, 700, uppercase, 0.11 em tracking, preceded by a 21 px rule (omitted where an icon or pip is more suitable).

### Rules

- Use `text-wrap: balance` on headings and CTA lines to avoid orphan words.
- Never use more than two families in a single component. Mono is reserved for labels/codes.
- Keep headings short enough to fit on 320 px without overflow; test `index`, `products`, `about`, `contact` H1 at 320 px.

---

## 5. Layout and surface grammar

### Grid & spacing

- Max content width `1280px`; fluid gutter `clamp(20px, 4vw, 48px)`.
- Sticky header: 80 px tall. Scroll padding leaves `header + 26px` so anchor targets and focused headings clear the glass bar.
- Section rhythm: `clamp(76px, 8vw, 118px)` top/bottom for default sections; hero→stats→cream sections have deliberate compact joins.
- Card radii: 40 px panel, 28–30 px scene/card, 22–26 px small card, 14–16 px input, full pill buttons.
- Shadows: large dark depth for coloured/cream panels (`0 24px 60px rgba(0,0,0,.3)`), subtle heat for lime CTA (`0 13px 32px rgba(214,255,92,.18)`), soft green depth for light cards (`0 8px 24px rgba(11,42,28,.05)`).

### Signature components

1. **Hero specimen** — a cream `figure` stage with real board photo, dark glass 3-column spec strip underneath, rotating/open button, floating chips, 30 px radius and soft glass glow. Fine-pointer pointer movement drives `--rx/--ry` tilt (max 4–5°) plus a soft radial lens.
2. **Stats ribbon** — one lime-to-mint rounded block, four columns separated by 1 px dark-green rules, mono labels “01 / FOOTPRINT” etc., big Bricolage numbers with `data-count` for count-up.
3. **Category cards** — three bold colours in order: lime gradient, cream-white, dark green glass. Each uses a mono series label, 38 px icon tile, 1.65–1.78 rem display title, bottom affordance and round arrow that turns −45° on hover.
4. **Product card** — cream card on cream field, white tinted media well with `mix-blend-mode: multiply`, code pill top-left, category pill top-right, title, summary, mint chips, footer with model code and ink pill “View specs”. Hover lifts 7 px and zooms the image 3.5%.
5. **Filter shell** — dark glass rounded bar inside the cream catalogue: selected pill is lime, counts are mono pills, search is a 16 px radius inset field. On ≤840 px it stacks label/input nicely.
6. **Spec dialog** — native `<dialog>` with blurred dark green scrim, cream surface, dual-column desktop (photo 0.87fr / content 1.13fr), sticky toolbar close, spec table with 108 px label column, note callout, two actions. On ≤840 px it stacks.
7. **RFQ cards** — cream form card, lime/mint guide card, glass support card, result card that swaps in only after valid submission. Dark code block inside the result provides contrast for the generated text.
8. **Closing panel** — lime→mint large rounded banner with dark ink buttons, oversized line “Not sure which board fits?” and a giant faded RIVET wordmark in the footer.

### Responsive breakpoints

`1240` descriptor hides · `1080` desktop nav → menu toggle · `1040` categories stack, product grid 2-col, capability grid 2-col, contact 1-col · `980` capability/quality heads stack, story stacks · `940` hero stacks, catalogue orb/doodle hide, about stacks, footer 2-col · `840` closing stacks, filter shell stacks, stats 2-col, dialog stacks · `720` header CTA hides, contact aside 1-col · `660` product grid 1-col · `560` phone typographic/spacing adjustments, float chips hide · `480` standards 1-col, footer 1-col · `370` small-phone type fallbacks.

---

## 6. Motion and effects

### Motion character

“Breathing hardware”: slow background orbits, confident content rise, tiny tactile tilts, no spinning loaders and no endless aggressive bouncing. The motion should make the page feel alive without interrupting reading or data entry.

### Shared primitives

- `--ease: cubic-bezier(.2,.72,.2,1)` for entrances and transforms; `--ease-bounce: cubic-bezier(.34,1.56,.64,1)` only for tiny icon/logo plays.
- Hero entrance: `heroRise` 820 ms with 80/160/260/350/450 ms stagger; visual uses `heroSlide` 940 ms.
- Scroll reveal: JS adds `.is-visible` via IntersectionObserver; CSS uses individual `translate: 0 26px → 0 0` plus opacity over 700 ms so hover transforms remain independent.
- Count-up: 1150 ms ease-out cubic on `data-count`; commas via `toLocaleString('en-US')`. Static HTML values are the full target, so no-JS and reduced-motion see correct numbers.
- Product entry: `cardIn` 540 ms with 38 ms stagger (`--i`), `animation-fill-mode: backwards` so hover states still work after entry.
- Dialog and RFQ result: zoom/fade `dialogIn` / `resultIn` 320–420 ms; native dialogs respect top layer and focus trap.
- Pointer effects: only when `(hover:hover) and (pointer:fine)` and reduced motion is not active; hero glow vars `--mx/--my`; tilt vars `--rx/--ry` and lens `--gx/--gy`; reset on pointer leave.

### Page-specific

- **Home:** slow floating orbs (11–14 s), bob chips (5.6 s), tile tilt, counter ribbon.
- **Products:** orbit rings spin slowly (18–24 s), catalogue disc bobs, cards stagger on filter/search; dialog backdrop blur.
- **About:** portrait settles in at a playful 1.4° tilt; timeline cards get CSS `--reveal-delay` sequence; hover slides/zooms; stats count once.
- **Contact:** hero ambient spotlight follows pointer, doodle star bobs, result panel appears on valid submit; copy statuses and toast confirm actions.

### Reduced motion & keyboard

- `prefers-reduced-motion: reduce` disables all animations/transitions with `!important`, sets reveals fully visible, removes tilt transform, and uses instant scrolling.
- All interactive controls are native `button`, `a`, `input`, `select`, `textarea`; filter buttons expose `aria-pressed`; menu toggles `aria-expanded`; dialogs have accessible names and internal focus traps, Escape closes, focus returns to opener.
- Do not add scroll hijacking, autoplay audio/video, cursor replacement, or parallax that moves text off-screen.

---

## 7. Page architecture & routing rules

| File | Active nav | Required landmark | Key interactive regions |
| --- | --- | --- | --- |
| `index.html` | Home | `h1#home-title` | Hero specimen → `#productDialog`; `#featuredGrid` (6 cards); `.stats-ribbon` counters |
| `products.html` | Products | `h1#products-title` | `#filterTabs`, `#productSearch`, `#productGrid`, `#emptyState`, `#clearFilters`; query `?category=` |
| `about.html` | About | `h1#about-title` | `#quality` anchor, `.timeline`, `#factory-title`, `.standards-grid`, counters |
| `contact.html` | Contact | `h1#contact-title` | `#rfqForm`, `#rfqProduct`, `#rfqGuide`, `#rfqResult`, `#copyRfq`, `#downloadRfq`; query `?product=` |

- **Never** recreate the old hash-routing SPA. `app.js` is deliberately multi-page: it only reads `location.search`; there is no `route`, `view` or hashchange handler.
- The shared header/footer/dialog live in each HTML file; `<script defer>` loads `assets/js/app.js`; inline head script adds `.js` so reveal CSS is only active when JS is available.
- Links use relative `.html` paths; GitHub Pages serves from `/rivet-boards-en/`. Do not prefix with `/` (would break project-page subpath).
- The catalogue is data-driven: edit `PRODUCTS` in `assets/js/app.js`; product images live in `assets/img/`. Keep `searchText` in sync (it is generated automatically from name, summary, specs, etc.).
- Contact links from any spec dialog use `contact.html?product=<id>`; `initRfqForm` validates it against `PRODUCTS` and preselects only valid IDs.

---

## 8. Source-of-truth files

- `assets/css/style.css` — all tokens, component styles, responsive rules, motion, reduced-motion branch.
- `assets/js/app.js` — 15-product dataset + all interactive behaviours (no dependencies).
- `assets/img/rivet-mark.svg` — single vector source for the identity mark (use it for new outputs).
- `assets/fonts/BricolageGrotesque-OFL.txt`, `assets/fonts/PlusJakartaSans-OFL.txt` — font licences.
- `README.md` — usage, deployment, content caveats and file map.
- `preview/` — rendered desktop/mobile proof from the current build.

---

## 9. Content and disclosure guardrails

- RIVET is a **concept hardware brand** used for this showcase. It must not be described as the legal rename or verified trading name of the original supplier without confirmation.
- Manufacturing data (45,000 m² Fuyong base, 9 SMT lines, 100% AOI, 60+ regions, 600+ staff, standards) is drawn from the supplied reference pack and describes the production platform. Keep the stats note and footer disclosure visible in any public deployment.
- Product details come from the supplied photos/materials; unknowns are explicitly labelled. Never add invented processor models, voltage ranges, bandwidth, certifications or performance claims to fill a spec table.
- The RFQ is browser-local. Keep the explicit “not uploaded or sent automatically” copy in the form, generated document, and result panel. Do not add a network POST endpoint without real consent, privacy and security review.

---

## 10. Verification record for this build

- `html-validate` passed for all four HTML documents.
- Playwright/Edge functional suite passed: independent URLs, active nav, hash-route absence, 15 product counts, deep-link category presets, search/filter/empty state, dialog opening/closing and focus return, product prefill, validation summary/inline errors, RFQ copy/download, mobile menu navigation, filter and dialog, 17 viewport widths × 4 pages with zero horizontal overflow, and reduced-motion fallback.
- Axe-core WCAG 2 A/AA + 2.1 A/AA + best-practice audits: **0 violations** on all four pages at desktop, mobile menu open, mobile validation state, desktop/mobile spec dialog open.
- No external network requests, console errors, failed resources, or old-brand strings in the deliverable.

---

© 2026 RIVET · Concept brand. Keep the disclosure honest and the green bright.
