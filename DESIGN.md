# Design brief

Read this before changing how the site looks. It follows the four-part brief from the
"Turn Claude Into A Design GENIUS" workflow: aesthetic, reference, intent, guardrails.

## Aesthetic

Black and white, editorial and plain. Heavy display type (Archivo Black) over a calm
body face (IBM Plex Sans). Ruled lines instead of boxes. One hue, ochre, in flat tints
and shades, and only where it carries meaning: measured results, status and focus.

## Reference

Habib's own black and white style from his Upwork portfolio projects and videos, and his
earlier site at habib-portfolio-b2c.pages.dev (look and feel only, never copied, never edited).

## Intent

The site is for people deciding whether to hire Habib for network, VPN, server and cloud
security work. They arrive with something broken, so pages open with
their problem in their words, then the price, then proof from a client or a project. Every page
ends at the contact page or Upwork. Copy is plain and first person.

## Guardrails

Keep:
- White or near-black paper, neutral greys, one ochre accent in flat tints and shades.
- Ruled rows and plain sections. Results in tables with the number and what it measured.
- Mono only for code, figures and measurements.
- Content visible at rest. Motion is limited to Lenis scrolling, the Vanta NET lines in the
  home hero (desktop only, off under reduced motion) and a short fade when leaving a page.
- Every number on the site comes from a test run, CI, a public README or a client fact.
- Client quotes are copied word for word from the review or message, with the source beside them.

Never add:
- Gradients, shadows, blur, glows, transparency effects, dithering or rounded cards.
- Per-project colours, or a second hue.
- Labels or "eyebrows" above headings, pills above the headline, numbered sections.
- Arrows on every button, sparkle icons, pulsing dots, coloured left borders.
- Three icon cards in a row, or everything wrapped in cards.
- Sections that fade or slide in on scroll.
- Instrument Serif, or one italic word in a headline.
- Dot separators between words. Use commas.
- The words "real", "quiet", "seamless", "leverage", "passionate", "cutting-edge",
  em dashes and en dashes (`npm run check` fails on these).
- Two-word sentences, made-up stats, or a big-number hero metric strip.

## How to check

1. `npm run check` for the copy rules.
2. `npm run build`, then `npx impeccable detect dist` (free, Apache-2.0). It should report 0.
