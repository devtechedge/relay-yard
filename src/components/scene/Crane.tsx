import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { PALETTE } from "@/lib/sceneConfig";
import { Simulation } from "@/lib/yardSimulation";

type Props = { simRef: { current: Simulation } };

export function Crane({ simRef }: Props) {
  const hookRef = useRef<THREE.Group>(null);
  const trolleyRef = useRef<THREE.Group>(null);
  const cableRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const crane = simRef.current.crane;
    if (trolleyRef.current) trolleyRef.current.position.lerp(new THREE.Vector3(crane.position[0], 0, crane.position[2]), Math.min(1, delta * 5));
    if (hookRef.current) hookRef.current.position.lerp(new THREE.Vector3(crane.position[0], crane.position[1] - 4.5, crane.position[2]), Math.min(1, delta * 5));
    if (cableRef.current) cableRef.current.scale.y = Math.max(0.1, (crane.position[1] - 3.5) / 8);
  });

  return (
    <group>
      <mesh castShadow position={[0, 12, -18]}><boxGeometry args={[2.2, 1.2, 160]} /><meshStandardMaterial color={PALETTE.railSteel} metalness={0.7} roughness={0.35} /></mesh>
      <mesh castShadow position={[-1.4, 11.6, -18]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.12, 0.12, 160, 8]} /><meshStandardMaterial color="#22282D" roughness={0.7} /></mesh>
      <mesh castShadow position={[0, 6, -18]}><boxGeometry args={[1.8, 12, 1.8]} /><meshStandardMaterial color={PALETTE.railSteel} metalness={0.7} roughness={0.35} /></mesh>
      <group ref={trolleyRef} position={[0, 12, -18]}>
        <mesh castShadow><boxGeometry args={[3.2, 0.5, 3.2]} /><meshStandardMaterial color={PALETTE.signalAmber} metalness={0.25} roughness={0.45} /></mesh>
      </group>
      <mesh ref={cableRef} position={[0, 7.5, -18]}><cylinderGeometry args={[0.035, 0.035, 8, 8]} /><meshStandardMaterial color="#22282D" roughness={0.7} /></mesh>
      <group ref={hookRef} position={[0, 7.5, -18]}>
        <mesh castShadow><torusGeometry args={[0.45, 0.08, 8, 24, Math.PI * 1.4]} /><meshStandardMaterial color={PALETTE.railSteel} metalness={0.85} roughness={0.32} /></mesh>
      </group>
    </group>
  );
}
