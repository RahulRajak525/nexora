import { ExtrudeGeometry, Shape, ShapeGeometry } from "three";

/** Rounded rectangle centered on the origin, true circular corners. */
export function roundedRectShape(w: number, h: number, r: number) {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - rr);
  s.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  s.lineTo(x + rr, y + h);
  s.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + rr);
  s.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Flat rounded panel facing +z with 0–1 UVs, for screens and printed faces. */
export function roundedPanel(w: number, h: number, r: number, segments = 32) {
  const geo = new ShapeGeometry(roundedRectShape(w, h, r), segments);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Rounded slab with softened edges, centered, facing +z. Outer size is
 * exactly w × h; total depth is `depth + bevel * 2`.
 */
export function roundedSlab(w: number, h: number, r: number, depth: number, bevel: number, segments = 8) {
  const geo = new ExtrudeGeometry(roundedRectShape(w - bevel * 2, h - bevel * 2, Math.max(0.001, r - bevel)), {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segments,
    curveSegments: 40,
  });
  geo.center();
  return geo;
}

/** Extrude any outline with a soft bevel, centered. */
export function softExtrude(shape: Shape, depth: number, bevel: number, segments = 10) {
  const geo = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segments,
    curveSegments: 48,
  });
  geo.center();
  return geo;
}
