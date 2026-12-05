import { describe, expect, it } from "vitest";
import { SWITCH_THROW_SECONDS } from "@/lib/sceneConfig";
import { applyCommand, createInitialSimulation, tickSimulation } from "@/lib/yardSimulation";
import { seededRandom } from "@/lib/seededRandom";

describe("seededRandom", () => {
  it("is deterministic", () => {
    const a = seededRandom("relay-yard", "test");
    const b = seededRandom("relay-yard", "test");
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
});

describe("yard simulation", () => {
  it("creates deterministic initial state", () => {
    expect(createInitialSimulation("x")).toEqual(createInitialSimulation("x"));
  });

  it("throws switches with a throwing interval", () => {
    const sim = createInitialSimulation("test");
    const thrown = applyCommand(sim, { type: "throwSwitch", id: "hump-in" });
    expect(thrown.switches["hump-in"].throwing).toBe(true);
    expect(thrown.switches["hump-in"].remaining).toBe(SWITCH_THROW_SECONDS);
    let settled = thrown;
    for (let i = 0; i < Math.ceil((SWITCH_THROW_SECONDS + 0.1) / 0.05); i += 1) settled = tickSimulation(settled, 0.05);
    expect(settled.switches["hump-in"].throwing).toBe(false);
  });

  it("accelerates shunter without NaN and clamps speed", () => {
    let sim = applyCommand(createInitialSimulation("test"), { type: "setThrottle", value: 1 });
    for (let i = 0; i < 600; i += 1) sim = tickSimulation(sim, 1 / 60);
    expect(Number.isFinite(sim.shunter.speed)).toBe(true);
    expect(Math.abs(sim.shunter.speed)).toBeLessThanOrEqual(8 / 3.6 + 0.0001);
    expect(Number.isFinite(sim.shunter.position)).toBe(true);
  });

  it("couples when slow and close", () => {
    const base = createInitialSimulation("test");
    const sim = { ...base, shunter: { ...base.shunter, trackId: "sorting-1" as const, position: 17.8, speed: 0 }, cars: base.cars.map((car) => (car.id === "sorting-a" ? { ...car, trackId: "sorting-1" as const, position: 18, speed: 0 } : car)) };
    const coupled = applyCommand(sim, { type: "couple" });
    expect(coupled.shunter.coupledCarIds).toContain("sorting-a");
    expect(coupled.score.couplings).toBe(1);
    const uncoupled = applyCommand(coupled, { type: "uncouple" });
    expect(uncoupled.shunter.coupledCarIds).toEqual([]);
  });

  it("does not couple at unsafe speed", () => {
    const base = createInitialSimulation("test");
    const sim = { ...base, shunter: { ...base.shunter, trackId: "sorting-1" as const, position: 17.8, speed: 1 }, cars: base.cars.map((car) => (car.id === "sorting-a" ? { ...car, trackId: "sorting-1" as const, position: 18, speed: 0 } : car)) };
    expect(applyCommand(sim, { type: "couple" }).shunter.coupledCarIds).toEqual([]);
  });

  it("latches throttle and stops on command", () => {
    let sim = applyCommand(createInitialSimulation("test"), { type: "setThrottle", value: 1 });
    for (let i = 0; i < 120; i += 1) sim = tickSimulation(sim, 1 / 60);
    expect(sim.shunter.speed).toBeGreaterThan(0);
    expect(sim.shunter.position).toBeGreaterThan(-172);
    const stopped = applyCommand(sim, { type: "stop" });
    expect(stopped.shunter.speed).toBe(0);
    expect(stopped.shunter.throttle).toBe(0);
  });

  it("resets to seed", () => {
    const changed = applyCommand(createInitialSimulation("a"), { type: "setThrottle", value: 1 });
    const reset = applyCommand(changed, { type: "reset", seed: "b" });
    expect(reset).toEqual(createInitialSimulation("b"));
  });
});
