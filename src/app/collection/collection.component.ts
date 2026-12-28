import { Component } from '@angular/core';
import { DecimalPipe, LowerCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CATEGORIES, PRODUCTS } from '../shared/data';
import { Product } from '../shared/models';
import { StarsPipe } from '../shared/stars.pipe';
import { VisitService } from '../shared/visit.service';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [FormsModule, DecimalPipe, LowerCasePipe, StarsPipe],
  templateUrl: './collection.component.html',
  styleUrl: './collection.component.css',
})
export class CollectionComponent {
  filter = 'All';
  sortBy = '';
  categories = CATEGORIES;
  products: Product[] = PRODUCTS;

  constructor(public visit: VisitService) {}

  /* Category + search + sort */
  get filtered(): Product[] {
    const q = this.visit.searchText.trim().toLowerCase();
    const list = this.products.filter(
      (p) =>
        (this.visit.showFavoritesOnly || this.filterByCategory(p)) &&
        (!this.visit.showFavoritesOnly || this.visit.isFavorite(p)) &&
        (!q || p.name.toLowerCase().includes(q)),
    );
    switch (this.sortBy) {
      case 'price':  return [...list].sort((a, b) => a.price - b.price);
      case '-price': return [...list].sort((a, b) => b.price - a.price);
      case 'name':   return [...list].sort((a, b) => a.name.localeCompare(b.name));
      case 'date-oldest': return [...list].sort((a, b) => a.id - b.id);
      case 'date-newest': return [...list].sort((a, b) => b.id - a.id);
      default:       return list;
    }
  }

  setFilter(c: string): void { this.filter = c; }

  filterByCategory(p: Product): boolean {
    return this.filter === 'All' || p.wearCategory === this.filter;
  }

  getDiscount(p: Product): number {
    if (!p.oldPrice) return 0;
    return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  }

  openQuick(p: Product): void { this.visit.quick = p; }
  closeQuick(): void { this.visit.quick = null; }
}
