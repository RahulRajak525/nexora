/**
 * Mutable state shared between the DOM (pointer, scroll, drag) and the
 * 3D scene, read every frame. A plain class avoids React re-renders;
 * writes go through methods so ownership stays explicit.
 */
export class HeroMotion {
  /** Pointer position over the hero, -1 to 1 on each axis. */
  readonly pointer = { x: 0, y: 0 };
  /** Scroll progress through the hero, 0 to 1. */
  scroll = 0;
  /** Extra yaw in radians applied at full scroll progress. */
  scrollYaw = 0;
  /** Yaw requested by drag. Returns to 0 on release. */
  dragTarget = 0;
  private requestFrame?: () => void;

  setPointer(x: number, y: number) {
    this.pointer.x = x;
    this.pointer.y = y;
  }
  setScroll(progress: number) {
    this.scroll = progress;
  }
  setScrollYaw(yaw: number) {
    this.scrollYaw = yaw;
  }
  setDragTarget(yaw: number) {
    this.dragTarget = Math.max(-Math.PI, Math.min(Math.PI, yaw));
    this.requestFrame?.();
  }
  /** The scene registers how to request a frame when rendering on demand. */
  setFrameRequester(fn?: () => void) {
    this.requestFrame = fn;
  }
}

/** Resting pose: a three-quarter view that shows the screen and frame edge. */
export const REST_POSE = { yaw: -0.5, pitch: 0.06, roll: -0.05 } as const;
