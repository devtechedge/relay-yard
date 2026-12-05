import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { PALETTE, TRACKS } from "@/lib/sceneConfig";
import { Simulation } from "@/lib/yardSimulation";

type Props = { simRef: { current: Simulation } };

export function Shunter({ simRef }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const shunter = simRef.current.shunter;
    const track = TRACKS[shunter.trackId];
    const target = new THREE.Vector3(shunter.position, 0.85, track?.lane ?? 0);
    group.position.lerp(target, Math.min(1, delta * 18));
    if (wheelsRef.current) wheelsRef.current.rotation.x += shunter.speed * delta * 2;
  });

  return (
    <group ref={groupRef} position={[simRef.current.shunter.position, 0.85, TRACKS[simRef.current.shunter.trackId]?.lane ?? 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[7.2, 2.4, 3.0]} />
        <meshStandardMaterial color={PALETTE.signalAmber} metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh castShadow position={[1.8, 1.6, 0]}>
        <boxGeometry args={[2.4, 1.4, 2.6]} />
        <meshStandardMaterial color={PALETTE.paperWhite} roughness={0.55} />
      </mesh>
      <mesh castShadow position={[-2.4, 1.1, 0]}>
        <boxGeometry args={[1.6, 0.5, 3.1]} />
        <meshStandardMaterial color={PALETTE.railSteel} metalness={0.7} roughness={0.35} />
      </mesh>
      <group ref={wheelsRef}>
        {[-2.4, 2.4].map((x) => [-1.65, 1.65].map((z) => <mesh key={`${x}:${z}`} castShadow position={[x, -1.0, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.55, 0.55, 0.35, 16]} /><meshStandardMaterial color="#1D2226" roughness={0.85} /></mesh>))}
      </group>
      <pointLight color={PALETTE.warmLight} intensity={4} distance={18} position={[3, 2, 0]} />
    </group>
  );
}
