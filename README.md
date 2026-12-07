# Ruby G Tattooer — website concept

Static, responsive English-language demo for Ruby Ward. Repository supplied by Tim: https://github.com/TimOk05/-s.

## Local use

Node.js 22+, npm. Install with `npm ci`, then run:

```text
npm run check
npm run build
npm run dev
```

Open http://127.0.0.1:4187/-s/. The server serves only `dist/` at the same `/-s/` base path used by GitHub Pages. Change `PORT` if needed; update the Playwright configuration to match before testing. No server from a neighbouring project is reused.

## Verification

```text
npx playwright install chromium
npm test
```

Six Chromium tests cover 390 / 768 / 1440px layouts, images, fonts, overflow, navigation, mobile menu, gallery filters, modal keyboard handling, form validation, safe text preview, copy, clipboard fallback, editing, no outgoing submissions, FAQ and reduced motion (including a 320px layout). Screenshots and traces are written to the system temporary directory `ruby-g-tattooer-review`, outside the source and build.

## Publishing

The GitHub Actions workflow verifies and builds the site, then publishes only `dist/` to GitHub Pages. Enable Pages with source **GitHub Actions**. The intended URL is https://timok05.github.io/-s/; see DEMO-HANDOFF.md for verified publication status.

Runtime: plain HTML, CSS and JavaScript; no framework or client dependencies. Only development dependency: `@playwright/test`. All photographs and fonts are local. Forms do not submit data or store it, and real booking remains on Ruby's existing Get Ink page.

The visible concept label and `noindex, nofollow` are intentional. Do not remove them or turn this into an official website without reviewing artist approval, image rights, original image quality, current studio locations, booking details and production search metadata.

See DESIGN.md for the visual direction and ASSETS.md for provenance and licences.
