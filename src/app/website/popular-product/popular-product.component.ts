import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-popular-product',
  standalone: true,
  imports: [],
  templateUrl: './popular-product.component.html',
  styleUrl: './popular-product.component.scss',
})
export class PopularProductComponent {
  counter = 0;
  currentIndex = 0;
  totalCards = 4;

  public counter1 = signal<number>(0);

  public plusCounter(): void {
    this.counter1.update((value) => value + 1);
  }
  public munisCounter(): void {
    this.counter1.update((value) => (value > 0 ? value - 1 : 0));
  }

  public count(value: string) {
    switch (value) {
      case '+':
        this.counter++;
        break;
      case '-':
        this.counter--;
        break;
      default:
        this.counter = 0;
        break;
    }
  }

  public previousSlide() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.totalCards - 1;
    }
  }

  public nextSlide() {
    if (this.currentIndex < this.totalCards - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0;
    }
  }
}
