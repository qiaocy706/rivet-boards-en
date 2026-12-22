# RIVET — Control / Embedded

**Boards that click.** A self-contained English product showcase rebuilt around an original hardware brand, **RIVET**. The dark ink-green canvas, electric lime and soft mint accents, warm cream catalogue, oversized typography and small motion details replace the previous white technical-archive look.

**Live site:** https://qiaocy706.github.io/rivet-boards-en/  
**Repository:** https://github.com/qiaocy706/rivet-boards-en

---

## What changed

- **New identity:** RIVET, with a custom vector brandmark (`assets/img/rivet-mark.svg`), app icon, social share card and a consistent voice across every page. No previous supplier name, logo, colour or metadata remains in the site.
- **New visual direction — Neon Grove:** near-black ink greens, electric lime `#D6FF5C`, soft mint `#78EBC0` and warm cream `#F4F6E9`. Dark hero sections, a bright lime statistics ribbon, cream catalogue sections and gradient call-to-action panels create colour rhythm instead of one flat background.
- **Four independent pages:** `index.html`, `products.html`, `about.html` and `contact.html` are real HTML documents with their own titles, descriptions, canonical URLs, static active navigation and page-specific content. There is no hash router, no hidden view swapping and no single-page app shell.
- **Useful motion, not confetti:** animated hero glow/orbs, entrance rises, pointer-reactive spotlight and tilt (fine pointer only), scroll-progress line, scroll-triggered reveals, counting statistics, staggered product-card entries, hover lifts and animated native dialogs.
- **Kept what worked:** all 15 boards, photographs, specifications, comparison filters, search, detail dialogs and the local-only RFQ generator. The design is still offline-friendly, with no external scripts, fonts, tracking or API calls.

## Pages

| File | Role | Page-specific extras |
| --- | --- | --- |
| `index.html` | Home / brand story and featured boards | Hero product specimen with pointer tilt, lime proof ribbon, featured cards |
| `products.html` | Full 15-board catalogue | Filter + search; `?category=industrial`, `?category=drive`, `?category=embedded` deep links; animated results and spec dialog |
| `about.html` | Platform, timeline, quality, factory and standards | Segmented counters, scroll-revealed timeline and process rows, gallery hover zoom |
| `contact.html` | RFQ builder | Prefill with `?product=<id>` from a product dialog; validation summary, inline errors, copy/download RFQ, animated result panel |

All internal links are relative and include the `.html` filename, so the same package works from a local folder, `file://`, or the GitHub Pages project subpath.

## Preview locally

No build step is required.

1. Open `index.html` in a modern browser, **or**
2. From this folder run `python -m http.server 8080`, then visit `http://localhost:8080/`.

The site is designed for current Chrome, Edge, Firefox and Safari. The native `<dialog>`, CSS individual transforms (`translate`), variable fonts and backdrop filter are progressive enhancements; content and navigation remain usable without motion.

## Folder map

```text
RIVET-BOARDS-EN/
├── index.html                  Home
├── products.html               Catalogue (15 boards, 3 series)
├── about.html                  Brand + production-platform story
├── contact.html                Local RFQ generator
├── assets/
│   ├── css/style.css           Shared Neon Grove design system
│   ├── js/app.js               Catalogue data + filters + dialog + RFQ + motion helpers
│   ├── fonts/                  Self-hosted variable fonts + OFL licences
│   └── img/                    Product/factory photos, RIVET mark, app icon, social card
├── design-system/MASTER.md     Brand and interface rules
└── preview/                    Latest desktop/mobile screenshots
```

## Brand quick sheet

| Element | Specification |
| --- | --- |
| Name | **RIVET** — Control / Embedded |
| Line | “Boards that click.” |
| Personality | Precise but approachable; curious, practical, never stiff or salesy |
| Display face | Bricolage Grotesque Variable (800 for hero, 700 for headings) |
| Body face | Plus Jakarta Sans Variable |
| Core colours | Ink `#04110C`, Lime `#D6FF5C`, Mint `#78EBC0`, Cream `#F4F6E9`, White `#FBFCF5` |
| Signature shapes | Big radius (26–40 px cards), pill buttons, dotted orbit rings, spark motifs |
| Signature motion | Slow drifting orbs + hero rise; 26 px scroll reveal; soft 4–5° pointer tilt; growing lime scroll line |

The brandmark is an original construction: a rounded ink **R** with an extended leg inside a lime-to-mint rounded tile, plus a small rivet dot. The wordmark is set in Bricolage Grotesque. The mark is intentionally unrelated to the previous orange cube.

Full tokens, type scale, components, motion rules and guardrails are in [`design-system/MASTER.md`](design-system/MASTER.md).

## Interaction and effects map

- **Every page:** staggered hero rise, animated grid/hero orbs, 3 px gradient scroll-progress line at the very top, glass sticky header that gains depth on scroll, gentle reveals on section entry, arrow nudge on links and buttons, motion disabled under `prefers-reduced-motion`.
- **Home:** floating “Built to be explored” / “15 boards to meet” chips, pointer-reactive lens glow and a subtle `rotateX/rotateY` tilt on the featured board card; statistics count up on entry.
- **Products:** cards animate in with a 38 ms stagger whenever filters/search change (capped at 11 for longer lists); search and category state stays in the URL; the native spec dialog zooms/fades in over a blurred green scrim.
- **About:** counts animate only once when visible; timeline cards enter in sequence; hover slides/x-lifts; factory photos zoom behind their frames.
- **Contact:** ambient glow spots move with the pointer; RFQ guide switches to an animated result panel only when a valid RFQ is generated; copy/download feedback appears in the line and as a toast.

The pointer tilt only runs on `(hover: hover) and (pointer: fine)` and is switched off when reduced motion is requested. All key content starts visible if JavaScript is unavailable or reduced motion is enabled; animations never gate navigation or form functionality.

## RFQ generator

The contact form validates in the browser and produces a structured `.txt` RFQ containing the chosen board or application, enquiry type, estimated quantity, contact details and requirements. **It does not post, email, upload or send anything automatically.** Users copy the text or download `RIVET-RFQ-YYYYMMDD-HHMMSS-<product>.txt` and forward it themselves.

## Content and caveats

- RIVET is a **concept brand for this showcase**, not a claim that the supplied manufacturer was renamed. Photos, board specifications, factory figures, quality process and standards are drawn from the supplied reference materials.
- Manufacturing figures describe the production platform, not measured performance of any individual board. Verify certification scope, current validity, pricing, availability and datasheets before commercial use.
- Product details not stated in the source material are labelled as such in the dialogs. No unsupported processor/electrical ratings were invented.
- Fonts are self-hosted under the SIL Open Font License; licence texts are in `assets/fonts/`.

## Deployment

The GitHub repository is public and deployed with GitHub Pages from `main` / root. Push or commit changes to `main` to rebuild the site. If the repository or Pages is moved, update the canonical/Open Graph URLs in the four HTML files and the links in this README.

---

© 2026 RIVET · Control / Embedded · Concept hardware showcase
