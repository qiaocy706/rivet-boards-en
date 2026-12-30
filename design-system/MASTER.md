# RIVET Design System — MASTER

**Version:** 3.8 · Black Ember · RIVET concept identity  
**Scope:** English multi-page hardware product showcase (15 independent pages + legacy redirect)  
**Live reference:** https://qiaocy706.github.io/rivet-boards-en/

> This edition replaces the green Neon Grove theme. Use the orange/amber brand assets and the new v3 cover components. Keep the nineteen-page architecture; do not bring back the single-page hash router.

---

## 1. Brand foundation

**Name:** RIVET  
**Descriptor:** Control / Embedded  
**Tagline:** Boards that click.  
**Personality:** Confident and clear on the surface, precise underneath; a little playful, never gimmicky. Bold poster composition, honest product photography, plain-English specs.

### Voice
- Short sentences and active verbs: *“Built for control. Made to connect.”*
- Practical, inviting prompts: *“Where to?”*, *“Make it move.”*, *“Give it a voice.”*, *“No jargon. Promise.”*
- Helpful signposts: breadcrumb → family → five boards → spec sheet → RFQ.
- Never invent figures. If the supplied material does not state a value, say it should be confirmed in the official datasheet.
- RIVET is a concept brand. Keep the footer concept disclaimer and platform-data caveat.

---

## 2. Logo & asset files

- **Mark:** custom rounded ink **R** with an extended leg and a rivet dot inside a rounded tile. Artboard `64 × 64`, tile inset `3 px`, radius `19 px`, R ink `#1A0E06`.
- **Tile gradient:** `#FFD48D → #FF8A3D → #FF5A1F` (top-left light to bottom-right hot signal orange).
- **Wordmark:** RIVET set in Bricolage Grotesque 800, tracking −0.03 em, cream on dark.
- Header: 42 px mark + wordmark. The mono descriptor stays hidden: twelve links need all the room. `.desktop-nav` uses zero gap and 12 px horizontal link padding; `.desktop-nav a` stays on one line. It fits at 1321 px and wider and switches to the menu toggle at ≤1320 px. Guides and Blog are the new learning links after Industries.
- Minimum icon size 24 px. Keep clear space equal to the height of the R counter. Do not recolour back to lime/mint, rotate the badge, add extra words, or swap for the old orange cube.
- Assets:
  - `assets/img/rivet-mark.svg` — vector master and favicon
  - `assets/img/rivet-touch-icon.png` — 180 × 180 orange app icon
  - `assets/img/rivet-og.png` — 1200 × 630 social card

---

## 3. Colour — Black Ember

### Core tokens
| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#0B0807` | Near-black warm page base |
| `--bg-2` | `#120E0A` | Secondary dark surface |
| `--bg-3` | `#1B140E` | Raised dark panel |
| `--panel` / `--panel-2` | `#21170F` / `#2C1E13` | Dark coffee-brown panels |
| `--accent` | `#FF6B1A` | Signal orange: primary brand, buttons, selected pills |
| `--accent-bright` | `#FF8A3D` | Highlight gradient stop |
| `--accent-soft` | `#FFC38B` | Soft orange chips / focus accents |
| `--amber` | `#FFB45C` | Secondary warm gold |
| `--amber-soft` | `#FFE0C0` | Pale warm tint |
| `--cream` | `#F8F1E8` | Toasted ivory reading surface |
| `--cream-2` | `#EFE5D8` | Ivory gradient lower stop |
| `--cream-3` | `#FFFAF4` | Light product cards |
| `--ink` | `#1A1009` | Warm near-black text / dark button fill |
| `--text` | `#2B2520` | Body copy on ivory |
| `--muted` | `#786C61` | Secondary copy on ivory |
| `--on-dark` | `#FBF5ED` | Primary text on dark |
| `--on-dark-muted` | `#CFC0AF` | Secondary text on dark |
| `--success` | `#96501A` | Copy/download confirmation on ivory |
| `--danger` | `#B43C2F` | Validation red, used sparingly |

### Family accents (all within the orange family)
| Body class | `--family-accent` | Meaning |
| --- | --- | --- |
| `.page-control` | `#FF6B1A` | Industrial Control — signal orange |
| `.page-drivers` | `#FF5226` | Drivers & Expansion — hot red-orange |
| `.page-embedded` | `#FF9A2E` | Embedded & Connectivity — amber orange |
| `.page-quality` | `#FFA33E` | Quality / manufacturing warmth |

### Colour rhythm
1. Warm near-black hero with amber/orange radial glows and subtle 64–72 px grid.
2. Large orange gradient runway/collage only where a page needs a hit of energy.
3. Toasted ivory/cream runs for catalogue reading and guides.
4. Dark glass or coffee-brown cards for supporting content.
5. Orange-gradient CTA panels on dark; warm footer with faded giant RIVET wordmark.

Avoid green in all new components. Text on orange must be warm ink `#1A1009`, never cream. Body copy on cream is `#2B2520`; secondary copy is `#786C61` or darker for small type. Focus rings use high-visibility orange/ivory: `--accent-bright` outline on dark contexts and deep burnt orange `#A94112` on cream. Keep state signals textual as well as coloured.

---

## 4. Typography

- **Display:** Bricolage Grotesque Variable, weights 700–800.
- **Body / UI:** Plus Jakarta Sans Variable, 400–700.
- **Mono labels:** Consolas / SFMono / Cascadia Mono fallback.
- **Editorial accent:** Georgia italic (system serif) only for the home line “Made to” and the statement panel phrase “good explanation.” Do not make it a third body face.
- **Home poster H1:** `clamp(4rem, 8.35vw, 8.2rem)`, weight 800, line-height 0.86, tracking −0.061 em; two lines stagger left/right (second line right-aligned). Phone override `clamp(2.4rem, 10.5vw, 3.9rem)`; ≤390 px adjust to fit.
- **Inner H1:** `clamp(3.05rem, 5.7vw, 5.9rem)`, weight 800, line-height 0.92, tracking −0.042 em. Quality H1 may run to three lines at desktop; keep copy as authored.
- **Section H2:** `clamp(2.15rem, 3.65vw, 3.55rem)`, weight 700, line-height 1, tracking −0.032 em.
- **Eyebrow:** mono 0.7 rem, 700, uppercase, letter-spacing 0.11 em, with a short rule (orange on dark, burnt orange on cream).
- **Product title:** Bricolage 700, clamp(1.25–1.42 rem), line-height 1.17.
- Use `text-wrap: balance` on headings and avoid orphan/widow lines within the limits tested at 320–1440 px.

---

## 5. Nineteen-page architecture

| File | Body class | Role | Primary cover assets | Signature FX |
| --- | --- | --- | --- | --- |
| `index.html` | `page-home` | Poster home / lineup teaser | `hero-ti-am3359.webp` | Cover beam, marquee, pointer tilt, count-up |
| `products.html` | `page-products` | Full filterable catalogue | INTERRA Blue, GPS/SD, Robotican TCR2 | Fan float, sweeping beam, dialog |
| `control-boards.html` | `page-series page-control` | Industrial Control family | RUDY PIC18F97J94, INTERRA Blue, ST Control Board | Circuit dot drift + sweep |
| `drivers-expansion.html` | `page-series page-drivers` | Drivers & Expansion family | IOTA Extender, Robotican TCR2, NOTE-Board | Diagonal speed streaks |
| `embedded-connectivity.html` | `page-series page-embedded` | Embedded & Connectivity family | GPS/SD, GSM-A6 + STM32, microstrip antenna | Signal ripple waves |
| `about.html` | `page-about` | Brand story, timeline, beliefs | inspection portrait + IOTA-Forte + ST Control Board | Twinkling stars, counts, reveal timeline |
| `quality.html` | `page-quality` | Quality, factory gallery, standards | GKG/YS24 factory + NOTE-Board + INTERRA Blue | Scanning photo band, orbit, counts |
| `contact.html` | `page-contact` | Live inquiry form (email + class system) | TI-AM3359, IOTA Extender, SIM900A SMC | Signal ripples, sending/success panel |
| `faq.html` | `page-faq` | FAQ — help, ordering, quality & aftercare | 4-card real-board hero shelf + IOTA-Forte (“Choosing a board”) and NOTE-Board (“Requesting a quote”) | Three accordion groups (6 + 6 + 6 answers), Contact us CTA |
| `how-it-works.html` | `page-process` | How It Works — from inquiry to shipment | 3-card real-board hero shelf + TI-AM3359 catalogue-route board and NOTE-Board example finished board | Oversized How It Works H1, guide contents, six-step ribbon, typical-timing strip, image-led route cards, brief bento, tips, orange timeline, Get a Quote CTA |
| `shipping-delivery.html` | `page-shipping trade-guide-page` | Shipping & Delivery — packaging, transit time, EXW/FOB freight, tracking | 3-card real-board hero shelf: INTERRA Blue, NOTE-Board 8-Channel 24V, GSM-A6 + STM32 | Oversized one-line H1, four jump links, product shelf, 230-destination region/search filter in fixed-height scroller |
| `get-a-quote.html` | `page-quote trade-guide-page` | Get a Quote — one-page PCB quote request | 4-card real-board hero shelf: INTERRA Blue, IOTA-Forte Rev1.5, GSM-A6 + STM32, NOTE-Board 8-Channel 24V | Oversized one-line H1, product shelf, 8 requested fields, validation summary, dual delivery, success panel |
| `industries.html` | `page-industries trade-guide-page` | Industries We Serve — hub with four application paths | 4 image cards: INTERRA Blue, RoboTiCan TCR2, NOTE-Board 8-Channel 24V, GSM-A6 + STM32 | Oversized one-line H1, alternating light/dark image cards → two guides, orange CTA |
| `factory-automation.html` | `page-industry page-industry--factory trade-guide-page` | Industry field-note guide — Factory Automation & Robotics | Inline photo-led board ledger: INTERRA Blue, IOTA-Forte Rev1.5, IoTA Extender 24DI-4DO, RoboTiCan TCR2 | Long-form editorial: sticky contents rail, 3 chapters, ruled board ledger, 4-point checklist, 3 large-number actions, dark closing CTA |
| `building-monitoring.html` | `page-industry page-industry--building trade-guide-page` | Industry field-note guide — Building Systems & Remote Monitoring | Inline photo-led board ledger: NOTE-Board 8-Channel 24V, GSM-A6 + STM32, GPS + SD Card Module, TI-AM3359 + SIM900A | Long-form editorial: sticky contents rail, 3 chapters, ruled board ledger, 4-point checklist, 3 large-number actions, dark closing CTA |
| `design-guides.html` | `page-guides learn-page` | Design Guides — one long-form selection manual | Typographic dark hero (STACK watermark); interactive 2-layer / 4-layer stack-up sketch inside the article; no product photos | H1 **Design Guides** 86.4px one line at 1440; one `.learn-guide`; H2 article title; exactly 5 subheaded `.essay-section` chapters; `.stack-lab`; dark closing **Send inquiry** → contact form |
| `blog.html` | `page-blog learn-page` | Blog — field-notes reading list | Typographic hero (NOTES watermark), oversized gradient Blog H1; ruled list, no cards or photos | H1 **Blog** 144px one line desktop; exactly 2 `.blog-row` anchors with date + title + one-sentence summary; each opens an article; cross-link to Design Guides |
| `blog-prototype-brief.html` | `page-blog page-blog--note learn-page` | Blog field note — Quote brief | Dark editorial hero (LOG watermark); date/category rail; no photo | H1 **What to send before you ask for a PCB price**; exactly 4 paragraphs; dark closing **Get a Quote** → get-a-quote.html |
| `blog-control-board-selection.html` | `page-blog page-blog--note learn-page` | Blog field note — Selection notes | Dark editorial hero (LOG watermark); date/category rail; no photo | H1 **Control board or I/O extender? Start with the signal path**; exactly 4 paragraphs; dark closing **Send inquiry** → contact.html#inquiry-form |

Rules:
- **Navigation:** desktop Home / Products / About / Quality / FAQ / How It Works / Industries / Guides / Blog / Shipping / Quote / Contact (**12 links**). Guides opens `design-guides.html`; Blog opens `blog.html`. Products keeps `aria-current="page"` on `products.html` and each family page. Mobile lists all fifteen in order: 01 Home, 02 Products, 03 Control Boards, 04 Drivers & Expansion, 05 Embedded & Connectivity, 06 About, 07 Quality, 08 FAQ, 09 How It Works, 10 Industries We Serve, 11 Design Guides, 12 Blog, 13 Shipping & Delivery, 14 Get a Quote, 15 Contact. `.desktop-nav` uses zero gap and 12 px link padding; `.brand-tag` stays hidden; the desktop nav is visible at ≥1321 px and switches to the menu toggle at ≤1320 px. All nineteen primary pages carry both new links in header, mobile menu and footer.
- **Family links:** Home category cards, Products `.family-jumps`, footer “Board families”, series cross-links (`.series-switcher`), and mobile menu all point to the three real family pages. Do not revert these to `products.html?category=` only.
- **Series pages:** `#seriesGrid[data-category="industrial|drive|embedded"]` is rendered by JS with exactly five product cards. Each page has three `.series-guide-card` cards, a `.series-note`, a `series-next` switcher and its own closing CTA.
- **Quality moved:** Quality/factory/standards sections now belong to `quality.html` (`#quality`, `#factory`, `#standards`). `about.html` keeps the story + a cream `.statement-panel` that links to Quality. Update links accordingly.
- **Params:** only `products.html?category=` and `contact.html?product=` remain as query deep links; there is no hash router or `.view` switcher.
- All paths are relative `.html`; canonical URLs are under `https://qiaocy706.github.io/rivet-boards-en/`.

---

## 6. Components

### 6.1 Home cover — poster, not a split
Never use a plain left-copy / right-image hero for the home page.

Structure: `.home-cover` → `.cover-topline` → `.cover-headline` with `.cover-line--one` (left) / `.cover-line--two` (right aligned, Georgia italic “Made to” + orange gradient “connect.”) and `.cover-stamp` → `.cover-stage` (orange runway) containing `.cover-copy` (dark glass card), `.cover-board` (cream product card, `data-tilt`), `.cover-specs` (three dark spec tiles + link), chips → `.cover-foot` → `.cover-marquee`.

- Stage default grid: `copy | board | specs` with areas, min-height 408 px, radius 46 px, gradient `#FFB04F → #FF7C25 → #FF5D1E → #FF9B39`.
- At ≤980 px stage switches to `board` across both columns, then `copy | specs`; specs become a three-column strip.
- At ≤560 px stage stacks `board → copy → specs`; chips hide; title switches to mobile clamp.
- Home uses one wide orange stage after a full-width title — this is the intended visual hook. Do not turn it back into a two-column split.
- `.cover-marquee` loops duplicated text for a seamless 28 s drift; it is `aria-hidden`.

### 6.2 Inner-page hero collage
`.page-hero .page-hero-grid` has two columns (text + `.hero-collage`) above 980 px and stacks at ≤980. Collage card count is always 3:
- `.collage-card--main` — largest, centre, cream frame
- `.collage-card--back` — small rear left, code label only (its title hidden to reduce overlap clutter)
- `.collage-card--side` — right front, full caption
- `.collage-badge` — orange pill with black border, strong count + short copy; `.collage-chip` — small ivory note (hidden on About and Quality where it would cover captions)
- `.hero-collage::before` = warm radial halo; `::after` = slowly turning dashed orbit ring. Collage shift follows pointer via `--shift-x/--shift-y` set by JS.
- Variants: `--products`, `--control`, `--drivers`, `--embedded`, `--about` (portrait main photo; two product cards), `--quality` (factory main; two product cards + scan band), `--contact`.
- Cards use `collageMain/Back/Side` float animations; do not stack extra transforms on the same element—use individual `translate` for pointer shift.

### 6.3 Home cover FX
`cover-glow glow-a/glow-b` slow orbs, `.cover-grid` mask, `.cover-beam` diagonal sweep, `.cover-stamp` bob + rotate, `.cover-copy` glass, `.cover-board` pointer tilt vars `--rx/--ry` and lens `--gx/--gy`, chips bob, `.cover-scroll-line` pulse, `.cover-marquee-track` marquee.

### 6.4 Family guide cards
`.series-intro` on cream. `.series-guide-grid` = 3 columns; cards are (1) ivory, (2) orange gradient, (3) dark coffee. Each has mono number circle, icon tile, display heading, body copy; `data-reveal` with inline `--reveal-delay` increments of 90 ms. At ≤900 px single column.

### 6.5 Product cards & dialog
Same product-card DNA as v2 but warm ivory + orange accents. Cards animate in with 38 ms stagger (capped at 11) and fill mode `backwards`; hover lifts 7 px, zooms image 3.5%. Filter pill selected = orange gradient with ink text. Spec dialog cream with blurred dark scrim; 0.87fr/1.13fr desktop split; stacks ≤840 px; sticky toolbar + focus trap; returns focus on Escape.

### 6.6 Statement panel (About)
`.statement-panel`: large cream→peach sheet with orange tint, huge decorative Georgia quote mark, left heading ending in italic burnt orange “good explanation.”, right copy + primary dark button to `quality.html` + text link to `products.html`. Sits in dark `.statement-section`. Stacks at ≤900 px.

### 6.7 Series switcher
`.series-next` dark section with 3 `.series-switch` cards: two other families + orange “All 15 boards” card. On mobile cards become compact rows with absolute round arrow. Used as directional motion and cross-page discovery.

### 6.8 Quality page
Hero is dark cover collage with factory main photo and product proof cards. Then `.quality` dark glass process section, `.factory` cream gallery, `.standards` dark cards, orange closing. Keep `#quality`, `#factory`, `#standards` anchors. `.hero-collage--quality .collage-card--main::after` is the moving scan band.

### 6.9 Contact page
Hero dark with orange ripple rings behind collage. `.contact-body` dark with cream form, orange guide card and glass support card. On valid submit the form shows “Sending…”, sends the FormSubmit email request and the class-system POST in parallel, and on class-system success shows the exact “Thank you — your inquiry has been received.” text, resets itself, hides the guide and reveals `.inquiry-success` with a check mark and a “Send another inquiry” control. Network/server failure keeps the values in the form and shows the returned message; the button re-enables for retry. A hidden `_honey` field quietly drops bot submissions before either request.

### 6.10 FAQ page
Loaded with `assets/css/guides.css` after the base stylesheet. A full-width `.faq-hero` carries the single-line H1 “Frequently asked questions.”, `.faq-count`, `.faq-jumps` and a **real-board `.board-shelf`**. The shelf is a 4-column grid of `.board-card` links: TI-AM3359 + SIM900A (IC—02), IoTA Extender 24DI-4DO (DX—02), GSM-A6 + STM32 (EM—01), and INTERRA Blue (IC—01), each with a cream-backed real photo, code/family meta and a display-name caption. It sits on the dark hero with glass cards, white image wells and orange meta text; it links to the corresponding family pages plus “See all 15 boards →”. Exactly three `.faq-section` content blocks follow: **How can we help?** (cream, 6 Q&As), **What do people ask us?** (dark, 6 Q&As) and **Quality & aftercare** (cream, 6 Q&As). The user explicitly asked to cut question volume: **keep 5–6 Q&As per section, not 10**; the final set is 6 + 6 + 6 = 18 and `.faq-count` reads 18. Each block is a two-column `.faq-layout` with a sticky `.faq-intro` heading column and a `.faq-list` of native `<details class="faq-item">` rows. Product photos inside the existing sections must match the question they sit beside: IOTA-Forte Rev1.5 (DX—01, links to Drivers & Expansion) in **How can we help?** is captioned “Choosing a board” and “A real example to compare when you are choosing a control board”; NOTE-Board 8-Channel 24V (DX—04) in **What do people ask us?** is captioned “Requesting a quote” and “A real model your quotation can cover”. Do **not** put a factory or internal-machine photo beside a buying/model question; product photography must match the question. The third section now uses RIVET quality facts and links to `quality.html`, not an outside company's FAQ. Rows in one section share a `name`, so only one is open at a time; the first answer per section is open by default. Summary text uses Bricolage 700, plus/minus toggle turns orange when open. The content keeps the detailed self-service FAQ style of the supplied reference screens: specific next steps, practical constraints and direct answers instead of short marketing copy. Answers cover file sharing by follow-up (the site form has no file upload), no-account contact-led ordering, what to prepare and the quote process. The **Quality & aftercare** section has six RIVET-specific answers: IQC-to-OQC checks, AOI/X-ray inspection, electrical testing, cited quality standards, order documents (CoC/test report) and what to do if a board arrives with a problem. It links to `quality.html`. The section ends with an orange `.faq-cta` with a dark `.btn--ink` labelled “Contact us” pointing to `contact.html#inquiry-form`.

### 6.11 How It Works page
Also loads `guides.css`. `.process-hero` has the single-line H1 **“How It Works”** (short title, larger `clamp(4rem, 10vw, 10rem)` override of the shared guide-hero type), a lead answering what happens after an inquiry, a `.process-ribbon` of six anchor chips (arrows are CSS-generated; hidden when the chips wrap on phones), an **In this guide** `.process-guide-jumps` nav that links the three main sections, and a 3-column `.board-shelf.board-shelf--three` of real-board links: INTERRA Blue (IC—01), IOTA-Forte Rev1.5 (DX—01) and GSM-A6 + STM32 (EM—01). On phones the 3-card shelf becomes three compact horizontal rows (photo left, caption right); the FAQ 4-card shelf becomes a 2 × 2 grid. The legacy file `order-process.html` is a noindex redirect to this page. Exactly three `.process-section` blocks follow:
1. `#place-order` — **How to place an order?** on cream; two `.order-route` cards for a catalogue board (light) or custom PCB + assembly (dark), each led by an `.order-route-photo` that matches the route: the large TI-AM3359 + SIM900A hero photo with an `IC—02` pill for the catalogue-board route, and the NOTE-Board 8-Channel 24V photo with a `DX—04 / EXAMPLE FINISHED BOARD` pill for the custom PCB + assembly route. Do **not** use the factory-line machine photo here—ordering/model questions should show relevant boards. A dashed `.start-note` (“one form / either route”) explains the real contact-led sequence: open form → choose inquiry type → add model or requirement → Send inquiry → email follow-up and quotation. There is no cart, account or on-site checkout.
2. `#pcb-brief` — **How to order PCB.** on dark; `.brief-grid` is a 3 + 2 bento of five `brief-card`s (stack-up, material/finish, assembly, quantities/timing, files/acceptance). The file card and `.brief-example-note` accurately say that the site form does not upload attachments—the visitor names the files they have and gets upload instructions in the reply. A `.brief-example` gives a copy-ready brief, and `.order-tips` adds four practical tips.
3. `#journey` — **Six steps from inquiry to shipment.** on an orange gradient. It opens with `.journey-timing`: a four-column typical-timing strip (first reply 1–2 business days; prototype 5–10 working days; production 2–4 weeks; dispatch 1–3 business days) and the summary “a straightforward order usually moves from approval to dispatch in about three to seven weeks” with a caveat that the quotation confirms real dates. `.order-timeline` contains six `.order-step`s (Inquiry, Quote, Prototype, Confirmation, Production, Shipment), each with one number, one H3 and one sentence that includes the typical timing for that stage. A dark `.process-cta` inside the same section contains the orange “Get a Quote” button targeting `contact.html#inquiry-form`.


### 6.12 Shipping & Delivery page
Loads `style.css`, `guides.css` (shared hero jumps / FAQ CTA) and `trade.css` after them. Hero `.ship-hero` has the single-line H1 **Shipping & Delivery** with a decorative outlined “SHIP”, a four-pill `.faq-jumps.ship-jumps`, then a `.board-shelf.board-shelf--three.ship-shelf` real-board shelf headed **REAL BOARDS / PACKED FOR DISPATCH**. Its three cards use real 1000×700 product photos and link to their families: INTERRA Blue (IC—01 → control-boards.html), NOTE-Board 8-Channel 24V (DX—04 → drivers-expansion.html) and GSM-A6 + STM32 (EM—01 → embedded-connectivity.html); each has descriptive alt text and a matching code/family caption. On phones the three-card shelf becomes compact photo-left rows. Exactly four `.ship-section` blocks:
1. `#packaging` (cream) — **Packaging**, three `.pack-card` rows: anti-static protection, shock-absorbing layers, rigid carton & labels. Note explicitly says packing details are subject to the written quotation.
2. `#transit-time` (dark) — **Transit time**, four `.transit-card` values: first reply 1–2 business days, prototype 5–10 working days, production 2–4 weeks, transit 2–20 business days. Link to `how-it-works.html`; all timing subject to quotation.
3. `#freight-terms` (cream) — **Freight & trade terms**, two `.term-card`s: EXW / Ex Works (light) and FOB / Free On Board (dark), both with buyer/seller responsibilities and a “subject to quotation” note. Below them, `[data-shipping-finder]`: `.rate-finder-head` (title + 1 kg/USD/subject-to-quotation note), `.rate-tabs` buttons (All, Asia, Europe, North America, South America, Africa, Oceania with counts), `#rateSearch` country search, `[data-rate-summary]` live status, `[data-rate-grid]` fixed-height 440 px scroller. `assets/js/shipping.js` bundles 230 `{name, region}` records + `ZONES` (price/days per region) + overrides for China, Hong Kong SAR, Macao SAR and Taiwan, China. Tabs filter by region with roving `aria-pressed`; search spans all regions, shows a count, and includes an empty-state message. Each `.rate-row` shows country, region, price, business-day range. Never turn the rows into a full-height 230-row list; the contained scroller is what keeps the page short. The footer note says rates are planning estimates (not binding) and conditions the final written quotation.
4. `#tracking` (dark) — **How to track your shipment**, three `.tracking-card` steps (tracking email → first scan 24–48 h → trace after 3 business days beyond ETA), carrier-update note, and an orange `.faq-cta.ship-cta` with **Get a Quote** → `get-a-quote.html`.

### 6.13 Get a Quote page
Loads `style.css`, `guides.css` and `trade.css`; `assets/js/quote.js` is deferred after `app.js`. `.quote-hero` has the oversized single-line H1 **Get a Quote** (144 px at 1440), a lead, `.quote-facts` chips (1 short form; 1–2 business days first reply; 0 accounts/payment) and a four-card `.board-shelf.quote-shelf` headed **REAL BOARDS / STARTING POINTS FOR YOUR QUOTE**: INTERRA Blue (IC—01 → control-boards.html), IOTA-Forte Rev1.5 (DX—01 → drivers-expansion.html), GSM-A6 + STM32 (EM—01 → embedded-connectivity.html) and NOTE-Board 8-Channel 24V (DX—04 → drivers-expansion.html, captioned “Example finished assembly”). All four use real 1000×700 product photos with explicit alt text; on phones the shelf uses a 2×2 grid. The dark `.quote-section` uses `.quote-layout` = `.quote-main` + sticky `.quote-aside`:
- `.rfq-form.quote-form#quote-form` (reuses the shared cream form styling) with `novalidate`, heading **Tell us what to quote.**, `.error-summary#quoteErrorSummary`, two fieldsets: (01) Quantity (number), Layers (select), Dimensions (text), Board thickness (select), Surface finish (select), Target delivery date (date, min today); (02) Gerber files status (select), Email, optional name/company, optional notes. Consent checkbox + hidden `_honey`. Submit button **Get my quote**. No file input. No file upload. `.quote-file-hint` explains files are shared after reply.
- Right `.quote-next` orange card: **What happens next?** 3 numbered steps + link to `how-it-works.html`; `.quote-help` dark card linking FAQ.
- Validation: all required fields produce inline `.field-error` + error summary links; first invalid gets focus via error summary focus; invalid submit makes no network calls. `quote.js` posts `name` (entered name or "Quote request"), `email`, `company:''`, `message` built from all eight fields to FormSubmit AJAX (`891406263@qq.com`) and posts `source:'肖淇'`, same name/email/message, `site_url`, `page`, `_honey` to `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`. On class-system success: success text, hides `#quoteFormCard`, shows `.rfq-result.inquiry-success#quoteSuccess` with thank-you heading and **Submit another request**; reset focuses Quantity. On error: keeps data and shows retryable message. Keep `SOURCE` and `MY_EMAIL` in sync with `initInquiryForm()`.


### 6.14 Industries hub and two industry field-note pages
Loads `style.css`, shared `guides.css` (jump pills, button/icon primitives) and `industries.css`. The two subpages additionally load `industry-article.css` after it. `app.js` handles menu, reveals and ambient motion.

- **Hub `industries.html`** (body `page-industries trade-guide-page`): this is the only industries page that uses cards. `.industries-hero` has one-line H1 **Industries We Serve** (115 px at 1440), four quick facts and a decorative outlined “FIELD”. The cream `industries-index` has heading **Start with where it has to work.** and four `.industry-card` image links in a 2 × 2 grid: Factory Automation (anchor/interra-blue; guide 01), Robotics & Motion Control (robotican-tcr2; guide 01), Smart Buildings & Facilities (note-board-8ch-24v; guide 02) and Remote Monitoring & Telemetry (gsm-a6-stm32; guide 02). Cards alternate light/dark, each has `PATH xx · GUIDE xx` meta, h3 industry name, one-sentence summary, “... guide →” footer; whole card is the link. Closing orange `.faq-cta.industries-cta` has **Get a Quote** → `get-a-quote.html`. Do not reduce to fewer than three cards; the four paths intentionally map to two guides.
- **Subpage thesis — editorial, never cards.** The user explicitly rejected boxed card grids for the two industry subpages. They are long-form **Field Notes** articles, not card dashboards. Do not reintroduce `.industry-card`, `.board-card`, `.industry-shelf`, `.industry-priority`, `.industry-action`, `.industry-cta` or similar boxes here. File `industry-article.css` is the only subpage layout layer for this article body (old guide-only rules in industries.css are dead once these classes are removed from markup).
- **Hero + jump nav** (body `page-industry page-industry--factory|building trade-guide-page`): `.industry-hero` keeps the two-line display H1 with `.industry-title-line` lines and gradient second line. Factory title **Factory Automation & Robotics** (“Factory Automation” / “& Robotics”); Building title **Building Systems & Remote Monitoring** (“Building Systems” / “& Remote Monitoring”). **Never reuse the prompt’s template title “Industrial Control PCB”.** Eyebrow reads “Industry field notes 01/02”; breadcrumb = Home / Industries We Serve / current. Hero pseudo is outlined “01” or “02”. Lead is followed by `.faq-jumps.industry-jumps` with `IN THIS GUIDE` and three hash links (#boards-used, #priorities, #what-we-can-do). Topic pills were removed to keep the guide as pure editorial navigation.
- **Article shell:** `<article class="industry-essay">` on cream; `.industry-essay-wrap` = `.industry-rail` (172px sticky contents rail on desktop, hidden ≤1020) + `.industry-prose` (max 54rem). Rail has mono title, three linked chapter rows and `RIVET / INDUSTRY GUIDE 01|02`. Prose has exactly three `.essay-section` chapters, with 1px top rules and generous spacing; no boxed backgrounds or shadows. H2s are exactly **What boards are used?**, **What this industry cares about**, **What we can do**. Each starts with `.essay-lead` narrative paragraph; `.essay-note` is a left-bordered footnote. `.essay-link` is an inline orange underlined link.
- **Chapter 01 `#boards-used`:** `.board-ledger` is a plain ruled list of four `<article class="board-entry">` rows. Each row uses CSS grid `"index photo copy"`: `.board-entry-index` (01–04), `.board-entry-photo` (190px, rounded image well), `.board-entry-copy` (`.board-entry-meta` code/role, H3 anchor with SVG up-right, one descriptive paragraph). Rows are separated by 1px rules; outer `.board-entry` has no radius/background/shadow (verify computed borderRadius 0). Factory ledger: INTERRA Blue IC—01 / Control & processing → control-boards.html; IOTA-Forte Rev1.5 DX—01 / Pluggable control → drivers-expansion.html; IoTA Extender 24DI-4DO DX—02 / Digital I/O expansion → drivers-expansion.html; RoboTiCan TCR2 DX—03 / Motor drive → drivers-expansion.html. Building ledger: NOTE-Board 8-Channel 24V DX—04 / 24V field wiring → drivers-expansion.html; GSM-A6 + STM32 EM—01 / Cellular IoT control → embedded-connectivity.html; GPS + SD Card Module EM—03 / Positioning & logging → embedded-connectivity.html; TI-AM3359 + SIM900A IC—02 / Industrial communication → control-boards.html. All eight photos are real 1000×700 assets in `assets/img/`, lazy-loaded with descriptive alt; the H3 is the only link per entry.
- **Chapter 02 `#priorities`:** `<ol class="field-checks">` with four numbered rows in a 3-track technical-manual layout (`index | H3 | paragraph`) separated by rules. No boxes. Factory headings: Dependable field I/O; Motion without guesswork; Interfaces for the next step; Specs you can skim and verify. Building: Field wiring that makes sense; A link where the asset is; Location and local records; Room to integrate. Ends with the electrical/RF/approval verification `.essay-note`.
- **Chapter 03 `#what-we-can-do`:** `<ol class="field-actions">` has **exactly four** orange `.field-action-num` rows (01–04) after the user rejected six as too long. Keep four: 01 **From the RIVET line-up to a custom build** (factory copy names INTERRA Blue / IOTA-Forte / IoTA Extender 24DI-4DO / RoboTiCan TCR2; building copy names NOTE-Board / GSM-A6 + STM32 / TI-AM3359 + SIM900A / GPS + SD; both offer a custom PCB/assembly brief and written price/lead time/assumptions plus what to verify on the datasheet); 02 **One platform from PCB to box build**; 03 **Quality you can trace** (IQC → 3D SPI → AOI/X-ray sampling → electrical or flying-probe test → final inspection/OQC; source materials state 100% AOI coverage on SMT lines with traceable records); 04 **Production scale behind the boards** (45,000 m² Fuyong, Shenzhen; 9 SMT lines; 4 DIP lines; 600+ people; customers in 60+ countries/regions). End with the `.essay-note` stating platform figures are not single-board performance and certification scope must be confirmed. Follow outside the article by the full-width dark `.industry-closing` band with outlined “NEXT”, question headline and the single bottom **Get a Quote** `.btn.btn--primary` → `get-a-quote.html`. No orange card box. Do not grow this list beyond four unless the user asks.
- **Type scale — final v3.7 (+6% over the previous midpoint):** the user found the v3.6 midpoint a little small, so every Field Notes text size was nudged up about 6% while staying comfortably below the original oversized draft. Computed at 1440: hero H1 **82.08px**, chapter H2 **51.84px**, hero/essay lead **17.136px**, board title **29.088px**, check title **24.912px**, action title **26.64px**, action numeral **52.8px**, closing H2 **51.2px**, rail links 13.76px, board/check/action body 15.04px. At 390: H1 **40.17px**, H2 **33.15px**, hero lead 16px, essay lead **16.32px**, board title **24.375px**, check title **21.255px**, action title **22.08px**, action numeral **37.28px**, closing H2 **34.4px**, body 15.04px. These are the approved comfortable sizes. Do not shrink again or inflate back toward the first draft without being asked. The four-entry `.field-actions` remains unchanged: 01 From the RIVET line-up to a custom build; 02 One platform from PCB to box build; 03 Quality you can trace; 04 Production scale behind the boards.
- **Mobile/tablet:** ≤1020 rail hidden, one centered reading column; ≤760 board entry becomes `"index photo" / "index copy"` (28px number column), check rows `"index title" / "index copy"`, action number columns 52px; ≤520 field-action number column 44px and closing button width 100%. All product photos remain inline at mobile, not in card grids.
- **Copy guardrail:** statements stay grounded in supplied product facts (e.g. 24DI-4DO markings, two banks of pluggable terminals, four ST VNH2SP30 drivers, 24V/S/GND channel markings, A6 GSM/GPRS module, GPS + SD storage, network transformer/memory-card slot/headers). No invented certifications, load ratings, operating-temperature or energy-metering claims. Keep “confirm on official datasheet / with integrator” notes. These are selection guides, not compliance approvals.

---

### 6.15 Design Guides, Blog and the two field notes (v3.8)

The four learning pages use a new, self-contained `assets/css/learn.css` plus the existing `guides.css`, `industry-article.css` and `style.css`; they load `app.js` and, on Design Guides only, `assets/js/learn.js`. The established Black Ember palette and Bricolage / Plus Jakarta / mono stack are unchanged; no new dependency or font.

- **Design Guides (`design-guides.html`)** — dark `.learn-hero.learn-hero--guides` with STACK outline watermark, H1 **Design Guides** (86.4px at 1440, 45.24px at 390, one line both) and three small `.learn-facts` pills. Below, `.industry-essay.learn-guide` reuses the approved Field Notes reading column and sticky `.industry-rail` (five chapter links; hidden ≤1020 px). The single article has a `.guide-head` with H2 **4-layer boards & prototypes: a practical selection guide**, a deck and byline, then **exactly five** `.essay-section` chapters: 01 Start with the job, then pick the layer count; 02 What four layers actually change; 03 Match thickness and finish to the build; 04 Treat the prototype as a test, not a formality; 05 Turn it into a brief we can quote. Each chapter has exactly one `.guide-section-lead` paragraph. The dark closing `.industry-closing` carries the required single **Send inquiry** button → `contact.html#inquiry-form`. Section 05 links the quote form and quality process; do not add a second CTA pill or card grid.
- **Interactive `.stack-lab`** inside chapter 02 — a dark inset (not a card grid) with two native buttons `.stack-tab` labelled 2-layer and 4-layer. Buttons are in a `role="group"` with `aria-label`, `aria-controls` and `aria-pressed`; the two `.stack-panel` blocks use the `hidden` attribute. Default is 4-layer: four `.stack-layer` bars (top copper / Inner 1 ground plane / Inner 2 power plane / bottom copper). Clicking 2-layer shows two outer copper layers and a `.stack-core` dielectric; clicking 4-layer restores the four bars. `assets/js/learn.js` toggles both `aria-pressed` and `hidden`. The footnote says the sketch is simplified and not a manufacturing specification; actual layer order, dielectrics and impedance targets need engineer/fabricator confirmation. The interactive part is optional enhancement: the default 4-layer panel is visible in the HTML without running the script.
- **Blog index (`blog.html`)** — `.learn-hero--blog` with NOTES watermark, H1 **Blog** gradient at 144px one line desktop / 78px at 390. `.blog-list` is a ruled editorial reading list, not cards. Exactly two `<a class="blog-row">` anchors, each with `.blog-row-index` (01/02), date `<time datetime="YYYY-MM-DD">`, category, H3 title, one-sentence summary and circular arrow. 01 = 28 December 2026 → `blog-prototype-brief.html`; 02 = 18 December 2026 → `blog-control-board-selection.html`. Whole rows are clickable and keyboard-focusable; hover changes title colour and arrow only. A `.blog-more` line cross-links `design-guides.html`.
- **Blog article template** — `.learn-hero.learn-hero--article` (LOG watermark; max-width 64rem; H1 61.92px at 1440 / 33.93px at 390) then `.learn-note` cream section. `.learn-note-wrap` is a 172px sticky `.note-rail` + minmax(0,800px) `.learn-note-body`; the rail shows filed-under category, published date and an all-notes back link. At ≤1020 px the rail becomes a horizontal meta strip. Each article has **exactly four** body paragraphs (first is slightly larger lead style) and no extra subheadings. The final dark `.industry-closing` has one button: Quote brief → **Get a Quote** (`get-a-quote.html`); Selection notes → **Send inquiry** (`contact.html#inquiry-form`). Both close with a note-specific headline; do not reduce to three paragraphs or add a fifth block.
- **Copy guardrail:** `blog-prototype-brief.html` explains the eight RIVET quote-form fields (quantity, layers, dimensions, thickness, finish, target date, Gerber status, email), says no files are uploaded on the first form and the reply explains how to share them, and states a usual written reply of one to two business days for a complete request. `blog-control-board-selection.html` links INTERRA Blue, IOTA-Forte, IoTA Extender 24DI-4DO and NOTE-Board 8-Channel 24V to the correct family pages and asks readers to confirm electrical/compatibility details against official datasheets. Both are field notes dated Dec 2026.

## 7. Motion system

- Easing: `--ease: cubic-bezier(.2,.72,.2,1)` for movement; `--ease-bounce: cubic-bezier(.34,1.56,.64,1)` only for tiny icon/logo plays.
- Existing entrance helpers: `.hero-enter` `heroRise` (820 ms, 80–450 ms stagger), `.hero-visual`/collage `heroSlide` (920 ms). Inner-page `.page-intro > *` rises in 760 ms with nth-child delays; sixth child 430 ms.
- Scroll progress: JS creates a 3 px fixed top line; gradient accent → amber; scaleX follows document scroll.
- Reveals: `.js [data-reveal]` uses individual `translate: 0 26px → 0`, opacity 0→1, 700 ms, `--reveal-delay` variable. This is why hover `transform`s still work. JS adds `.is-visible`; no JS/reduced-motion sees full content.
- Count-up: `[data-count]` once on intersection, ease-out cubic ~1150 ms; HTML fallback holds the final number.
- Products card entrance: `cardIn` 540 ms, stagger `--i`; fill backwards.
- New v3 keyframes (defined in `style.css`): `coverBeam`, `scrollPulse`, `marqueeMove`, `sweepAcross`, `circuitDrift`, `circuitSweep`, `streakFly`, `signalWave`, `twinkle`, `scanPhoto`, `collageMain/Back/Side`.
- Pointer effects: `initPointerEffects()` only runs on fine pointers without reduced-motion. It sets `--mx/--my` (spotlight), `--rx/--ry/--gx/--gy` (home board tilt) and `--shift-x/--shift-y` (collage parallax). All reset on pointer leave.
- Reduced motion: global `animation:none !important; transition:none !important`, reveal content visible, spin/tilt/beams off, instant scroll.
- Trade pages: Shipping uses no autoplay; rate rows render instantly after filter/search, with a reduced-motion rule for tab/link transitions. Get a Quote uses the shared button/reveal motion; success panel uses existing `resultIn` animation. `prefers-reduced-motion` is respected.
- Native dialog and menu transitions use zoom/fade with backdrop blur; focus is trapped, Escape closes, focus returns to opener. No autoplaying audio, no cursor replacement, no scroll hijacking.
- FAQ answers are native `<details>` elements; a 280 ms `faqAnswerIn` opacity/translate fade is the only added keyframe and is disabled by the global reduced-motion rule. Order-process arrows are CSS `::before` content so the link text stays clean for screen readers.

---

## 8. Responsive matrix

`.brand-tag` is hidden at all widths; `1320` desktop nav → menu toggle (updated for the twelve-link header, zero gap + 12px link padding); `1180` home cover stage tightens columns/gaps; `1080` older foundation breakpoint remains; `1040` collages shrink, categories stack, product grid 2 columns, capability grid 2, contact 1, footer grid adjusts; `980` inner hero stacks, home stage rearranges to board/2-col row, about/quality collages recenter; `940` old foundation breakpoints; `900` series guides single column, switcher rows, statement stacks; `840` closing stacks, filter shell stacks, stats 2-col, product dialog stacks; `720` header CTA hides, contact aside 1-col; `660` product grid 1-col; `560` home poster mobile type, stage single-col, chips hidden, collage/badge scale reductions, other phone typography; `480` standards/footer single-col; `390` final home/series collage width and font adjustments; `370` fallback type.

New-page breakpoints in `guides.css`: **1120** order timeline → 3 columns; **980** FAQ layout stacks and intro un-sticks, brief grid → 2 columns; **760** H1s wrap, FAQ hero/ribbon wrap, route cards → 1 column, timeline → vertical numbered line, CTA panels stack; **560** final mobile paddings and toggle sizes.

Trade-page breakpoints in `trade.css`: **1180** quote gap tightens and transit cards become 2 columns; **1020** quote layout stacks and aside becomes 2 columns; **980** shipping headings stack and pack/tracking cards become 2 columns; **820** EXW/FOB cards become 1 column; **760** ship/quote H1 wraps, pack/transit/tracking become 1 column, rate grid 1 column (max-height 420px), quote grid 1 column and aside 1 column; **520** smaller tabs, currency rows and facts stack.

Industries breakpoints: `industries.css` — **980** hub heading splits stack; **760** hub H1 wraps and industry card grid → 1 column; **520** hero facts stack. `industry-article.css` (subpages only) — **1020** `.industry-rail` hides and `.industry-essay-wrap` becomes one centered reading column; **760** essay type scales, `.board-entry`, `.field-checks` and `.field-actions` stack into compact margin-number layouts; **520** action number column tightens and the closing Get a Quote button fills the width. Hub cards stay 2-column above 760.

Test viewports: 1440, 1280, 1181/1180, 1100, 1040, 1024, 1000, 981/980, 900, 821, 768, 721/700, 600, 561/560, 480, 430, 390, 375, 320 wide + 844×390 and 667×375 landscape. All eight pages had zero horizontal scroll and no clipped H1.

---

## 9. Content & disclosure guardrails

- RIVET is a **concept brand** for this showcase. Do not call it the legal rename of the original supplier.
- FAQ **Quality & aftercare** answers must stay grounded in the site's own Quality & Manufacturing facts (`quality.html`): IQC → SPI → AOI/X-ray → electrical test → final inspection/OQC, cited standards, CoC/test report and aftercare support. Link to `quality.html`; do not reintroduce any outside-company FAQ.
- Get a Quote fields are a **brief**, not an order: collect Quantity, Layers, Dimensions, Board thickness, Surface finish, Target delivery date, Gerber-file status and Email; optional name/company and notes; consent and `_honey` are required/retained. No file upload, account or payment. The email goes through FormSubmit to the QQ inbox and a record is posted to the class endpoint with `source: '肖淇'`. Keep the same source constant as `initInquiryForm()`; update both if it changes.
- Industry pages are **selection guides**, not approvals. Titles and content must grow out of RIVET’s own board line-up and never copy the template “Industrial Control PCB”. Hub has exactly four image cards (3-6 allowed) and every card links to a real subpage: Factory Automation and Robotics & Motion Control both → `factory-automation.html`; Smart Buildings & Facilities and Remote Monitoring & Telemetry both → `building-monitoring.html`. Each guide has exactly three `.industry-section` blocks (What boards are used? / What this industry cares about / What we can do) plus one bottom **Get a Quote** CTA → `get-a-quote.html`. Board claims are tied to product-card facts: INTERRA Blue interfaces, IOTA-Forte terminal banks, IoTA Extender 24DI-4DO, RoboTiCan TCR2 ST VNH2SP30 drivers, NOTE-Board 24V/S/GND channels, GSM-A6 cell module, GPS + SD logging, TI-AM3359 networking/cellular. Keep the datasheet / integrator verification disclaimers.
- Manufacturing figures (45,000 m² Fuyong base, 9 SMT lines, 4 DIP lines, 600+ people, 100% AOI, 60+ countries/regions, 3+ checks, standards) are drawn from the supplied reference pack and describe the production platform. Keep the stats note, quality note and footer disclaimer visible in public deployments.
- Board details come from supplied photos/materials. Unknowns are explicitly labelled. Never fill gaps with invented processor models, voltages, bandwidths, ratings or certifications.
- Inquiry delivery is **live in two places** per the updated “只需要填写名字” sxd25 guide (the quote form mirrors the same dual delivery; see `assets/js/quote.js` and §6.13): FormSubmit AJAX to `891406263@qq.com` and POST to `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`. The old local-only RFQ/copy/download flow and the old site-number fallback stay retired.
- Shipping figures are **planning estimates only**, not carrier quotes. The 230-destination country/territory list is a normalised public country-by-continent dataset stored in `assets/js/shipping.js`; do not present the USD ranges as binding tariffs. The page must keep its visible **subject to quotation** wording for freight, EXW/FOB, packaging and timing. China/Hong Kong SAR/Macao SAR/Taiwan, China use shorter regional overrides. No network request is made by the finder.
- The delivery constants live at the top of `initInquiryForm()` in `assets/js/app.js`: `SOURCE`, `MY_EMAIL`, `ENDPOINT`, `FORMSUBMIT_URL`. The class system is keyed by the student’s name only: `SOURCE = '肖淇'` (no ID needed, and the guide forbids `.` `/` `@` `:` in this value). Keep consent/guide copy accurate: details go through FormSubmit to the QQ inbox and are recorded in the class inquiry system. Never add a visible `mailto:` link.
- FormSubmit needs a one-time activation from the QQ inbox on the first real submission (click the Confirm/Activate link); activation was completed in the 2026-12-23 live test. Keep the activation notice handling for the pre-activation state.
- Font licences: `assets/fonts/BricolageGrotesque-OFL.txt`, `assets/fonts/PlusJakartaSans-OFL.txt`.

- **Learning pages are educational and editorial.** The stack-up sketch is simplified, not a manufacturing specification; actual stack-up/dielectrics/impedance targets need the customer engineer and fabricator to confirm. Thickness/finish notes are general selection guidance, not stock or capability promises; written quotations govern price and lead time. Blog dates are fixed at 18 and 28 December 2026. Keep the Guide article at exactly five sections and each blog note at exactly four paragraphs; the Blog index keeps exactly two posts until more are intentionally written.

---

## 10. Verification record

- `html-validate`: all 20 HTML documents (19 primary pages + legacy `order-process.html` redirect) pass after adding Design Guides, Blog, two blog notes and the twelve-link header/fifteen-entry mobile menu.
- v3 regression evidence remains valid for layout/motion/catalogue: 8 unique documents, 15-board filter/search, each series exactly 5 cards and its own FX, 8-link mobile menu, reduced-motion fallback, 25 viewports × 8 pages with no overflow/clipped H1, axe-core **0 violations** on all eight desktop pages + overlays.
- New-page QA (v3.1): FAQ = 3 titled sections with **6 / 6 / 6 Q&As (18)**, exclusive click + keyboard accordions, section jumps, all-English copy, Contact us → `contact.html#inquiry-form`. How It Works = one-line H1 **How It Works**, 3 titled sections (**How to place an order?**, **How to order PCB.**, **Six steps from inquiry to shipment.**), 3-link In this guide nav, typical-timing strip, start-note, 4 practical order tips, accurate post-inquiry file-sharing instructions, 6 steps with one sentence each including typical timing, six-step ribbon links, Get a Quote → `contact.html#inquiry-form`. Product visuals loaded successfully (FAQ 4-card board shelf + IOTA-Forte “Choosing a board” and NOTE-Board “Requesting a quote” photos; How It Works 3-card shelf + TI-AM3359 catalogue-board route photo and NOTE-Board example finished-board route photo). No factory/machine photos on either page. Every image inside `<main>` has non-empty alt text and product shelf links point to the three family pages. No horizontal overflow at 1440, 1280, 1100, 980, 900, 768, 760, 390, 360 or 320; H1 stays one line above 760; axe-core **0 violations** at 1440, 390 and 360 px default + all-open states; local links resolve; mobile menu opens and scrolls. The page hero uses H1 only once; FAQ content sections use `.faq-section`, process sections `.process-section`. Detailed guide copy is aligned to RIVET's actual contact-led flow rather than pretending this showcase has a checkout cart, account area or file-upload portal.
- Trade-page QA (v3.2): Shipping & Delivery = one-line H1 **Shipping & Delivery**, exactly four titled blocks (Packaging, Transit time, Freight & trade terms, How to track your shipment), one-line desktop H1 at 1440 (107px), 230 unique destination rows, filter counts All 230 / Asia 51 / Europe 47 / North America 36 / South America 14 / Africa 54 / Oceania 28, cross-region search (Germany, Japan, China regional overrides, empty state), rate grid max-height 440 with overflow. Get a Quote = H1 **Get a Quote**, one-line at 1440 (144px), fields Quantity, Layers, Dimensions, Board thickness, Surface finish, Target delivery date, Gerber status, Email + optional name/notes + consent + submit button **Get my quote**. Empty submit reports 9 required fields without network calls; mocked valid submit produces exactly two POSTs (FormSubmit + class endpoint) with every requested field in both messages, then success panel, focus, reset and failure-state retry all pass. Axe-core 0 violations at 1440 and 390 for both pages; html-validate all 13 HTML documents pass. Navigation fit checked at 1440/1280/1181/1180/1100/980/768/760/390/320. Product-image proof (v3.3): Shipping hero shelf has 3 cards (INTERRA Blue, NOTE-Board 8-Channel 24V, GSM-A6 + STM32) and Quote hero shelf has 4 (INTERRA Blue, IOTA-Forte Rev1.5, GSM-A6 + STM32, NOTE-Board as Example finished assembly); all seven photos are loaded 1000×700, captions do not clip, alt text is descriptive, links go to the correct family pages, mobile shelves stack (Shipping 1-column rows; Quote 2×2) and no overflow occurs from 1440 to 320.
- Industries final editorial QA (v3.7): hub unchanged (H1 115px one line/1440; four image cards; four loaded 1000×700 photos). Subpages **Factory Automation & Robotics** / **Building Systems & Remote Monitoring**: no card-grid classes; exactly 3 `.essay-section` chapters; `.board-ledger` 4 rows (radius 0, real photos, alt, family H3 links); `.field-checks` 4 rows; `.field-actions` **exactly 4 rows 01–04** — From the RIVET line-up to a custom build / One platform from PCB to box build / Quality you can trace / Production scale behind the boards — plus the platform-figures `.essay-note`; last child `.industry-closing` with one **Get a Quote** button → get-a-quote.html. Final +6% type verified at 1440: H1 82.08, H2 51.84, hero/essay lead 17.136, board title 29.088, check title 24.912, action title 26.64, action numeral 52.8, closing H2 51.2; at 390: H1 40.17, H2 33.15, hero lead 16, essay lead 16.32, board title 24.375, check title 21.255, action title 22.08, numeral 37.28, closing H2 34.4. Axe 0 violations on both subpages at 1440 and 390; html-validate all 16 docs pass; 14-width responsive sweep 1440/1281/1280/1100/1024/1020/980/820/768/760/560/390/360/320 passes (zero overflow, rail hidden ≤1020). All 15 primary pages share ten desktop nav links and 13 mobile entries.
- Learning-page QA (v3.8): Design Guides = one H1 **Design Guides** (86.4px one line at 1440, 45.24px at 390), one `.learn-guide`, article title H2 + exactly 5 `.essay-section` chapters with one paragraph each, 5-link sticky rail, bottom **Send inquiry**; `.stack-lab` defaults to four visible layers with 4-layer `aria-pressed=true`; clicking 2-layer flips both `aria-pressed` and hidden panels, shows top/bottom copper and dielectric core (2 layers vs 4). Blog = H1 **Blog** 144px one line, exactly 2 `.blog-row` anchors with date + title + one-sentence summary; clicking each opens its article. Both notes = one H1, date/category rail, exactly 4 body paragraphs, one bottom button (Get a Quote / Send inquiry). Axe-core 0 violations on all four pages at 1440 and 390; html-validate all 20 docs pass; 19 primary pages × 15 widths = 285 nav/responsive loads with zero page/header overflow, desktop nav visible at ≥1321 and hidden at ≤1320; mobile menu 15 entries numbered in order and scrollable on all four new pages; zero broken local hrefs. Final package = 130 files: 20 HTML (19 primary + legacy redirect), 69 preview PNGs (16 new learning proofs + refreshed desktop/menu proofs), plus the four new learning code files (4 HTML, learn.css, learn.js).
- Inquiry local mock suite: validation prevents network calls; valid submit produces both JSON POSTs with the expected FormSubmit URL and class payload (`source: '肖淇'`); exact success text/reset/success panel; server rejection keeps values and re-enables button; honeypot drops submission. Axe earlier reported 0 violations on contact initial/success/mobile states.
- Live 2026-12-23: after activation, the polished inquiry returned FormSubmit HTTP 200 `success:"true"` / “The form was submitted successfully.” The same page-captured payload returned HTTP 200 from the class endpoint (`success:true`). Authenticated sxd25 portal data shows a new record: `sid`/`studentName`/customer `name` all `肖淇`, email `891406263@qq.com`, company `Northbridge Control Works`, message length 1647, status `新`, grade **`5 · 优质`**.

---

© 2026 RIVET · Black Ember · Concept hardware showcase
