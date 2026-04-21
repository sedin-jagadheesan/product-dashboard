import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { StarRatingComponent } from '../star-rating/star-rating.component';
import { CurrencyFormatterPipe } from '../../pipes/currency-formatter.pipe';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, StarRatingComponent, CurrencyFormatterPipe, TimeAgoPipe],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  get stockStatus(): string {
    if (this.product.stockCount === 0) return 'Out of Stock';
    if (this.product.stockCount < 5) return `Low Stock: ${this.product.stockCount} left`;
    return 'In Stock';
  }

  get borderStyle() {
    return {
      'border-top': this.product.stockCount > 0 
        ? '4px solid #10b981' 
        : '4px solid #ef4444'
    };
  }
}