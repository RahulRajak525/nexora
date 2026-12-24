"use client";

import { useMemo } from "react";
import { roundedPanel, roundedSlab } from "../geometry";
import { fabricTexture } from "../textures";

export interface SpeakerFinish {
  fabric: string;
  trim: string;
  form: "tower" | "mini" | "bar";
}

export function SpeakerModel({ finish }: { finish: SpeakerFinish }) {
  const fabric = useMemo(() => fabricTexture(finish.fabric), [finish.fabric]);
  const geo = useMemo(
    () => ({ bar: roundedSlab(4.2, 0.52, 0.25, 0.42, 0.13, 10), barTop: roundedPanel(3.9, 0.36, 0.17) }),
    [],
  );
  const cloth = <meshPhysicalMaterial map={fabric} roughness={0.95} sheen={1} sheenRoughness={0.75} sheenColor="#ffffff" />;
  const trim = <meshPhysicalMaterial color={finish.trim} roughness={0.2} metalness={0.2} clearcoat={1} clearcoatRoughness={0.1} />;

  if (finish.form === "bar") {
    return (
      <group position-y={0.34}>
        <mesh geometry={geo.bar}>{cloth}</mesh>
        <mesh geometry={geo.barTop} position-y={0.341} rotation-x={-Math.PI / 2}>
          {trim}
        </mesh>
        {[-2, -1, 0, 1, 2].map((i) => (
          <mesh key={i} position={[i * 0.09, 0.05, 0.341]}>
            <circleGeometry args={[0.018, 16]} />
            <meshStandardMaterial color="#c4cdff" emissive="#8fa2ff" emissiveIntensity={i === 0 ? 1.2 : 0.45} />
          </mesh>
        ))}
      </group>
    );
  }

  const r = finish.form === "tower" ? 0.7 : 0.55;
  const h = finish.form === "tower" ? 1.8 : 0.95;
  return (
    <group>
      <mesh position-y={0.03}>
        <cylinderGeometry args={[r * 0.94, r * 0.94, 0.06, 64]} />
        <meshPhysicalMaterial color="#15171c" roughness={0.6} />
      </mesh>
      <mesh position-y={h / 2 + 0.06}>
        <cylinderGeometry args={[r, r, h, 96, 1, true]} />
        {cloth}
      </mesh>
      <mesh position-y={h + 0.11}>
        <cylinderGeometry args={[r * 1.005, r * 1.005, 0.1, 96]} />
        {trim}
      </mesh>
      <mesh position-y={h + 0.162} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[r * 0.62, 0.018, 12, 96]} />
        <meshStandardMaterial color="#c4cdff" emissive="#5f78ff" emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}
