import { Injectable } from '@angular/core';
import { BookingRecord, Product } from './models';

/* ===== SHARED STATE: Visit Bag, toast, quick view, search ===== */
@Injectable({ providedIn: 'root' })
export class VisitService {
  private readonly favoritesStorageKey = 'al-yaqoot-favorites';
  favorites: number[] = this.loadFavorites();
  showFavoritesOnly = false;
  selected: Product[] = [];
  showCart = false;
  quick: Product | null = null;
  searchText = '';
  lastBooking: BookingRecord | null = null;

  toast = '';
  toastWarn = false;
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  get total(): number {
    return this.selected.reduce((t, p) => t + p.price, 0);
  }

  isFavorite(p: Product): boolean {
    return this.favorites.includes(p.id);
  }

  toggleFavorite(p: Product): void {
    const wasFavorite = this.isFavorite(p);
    const previousFavorites = this.favorites;
    this.favorites = wasFavorite
      ? this.favorites.filter((id) => id !== p.id)
      : [...this.favorites, p.id];

    try {
      localStorage.setItem(this.favoritesStorageKey, JSON.stringify(this.favorites));
      this.showToast(wasFavorite ? 'Removed from favorites' : 'Added to favorites');
    } catch (error) {
      this.favorites = previousFavorites;
      console.error('Unable to save favorites to local storage.', error);
      this.showToast('Could not save favorite in this browser', true);
    }
  }

  addToVisit(p: Product): void {
    if (this.selected.some((x) => x.id === p.id)) {
      alert('Already added');
      return;
    }
    if (this.selected.length >= 10) {
      this.showToast('Maximum 10 outfits allowed', true);
      return;
    }
    this.selected.push({ ...p });
    this.showToast('Added to Visit Bag');
  }

  removeFromVisit(p: Product): void {
    this.selected = this.selected.filter((x) => x.id !== p.id);
  }

  showToast(msg: string, warn = false): void {
    this.toast = msg;
    this.toastWarn = warn;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toast = ''), 2200);
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private loadFavorites(): number[] {
    try {
      const saved = localStorage.getItem(this.favoritesStorageKey);
      if (!saved) return [];

      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every((id: unknown): id is number => Number.isSafeInteger(id))) {
        throw new Error('Stored favorites must be an array of product IDs.');
      }
      return [...new Set(parsed)];
    } catch (error) {
      console.error('Unable to load favorites from local storage.', error);
      return [];
    }
  }
}
