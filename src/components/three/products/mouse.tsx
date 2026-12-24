"use client";

import { useMemo } from "react";
import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";

export interface MouseFinish {
  shell: string;
  accent: string;
}

const SX = 0.62;
const SY = 0.4;
const SZ = 1.05;
const LIFT = 0.05;

/** Height of the shell surface at depth z, on the centre line. */
const surfaceY = (z: number) => LIFT + SY * Math.sqrt(Math.max(0, 1 - (z / SZ) ** 2));

export function MouseModel({ finish }: { finish: MouseFinish }) {
  const split = useMemo(() => {
    const points = Array.from({ length: 12 }, (_, i) => {
      const z = 0.12 + (i / 11) * 0.88;
      return new Vector3(0, surfaceY(z) + 0.002, z);
    });
    return new TubeGeometry(new CatmullRomCurve3(points), 60, 0.009, 8);
  }, []);

  return (
    <group>
      <mesh position-y={0.03} scale={[SX, 1, SZ]}>
        <cylinderGeometry args={[0.98, 0.98, 0.06, 96]} />
        <meshPhysicalMaterial color="#15171c" roughness={0.6} />
      </mesh>
      <mesh position-y={LIFT} scale={[SX, SY, SZ]}>
        <sphereGeometry args={[1, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color={finish.shell} roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
      <mesh geometry={split}>
        <meshStandardMaterial color="#0e1014" roughness={0.6} />
      </mesh>
      <mesh position={[0, surfaceY(0.55) - 0.01, 0.55]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.1, 0.1, 0.09, 40]} />
        <meshPhysicalMaterial color="#1d2027" roughness={0.5} />
      </mesh>
      <mesh position={[0, surfaceY(0.55) - 0.01, 0.55]} rotation-y={Math.PI / 2}>
        <torusGeometry args={[0.1, 0.012, 12, 40]} />
        <meshStandardMaterial color={finish.accent} emissive={finish.accent} emissiveIntensity={1.1} />
      </mesh>
      {[0.25, 0.5].map((z) => (
        <mesh key={z} position={[-SX * 0.96, 0.17, z]} rotation-x={Math.PI / 2} scale={[0.5, 1, 1]}>
          <capsuleGeometry args={[0.035, 0.13, 6, 12]} />
          <meshPhysicalMaterial color="#2c3039" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}
