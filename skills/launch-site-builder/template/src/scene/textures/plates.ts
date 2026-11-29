// Code-drawn plates: engraved back plate (opaque ID), base plate (USB-C + contacts),
// the soft contact shadow and the glow halo sprite. Each is drawn once.
import { CanvasTexture, SRGBColorSpace } from 'three';
import { SCREEN } from '../../content/sources';
import { roundRect } from './screenCanvas';

const DISPLAY = '"Big Shoulders", "Arial Narrow", sans-serif';
const BODY = '"Atkinson Hyperlegible Next", Arial, sans-serif';

function make(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, srgb = true) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d')!;
  draw(c, size);
  const t = new CanvasTexture(canvas);
  if (srgb) t.colorSpace = SRGBColorSpace;
  return t;
}

/** Engraved text: a dark cut with a 1px light lip below it. */
function engrave(c: CanvasRenderingContext2D, text: string, x: number, y: number) {
  c.fillStyle = 'rgba(255,255,255,0.22)';
  c.fillText(text, x, y + 2);
  c.fillStyle = 'rgba(0,0,0,0.75)';
  c.fillText(text, x, y);
}

function anodised(c: CanvasRenderingContext2D, s: number) {
  c.fillStyle = '#8a8178';
  c.fillRect(0, 0, s, s);
  // Fine brushed lines.
  for (let i = 0; i < s; i += 2) {
    c.fillStyle = `rgba(255,255,255,${0.012 + ((i * 7919) % 13) / 1300})`;
    c.fillRect(0, i, s, 1);
  }
}

export function backPlateTexture() {
  return make(512, (c, s) => {
    anodised(c, s);
    c.textAlign = 'center';
    c.font = `800 64px ${DISPLAY}`;
    engrave(c, 'Tokenometer', s / 2, 150);
    c.font = `400 30px ${BODY}`;
    engrave(c, 'Device ID', s / 2, 250);
    c.font = `700 56px ${DISPLAY}`;
    engrave(c, SCREEN.opaqueId, s / 2, 320);
    c.font = `400 26px ${BODY}`;
    engrave(c, 'Holds numbers to show. No keys.', s / 2, 420);
  });
}

export function basePlateTexture() {
  return make(512, (c, s) => {
    anodised(c, s);
    // USB-C port.
    c.fillStyle = '#050505';
    roundRect(c, s / 2 - 70, 70, 140, 46, 23);
    c.fill();
    c.fillStyle = '#3a3a3a';
    roundRect(c, s / 2 - 46, 88, 92, 10, 5);
    c.fill();
    // Charging contacts.
    for (let i = 0; i < 4; i++) {
      const g = c.createRadialGradient(140 + i * 77, 300, 2, 140 + i * 77, 300, 22);
      g.addColorStop(0, '#f3d9a4');
      g.addColorStop(1, '#8a6a3a');
      c.fillStyle = g;
      c.beginPath();
      c.arc(140 + i * 77, 300, 20, 0, Math.PI * 2);
      c.fill();
    }
    c.textAlign = 'center';
    c.font = `400 26px ${BODY}`;
    engrave(c, 'USB-C 5V 1A', s / 2, 170);
    engrave(c, 'Bluetooth LE 5.3', s / 2, 400);
  });
}

export function contactShadowTexture() {
  return make(
    128,
    (c, s) => {
      const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, 'rgba(0,0,0,0.85)');
      g.addColorStop(0.45, 'rgba(0,0,0,0.45)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
    },
    false,
  );
}

export function haloTexture() {
  return make(
    128,
    (c, s) => {
      const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(0.25, 'rgba(255,255,255,0.22)');
      g.addColorStop(0.6, 'rgba(255,255,255,0.05)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
    },
    false,
  );
}
