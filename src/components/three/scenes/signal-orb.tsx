"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

/**
 * Demo scene for the design system: a glass core inside a wireframe
 * shell, lit in ion and flux. Validates the 3D pipeline end to end.
 */
export function SignalOrb() {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x += delta * 0.06;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 2, 4]} intensity={40} color="#5f78ff" />
      <pointLight position={[-3, -2, 2]} intensity={30} color="#a07bff" />
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial color="#8fa2ff" wireframe transparent opacity={0.35} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.85, 64, 64]} />
          <meshPhysicalMaterial
            color="#1d2027"
            roughness={0.15}
            metalness={0.6}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>
    </>
  );
}
