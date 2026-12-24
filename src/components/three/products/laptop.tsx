"use client";

import { useMemo } from "react";
import { roundedPanel, roundedSlab } from "../geometry";
import { keyboardTexture, laptopScreenTexture, type WallpaperName } from "../textures";

export interface LaptopFinish {
  body: string;
  keys: string;
  wallpaper: WallpaperName;
  /** Screen size in inches; scales the chassis. */
  size?: 13 | 14 | 16;
}

const LID_TILT = -0.3;

export function LaptopModel({ finish }: { finish: LaptopFinish }) {
  const W = finish.size === 16 ? 3.5 : finish.size === 13 ? 2.95 : 3.2;
  const D = W * 0.69;
  const BASE_T = 0.1;
  const LID_T = 0.055;
  const LID_D = D * 0.97;

  const geo = useMemo(
    () => ({
      base: roundedSlab(W, D, 0.14, BASE_T - 0.04, 0.02),
      deck: roundedPanel(W - 0.08, D - 0.08, 0.1),
      lid: roundedSlab(W, LID_D, 0.14, LID_T - 0.02, 0.01),
      bezel: roundedPanel(W - 0.05, LID_D - 0.05, 0.11),
      screen: roundedPanel(W - 0.2, LID_D - 0.24, 0.025),
    }),
    [W, D, LID_D],
  );
  const tex = useMemo(
    () => ({ keys: keyboardTexture(finish.body, finish.keys), screen: laptopScreenTexture(finish.wallpaper) }),
    [finish.body, finish.keys, finish.wallpaper],
  );

  return (
    <group>
      {/* Base lies flat: rotate the slab so its +z face points up. */}
      <group rotation-x={-Math.PI / 2}>
        <mesh geometry={geo.base}>
          <meshPhysicalMaterial color={finish.body} metalness={1} roughness={0.34} />
        </mesh>
        <mesh geometry={geo.deck} position-z={BASE_T / 2 + 0.001}>
          <meshPhysicalMaterial map={tex.keys} metalness={0.55} roughness={0.42} />
        </mesh>
      </group>

      {/* Hinge at the back edge; the lid leans back past vertical. */}
      <mesh position={[0, BASE_T / 2, -D / 2 + 0.03]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.035, 0.035, W * 0.7, 24]} />
        <meshPhysicalMaterial color="#1d2027" metalness={0.6} roughness={0.4} />
      </mesh>
      <group position={[0, BASE_T / 2, -D / 2 + 0.03]} rotation-x={LID_TILT}>
        <mesh geometry={geo.lid} position={[0, LID_D / 2, -LID_T / 2]}>
          <meshPhysicalMaterial color={finish.body} metalness={1} roughness={0.32} />
        </mesh>
        <mesh geometry={geo.bezel} position={[0, LID_D / 2, 0.001]}>
          <meshPhysicalMaterial color="#050608" roughness={0.05} clearcoat={1} />
        </mesh>
        <mesh geometry={geo.screen} position={[0, LID_D / 2 + 0.03, 0.002]}>
          <meshPhysicalMaterial color="#000" emissive="#fff" emissiveMap={tex.screen} emissiveIntensity={1.15} roughness={0.06} clearcoat={1} />
        </mesh>
        <mesh position={[0, LID_D / 2, -LID_T - 0.002]}>
          <torusGeometry args={[0.13, 0.012, 16, 64]} />
          <meshPhysicalMaterial color="#e6e8ec" metalness={1} roughness={0.12} />
        </mesh>
      </group>
    </group>
  );
}
