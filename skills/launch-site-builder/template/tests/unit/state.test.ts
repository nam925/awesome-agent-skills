import { SOURCES } from '../../src/content/sources';
import { describe, expect, it } from 'vitest';
import { cameraAt, framingFor, packetAt, prepareLayout, type Layout } from '../../src/scene/state';
import { accountAt, screenAt, worldAt } from '../../src/scene/world-state';

const layout = (): Layout => prepareLayout({ tiltBeatFraction: 0.75, mobile: false });

describe('scene state', () => {
  it('is deterministic: the same c gives the same world', () => {
    const l = layout();
    expect(worldAt(3.37, l)).toEqual(worldAt(3.37, l));
  });

  it('maps tilt beats to accounts in order', () => {
    const l = layout();
    expect(accountAt(1 + 0.75 / 6, l)).toBe('kiro');
    expect(accountAt(1 + 0.75 / 2, l)).toBe('bedrock');
    expect(accountAt(1 + (0.75 * 5) / 6, l)).toBe('copilot');
  });

  it('tips left for Kiro, forward for Bedrock, right for Copilot', () => {
    const l = layout();
    expect(worldAt(1 + 0.75 / 6, l).cube.rotZ).toBeGreaterThan(0.3);
    expect(worldAt(1 + 0.75 / 2, l).cube.rotX).toBeGreaterThan(0.25);
    expect(worldAt(1 + (0.75 * 5) / 6, l).cube.rotZ).toBeLessThan(-0.3);
    expect(worldAt(2.5, l).cube.rotZ).toBeCloseTo(0, 3);
  });

  it('counts Copilot down through the glow chapter and shows the reset from 75%', () => {
    const l = layout();
    expect(screenAt(2, l).value).toBe('1,140');
    expect(screenAt(3, l).value).toBe('310');
    expect(screenAt(2.7, l).reset).toBe(false);
    expect(screenAt(2.8, l).reset).toBe(true);
  });

  it('cycles every credit source, then shows team, trust, battery, faq and waitlist screens', () => {
    const l = layout();
    const names = new Set<string>();
    for (let c = 3.6; c < 4.55; c += 0.01) {
      expect(screenAt(c, l).mode).toBe('source');
      names.add(screenAt(c, l).name);
    }
    expect(names.size).toBe(SOURCES.length);
    expect(screenAt(5, l).mode).toBe('team');
    expect(screenAt(6, l).mode).toBe('trust');
    expect(screenAt(7, l).mode).toBe('battery');
    expect(screenAt(8, l).mode).toBe('faq');
    expect(screenAt(9, l).mode).toBe('waitlist');
  });

  it('runs the packet across the path chapter and lights stations in order', () => {
    expect(packetAt(2.6)).toBe(0);
    expect(packetAt(3.6)).toBeCloseTo(1, 6);
  });

  it('camera passes through each key exactly at its chapter', () => {
    const l = layout();
    const k0 = cameraAt(0, l);
    const k7 = cameraAt(9, l);
    expect(k0.position).toEqual(l.poses![0].position);
    expect(k7.position).toEqual(l.poses![l.poses!.length - 1].position);
  });

  it('framing fits the cube in the free band, then rides up when the band is too small', () => {
    const roomy = framingFor(400, 900, 22, 0.058);
    expect(roomy.shiftY).toBeGreaterThan(0.4);
    const tight = framingFor(60, 900, 22, 0.058);
    expect(tight.shiftY).toBeGreaterThan(roomy.shiftY);
  });
});
