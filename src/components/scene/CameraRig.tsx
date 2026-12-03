import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { ComponentRef, useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_PRESETS, CameraMode } from "@/lib/sceneConfig";

type Props = { mode: CameraMode; reducedMotion: boolean };

export function CameraRig({ mode, reducedMotion }: Props) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.2, 0));
  const desiredPosition = useRef(new THREE.Vector3(...CAMERA_PRESETS.operator.position));
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    const preset = CAMERA_PRESETS[mode];
    desiredPosition.current.set(preset.position[0], preset.position[1], preset.position[2]);
    target.current.set(preset.target[0], preset.target[1], preset.target[2]);
  }, [mode]);

  useFrame((_, delta) => {
    if (mode === "free") return;
    const speed = reducedMotion ? 1 : Math.min(1, delta * 3);
    camera.position.lerp(desiredPosition.current, speed);
    camera.lookAt(target.current);
    if (controlsRef.current) controlsRef.current.target.copy(target.current);
  });

  return <OrbitControls ref={controlsRef} makeDefault enableDamping dampingFactor={0.08} enablePan enableZoom enableRotate={mode === "free"} maxPolarAngle={Math.PI / 2.05} minDistance={4} maxDistance={500} target={CAMERA_PRESETS[mode].target as unknown as THREE.Vector3Tuple} />;
}
