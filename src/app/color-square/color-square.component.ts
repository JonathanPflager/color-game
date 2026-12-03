import { Component, Input, Output, EventEmitter } from '@angular/core';
import { readableTextColor } from '../color-utils';

@Component({
  selector: 'app-color-square',
  standalone: true,
  templateUrl: './color-square.component.html',
  styleUrls: ['./color-square.component.css']
})
export class ColorSquareComponent {
  @Input() color!: { name: string; hex: string };
  @Input() isSelected = false;
  @Output() selected = new EventEmitter<{ name: string; hex: string }>();

  get textColor(): string {
    return readableTextColor(this.color.hex);
  }

  onClick() {
    this.selected.emit(this.color);
  }
}
