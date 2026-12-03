import { mixPaints, rybToRgb, Paint } from './paint-mixer';

const RED: Paint = { ryb: [1, 0, 0], black: 0 };
const YELLOW: Paint = { ryb: [0, 1, 0], black: 0 };
const BLUE: Paint = { ryb: [0, 0, 1], black: 0 };
const WHITE: Paint = { ryb: [0, 0, 0], black: 0 };
const BLACK: Paint = { ryb: [0, 0, 0], black: 1 };

describe('paint-mixer', () => {
  describe('rybToRgb', () => {
    it('maps the cube corners to their colors', () => {
      expect(rybToRgb([0, 0, 0])).toEqual([1, 1, 1]); // no pigment = white
      expect(rybToRgb([1, 0, 0])).toEqual([1, 0, 0]); // red
      expect(rybToRgb([0, 1, 0])).toEqual([1, 1, 0]); // yellow
    });

    it('keeps every channel within 0-1', () => {
      for (const r of [0, 0.3, 1]) {
        for (const y of [0, 0.6, 1]) {
          for (const b of [0, 0.5, 1]) {
            for (const c of rybToRgb([r, y, b])) {
              expect(c).toBeGreaterThanOrEqual(0);
              expect(c).toBeLessThanOrEqual(1);
            }
          }
        }
      }
    });
  });

  describe('mixPaints', () => {
    it('blue + yellow makes green (green is the strongest channel)', () => {
      const [r, g, b] = mixPaints([BLUE, YELLOW]);
      expect(g).toBeGreaterThan(r);
      expect(g).toBeGreaterThan(b);
    });

    it('red + yellow makes full-strength orange', () => {
      expect(mixPaints([RED, YELLOW])).toEqual([255, 128, 0]);
    });

    it('red + blue makes purple', () => {
      expect(mixPaints([RED, BLUE])).toEqual([128, 0, 128]);
    });

    it('red + white makes pink (lighter red)', () => {
      expect(mixPaints([RED, WHITE])).toEqual([255, 128, 128]);
    });

    it('red + black makes dark red', () => {
      expect(mixPaints([RED, BLACK])).toEqual([128, 0, 0]);
    });

    it('black + white makes gray', () => {
      expect(mixPaints([BLACK, WHITE])).toEqual([128, 128, 128]);
    });

    it('all three primaries make a brown (red > green > blue)', () => {
      const [r, g, b] = mixPaints([RED, YELLOW, BLUE]);
      expect(r).toBeGreaterThan(g);
      expect(g).toBeGreaterThan(b);
    });

    it('does not depend on the order of the colors', () => {
      expect(mixPaints([RED, BLUE, WHITE])).toEqual(mixPaints([WHITE, BLUE, RED]));
    });

    it('returns integer channels between 0 and 255', () => {
      for (const c of mixPaints([RED, YELLOW, BLUE, WHITE])) {
        expect(Number.isInteger(c)).toBeTrue();
        expect(c).toBeGreaterThanOrEqual(0);
        expect(c).toBeLessThanOrEqual(255);
      }
    });
  });
});
