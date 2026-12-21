import { Component } from '@angular/core';
import { REVIEWS } from '../shared/data';
import { StarsPipe } from '../shared/stars.pipe';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [StarsPipe],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.css',
})
export class ReviewsComponent {
  reviews = REVIEWS;
}
