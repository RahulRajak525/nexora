"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Box3,
  CanvasTexture,
  MathUtils,
  Mesh,
  NeutralToneMapping,
  PMREMGenerator,
  SRGBColorSpace,
  Vector3,
  VSMShadowMap,
  type DirectionalLight,
  type Group,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import HeroCanvas from "@/components/hero/hero-canvas";
import { HeroMotion } from "@/components/hero/hero-motion";
import { studioItems, type StudioAngle } from "./items";

const SIZE = 1200;
const FOV = 24;

function markReady() {
  document.body.setAttribute("data-studio-ready", "");
}

/** Seamless porcelain sweep, identical for every product. */
function Backdrop() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { scene } = get();
    const c = document.createElement("canvas");
    c.width = 8;
    c.height = 512;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#f3f4f6");
    grad.addColorStop(0.55, "#eceef1");
    grad.addColorStop(1, "#e2e5ea");
    g.fillStyle = grad;
    g.fillRect(0, 0, 8, 512);
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    scene.background = tex;
    return () => {
      scene.background = null;
      tex.dispose();
    };
  }, [get]);
  return null;
}

function Environment() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.85;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [get]);
  return null;
}

function contactTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(21,23,28,0.55)");
  grad.addColorStop(0.5, "rgba(21,23,28,0.18)");
  grad.addColorStop(1, "rgba(21,23,28,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

/**
 * Sits the product on the floor, centres it, points the camera from the
 * requested angle at a distance that fits it, and sizes the shadows.
 */
function Framer({ angle, children }: { angle: StudioAngle; children: ReactNode }) {
  const group = useRef<Group>(null);
  const light = useRef<DirectionalLight>(null);
  const get = useThree((s) => s.get);
  const [footprint, setFootprint] = useState<[number, number] | null>(null);
  const contact = useMemo(() => contactTexture(), []);

  useLayoutEffect(() => {
    const g = group.current;
    if (!g) return;
    g.traverse((o) => {
      if (o instanceof Mesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    const box = new Box3().setFromObject(g);
    const center = box.getCenter(new Vector3());
    g.position.set(-center.x, -box.min.y, -center.z);
    const size = box.getSize(new Vector3());
    const radius = size.length() / 2;
    const target = new Vector3(0, size.y / 2, 0);

    const az = MathUtils.degToRad(angle.azimuth);
    const el = MathUtils.degToRad(angle.elevation);
    const dist = (radius / Math.sin(MathUtils.degToRad(FOV / 2))) * (angle.zoom ?? 1) * 1.08;
    const { camera, invalidate } = get();
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, target.y + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(target);
    camera.updateProjectionMatrix();

    const l = light.current;
    if (l) {
      const s = radius * 1.6;
      Object.assign(l.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.1, far: radius * 12 });
      l.position.set(-radius * 1.2, radius * 3.2, radius * 1.8);
      l.shadow.camera.updateProjectionMatrix();
    }
    setFootprint([size.x, size.z]);
    invalidate();
  }, [angle, get]);

  // Render twice after framing, then tell the capture script.
  useEffect(() => {
    if (!footprint) return;
    const { invalidate } = get();
    let n = 0;
    const tick = () => {
      invalidate();
      if (++n < 4) requestAnimationFrame(tick);
      else setTimeout(markReady, 150);
    };
    requestAnimationFrame(tick);
  }, [footprint, get]);

  return (
    <>
      <directionalLight
        ref={light}
        castShadow
        intensity={2.4}
        shadow-mapSize={[2048, 2048]}
        shadow-radius={18}
        shadow-blurSamples={24}
        shadow-bias={-0.0005}
      />
      <group ref={group}>{children}</group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.16} />
      </mesh>
      {footprint && (
        <mesh rotation-x={-Math.PI / 2} position-y={0.002} scale={[footprint[0] * 1.15 + 0.4, footprint[1] * 1.15 + 0.4, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={contact} transparent depthWrite={false} opacity={0.85} />
        </mesh>
      )}
    </>
  );
}

function ProductShot({ id, angleIndex }: { id: string; angleIndex: number }) {
  const item = studioItems.find((i) => i.id === id);
  if (!item) return <p>Unknown item: {id}</p>;
  const angle = item.angles[angleIndex] ?? item.angles[0];
  return (
    <div id="shot" style={{ width: SIZE, height: SIZE }}>
      <Canvas
        dpr={1}
        frameloop="demand"
        shadows={{ type: VSMShadowMap }}
        camera={{ fov: FOV, near: 0.05, far: 200 }}
        gl={{ antialias: true, preserveDrawingBuffer: true, toneMapping: NeutralToneMapping, toneMappingExposure: 1 }}
      >
        <Backdrop />
        <Environment />
        <ambientLight intensity={0.3} />
        <directionalLight position={[6, 3, -5]} intensity={0.9} color="#dfe5ff" />
        <directionalLight position={[0, 2, 8]} intensity={0.35} />
        <Framer angle={angle}>{item.render()}</Framer>
      </Canvas>
    </div>
  );
}

function HeroShot() {
  const [motion] = useState(() => new HeroMotion());
  return (
    <div id="shot" style={{ width: 1280, height: 1600 }}>
      <HeroCanvas
        motion={motion}
        capture
        onReady={() => {
          setTimeout(() => {
            motion.setDragTarget(0);
            setTimeout(markReady, 600);
          }, 1000);
        }}
      />
    </div>
  );
}

/**
 * Development studio. `?item=<slug>&angle=<n>` renders one product shot;
 * `?item=hero` renders the hero fallback; no query lists every item as JSON.
 */
export default function Studio() {
  const [params] = useState(() => new URLSearchParams(window.location.search));
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  const item = params.get("item");
  if (!item) {
    return (
      <pre id="studio-items" style={{ padding: 24 }}>
        {JSON.stringify(studioItems.map((i) => ({ id: i.id, angles: i.angles.length })), null, 2)}
      </pre>
    );
  }
  if (!fontsReady) return null;
  return item === "hero" ? <HeroShot /> : <ProductShot id={item} angleIndex={Number(params.get("angle") ?? 0)} />;
}
