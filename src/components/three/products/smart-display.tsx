"use client";

import { useMemo } from "react";
import { roundedPanel, roundedSlab } from "../geometry";
import { fabricTexture, hubScreenTexture } from "../textures";

export interface SmartDisplayFinish {
  fabric: string;
  frame: string;
}

export function SmartDisplayModel({ finish }: { finish: SmartDisplayFinish }) {
  const geo = useMemo(
    () => ({
      base: roundedSlab(2.0, 0.72, 0.34, 0.5, 0.2, 10),
      frame: roundedSlab(2.6, 1.68, 0.12, 0.04, 0.02),
      glass: roundedPanel(2.56, 1.64, 0.1),
      screen: roundedPanel(2.36, 1.46, 0.03),
    }),
    [],
  );
  const tex = useMemo(() => ({ fabric: fabricTexture(finish.fabric), screen: hubScreenTexture() }), [finish.fabric]);

  return (
    <group>
      <mesh geometry={geo.base} position={[0, 0.36, -0.2]}>
        <meshPhysicalMaterial map={tex.fabric} roughness={0.95} sheen={1} sheenRoughness={0.75} sheenColor="#ffffff" />
      </mesh>
      {/* Screen leans back against the speaker base. */}
      <group position={[0, 0.06, 0.32]} rotation-x={-0.22}>
        <mesh geometry={geo.frame} position-y={0.84}>
          <meshPhysicalMaterial color={finish.frame} roughness={0.3} clearcoat={0.6} />
        </mesh>
        <mesh geometry={geo.glass} position={[0, 0.84, 0.041]}>
          <meshPhysicalMaterial color="#050608" roughness={0.05} clearcoat={1} />
        </mesh>
        <mesh geometry={geo.screen} position={[0, 0.84, 0.042]}>
          <meshPhysicalMaterial color="#000" emissive="#fff" emissiveMap={tex.screen} emissiveIntensity={1.1} roughness={0.06} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}
