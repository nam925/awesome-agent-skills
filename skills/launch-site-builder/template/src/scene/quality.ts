// Device tiering (SPEC 6.2) and the runtime quality governor (SPEC 6.3 step 7).

export type Tier = 'desktop' | 'mobile';

export interface Quality {
  tier: Tier;
  dprCap: number;
  bloom: boolean;
  shadows: boolean;
  antialias: boolean;
  physicalShell: boolean;
  boxSegments: number;
  tubeSegments: number;
  bakedDesk: boolean;
}

export function detectTier(): Tier {
  const params = new URLSearchParams(location.search);
  const forced = params.get('quality');
  if (forced === 'mobile' || forced === 'desktop') return forced;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const narrow = innerWidth < 900;
  const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  return coarse || narrow || lowCores ? 'mobile' : 'desktop';
}

export function qualityFor(tier: Tier): Quality {
  return tier === 'desktop'
    ? { tier, dprCap: 2, bloom: true, shadows: true, antialias: true, physicalShell: true, boxSegments: 4, tubeSegments: 160, bakedDesk: false }
    : { tier, dprCap: 1.5, bloom: false, shadows: false, antialias: false, physicalShell: false, boxSegments: 2, tubeSegments: 64, bakedDesk: true };
}

export type GovernorStep = { kind: 'dpr'; value: number } | { kind: 'bloom' } | { kind: 'shadows' };

/**
 * Watches a rolling 2 s average frame time. Above 18 ms it steps quality down:
 * DPR 2.0 -> 1.5 -> 1.25 -> 1.0, then bloom off, then shadows off.
 * Never removes the cube, desk, glow or path.
 */
export class Governor {
  private samples: number[] = [];
  private sum = 0;
  private cooldown = 0;
  private dprLadder = [2, 1.5, 1.25, 1];
  fps = 60;

  constructor(
    private q: Quality,
    private dpr: number,
    private apply: (step: GovernorStep) => void,
  ) {}

  get currentDpr() {
    return this.dpr;
  }

  /** Ignore the first seconds: shader compiles and texture uploads are not steady state. */
  private grace = 3000;

  sample(dtMs: number) {
    if (dtMs <= 0 || dtMs > 250) return; // ignore stalls and hidden tabs
    if (this.grace > 0) {
      this.grace -= dtMs;
      return;
    }
    this.samples.push(dtMs);
    this.sum += dtMs;
    while (this.sum > 2000 && this.samples.length > 1) this.sum -= this.samples.shift()!;
    const avg = this.sum / this.samples.length;
    this.fps = 1000 / avg;
    if (this.cooldown > 0) {
      this.cooldown -= dtMs;
      return;
    }
    if (this.samples.length >= 60 && avg > 18) {
      this.stepDown();
      this.samples = [];
      this.sum = 0;
      this.cooldown = 2000;
    }
  }

  private stepDown() {
    const next = this.dprLadder.find((d) => d < this.dpr - 0.01);
    if (next !== undefined) {
      this.dpr = next;
      this.apply({ kind: 'dpr', value: next });
    } else if (this.q.bloom) {
      this.q.bloom = false;
      this.apply({ kind: 'bloom' });
    } else if (this.q.shadows) {
      this.q.shadows = false;
      this.apply({ kind: 'shadows' });
    }
  }
}
