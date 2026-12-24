"use client";

import { useMemo } from "react";
import { roundedPanel, roundedSlab } from "../geometry";
import { tvScreenTexture, type WallpaperName } from "../textures";

export interface TvFinish {
  frame: string;
  stand: "pedestal" | "feet";
  wallpaper: WallpaperName;
}

const W = 4.8;
const H = 2.75;
const HALF_DEPTH = 0.032;

export function TvModel({ finish }: { finish: TvFinish }) {
  const geo = useMemo(
    () => ({
      panel: roundedSlab(W, H, 0.06, 0.04, 0.012, 4),
      bezel: roundedPanel(W - 0.02, H - 0.02, 0.05),
      screen: roundedPanel(W - 0.08, H - 0.08, 0.02),
      housing: roundedSlab(3.4, 1.5, 0.2, 0.16, 0.05),
      plate: roundedSlab(1.7, 0.85, 0.3, 0.02, 0.012),
    }),
    [],
  );
  const picture = useMemo(() => tvScreenTexture(finish.wallpaper), [finish.wallpaper]);
  const lift = finish.stand === "pedestal" ? 0.62 : 0.42;
  const frame = <meshPhysicalMaterial color={finish.frame} metalness={0.9} roughness={0.35} />;

  return (
    <group>
      <group position-y={lift + H / 2}>
        <mesh geometry={geo.panel}>{frame}</mesh>
        <mesh geometry={geo.housing} position={[0, -0.35, -HALF_DEPTH - 0.12]}>
          {frame}
        </mesh>
        <mesh geometry={geo.bezel} position-z={HALF_DEPTH + 0.001}>
          <meshPhysicalMaterial color="#030304" roughness={0.05} clearcoat={1} />
        </mesh>
        <mesh geometry={geo.screen} position-z={HALF_DEPTH + 0.002}>
          <meshPhysicalMaterial color="#000" emissive="#fff" emissiveMap={picture} emissiveIntensity={1.15} roughness={0.07} clearcoat={1} />
        </mesh>
      </group>
      {finish.stand === "pedestal" ? (
        <>
          <mesh geometry={geo.plate} position={[0, 0.022, -0.1]} rotation-x={-Math.PI / 2}>
            {frame}
          </mesh>
          <mesh position={[0, lift / 2 + 0.02, -0.12]}>
            <boxGeometry args={[0.32, lift, 0.06]} />
            {frame}
          </mesh>
        </>
      ) : (
        [-1, 1].map((s) => (
          <group key={s} position={[s * 1.95, 0, 0]}>
            <mesh position={[0, lift / 2, 0.05]} rotation-x={-0.35}>
              <boxGeometry args={[0.07, lift + 0.08, 0.06]} />
              {frame}
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[0.08, 0.04, 0.7]} />
              {frame}
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}
