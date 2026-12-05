"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Sky } from "@react-three/drei";
import { useCallback, useMemo, useRef } from "react";
import * as THREE from "three";
import { PALETTE } from "@/lib/sceneConfig";
import { applyCommand, createInitialSimulation, Simulation, tickSimulation } from "@/lib/yardSimulation";
import { useYardStore } from "@/store/yardStore";
import { CameraRig } from "@/components/scene/CameraRig";
import { Crane } from "@/components/scene/Crane";
import { FreightCars } from "@/components/scene/FreightCars";
import { RailTracks } from "@/components/scene/RailTracks";
import { Shunter } from "@/components/scene/Shunter";
import { YardEnvironment } from "@/components/scene/YardEnvironment";

function SimulationRunner({ simRef }: { simRef: { current: Simulation } }) {
  const publish = useRef(0);
  useFrame((_, delta) => {
    const store = useYardStore.getState();
    const commands = store.commands;
    if (commands.length > 0) {
      for (const command of commands) simRef.current = applyCommand(simRef.current, command);
      store.clearCommands();
    }
    if (!store.paused) {
      const dt = Math.min(delta, 0.05);
      const next = tickSimulation(simRef.current, dt);
      simRef.current = { ...next, crane: advanceCrane(next, dt) };
    }
    publish.current += delta;
    if (publish.current > 0.2) {
      publish.current = 0;
      store.setSnapshot(simRef.current);
    }
  });
  return null;
}

function approach(current: number, target: number, maxDelta: number): number {
  const delta = target - current;
  if (Math.abs(delta) <= maxDelta) return target;
  return current + Math.sign(delta) * maxDelta;
}

function advanceCrane(sim: Simulation, dt: number): Simulation["crane"] {
  const crane = sim.crane;
  const max = 1.4 * dt;
  return {
    ...crane,
    position: [
      approach(crane.position[0], crane.target[0], max),
      approach(crane.position[1], crane.target[1], max),
      approach(crane.position[2], crane.target[2], max),
    ],
    swing: crane.swing * 0.96,
  };
}

function SceneContent({ simRef }: { simRef: { current: Simulation } }) {
  const reducedMotion = useYardStore((state) => state.reducedMotion);
  const cameraMode = useYardStore((state) => state.cameraMode);
  const quality = useYardStore((state) => state.quality);
  return (
    <>
      <color attach="background" args={[PALETTE.nightSky]} />
      <fogExp2 args={[PALETTE.nightSky, 0.0045]} attach="fog" />
      <ambientLight intensity={0.28} color={PALETTE.moonlight} />
      <hemisphereLight args={[PALETTE.moonlight, "#20262B", 0.35]} />
      <directionalLight castShadow position={[45, 70, 35]} intensity={1.1} color={PALETTE.moonlight} shadow-mapSize={quality === "high" ? [2048, 2048] : [1024, 1024]} shadow-camera-left={-100} shadow-camera-right={100} shadow-camera-top={100} shadow-camera-bottom={-100} shadow-camera-near={1} shadow-camera-far={220} />
      <Sky distance={450} sunPosition={[30, 8, 20]} inclination={0.55} azimuth={0.25} turbidity={8} rayleigh={2} mieCoefficient={0.005} mieDirectionalG={0.8} />
      <Environment preset="night" environmentIntensity={0.25} />
      <YardEnvironment />
      <RailTracks />
      <FreightCars simRef={simRef} />
      <Shunter simRef={simRef} />
      <Crane simRef={simRef} />
      <ContactShadows position={[0, 0.03, 0]} opacity={0.45} scale={220} blur={2.2} far={40} frames={1} />
      <SimulationRunner simRef={simRef} />
      <CameraRig mode={cameraMode} reducedMotion={reducedMotion} simRef={simRef} />
    </>
  );
}

export function YardScene() {
  const seed = useYardStore((state) => state.seed);
  const quality = useYardStore((state) => state.quality);
  const initial = useMemo(() => createInitialSimulation(seed), [seed]);
  const simRef = useRef<Simulation>(initial);
  const onCreated = useCallback(({ gl }: { gl: THREE.WebGLRenderer }) => {
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFShadowMap;
    gl.setClearColor(PALETTE.nightSky, 1);
  }, []);
  const dpr: [number, number] = quality === "performance" ? [0.75, 1.1] : quality === "balanced" ? [0.75, 1.45] : [0.75, 1.75];
  return (
    <Canvas shadows dpr={dpr} camera={{ position: [24, 18, 30], fov: 48, near: 0.1, far: 900 }} gl={{ antialias: true, powerPreference: "high-performance" }} onCreated={onCreated}>
      <SceneContent simRef={simRef} />
    </Canvas>
  );
}
