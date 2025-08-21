import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appPhoneMask]',
  standalone: true,
})
export class PhoneMaskDirective {
  constructor(private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');

    if (value.startsWith('8')) {
      value = '7' + value.slice(1);
    }
    if (!value.startsWith('7')) {
      value = '7' + value;
    }

    value = value.slice(0, 11);

    let formatted = '+7';
    if (value.length > 1) {
      formatted += value.slice(1);
    }

    input.value = formatted;
    this.ngControl.control?.setValue(formatted, { emitEvent: false });
  }
}
