import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { isWhiteIcon } from './aws-icons';
import { badgePaint } from './badge';
import { certs } from './certs';

// The color tokens hold WCAG AA in both themes on every surface text is set on (docs/product.md#accessibility).
const css = readFileSync('src/styles/global.css', 'utf8');
const themes = { light: 1, dark: 2 } as const;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const token = (name: string, theme: keyof typeof themes) => {
  const match = new RegExp(`--${name}: light-dark\\((#[0-9a-f]{6}), (#[0-9a-f]{6})\\)`).exec(css);
  if (!match) throw new Error(`--${name} is not a light-dark() pair of hex colors`);
  return rgb(match[themes[theme]]);
};
const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const surfaces = ['ink-900', 'ink-850', 'ink-800'];
const needs = [
  { kind: 'text', min: 4.5, on: surfaces, names: ['ink-100', 'ink-300', 'ink-400'] },
  { kind: 'accent text', min: 4.5, on: ['ink-900', 'ink-850'], names: ['purple', 'mint', 'magenta', 'amber', 'yellow', 'gold'] },
  { kind: 'control outlines', min: 3, on: surfaces, names: ['outline'] },
  { kind: 'diagram outlines', min: 3, on: ['ink-850'], names: ['compute', 'storage', 'network', 'security', 'mgmt', 'database', 'devtools', 'integration', 'user', 'neutral'].map((t) => `diag-${t}`) },
];

describe('color tokens', () => {
  for (const theme of ['light', 'dark'] as const) {
    for (const { kind, min, on, names } of needs) {
      it(`${kind} reach ${min}:1 in the ${theme} theme`, () => {
        const low = names.flatMap((name) => on.map((surface) => ({ name, surface, ratio: contrast(token(name, theme), token(surface, theme)) }))).filter((c) => c.ratio < min);
        expect(low.map((c) => `${c.name} on ${c.surface}: ${c.ratio.toFixed(2)}:1`)).toEqual([]);
      });
    }
  }
});

it('badge text reaches 4.5:1 on both ends of its fill', () => {
  const low = certs.flatMap((cert) => [false, true].flatMap((gold) => {
    const { from, to, ink } = badgePaint(cert, gold);
    return [from, to].filter((fill) => contrast(rgb(ink), rgb(fill)) < 4.5).map((fill) => `${cert.id} ${fill}`);
  }));
  expect(low).toEqual([]);
});

it('knows which AWS icons are plain white and need a dark square in the light theme', () => {
  expect(isWhiteIcon('res-client')).toBe(true);
  expect(isWhiteIcon('ec2')).toBe(false);
});
