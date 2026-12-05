# Verification

Checked 2026-12-05.

## Public surface

- GitHub: https://github.com/devtechedge/relay-yard
- Production: https://relay-yard-phi.vercel.app
- Release: https://github.com/devtechedge/relay-yard/releases/tag/v1.0.1

## Local gates

- `npm run verify`: pass. Lint, TypeScript, 8 Vitest tests, production build.
- `npm run test:typecheck`: pass.
- `npm run test:e2e`: 3 pass. Controls regression, dark and light, print, 320 px, unknown route, axe.
- `npm audit --omit=dev --audit-level=high`: 0 vulnerabilities.

## Controls regression

- Forward latches notch F, speed rises above 0.4 km/h, position advances.
- Stop sets speed 0 and throttle 0.
- Reverse latches notch R and position retreats.
- Throw hump-in changes the route from hump to sorting-1.
- Crane right changes the crane target x above 0.
- Pause freezes position. Resume restores the loop.
- W latches forward. X stops.
- Reset restores position -172, track inbound, route hump, speed 0.

## Production

- Alias READY. HTTP 200 on `/`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `/favicon.svg`.
- Canonical and `og:image` use the production host.
- Production smoke: Forward reached 6.3 km/h and position -170.8, Stop returned speed 0, hump-in returned sorting-1, no page errors.
- Screenshots recaptured from production at 1440x900, 390x844, and 1280x640. All under 1 MB.

## Limits

- No benchmark score, Lighthouse score, or human visual review is claimed.
- GitHub social preview upload is manual. `docs/screenshots/social-preview.png` is the asset.
- No backend, accounts, payments, database, or secrets.
