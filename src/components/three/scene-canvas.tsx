"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";

/**
 * R3F Canvas with NEXORA defaults. Loaded lazily by SceneStage,
 * so three.js never lands in the main bundle.
 */
export default function SceneCanvas({ children, ...rest }: CanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 35 }}
      {...rest}
    >
      {children}
    </Canvas>
  );
}
