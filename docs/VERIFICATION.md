# Verification

This file records checks actually run in this checkout. Do not claim checks that were not run. Production `https://relay-yard-phi.vercel.app` was verified READY and HTTP 200 after deployment.

Planned local commands: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test:typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`, `npm run verify`. `npm run verify` runs lint, typecheck, unit tests, and build. Playwright e2e is separate and requires Chromium. Production smoke requires `npm run build`, `npm start`, HTTP 200, no console errors, no horizontal overflow. This app cannot be visually inspected by a model without image input; screenshots and programmatic checks are not a substitute for human visual review. No benchmark score or human visual review is claimed.
