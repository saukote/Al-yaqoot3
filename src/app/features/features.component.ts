import { Component } from '@angular/core';
import { HOME_VISIT_HIGHLIGHTS, HOME_VISIT_PHOTOS, REVIEWS, SITE_STATS } from '../shared/data';
import { ModalComponent } from '../shared/modal/modal.component';
import { StarsPipe } from '../shared/stars.pipe';
import { VisitService } from '../shared/visit.service';

export type FeatureKey = 'quality' | 'visit' | 'pricing' | 'love';

/* Four clickable feature cards + their popups (uses the reusable <app-modal>) */
@Component({
  selector: 'app-features',
  standalone: true,
  imports: [ModalComponent, StarsPipe],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css',
})
export class FeaturesComponent {
  cards: { key: FeatureKey; title: string; text: string }[] = [
    { key: 'quality', title: 'Premium Quality', text: 'Carefully selected fabrics, fine finishing and elegant detailing.' },
    { key: 'visit', title: 'Home Visit', text: 'Try your favourite styles in the comfort of your home.' },
    { key: 'pricing', title: 'Transparent Pricing', text: 'No hidden charges. Pay only for what you love.' },
    { key: 'love', title: 'Customer Love', text: 'Real experiences and beautiful memories from our customers.' },
  ];

  active: FeatureKey | null = null;

  /* Customer Love popup data (existing project data; empty states when missing) */
  reviews = REVIEWS;
  photos = HOME_VISIT_PHOTOS;
  highlights = HOME_VISIT_HIGHLIGHTS;
  totalVisits = SITE_STATS.homeVisits;
  reviewIndex = 0;

  constructor(private visit: VisitService) {}

  get activeTitle(): string {
    return this.cards.find((c) => c.key === this.active)?.title ?? '';
  }

  open(key: FeatureKey): void {
    this.reviewIndex = 0;
    this.active = key;
  }

  onClosed(): void {
    this.active = null;
  }

  /* Popup buttons connect to the existing sections / booking flow */
  goTo(id: 'book' | 'collection'): void {
    this.active = null;
    setTimeout(() => this.visit.scrollTo(id), 60);
  }

  prev(): void {
    this.reviewIndex = (this.reviewIndex - 1 + this.reviews.length) % this.reviews.length;
  }

  next(): void {
    this.reviewIndex = (this.reviewIndex + 1) % this.reviews.length;
  }

  initials(name: string): string {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  }
}
