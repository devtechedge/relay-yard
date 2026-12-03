# RELAY YARD

[Live Demo](https://relay-yard-phi.vercel.app)

Original procedural 3D night rail-freight shunting yard. No external 3D assets, no paid backend, no required environment variables, no secrets. Next.js App Router, React 19, TypeScript strict, React Three Fiber v9, Drei, Three.js 0.186, Zustand, Vitest, Playwright.

## What it does

RELAY YARD renders a seeded 480 m mountain-grade night yard in browser WebGL. The central subject is a compact shunting yard with inbound, hump, three sorting lanes, outbound, a shunter, freight cars, an elevated crane, sodium lights, rain-slick steel, concrete, fog, and contact shadows. Player actions are real: forward, reverse, brake, couple, uncouple, switch throwing, crane movement, recover, pause, reset, new seed, reduced motion, quality, and camera modes. Simulation is deterministic, fixed-step friendly, no NaN, no per-frame React state, and seeded from text.

## Local run

Requires Node 22. Use npm ci, then npm run dev. Production build is npm run build, then npm run start. npm run verify runs lint, typecheck, unit tests, and build. npm run test:e2e runs Playwright Chromium. npm run test:typecheck checks tests separately.

## Architecture

src/lib holds pure scene config, seeded randomness, and simulation. src/store holds Zustand state. src/components/scene holds procedural R3F scene. src/components holds HUD and controls. Client-only Canvas is lazy loaded with ssr false. Rendering is separate from pure logic. Geometry, materials, textures are procedural. No runtime network. No backend. No external env required.

## Performance

Draw call budget 150, triangle budget 900k, DPR clamp 0.75 to 1.75, quality levels high balanced performance, 2048 or 1024 shadow map, PCFShadowMap, no realtime reflections, no huge textures, instanced cars, bounded scatter, reduced motion. First non-blank frame target 60 s. No numeric performance claim is made without measurement.

## Accessibility

Keyboard W forward, S reverse, Space brake, E couple, Q uncouple, R switch, C camera, T crane, H help, P pause, N new seed. Buttons have labels and visible text. Touch targets 44 px. Safe areas, no horizontal overflow intent, reduced motion, focus styling, loading and error fallbacks.

## Vercel

Production alias `https://relay-yard-phi.vercel.app`, verified READY and HTTP 200. Framework nextjs, Node 22, npm ci, next build. No output standalone. No secrets. Optional NEXT_PUBLIC_SITE_URL can set canonical metadata.

## License

MIT. See LICENSE.
