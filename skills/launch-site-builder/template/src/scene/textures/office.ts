import * as THREE from 'three';

// All textures are drawn in code (no image files), per the spec. Seeded so the
// scene is identical on every load.

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

export function canvasTex(w: number, h: number, draw: Draw, opts: { repeat?: boolean; srgb?: boolean } = {}) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  draw(cv.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(cv);
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (opts.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

export function radialTexture() {
  return canvasTex(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}

// Soft disc with a faint rim: an out-of-focus city light
export function bokehTexture() {
  return canvasTex(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.78, 'rgba(255,255,255,0.6)');
    g.addColorStop(0.92, 'rgba(255,255,255,0.9)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}

export function woodTexture() {
  const r = rng(7);
  return canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#2d1f18';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 460; i++) {
      const y = r() * h;
      const a = 0.05 + r() * 0.13;
      c.strokeStyle = r() > 0.45 ? `rgba(0,0,0,${a})` : `rgba(135,92,62,${a * 0.75})`;
      c.lineWidth = 0.6 + r() * 2.4;
      c.beginPath();
      c.moveTo(0, y);
      const amp = 2 + r() * 7;
      const f = 0.003 + r() * 0.01;
      const ph = r() * 6;
      for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * f + ph) * amp);
      c.stroke();
    }
    for (let i = 0; i < 5000; i++) {
      c.fillStyle = `rgba(0,0,0,${r() * 0.14})`;
      c.fillRect(r() * w, r() * h, 1 + r() * 3, 1);
    }
  }, { repeat: true });
}

export function floorTexture() {
  return canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#0d1326';
    c.fillRect(0, 0, w, h);
    const r = rng(3);
    for (let i = 0; i < 3000; i++) {
      c.fillStyle = `rgba(255,255,255,${r() * 0.025})`;
      c.fillRect(r() * w, r() * h, 1, 1);
    }
    c.strokeStyle = 'rgba(140,160,210,0.16)';
    c.lineWidth = 2;
    c.strokeRect(1, 1, w - 2, h - 2);
  }, { repeat: true });
}

const CODE_COLORS = ['#6aa7ff', '#7ee0c3', '#f0a35e', '#8a93b0', '#c58af9', '#e6ebf5'];

export function monitorTexture(seed: number, variant: 'code' | 'dash') {
  const r = rng(seed);
  return canvasTex(1024, 576, (c, w, h) => {
    c.fillStyle = '#0a0f1f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#131a33';
    c.fillRect(0, 0, w, 40);
    ['#ff6a5e', '#ffbd4a', '#3ed07a'].forEach((col, i) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(26 + i * 26, 20, 7, 0, Math.PI * 2);
      c.fill();
    });
    if (variant === 'code') {
      c.fillStyle = '#0e1429';
      c.fillRect(0, 40, 190, h - 40);
      for (let i = 0; i < 14; i++) {
        c.fillStyle = `rgba(138,147,176,${0.25 + r() * 0.35})`;
        c.fillRect(24, 70 + i * 28, 60 + r() * 90, 10);
      }
      for (let row = 0; row < 18; row++) {
        let x = 230 + Math.floor(r() * 3) * 34;
        const y = 76 + row * 26;
        c.fillStyle = 'rgba(138,147,176,0.35)';
        c.fillRect(205, y + 2, 14, 10);
        const segs = 2 + Math.floor(r() * 4);
        for (let s = 0; s < segs; s++) {
          const sw = 40 + r() * 150;
          c.fillStyle = CODE_COLORS[Math.floor(r() * CODE_COLORS.length)];
          c.globalAlpha = 0.55 + r() * 0.4;
          c.fillRect(x, y, sw, 12);
          x += sw + 14;
        }
        c.globalAlpha = 1;
      }
    } else {
      // Dashboard: three rings and a bar chart, in the product's own three colours
      const rings = [['#47D98B', 0.72], ['#FFB547', 0.38], ['#FF5A4E', 0.12]] as const;
      rings.forEach(([col, v], i) => {
        const cx = 190 + i * 300;
        const cy = 190;
        c.lineWidth = 26;
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(201,206,216,0.12)';
        c.beginPath();
        c.arc(cx, cy, 92, Math.PI * 0.75, Math.PI * 2.25);
        c.stroke();
        c.strokeStyle = col;
        c.beginPath();
        c.arc(cx, cy, 92, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * v));
        c.stroke();
        c.fillStyle = '#eef1f6';
        c.font = '700 54px sans-serif';
        c.textAlign = 'center';
        c.fillText(`${Math.round(v * 100)}`, cx, cy + 18);
      });
      for (let i = 0; i < 24; i++) {
        const bh = 30 + r() * 150;
        c.fillStyle = i % 8 === 7 ? '#FF5A4E' : i % 3 === 0 ? '#47D98B' : 'rgba(106,167,255,0.7)';
        c.fillRect(70 + i * 38, 540 - bh, 24, bh);
      }
    }
  });
}

export function phoneTexture() {
  return canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = '#0a0f1f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#eef1f6';
    c.font = '700 26px sans-serif';
    c.fillText('Tokenometer', 22, 58);
    const bars: [string, string, number][] = [['Kiro', '#FFB547', 0.38], ['Bedrock', '#FF5A4E', 0.12], ['Copilot', '#47D98B', 0.72]];
    bars.forEach(([name, col, v], i) => {
      const y = 120 + i * 92;
      c.fillStyle = 'rgba(238,241,246,0.75)';
      c.font = '500 20px sans-serif';
      c.fillText(name, 22, y);
      c.fillStyle = 'rgba(201,206,216,0.16)';
      c.fillRect(22, y + 14, 212, 14);
      c.fillStyle = col;
      c.fillRect(22, y + 14, 212 * v, 14);
    });
    c.fillStyle = '#47D98B';
    c.beginPath();
    c.arc(34, 440, 7, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(238,241,246,0.6)';
    c.font = '400 18px sans-serif';
    c.fillText('Connected to cube', 52, 446);
  });
}

export function skyTexture() {
  return canvasTex(8, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#070b1c');
    g.addColorStop(0.45, '#0f1838');
    g.addColorStop(0.78, '#2a3566');
    g.addColorStop(0.92, '#5a4a76');
    g.addColorStop(1, '#8a5a6a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

// A layer of skyline silhouettes with lit windows. Transparent background.
export function skylineTexture(seed: number, body: string, lit: number, haze: string) {
  const r = rng(seed);
  return canvasTex(2048, 512, (c, w, h) => {
    let x = -10;
    while (x < w) {
      const bw = 36 + r() * 110;
      const tall = r() < 0.14;
      const bh = Math.min(h - 8, 70 + r() * 230 * (tall ? 1.7 : 1));
      const top = h - bh;
      c.fillStyle = body;
      c.fillRect(x, top, bw, bh);
      if (tall && r() < 0.6) {
        c.fillRect(x + bw / 2 - 2, top - 38, 4, 38);
        c.fillStyle = '#ff4a4a';
        c.fillRect(x + bw / 2 - 3, top - 42, 6, 6);
      }
      for (let wy = top + 10; wy < h - 6; wy += 11) {
        for (let wx = x + 6; wx < x + bw - 6; wx += 9) {
          if (r() < lit) {
            const warm = r() < 0.62;
            c.fillStyle = warm ? `rgba(255,${190 + Math.floor(r() * 50)},${120 + Math.floor(r() * 60)},${0.45 + r() * 0.5})` : `rgba(170,205,255,${0.35 + r() * 0.45})`;
            c.fillRect(wx, wy, 4, 5);
          }
        }
      }
      x += bw + r() * 6;
    }
    // Atmospheric haze: heavier near the horizon (bottom), clear at the tops
    c.globalCompositeOperation = 'source-atop';
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, haze);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
  });
}
