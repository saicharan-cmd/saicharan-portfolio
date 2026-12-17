# Saicharan Peddapelli — Portfolio

<p align="center">
  <strong>Personal portfolio website</strong><br>
  A single-page React + Vite site presenting three deployed systems as engineering case studies, with a dark-by-default theme (light mode toggle included) and a hand-written CSS Modules design system.
</p>

<p align="center">
  <a href="https://www.saicharanpeddapelli.in"><img src="https://img.shields.io/badge/live-saicharanpeddapelli.in-6a58c4?style=flat-square" alt="Live site"></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 6">
  <img src="https://img.shields.io/badge/styling-CSS%20Modules-8B95A7?style=flat-square" alt="CSS Modules">
  <img src="https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&amp;logo=vercel&amp;logoColor=white" alt="Deployed on Vercel">
</p>

**Live:** [www.saicharanpeddapelli.in](https://www.saicharanpeddapelli.in)

---

## About

This repository contains my personal portfolio website — a single-page application presenting **three live systems as engineering case studies** — Evento, TrafficLens AI, and CareBridge — plus skills, education, certification, résumé, and contact details, as a Python backend engineer working with FastAPI, Django/DRF, PostgreSQL, Kafka, and Redis.

The design is dark by default with a designed light theme (visitor choice persisted in `localStorage`, applied before first paint to avoid a flash): Space Grotesk for headings, Inter for body copy, and IBM Plex Mono for micro-labels, over a deep ink surface (`#05070d`) with violet, cyan, and mint accents, aurora lighting, a live-systems console in the hero, CSS architecture diagrams per case study, a skills ticker, and cursor spotlight on cards (disabled for reduced-motion). Colour, spacing, typography, and layout are driven by CSS custom properties in `src/App.module.css`, so the whole site can be re-tuned from one place.

Everything is static — no backend, no router, no state manager, no component library. Just React, CSS Modules, and Vite, with Vercel Analytics and Speed Insights for production metrics.

## Featured Projects

| Project | What it is | Links |
| --- | --- | --- |
| **Evento** | Idempotent event processing engine — duplicate submissions return the stored result instead of reprocessing. FastAPI, React, TypeScript, Kafka, PostgreSQL, Redis, Docker. | [Live](https://evento-kiw2.onrender.com) · [GitHub](https://github.com/saicharan-cmd/evento) |
| **TrafficLens AI** | Traffic-intelligence platform with an ANPR detection pipeline, camera monitoring, analytics, vehicle search, and alerts. FastAPI, PostgreSQL, YOLOv8, EasyOCR, OpenCV. | [Live](https://buildathon-dashboard.onrender.com/) · [GitHub](https://github.com/saicharan-cmd/buildathon) |
| **CareBridge — Healthcare Backend** | Healthcare app with JWT authentication, patient/doctor management, and patient–doctor assignments, plus a dashboard frontend served by Django. Django, DRF, PostgreSQL, JWT, JavaScript. | [Live](https://healthcare-backend-3r6q.onrender.com) · [GitHub](https://github.com/saicharan-cmd/healthcare-django-backend) |

Smaller builds — [BudgetApp](https://github.com/saicharan-cmd/BudgetApp) and [NoteAPI](https://github.com/saicharan-cmd/Noteapp) — are linked from the site footer of the work section and live on GitHub.

## Built With

| Layer | Choice |
| --- | --- |
| UI library | **React 19** (`react`, `react-dom`) with `StrictMode` |
| Build tool | **Vite 6** (`@vitejs/plugin-react`) — dev server and production bundler |
| Styling | **CSS Modules** (`src/App.module.css`) plus global resets and tokens (`src/index.css`) |
| Language | JavaScript (JSX) |
| Typography | Google Fonts — Space Grotesk, Inter, IBM Plex Mono, loaded with `preconnect` and `display=swap` |
| Analytics | `@vercel/analytics` and `@vercel/speed-insights` |
| Hosting | **Vercel**, served over HTTPS on the custom domain |

Icons are inline SVG components inside `src/App.jsx` (an `Icon` helper with a name → path map), so no icon font or icon package is shipped in the bundle. The page itself uses no raster images — the only binary assets are the résumé PDF, the certificate PDF, and the SVG favicon in `public/`.

## Getting Started

### Prerequisites

- **Node.js** `^18.0.0 || ^20.0.0 || >=22.0.0` — the range Vite 6 supports — and npm.
- No global tooling, database, or API keys are required.

### Installation

```bash
git clone https://github.com/saicharan-cmd/saicharan-portfolio.git
cd saicharan-portfolio
npm install
```

### Run Locally

```bash
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module reloading |
| `npm run build` | Create the production bundle in `dist/` (minified JS + CSS) |
| `npm run preview` | Serve the built `dist/` locally to check the production output |

## Production Build & Deployment

```bash
npm run build
```

The generated files are written to `dist/`, ready for any static host:

```text
dist/
├── assets/
│   ├── index-*.js
│   └── index-*.css
├── favicon.svg
├── Saicharan_Resume.pdf
├── machine-learning-foundation-certificate.pdf
└── index.html
```

The production site is deployed on **Vercel** at [www.saicharanpeddapelli.in](https://www.saicharanpeddapelli.in) and rebuilds automatically on every push to `master`, with a free GitHub Pages backup at [saicharan-cmd.github.io/saicharan-portfolio](https://saicharan-cmd.github.io/saicharan-portfolio/) built from the same repo (asset links use `import.meta.env.BASE_URL` so the résumé/certificate resolve on both). Because there is no client-side router — all navigation is in-page anchors — no rewrite or redirect rules are needed. The `dist/` folder is gitignored, so it is always generated by the build step rather than committed.

## Project Structure

```text
.
├── public/                                 # Copied to the site root as-is
│   ├── favicon.svg
│   ├── Saicharan_Resume.pdf
│   └── machine-learning-foundation-certificate.pdf
├── src/
│   ├── App.jsx                             # Content object, helpers and page structure
│   ├── App.module.css                      # Design tokens and every component style
│   ├── index.css                           # Reset, font families, global a11y rules
│   └── main.jsx                            # React root
├── index.html                              # Page shell: meta tags, preconnects, favicon
├── package.json
└── README.md
```

## Site Sections

| Section | Anchor |
| --- | --- |
| Hero — live-systems console | `#top` |
| Selected work — Evento, TrafficLens AI, CareBridge case studies | `#work` |
| Technical toolkit | `#skills` |
| About — education, certification, résumé | `#about` |
| Contact | `#contact` |

The header navigation links to Work, Skills, About, and Contact, with a dark/light theme toggle (dark by default, choice persisted) and a **View Resume** button that opens the résumé PDF in a new tab. A "Skip to content" link is the first focusable element on the page and jumps straight to `#work`.

## Updating Content

Content lives in data structures at the top of `src/App.jsx`, so most edits never touch JSX:

| Structure | Drives |
| --- | --- |
| `profile` | Name, role, email, phone, GitHub/LinkedIn |
| `systems` | The three case studies — problem, architecture, hard parts, flow diagram, stack, links |
| `skillGroups`, `tickerItems` | Technical toolkit cards and the skills ticker |

Notes:

- Header links come from the `navItems` array in `App.jsx` — extend it with a `[label, sectionId]` pair to add another destination.
- To swap the résumé or the certificate, replace the PDF in `public/`. If you rename a file, update the `resumeUrl`/`certificateUrl` constants in `App.jsx` to match.
- To re-theme the site, edit the token block at the top of `src/App.module.css` (dark) and the `html[data-theme='light']` block at the bottom (light).

## Accessibility & Performance

- **Semantic landmarks** — `<main>`, `<header>`, `<nav aria-label="Primary navigation">`, and `<footer>`, with every `<section>` labelled through `aria-labelledby`.
- **Mobile menu** — exposes `aria-expanded` and `aria-controls`, closes on `Escape`, on an outside pointer-down, and on link activation.
- **Focus visibility** — a visible focus outline on every interactive element, with `scroll-padding-top` keeping anchor targets clear of the fixed header.
- **Touch targets** — interactive elements measure at least 44×44px in the mobile tiers.
- **Motion** — `prefers-reduced-motion` is honoured in CSS and in the scroll-reveal logic, so nothing animates for users who opt out.
- **Responsive** — verified with no horizontal overflow at 320px, 390px, 768px, and 1440px; navigation collapses to a dropdown menu at 860px and below.
- **Lean bundle** — no router, state manager, UI kit, icon package, or animation library; scroll reveals use `IntersectionObserver`, and fonts load with `preconnect` and `display=swap`.

## Contact

| Channel | |
| --- | --- |
| Email | [saicharanpeddapelli@proton.me](mailto:saicharanpeddapelli@proton.me) |
| GitHub | [github.com/saicharan-cmd](https://github.com/saicharan-cmd) |
| LinkedIn | [saicharan-peddapelli](https://www.linkedin.com/in/saicharan-peddapelli-a98655229/) |
| Website | [saicharanpeddapelli.in](https://www.saicharanpeddapelli.in) |

## License

This is a personal portfolio: the content, copy, résumé, and visual design are © Saicharan Peddapelli, so please don't republish them as your own. The source code is shared openly — feel free to read it and borrow patterns for your own site.

---

<p align="center">
  Made with ❤️ by <strong>Saicharan Peddapelli</strong>
</p>
