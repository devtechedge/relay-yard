# RELAY YARD: Brand-New Interactive 3D Generation Prompt

Use the highest available thinking or reasoning setting. Build an original, production-quality interactive 3D web experience. Do not copy an Artificial Analysis AA-3D task, an existing devtechedge repository, or another project's concept, interface, architecture, visual identity, or asset style. The benchmark is a quality reference only. Do not claim a benchmark score, ranking, publication, or deployment unless it is genuinely completed and checked. Create a new repository; check repo-name availability at build time. Do not expose tokens, secrets, or credentials.

## 1. Concept

Create RELAY YARD, a mobile-first procedural 3D night rail-freight yard. The recognizable central subject is a compact shunting yard: a low-angled view of tracks, a hump, switches, retaining walls, lanterns, two diesel-electric shunters, freight cars, and one elevated crane. The player acts as a relay operator. In sixty seconds they must read the yard, throw switches, couple cars, move a shipment from inbound to outbound, recover from a stalled car, and earn a clear route score. It is not a generic landing page, rotating object, model viewer, ocean, space, deep-sea, bioluminescent, alpine, temple, watch, terrarium, crystal, or multiplayer project.

The intended experience is calm but kinetic: warm sodium lights, cool moonlit shadows, rain-slick steel, distant city glow, moving cars, steam from hot brakes, crane chains, warning lamps, and small sounds. Every control has a real function. There are no decorative dead buttons. The world is deterministic from a seed, rebuildable offline, and playable without network access. A player can understand the route, act, see consequences, and restart cleanly on desktop or phone.

## 2. Visual Direction

Use a dark industrial palette: asphalt `#111417`, rail steel `#56616A`, brake red `#C23B35`, signal amber `#F4B84A`, sodium orange `#D98236`, moonlight `#A9C3D6`, fogged concrete `#879096`, and paper-white UI `#F2EEE6`. Use contrast between warm work lights and cool night air. Avoid neon overload. Add subtle fog, light rain, wet-metal reflections, puddles, dust, cable shadows, and drifting fog cards. Typography is self-hosted: a compact grotesk for UI, a mono font for numbers, no remote font dependency. UI is minimal, readable, safe-area aware, keyboard accessible, and at least 44 px on touch targets. No em dashes in public text.

## 3. Scene Composition

Build a 480 m procedural square yard centered at origin. Layout includes inbound track, hump track, three sorting lanes, outbound track, a 9 m x 4 m airstrip-like loading pad adapted to rail, a 14 m elevated crane on rails, a mobile shunter, a stationary locomotive, maintenance hut, control tower, fuel tanks, crates, barriers, floodlights, and retaining walls. Track is standard gauge 1.435 m. Cars are 13.4 m long, 3.05 m wide, 4.1 m high. Procedural geometry uses beams, riveted plates, panels, cables, grates, ties, ballast, signs, puddles, and contact shadows. Use variation from seeded noise, not external assets. Keep a non-blank first frame within 60 s in software WebGL.

## 4. Materials, Lighting, Atmosphere

Use physically based rendering. Steel is metallic 0.85 roughness 0.32; painted car bodies metallic 0.25 roughness 0.45; concrete roughness 0.86; rubber roughness 0.92; wet ballast roughness 0.55; glass transmission restrained. Add environment lighting generated procedurally. One 2048 shadow-casting directional moonlight plus warm local floodlights with limited range. Use baked ambient occlusion style vertex shading, no expensive global illumination. Post-processing is restrained: bloom threshold 0.85, vignette, FXAA or SMAA, color grading. Rain uses line particles and puddle shimmer. Keep frame readability at 390 x 844 px.

## 5. Simulation and Physics

Implement deterministic fixed-step physics at 1/60 s with max 8 substeps. Use Rapier 0.20.0 optionally for rigid bodies; pure math modules must own route logic and scoring. Standard gauge 1.435 m. Shunter mass 32 t, freight-car mass 18 t empty or 62 t loaded, coupling spring 180 kN/m, damping 12 kN s/m, slack 0.12 m, max yard speed 8 km/h, switch throw 2.4 s, brake deceleration 1.2 m/s2, derail recovery window 4 s. Coupling requires speed below 0.8 m/s and distance below 0.55 m. Crane hook max speed 1.4 m/s, payload swing damped, no payload tunneling. Switches route cars correctly. Collision prevents tunneling. Scoring rewards route completion, safe speed, successful coupling, recovery, and time; penalizes derailment, wrong lane, collision, and over-speed. Keep score deterministic.

## 6. Interaction and Camera

Input supports keyboard, mouse, touch, and gamepad. Keyboard: WASD or arrows move shunter, Space brake, E couple, Q uncouple, R switch, C camera, T crane, H help, P pause, N new seed. Mouse clicks select tracks, switches, cars, shunters, crane, and pad. Touch provides left stick, brake, couple, switch, crane, camera, pause. Every button changes real state. Camera modes: operator, shunter chase, yard overview, crane, free orbit. Chase follows shunter, overview frames whole yard, crane follows hook, free orbit allows zoom 4 m to 500 m, reset, pan, and keyboard navigation. Mobile uses smaller HUD, safe areas, no horizontal overflow, reduced-motion option, and responsive panels. Loading, error, WebGL fallback, and reset states are explicit.

## 7. Architecture

Use Next.js 15, React 19, TypeScript strict, React Three Fiber v9, Zustand, Vitest, Playwright, and original procedural assets. Keep rendering separate from simulation. Pure modules own seeded noise, track graph, switches, coupling, scoring, camera math, and reduced-motion logic. Use a stable scene component, explicit disposal, no per-frame allocations where possible, no uniform updates in `useMemo`, no NaN `smoothstep`, guard custom GLSL varyings with `#ifdef USE_FOG`, and `fogExp2` with `args`. Use a browser-only client canvas with sensible Suspense fallback. No backend, no database, no secrets, no remote runtime assets. App Router production build must succeed.

## 8. Performance Budgets

Target 60 fps desktop, 30 fps minimum mobile, stable 4 CPU / 8 GB software WebGL. Draw calls <=150, triangles <=900k, DPR clamp 0.75 to 1.75, textures <=1024 px, one shadow map 1024 px, no realtime reflections, no huge texture memory. Adaptive governor lowers DPR, shadows, particles, postprocessing, and decoration before reducing simulation. Expose `window.__perf` and `perfStats`. Keep memory bounded. Lazy-load nothing unnecessary. No console errors. Output size concerns apply if using the AA-3D sandbox; production repo must still run offline after install. 

## 9. Loading, Error, Fallback

Show progress, stage names, cancel-safe retry, and a static informative fallback. First non-blank frame within 60 s. Continue rendering after load. Catch WebGL context loss, offer reload, reduce quality, and preserve seed. Offline mode works after assets are installed. No blank page. No silent failure. No fake progress. No claim that a scene was tested if it was not.

## 10. Testing

Vitest covers seed determinism, track graph, switch routing, coupling, braking, scoring, no NaN, no tunneling, reduced motion, disposal, and fallback. Playwright smoke covers non-blank pixel variance, no console errors, offline, keyboard, mouse, touch, camera switching, switch throwing, coupling, reset, desktop 1440 px, mobile 390 x 844, no overflow. Screenshot checks compare against saved captures with a sharp variance gate. Since this harness cannot view images, verify visually through screenshots, DOM, pixel variance, no-console-error checks, and programmatic camera checks. Run `npm run verify`, unit tests, e2e, production build, and a browser inspection loop. Do not claim visual quality without checking.

## 11. Development Sequence

M1 repo, strict TS, CI, procedural track yard, camera, first non-blank frame, performance skeleton. M2 switches, track graph, shunter, fixed-step motion, braking, keyboard and touch. M3 freight cars, coupling, crane, cargo, safe recovery, scoring. M4 materials, lighting, fog, rain, particles, postprocessing, UI, accessibility, reduced motion. M5 audio optional, help, pause, seed reset, fallback, error handling. M6 performance governor, draw-call budget, mobile layout, safe areas, screenshots, e2e. M7 README, license, no secrets, production build, Vercel deployment, live URL verification. M8 final visual iteration, QA checklist, honest notes, granular commits. Use 55+ granular commits aiming 60-75, each small and verified.

## 12. Acceptance Criteria

Project is original, not recycling any existing repo. First non-blank frame <=60 s. Offline no console errors. Switches throw and route. Shunter drives safely. Coupling and uncoupling work. Crane picks and places cargo. Shipment reaches outbound. Recovery works. Score updates. Cameras work. Keyboard, mouse, touch, gamepad work. Reduced motion works. Loading and WebGL fallback work. Mobile has no overflow. Performance budgets hold. Tests pass. README is informative. Public repo and production Vercel URL are verified. No secrets. No fake benchmark claims.

## 13. Repository and Deployment

Create a new public repository, likely `relay-yard`, but check availability at build time and choose another name if taken. Do not modify unrelated repos. Provide clean structure, README, license, `.env.example` only placeholders, no secrets. Configure Vercel production build. Verify actual production build success and live URL HTTP 200; production alias READY; do not claim published or deployed before checking. Do not hand-edit publication targets; use normal project rules. No AI disclosure unless mandatory. No em dashes in public text. Keep open-PR counts out.

## 14. QA Checklist

Confirm no blank frame, no console errors, offline rendering, seeded rebuild, responsive layout, safe areas, touch targets, keyboard, gamepad, pause, reset, reduced motion, accessible labels, no dead controls, switch safety, coupling safety, no tunneling, no NaN, no memory leaks, no huge assets, no secrets, no fake claims. Run clean install, lint, typecheck, unit, e2e, build, production smoke. Capture screenshots. Compare before and after. Note limitations honestly.

## 15. Truth Rules

Use public AA-3D methodology and examples only as inspiration. Do not claim a score, rank, task coverage, private repo inspection, live URL, Vercel deployment, tests, screenshots, or production quality without proof. Public GitHub API audit sees public repos only; private repos are not visible. Original concept does not imply benchmark eligibility. Ask only if a required choice cannot be resolved safely. Otherwise implement, test, inspect, iterate, and deliver.
