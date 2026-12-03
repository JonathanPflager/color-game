/**
 * Paint-style (subtractive) color mixing.
 *
 * Screens mix light (red + green = yellow), but paint mixes pigment
 * (blue + yellow = green). To mimic paint, each color is described by how much
 * red, yellow and blue pigment it holds (RYB), plus how much black. Mixing
 * combines the pigments, and the result is turned into a screen color with the
 * RYB "paint cube" of Gossett & Chen (2004, "Paint Inspired Color Mixing and
 * Compositing for Visualization"), which maps pigment amounts to RGB.
 */

export type Triple = [number, number, number];

/** A paint: red/yellow/blue pigment amounts (0-1) and black amount (0-1). */
export interface Paint {
  ryb: Triple;
  black: number;
}

/** RGB (0-1) at each corner of the RYB cube, indexed [r][y][b]. */
const CUBE: Triple[][][] = [
  [
    [[1, 1, 1], [0.1, 0.3, 0.9]],          // white, blue
    [[1, 1, 0], [0, 0.66, 0.2]],          // yellow, green
  ],
  [
    [[1, 0, 0], [0.5, 0, 0.5]],           // red, purple
    [[1, 0.5, 0], [0.36, 0.23, 0.12]],     // orange, all three (brown)
  ],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Converts RYB pigment amounts (0-1) to RGB (0-1) by trilinear interpolation. */
export function rybToRgb([r, y, b]: Triple): Triple {
  const out: Triple = [0, 0, 0];
  for (let ch = 0; ch < 3; ch++) {
    const c00 = lerp(CUBE[0][0][0][ch], CUBE[1][0][0][ch], r);
    const c01 = lerp(CUBE[0][0][1][ch], CUBE[1][0][1][ch], r);
    const c10 = lerp(CUBE[0][1][0][ch], CUBE[1][1][0][ch], r);
    const c11 = lerp(CUBE[0][1][1][ch], CUBE[1][1][1][ch], r);
    const c0 = lerp(c00, c10, y);
    const c1 = lerp(c01, c11, y);
    out[ch] = lerp(c0, c1, b);
  }
  return out;
}

/**
 * Mixes equal scoops of the given paints and returns RGB (0-255).
 *
 * Pigments are added together and then scaled back so the mix is as strong as
 * the average input: red + yellow gives a full orange, while red + white gives
 * a half-strength red (pink). Black darkens the result by its average amount.
 */
export function mixPaints(paints: Paint[]): Triple {
  const n = paints.length;
  const sum: Triple = [0, 0, 0];
  let strength = 0;
  let black = 0;

  for (const p of paints) {
    p.ryb.forEach((v, i) => (sum[i] += v));
    strength += Math.min(1, Math.max(...p.ryb) + p.black);
    black += p.black;
  }
  strength /= n;
  black /= n;

  const peak = Math.max(...sum);
  const ryb = sum.map(v => (peak > 0 ? (v / peak) * strength : 0)) as Triple;
  // Black's strength only darkens; it must not count toward hue strength
  // when no hue is present (black + white = gray, not a colored mix).
  const rgb = rybToRgb(peak > 0 ? ryb : [0, 0, 0]);
  return rgb.map(c => Math.round(c * (1 - black) * 255)) as Triple;
}
