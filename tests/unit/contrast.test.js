import { describe, expect, it } from 'vitest';

import { contrastRatio, relativeLuminance, wcagLevel } from '../../scripts/contrast.js';

describe('contrast utilities', () => {
  it('calculates black on white as 21:1', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(contrastRatio('#ffffff', '#000000')).toBe(21);
  });

  it('is symmetrical regardless of colour order', () => {
    const a = contrastRatio('#1a5c6e', '#f5f5f5');
    const b = contrastRatio('#f5f5f5', '#1a5c6e');
    expect(a).toBe(b);
  });

  it('computes luminance boundaries for black and white', () => {
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#ffffff')).toBe(1);
  });

  it('assigns WCAG levels correctly for normal text', () => {
    expect(wcagLevel(7)).toBe('AAA');
    expect(wcagLevel(4.5)).toBe('AA');
    expect(wcagLevel(4.49)).toBe('Fail');
  });

  it('assigns WCAG levels correctly for large text', () => {
    expect(wcagLevel(4.5, true)).toBe('AAA');
    expect(wcagLevel(3, true)).toBe('AA');
    expect(wcagLevel(2.99, true)).toBe('Fail');
  });
});

describe('high contrast palette', () => {
  const hc = {
    foreground: '#ffffff',
    background: '#000000',
    accent: '#00ffff',
    title: '#ffd700',
    muted: '#f2f2f2',
    pass: '#63ff9b',
    passBg: '#00210f',
    fail: '#ff9d9d',
    failBg: '#2e0000',
    radioSelectedFg: '#000000',
    radioSelectedBg: '#ffffff'
  };

  it('keeps key text tokens at AAA against the high contrast background', () => {
    expect(contrastRatio(hc.foreground, hc.background)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.accent, hc.background)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.title, hc.background)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.muted, hc.background)).toBeGreaterThanOrEqual(7);
  });

  it('keeps status tokens at AAA against their intended surfaces', () => {
    expect(contrastRatio(hc.pass, hc.background)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.pass, hc.passBg)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.fail, hc.background)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(hc.fail, hc.failBg)).toBeGreaterThanOrEqual(7);
  });

  it('keeps selected radio state at AAA', () => {
    expect(contrastRatio(hc.radioSelectedFg, hc.radioSelectedBg)).toBeGreaterThanOrEqual(7);
  });
});
