// Scene-only state: what the cube's screen shows and the full world state for a
// scroll value. Split from state.ts so it ships in the 3D chunk; state.ts holds
// what the scroll conductor needs on first paint (layout, camera curve, packet).
import type { Account } from '../content/chapters';
import { SCREEN, SOURCES } from '../content/sources';
import { clamp01, glowAt } from '../motion/glow';
import { cameraAt, lerp, packetAt, smoothstep, tiltBeat, type Layout } from './state';
import type { CameraPose } from '../content/chapters';

const DEG = Math.PI / 180;

export function accountAt(c: number, layout: Layout): Account {
  const b = tiltBeat(c, layout);
  if (b < 1 / 3) return 'kiro';
  if (b < 2 / 3) return 'bedrock';
  return 'copilot';
}

export type ScreenMode = 'account' | 'source' | 'team' | 'trust' | 'battery' | 'faq' | 'waitlist';

export interface ScreenState {
  mode: ScreenMode;
  account: Account;
  name: string;
  value: string;
  unit: string;
  reset: boolean;
  /** Fraction left (0..1) for the bar on screen; -1 for none. */
  fraction: number;
  /** Changes when the layout of the screen changes (triggers the flip). */
  key: string;
}

const fmt = (n: number) => n.toLocaleString('en-US');

export function screenAt(c: number, layout: Layout): ScreenState {
  if (c >= 8.5) {
    const s = SCREEN.waitlist;
    return { mode: 'waitlist', account: 'copilot', name: s.name, value: s.value, unit: s.unit, reset: true, fraction: 0.06, key: 'waitlist' };
  }
  if (c >= 7.5) {
    const s = SCREEN.faq;
    return { mode: 'faq', account: 'copilot', name: s.name, value: s.value, unit: s.unit, reset: false, fraction: 0.09, key: 'faq' };
  }
  if (c >= 6.55) {
    return { mode: 'battery', account: 'copilot', name: 'Battery', value: SCREEN.battery.value, unit: SCREEN.battery.unit, reset: false, fraction: 1, key: 'battery' };
  }
  if (c >= 5.55) {
    return { mode: 'trust', account: 'copilot', name: 'Device', value: SCREEN.opaqueId, unit: 'No keys stored', reset: false, fraction: -1, key: 'trust' };
  }
  if (c >= 4.6) {
    return { mode: 'team', account: 'copilot', name: 'Team', value: '15', unit: 'desks, one glance each', reset: false, fraction: 0.5, key: 'team' };
  }
  if (c >= 3.55) {
    // Cycle through the open adapters while the sources copy is on screen.
    const i = Math.min(SOURCES.length - 1, Math.max(0, Math.floor(((c - 3.6) / 0.95) * SOURCES.length)));
    const src = SOURCES[i];
    return { mode: 'source', account: 'copilot', name: src.name, value: src.value, unit: src.unit, reset: false, fraction: src.fraction, key: 'src-' + i };
  }
  const account = c < 2 ? accountAt(c, layout) : 'copilot';
  if (account === 'copilot') {
    const s = SCREEN.copilot;
    const t = clamp01(c - 2);
    const n = Math.round(lerp(s.start, s.end, t));
    const reset = c >= 2.75;
    return { mode: 'account', account, name: s.name, value: fmt(n), unit: s.unit, reset, fraction: n / s.total, key: `copilot${reset ? '-r' : ''}` };
  }
  const s = SCREEN[account];
  const fraction = account === 'kiro' ? 0.84 : 212 / 300;
  return { mode: 'account', account, name: s.name, value: s.value, unit: s.unit, reset: false, fraction, key: account };
}

export interface WorldState {
  camera: CameraPose;
  cube: { rotX: number; rotY: number; rotZ: number; lift: number };
  glow: number;
  glowIntensity: number;
  packet: number;
  stations: number;
  resetPulse: boolean;
  screen: ScreenState;
}

export function worldAt(c: number, layout: Layout): WorldState {
  const f = layout.tiltBeatFraction;
  const b = tiltBeat(c, layout);

  // Tilt: tip left (Kiro), forward (Bedrock), right (Copilot).
  const wL = smoothstep(-0.3, 0.04, b) * (1 - smoothstep(0.27, 0.39, b));
  const wF = smoothstep(0.27, 0.39, b) * (1 - smoothstep(0.61, 0.73, b));
  const tiltEnd = 1 + f;
  const wR = smoothstep(0.61, 0.73, b) * (1 - smoothstep(tiltEnd, Math.max(tiltEnd + 0.05, 1.95), c));

  // Trust: yaw to show the back plate. Specs: lift and roll onto its side.
  const yawW = smoothstep(5.4, 5.95, c) * (1 - smoothstep(6.3, 6.7, c));
  const rollW = smoothstep(6.4, 6.95, c) * (1 - smoothstep(7.4, 7.9, c));

  const rotZ = 22 * DEG * (wL - wR) + 90 * DEG * rollW;
  const rotX = 18 * DEG * wF;
  const rotY = 160 * DEG * yawW;
  const lift = 0.012 * Math.max(wL, wF, wR) + 0.03 * rollW;

  const idle = smoothstep(7.5, 7.9, c) * (1 - smoothstep(8.3, 8.7, c));

  return {
    camera: cameraAt(c, layout),
    cube: { rotX, rotY, rotZ, lift },
    glow: glowAt(c),
    glowIntensity: 1 - 0.4 * idle,
    packet: packetAt(c),
    stations: smoothstep(2.25, 2.7, c) * (1 - smoothstep(3.5, 3.82, c)),
    resetPulse: (c >= 2.75 && c < 3.4) || c >= 8.5,
    screen: screenAt(c, layout),
  };
}

