/** Returns black or white, whichever reads better on the given background hex color. */
export function readableTextColor(hex: string): string {
  let h = (hex || '#ffffff').replace('#', '');
  if (h.length === 3) {
    h = h.split('').map(x => x + x).join('');
  }
  const num = parseInt(h, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  // Perceived brightness (ITU-R BT.601 weights)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 140 ? '#000000' : '#FFFFFF';
}
