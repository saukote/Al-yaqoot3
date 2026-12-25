import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { CITIES, OWNER_WHATSAPP, SLOTS } from '../shared/data';
import { BookingForm, BookingRecord } from '../shared/models';
import { ModalComponent } from '../shared/modal/modal.component';
import { VisitService } from '../shared/visit.service';

const MIN_ITEMS = 3;
const MAX_ITEMS = 10;

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, DecimalPipe, ModalComponent],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css',
})
export class BookingComponent {
  slots = SLOTS;
  cities = CITIES;
  minItems = MIN_ITEMS;
  maxItems = MAX_ITEMS;
  today = this.toIsoDate(new Date());

  booking: BookingForm = this.emptyBooking();
  errorMsg = '';
  successMsg = '';
  waBlocked = false; // true if the browser blocked the WhatsApp popup
  termsOpen = false;

  constructor(public visit: VisitService) {}

  /* How many more outfits are needed before booking */
  get needMore(): number {
    return Math.max(0, MIN_ITEMS - this.visit.selected.length);
  }

  openTerms(): void {
    this.termsOpen = true;
  }

  private emptyBooking(): BookingForm {
    return { name: '', phone: '', address: '', date: '', slot: '', city: '', agree: false };
  }

  /* Local yyyy-MM-dd (avoids UTC off-by-one for Indian time) */
  private toIsoDate(d: Date): string {
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  private prettyDate(iso: string): string {
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  }

  private inr(n: number): string {
    return n.toLocaleString('en-IN');
  }

  /* Field checks used by the template for inline error messages */
  nameBad(): boolean { return this.booking.name.trim().length < 2; }
  phoneBad(): boolean { return !/^[6-9][0-9]{9}$/.test(this.booking.phone); }
  addressBad(): boolean { return this.booking.address.trim().length < 10; }
  dateBad(): boolean { return !this.booking.date || this.booking.date < this.today; }

  /* Validate -> ID -> LocalStorage -> success message -> open WhatsApp */
  confirmBooking(form: NgForm): void {
    this.errorMsg = '';
    this.successMsg = '';
    this.waBlocked = false;
    const b = this.booking;

    const fieldsBad =
      this.nameBad() || this.phoneBad() || this.addressBad() || this.dateBad() ||
      !b.slot || !b.city || !b.agree;
    if (fieldsBad) {
      this.errorMsg = 'Please fix the highlighted fields and accept the terms.';
      return;
    }
    const count = this.visit.selected.length;
    if (count < MIN_ITEMS || count > MAX_ITEMS) {
      this.errorMsg = `Please select between ${MIN_ITEMS} and ${MAX_ITEMS} outfits before booking.`;
      return;
    }

    const items = this.visit.selected.map((p) => ({ ...p }));
    const record: BookingRecord = {
      booking: { ...b, name: b.name.trim(), address: b.address.trim(), date: this.prettyDate(b.date) },
      items,
      bookingId: 'YQ-2026-' + Math.floor(1000 + Math.random() * 9000),
      timestamp: new Date().toISOString(),
      status: 'PENDING CONFIRMATION',
    };

    try {
      const all: BookingRecord[] = JSON.parse(localStorage.getItem('yaqoot_bookings') || '[]');
      all.push(record);
      localStorage.setItem('yaqoot_bookings', JSON.stringify(all));
    } catch (e) {
      console.warn('LocalStorage unavailable', e);
    }

    this.visit.lastBooking = record;
    this.successMsg =
      `Thank you ${record.booking.name}! Your Home Visit request is pending confirmation. ` +
      `Booking ID: ${record.bookingId}. Send the WhatsApp message to Al Yaqoot to complete your request.`;

    /* Open WhatsApp now (still inside the click, so popup blockers allow it) */
    this.openWhatsApp();

    /* Clear the form and the bag */
    form.resetForm();
    this.booking = this.emptyBooking();
    this.visit.selected = [];
  }

  /* Message sent to the OWNER only */
  buildMessage(r: BookingRecord): string {
    const lines = r.items.map(
      (p, i) => `${i + 1}. ${p.name}${p.size ? ' (Size ' + p.size + ')' : ''} - Rs.${this.inr(p.price)}`,
    );
    return [
      'New Home Visit Booking - Al Yaqoot Fashion',
      '',
      `Booking ID: ${r.bookingId}`,
      '',
      'Customer Details:',
      `Name: ${r.booking.name}`,
      `Mobile: ${r.booking.phone}`,
      `Address: ${r.booking.address}, ${r.booking.city}`,
      '',
      'Visit Schedule:',
      `Date: ${r.booking.date}`,
      `Time Slot: ${r.booking.slot}`,
      '',
      `Selected Outfits (${r.items.length}):`,
      ...lines,
      '',
      'Payment: Cash / UPI after trial, no advance',
      `Booking Status: ${r.status}`,
    ].join('\n');
  }

  /* Used for the first automatic open AND the "Send Details Again" button */
  openWhatsApp(): void {
    const r = this.visit.lastBooking;
    if (!r) return;
    const url = `https://wa.me/${OWNER_WHATSAPP}?text=` + encodeURIComponent(this.buildMessage(r));
    const win = window.open(url, '_blank');
    this.waBlocked = !win;
  }
}
