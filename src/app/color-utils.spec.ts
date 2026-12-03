import { readableTextColor } from './color-utils';

describe('readableTextColor', () => {
  it('uses white text on dark colors', () => {
    expect(readableTextColor('#000000')).toBe('#FFFFFF');
    expect(readableTextColor('#0000FF')).toBe('#FFFFFF');
    expect(readableTextColor('#800080')).toBe('#FFFFFF');
  });

  it('uses black text on light colors', () => {
    expect(readableTextColor('#FFFFFF')).toBe('#000000');
    expect(readableTextColor('#FFFF00')).toBe('#000000');
    expect(readableTextColor('#FFC0CB')).toBe('#000000');
  });

  it('treats an empty value as white', () => {
    expect(readableTextColor('')).toBe('#000000');
  });
});
