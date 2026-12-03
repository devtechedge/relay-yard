import { useMemo } from "react";
import * as THREE from "three";
import { GAUGE, PALETTE, TRACKS, TrackId } from "@/lib/sceneConfig";

function Track({ id }: { id: TrackId }) {
  const track = TRACKS[id];
  const from = useMemo(() => new THREE.Vector3(...track.from), [track.from]);
  const to = useMemo(() => new THREE.Vector3(...track.to), [track.to]);
  const length = from.distanceTo(to);
  const midpoint = from.clone().add(to).multiplyScalar(0.5);
  const angle = Math.atan2(to.z - from.z, to.x - from.x);
  const tieCount = Math.max(2, Math.floor(length / 0.75));
  const ties = useMemo(() => {
    const geometry = new THREE.BoxGeometry(1.4, 0.08, 0.18);
    const material = new THREE.MeshStandardMaterial({ color: "#6B5135", roughness: 0.92, metalness: 0 });
    const mesh = new THREE.InstancedMesh(geometry, material, tieCount);
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    for (let i = 0; i < tieCount; i += 1) {
      const t = i / (tieCount - 1);
      position.copy(from).lerp(to, t);
      position.y = 0.08;
      matrix.makeTranslation(position.x, position.y, position.z);
      mesh.setMatrixAt(i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }, [tieCount, from, to]);

  return (
    <group position={[midpoint.x, midpoint.y, midpoint.z]} rotation={[0, -angle, 0]}>
      <mesh receiveShadow position={[0, -0.03, 0]}>
        <boxGeometry args={[length, 0.12, GAUGE + 0.7]} />
        <meshStandardMaterial color="#4C4F4C" roughness={0.95} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.02, -GAUGE / 2]}>
        <boxGeometry args={[length, 0.055, 0.055]} />
        <meshStandardMaterial color={PALETTE.railSteel} metalness={0.85} roughness={0.32} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.02, GAUGE / 2]}>
        <boxGeometry args={[length, 0.055, 0.055]} />
        <meshStandardMaterial color={PALETTE.railSteel} metalness={0.85} roughness={0.32} />
      </mesh>
      <primitive object={ties} position={[-length / 2, -midpoint.y, -midpoint.z]} rotation={[0, angle, 0]} />
    </group>
  );
}

export function RailTracks() {
  return (
    <group>
      {(Object.keys(TRACKS) as TrackId[]).map((id) => (
        <Track key={id} id={id} />
      ))}
    </group>
  );
}
