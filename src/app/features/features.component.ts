import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HOME_VISIT_HIGHLIGHTS, HOME_VISIT_PHOTOS, OWNER_WHATSAPP, REVIEWS, SITE_STATS } from '../shared/data';
import { ModalComponent } from '../shared/modal/modal.component';
import { StarsPipe } from '../shared/stars.pipe';
import { VisitService } from '../shared/visit.service';

export type FeatureKey = 'quality' | 'visit' | 'pricing' | 'love';

/* Four clickable feature cards + their popups (uses the reusable <app-modal>) */
@Component({
  selector: 'app-features',
  standalone: true,
  imports: [FormsModule, ModalComponent, StarsPipe],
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
  showReviewForm = false;
  reviewMessage = '';
  reviewError = '';
  reviewDraft = { name: '', city: '', rating: 5, text: '' };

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

  submitReview(form: NgForm): void {
    this.reviewError = '';
    this.reviewMessage = '';

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const message = [
      'Customer Review Submission - Al Yaqoot Fashion',
      '',
      `Name: ${this.reviewDraft.name.trim()}`,
      `City: ${this.reviewDraft.city.trim()}`,
      `Rating: ${this.reviewDraft.rating} / 5`,
      '',
      'Review:',
      this.reviewDraft.text.trim(),
      '',
      'Please review this submission for publication.',
    ].join('\n');
    const url = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(url, '_blank');

    if (!whatsappWindow) {
      this.reviewError = 'WhatsApp could not be opened. Please allow popups and try again.';
      return;
    }

    whatsappWindow.opener = null;
    this.reviewMessage = 'WhatsApp opened. Send the message to submit your review for approval.';
  }

  initials(name: string): string {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  }
}
