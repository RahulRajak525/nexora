"use client";

export interface SecurityCameraFinish {
  shell: string;
  accent: string;
}

export function SecurityCameraModel({ finish }: { finish: SecurityCameraFinish }) {
  const shell = <meshPhysicalMaterial color={finish.shell} roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} />;
  return (
    <group>
      <mesh position-y={0.06}>
        <cylinderGeometry args={[0.5, 0.54, 0.12, 64]} />
        {shell}
      </mesh>
      <mesh position-y={0.4}>
        <cylinderGeometry args={[0.09, 0.11, 0.6, 32]} />
        {shell}
      </mesh>
      <group position-y={1.05}>
        <mesh>
          <sphereGeometry args={[0.55, 96, 64]} />
          {shell}
        </mesh>
        {/* Black glass face: a cap of a slightly larger sphere, facing forward. */}
        <mesh rotation-x={Math.PI / 2}>
          <sphereGeometry args={[0.553, 96, 32, 0, Math.PI * 2, 0, 0.62]} />
          <meshPhysicalMaterial color="#040507" roughness={0.04} clearcoat={1} />
        </mesh>
        <mesh position-z={0.556}>
          <circleGeometry args={[0.11, 48]} />
          <meshPhysicalMaterial color="#05060a" roughness={0.02} clearcoat={1} iridescence={1} iridescenceIOR={1.7} />
        </mesh>
        <mesh position-z={0.557}>
          <ringGeometry args={[0.11, 0.135, 48]} />
          <meshPhysicalMaterial color="#9aa0ac" metalness={1} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.2, 0.52]}>
          <circleGeometry args={[0.02, 16]} />
          <meshStandardMaterial color={finish.accent} emissive={finish.accent} emissiveIntensity={1.3} />
        </mesh>
      </group>
    </group>
  );
}
