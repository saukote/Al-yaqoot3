import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VisitService } from '../shared/visit.service';

/* Announcement bar + sticky header */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  menuOpen = false;
  showSearch = false;
  activeSection = 'home';

  /* Each item scrolls to an existing section (ids unchanged) */
  menu = [
    { label: 'Home', id: 'home' },
    { label: 'Explore Collection', id: 'collection' },
    { label: 'How Home Visit Work', id: 'how' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'About Us', id: 'why' },
    { label: 'Book Home Visit', id: 'book' },
  ];

  constructor(public visit: VisitService) {}

  navTo(id: string): void {
    this.menuOpen = false;
    this.activeSection = id;
    this.visit.scrollTo(id);
  }

  openWishlist(): void {
    this.menuOpen = false;
    this.visit.searchText = '';
    this.visit.showFavoritesOnly = true;
    this.visit.scrollTo('collection');
  }
}
