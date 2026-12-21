import { Component } from '@angular/core';
import { STEPS } from '../shared/data';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css',
})
export class HowItWorksComponent {
  steps = STEPS;
}
