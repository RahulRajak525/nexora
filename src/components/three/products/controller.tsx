"use client";

import { useMemo } from "react";
import { Shape } from "three";
import { roundedSlab, softExtrude } from "../geometry";

export interface ControllerFinish {
  body: string;
  detail: string;
  accent: string;
}

function outline() {
  const s = new Shape();
  s.moveTo(0, 0.74);
  s.lineTo(0.9, 0.78);
  s.bezierCurveTo(1.25, 0.8, 1.42, 0.68, 1.46, 0.5);
  s.bezierCurveTo(1.66, 0.05, 1.62, -0.82, 1.16, -0.96);
  s.bezierCurveTo(0.86, -1.04, 0.72, -0.56, 0.52, -0.45);
  s.lineTo(-0.52, -0.45);
  s.bezierCurveTo(-0.72, -0.56, -0.86, -1.04, -1.16, -0.96);
  s.bezierCurveTo(-1.62, -0.82, -1.66, 0.05, -1.46, 0.5);
  s.bezierCurveTo(-1.42, 0.68, -1.25, 0.8, -0.9, 0.78);
  s.lineTo(0, 0.74);
  return s;
}

const TOP = 0.13 + 0.15;

function Stick({ x, y, finish }: { x: number; y: number; finish: ControllerFinish }) {
  return (
    <group position={[x, y, TOP]}>
      <mesh rotation-x={Math.PI / 2} position-z={0.01}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 48]} />
        <meshPhysicalMaterial color="#0e1014" roughness={0.5} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-z={0.1}>
        <cylinderGeometry args={[0.16, 0.18, 0.12, 48]} />
        <meshPhysicalMaterial color={finish.detail} roughness={0.55} />
      </mesh>
      <mesh position-z={0.161}>
        <torusGeometry args={[0.13, 0.025, 12, 48]} />
        <meshPhysicalMaterial color={finish.detail} roughness={0.45} />
      </mesh>
    </group>
  );
}

export function ControllerModel({ finish }: { finish: ControllerFinish }) {
  const geo = useMemo(() => ({ body: softExtrude(outline(), 0.26, 0.15, 12), bumper: roundedSlab(0.62, 0.16, 0.08, 0.12, 0.04) }), []);
  const glossy = (c: string) => <meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} clearcoatRoughness={0.15} />;
  const faces: [number, number][] = [
    [0.8, 0.42],
    [0.98, 0.24],
    [0.62, 0.24],
    [0.8, 0.06],
  ];

  return (
    <group rotation-x={-Math.PI / 2} position-y={0.3}>
      <mesh geometry={geo.body}>
        <meshPhysicalMaterial color={finish.body} roughness={0.42} clearcoat={0.4} clearcoatRoughness={0.4} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} geometry={geo.bumper} position={[s * 0.92, 0.78, 0]} rotation-z={-s * 0.18}>
          {glossy(finish.detail)}
        </mesh>
      ))}
      <Stick x={-0.78} y={0.24} finish={finish} />
      <Stick x={0.42} y={-0.22} finish={finish} />
      {/* D-pad */}
      <group position={[-0.42, -0.22, TOP + 0.03]}>
        <mesh>
          <boxGeometry args={[0.36, 0.11, 0.06]} />
          {glossy(finish.detail)}
        </mesh>
        <mesh>
          <boxGeometry args={[0.11, 0.36, 0.06]} />
          {glossy(finish.detail)}
        </mesh>
      </group>
      {faces.map(([x, y], i) => (
        <mesh key={i} position={[x, y, TOP + 0.03]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.075, 0.075, 0.07, 32]} />
          {glossy(finish.detail)}
        </mesh>
      ))}
      <mesh position={[0, 0.3, TOP + 0.005]}>
        <torusGeometry args={[0.07, 0.014, 12, 40]} />
        <meshStandardMaterial color={finish.accent} emissive={finish.accent} emissiveIntensity={1.2} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.22, 0.5, TOP + 0.01]} rotation-z={Math.PI / 2}>
          <capsuleGeometry args={[0.025, 0.06, 6, 12]} />
          {glossy(finish.detail)}
        </mesh>
      ))}
    </group>
  );
}
