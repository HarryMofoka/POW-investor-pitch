# Architecture Overview — POW Investor Pitch Deck

- `index.html` — Single-page technical investor presentation with semantic `<h1>`, SEO/Open Graph metadata, `preconnect` font hints, `<noscript>` fallback, and valid PostgreSQL/TypeScript code samples.
- `css/enhancements.css` — Mobile schema preservation, WCAG contrast/size floor, `prefers-reduced-motion`, simulator styling, and `@media print` PDF export layout.
- `src/powDemo.js` — Accessible drawer ARIA sync, center-viewport `IntersectionObserver` for tall sections, and `computeExecutionScore()` interactive simulator.
- `.github/workflows/static.yml` — Runs `npm run lint` and `npm test` before deploying `_site/` to GitHub Pages.
