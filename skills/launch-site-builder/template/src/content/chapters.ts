// Single source of truth for the scroll story (SPEC 1.3, 3.4, 4.3).
// Units: metres. The cube's body centre sits at y = CUBE_CENTER_Y.

export type ChapterId = 'wake' | 'tilt' | 'glow' | 'path' | 'sources' | 'team' | 'trust' | 'specs' | 'faq' | 'waitlist';
export type CopySide = 'left' | 'right' | 'center';
export type Vec3 = readonly [number, number, number];

export interface Chapter {
  id: ChapterId;
  /** Section height in viewport heights (dwell). Tilt is pinned instead. */
  scrollWeight: number;
  copySide: CopySide;
}

export const CHAPTERS: readonly Chapter[] = [
  { id: 'wake', scrollWeight: 1.0, copySide: 'center' },
  { id: 'tilt', scrollWeight: 3.0, copySide: 'left' },
  { id: 'glow', scrollWeight: 1.5, copySide: 'right' },
  { id: 'path', scrollWeight: 2.0, copySide: 'left' },
  { id: 'sources', scrollWeight: 1.6, copySide: 'right' },
  { id: 'team', scrollWeight: 1.2, copySide: 'left' },
  { id: 'trust', scrollWeight: 1.0, copySide: 'right' },
  { id: 'specs', scrollWeight: 1.0, copySide: 'left' },
  { id: 'faq', scrollWeight: 1.2, copySide: 'right' },
  { id: 'waitlist', scrollWeight: 1.0, copySide: 'center' },
];

export const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

export const CUBE_SIZE = 0.058;
export const BASE_HEIGHT = 0.008;
export const CUBE_CENTER_Y = BASE_HEIGHT + CUBE_SIZE / 2;

export interface CameraPose {
  position: Vec3;
  target: Vec3;
  fov: number;
  /** Lens shift in NDC units. +x moves the subject right, +y moves it up. */
  shift: readonly [number, number];
}

export interface CameraKey {
  /** Chapter index this key belongs to. */
  chapter: number;
  /** For the tilt chapter: position within the pinned beat range (0–1). */
  beat?: number;
  /** In-between key: offset from the chapter value (e.g. 0.5 = halfway to the next chapter). */
  at?: number;
  desktop: CameraPose;
  /** Optional explicit portrait/mobile pose. Derived from desktop when absent. */
  mobile?: Partial<CameraPose>;
}

const T: Vec3 = [0, CUBE_CENTER_Y, 0];

export const CAMERA_KEYS: readonly CameraKey[] = [
  // 0 wake: low front three-quarter, cube high in the frame, headline below.
  { chapter: 0, desktop: { position: [0.3, 0.085, 0.86], target: T, fov: 22, shift: [0, 0.4] } },
  // 1 tilt: orbit left side -> front -> right side, close. Copy on the left.
  { chapter: 1, beat: 1 / 6, desktop: { position: [-0.36, 0.11, 0.26], target: T, fov: 24, shift: [0.42, 0.02] } },
  { chapter: 1, beat: 3 / 6, desktop: { position: [0.0, 0.1, 0.46], target: T, fov: 24, shift: [0.42, 0.02] } },
  { chapter: 1, beat: 5 / 6, desktop: { position: [0.36, 0.11, 0.26], target: T, fov: 24, shift: [0.42, 0.02] } },
  // 2 glow: 45 degrees overhead so the pool of light on the desk reads. Copy right.
  { chapter: 2, desktop: { position: [0.02, 0.44, 0.44], target: [0, 0.012, 0], fov: 28, shift: [-0.4, 0] } },
  // 3 path: wide shot, stations float on the desk to the left of the cube.
  { chapter: 3, desktop: { position: [-0.22, 0.86, 1.6], target: [-0.32, 0.0, -0.03], fov: 30, shift: [0.44, 0.04] } },
  // 4 sources: close front-left three-quarter, cube on the left third, copy right.
  { chapter: 4, desktop: { position: [-0.2, 0.15, 0.4], target: T, fov: 24, shift: [-0.4, 0.02] } },
  // 4.5 in-between: rise over the desk so the pull-back to the office reads as one move.
  { chapter: 4, at: 0.55, desktop: { position: [-0.05, 0.62, 1.35], target: [0, 0.02, 0.1], fov: 30, shift: [0, 0.1] } },
  // 5 team: wide over the whole office, rows of cubes at every level, hero desk far back.
  { chapter: 5, desktop: { position: [0.6, 2.7, 8.6], target: [0.1, -0.25, 2.6], fov: 42, shift: [0.34, 0.04] }, mobile: { position: [0, 3.4, 10.4], target: [0, -0.3, 2.8], fov: 54, shift: [0, 0.3] } },
  // 6 trust: cube turns its back plate towards the camera. Copy right. Pulled back
  // and lifted in frame so the next chapter's heading (bottom left) never lands on it.
  { chapter: 6, desktop: { position: [-0.253, 0.1325, 0.713], target: T, fov: 22, shift: [-0.42, 0.14] } },
  // 4.5 in-between: carries the cube high and small across the top of the frame while
  // the trust copy (right) leaves and the specs heading (left) arrives, so it never
  // passes over either block of text.
  { chapter: 6, at: 0.5, desktop: { position: [0.2, 0.42, 0.95], target: T, fov: 22, shift: [0.05, 0.42] } },
  // 5 specs: low side view at desk height, cube on its side. Copy left.
  { chapter: 7, desktop: { position: [0.6, 0.075, 0.2], target: [0, 0.066, 0], fov: 22, shift: [0.5, 0] } },
  // 6 faq: wide and calm, cube small in the left third. Copy right.
  { chapter: 8, desktop: { position: [0.55, 0.42, 1.25], target: [0.18, 0.02, 0], fov: 28, shift: [-0.5, 0.1] } },
  // 7 waitlist: rhymes with chapter 0, the form sits under the cube.
  { chapter: 9, desktop: { position: [0.3, 0.085, 0.86], target: T, fov: 22, shift: [0, 0.55] } },
];

/** Portrait/mobile pose: pulled back, wider lens, cube in the top 55% of the frame. */
export function mobilePose(key: CameraKey): CameraPose {
  const d = key.desktop;
  const pull = 1.35;
  const position: Vec3 = [
    d.target[0] + (d.position[0] - d.target[0]) * pull,
    d.target[1] + (d.position[1] - d.target[1]) * pull,
    d.target[2] + (d.position[2] - d.target[2]) * pull,
  ];
  return {
    position,
    target: d.target,
    fov: d.fov + 8,
    shift: [0, key.chapter === 3 ? 0.36 : 0.44],
    ...key.mobile,
  };
}

/** Glow value at each chapter anchor (0 = plenty, 1 = running out). */
export const GLOW_KEYS: readonly (readonly [number, number])[] = [
  [0, 0],
  [1, 0],
  [2, 0.25],
  [3, 0.7],
  [4, 0.75],
  [5, 0.76],
  [6, 0.78],
  [7, 0.8],
  [8, 0.88],
  [9, 1.0],
];

/** Ramp stops (SPEC 5.4), interpolated in OKLab. */
export const GLOW_STOPS: readonly { at: number; hex: string; label: string }[] = [
  { at: 0.0, hex: '#5FD6A0', label: 'Plenty' },
  { at: 0.45, hex: '#E8C547', label: 'Pace yourself' },
  { at: 0.7, hex: '#F08A3C', label: 'Running low' },
  { at: 1.0, hex: '#F2555A', label: 'Running out' },
];

export type Account = 'kiro' | 'bedrock' | 'copilot';
export const ACCOUNTS: readonly Account[] = ['kiro', 'bedrock', 'copilot'];

/** Copilot's illustrative count-down (the glow chapter's live number). [confirm] */
export const COPILOT = { name: 'Copilot', total: 1500, start: 1140, end: 310, unit: 'of 1,500 premium requests' } as const;

/** Path stations in order; packet thresholds where each one lights (SPEC 4.3). */
export const PATH_STEPS = [
  { id: 'action', at: 0.12 },
  { id: 'relay', at: 0.38 },
  { id: 'phone', at: 0.64 },
  { id: 'bluetooth', at: 0.9 },
] as const;
