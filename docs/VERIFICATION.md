# Verification

This file records checks actually run in this checkout. Do not claim checks that were not run.

Planned local commands: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test:typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`, `npm run verify`. `npm run verify` runs lint, typecheck, unit tests, and build. Playwright e2e is separate and requires Chromium. Production smoke requires `npm run build`, `npm start`, HTTP 200, no console errors, no horizontal overflow. This app cannot be visually inspected by a model without image input; screenshots and programmatic checks are not a substitute for human visual review. No benchmark score, no live URL, no GitHub publication, no Vercel deployment is claimed until separately verified.
