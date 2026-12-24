// The site's own certification badge art: a square-cornered hexagon filled with the color of the
// exam level under the site's grid, with the exam code. The gold variant marks a cert whose every topic is known.
// Official AWS Certification badges are reserved for certified individuals, so the site never shows them.
import { isTrail, type Cert, type Level } from './certs';
import { withBase } from './format';

interface Paint {
  from: string;
  to: string;
  edge: string;
  ink: string;
}
// The level hues of AWS Certification (slate, blue, teal, indigo, magenta) as a fill that darkens to the right,
// with a lighter edge. Text keeps at least 4.5:1 on both ends of the fill (contrast.test.ts).
const LEVEL_PAINT: Record<Level, Paint> = {
  foundational: { from: '#5b6675', to: '#3a4350', edge: '#9aa5b3', ink: '#ffffff' },
  associate: { from: '#4a58d6', to: '#2f3a9e', edge: '#8f9af5', ink: '#ffffff' },
  professional: { from: '#167a87', to: '#0f5560', edge: '#4fc0cc', ink: '#ffffff' },
  specialty: { from: '#6a55cc', to: '#43329a', edge: '#a99bf0', ink: '#ffffff' },
  business: { from: '#d11a6b', to: '#8f0f4b', edge: '#ff6ba8', ink: '#ffffff' },
};
const TRAIL_PAINT: Paint = { from: '#8c6414', to: '#5c3f08', edge: '#e0b95a', ink: '#ffffff' };
const GOLD_PAINT: Paint = { from: '#ffe08a', to: '#d9a23a', edge: '#fff2bf', ink: '#2a1c05' };

export const badgePaint = (cert: Cert, gold = false) => (gold ? GOLD_PAINT : isTrail(cert) ? TRAIL_PAINT : LEVEL_PAINT[cert.level]);
// Pips under the code: how far up the AWS track the exam sits.
const LEVEL_PIPS: Record<Level, number> = { foundational: 1, business: 1, associate: 2, professional: 3, specialty: 3 };

const HEX = 'M83 2 164 49v94L83 190 2 143V49Z';
const INNER = 'M83 16 152 56v80L83 176 14 136V56Z';
const FONT = `ui-monospace,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace`;

export const badgeUrl = (certId: string, gold = false) => withBase(`/badges/${certId}${gold ? '-gold' : ''}.svg`);

export function badgeSvg(cert: Cert, gold = false): string {
  // The Golden Jacket trail spans every level, so its badge names that instead of an exam code.
  const trail = isTrail(cert);
  const [prefix, version = ''] = trail ? ['ALL', 'TOPICS'] : cert.code.split('-');
  const { from, to, edge, ink } = badgePaint(cert, gold);
  const pips = LEVEL_PIPS[cert.level];
  const label = trail ? 'ALL LEVELS' : cert.level.toUpperCase();
  const pipRow = Array.from({ length: pips }, (_, i) => {
    const x = 83 - (pips * 10 - 4) / 2 + i * 10;
    return cert.level === 'specialty'
      ? `<rect x="${x + 0.5}" y="155.5" width="5" height="5" transform="rotate(45 ${x + 3} 158)" fill="${ink}"/>`
      : `<rect x="${x}" y="155" width="6" height="6" fill="${ink}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 166 192" width="498" height="576" font-family="${FONT}" font-weight="700" text-anchor="middle">
<defs>
<clipPath id="hex"><path d="${HEX}"/></clipPath>
<pattern id="grid" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M13 0H0V13" fill="none" stroke="${ink}" stroke-opacity="0.12" stroke-width="1"/></pattern>
<linearGradient id="fill"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>
</defs>
<path d="${HEX}" fill="url(#fill)"/>
<path d="${HEX}" fill="url(#grid)"/>
<path d="${HEX}" fill="none" stroke="${edge}" stroke-width="10" clip-path="url(#hex)"/>
<path d="${INNER}" fill="none" stroke="${ink}" stroke-opacity="0.3" stroke-width="1.5"/>
<text x="83" y="62" font-size="10.5" letter-spacing="1.6" fill="${ink}">${label}</text>
<text x="83" y="114" font-size="44" fill="${ink}">${prefix}</text>
<text x="83" y="139" font-size="18" fill="${ink}">${version}</text>
${pipRow}
</svg>`;
}
