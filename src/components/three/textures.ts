import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

/**
 * Procedural textures for product screens and surfaces. Drawn with the
 * brand display font, repainted once web fonts are ready.
 */

type Painter = (g: CanvasRenderingContext2D, w: number, h: number, font: string) => void;

function fontFamily() {
  return getComputedStyle(document.documentElement).getPropertyValue("--font-sora").trim() || "system-ui, sans-serif";
}

export function paintedTexture(w: number, h: number, paint: Painter, anisotropy = 8) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  const font = fontFamily();
  paint(g, w, h, font);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  document.fonts?.ready.then(() => {
    g.clearRect(0, 0, w, h);
    paint(g, w, h, font);
    texture.needsUpdate = true;
  });
  return texture;
}

function blob(g: CanvasRenderingContext2D, w: number, h: number, x: number, y: number, r: number, color: string) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
}

/** Wallpaper palettes. Products vary; the studio lighting stays the same. */
export const WALLPAPERS = {
  aurora: {
    top: "#0b0f2a",
    bottom: "#06070b",
    blobs: ["rgba(59,85,255,0.85)", "rgba(124,77,255,0.7)", "rgba(143,162,255,0.28)"],
    ring: ["rgba(196,205,255,0.95)", "rgba(195,168,255,0.95)"],
  },
  dawn: {
    top: "#2a1020",
    bottom: "#0c0710",
    blobs: ["rgba(255,122,89,0.75)", "rgba(255,72,140,0.6)", "rgba(255,196,140,0.35)"],
    ring: ["rgba(255,226,210,0.95)", "rgba(255,190,214,0.95)"],
  },
  lagoon: {
    top: "#04202a",
    bottom: "#03080c",
    blobs: ["rgba(0,180,200,0.75)", "rgba(40,110,255,0.6)", "rgba(150,240,220,0.3)"],
    ring: ["rgba(200,246,250,0.95)", "rgba(180,210,255,0.95)"],
  },
  forest: {
    top: "#06180f",
    bottom: "#030806",
    blobs: ["rgba(40,190,120,0.7)", "rgba(20,120,160,0.55)", "rgba(200,240,170,0.28)"],
    ring: ["rgba(214,250,226,0.95)", "rgba(190,230,240,0.95)"],
  },
} as const;

export type WallpaperName = keyof typeof WALLPAPERS;

export function paintWallpaper(g: CanvasRenderingContext2D, w: number, h: number, name: WallpaperName) {
  const p = WALLPAPERS[name];
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, p.top);
  bg.addColorStop(1, p.bottom);
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "lighter";
  const s = Math.min(w, h);
  blob(g, w, h, w * 0.25, h * 0.68, s * 0.9, p.blobs[0]);
  blob(g, w, h, w * 0.85, h * 0.82, s * 0.75, p.blobs[1]);
  blob(g, w, h, w * 0.62, h * 0.46, s * 0.45, p.blobs[2]);
  g.globalCompositeOperation = "source-over";
}

/** Phone lock screen. */
export function phoneScreenTexture(wallpaper: WallpaperName = "aurora") {
  return paintedTexture(900, 1950, (g, w, h, font) => {
    paintWallpaper(g, w, h, wallpaper);
    const ring = g.createLinearGradient(w * 0.2, h * 0.58, w * 0.8, h * 0.82);
    ring.addColorStop(0, WALLPAPERS[wallpaper].ring[0]);
    ring.addColorStop(1, WALLPAPERS[wallpaper].ring[1]);
    g.lineWidth = 6;
    g.strokeStyle = ring;
    g.beginPath();
    g.arc(w / 2, h * 0.7, w * 0.25, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "rgba(243,244,246,0.94)";
    g.beginPath();
    g.arc(w / 2, h * 0.7, w * 0.075, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#000";
    g.beginPath();
    g.roundRect(w * 0.355, h * 0.022, w * 0.29, h * 0.03, h * 0.015);
    g.fill();
    g.textAlign = "center";
    g.fillStyle = "rgba(243,244,246,0.78)";
    g.font = `500 ${w * 0.052}px ${font}`;
    g.fillText("Tuesday 9 June", w / 2, h * 0.115);
    g.fillStyle = "rgba(250,250,251,0.97)";
    g.font = `600 ${w * 0.29}px ${font}`;
    g.fillText("9:41", w / 2, h * 0.235);
    g.fillStyle = "rgba(255,255,255,0.14)";
    for (const x of [w * 0.17, w * 0.83]) {
      g.beginPath();
      g.arc(x, h * 0.915, w * 0.075, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "rgba(255,255,255,0.82)";
    g.beginPath();
    g.roundRect(w * 0.34, h * 0.972, w * 0.32, h * 0.006, h * 0.003);
    g.fill();
  });
}

/** Laptop desktop: wallpaper with a dock. */
export function laptopScreenTexture(wallpaper: WallpaperName = "aurora") {
  return paintedTexture(1600, 1000, (g, w, h) => {
    paintWallpaper(g, w, h, wallpaper);
    g.fillStyle = "rgba(255,255,255,0.16)";
    g.beginPath();
    g.roundRect(w * 0.3, h * 0.9, w * 0.4, h * 0.065, h * 0.02);
    g.fill();
    for (let i = 0; i < 7; i++) {
      g.fillStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.12})`;
      g.beginPath();
      g.roundRect(w * 0.315 + i * w * 0.054, h * 0.907, h * 0.05, h * 0.05, h * 0.012);
      g.fill();
    }
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(0, 0, w, h * 0.028);
  });
}

/** Keyboard deck printed on the laptop base, in the body colour. */
export function keyboardTexture(body: string, keys: string) {
  return paintedTexture(1600, 1100, (g, w, h) => {
    g.fillStyle = body;
    g.fillRect(0, 0, w, h);
    const left = w * 0.1;
    const kbW = w * 0.8;
    const rows = [14, 14, 13, 12, 11];
    let y = h * 0.08;
    const keyH = h * 0.075;
    for (let r = 0; r < rows.length; r++) {
      const n = rows[r];
      const gap = w * 0.006;
      const kw = (kbW - gap * (n - 1)) / n;
      for (let i = 0; i < n; i++) {
        g.fillStyle = keys;
        g.beginPath();
        g.roundRect(left + i * (kw + gap), y, kw, keyH, h * 0.01);
        g.fill();
      }
      y += keyH + w * 0.006;
    }
    // Space row.
    g.beginPath();
    g.roundRect(left + kbW * 0.3, y, kbW * 0.4, keyH, h * 0.01);
    g.fill();
    // Trackpad.
    g.fillStyle = "rgba(0,0,0,0.06)";
    g.strokeStyle = "rgba(0,0,0,0.12)";
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(w * 0.32, h * 0.6, w * 0.36, h * 0.34, h * 0.03);
    g.fill();
    g.stroke();
  });
}

/** Television picture: a calm landscape at dusk. */
export function tvScreenTexture(wallpaper: WallpaperName = "lagoon") {
  return paintedTexture(1920, 1080, (g, w, h) => {
    paintWallpaper(g, w, h, wallpaper);
    const layers = [
      { y: 0.62, amp: 0.08, color: "rgba(10,14,30,0.65)" },
      { y: 0.72, amp: 0.06, color: "rgba(6,8,18,0.82)" },
      { y: 0.82, amp: 0.04, color: "rgba(3,4,10,0.95)" },
    ];
    for (const [i, l] of layers.entries()) {
      g.fillStyle = l.color;
      g.beginPath();
      g.moveTo(0, h);
      for (let x = 0; x <= w; x += 20) {
        const y = h * (l.y - l.amp * Math.sin((x / w) * Math.PI * (2 + i) + i * 1.7) * Math.cos((x / w) * 3.1 + i));
        g.lineTo(x, y);
      }
      g.lineTo(w, h);
      g.fill();
    }
    blob(g, w, h, w * 0.7, h * 0.3, h * 0.12, "rgba(255,255,255,0.8)");
  });
}

/** Smartwatch face: time, date and activity rings. */
export function watchFaceTexture(accent: string) {
  return paintedTexture(800, 1000, (g, w, h, font) => {
    g.fillStyle = "#000";
    g.fillRect(0, 0, w, h);
    g.textAlign = "center";
    g.fillStyle = "#f4f5f7";
    g.font = `600 ${w * 0.3}px ${font}`;
    g.fillText("10:09", w / 2, h * 0.42);
    g.fillStyle = accent;
    g.font = `500 ${w * 0.07}px ${font}`;
    g.fillText("TUE 9", w / 2, h * 0.17);
    const rings = [accent, "#7c4dff", "#17a36b"];
    rings.forEach((c, i) => {
      g.strokeStyle = "rgba(255,255,255,0.12)";
      g.lineWidth = w * 0.035;
      g.beginPath();
      g.arc(w / 2, h * 0.7, w * (0.2 - i * 0.055), 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = c;
      g.lineCap = "round";
      g.beginPath();
      g.arc(w / 2, h * 0.7, w * (0.2 - i * 0.055), -Math.PI / 2, -Math.PI / 2 + Math.PI * (1.6 - i * 0.35));
      g.stroke();
    });
  });
}

/** Smart display home screen: time, weather and room tiles. */
export function hubScreenTexture() {
  return paintedTexture(1600, 1000, (g, w, h, font) => {
    paintWallpaper(g, w, h, "aurora");
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f5f7";
    g.textAlign = "left";
    g.font = `600 ${h * 0.22}px ${font}`;
    g.fillText("7:30", w * 0.07, h * 0.36);
    g.font = `500 ${h * 0.06}px ${font}`;
    g.fillStyle = "rgba(244,245,247,0.75)";
    g.fillText("Light rain · 14°", w * 0.075, h * 0.47);
    const tiles = ["Living room", "Kitchen", "Front door"];
    tiles.forEach((t, i) => {
      const x = w * 0.07 + i * w * 0.29;
      g.fillStyle = "rgba(255,255,255,0.12)";
      g.beginPath();
      g.roundRect(x, h * 0.62, w * 0.26, h * 0.27, h * 0.04);
      g.fill();
      g.fillStyle = i === 0 ? "#8fa2ff" : "rgba(244,245,247,0.6)";
      g.beginPath();
      g.arc(x + w * 0.04, h * 0.7, h * 0.03, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#f4f5f7";
      g.font = `500 ${h * 0.05}px ${font}`;
      g.fillText(t, x + w * 0.025, h * 0.84);
    });
  });
}

/** Woven fabric: subtle noise tiled across speaker and hub covers. */
export function fabricTexture(color: string) {
  const t = paintedTexture(256, 256, (g, w, h) => {
    g.fillStyle = color;
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        const v = ((x * 7 + y * 13) % 17) / 17;
        g.fillStyle = `rgba(${v > 0.5 ? "255,255,255" : "0,0,0"},${0.05 + (v % 0.3) * 0.12})`;
        g.fillRect(x + ((y / 4) % 2), y, 3, 3);
      }
    }
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(6, 6);
  return t;
}
