import { Triple } from './paint-mixer';

/** Simple color families, used to explain a fancy name ("a kind of Green"). */
const FAMILY_COLORS: { name: string; hex: string }[] = [
  { name: 'Red', hex: '#E00000' },
  { name: 'Dark Red', hex: '#800000' },
  { name: 'Red-Orange', hex: '#FF4500' },
  { name: 'Orange', hex: '#FF8C00' },
  { name: 'Yellow-Orange', hex: '#FFC000' },
  { name: 'Yellow', hex: '#FFE000' },
  { name: 'Light Yellow', hex: '#FFFF99' },
  { name: 'Yellow-Green', hex: '#9ACD32' },
  { name: 'Green', hex: '#00A040' },
  { name: 'Light Green', hex: '#8CC88C' },
  { name: 'Dark Green', hex: '#005020' },
  { name: 'Blue-Green', hex: '#008B8B' },
  { name: 'Blue', hex: '#1E50FF' },
  { name: 'Light Blue', hex: '#8CB4F0' },
  { name: 'Dark Blue', hex: '#001F6B' },
  { name: 'Blue-Purple', hex: '#5030B0' },
  { name: 'Purple', hex: '#800080' },
  { name: 'Light Purple', hex: '#C8A0E0' },
  { name: 'Violet', hex: '#EE82EE' },
  { name: 'Pink', hex: '#FFB0C0' },
  { name: 'Light Pink', hex: '#FFDDE2' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Dark Brown', hex: '#3A2010' },
  { name: 'Light Brown', hex: '#C8A070' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Light Gray', hex: '#C8C8C8' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Dark Gray', hex: '#404040' },
  { name: 'Black', hex: '#000000' },
];

/**
 * Real color names (from CSS/X11 color names and common art and crayon names),
 * used so children hear words like Indigo, Fuchsia and Chartreuse.
 */
const RICH_COLORS: { name: string; hex: string }[] = [
  // Reds
  { name: 'Red', hex: '#FF0000' },
  { name: 'Crimson', hex: '#DC143C' },
  { name: 'Scarlet', hex: '#FF2400' },
  { name: 'Maroon', hex: '#800000' },
  { name: 'Burgundy', hex: '#800020' },
  { name: 'Cherry', hex: '#DE3163' },
  { name: 'Brick Red', hex: '#CB4154' },
  { name: 'Ruby', hex: '#9B111E' },
  { name: 'Coral', hex: '#FF7F50' },
  { name: 'Salmon', hex: '#FA8072' },
  { name: 'Tomato', hex: '#FF6347' },
  { name: 'Vermilion', hex: '#E34234' },
  // Oranges
  { name: 'Orange', hex: '#FF8000' },
  { name: 'Tangerine', hex: '#F28500' },
  { name: 'Pumpkin', hex: '#FF7518' },
  { name: 'Burnt Orange', hex: '#CC5500' },
  { name: 'Apricot', hex: '#FBCEB1' },
  { name: 'Peach', hex: '#FFE5B4' },
  { name: 'Amber', hex: '#FFBF00' },
  { name: 'Marigold', hex: '#EAA221' },
  // Yellows
  { name: 'Yellow', hex: '#FFFF00' },
  { name: 'Lemon', hex: '#FFF44F' },
  { name: 'Gold', hex: '#FFD700' },
  { name: 'Mustard', hex: '#FFDB58' },
  { name: 'Canary', hex: '#FFFF99' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Goldenrod', hex: '#DAA520' },
  { name: 'Ochre', hex: '#CC7722' },
  { name: 'Butter', hex: '#FFFF80' },
  // Greens
  { name: 'Green', hex: '#008000' },
  { name: 'Kelly Green', hex: '#4CBB17' },
  { name: 'Emerald', hex: '#50C878' },
  { name: 'Jade', hex: '#00A86B' },
  { name: 'Shamrock', hex: '#009E60' },
  { name: 'Forest Green', hex: '#228B22' },
  { name: 'Hunter Green', hex: '#355E3B' },
  { name: 'Lime', hex: '#BFFF00' },
  { name: 'Chartreuse', hex: '#7FFF00' },
  { name: 'Olive', hex: '#808000' },
  { name: 'Moss', hex: '#8A9A5B' },
  { name: 'Sage', hex: '#BCB88A' },
  { name: 'Mint', hex: '#98FF98' },
  { name: 'Pistachio', hex: '#93C572' },
  { name: 'Sea Green', hex: '#2E8B57' },
  { name: 'Spring Green', hex: '#00FF7F' },
  { name: 'Pea Green', hex: '#8EAB12' },
  // Blue-greens
  { name: 'Teal', hex: '#008080' },
  { name: 'Turquoise', hex: '#40E0D0' },
  { name: 'Aqua', hex: '#00FFFF' },
  { name: 'Aquamarine', hex: '#7FFFD4' },
  { name: 'Peacock Blue', hex: '#005F69' },
  // Blues
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Royal Blue', hex: '#4169E1' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Midnight Blue', hex: '#191970' },
  { name: 'Sky Blue', hex: '#87CEEB' },
  { name: 'Baby Blue', hex: '#89CFF0' },
  { name: 'Cornflower', hex: '#6495ED' },
  { name: 'Cobalt', hex: '#0047AB' },
  { name: 'Sapphire', hex: '#0F52BA' },
  { name: 'Denim', hex: '#1560BD' },
  { name: 'Steel Blue', hex: '#4682B4' },
  { name: 'Ultramarine', hex: '#3F00FF' },
  { name: 'Periwinkle', hex: '#CCCCFF' },
  // Purples
  { name: 'Indigo', hex: '#4B0082' },
  { name: 'Purple', hex: '#800080' },
  { name: 'Violet', hex: '#8F00FF' },
  { name: 'Lavender', hex: '#E6E6FA' },
  { name: 'Lilac', hex: '#C8A2C8' },
  { name: 'Plum', hex: '#8E4585' },
  { name: 'Orchid', hex: '#DA70D6' },
  { name: 'Amethyst', hex: '#9966CC' },
  { name: 'Eggplant', hex: '#614051' },
  { name: 'Mauve', hex: '#E0B0FF' },
  { name: 'Grape', hex: '#6F2DA8' },
  { name: 'Royal Purple', hex: '#7851A9' },
  // Pinks
  { name: 'Pink', hex: '#FFC0CB' },
  { name: 'Hot Pink', hex: '#FF69B4' },
  { name: 'Fuchsia', hex: '#FF00FF' },
  { name: 'Magenta', hex: '#FF0090' },
  { name: 'Bubblegum', hex: '#FFC1CC' },
  { name: 'Flamingo', hex: '#FC8EAC' },
  { name: 'Raspberry', hex: '#E30B5C' },
  { name: 'Blush', hex: '#DE5D83' },
  { name: 'Rose', hex: '#FF007F' },
  { name: 'Carnation', hex: '#FFA6C9' },
  // Browns
  { name: 'Brown', hex: '#964B00' },
  { name: 'Chocolate', hex: '#7B3F00' },
  { name: 'Coffee', hex: '#6F4E37' },
  { name: 'Chestnut', hex: '#954535' },
  { name: 'Rust', hex: '#B7410E' },
  { name: 'Sienna', hex: '#A0522D' },
  { name: 'Burnt Sienna', hex: '#E97451' },
  { name: 'Umber', hex: '#635147' },
  { name: 'Sepia', hex: '#704214' },
  { name: 'Mahogany', hex: '#C04000' },
  { name: 'Copper', hex: '#B87333' },
  { name: 'Bronze', hex: '#CD7F32' },
  { name: 'Cinnamon', hex: '#D2691E' },
  { name: 'Tan', hex: '#D2B48C' },
  { name: 'Khaki', hex: '#C3B091' },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Taupe', hex: '#483C32' },
  // Neutrals
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Ivory', hex: '#FFFFF0' },
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Ash Gray', hex: '#B2BEB5' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Slate Gray', hex: '#708090' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Black', hex: '#000000' },
];

export function hexToRgb(hex: string): Triple {
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h.split('').map(x => x + x).join('');
  }
  const num = parseInt(h, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbToHex([r, g, b]: Triple): string {
  return '#' + [r, g, b]
    .map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/** Converts sRGB (0-255) to CIE Lab, where distance roughly matches what eyes see. */
function rgbToLab([r, g, b]: Triple): Triple {
  const lin = (c: number) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [fx, fy, fz] = [f(x), f(y), f(z)];
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

type LabColor = { name: string; lab: Triple };

const toLab = (list: { name: string; hex: string }[]): LabColor[] =>
  list.map(c => ({ name: c.name, lab: rgbToLab(hexToRgb(c.hex)) }));

const FAMILY_LAB = toLab(FAMILY_COLORS);
const RICH_LAB = toLab(RICH_COLORS);

function nearest(rgb: Triple, list: LabColor[]): string {
  const lab = rgbToLab(rgb);
  let best = list[0];
  let bestDist = Infinity;
  for (const c of list) {
    const d = (lab[0] - c.lab[0]) ** 2 + (lab[1] - c.lab[1]) ** 2 + (lab[2] - c.lab[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best.name;
}

/**
 * Names a color two ways: its real color name (e.g. "Indigo") and the simple
 * family it belongs to (e.g. "Blue-Purple").
 */
export function nameColor(rgb: Triple): { name: string; family: string } {
  return { name: nearest(rgb, RICH_LAB), family: nearest(rgb, FAMILY_LAB) };
}
