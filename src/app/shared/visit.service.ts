import { Injectable } from '@angular/core';
import { BookingRecord, OutfitSelectionType, Product, VisitSelection } from './models';

/* ===== SHARED STATE: Visit Bag, toast, quick view, search ===== */
@Injectable({ providedIn: 'root' })
export class VisitService {
  private readonly favoritesStorageKey = 'al-yaqoot-favorites';
  favorites: number[] = this.loadFavorites();
  showFavoritesOnly = false;
  private visitSelections: VisitSelection[] = [];
  private nextSelectionId = 1;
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

  get selections(): VisitSelection[] {
    return this.visitSelections;
  }

  get mainSelections(): VisitSelection[] {
    return this.visitSelections.filter((selection) => selection.type === 'main');
  }

  get additionalSelections(): VisitSelection[] {
    return this.visitSelections.filter((selection) => selection.type === 'additional');
  }

  get mainCount(): number {
    return this.mainSelections.length;
  }

  get additionalCount(): number {
    return this.additionalSelections.length;
  }

  get selected(): Product[] {
    return this.visitSelections.map((selection) => selection.product);
  }

  set selected(products: Product[]) {
    this.visitSelections = products.map((product) => this.createSelection(product, 'main'));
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

  addToVisit(p: Product, type: OutfitSelectionType = 'main'): void {
    if (type === 'additional' && this.additionalCount >= 3) {
      alert([
        'Maximum 3 Additional Outfits Allowed',
        '',
        'You can select up to 3 additional outfits to explore during your Home Visit.',
        '',
        `Main outfits selected: ${this.mainCount}`,
        `Additional outfits selected: ${this.additionalCount}`,
        `Total outfits selected: ${this.selected.length}`,
      ].join('\n'));
      return;
    }
    this.visitSelections.push(this.createSelection(p, type));
    this.showToast(type === 'additional' ? 'Added to Additional Outfits' : 'Added to Main Outfits');
  }

  removeFromVisit(p: Product): void {
    const index = this.visitSelections.findIndex((selection) => selection.product === p);
    const fallbackIndex = this.visitSelections.findIndex((selection) => selection.product.id === p.id);
    const removeIndex = index >= 0 ? index : fallbackIndex;
    if (removeIndex >= 0) this.visitSelections.splice(removeIndex, 1);
  }

  removeSelection(selectionId: number): void {
    this.visitSelections = this.visitSelections.filter((selection) => selection.selectionId !== selectionId);
  }

  clearSelection(): void {
    this.visitSelections = [];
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

  private createSelection(product: Product, type: OutfitSelectionType): VisitSelection {
    return {
      selectionId: this.nextSelectionId++,
      type,
      product: { ...product },
    };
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
