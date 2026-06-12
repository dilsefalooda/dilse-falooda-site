# CLAUDE.md — Dil Se Falooda Website

## Project Overview

A fully running, premium-aesthetic marketing website for **Dil Se Falooda**, a falooda cart and dessert catering business (Instagram: [@dilsefalooda](https://instagram.com/dilsefalooda)). The site's job is to make people crave falooda and book the cart for their event.

**Primary CTA:** "Book the Cart" — this action should be reachable from every section of the page (sticky/header CTA + repeated inline CTAs), all funneling to the booking form.

## Brand & Voice

- "Dil Se" means "from the heart" — the brand is warm, generous, celebratory, and rooted in South Asian dessert tradition.
- Copy must be specific to falooda and desi dessert catering: rose syrup, vermicelli, basil seeds, kulfi, ice cream, mehndi nights, weddings, Eid parties, corporate events.
- **No placeholder startup copy.** Never write "Lorem ipsum," "We deliver innovative solutions," or generic filler. Every sentence should sound like a real, loved local dessert business wrote it.
- Tone: inviting and heartfelt, with a touch of indulgence. Think "treat your guests," not "optimize your event."

## Design Direction

- **Theme reference:** the @dilsefalooda Instagram aesthetic — rich falooda colors and a premium, handcrafted feel.
- **Palette:** warm and colorful — rose/falooda pink, deep raspberry/magenta, pistachio green accents, cream/ivory backgrounds, warm gold for premium touches. Dark, rich tones welcome for contrast sections.
- **Typography:** elegant and editorial. Pair a high-contrast display serif (e.g. Playfair Display, Fraunces, or Cormorant) for headings with a clean humanist sans (e.g. Jost, Outfit, or Inter) for body. Generous sizing on headlines.
- **Texture & detail:** soft gradients, subtle grain/organic shapes, rounded cards, delicate ornamental dividers — handcrafted, not corporate.
- **Mobile-first.** Design and build for small screens first; enhance upward. Touch-friendly tap targets, comfortable thumb-reach CTA placement.
- **No generic SaaS styling:** no blue/purple gradient hero on white, no floating dashboard screenshots, no feature-grid-with-outline-icons look, no "Trusted by 500+ companies" badge strips.
- Tasteful motion only: gentle scroll reveals, hover lift on cards. Nothing flashy or distracting.

## Required Page Sections (in order)

1. **Hero** — full-impact intro with brand name, evocative tagline, falooda imagery/visual, and the "Book the Cart" CTA front and center.
2. **About / Story** — the "dil se" story: who we are, why we make falooda, the heart behind the cart.
3. **Featured Menu / Falooda Offerings** — signature faloodas and dessert offerings as rich, appetizing cards (e.g. Classic Rose Falooda, Kulfi Falooda, Mango Falooda, seasonal specials).
4. **Catering / Events** — the live cart experience for weddings, mehndi/dholki nights, Eid gatherings, birthdays, corporate events; what a booking includes.
5. **Why Choose Us** — handcrafted differentiators (fresh ingredients, live cart experience, customization, presentation) — not a generic icon feature grid.
6. **Gallery / Instagram-Inspired Section** — visual grid evoking the Instagram feed, linking to @dilsefalooda.
7. **Testimonials** — believable quotes from event hosts (names + event type), styled elegantly.
8. **FAQ** — practical booking questions: service area, pricing approach, guest minimums, booking lead time, dietary options, indoor/outdoor setup.
9. **Booking Form** — see fields below. This is the conversion point; make it beautiful and frictionless.
10. **Contact / Footer** — contact details, Instagram link, service area, hours/availability note, and a final CTA echo.

## Booking Form Fields

| Field | Type | Required |
|---|---|---|
| Name | text | yes |
| Phone | tel | yes |
| Email | email | yes |
| Event Date | date | yes |
| Event Type | select (Wedding, Mehndi/Dholki, Eid, Birthday, Corporate, Other) | yes |
| Guest Count | number | yes |
| Location | text | yes |
| Message | textarea | no |

- Client-side validation with friendly, on-brand error messages.
- On submit, show a warm confirmation state (e.g. "Thank you — we'll be in touch from the heart, soon!"). No backend required; form should be wired so a service (Formspree/email endpoint) can be dropped in later.

## Tech Stack & Conventions

- **Static site: single `index.html` + `styles.css` + `script.js`.** No frameworks, no build step, no npm — it must run by opening `index.html` or via any static server.
- Semantic HTML5 (`header`, `section`, `nav`, `footer`), accessible: alt text, labeled form fields, sufficient color contrast, visible focus states.
- Google Fonts for typography; CSS custom properties for the brand palette.
- Imagery: since no brand photos are provided, use tasteful CSS/SVG illustration and gradient/texture compositions that evoke falooda — do not hotlink random stock photos.
- Vanilla JS only: smooth scrolling nav, scroll-reveal animations, mobile menu, FAQ accordion, form validation/confirmation.
- Mobile-first CSS (min-width media queries), fluid type with `clamp()`.

## Definition of Done

- All 10 sections present, in order, fully styled and responsive from 360px up.
- "Book the Cart" CTAs all scroll to the booking form.
- Form validates and shows a confirmation state.
- No placeholder text anywhere; all copy is real, on-brand, falooda-specific.
- Page loads and works by simply opening `index.html` in a browser.
