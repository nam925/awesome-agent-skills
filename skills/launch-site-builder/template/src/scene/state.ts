// Pure functions of the fractional chapter value c: layout, camera curve and the
// data packet. The same c always gives the same result (forward, backward, after
// reload). Screen and full world state live in world-state.ts (3D chunk only).

import { ACCOUNTS, CAMERA_KEYS, mobilePose, type CameraPose, type Vec3 } from '../content/chapters';
import { clamp01 } from '../motion/glow';

export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export interface Framing {
  /** Lens shift Y (NDC) that centres the cube in the free band above the copy. */
  shiftY: number;
  /** Camera distance that makes the cube fit that band. */
  distance: number;
}

export interface Layout {
  /** Fraction of the tilt chapter's c-range taken by the pinned beats (0–1]. */
  tiltBeatFraction: number;
  mobile: boolean;
  /** Measured framing for the front-facing shots (chapter 0 and 7). */
  framing?: Partial<Record<number, Framing>>;
  /** Cached poses/positions, built by prepareLayout(). */
  poses?: CameraPose[];
  positions?: number[];
}

/** c-position of every camera key, given the measured tilt beat fraction. */
export function keyPositions(layout: Layout): number[] {
  return CAMERA_KEYS.map((k) => (k.beat === undefined ? k.chapter + (k.at ?? 0) : k.chapter + k.beat * layout.tiltBeatFraction));
}

/** Builds (and caches on the layout) the camera pose for every key. */
export function prepareLayout(layout: Layout): Layout {
  layout.positions = keyPositions(layout);
  layout.poses = CAMERA_KEYS.map((k) => {
    const pose = layout.mobile ? mobilePose(k) : k.desktop;
    const fr = layout.framing?.[k.chapter];
    if (!fr || k.beat !== undefined || k.at !== undefined) return pose;
    const dir = [pose.position[0] - pose.target[0], pose.position[1] - pose.target[1], pose.position[2] - pose.target[2]];
    const len = Math.hypot(dir[0], dir[1], dir[2]);
    const position: Vec3 = [
      pose.target[0] + (dir[0] / len) * fr.distance,
      pose.target[1] + (dir[1] / len) * fr.distance,
      pose.target[2] + (dir[2] / len) * fr.distance,
    ];
    return { ...pose, position, shift: [pose.shift[0], fr.shiftY] as const };
  });
  return layout;
}

/**
 * Framing that puts the cube in the free band [topPx, freeTopPx] of the viewport
 * (between the header and the copy), sized to fill about 62% of the band and capped
 * so it never gets huge. The cube is the page's memorable thing (SPEC 5.3), so it
 * takes as much of the band as it can.
 */
export function framingFor(
  freeTopPx: number,
  viewportH: number,
  fovDeg: number,
  cubeSize: number,
  topPx = 0,
  minBandFrac = 0.18,
): Framing {
  const minBand = viewportH * minBandFrac;
  const free = freeTopPx - topPx;
  const band = Math.max(free, minBand);
  // When the copy has risen above the minimum band, keep the cube's size and let
  // it ride up with the page (partly off the top) instead of sitting on the text.
  const centerPx = free >= minBand ? topPx + band * 0.5 : freeTopPx - minBand * 0.48;
  const shiftY = 1 - (2 * centerPx) / viewportH;
  const targetPx = Math.min(band * 0.62, viewportH * 0.3);
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  // Apparent height of the cube plus a little of the base and glow.
  const distance = (cubeSize * 1.3 * viewportH) / (2 * tanHalf * targetPx);
  return { shiftY, distance: Math.min(Math.max(distance, 0.32), 1.6) };
}

/** Tilt beat progress b (0..1 during the pinned range; may go outside). */
export function tiltBeat(c: number, layout: Layout) {
  return (c - 1) / layout.tiltBeatFraction;
}

/** Flattens a pose into one vector: position(3), target(3), fov, shift(2). */
const poseVec = (p: CameraPose) => [...p.position, ...p.target, p.fov, p.shift[0], p.shift[1]];

/**
 * Non-uniform cubic Hermite through the camera keys, parameterised by the scroll
 * value c itself. Tangents are Catmull-Rom finite differences in c-space, so the
 * camera's velocity is continuous across every key (no kinks or speed jumps),
 * and zero at the first and last key so the journey eases in and out.
 */
export function cameraAt(c: number, layout: Layout): CameraPose {
  if (!layout.poses || !layout.positions) prepareLayout(layout);
  const poses = layout.poses!;
  const xs = layout.positions!;
  const n = poses.length;
  if (c <= xs[0]) return poses[0];
  if (c >= xs[n - 1]) return poses[n - 1];
  let i = 0;
  while (i < n - 2 && c > xs[i + 1]) i++;
  const h = xs[i + 1] - xs[i];
  const t = clamp01((c - xs[i]) / h);
  const v0 = poseVec(poses[i]);
  const v1 = poseVec(poses[i + 1]);
  const vPrev = i > 0 ? poseVec(poses[i - 1]) : null;
  const vNext = i + 2 < n ? poseVec(poses[i + 2]) : null;
  const t2 = t * t;
  const t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + t;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;
  const out = v0.map((p0, k) => {
    const p1 = v1[k];
    const m0 = vPrev ? (p1 - vPrev[k]) / (xs[i + 1] - xs[i - 1]) : 0;
    const m1 = vNext ? (vNext[k] - p0) / (xs[i + 2] - xs[i]) : 0;
    return h00 * p0 + h10 * h * m0 + h01 * p1 + h11 * h * m1;
  });
  // Never let the curve dip the lens into the desk.
  out[1] = Math.max(out[1], 0.03);
  return {
    position: [out[0], out[1], out[2]],
    target: [out[3], out[4], out[5]],
    fov: out[6],
    shift: [out[7], out[8]],
  };
}

/** Data packet progress along the path (chapter 3). */
export const packetAt = (c: number) => clamp01((c - 2.7) / 0.9);

export { ACCOUNTS };
