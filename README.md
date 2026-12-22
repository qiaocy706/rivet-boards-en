# HUAXING PCBA · Industrial Control Boards & Embedded Modules

A dependency-free, static four-page product showcase built around the supplied board photography. Fifteen documented boards are grouped into three series: **Industrial Control, Drivers & Expansion, and Embedded & Connectivity**.

## Open and share

Double-click [`index.html`](index.html) to open the site in any modern browser. No build step, package manager or local server is required.

For hand-off, send the whole **`HUAXING-PCBA-EN`** folder (or `HUAXING-PCBA-EN.zip`). Keep `assets/` beside `index.html`; every resource is referenced with a relative path.

The site uses hash routing inside one HTML document:

| Page | Address |
| --- | --- |
| Home | `#/` |
| Products | `#/products` |
| About | `#/about` |
| Contact | `#/contact` |

Optional parameters: `#/products?category=industrial`, `#/products?category=drive`, `#/products?category=embedded`, and `#/contact?product=iota-forte` to preselect a product in the RFQ form.

## What’s included

- **Home** — deep-navy and cool-grey technical-archive styling; a featured TI-AM3359 + SIM900A board, platform figures, three series shortcuts, six featured boards and a manufacturing-capability band.
- **Products** — all 15 photographed boards, series filters, keyword search across models, components, interfaces and applications, an empty state and a one-click reset.
- **Specification sheets** — every “View specs” button opens an accessible native dialog with the board photograph, key components, visible interfaces, application fit, source notes and an RFQ shortcut.
- **About** — company path, Fuyong base figures, the quality chain from IQC to OQC, factory photography and the standards cited in the supplied material.
- **Contact** — a validated RFQ form that generates a structured enquiry locally in the browser; copy it or download it as a `.txt` file.
- **Responsive** — checked from 320 px to 1440 px; phones use a full-height navigation dialog and single-column card layout.
- **Accessible** — skip link, semantic headings, visible focus rings, modal focus containment, error summary tied to fields, large touch targets and reduced-motion support.
- **Offline-first** — no remote fonts, CDNs, analytics or network requests.

## Folder structure

```text
HUAXING-PCBA-EN/
  index.html                 Four views and the product dialog in one document
  assets/
    css/style.css            Design tokens, components, responsive and accessibility rules
    js/app.js                Product data, routing, filters, spec sheet and RFQ logic
    img/                     Optimised WebP photos, official logo and favicon
  design-system/MASTER.md    Design system and content rules
  preview/                   Desktop and phone preview images
  README.md
```

The original material documents, category copy and supplied photos in the working material folder are untouched.

## Editing the catalogue

All product data is in the `PRODUCTS` array in [`assets/js/app.js`](assets/js/app.js). Each object contains:

`id`, `code`, `category`, `featured`, `name`, `series`, `modelCode`, `image`, `imageAlt`, `summary`, `description`, `highlights`, `specs`, `applications` — plus optional `imageFull`, `imageFullWidth`, `imageFullHeight` and `dialogCaption` when the card uses a close-up and the sheet uses the full board (RoboTiCan TCR2 does this).

To add or change a model, use one distinct photo per product and keep the card title, dialog title, image, alt text and source notes on the same model. Filter counts are calculated from the data.

## Contact form

The contact page is intentionally a **local RFQ generator**. Pressing “Generate RFQ” makes no network request and sends nothing automatically; the visitor copies or downloads the enquiry and sends it through an existing business channel. This avoids inventing an email address, phone number or contact person the source material does not provide.

Before a public launch, either connect the `rfqForm` submit handler in [`assets/js/app.js`](assets/js/app.js) to the company’s receiving service, or add verified contact details and a privacy notice to the contact view.

## Pre-launch checks

Product models, silkscreen labels and visible structures come from the supplied photographs. Company figures, management systems and standards come from the supplied copy. Electrical parameters not given in that material are not invented; the interface labels them as not stated / subject to the official datasheet. Before commercial use, have the company confirm:

1. legal name, address, manufacturing figures, certification scope and current certificate validity;
2. final model numbers, revisions, pin definitions, electrical ratings and availability for each board;
3. rights to use the brand marks, board photographs and copy;
4. the real receiving channel and privacy notice for enquiries.

## Design system

See [`design-system/MASTER.md`](design-system/MASTER.md). Core tokens: deep navy `#0d2f4f`, cool paper `#f4f6f8`, graphite-blue body text `#364b60` and signal blue `#1d5d92`. Typography pairs Bahnschrift for display headings with Segoe UI for body copy; 2 px radii, fine borders, minimal shadow and restrained motion throughout.

## Quality checks completed

- `html-validate`: 0 errors.
- axe-core (WCAG 2.0 / 2.1 / 2.2 A/AA + best-practice) on Home, Products, About, Contact, a product sheet, the form error state, mobile Home, mobile menu and mobile Products: 0 violations.
- Keyboard: skip link, visible focus ring, focus containment in the product sheet and mobile menu, Escape close and focus restoration.
- Interaction: all 15 specification sheets opened individually; filters, search, empty state, deep links, error summary, local RFQ generation, clipboard copy and `.txt` download checked.
- Layout: 320 / 360 / 375 / 390 / 480 / 768 / 1024 / 1100 / 1280 / 1440 px checked across all four views, with no horizontal overflow or clipped text.
