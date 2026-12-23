"use client";

import { SceneStage } from "./scene-stage";
import { SignalOrb } from "./scenes/signal-orb";

/**
 * Pattern for every 3D feature: a small client wrapper that pairs
 * SceneStage with one scene, so Server Components can render it directly.
 */
export function SignalOrbStage({ className }: { className?: string }) {
  return (
    <SceneStage
      label="A rotating glass sphere inside a wireframe shell"
      className={className}
      fallback={<div className="bloom size-full" />}
    >
      <SignalOrb />
    </SceneStage>
  );
}
