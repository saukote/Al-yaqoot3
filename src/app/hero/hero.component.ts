import { Component } from '@angular/core';
import { VisitService } from '../shared/visit.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  constructor(private visit: VisitService) {}

  goTo(id: 'collection' | 'book'): void {
    this.visit.scrollTo(id);
  }
}
