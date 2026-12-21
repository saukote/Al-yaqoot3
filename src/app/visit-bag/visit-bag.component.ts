import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { OWNER_WHATSAPP } from '../shared/data';
import { VisitService } from '../shared/visit.service';

/* Floating WhatsApp link + Visit Bag modal + toast */
@Component({
  selector: 'app-visit-bag',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './visit-bag.component.html',
  styleUrl: './visit-bag.component.css',
})
export class VisitBagComponent {
  ownerWhatsapp = OWNER_WHATSAPP;

  constructor(public visit: VisitService) {}

  bookNow(): void {
    this.visit.showCart = false;
    this.visit.scrollTo('book');
  }
}
