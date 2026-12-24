"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import {
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  TorusGeometry,
  type BufferGeometry,
} from "three";
import { roundedPanel as panel, roundedSlab } from "@/components/three/geometry";
import { phoneScreenTexture, type WallpaperName } from "@/components/three/textures";

/* Real-world proportions of a 6.3-inch phone (71.5 × 151 × 8.2 mm). */
const W = 1.42;
const H = 3.0;
const R = 0.22;
const BEVEL = 0.035;
const CORE = 0.1;
const HALF_DEPTH = CORE / 2 + BEVEL;
const FACE_W = W - BEVEL * 2;
const FACE_H = H - BEVEL * 2;
const FACE_R = R - BEVEL;

const extruded = roundedSlab;

/* Camera module on the back, top corner. Viewed from behind, +x is the left side. */
const BUMP = { x: W / 2 - 0.42, y: H / 2 - 0.42, size: 0.58, depth: 0.018, bevel: 0.012 };
const BUMP_HALF = BUMP.depth / 2 + BUMP.bevel;
const BUMP_Z = -HALF_DEPTH - BUMP_HALF + 0.002;
const LENS_FACE_Z = BUMP_Z - BUMP_HALF;
const LENS_LAYOUTS = {
  3: [
    { x: BUMP.x + 0.125, y: BUMP.y + 0.13 },
    { x: BUMP.x + 0.125, y: BUMP.y - 0.13 },
    { x: BUMP.x - 0.125, y: BUMP.y },
  ],
  2: [
    { x: BUMP.x + 0.125, y: BUMP.y + 0.13 },
    { x: BUMP.x + 0.125, y: BUMP.y - 0.13 },
  ],
} as const;

export interface PhoneFinish {
  frame: string;
  back: string;
  bump: string;
  lenses: 2 | 3;
  wallpaper: WallpaperName;
}

/** Pulse 7 in graphite titanium: the hero and catalog default. */
export const DEFAULT_PHONE_FINISH: PhoneFinish = {
  frame: "#5b616d",
  back: "#20242d",
  bump: "#262a33",
  lenses: 3,
  wallpaper: "aurora",
};

/**
 * Pulse 7, modelled in code: bevelled titanium frame, glass front with an
 * emissive lock screen, frosted glass back, camera module with coated lenses.
 */
export function PhoneModel({ finish = DEFAULT_PHONE_FINISH }: { finish?: PhoneFinish }) {
  const gl = useThree((s) => s.gl);

  const parts = useMemo(() => {
    const screenTexture = phoneScreenTexture(finish.wallpaper);
    screenTexture.anisotropy = gl.capabilities.getMaxAnisotropy();

    const geometries = {
      body: extruded(W, H, R, CORE, BEVEL, 10),
      glass: panel(FACE_W - 0.004, FACE_H - 0.004, FACE_R - 0.002),
      screen: panel(FACE_W - 0.085, FACE_H - 0.085, FACE_R - 0.04),
      bump: extruded(BUMP.size, BUMP.size, 0.16, BUMP.depth, BUMP.bevel, 6),
      lensRing: new CylinderGeometry(0.1, 0.1, 0.026, 48),
      lensGlass: new CircleGeometry(0.082, 48),
      lensCore: new CircleGeometry(0.034, 32),
      flash: new CircleGeometry(0.03, 24),
      logo: new TorusGeometry(0.085, 0.009, 16, 64),
      button: extruded(0.05, 0.3, 0.02, 0.012, 0.008, 4),
      volume: extruded(0.05, 0.2, 0.02, 0.012, 0.008, 4),
    };

    const materials = {
      frame: new MeshPhysicalMaterial({ color: finish.frame, metalness: 1, roughness: 0.3, envMapIntensity: 1.15 }),
      polished: new MeshPhysicalMaterial({ color: "#9aa0ac", metalness: 1, roughness: 0.18 }),
      glass: new MeshPhysicalMaterial({
        color: "#020203",
        roughness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
      }),
      screen: new MeshPhysicalMaterial({
        color: "#000000",
        emissive: "#ffffff",
        emissiveMap: screenTexture,
        emissiveIntensity: 1.3,
        roughness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
      }),
      back: new MeshPhysicalMaterial({
        color: finish.back,
        metalness: 0.35,
        roughness: 0.42,
        clearcoat: 0.8,
        clearcoatRoughness: 0.35,
        side: DoubleSide,
      }),
      bump: new MeshPhysicalMaterial({
        color: finish.bump,
        metalness: 0.5,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
      lens: new MeshPhysicalMaterial({
        color: "#04050a",
        roughness: 0.02,
        clearcoat: 1,
        clearcoatRoughness: 0.01,
        iridescence: 1,
        iridescenceIOR: 1.7,
        iridescenceThicknessRange: [180, 520],
      }),
      lensCore: new MeshStandardMaterial({ color: "#13205c", roughness: 0.15, metalness: 0.3 }),
      flash: new MeshStandardMaterial({ color: "#e8e2d2", emissive: "#4a4436", roughness: 0.4 }),
    };

    return { screenTexture, geometries, materials };
  }, [gl, finish]);

  useEffect(
    () => () => {
      parts.screenTexture.dispose();
      Object.values(parts.geometries).forEach((g: BufferGeometry) => g.dispose());
      Object.values(parts.materials).forEach((m) => m.dispose());
    },
    [parts],
  );

  const { geometries: g, materials: m } = parts;

  return (
    <group>
      <mesh geometry={g.body} material={m.frame} />

      {/* Front: black glass with the display inset to form the bezel. */}
      <mesh geometry={g.glass} material={m.glass} position-z={HALF_DEPTH + 0.0004} />
      <mesh geometry={g.screen} material={m.screen} position-z={HALF_DEPTH + 0.0008} />

      {/* Back: frosted glass, brand ring and camera module. */}
      <mesh geometry={g.glass} material={m.back} position-z={-HALF_DEPTH - 0.0004} rotation-y={Math.PI} />
      <mesh geometry={g.logo} material={m.polished} position={[0, -0.25, -HALF_DEPTH - 0.004]} />
      <mesh geometry={g.bump} material={m.bump} position={[BUMP.x, BUMP.y, BUMP_Z]} />
      {LENS_LAYOUTS[finish.lenses].map((l, i) => (
        <group key={i} position={[l.x, l.y, LENS_FACE_Z]}>
          <mesh geometry={g.lensRing} material={m.polished} rotation-x={Math.PI / 2} position-z={-0.008} />
          <mesh geometry={g.lensGlass} material={m.lens} rotation-y={Math.PI} position-z={-0.0215} />
          <mesh geometry={g.lensCore} material={m.lensCore} rotation-y={Math.PI} position-z={-0.0218} />
        </group>
      ))}
      <mesh
        geometry={g.flash}
        material={m.flash}
        rotation-y={Math.PI}
        position={[BUMP.x - 0.13, BUMP.y + 0.165, LENS_FACE_Z - 0.0005]}
      />

      {/* Buttons: power on the right, volume on the left. */}
      <mesh geometry={g.button} material={m.frame} position={[W / 2 + 0.004, 0.55, 0]} rotation-y={Math.PI / 2} />
      <mesh geometry={g.volume} material={m.frame} position={[-W / 2 - 0.004, 0.78, 0]} rotation-y={Math.PI / 2} />
      <mesh geometry={g.volume} material={m.frame} position={[-W / 2 - 0.004, 0.46, 0]} rotation-y={Math.PI / 2} />
    </group>
  );
}
