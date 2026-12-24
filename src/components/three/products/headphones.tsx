"use client";

import { useMemo } from "react";
import { CatmullRomCurve3, LatheGeometry, TubeGeometry, Vector2, Vector3 } from "three";

export interface HeadphoneFinish {
  shell: string;
  cushion: string;
  accent: string;
  /** Gaming headset: adds a boom microphone on the left cup. */
  mic?: boolean;
}

const CUP_X = 0.98;
const CUP_R = 0.62;
const BAND_BASE = CUP_R + 0.32;

function cupGeometry() {
  const profile = [
    [0, -0.18],
    [0.5, -0.18],
    [0.58, -0.13],
    [CUP_R, 0],
    [0.58, 0.13],
    [0.5, 0.18],
    [0, 0.18],
  ].map(([x, y]) => new Vector2(x, y));
  return new LatheGeometry(profile, 72);
}

export function HeadphonesModel({ finish }: { finish: HeadphoneFinish }) {
  const geo = useMemo(() => {
    const band = new CatmullRomCurve3(
      [
        [-CUP_X, BAND_BASE],
        [-1.0, 1.45],
        [-0.76, 1.94],
        [0, 2.16],
        [0.76, 1.94],
        [1.0, 1.45],
        [CUP_X, BAND_BASE],
      ].map(([x, y]) => new Vector3(x, y, 0)),
    );
    const padding = new CatmullRomCurve3(
      [
        [-0.86, 1.5],
        [-0.62, 1.88],
        [0, 2.05],
        [0.62, 1.88],
        [0.86, 1.5],
      ].map(([x, y]) => new Vector3(x, y, 0)),
    );
    const boom = new CatmullRomCurve3(
      [
        [-CUP_X - 0.1, -0.3, 0.25],
        [-0.92, -0.58, 0.6],
        [-0.6, -0.72, 0.9],
        [-0.32, -0.72, 1.02],
      ].map(([x, y, z]) => new Vector3(x, y, z)),
    );
    return {
      cup: cupGeometry(),
      band: new TubeGeometry(band, 160, 0.085, 28),
      padding: new TubeGeometry(padding, 120, 0.11, 28),
      boom: new TubeGeometry(boom, 60, 0.032, 16),
    };
  }, []);

  const shell = <meshPhysicalMaterial color={finish.shell} roughness={0.34} metalness={0.1} clearcoat={0.6} clearcoatRoughness={0.25} />;
  const soft = <meshPhysicalMaterial color={finish.cushion} roughness={0.92} sheen={0.45} sheenRoughness={0.6} sheenColor="#9aa0ac" />;
  const metal = <meshPhysicalMaterial color={finish.accent} metalness={1} roughness={0.2} />;

  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position-x={side * CUP_X}>
          <mesh geometry={geo.cup} rotation-z={Math.PI / 2}>
            {shell}
          </mesh>
          {/* Cushion faces inward toward the head. */}
          <mesh position-x={-side * 0.21} rotation-y={Math.PI / 2}>
            <torusGeometry args={[0.43, 0.14, 28, 72]} />
            {soft}
          </mesh>
          <mesh position-x={side * 0.181} rotation-y={side * (Math.PI / 2)}>
            <ringGeometry args={[0.34, 0.39, 72]} />
            {metal}
          </mesh>
          {/* Yoke fork wraps the top of the cup and meets the headband. */}
          <mesh position-x={side * 0.02} rotation-y={Math.PI / 2}>
            <torusGeometry args={[CUP_R + 0.07, 0.035, 16, 72, Math.PI]} />
            {metal}
          </mesh>
          <mesh position={[side * 0.02, CUP_R + 0.2, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.26, 20]} />
            {metal}
          </mesh>
        </group>
      ))}
      <mesh geometry={geo.band}>{shell}</mesh>
      <mesh geometry={geo.padding}>{soft}</mesh>
      {finish.mic && (
        <>
          <mesh geometry={geo.boom}>{shell}</mesh>
          <mesh position={[-0.3, -0.72, 1.03]}>
            <sphereGeometry args={[0.07, 24, 16]} />
            <meshPhysicalMaterial color={finish.accent} emissive={finish.accent} emissiveIntensity={0.35} roughness={0.5} />
          </mesh>
        </>
      )}
    </group>
  );
}
