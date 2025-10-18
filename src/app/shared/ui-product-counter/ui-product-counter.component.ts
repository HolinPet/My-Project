import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-ui-product-counter',
  standalone: true,
  imports: [],
  templateUrl: './ui-product-counter.component.html',
  styleUrl: './ui-product-counter.component.scss',
})
export class UiProductCounterComponent {
  @Input() initial = 0;
  @Output() changed = new EventEmitter<number>();

  count = signal(this.initial);

  increase() {
    this.count.update((v) => v + 1);
    this.changed.emit(this.count());
  }

  decrease() {
    if (this.count() > 0) {
      this.count.update((v) => v - 1);
      this.changed.emit(this.count());
    }
  }
}
