import { useMemo } from "react";
import { PALETTE, YARD_SIZE } from "@/lib/sceneConfig";
import { seededRandom } from "@/lib/seededRandom";

export function YardEnvironment() {
  const scatter = useMemo(() => {
    const random = seededRandom("relay-yard", "environment");
    return Array.from({ length: 180 }, (_, i) => ({
      id: i,
      x: (random() - 0.5) * YARD_SIZE * 0.92,
      z: (random() - 0.5) * YARD_SIZE * 0.92,
      y: 0.05 + random() * 0.04,
      scale: 0.3 + random() * 1.2,
      rotation: random() * Math.PI,
    }));
  }, []);

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[YARD_SIZE, YARD_SIZE, 1, 1]} />
        <meshStandardMaterial color={PALETTE.asphalt} roughness={0.96} />
      </mesh>
      {scatter.map((item) => (
        <mesh key={item.id} receiveShadow position={[item.x, item.y, item.z]} rotation={[0, item.rotation, 0]} scale={[item.scale, item.scale * 0.15, item.scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={PALETTE.cable} roughness={0.98} />
        </mesh>
      ))}
      {[-28, 28].map((x) => [-28, 28].map((z) => <mesh key={`${x}:${z}`} castShadow position={[x, 5, z]}><boxGeometry args={[1.2, 10, 1.2]} /><meshStandardMaterial color={PALETTE.foggedConcrete} roughness={0.85} /></mesh>))}
      <mesh castShadow receiveShadow position={[-28, 8, -28]}><boxGeometry args={[8, 16, 8]} /><meshStandardMaterial color={PALETTE.foggedConcrete} roughness={0.85} /></mesh>
      <mesh castShadow receiveShadow position={[28, 2.5, -30]}><boxGeometry args={[12, 5, 10]} /><meshStandardMaterial color="#707879" roughness={0.85} /></mesh>
      <mesh castShadow receiveShadow position={[34, 2, 30]}><boxGeometry args={[10, 4, 12]} /><meshStandardMaterial color="#697073" roughness={0.85} /></mesh>
      {[
        [-24, 0.8, -38], [24, 0.8, -38], [-24, 0.8, 38], [24, 0.8, 38], [-34, 0.8, -18], [34, 0.8, 18],
      ].map(([x, y, z], index) => (
        <group key={index} position={[x, y, z]}>
          <mesh castShadow><boxGeometry args={[0.25, 1.6, 0.25]} /><meshStandardMaterial color={PALETTE.railSteel} metalness={0.7} roughness={0.35} /></mesh>
          <mesh castShadow position={[0, 0.9, 0]}><sphereGeometry args={[0.28, 12, 12]} /><meshStandardMaterial color={PALETTE.warmLight} emissive={PALETTE.sodiumOrange} emissiveIntensity={1.2} /></mesh>
          <pointLight color={PALETTE.sodiumOrange} intensity={35} distance={28} decay={2} position={[0, 1.4, 0]} />
        </group>
      ))}
 
    </group>
  );
}
