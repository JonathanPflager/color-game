import { hexToRgb, nameColor, rgbToHex } from './color-names';

describe('color-names', () => {
  it('hexToRgb parses 6- and 3-digit hex', () => {
    expect(hexToRgb('#FF8000')).toEqual([255, 128, 0]);
    expect(hexToRgb('#fff')).toEqual([255, 255, 255]);
  });

  it('rgbToHex formats, rounds and clamps', () => {
    expect(rgbToHex([255, 128, 0])).toBe('#FF8000');
    expect(rgbToHex([0.4, 15.6, 300])).toBe('#0010FF');
  });

  it('gives real color names for exact matches', () => {
    expect(nameColor([0x4B, 0x00, 0x82]).name).toBe('Indigo');
    expect(nameColor([0xFF, 0x00, 0xFF]).name).toBe('Fuchsia');
    expect(nameColor([0x7F, 0xFF, 0x00]).name).toBe('Chartreuse');
    expect(nameColor([0x00, 0x80, 0x80]).name).toBe('Teal');
  });

  it('gives the closest real name for in-between colors', () => {
    expect(nameColor([0x4A, 0x02, 0x80]).name).toBe('Indigo');
    expect(nameColor([0x80, 0x00, 0x02]).name).toBe('Maroon');
  });

  it('gives a simple family for every color', () => {
    expect(nameColor([0x4B, 0x00, 0x82]).family).toBe('Blue-Purple');
    expect(nameColor([0x00, 0xA8, 0x33]).family).toBe('Green');
    expect(nameColor([255, 128, 0]).family).toBe('Orange');
    expect(nameColor([255, 128, 128]).family).toBe('Pink');
    expect(nameColor([128, 128, 128]).family).toBe('Gray');
  });
});
