# HUAXING Industrial Hardware Index · Design System

> Direction A · Precision Technical Archive
> Use for: industrial control boards, embedded modules and adjacent electronics-manufacturing showcases.

## 1. Design intent

Treat the site as an **online hardware selection archive**: generous whitespace, a disciplined grid, small numbered indexes and a restrained technical tone. Deep navy carries headings, primary actions, the spec sheet and data bands; cool neutrals keep long reading comfortable.

Avoid neon glow, glassmorphism, 3D tilt, parallax, large saturated gradients and choreographed entrances. Motion is limited to 160–240 ms hover/focus feedback and is fully disabled under `prefers-reduced-motion`.

## 2. Tokens

### Colour

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Deepest ink | `--navy-950` | `#061a2d` | Display headings, footer base |
| Deep navy | `--navy-900` | `#0a2239` | Logo plate, dark data bands, headings |
| Primary navy | `--navy-800` | `#0d2f4f` | Primary buttons, active underline, board caption rail |
| Hover navy | `--navy-700` | `#16466e` | Primary hover, secondary links |
| Signal blue | `--blue-600` | `#1d5d92` | Eyebrows, indexes, component tags |
| Bright accent | `--blue-500` | `#2e78b9` | Headline period, small markers, list squares |
| Paper | `--paper` | `#f4f6f8` | Hero, filter zone, cards, section fills |
| Cool blue-white | `--paper-blue` | `#edf2f7` | Spec footer, chips |
| White | `--white` | `#ffffff` | Cards, forms, product image wells |
| Graphite body | `--text` | `#364b60` | Body copy |
| Muted graphite | `--muted` | `#52697e` | Notes, captions, supporting copy |
| Divider | `--line` | `#d8e1e9` | Card borders, table rules |
| Strong divider | `--line-strong` | `#b9c8d6` | Inputs, secondary buttons |
| Error | `--danger` | `#a9291f` | Field errors and error summary |

Supporting copy on navy uses `#b5c8d9` / `#c0d2e1`. Normal text and supporting text meet at least 4.5:1 on their respective light or dark surfaces. Orange appears only inside the supplied official logo; it is not an interface accent.

### Typography

```css
--font-sans: "Segoe UI", "Avenir Next", "Helvetica Neue", Arial, sans-serif;
--font-display: "Bahnschrift", "DIN Alternate", "Arial Narrow", "Segoe UI", sans-serif;
--font-mono: "Consolas", "SFMono-Regular", "Cascadia Mono", monospace;
```

- **Display headings** — Bahnschrift 700, tight tracking (−0.015 to −0.02em), line-height 1.04–1.16. Hero step: 32–68 px; inner-page title step: 32–64 px; section step: 30–48 px.
- **Body** — Segoe UI 400–500, 16 px base, line-height 1.75–1.9, long-measure capped around 36–42rem.
- **Technical labels** — Consolas, uppercase, 0.62–0.72rem, tracking 0.08–0.12em.
- **Large numerals** — Bahnschrift 600, `clamp(2rem, 3.15vw, 2.72rem)`.
- System font stacks only; no remote font requests.

### Space and shape

- Content width 1280 px; safe gutters `clamp(20px, 4vw, 48px)`.
- Vertical section rhythm `clamp(72px, 8vw, 112px)`; base spacing on a 4 / 8 px grid.
- Grid gaps: 24 px product grid; 28 px desktop contact columns.
- Radius 2 px throughout buttons, cards, inputs and dialogs for an editorial, squared-off feel.
- Shadows only on the hero specimen card and on hovered product cards — wide, soft and low contrast.
- Hero background uses an 80 px hairline grid at ~3.5% opacity; it suggests engineering paper without competing with content.

## 3. Components

### Header
- 76 px tall, white, 1 px bottom rule, sticky. The navy logo plate is 46 px tall and contains the unmodified transparent brand mark.
- Desktop navigation is shown above 1080 px; the active page uses `aria-current="page"` and a 2 px underline.
- At 1080 px and below, a 46 px menu button opens a full-height native `<dialog>` navigation sheet with a focus loop.
- Below 720 px the header CTA is hidden; the main action remains inside the menu.

### Buttons
- Primary: 50 px tall (44 px compact), white on navy, 2 px radius, arrow moves 3 px on hover.
- Secondary: transparent with a grey-blue outline; white fill on hover.
- All controls expose a 3 px `:focus-visible` outline; primary controls are at least 44 px tall.

### Product cards
- Three columns on desktop (>1040 px), two on tablet, one on phone (≤660 px).
- Images sit on a uniform 1000×700 white “archive table”, filling about 90% of the frame.
- Media overlay shows the index code and series; body order: series label → board title → summary → highlight chips → bottom “View specs” action.
- Images use `object-fit: contain` so model silkscreen is never cropped. RoboTiCan TCR2 uses a close-up of its power-driver section on the card and the complete board in the sheet, noted explicitly in the caption.
- Hover changes border, subtle shadow and a 1.018 image scale only.

### Specification sheet
- Native `<dialog>`, 1080 px maximum, two columns on desktop (44% image / 56% content) and one column at 820 px and below.
- Sticky toolbar with a 44 px close button stays visible while the sheet scrolls. Backdrop click, Escape and both close controls all dismiss it.
- Spec table: 107 px label column and value column; 6–8 rows per product; application fit and a source-data note follow.
- Unverified electrical values are never fabricated; they are explicitly labelled as not stated or subject to the official datasheet.

### Manufacturing data band
- Full-bleed deep navy, four data columns: index → large figure → heading → one-sentence explanation. Two-by-two on small screens.
- Always retain the note that these figures describe platform capability, not measured performance of any single board shown.

### RFQ form
- Two fieldsets: contact details and requirement details. Four required fields, one local-generation confirmation, three optional fields.
- Errors appear below each field and in a focusable summary at the top; each summary item links to its field.
- Generates a structured, referenced TXT locally. No network request. After generation the guide swaps to a result panel with Copy text and Download .txt actions and a live status message.

## 4. Content rules

1. Product names, series, key devices and revisions follow the supplied filenames and visible silkscreen first. Never fill in a processor part number that cannot be read or was not supplied.
2. Visible interfaces are marked “(pictured)”; reliable part markings are marked “(board silkscreen)”; platform capability figures are attributed to supplied manufacturing materials.
3. Specifications are either known or “not stated” — no guessed values, prices, stock or lead times.
4. Company figures, certifications and history come from the supplied copy; the About page and footer retain source / verification notes.
5. One photograph maps to one model. Cards and sheets share a single data source; filter counts are calculated automatically.
6. The contact page states clearly: static showcase, generated locally, not uploaded or sent automatically.

## 5. Accessibility and responsive checklist

- `<html lang="en">`; one visible `<h1>` per view; heading levels increase by one.
- “Skip to main content” is the first Tab stop and does not change the route.
- Desktop and mobile navigation use real links; `aria-expanded` and the focus loop stay in sync for the mobile sheet.
- One stroke-consistent inline SVG icon family (24 px viewBox, 1.8 stroke); decorative icons carry `aria-hidden="true"`; icon-only controls have text alternatives.
- Focus loops inside dialogs and returns to the trigger on close. On route change, focus moves to the new page’s H1 and the title/meta description update.
- Works from 320 px upward with no horizontal scroll; text measure stays below 42rem.
- `prefers-reduced-motion: reduce` removes all animations and transitions and disables smooth scrolling.
- `scrollbar-gutter: stable` is scoped to 721 px and wider so desktop dialogs do not shift the page while phone layouts keep full-bleed width.

## 6. Copy voice

Concise, evidence-led, industrial English. Prefer concrete nouns and figures over superlatives. Short display headlines may be confident; supporting paragraphs should state what is known, what is pictured and what needs confirmation.
