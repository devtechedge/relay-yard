import {
  BRAKE_DECEL,
  COUPLING_DISTANCE,
  COUPLING_SPEED,
  CAR_LENGTH,
  MAX_YARD_SPEED,
  SWITCH_THROW_SECONDS,
  SwitchId,
  TrackId,
} from "@/lib/sceneConfig";
import { seededRandom } from "@/lib/seededRandom";

export type SwitchState = {
  id: SwitchId;
  route: TrackId;
  throwing: boolean;
  remaining: number;
};

export type CarState = {
  id: string;
  trackId: TrackId;
  position: number;
  speed: number;
  loaded: boolean;
  coupledTo: string | null;
  mass: number;
  derailed: boolean;
};

export type ShunterState = {
  trackId: TrackId;
  position: number;
  speed: number;
  throttle: number;
  braking: boolean;
  direction: 1 | -1;
  coupledCarIds: string[];
};

export type CraneState = {
  position: [number, number, number];
  target: [number, number, number];
  hookHeight: number;
  payloadId: string | null;
  swing: number;
};

export type Score = {
  total: number;
  routeCompleted: boolean;
  safeSpeedSeconds: number;
  couplings: number;
  recoveries: number;
  collisions: number;
  overSpeedSeconds: number;
  wrongLane: number;
};

export type Simulation = {
  seed: string;
  time: number;
  switches: Record<SwitchId, SwitchState>;
  cars: CarState[];
  shunter: ShunterState;
  crane: CraneState;
  score: Score;
  shipmentComplete: boolean;
};

export type Command =
  | { type: "setThrottle"; value: number }
  | { type: "stop" }
  | { type: "brake"; value: boolean }
  | { type: "couple" }
  | { type: "uncouple" }
  | { type: "throwSwitch"; id: SwitchId }
  | { type: "setSwitchRoute"; id: SwitchId; route: TrackId }
  | { type: "moveCrane"; axis: "x" | "y" | "z"; delta: number }
  | { type: "setCraneTarget"; target: [number, number, number] }
  | { type: "grabPayload"; id: string }
  | { type: "releasePayload" }
  | { type: "recover" }
  | { type: "reset"; seed?: string };

const SWITCH_ROUTES: Record<SwitchId, TrackId[]> = {
  "hump-in": ["hump", "sorting-1"],
  "lane-1": ["sorting-1", "hump"],
  "lane-2": ["sorting-2", "hump"],
  "lane-3": ["sorting-3", "hump"],
  outbound: ["outbound", "sorting-1"],
};

function emptyScore(): Score {
  return { total: 0, routeCompleted: false, safeSpeedSeconds: 0, couplings: 0, recoveries: 0, collisions: 0, overSpeedSeconds: 0, wrongLane: 0 };
}

function switchState(id: SwitchId, route: TrackId): SwitchState {
  return { id, route, throwing: false, remaining: 0 };
}

export function createInitialSimulation(seed = "relay-yard"): Simulation {
  const random = seededRandom(seed, "yard");
  const cars: CarState[] = [
    { id: "inbound-1", trackId: "inbound", position: -160 + random() * 4, speed: 0, loaded: true, coupledTo: null, mass: 62, derailed: false },
    { id: "sorting-a", trackId: "sorting-1", position: 18 + random() * 4, speed: 0, loaded: false, coupledTo: null, mass: 18, derailed: false },
    { id: "sorting-b", trackId: "sorting-2", position: 32 + random() * 4, speed: 0, loaded: true, coupledTo: null, mass: 62, derailed: false },
    { id: "sorting-c", trackId: "sorting-3", position: 48 + random() * 4, speed: 0, loaded: false, coupledTo: null, mass: 18, derailed: false },
    { id: "outbound-1", trackId: "outbound", position: 20 + random() * 4, speed: 0, loaded: false, coupledTo: null, mass: 18, derailed: false },
  ];
  return {
    seed,
    time: 0,
    switches: {
      "hump-in": switchState("hump-in", "hump"),
      "lane-1": switchState("lane-1", "sorting-1"),
      "lane-2": switchState("lane-2", "sorting-2"),
      "lane-3": switchState("lane-3", "sorting-3"),
      outbound: switchState("outbound", "outbound"),
    },
    cars,
    shunter: { trackId: "inbound", position: -172, speed: 0, throttle: 0, braking: false, direction: 1, coupledCarIds: [] },
    crane: { position: [0, 12, -18], target: [0, 12, -18], hookHeight: 7, payloadId: null, swing: 0 },
    score: emptyScore(),
    shipmentComplete: false,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

 
function scoreCoupling(score: Score): Score {
  return { ...score, couplings: score.couplings + 1, total: score.total + 100 };
}

export function applyCommand(sim: Simulation, command: Command): Simulation {
  if (command.type === "reset") return createInitialSimulation(command.seed ?? sim.seed);
  if (command.type === "setThrottle") return { ...sim, shunter: { ...sim.shunter, throttle: clamp(command.value, -1, 1) } };
  if (command.type === "stop") return { ...sim, shunter: { ...sim.shunter, throttle: 0, speed: 0, braking: false } };
  if (command.type === "brake") return { ...sim, shunter: { ...sim.shunter, braking: command.value } };
  if (command.type === "throwSwitch") {
    const current = sim.switches[command.id];
    const routes = SWITCH_ROUTES[command.id];
    const nextRoute = routes[(routes.indexOf(current.route) + 1) % routes.length] ?? current.route;
    return { ...sim, switches: { ...sim.switches, [command.id]: { ...current, route: nextRoute, throwing: true, remaining: SWITCH_THROW_SECONDS } } };
  }
  if (command.type === "setSwitchRoute") {
    const current = sim.switches[command.id];
    return { ...sim, switches: { ...sim.switches, [command.id]: { ...current, route: command.route, throwing: true, remaining: SWITCH_THROW_SECONDS } } };
  }
  if (command.type === "couple") return couple(sim);
  if (command.type === "uncouple") return uncouple(sim);
  if (command.type === "moveCrane") {
    const crane = sim.crane;
    const next: CraneState = { ...crane, position: [...crane.position] as [number, number, number], target: [...crane.target] as [number, number, number] };
    const idx = command.axis === "x" ? 0 : command.axis === "y" ? 1 : 2;
    next.target[idx] = clamp(next.target[idx] + command.delta, -120, 120);
    return { ...sim, crane: next };
  }
  if (command.type === "setCraneTarget") return { ...sim, crane: { ...sim.crane, target: command.target } };
  if (command.type === "grabPayload") return { ...sim, crane: { ...sim.crane, payloadId: command.id } };
  if (command.type === "releasePayload") return { ...sim, crane: { ...sim.crane, payloadId: null } };
  if (command.type === "recover") return recover(sim);
  return sim;
}

function couple(sim: Simulation): Simulation {
  const shunter = sim.shunter;
  if (Math.abs(shunter.speed) > COUPLING_SPEED) return sim;
  const car = sim.cars.find((item) => item.trackId === shunter.trackId && !item.derailed && Math.abs(item.position - shunter.position) <= COUPLING_DISTANCE + CAR_LENGTH / 2 && !shunter.coupledCarIds.includes(item.id));
  if (!car) return sim;
  const coupledCarIds = [...shunter.coupledCarIds, car.id];
  return {
    ...sim,
    shunter: { ...shunter, coupledCarIds },
    cars: sim.cars.map((item) => (item.id === car.id ? { ...item, coupledTo: "shunter" } : item)),
    score: scoreCoupling(sim.score),
  };
}

function uncouple(sim: Simulation): Simulation {
  const ids = new Set(sim.shunter.coupledCarIds);
  return { ...sim, shunter: { ...sim.shunter, coupledCarIds: [] }, cars: sim.cars.map((car) => (ids.has(car.id) ? { ...car, coupledTo: null } : car)) };
}

function recover(sim: Simulation): Simulation {
  const anyDerailed = sim.cars.some((car) => car.derailed);
  if (!anyDerailed) return sim;
  return {
    ...sim,
    cars: sim.cars.map((car) => (car.derailed ? { ...car, derailed: false, speed: 0 } : car)),
    shunter: { ...sim.shunter, speed: 0, throttle: 0, braking: false },
    score: { ...sim.score, recoveries: sim.score.recoveries + 1, total: sim.score.total + 50 },
  };
}

export function tickSimulation(sim: Simulation, dtSeconds: number): Simulation {
  const dt = clamp(dtSeconds, 0, 0.05);
  const switches = { ...sim.switches };
  for (const id of Object.keys(switches) as SwitchId[]) {
    const s = switches[id];
    if (s.throwing) switches[id] = { ...s, remaining: Math.max(0, s.remaining - dt), throwing: s.remaining - dt > 0 };
  }

  let shunter = sim.shunter;
  const acceleration = shunter.throttle * 1.6;
  let speed = shunter.speed + acceleration * dt;
  if (shunter.braking) speed += (speed > 0 ? -BRAKE_DECEL : BRAKE_DECEL) * dt;
  if (Math.abs(speed) < 0.02 && !shunter.throttle) speed = 0;
  speed = clamp(speed, -MAX_YARD_SPEED, MAX_YARD_SPEED);
  shunter = { ...shunter, speed, position: shunter.position + speed * dt * shunter.direction };

  const coupled = new Set(shunter.coupledCarIds);
  const cars = sim.cars.map((car) => {
    if (car.derailed) return car;
    if (coupled.has(car.id)) return { ...car, position: shunter.position + CAR_LENGTH, speed: shunter.speed, trackId: shunter.trackId };
    if (Math.abs(car.speed) > 0.001) return { ...car, position: car.position + car.speed * dt, speed: car.speed * (1 - Math.min(1, dt * 1.8)) };
    return car;
  });

  const score = { ...sim.score };
  const time = sim.time + dt;
  score.safeSpeedSeconds += Math.abs(shunter.speed) <= MAX_YARD_SPEED ? dt : 0;
  if (Math.abs(shunter.speed) > MAX_YARD_SPEED) score.overSpeedSeconds += dt;
  score.total = Math.max(0, score.safeSpeedSeconds + score.couplings * 100 + score.recoveries * 50 + (score.routeCompleted ? 500 : 0) - score.collisions * 100 - score.overSpeedSeconds * 5 - score.wrongLane * 25);

  const shipmentComplete = sim.shipmentComplete || cars.some((car) => car.trackId === "outbound" && car.loaded && car.position > 16);
  if (shipmentComplete && !sim.shipmentComplete) score.routeCompleted = true;
  score.total += shipmentComplete && !sim.shipmentComplete ? 500 : 0;

  return { ...sim, time, switches, shunter, cars, score, shipmentComplete };
}

 

