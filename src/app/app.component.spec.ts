import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let el: HTMLElement;

  const squares = () => Array.from(el.querySelectorAll<HTMLButtonElement>('.color-square'));
  const square = (name: string) => squares().find(s => s.textContent!.trim().endsWith(name))!;
  const mixButton = () => el.querySelector<HTMLButtonElement>('.mix-button')!;
  const resultBar = () => el.querySelector<HTMLElement>('.result-display')!;

  const tap = (name: string) => {
    square(name).click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
    fixture = TestBed.createComponent(AppComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows 12 color squares', () => {
    expect(squares().length).toBe(12);
  });

  it('starts with the mix prompt and a disabled MIX button', () => {
    expect(resultBar().textContent).toContain('Select colors and mix!');
    expect(mixButton().disabled).toBeTrue();
  });

  it('enables MIX only once 2 colors are selected', () => {
    tap('Blue');
    expect(mixButton().disabled).toBeTrue();
    tap('Yellow');
    expect(mixButton().disabled).toBeFalse();
  });

  it('marks selected squares and unselects on a second tap', () => {
    tap('Red');
    expect(square('Red').classList).toContain('selected');
    expect(square('Red').getAttribute('aria-pressed')).toBe('true');
    tap('Red');
    expect(square('Red').classList).not.toContain('selected');
  });

  it('allows at most 4 selected colors', () => {
    ['Red', 'Yellow', 'Blue', 'White', 'Black'].forEach(tap);
    expect(el.querySelectorAll('.color-square.selected').length).toBe(4);
    expect(square('Black').classList).not.toContain('selected');
  });

  it('shows the mixed color, its real name and its family after MIX', () => {
    tap('Blue');
    tap('Yellow');
    mixButton().click();
    fixture.detectChanges();
    expect(resultBar().querySelector('.name')!.textContent!.trim()).toBe('Forest Green');
    expect(resultBar().querySelector('.family')!.textContent!.trim()).toBe('a kind of Green');
    expect(resultBar().style.backgroundColor).not.toBe('rgb(255, 255, 255)');
  });

  it('gives the Black square readable white text', () => {
    expect(square('Black').style.color).toBe('rgb(255, 255, 255)');
  });

  it('hides the family line when it matches the name', () => {
    tap('Red');
    tap('Blue');
    mixButton().click();
    fixture.detectChanges();
    expect(resultBar().querySelector('.name')!.textContent!.trim()).toBe('Purple');
    expect(resultBar().querySelector('.family')).toBeNull();
  });
});
