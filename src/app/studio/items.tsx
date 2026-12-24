"use client";

import type { ReactNode } from "react";
import { PhoneModel, type PhoneFinish } from "@/components/hero/phone-model";
import {
  ControllerModel,
  EarbudsModel,
  HeadphonesModel,
  LaptopModel,
  MouseModel,
  SecurityCameraModel,
  SmartDisplayModel,
  SpeakerModel,
  TvModel,
  WatchModel,
  type HeadphoneFinish,
  type LaptopFinish,
  type SpeakerFinish,
  type WatchFinish,
} from "@/components/three/products";

/** Camera direction in degrees. Azimuth 0 faces the front, positive turns right. */
export interface StudioAngle {
  azimuth: number;
  elevation: number;
  /** Framing multiplier: below 1 is closer. */
  zoom?: number;
  /** Aim point offset from the product centre, as fractions of its size [x, y, z]. */
  focus?: [number, number, number];
}

type Render = () => ReactNode;

export interface StudioItem {
  /** Product slug; images are written as <slug>-<n>.webp. */
  id: string;
  render: Render;
  /**
   * Gallery views, in order. The first two also appear on product cards,
   * so keep them the hero three-quarter and its strongest alternative.
   */
  angles: StudioAngle[];
  /** Also render this angle on a transparent background, for dark banners. */
  cutout?: number;
  /**
   * Other colour finishes, keyed by the variant colour slug ("sage", "carbon").
   * Each renders every angle as <slug>--<key>-<n>.webp for the variant gallery.
   */
  finishes?: Record<string, Render>;
}

/** Multi-product composition for editorial imagery. */
export interface StudioScene {
  id: string;
  size: [width: number, height: number];
  angle: StudioAngle;
  render: () => ReactNode;
}

const FRONT: StudioAngle = { azimuth: -32, elevation: 10 };

/* Angle sets per product family: hero, alternative, straight-on, detail. */
const angles = {
  phone: [FRONT, { azimuth: 155, elevation: 8 }, { azimuth: 0, elevation: 3 }, { azimuth: 200, elevation: 14, zoom: 0.5, focus: [0, 0.27, 0] }],
  laptop: [{ azimuth: -28, elevation: 18 }, { azimuth: 62, elevation: 8 }, { azimuth: 155, elevation: 18 }, { azimuth: -18, elevation: 46, zoom: 0.55, focus: [0, -0.3, 0.18] }],
  headphones: [{ azimuth: -30, elevation: 8 }, { azimuth: 75, elevation: 6 }, { azimuth: 0, elevation: 4 }, { azimuth: -78, elevation: 10, zoom: 0.55, focus: [-0.32, -0.18, 0] }],
  headset: [{ azimuth: -30, elevation: 8 }, { azimuth: -75, elevation: 6 }, { azimuth: 0, elevation: 4 }, { azimuth: -40, elevation: 16, zoom: 0.55, focus: [-0.2, -0.25, 0.2] }],
  earbuds: [{ azimuth: -18, elevation: 18 }, { azimuth: 20, elevation: 52, zoom: 0.95 }, { azimuth: 62, elevation: 22 }, { azimuth: -4, elevation: 30, zoom: 0.55, focus: [0, 0.1, 0.25] }],
  watch: [{ azimuth: -26, elevation: 6 }, { azimuth: 70, elevation: 6 }, { azimuth: 0, elevation: 8 }, { azimuth: 38, elevation: 10, zoom: 0.5, focus: [0.12, 0.05, 0] }],
  tv: [{ azimuth: -24, elevation: 6 }, { azimuth: 68, elevation: 6 }, { azimuth: 0, elevation: 3 }, { azimuth: 62, elevation: 10, zoom: 0.5, focus: [0.36, -0.28, 0] }],
  speaker: [{ azimuth: -20, elevation: 10 }, { azimuth: 10, elevation: 48 }, { azimuth: 35, elevation: 6 }, { azimuth: -12, elevation: 58, zoom: 0.6, focus: [0, 0.35, 0] }],
  mini: [{ azimuth: -20, elevation: 12 }, { azimuth: 10, elevation: 50 }, { azimuth: 35, elevation: 8 }, { azimuth: -12, elevation: 60, zoom: 0.62, focus: [0, 0.3, 0] }],
  soundbar: [{ azimuth: -24, elevation: 14 }, { azimuth: 8, elevation: 55 }, { azimuth: 0, elevation: 24, zoom: 0.74 }, { azimuth: -40, elevation: 18, zoom: 0.5, focus: [-0.3, 0, 0] }],
  controller: [{ azimuth: -10, elevation: 48 }, { azimuth: 0, elevation: 14 }, { azimuth: 0, elevation: 82 }, { azimuth: 28, elevation: 24, zoom: 0.58, focus: [0.2, 0, 0.1] }],
  mouse: [{ azimuth: -38, elevation: 26 }, { azimuth: -90, elevation: 10 }, { azimuth: 0, elevation: 80 }, { azimuth: 150, elevation: 18 }],
  hub: [{ azimuth: -26, elevation: 10 }, { azimuth: 62, elevation: 8 }, { azimuth: 30, elevation: 22 }, { azimuth: 150, elevation: 12 }],
  camera: [{ azimuth: -26, elevation: 8 }, { azimuth: 70, elevation: 8 }, { azimuth: 0, elevation: 4 }, { azimuth: -50, elevation: 26, zoom: 0.6, focus: [0, 0.15, 0.1] }],
} satisfies Record<string, StudioAngle[]>;

function phone(finish: PhoneFinish): Render {
  return function PhoneShot() {
    return <PhoneModel finish={finish} />;
  };
}
function laptop(finish: LaptopFinish): Render {
  return function LaptopShot() {
    return <LaptopModel finish={finish} />;
  };
}
function headphones(finish: HeadphoneFinish): Render {
  return function HeadphonesShot() {
    return <HeadphonesModel finish={finish} />;
  };
}
function watch(finish: WatchFinish): Render {
  return function WatchShot() {
    return <WatchModel finish={finish} />;
  };
}
function speaker(finish: SpeakerFinish): Render {
  return function SpeakerShot() {
    return <SpeakerModel finish={finish} />;
  };
}

export const studioItems: StudioItem[] = [
  { id: "pulse-7-smartphone", angles: angles.phone, render: phone({ frame: "#5b616d", back: "#20242d", bump: "#262a33", lenses: 3, wallpaper: "aurora" }) },
  {
    id: "pulse-7-lite",
    angles: angles.phone,
    render: phone({ frame: "#d8d4cc", back: "#e6e2da", bump: "#dcd7ce", lenses: 2, wallpaper: "dawn" }),
    finishes: { sage: phone({ frame: "#a9b8ab", back: "#9fb3a3", bump: "#96aa9a", lenses: 2, wallpaper: "lagoon" }) },
  },
  {
    id: "pulse-6a",
    angles: angles.phone,
    render: phone({ frame: "#2a3fe0", back: "#3b55ff", bump: "#3049e8", lenses: 2, wallpaper: "lagoon" }),
    finishes: { graphite: phone({ frame: "#4a505b", back: "#2c3039", bump: "#30343d", lenses: 2, wallpaper: "aurora" }) },
  },

  { id: "vector-14-laptop", angles: angles.laptop, render: laptop({ body: "#c9cdd4", keys: "#2c3039", wallpaper: "aurora", size: 14 }) },
  { id: "vector-16-pro", angles: angles.laptop, render: laptop({ body: "#2e3138", keys: "#0e1014", wallpaper: "forest", size: 16 }) },
  {
    id: "vector-air-13",
    angles: angles.laptop,
    render: laptop({ body: "#d9c9a8", keys: "#3a3226", wallpaper: "dawn", size: 13 }),
    finishes: { silver: laptop({ body: "#c9cdd4", keys: "#2c3039", wallpaper: "lagoon", size: 13 }) },
  },

  {
    id: "aura-pro-headphones",
    cutout: 0,
    angles: angles.headphones,
    render: headphones({ shell: "#2c3039", cushion: "#3a3f49", accent: "#9aa0ac" }),
    finishes: { porcelain: headphones({ shell: "#e8eaee", cushion: "#d4d8df", accent: "#9aa0ac" }) },
  },
  { id: "aura-studio", angles: angles.headphones, render: headphones({ shell: "#ece8e0", cushion: "#d8d1c4", accent: "#b8a27a" }) },
  {
    id: "drift-earbuds",
    cutout: 0,
    angles: angles.earbuds,
    render: () => <EarbudsModel finish={{ shell: "#f4f5f7", tip: "#d3d7df" }} />,
    finishes: { carbon: () => <EarbudsModel finish={{ shell: "#22252c", tip: "#3a3f49" }} /> },
  },

  { id: "orbit-watch", angles: angles.watch, render: watch({ case: "#a8adb6", band: "#2c3039", accent: "#8fa2ff" }) },
  {
    id: "orbit-active",
    angles: angles.watch,
    render: watch({ case: "#3a3f49", band: "#3b55ff", accent: "#7fd1b0" }),
    finishes: { mint: watch({ case: "#3a3f49", band: "#7fd1b0", accent: "#3b55ff" }) },
  },

  { id: "vista-oled-65", angles: angles.tv, render: () => <TvModel finish={{ frame: "#2c3039", stand: "pedestal", wallpaper: "lagoon" }} /> },
  { id: "vista-qled-55", angles: angles.tv, render: () => <TvModel finish={{ frame: "#4d5361", stand: "feet", wallpaper: "dawn" }} /> },

  {
    id: "halo-smart-speaker",
    angles: angles.speaker,
    render: speaker({ fabric: "#3a3e47", trim: "#1d2027", form: "tower" }),
    finishes: { chalk: speaker({ fabric: "#e3ded4", trim: "#f2efe8", form: "tower" }) },
  },
  {
    id: "halo-mini",
    angles: angles.mini,
    render: speaker({ fabric: "#cbbfa8", trim: "#e8e2d4", form: "mini" }),
    finishes: { charcoal: speaker({ fabric: "#3a3e47", trim: "#1d2027", form: "mini" }) },
  },
  { id: "aurelle-stage-soundbar", angles: angles.soundbar, render: speaker({ fabric: "#2c3039", trim: "#15171c", form: "bar" }) },

  {
    id: "vanta-controller",
    angles: angles.controller,
    render: () => <ControllerModel finish={{ body: "#1d2027", detail: "#2c3039", accent: "#5f78ff" }} />,
    finishes: { porcelain: () => <ControllerModel finish={{ body: "#e8eaee", detail: "#cfd3da", accent: "#5f78ff" }} /> },
  },
  { id: "vanta-pro-headset", angles: angles.headset, render: headphones({ shell: "#15171c", cushion: "#2c3039", accent: "#5f78ff", mic: true }) },
  { id: "vanta-glide-mouse", angles: angles.mouse, render: () => <MouseModel finish={{ shell: "#1d2027", accent: "#7c4dff" }} /> },

  { id: "halo-hub-display", angles: angles.hub, render: () => <SmartDisplayModel finish={{ fabric: "#d6d2ca", frame: "#eceae6" }} /> },
  { id: "sentry-cam", angles: angles.camera, render: () => <SecurityCameraModel finish={{ shell: "#f2f3f5", accent: "#3ccf91" }} /> },
];

/*
 * Scenes. Models share one unit scale (laptop width ≈ 31 cm), so smaller
 * products are scaled down and lifted so they rest on the floor.
 */
export const studioScenes: StudioScene[] = [
  {
    id: "brand-desk",
    size: [1600, 1200],
    angle: { azimuth: -16, elevation: 26, zoom: 0.68 },
    render: () => (
      <group>
        <LaptopModel finish={{ body: "#c9cdd4", keys: "#2c3039", wallpaper: "aurora", size: 14 }} />
        <group position={[2.55, 0.62 * 0.85, 0.15]} rotation-y={-0.55} scale={0.85}>
          <HeadphonesModel finish={{ shell: "#2c3039", cushion: "#3a3f49", accent: "#9aa0ac" }} />
        </group>
        <group position={[-2.45, 0.09 * 0.52, 0.95]} rotation={[-Math.PI / 2, 0, 0.35]} scale={0.52}>
          <PhoneModel finish={{ frame: "#5b616d", back: "#20242d", bump: "#262a33", lenses: 3, wallpaper: "aurora" }} />
        </group>
        <group position={[2.05, 0.55, 1.35]} rotation-y={-0.35} scale={0.4}>
          <WatchModel finish={{ case: "#a8adb6", band: "#2c3039", accent: "#8fa2ff" }} />
        </group>
      </group>
    ),
  },
  {
    id: "brand-sound",
    size: [1200, 1500],
    angle: { azimuth: -14, elevation: 12, zoom: 0.9 },
    render: () => (
      <group>
        <SpeakerModel finish={{ fabric: "#3a3e47", trim: "#1d2027", form: "tower" }} />
        <group position={[-1.35, 0, 0.9]} scale={0.85}>
          <SpeakerModel finish={{ fabric: "#cbbfa8", trim: "#e8e2d4", form: "mini" }} />
        </group>
        <group position={[1.4, 0.62 * 0.7, 0.95]} rotation-y={-0.7} scale={0.7}>
          <HeadphonesModel finish={{ shell: "#ece8e0", cushion: "#d8d1c4", accent: "#b8a27a" }} />
        </group>
      </group>
    ),
  },
];
