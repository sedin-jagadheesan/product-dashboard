import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  templateUrl: './star-rating.component.html'
})
export class StarRatingComponent {
  @Output() ratingChange = new EventEmitter<number>();

  rate(star: number) {
    this.ratingChange.emit(star);
  }
}