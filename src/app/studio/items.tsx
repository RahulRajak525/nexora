"use client";

import type { ReactNode } from "react";
import { PhoneModel } from "@/components/hero/phone-model";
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
} from "@/components/three/products";

/** Camera direction in degrees. Azimuth 0 faces the front, positive turns right. */
export interface StudioAngle {
  azimuth: number;
  elevation: number;
  /** Framing multiplier: below 1 is closer. */
  zoom?: number;
}

export interface StudioItem {
  /** Product slug; images are written as <slug>-<n>.webp. */
  id: string;
  render: () => ReactNode;
  angles: StudioAngle[];
}

const FRONT: StudioAngle = { azimuth: -32, elevation: 10 };
const phoneAngles: StudioAngle[] = [FRONT, { azimuth: 155, elevation: 8 }];

export const studioItems: StudioItem[] = [
  { id: "pulse-7-smartphone", angles: phoneAngles, render: () => <PhoneModel finish={{ frame: "#5b616d", back: "#20242d", bump: "#262a33", lenses: 3, wallpaper: "aurora" }} /> },
  { id: "pulse-7-lite", angles: phoneAngles, render: () => <PhoneModel finish={{ frame: "#d8d4cc", back: "#e6e2da", bump: "#dcd7ce", lenses: 2, wallpaper: "dawn" }} /> },
  { id: "pulse-6a", angles: phoneAngles, render: () => <PhoneModel finish={{ frame: "#2a3fe0", back: "#3b55ff", bump: "#3049e8", lenses: 2, wallpaper: "lagoon" }} /> },

  { id: "vector-14-laptop", angles: [{ azimuth: -28, elevation: 18 }, { azimuth: 62, elevation: 8 }], render: () => <LaptopModel finish={{ body: "#c9cdd4", keys: "#2c3039", wallpaper: "aurora", size: 14 }} /> },
  { id: "vector-16-pro", angles: [{ azimuth: -28, elevation: 18 }, { azimuth: 62, elevation: 8 }], render: () => <LaptopModel finish={{ body: "#2e3138", keys: "#0e1014", wallpaper: "forest", size: 16 }} /> },
  { id: "vector-air-13", angles: [{ azimuth: -28, elevation: 18 }, { azimuth: 62, elevation: 8 }], render: () => <LaptopModel finish={{ body: "#d9c9a8", keys: "#3a3226", wallpaper: "dawn", size: 13 }} /> },

  { id: "aura-pro-headphones", angles: [{ azimuth: -30, elevation: 8 }, { azimuth: 75, elevation: 6 }], render: () => <HeadphonesModel finish={{ shell: "#2c3039", cushion: "#3a3f49", accent: "#9aa0ac" }} /> },
  { id: "aura-studio", angles: [{ azimuth: -30, elevation: 8 }, { azimuth: 75, elevation: 6 }], render: () => <HeadphonesModel finish={{ shell: "#ece8e0", cushion: "#d8d1c4", accent: "#b8a27a" }} /> },
  { id: "drift-earbuds", angles: [{ azimuth: -18, elevation: 18 }, { azimuth: 20, elevation: 52, zoom: 0.95 }], render: () => <EarbudsModel finish={{ shell: "#f4f5f7", tip: "#d3d7df" }} /> },

  { id: "orbit-watch", angles: [{ azimuth: -26, elevation: 6 }, { azimuth: 70, elevation: 6 }], render: () => <WatchModel finish={{ case: "#a8adb6", band: "#2c3039", accent: "#8fa2ff" }} /> },
  { id: "orbit-active", angles: [{ azimuth: -26, elevation: 6 }, { azimuth: 70, elevation: 6 }], render: () => <WatchModel finish={{ case: "#3a3f49", band: "#3b55ff", accent: "#7fd1b0" }} /> },

  { id: "vista-oled-65", angles: [{ azimuth: -24, elevation: 6 }, { azimuth: 68, elevation: 6 }], render: () => <TvModel finish={{ frame: "#2c3039", stand: "pedestal", wallpaper: "lagoon" }} /> },
  { id: "vista-qled-55", angles: [{ azimuth: -24, elevation: 6 }, { azimuth: 68, elevation: 6 }], render: () => <TvModel finish={{ frame: "#4d5361", stand: "feet", wallpaper: "dawn" }} /> },

  { id: "halo-smart-speaker", angles: [{ azimuth: -20, elevation: 10 }, { azimuth: 10, elevation: 48 }], render: () => <SpeakerModel finish={{ fabric: "#3a3e47", trim: "#1d2027", form: "tower" }} /> },
  { id: "halo-mini", angles: [{ azimuth: -20, elevation: 12 }, { azimuth: 10, elevation: 50 }], render: () => <SpeakerModel finish={{ fabric: "#cbbfa8", trim: "#e8e2d4", form: "mini" }} /> },
  { id: "aurelle-stage-soundbar", angles: [{ azimuth: -24, elevation: 14 }, { azimuth: 8, elevation: 55 }], render: () => <SpeakerModel finish={{ fabric: "#2c3039", trim: "#15171c", form: "bar" }} /> },

  { id: "vanta-controller", angles: [{ azimuth: -10, elevation: 48 }, { azimuth: 0, elevation: 14 }], render: () => <ControllerModel finish={{ body: "#1d2027", detail: "#2c3039", accent: "#5f78ff" }} /> },
  { id: "vanta-pro-headset", angles: [{ azimuth: -30, elevation: 8 }, { azimuth: -75, elevation: 6 }], render: () => <HeadphonesModel finish={{ shell: "#15171c", cushion: "#2c3039", accent: "#5f78ff", mic: true }} /> },
  { id: "vanta-glide-mouse", angles: [{ azimuth: -38, elevation: 26 }, { azimuth: -90, elevation: 10 }], render: () => <MouseModel finish={{ shell: "#1d2027", accent: "#7c4dff" }} /> },

  { id: "halo-hub-display", angles: [{ azimuth: -26, elevation: 10 }, { azimuth: 62, elevation: 8 }], render: () => <SmartDisplayModel finish={{ fabric: "#d6d2ca", frame: "#eceae6" }} /> },
  { id: "sentry-cam", angles: [{ azimuth: -26, elevation: 8 }, { azimuth: 70, elevation: 8 }], render: () => <SecurityCameraModel finish={{ shell: "#f2f3f5", accent: "#3ccf91" }} /> },
];
