# RIVET — Control / Embedded

**Boards that click.** An original English hardware brand and a self-contained, multi-page product showcase. The current edition is **Black Ember**: charcoal black, signal orange, warm amber and toasted ivory, with product-led covers, a poster-style home composition and ten independent pages.

**Live site:** https://qiaocy706.github.io/rivet-boards-en/  
**Repository:** https://github.com/qiaocy706/rivet-boards-en

---

## What is new in v3

- **Black + orange identity:** replaced the green palette with ink black `#0B0807`, vivid signal orange `#FF6B1A`, warm amber `#FFB45C` and cream `#F8F1E8`. The custom RIVET mark, app icon and social share card were recoloured to match.
- **Ten independent HTML pages:** the four original grounds grew into dedicated family, quality and contact pages; this edition adds **FAQ** and **How It Works**. No hash router or hidden-view SPA.
- **Every cover highlights real products:** each inner-page hero contains a layered collage of real photographed boards (plus factory/people photos where relevant), with floating motion and a pointer-reactive parallax shift. About and Quality mix the original platform photos with actual RIVET product photos.
- **New home composition:** no left-copy/right-image split. A full-width poster headline is staggered across two lines, with an editorial serif italic accent, a rotating/bobbing stamp and a single wide orange runway beneath it holding the copy card, hero board and quick-spec stack.
- **More motion, still restrained:** page-specific cover effects, animated black-and-orange collage cards, rotating orbit rings, scanning factory photo, twinkling stars, signal ripple rings, scrolling marquee, scroll progress line, reveal-on-scroll, count-ups and pointer tilt. Reduced-motion is respected throughout.
- **Live two-destination inquiry:** the contact form sends each valid submission to RIVET’s QQ inbox through FormSubmit **and** to the sxd25 class inquiry system, keyed by `SOURCE = '肖淇'` per the updated guide. No site number or whitelist is required. The page stays put, shows “Thank you — your inquiry has been received.”, and clears the form. Only pressing “Send inquiry” makes the network requests.

## Pages

| # | File | Page | Cover imagery | Signature visual moment |
| --- | --- | --- | --- | --- |
| 01 | `index.html` | Home — brand poster and featured boards | TI-AM3359 + SIM900A hero board | Editorial staggered headline, orange runway, marquee, pointer-tilt board |
| 02 | `products.html` | All 15 boards | INTERRA Blue + GPS/SD + Robotican TCR2 | Sweeping beam, fan collage, filter/search + dialog |
| 03 | `control-boards.html` | Industrial Control family | RUDY + INTERRA Blue + ST Control Board | Animated circuit dot grid and glow sweep |
| 04 | `drivers-expansion.html` | Drivers & Expansion family | IOTA Extender + Robotican TCR2 + NOTE-Board | Diagonal speed streaks and hot red-orange accent |
| 05 | `embedded-connectivity.html` | Embedded & Connectivity family | GPS/SD + GSM-A6 + antenna array | Pulsing signal waves and amber accent |
| 06 | `about.html` | Brand story, timeline and point of view | Inspection photo + IOTA-Forte + ST Control Board | Twinkling stars, counting facts, cream statement panel |
| 07 | `quality.html` | Quality & Manufacturing | GKG/YS24 factory + NOTE-Board + INTERRA Blue | Scanning light over the factory collage, orbit ring, counters, process list |
| 08 | `contact.html` | Live inquiry form (email + class system) | TI-AM3359 + IOTA Extender + SIM900A SMC | Signal ripple rings, product query prefill, sending/success panel |
| 09 | `faq.html` | FAQ — help, ordering, quality & aftercare | Product shelf: TI-AM3359 + SIM900A, IoTA Extender, GSM-A6 + STM32, INTERRA Blue; IOTA-Forte for “choosing a board” and NOTE-Board for “requesting a quote” | Three numbered FAQ sections, six accordion Q&As each (18 total), orange Contact us CTA |
| 10 | `how-it-works.html` | How It Works — from inquiry to shipment | Product shelf: INTERRA Blue, IOTA-Forte, GSM-A6 + STM32; TI-AM3359 hero photo for the catalogue route and NOTE-Board as the example finished board for the custom route | Guide contents, typical-timing strip, image-led route cards, five-part PCB brief, tips, orange six-step timeline, Get a Quote CTA |

The desktop navigation exposes Home, Products, About, Quality, FAQ, How It Works and Contact. The mobile menu also includes the three family pages, for ten entries in total; it scrolls when needed. The three product-family pages are linked from the home family cards, the Products cover shortcut pills, every page footer, the mobile menu and one another. Products belong to one family (5 + 5 + 5 = 15).

## Folder map

```text
RIVET-BOARDS-EN/
├── index.html                  01 Home poster cover
├── products.html               02 Full catalogue
├── control-boards.html         03 Series 01
├── drivers-expansion.html      04 Series 02
├── embedded-connectivity.html  05 Series 03
├── about.html                  06 Brand story + beliefs
├── quality.html                07 Quality, factory & standards
├── contact.html                08 Live inquiry form
├── faq.html                    09 FAQ — 3 sections, 6 answers each (18)
├── how-it-works.html          10 How It Works — 3 sections, 6 steps with typical timings
├── order-process.html         Legacy URL redirect → how-it-works.html
├── assets/
│   ├── css/style.css           Black Ember theme + components + motion
│   ├── css/guides.css          FAQ accordion + order-process page styles
│   ├── js/app.js               15-board data, filters, series grids, dialog, dual inquiry delivery, effects
│   ├── fonts/                  Bricolage Grotesque + Plus Jakarta Sans + OFL licences
│   └── img/                    Original webp photos, RIVET mark, app icon, social card
├── design-system/MASTER.md     Tokens, brand, layout, motion and content rules
└── preview/                    Latest desktop/mobile proof screenshots
```

## Preview locally

No build step is required.

1. Open `index.html` directly in a browser, **or**
2. From this folder run `python -m http.server 8080`, then visit `http://localhost:8080/`.

All internal links are relative and include `.html`, so the package works from a local folder, `file://`, or the GitHub Pages project subpath. There are no third-party scripts, fonts or trackers loaded. The only network calls are contact-form submissions after the visitor presses Send; FAQ links go to internal RIVET pages.

## Brand quick sheet — Black Ember

| Element | Specification |
| --- | --- |
| Name | **RIVET** · Control / Embedded |
| Line | “Boards that click.” |
| Personality | Confident, clear and a little playful; bold on the surface, precise underneath |
| Display face | Bricolage Grotesque Variable, 700–800 |
| Editorial accent | Georgia italic (home “Made to”) + statement panel — one-off serif contrast |
| Body face | Plus Jakarta Sans Variable |
| Signature colours | Ink `#0B0807`, Signal Orange `#FF6B1A`, Amber `#FFB45C`, Cream `#F8F1E8`, White `#FFFAF4` |
| Family accents | Industrial `#FF6B1A`, Drivers `#FF5226`, Embedded `#FF9A2E` |
| Signature shapes | 26–46 px radii, pill buttons, black-outlined orange badges, layered card fans, dotted orbits |
| Logo | Original rounded ink R + extended leg + rivet dot inside an orange/amber tile |

Full tokens and rules live in [`design-system/MASTER.md`](design-system/MASTER.md).

## Motion map

- **Global:** staggered hero rise, sticky glass header, 3 px orange→amber scroll-progress line, reveal on scroll (individual `translate` so hover transforms remain free), card entrance stagger, arrow nudges, pulse/float/bob easing, logo/focus micro-feedback.
- **Home:** fluid poster title (up to 8.35 vw); full-width orange stage; pointer-reactive glow, subtle 3D tilt on the hero board and moving radial lens; cover beam sweep; 28 s marquee; count-up statistics; category cards lift; product cards stagger.
- **Products:** fan collage cards float on different phases; orbit ring turns; broad orange beam sweeps the dark field; filter chips animate to orange selected state; cards stagger on every filter/search; detail dialog zooms in over blurred scrim.
- **Industrial Control:** circuit-like dot-and-line background drifts diagonally and is crossed by a slow orange sweep. Its collage cards float; badge bobs; counts and sections reveal.
- **Drivers & Expansion:** four diagonal speed streaks fly across the hero while cards drift; red-orange accent on badges and guide highlight; hover arrows rotate.
- **Embedded & Connectivity:** three concentric signal waves pulse outward behind the hero collage; amber accents; guide cards reveal with 90 ms stagger; product cards animate in.
- **About:** four twinkling stars surround the portrait-and-board collage; pointer shifts the collage; counters count up once; timeline enters in sequence; hover slide/lift.
- **Quality:** a soft scan band sweeps down the factory photo; orbit ring adds depth; big quality counts remain readable with reduced motion; process rows and factory photos reveal on scroll.
- **Contact:** three ripple rings pulse behind the product collage; form focus rings and button hover; `Sending…` state while requests are in flight, then the success panel rises into place with the exact thank-you message; failed submissions keep the form populated and show a retryable error.
- **FAQ:** a single-line poster title sits over a slow orange orb and an outlined question-mark watermark. Beneath the jump pills, a **real-board shelf** shows four large product photos (TI-AM3359 + SIM900A, IoTA Extender 24DI-4DO, GSM-A6 + STM32, INTERRA Blue) in dark glass cards with code, family and image alt text; each card links to its family page. Product photos inside the sections match the section question: IOTA-Forte Rev1.5 (DX—01) in **How can we help?** is labelled “Choosing a board”, and NOTE-Board 8-Channel 24V (DX—04) in **What do people ask us?** is labelled “Requesting a quote” with copy about a real model a quotation can cover. The third section is **Quality & aftercare**: six answers grounded in the RIVET quality page cover IQC-to-OQC checks, AOI and X-ray inspection, electrical testing, cited standards, order documents and what to do if a board arrives with a problem. It links to `quality.html` and deliberately has no unrelated factory photo beside a buying/model question. Three focused FAQ groups cover board help, ordering and quality/aftercare with **six detailed Q&As each (18 total)** so the page stays useful without becoming overwhelming. Rows are native `<details>` accordions with a rotating plus/minus marker; each section uses its own name group so only one answer is open at a time. Answers include real next steps (contact-form flow, file sharing, quote and order hand-offs) and work without JavaScript.
- **How It Works:** the hero has the oversized one-line H1 **“How It Works”**, a six-step ribbon, an **In this guide** contents nav with the three main section links, and a compact **real-board shelf** of three product photos (INTERRA Blue, IOTA-Forte Rev1.5, GSM-A6 + STM32) linking to their family pages. Below it: two image-led route cards where the photos match the choice—TI-AM3359 + SIM900A hero photo for the catalogue-board route, and NOTE-Board 8-Channel 24V as the example finished board for the custom PCB + assembly route—followed by a “one form / either route” start note, a five-card PCB brief bento, a copy-ready example, practical file-sharing instructions, four order tips and a six-column orange journey timeline (3 columns, then vertical on phones). The timeline starts with a `.journey-timing` strip: typical first reply 1–2 business days, prototype 5–10 working days, production 2–4 weeks and dispatch 1–3 business days, with a plain-English “about three to seven weeks after approval” summary and a note that the quotation confirms actual dates. Each of the six step sentences includes its own typical timing. The closing Get a Quote panel anchors to the contact form. The old `order-process.html` URL now redirects to `how-it-works.html`.
- All pointer-dependent effects run only on fine pointers and switch off for `prefers-reduced-motion: reduce`; animations never block navigation or data entry.

## Content and disclosure

- RIVET is a **concept brand** for this showcase. It is not a claim that the original supplier changed its trading name. Photos, board details, manufacturing figures, quality process and standards come from the supplied reference materials.
- Manufacturing figures describe the production platform, not measured performance of any individual board. Confirm certification scope, validity, pricing, availability and official datasheets before commercial use.
- **FAQ Quality & aftercare answers are RIVET-specific.** They come from the site's own Quality & Manufacturing facts (IQC → SPI → AOI/X-ray → electrical test → FVI/OQC, cited standards, CoC/test report and issue support) and link to `quality.html`; do not reintroduce outside-company FAQ content.
- **Inquiry delivery is live in two places.** A valid contact submission sends: (1) a FormSubmit AJAX request to `891406263@qq.com` with `name`, `email`, `company`, the enriched `message`, `_subject` and `_honey`; and (2) a JSON POST to `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` with `source: '肖淇'`, `name`, `email`, `company`, `message`, `site_url`, `page` and `_honey`. Nothing is sent until the visitor presses **Send inquiry**.
- The updated sxd25 guide says `SOURCE` is the student’s name (any name is accepted; no site number is needed). It is the only identity value for the class system: `SOURCE = '肖淇'` in `initInquiryForm()` in `assets/js/app.js`. Do not add a dot, slash, @ or : to it. `MY_EMAIL = '891406263@qq.com'`.
- FormSubmit requires a one-time activation: the first real submission sends a confirmation email to the QQ inbox; the owner must click **Confirm / Activate** before visitor inquiries are delivered to the inbox. This activation was completed during the 2026-12-23 live test.
- Some values and limitations are explicitly marked as not stated in the supplied materials. Do not invent unsupported processor/electrical/performance claims.
- Fonts are self-hosted under the SIL Open Font License; licence texts are in `assets/fonts/`.

## Verification summary

- `html-validate`: all ten HTML documents pass after the FAQ and order-process additions.
- New-page QA: FAQ has 3 titled content sections with **6 / 6 / 6 Q&As (18 total)**, all-English copy, one open answer per group, working click + keyboard toggles, section jumps and a Contact us button to `contact.html#inquiry-form`. How It Works has the one-line H1 **How It Works**, 3 titled content sections: **How to place an order?**, **How to order PCB.** and **Six steps from inquiry to shipment.**; a 3-link In this guide nav, a typical-timing strip, 4 practical order tips, an accurate explanation of how files are shared after the inquiry, six step titles (Inquiry / Quote / Prototype / Confirmation / Production / Shipment) with one sentence each that includes typical timing, and a Get a Quote button. Product imagery QA: FAQ = 4-card hero board shelf + IOTA-Forte (“Choosing a board”) and NOTE-Board (“Requesting a quote”) section photos; How It Works = 3-card hero shelf + TI-AM3359 catalogue-board route photo and NOTE-Board example finished-board route photo. No factory/machine photos are used on either guide page. All `main` images have non-empty alt text and load successfully; product cards link to the three family pages. Both keep the desktop H1 on one line above 760 px, have no horizontal overflow at 320–1440 px (tested 1440, 1280, 1100, 980, 900, 768, 760, 390, 360, 320), and axe-core reports **0 violations** at 1440, 390 and 360 px in both default and all-open accordion states. Local links resolve; the 10-item mobile menu opens, scrolls and closes as expected.
- Local mocked Playwright tests cover validation blocking network, both JSON POSTs with expected payloads/URLs, exact thank-you + reset + success panel, rejection retaining values and re-enabling the button, and honeypot dropping submission. Axe-core earlier audits of the contact form states reported 0 violations; the original v3 regression suite covered 25 viewports × 8 pages with no overflow.
- Live endpoint test: after the one-time activation, the final high-quality submission returned FormSubmit HTTP 200 `{"success":"true","message":"The form was submitted successfully."}` — the email was accepted for delivery to `891406263@qq.com`. The exact captured page payload was posted to the class endpoint, which returned HTTP 200 `success:true`; the authenticated sxd25 portal data (read via `/api/student` after Basic login with account `sxd25`) shows the record with `sid/studentName: 肖淇`, customer name `肖淇`, email `891406263@qq.com`, company `Northbridge Control Works`, message length 1647 and grade **`5 · 优质`**, status `新`.

## GitHub Pages

Public repo: https://github.com/qiaocy706/rivet-boards-en. GitHub Pages deploys `main` / root with HTTPS. If moving domains or repositories, update canonical and Open Graph URLs in the ten HTML files plus the live links in this README.

---

© 2026 RIVET · Control / Embedded · Concept hardware showcase
