# RIVET — Control / Embedded

**Boards that click.** An original English hardware brand and a self-contained, multi-page product showcase. The current edition is **Black Ember**: charcoal black, signal orange, warm amber and toasted ivory, with product-led covers, a poster-style home composition and eight independent pages.

**Live site:** https://qiaocy706.github.io/rivet-boards-en/  
**Repository:** https://github.com/qiaocy706/rivet-boards-en

---

## What is new in v3

- **Black + orange identity:** replaced the green palette with ink black `#0B0807`, vivid signal orange `#FF6B1A`, warm amber `#FFB45C` and cream `#F8F1E8`. The custom RIVET mark, app icon and social share card were recoloured to match.
- **Eight independent HTML pages instead of four:** the product families now each have their own landing page, and quality/manufacturing moved into its own page. No hash router or hidden-view SPA.
- **Every cover highlights real products:** each inner-page hero contains a layered collage of real photographed boards (plus factory/people photos where relevant), with floating motion and a pointer-reactive parallax shift. About and Quality mix the original platform photos with actual RIVET product photos.
- **New home composition:** no left-copy/right-image split. A full-width poster headline is staggered across two lines, with an editorial serif italic accent, a rotating/bobbing stamp and a single wide orange runway beneath it holding the copy card, hero board and quick-spec stack.
- **More motion, still restrained:** page-specific cover effects, animated black-and-orange collage cards, rotating orbit rings, scanning factory photo, twinkling stars, signal ripple rings, scrolling marquee, scroll progress line, reveal-on-scroll, count-ups and pointer tilt. Reduced-motion is respected throughout.
- **Live inquiry pipeline:** the contact form now sends each valid submission to RIVET’s QQ inbox through FormSubmit **and** submits it to the sxd25 class inquiry system in parallel. The page stays put, shows “Thank you — your inquiry has been received.”, and clears the form. Browsing the site is still static and offline-capable; only pressing “Send inquiry” makes the two network requests.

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

The main navigation exposes Home, Products, About, Quality and Contact. The three product-family pages are linked from the home family cards, the Products cover shortcut pills, every page footer, the mobile menu and one another. Products belong to one family (5 + 5 + 5 = 15).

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
├── assets/
│   ├── css/style.css           Black Ember theme + components + motion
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

All internal links are relative and include `.html`, so the package works from a local folder, `file://`, or the GitHub Pages project subpath. There are no external scripts, fonts, trackers or API calls.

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
- All pointer-dependent effects run only on fine pointers and switch off for `prefers-reduced-motion: reduce`; animations never block navigation or data entry.

## Content and disclosure

- RIVET is a **concept brand** for this showcase. It is not a claim that the original supplier changed its trading name. Photos, board details, manufacturing figures, quality process and standards come from the supplied reference materials.
- Manufacturing figures describe the production platform, not measured performance of any individual board. Confirm certification scope, validity, pricing, availability and official datasheets before commercial use.
- **Inquiry delivery is live.** A valid contact submission sends two requests in parallel: (1) FormSubmit AJAX to `891406263@qq.com`; (2) the unified class endpoint `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` with `source`, `name`, `email`, `company`, the enriched `message`, `site_url`, `page` and `_honey`. Nothing is sent until the visitor presses **Send inquiry**.
- The sxd25 document calls for the teacher-assigned `sxd25-XX` code. The student supplied student number `2506010521` instead of a two-digit code, so the implementation currently uses `SITE_ID = 'sxd25-2506010521'` (same `sxd25-` prefix) until the teacher’s two-digit code is confirmed. Change the constant at the top of `initInquiryForm()` in `assets/js/app.js` when confirmed.
- FormSubmit requires a one-time activation: the first real submission sends a confirmation email to the QQ inbox; the owner must click **Confirm / Activate** before subsequent visitor inquiries are delivered to the inbox. The class system is not affected by that activation.
- Some values and limitations are explicitly marked as not stated in the supplied materials. Do not invent unsupported processor/electrical/performance claims.
- Fonts are self-hosted under the SIL Open Font License; licence texts are in `assets/fonts/`.

## Verification summary

- `html-validate`: all eight HTML documents pass after the inquiry form update.
- Local mocked Playwright tests: empty-submit validation blocks network calls; a valid submission fires both JSON POSTs; the FormSubmit URL is `/ajax/891406263@qq.com`; the class payload has `source=sxd25-2506010521`, `name`, `email`, `company`, enriched `message`, `site_url`, `page`, `_honey`; successful class response shows the exact thank-you, resets the form and reveals the success panel; a rejected class response keeps values and re-enables the button; the honeypot drops submissions. The earlier v3 regression suite passed 25 viewports × 8 pages with no overflow and axe-core **0 violations** on all eight pages and overlays.
- Live endpoint test on 2026-12-23: FormSubmit AJAX returned HTTP 200 `{"success":"false","message":"This form needs Activation. We've sent you an email containing an 'Activate Form' link..."}` — the activation email was triggered to `891406263@qq.com`; the owner must click its confirmation link before email delivery is active. The class endpoint timed out from this local network because `workers.dev` is blocked here; the same payload sent from a GitHub Actions runner received HTTP 200 `{"success":true,"message":"询盘已收到，我们会尽快回复！","debug":{"google_sheets":true,"email_sent":false,"wechat_pushed":true,...}}`. Its CORS headers allow `POST` and `Content-Type`. From a network that can reach `workers.dev` (VPN or another connection), the live page will complete both requests; the local browser test could not reach the class endpoint because of that network block, not because of a client error.

## GitHub Pages

Public repo: https://github.com/qiaocy706/rivet-boards-en. GitHub Pages deploys `main` / root with HTTPS. If moving domains or repositories, update canonical and Open Graph URLs in the eight HTML files plus the live links in this README.

---

© 2026 RIVET · Control / Embedded · Concept hardware showcase
