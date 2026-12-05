import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { ComponentRef, useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_PRESETS, CameraMode, TRACKS } from "@/lib/sceneConfig";
import { Simulation } from "@/lib/yardSimulation";

type Props = { mode: CameraMode; reducedMotion: boolean; simRef: { current: Simulation } };

export function CameraRig({ mode, reducedMotion, simRef }: Props) {
  const { camera } = useThree();
  const initial = simRef.current.shunter;
  const initialLane = TRACKS[initial.trackId]?.lane ?? 0;
  const target = useRef(new THREE.Vector3(initial.position + 45, 0, initialLane - 4));
  const desiredPosition = useRef(new THREE.Vector3(initial.position - 30, 40, initialLane + 28));
  const desiredTarget = useRef(new THREE.Vector3(initial.position + 45, 0, initialLane - 4));
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const shunterPosition = useRef(new THREE.Vector3());

  useEffect(() => {
    camera.position.copy(desiredPosition.current);
    camera.lookAt(target.current);
  }, [camera]);

  useFrame((_, delta) => {
    const shunter = simRef.current.shunter;
    const lane = TRACKS[shunter.trackId]?.lane ?? 0;
    shunterPosition.current.set(shunter.position, 1.1, lane);
    if (mode === "free") {
      if (controlsRef.current) {
        controlsRef.current.enabled = true;
        controlsRef.current.target.lerp(shunterPosition.current, Math.min(1, delta * 2));
      }
      return;
    }
    if (controlsRef.current) controlsRef.current.enabled = false;
    if (mode === "overview") {
      desiredPosition.current.set(CAMERA_PRESETS.overview.position[0], CAMERA_PRESETS.overview.position[1], CAMERA_PRESETS.overview.position[2]);
      desiredTarget.current.set(CAMERA_PRESETS.overview.target[0], CAMERA_PRESETS.overview.target[1], CAMERA_PRESETS.overview.target[2]);
    } else if (mode === "crane") {
      const crane = simRef.current.crane;
      desiredPosition.current.set(crane.position[0] + 16, 15, crane.position[2] + 16);
      desiredTarget.current.set(crane.position[0], crane.position[1] - 2, crane.position[2]);
    } else if (mode === "chase") {
      desiredPosition.current.set(shunter.position - 13, 5.5, lane + 7);
      desiredTarget.current.set(shunter.position + 2, 1.2, lane);
    } else {
      desiredPosition.current.set(shunter.position - 30, 40, lane + 28);
      desiredTarget.current.set(shunter.position + 45, 0, lane - 4);
    }
    const speed = reducedMotion ? 1 : Math.min(1, delta * 3);
    camera.position.lerp(desiredPosition.current, speed);
    target.current.lerp(desiredTarget.current, speed);
    camera.lookAt(target.current);
    if (controlsRef.current) controlsRef.current.target.copy(target.current);
  });

  return <OrbitControls ref={controlsRef} makeDefault enableDamping dampingFactor={0.08} enablePan={mode === "free"} enableZoom={mode === "free"} enableRotate={mode === "free"} maxPolarAngle={Math.PI / 2.05} minDistance={4} maxDistance={500} target={CAMERA_PRESETS[mode].target as unknown as THREE.Vector3Tuple} />;
}
