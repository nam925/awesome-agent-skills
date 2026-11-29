// Glow value -> colour, interpolated in OKLab so the amber middle never goes muddy.
import { GLOW_KEYS, GLOW_STOPS } from '../content/chapters';
import { monotone } from './spline';

export type RGB = [number, number, number]; // sRGB 0..1

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function hexToRgb(hex: string): RGB {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function srgbToLinear(rgb: RGB): RGB {
  return [toLinear(rgb[0]), toLinear(rgb[1]), toLinear(rgb[2])];
}

function linearToOklab([r, g, b]: RGB): RGB {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToLinear([L, a, b]: RGB): RGB {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const STOPS_LAB = GLOW_STOPS.map((s) => ({ at: s.at, lab: linearToOklab(srgbToLinear(hexToRgb(s.hex))) }));
const STOP_AT = STOPS_LAB.map((s) => s.at);
// One C1 curve per OKLab channel through the four stops: the colour passes
// through each stop exactly, with no visible change of speed at the stops.
const LAB_CURVES = [0, 1, 2].map((k) => monotone(STOP_AT, STOPS_LAB.map((s) => s.lab[k])));

/** Linear-light RGB for a glow value (for shaders). */
export function glowLinear(glow: number, out: RGB = [0, 0, 0]): RGB {
  const g = clamp01(glow);
  const lin = oklabToLinear([LAB_CURVES[0](g), LAB_CURVES[1](g), LAB_CURVES[2](g)]);
  out[0] = Math.max(0, lin[0]);
  out[1] = Math.max(0, lin[1]);
  out[2] = Math.max(0, lin[2]);
  return out;
}

/** sRGB 0..255 for a glow value (for CSS). */
export function glowSrgb255(glow: number): [number, number, number] {
  const lin = glowLinear(glow);
  return [0, 1, 2].map((i) => Math.round(clamp01(toSrgb(lin[i])) * 255)) as [number, number, number];
}

export function glowCss(glow: number): string {
  const [r, g, b] = glowSrgb255(glow);
  return `rgb(${r} ${g} ${b})`;
}

const GLOW_CURVE = monotone(
  GLOW_KEYS.map((k) => k[0]),
  GLOW_KEYS.map((k) => k[1]),
);

/** Glow value at fractional chapter c: a C1 monotone curve through GLOW_KEYS, so the colour never jumps or changes speed abruptly. */
export function glowAt(c: number): number {
  return clamp01(GLOW_CURVE(c));
}

/** Plain-language state for a glow value (so meaning never relies on colour). */
export function glowLabel(glow: number): string {
  if (glow < 0.3) return 'Plenty';
  if (glow < 0.75) return 'Pace yourself';
  return 'Running out';
}
