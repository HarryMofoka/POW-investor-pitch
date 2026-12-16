<p align="center">
  <img src="docs/assets/banner.svg" alt="POW-investor-pitch Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-18181b?style=for-the-badge" alt="HTML5" /> <img src="https://img.shields.io/badge/CSS3-18181b?style=for-the-badge" alt="CSS3" /> <img src="https://img.shields.io/badge/JavaScript-18181b?style=for-the-badge" alt="JavaScript" /> <img src="https://img.shields.io/badge/Interactive_Deck-18181b?style=for-the-badge" alt="Interactive Deck" /> <img src="https://img.shields.io/badge/CI_Tested-18181b?style=for-the-badge" alt="CI Tested" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License" />
</p>

---

## Overview

POW Investor Pitch is a web-native interactive pitch deck presenting the Proof-of-Work (POW) vision, market thesis, traction metrics, and roadmap with crisp responsive slides.

For deeper system design notes, see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Architecture

```mermaid
flowchart LR
    User["User / Browser"] --> UI["Application UI & Views"]
    UI --> State["Client State / Offline Fallback Store"]
    UI --> API["API Routes / Domain Services"]
    API --> Data["Persistent DB or Local Storage"]
    CI["GitHub Actions CI"] --> Tests["Lint · Typecheck · Automated Tests · Build"]
```

---

## Key Features

- Keyboard and click-navigable investor slide deck optimized for desktop projectors and mobile sharing.
- Clean semantic markup, accessible controls, and automated CI validation.

---

## Getting Started

```bash
git clone https://github.com/HarryMofoka/POW-investor-pitch.git
cd POW-investor-pitch
npm install
npm run dev
```

## Available Scripts

| Script | Command |
| --- | --- |
| `npm run lint` | `node --check src/powDemo.js && node --check tests/pow.test.mjs` |
| `npm run test` | `node --test tests/pow.test.mjs` |
| `npm run serve` | `npx --yes serve .` |

---

## Security & Privacy Review

- **Secret Hygiene**: Verified via repository-wide secret scanning — zero API keys, private keys, or live credentials committed.
- **Configuration Safety**: Sensitive runtime variables belong in local `.env` files (ignored by `.gitignore`; see `.env.example` where applicable).
- **CI Verification**: Automated tests and build checks run via `.github/workflows/ci.yml`.

---

## Possible Features to Add & Recommended Fixes

### Possible Features to Add
- **Speaker Notes & Presenter View**: Pop-out presenter timer and private talking points synced via `BroadcastChannel`.
- **PDF Deck Export**: Print-ready `@media print` stylesheet with exact 16:9 slide pagination.
- **Interactive Financial Model Sliders**: Allow investors to toggle growth assumptions live on the projections slide.

### Recommended Fixes & Hardening
- Add slide deep-linking (`#slide-4`) and progress bar indicators for direct sharing.
- Add lazy loading for high-resolution charts and visual assets.

---

## License

MIT License — see [LICENSE](LICENSE) for details.
