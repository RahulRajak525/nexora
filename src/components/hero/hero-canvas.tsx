"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  MathUtils,
  PMREMGenerator,
  type Group,
  type Points,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { REST_POSE, type HeroMotion } from "./hero-motion";
import { PhoneModel } from "./phone-model";

export interface HeroCanvasProps {
  motion: HeroMotion;
  onReady?: () => void;
  onError?: () => void;
  reducedMotion?: boolean;
  /** Stop rendering while the hero is off screen. */
  paused?: boolean;
  /** Still render of the resting pose with a transparent background. */
  capture?: boolean;
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Studio reflections generated locally, so no HDR file is downloaded. */
function StudioEnvironment() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [get]);
  return null;
}

function radialTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

function Phone({ motion, reducedMotion, capture }: Pick<HeroCanvasProps, "motion" | "reducedMotion" | "capture">) {
  const group = useRef<Group>(null);
  const shadow = useRef<Group>(null);
  const start = useRef<number | null>(null);
  const smooth = useRef({ x: 0, y: 0, drag: 0 });
  const invalidate = useThree((s) => s.invalidate);

  const textures = useMemo(
    () => ({
      glow: radialTexture("rgba(95,120,255,0.9)", "rgba(95,120,255,0)"),
      shadow: radialTexture("rgba(0,0,0,0.85)", "rgba(0,0,0,0)"),
    }),
    [],
  );
  useEffect(() => () => Object.values(textures).forEach((t) => t.dispose()), [textures]);

  useEffect(() => {
    motion.setFrameRequester(invalidate);
    return () => motion.setFrameRequester(undefined);
  }, [motion, invalidate]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const still = capture || reducedMotion;
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;

    // Entrance: scale up and turn into the resting pose.
    const e = still ? 1 : easeOutExpo(MathUtils.clamp((t - start.current - 0.1) / 1.8, 0, 1));
    const m = motion;
    const s = smooth.current;
    const dt = Math.min(delta, 0.05);
    s.x = MathUtils.damp(s.x, capture ? 0 : m.pointer.x, 3.5, dt);
    s.y = MathUtils.damp(s.y, capture ? 0 : m.pointer.y, 3.5, dt);
    s.drag = MathUtils.damp(s.drag, m.dragTarget, m.dragTarget === 0 ? 2.2 : 9, dt);
    const float = still ? 0 : 1;

    g.position.y = Math.sin(t * 0.9) * 0.07 * float - (1 - e) * 0.5;
    g.rotation.y =
      REST_POSE.yaw + (1 - e) * 1.5 + Math.sin(t * 0.35) * 0.16 * float + s.x * 0.35 + m.scroll * m.scrollYaw + s.drag;
    g.rotation.x = REST_POSE.pitch + Math.sin(t * 0.6) * 0.035 * float - s.y * 0.16;
    g.rotation.z = REST_POSE.roll + Math.sin(t * 0.5) * 0.02 * float;
    g.scale.setScalar(0.8 + 0.2 * e);

    // A higher phone casts a wider, fainter shadow.
    if (shadow.current) {
      const lift = 1 + g.position.y * 0.6;
      shadow.current.scale.setScalar(lift);
      shadow.current.children.forEach((c, i) => {
        const mat = (c as unknown as { material: { opacity: number } }).material;
        mat.opacity = (i === 0 ? 0.4 : 0.65) * e * (1.15 - lift * 0.15);
      });
    }

    // Subtle camera parallax adds depth against the particles.
    state.camera.position.x = MathUtils.damp(state.camera.position.x, s.x * 0.3, 3, dt);
    state.camera.position.y = MathUtils.damp(state.camera.position.y, -s.y * 0.18, 3, dt);
    state.camera.lookAt(0, 0, 0);

    // Keep animating while the drag springs back during on-demand rendering.
    if (reducedMotion && Math.abs(s.drag - m.dragTarget) > 0.001) invalidate();
  });

  return (
    <>
      <group ref={group}>
        <PhoneModel />
      </group>
      {!capture && (
        <group ref={shadow} position-y={-1.95}>
          <mesh rotation-x={-Math.PI / 2}>
            <planeGeometry args={[3, 3]} />
            <meshBasicMaterial map={textures.glow} transparent blending={AdditiveBlending} depthWrite={false} opacity={0} />
          </mesh>
          <mesh rotation-x={-Math.PI / 2} position-y={0.001}>
            <planeGeometry args={[1.6, 1.6]} />
            <meshBasicMaterial map={textures.shadow} transparent depthWrite={false} opacity={0} />
          </mesh>
        </group>
      )}
    </>
  );
}

/** Deterministic pseudo-random numbers, so the field looks the same on every load. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count = 90, still }: { count?: number; still?: boolean }) {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const rand = mulberry32(7);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.2 + rand() * 3.2;
      const angle = rand() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (rand() - 0.5) * 5;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 1.5;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(positions, 3));
    return geo;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (points.current && !still) points.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.022} color="#8fa2ff" transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}

/** Calls onReady after the first frames are on screen. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  const done = useRef(false);
  const invalidate = useThree((s) => s.invalidate);
  useFrame(() => {
    if (done.current) return;
    frames.current += 1;
    if (frames.current >= 2) {
      done.current = true;
      onReady?.();
    } else {
      // On-demand rendering (capture, reduced motion) draws one frame unless asked.
      invalidate();
    }
  });
  return null;
}

export default function HeroCanvas({ motion, onReady, onError, reducedMotion, paused, capture }: HeroCanvasProps) {
  return (
    <Canvas
      dpr={capture ? 2 : [1, 1.75]}
      camera={{ position: [0, 0, 7.8], fov: 30 }}
      frameloop={paused ? "never" : reducedMotion || capture ? "demand" : "always"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: !!capture,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onError?.();
        });
      }}
    >
      <StudioEnvironment />
      <ambientLight intensity={0.12} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <pointLight position={[0, 0.5, 4]} intensity={4} />
      {/* Ion and flux rim lights trace the titanium edges. */}
      <pointLight position={[-4, 1.5, -2]} intensity={38} color="#5f78ff" />
      <pointLight position={[4, -1, -2.5]} intensity={30} color="#a07bff" />
      <pointLight position={[2.5, 3, -3]} intensity={12} color="#c4cdff" />

      <Phone motion={motion} reducedMotion={reducedMotion} capture={capture} />
      {!capture && <Particles still={reducedMotion} />}
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
