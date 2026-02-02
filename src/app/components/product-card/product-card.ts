import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html'
})
export class ProductCardComponent {
  @Input() name = '';
  @Input() description = '';
  @Input() price = 0;
  @Input() image = '';
  @Input() category = '';
}

