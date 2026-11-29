// Draws the cube's screen into a 512x512 canvas. Colour encoding read by
// screen.frag.glsl: white = text, pure green (0,255,0) = accent (tinted by glow).
import { CanvasTexture, SRGBColorSpace, LinearFilter } from 'three';
import type { ScreenState } from '../world-state';

const S = 512;
const WHITE = '#ffffff';
const DIM = '#9a9a9a';
const ACCENT = '#00ff00';
const DISPLAY = '"Big Shoulders", "Arial Narrow", sans-serif';
const BODY = '"Atkinson Hyperlegible Next", Arial, sans-serif';

export class ScreenCanvas {
  readonly canvas = document.createElement('canvas');
  readonly texture: CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private lastDrawn = '';

  constructor() {
    this.canvas.width = this.canvas.height = S;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new CanvasTexture(this.canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.minFilter = LinearFilter;
    this.texture.generateMipmaps = false;
  }

  /** Redraws only when the visible content changes. */
  draw(s: ScreenState, force = false) {
    const sig = `${s.key}|${s.value}|${s.unit}|${s.reset}`;
    if (!force && sig === this.lastDrawn) return false;
    this.lastDrawn = sig;
    const c = this.ctx;
    c.clearRect(0, 0, S, S);
    c.fillStyle = '#000';
    c.fillRect(0, 0, S, S);
    c.textBaseline = 'alphabetic';

    // Header: account name.
    c.fillStyle = WHITE;
    c.font = `700 38px ${BODY}`;
    c.textAlign = 'left';
    c.fillText(s.name, 44, 84);

    if (s.mode === 'trust') this.drawTrust(s);
    else if (s.mode === 'battery') this.drawBattery(s);
    else this.drawValue(s);

    this.texture.needsUpdate = true;
    return true;
  }

  private fitFont(text: string, weight: number, max: number, width: number, family = DISPLAY) {
    let size = max;
    this.ctx.font = `${weight} ${size}px ${family}`;
    while (this.ctx.measureText(text).width > width && size > 24) {
      size -= 6;
      this.ctx.font = `${weight} ${size}px ${family}`;
    }
    return size;
  }

  private drawValue(s: ScreenState) {
    const c = this.ctx;
    c.fillStyle = WHITE;
    this.fitFont(s.value, 800, 230, S - 88);
    c.fillText(s.value, 40, 318);

    c.fillStyle = DIM;
    this.fitFont(s.unit, 400, 30, S - 88, BODY);
    c.fillText(s.unit, 44, 370);

    if (s.fraction >= 0) this.drawBar(s.fraction, 404);

    if (s.reset) {
      c.fillStyle = ACCENT;
      c.beginPath();
      c.arc(56, 462, 11, 0, Math.PI * 2);
      c.fill();
      c.font = `700 30px ${BODY}`;
      c.fillText('Resets in 3 days', 80, 473);
    }
  }

  private drawBar(fraction: number, y: number) {
    const c = this.ctx;
    const x = 44;
    const w = S - 88;
    c.fillStyle = '#2a2a2a';
    roundRect(c, x, y, w, 16, 8);
    c.fill();
    c.fillStyle = ACCENT;
    roundRect(c, x, y, Math.max(16, w * fraction), 16, 8);
    c.fill();
  }

  private drawTrust(s: ScreenState) {
    const c = this.ctx;
    // Key outline, crossed out.
    c.save();
    c.translate(256, 230);
    c.strokeStyle = WHITE;
    c.lineWidth = 14;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(-70, 0, 44, 0, Math.PI * 2);
    c.moveTo(-26, 0);
    c.lineTo(100, 0);
    c.moveTo(70, 0);
    c.lineTo(70, 34);
    c.moveTo(96, 0);
    c.lineTo(96, 26);
    c.stroke();
    c.strokeStyle = ACCENT;
    c.lineWidth = 16;
    c.beginPath();
    c.moveTo(-130, 80);
    c.lineTo(130, -80);
    c.stroke();
    c.restore();

    c.fillStyle = WHITE;
    this.fitFont(s.value, 700, 64, S - 88);
    c.textAlign = 'left';
    c.fillText(s.value, 44, 400);
    c.fillStyle = DIM;
    c.font = `400 30px ${BODY}`;
    c.fillText(s.unit, 44, 448);
  }

  private drawBattery(s: ScreenState) {
    const c = this.ctx;
    const x = 60;
    const y = 150;
    const w = 340;
    const h = 150;
    c.strokeStyle = WHITE;
    c.lineWidth = 12;
    roundRect(c, x, y, w, h, 22);
    c.stroke();
    c.fillStyle = WHITE;
    roundRect(c, x + w + 10, y + h / 2 - 30, 22, 60, 8);
    c.fill();
    c.fillStyle = ACCENT;
    roundRect(c, x + 18, y + 18, (w - 36) * Math.max(0, s.fraction), h - 36, 10);
    c.fill();
    c.fillStyle = WHITE;
    c.font = `800 110px ${DISPLAY}`;
    c.fillText(s.value, 44, 420);
    c.fillStyle = DIM;
    c.font = `400 30px ${BODY}`;
    c.fillText(s.unit, 44, 466);
  }

  dispose() {
    this.texture.dispose();
  }
}

export function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.arcTo(x + w, y, x + w, y + h, rr);
  c.arcTo(x + w, y + h, x, y + h, rr);
  c.arcTo(x, y + h, x, y, rr);
  c.arcTo(x, y, x + w, y, rr);
  c.closePath();
}
