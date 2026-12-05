# RELAY YARD

Original procedural 3D night rail-freight shunting yard.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://relay-yard-phi.vercel.app)
[![CI](https://github.com/devtechedge/relay-yard/actions/workflows/ci.yml/badge.svg)](https://github.com/devtechedge/relay-yard/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## Live Demo

https://relay-yard-phi.vercel.app

> Status: production alias READY, HTTP 200, no login, no persistent backend, no database, no accounts, no secrets. Client-side procedural app. Dark default with a day/night toggle. No external runtime assets. No benchmark score or human visual review is claimed.

## Screenshots

| Overview | Switch throwing |
|---|---|
| ![Overview](docs/screenshots/01-overview.png) | ![Switch throwing](docs/screenshots/02-primary-flow.png) |

| Crane | Mobile |
|---|---|
| ![Crane](docs/screenshots/03-detail.png) | ![Mobile](docs/screenshots/04-mobile.png) |

## Features

- Original seeded 480 m procedural yard. No external assets, no backend.
- Freight cars, shunter, crane, tracks, switches, sodium lights, fog, shadows, contact shadows.
- Latched Forward and Reverse notches, Stop, hold Brake, coupling, uncouple, switch throwing, crane movement, recover, scoring, reset, new seed.
- Camera operator and chase follow the shunter, overview frames the yard, crane follows the hook, free orbits. Keyboard, mouse, touch.
- Reduced motion, quality, loading and WebGL fallback, no horizontal overflow target.
- Day/night, print, overlay scrollbars, accessible labels, 320 px, 390x844.
- Vitest, Playwright Chromium, axe, production smoke.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 App Router, React 19 |
| 3D | React Three Fiber v9, Drei, Three.js 0.186, WebGL2 |
| State | Zustand, pure deterministic simulation |
| Language | TypeScript strict |
| Hosting | Vercel, GitHub Actions CI |
| Tests | Vitest, Playwright, axe, `npm audit` |
| Data | None. localStorage only theme. |
| Auth | None. |
| License | MIT |

## Quick Start

```bash
npm ci
npm run dev
npm run verify
npm run test:e2e
npm run test:typecheck
npm audit --omit=dev
```

Node 22. No environment variables required. Optional `NEXT_PUBLIC_SITE_URL` can set canonical metadata. No secrets.

## License

MIT. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md). No secrets. Public app. No backend. No payments.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). `main` protected. No em dash. No secrets.
