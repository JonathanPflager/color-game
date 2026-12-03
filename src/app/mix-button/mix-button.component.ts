import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-mix-button',
  standalone: true,
  templateUrl: './mix-button.component.html',
  styleUrls: ['./mix-button.component.css']
})
export class MixButtonComponent {
  @Input() disabled = true;
  @Output() mix = new EventEmitter<void>();

  onMix() {
    this.mix.emit();
  }
}