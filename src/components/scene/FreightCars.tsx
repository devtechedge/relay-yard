import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { CAR_HEIGHT, CAR_LENGTH, CAR_WIDTH, PALETTE, TRACKS, TrackId } from "@/lib/sceneConfig";
import { CarState, Simulation } from "@/lib/yardSimulation";

type Props = { simRef: { current: Simulation } };

const CAR_COLORS = [PALETTE.brakeRed, PALETTE.foggedConcrete, "#4F6F7A", "#B98C4A", PALETTE.railSteel];

export function carPosition(car: CarState): [number, number, number] {
  const track = TRACKS[car.trackId as TrackId];
  return [car.position, (track?.from[1] ?? 0.15) + CAR_HEIGHT / 2 + 0.12, track?.lane ?? 0];
}

export function FreightCars({ simRef }: Props) {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const cargoRef = useRef<THREE.InstancedMesh>(null);
  const count = simRef.current.cars.length;
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const position = useMemo(() => new THREE.Vector3(), []);
  const scale = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const quaternion = useMemo(() => new THREE.Quaternion(), []);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const cars = simRef.current.cars;
    const body = bodyRef.current;
    const cargo = cargoRef.current;
    if (!body || !cargo) return;
    for (let i = 0; i < cars.length; i += 1) {
      const car = cars[i];
      if (!car) continue;
      const [x, y, z] = carPosition(car);
      position.set(x, y, z);
      matrix.compose(position, quaternion, scale);
      body.setMatrixAt(i, matrix);
      body.setColorAt(i, color.set(CAR_COLORS[i % CAR_COLORS.length] ?? PALETTE.foggedConcrete));
      cargo.setMatrixAt(i, matrix.clone().multiply(new THREE.Matrix4().makeTranslation(0, CAR_HEIGHT / 2 + 0.55, 0)).multiply(new THREE.Matrix4().makeScale(car.loaded ? 1 : 0.0001, car.loaded ? 1 : 0.0001, car.loaded ? 1 : 0.0001)));
      cargo.setColorAt(i, color.set(car.loaded ? PALETTE.signalAmber : PALETTE.foggedConcrete));
    }
    body.instanceMatrix.needsUpdate = true;
    cargo.instanceMatrix.needsUpdate = true;
    if (body.instanceColor) body.instanceColor.needsUpdate = true;
    if (cargo.instanceColor) cargo.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[undefined, undefined, count]} castShadow receiveShadow>
        <boxGeometry args={[CAR_LENGTH, CAR_HEIGHT, CAR_WIDTH]} />
        <meshStandardMaterial metalness={0.25} roughness={0.45} />
      </instancedMesh>
      <instancedMesh ref={cargoRef} args={[undefined, undefined, count]} castShadow>
        <boxGeometry args={[CAR_LENGTH * 0.72, 0.9, CAR_WIDTH * 0.72]} />
        <meshStandardMaterial metalness={0.1} roughness={0.7} />
      </instancedMesh>
    </group>
  );
}
