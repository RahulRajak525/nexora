"use client";

import { useMemo } from "react";
import { roundedPanel, roundedSlab } from "../geometry";
import { watchFaceTexture } from "../textures";

export interface WatchFinish {
  case: string;
  band: string;
  accent: string;
}

const HALF_DEPTH = 0.07 + 0.07;
const STRAP_L = 1.05;
const STRAP_TILT = 0.55;

export function WatchModel({ finish }: { finish: WatchFinish }) {
  const geo = useMemo(
    () => ({
      case: roundedSlab(1.0, 1.22, 0.3, 0.14, 0.07, 10),
      glass: roundedPanel(0.92, 1.14, 0.26),
      screen: roundedPanel(0.8, 1.02, 0.2),
      band: roundedSlab(0.76, STRAP_L, 0.2, 0.05, 0.03, 6),
      lug: roundedSlab(0.78, 0.22, 0.06, 0.1, 0.03, 4),
    }),
    [],
  );
  const face = useMemo(() => watchFaceTexture(finish.accent), [finish.accent]);
  const band = <meshPhysicalMaterial color={finish.band} roughness={0.62} sheen={0.4} sheenRoughness={0.7} />;

  return (
    <group>
      {/* Straps leave the lugs and curve back, as on a display stand. */}
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh geometry={geo.lug} position={[0, s * 0.6, -0.02]}>
            {band}
          </mesh>
          <mesh geometry={geo.band} position={[0, s * (0.48 + STRAP_L / 2) * Math.cos(STRAP_TILT), -(STRAP_L / 2) * Math.sin(STRAP_TILT) - 0.04]} rotation-x={-s * STRAP_TILT}>
            {band}
          </mesh>
        </group>
      ))}
      <mesh geometry={geo.case}>
        <meshPhysicalMaterial color={finish.case} metalness={1} roughness={0.24} />
      </mesh>
      <mesh geometry={geo.glass} position-z={HALF_DEPTH + 0.001}>
        <meshPhysicalMaterial color="#000" roughness={0.04} clearcoat={1} />
      </mesh>
      <mesh geometry={geo.screen} position-z={HALF_DEPTH + 0.002}>
        <meshPhysicalMaterial color="#000" emissive="#fff" emissiveMap={face} emissiveIntensity={1.1} roughness={0.05} clearcoat={1} />
      </mesh>
      <mesh position={[0.53, 0.2, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.075, 0.075, 0.1, 32]} />
        <meshPhysicalMaterial color={finish.case} metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[0.53, 0.2, 0]} rotation-z={Math.PI / 2}>
        <torusGeometry args={[0.076, 0.008, 8, 32]} />
        <meshStandardMaterial color={finish.accent} emissive={finish.accent} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.51, -0.18, 0]}>
        <boxGeometry args={[0.04, 0.24, 0.07]} />
        <meshPhysicalMaterial color={finish.case} metalness={1} roughness={0.3} />
      </mesh>
    </group>
  );
}
