# Proof of Work (`pow.dev`) — Investor Pitch Deck

Interactive technical investor pitch deck for **Proof of Work (POW)** — verifiable developer execution intelligence. Deployed via GitHub Pages with automated CI validation.

---

## Key Improvements

- **Single Canonical Source:** Removed duplicate `.github/workflows/index.html` and scoped `.github/workflows/static.yml` to assemble only publishable files into `_site/` after running `npm run lint && npm test`.
- **Technical Accuracy:** Fixed PostgreSQL ranking snippet to use a valid CTE (`WITH ranked AS ... UPDATE developers ... SET global_rank = ..., last_synced_at = NOW()`) aligned with the documented schema.
- **Interactive Execution Score Simulator:** Adjust Velocity, Complexity, Consistency, Reliability, and Breadth weights live, plus one-click **Export PDF / Print Deck**.
- **Accessibility & Print:** Semantic `<h1>`, `aria-expanded` / `role="dialog"` drawer, mobile schema columns preserved inside `.ts-scroll`, fixed tall-section `IntersectionObserver`, `prefers-reduced-motion`, `<noscript>` fallback, and `@media print` rules.

---

## Local Preview & Testing

```bash
npm run serve
npm run lint
npm test
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## License

Licensed under the [MIT License](LICENSE).
