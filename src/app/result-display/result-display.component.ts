import { Component, Input } from '@angular/core';
import { readableTextColor } from '../color-utils';

@Component({
  selector: 'app-result-display',
  standalone: true,
  templateUrl: './result-display.component.html',
  styleUrls: ['./result-display.component.css']
})
export class ResultDisplayComponent {
  @Input() result = '';
  @Input() family = '';
  @Input() color = '';

  get textColor(): string {
    return readableTextColor(this.color || '#FFFFFF');
  }
}
