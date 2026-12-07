# Ruby Ward Tattoo — design direction

## Sources and observations · 8 December 2026

- Tim's three supplied Instagram screenshots show Ruby's black-and-grey work, elaborate custom script, Chicano portraits, Japanese influences, a blackletter profile name and a red ornamental mask. The feed is intimate, photographic and largely monochrome. No separate official logo was supplied.
- https://www.instagram.com/ruby.g.tattooer/ — direct automated access failed; the supplied screenshots are the visual source. Bio lists Sheffield, Leicester and Brighton. These are presented as places listed in the profile, not a confirmed current touring schedule.
- https://www.getink.app/artists/ruby.g.tattooer — checked on 8 December. Lists Ruby Ward, fine-line / black-and-grey, Chicano and Japanese influences, Leicester Sacred Corium and guest locations. The public listing currently says enquiries are closed. Do not promise availability or copy historical prices. Instagram and Get Ink location lists differ; the demo avoids a fixed studio/address and directs visitors to Ruby's current booking page to confirm location and dates.
- Existing brief: operations/batches/008/briefs/EN-008-36.json. No current conversation or launch packet found for this artist. Scope: gallery, custom project guide and existing booking link; local project planner with validation, preview and copy.

## Two directions

1. **Printed tattoo journal.** Light neutral paper, ink-black headings, restrained oxblood details, blackletter name and expressive italic serif. Real photographs arranged as a compact editorial spread, followed by a quiet gallery. Reflects the calligraphy, Chicano imagery and handcrafted flash sheets.
2. **Dark photographic gallery.** Charcoal background, condensed type and edge-to-edge monochrome imagery. Strong for photographs but less distinctive alongside other tattoo portfolios and less connected to the artist's script sheets.

Choose the printed tattoo journal. Keep the hero substantial: clear tattoo offer, original photographs, artist identity and one main action visible together. The work provides the visual drama; no generated tattoos, fake reviews or decorative stock imagery.

## System

- Background: #f4f3ef (neutral paper); surface: #ffffff; ink: #20201e; secondary text: #62625c; accent: #8d292e; border: #cccac2. Dark section: #20201e with #f4f3ef text. Validate all actual combinations in browser.
- Blackletter wordmark: UnifrakturMaguntia. Editorial headings: Cormorant Garamond, regular and italic. Navigation, body and inputs: DM Sans. Self-host fonts and include OFL licences.
- Content width: 1280px; spacing: 8/12/16/24/32/48/64/96px. Body 16–18px; UI 14–16px. Square edges and fine rules, not repeated rounded cards.
- Hero: two-column editorial arrangement with framed Medusa work and smaller script photo; large serif headline and small blackletter brand. On mobile: copy and CTA first, then an intentional paired photograph layout.
- Gallery: six actual works extracted from supplied screenshots, with lettering / black-and-grey filters and accessible modal enlargement. Keep source resolution honest. About section: supplied portrait with script sheet. Planner: distinct dark section, clearly local-only, preview/copy with no external submission.
- Movement: short image hover scale and colour transitions; static star marks reference the profile. No continuous animation. Reduced motion disables transitions and smooth scrolling.

## Honesty and search

Visible concept label, noindex metadata, semantic sections and descriptive alt text. No invented prices, booking dates, testimonials or studio addresses. Source images are supplied for this requested demo; wider commercial reuse is not established. See ASSETS.md. No official-looking booking confirmation.

## Visual acceptance

Completed on 8 December 2026. Opened and visually inspected full-page and hero screenshots at 390 / 768 / 1440px, plus mobile menu, artwork dialog and populated project preview. Files: `%TEMP%/ruby-g-tattooer-review/`.

Found and corrected: Google Fonts returned static font faces for the range request, making all body text appear bold; now downloaded explicit regular, medium and semibold faces. Reduced the hero ornament to stop its text crossing the photograph caption. Kept the mobile footer wordmark on one line. Increased gallery caption sizes and main paragraph text, retained the full artist portrait on tablet, and added real spaces where mobile line breaks are hidden. Added consistent keyboard focus cycling in the artwork dialog. Final screens show intact images, distinct heading/body rhythm, an accessible one-column mobile form and no horizontal overflow. All six final Playwright tests passed.

Contrast checks on implemented foreground/background pairs: main text 14.70:1, secondary text 5.53:1, red accent/focus and dark button hover 7.60:1, dark-section body 9.25:1, input placeholders 6.45:1, error text 8.55:1, light button hover 10.56:1.
