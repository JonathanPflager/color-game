import { Injectable } from '@angular/core';
import { mixPaints, Paint } from './paint-mixer';
import { nameColor, rgbToHex } from './color-names';

export interface GameColor {
  name: string;
  /** Color shown on the square. */
  hex: string;
  /** How the color behaves as paint when mixed. */
  paint: Paint;
}

export interface MixResult {
  label: string;
  family: string;
  hex: string;
}

@Injectable({
  providedIn: 'root'
})
export class ColorMixingService {
  private colors: GameColor[] = [
    { name: 'Pink',   hex: '#FFC0CB', paint: { ryb: [0.3, 0, 0],   black: 0 } },
    { name: 'Red',    hex: '#FF0000', paint: { ryb: [1, 0, 0],     black: 0 } },
    { name: 'Orange', hex: '#FFA500', paint: { ryb: [0.6, 1, 0],   black: 0 } },
    { name: 'Yellow', hex: '#FFFF00', paint: { ryb: [0, 1, 0],     black: 0 } },
    { name: 'Green',  hex: '#008000', paint: { ryb: [0, 1, 1],     black: 0.2 } },
    { name: 'Blue',   hex: '#0000FF', paint: { ryb: [0, 0, 1],     black: 0 } },
    { name: 'White',  hex: '#FFFFFF', paint: { ryb: [0, 0, 0],     black: 0 } },
    { name: 'Black',  hex: '#000000', paint: { ryb: [0, 0, 0],     black: 1 } },
    { name: 'Brown',  hex: '#8B4513', paint: { ryb: [1, 0.8, 0.5], black: 0 } },
    { name: 'Gray',   hex: '#808080', paint: { ryb: [0, 0, 0],     black: 0.5 } },
    { name: 'Purple', hex: '#800080', paint: { ryb: [1, 0, 1],     black: 0 } },
    { name: 'Violet', hex: '#EE82EE', paint: { ryb: [0.5, 0, 0.5], black: 0 } }
  ];

  getColors(): GameColor[] {
    return this.colors;
  }

  /**
   * Mixes the selected colors the way paint mixes (blue + yellow = green).
   * Returns the mixed color, its real color name (e.g. "Indigo") and the
   * simple color family it belongs to (e.g. "Blue-Purple").
   */
  mixColors(selected: string[]): MixResult {
    const paints = this.colors.filter(c => selected.includes(c.name)).map(c => c.paint);
    if (paints.length < 2 || paints.length > 4) {
      return { label: '', family: '', hex: '' };
    }
    const rgb = mixPaints(paints);
    const { name, family } = nameColor(rgb);
    return { label: name, family, hex: rgbToHex(rgb) };
  }
}
