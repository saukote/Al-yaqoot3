import { Pipe, PipeTransform } from '@angular/core';

/* Turns a rating like 4.7 into ★★★★★ */
@Pipe({ name: 'stars', standalone: true })
export class StarsPipe implements PipeTransform {
  transform(rating: number): string {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
