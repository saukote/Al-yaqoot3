import { Component } from '@angular/core';
import { SITE_STATS } from '../shared/data';

/* Statistics strip directly below the hero. Values come from SITE_STATS in shared/data.ts */
@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css',
})
export class StatsComponent {
  stats = [
    { value: SITE_STATS.rating, label: 'Customer Rating', note: SITE_STATS.ratingNote, star: true },
    { value: SITE_STATS.homeVisits, label: 'Home Visits Done', note: '', star: false },
    { value: SITE_STATS.designs, label: 'Designs', note: '', star: false },
  ];
}
