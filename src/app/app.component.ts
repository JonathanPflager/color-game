import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorSquareComponent } from './color-square/color-square.component';
import { MixButtonComponent } from './mix-button/mix-button.component';
import { ResultDisplayComponent } from './result-display/result-display.component';
import { ColorMixingService } from './color-mixing.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ColorSquareComponent, MixButtonComponent, ResultDisplayComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [ColorMixingService]
})
export class AppComponent implements OnInit {
  title = 'ColorGame';
  colors: { name: string; hex: string }[] = [];
  selectedColors: { name: string; hex: string }[] = [];
  mixedResult = '';
  mixedColor = '';
  mixedFamily = '';

  constructor(private colorMixingService: ColorMixingService) {}

  ngOnInit() {
    this.colors = this.colorMixingService.getColors();
  }

  onColorSelected(color: { name: string; hex: string }) {
    const index = this.selectedColors.findIndex(c => c.name === color.name);
    if (index > -1) {
      this.selectedColors.splice(index, 1);
    } else if (this.selectedColors.length < 4) {
      this.selectedColors.push(color);
    }
  }

  isSelected(color: { name: string; hex: string }): boolean {
    return this.selectedColors.some(c => c.name === color.name);
  }

  onMix() {
    const names = this.selectedColors.map(c => c.name);
    const result = this.colorMixingService.mixColors(names);
    this.mixedResult = result.label;
    this.mixedColor = result.hex;
    this.mixedFamily = result.family;
  }


  get mixDisabled(): boolean {
    return this.selectedColors.length < 2 || this.selectedColors.length > 4;
  }
}
