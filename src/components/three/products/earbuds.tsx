"use client";

import { useMemo } from "react";
import { roundedSlab } from "../geometry";

export interface EarbudsFinish {
  shell: string;
  tip: string;
}

function Bud({ finish, position, rotation }: { finish: EarbudsFinish; position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh scale={[1, 0.9, 1]}>
        <sphereGeometry args={[0.2, 48, 32]} />
        <meshPhysicalMaterial color={finish.shell} roughness={0.22} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.17]} scale={[1, 1, 0.6]}>
        <sphereGeometry args={[0.1, 32, 16]} />
        <meshPhysicalMaterial color={finish.tip} roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.27, -0.04]} rotation-x={0.15}>
        <capsuleGeometry args={[0.07, 0.38, 8, 24]} />
        <meshPhysicalMaterial color={finish.shell} roughness={0.22} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
    </group>
  );
}

export function EarbudsModel({ finish }: { finish: EarbudsFinish }) {
  const caseGeo = useMemo(() => roundedSlab(1.5, 1.1, 0.46, 0.42, 0.2, 10), []);
  return (
    <group>
      <mesh geometry={caseGeo} position={[0, 0.55, -0.1]}>
        <meshPhysicalMaterial color={finish.shell} roughness={0.25} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh position={[0, 0.42, 0.33]}>
        <circleGeometry args={[0.025, 24]} />
        <meshStandardMaterial color="#3ccf91" emissive="#3ccf91" emissiveIntensity={0.9} />
      </mesh>
      {/* Buds lie in front of the case with their stems angled outward. */}
      <Bud finish={finish} position={[-0.5, 0.2, 0.72]} rotation={[-0.2, 0.5, -1.2]} />
      <Bud finish={finish} position={[0.52, 0.2, 0.7]} rotation={[-0.2, -0.5, 1.2]} />
    </group>
  );
}
