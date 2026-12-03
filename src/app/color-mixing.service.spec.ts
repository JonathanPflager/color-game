import { ColorMixingService } from './color-mixing.service';

describe('ColorMixingService', () => {
  let service: ColorMixingService;

  beforeEach(() => {
    service = new ColorMixingService();
  });

  it('offers the 12 required colors', () => {
    expect(service.getColors().map(c => c.name)).toEqual([
      'Pink', 'Red', 'Orange', 'Yellow', 'Green', 'Blue',
      'White', 'Black', 'Brown', 'Gray', 'Purple', 'Violet'
    ]);
  });

  const expectations: [string[], string][] = [
    [['Blue', 'Yellow'], 'Green'],
    [['Red', 'Yellow'], 'Orange'],
    [['Red', 'Blue'], 'Purple'],
    [['Red', 'White'], 'Pink'],
    [['Blue', 'White'], 'Light Blue'],
    [['Black', 'White'], 'Gray'],
    [['Yellow', 'White'], 'Light Yellow'],
    [['Blue', 'Black'], 'Dark Blue'],
  ];
  for (const [colors, family] of expectations) {
    it(`${colors.join(' + ')} = a kind of ${family}`, () => {
      expect(service.mixColors(colors).family).toBe(family);
    });
  }

  it('mixing all three primaries gives a brown', () => {
    expect(service.mixColors(['Red', 'Yellow', 'Blue']).family).toContain('Brown');
  });

  it('names results with real color names', () => {
    expect(service.mixColors(['Blue', 'Yellow']).label).toBe('Forest Green');
    expect(service.mixColors(['Red', 'Black']).label).toBe('Maroon');
    expect(service.mixColors(['Blue', 'White']).label).toBe('Cornflower');
  });

  it('returns a hex color with the label', () => {
    expect(service.mixColors(['Red', 'Blue']).hex).toMatch(/^#[0-9A-F]{6}$/);
  });

  it('accepts up to 4 colors', () => {
    expect(service.mixColors(['Red', 'Yellow', 'Blue', 'White']).label).not.toBe('');
  });

  it('rejects fewer than 2 or more than 4 colors', () => {
    const empty = { label: '', family: '', hex: '' };
    expect(service.mixColors(['Red'])).toEqual(empty);
    expect(service.mixColors(['Red', 'Yellow', 'Blue', 'White', 'Black'])).toEqual(empty);
  });

  it('ignores unknown color names', () => {
    expect(service.mixColors(['Red', 'Sparkly'])).toEqual({ label: '', family: '', hex: '' });
  });
});
