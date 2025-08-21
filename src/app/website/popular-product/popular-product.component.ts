import { Component } from '@angular/core';

@Component({
  selector: 'app-popular-product',
  standalone: true,
  imports: [],
  templateUrl: './popular-product.component.html',
  styleUrl: './popular-product.component.scss',
})
export class PopularProductComponent {
  counter = 0;
  count(value: string) {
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
}
