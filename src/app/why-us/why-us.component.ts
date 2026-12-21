import { Component } from '@angular/core';
import { BENEFITS } from '../shared/data';

@Component({
  selector: 'app-why-us',
  standalone: true,
  templateUrl: './why-us.component.html',
  styleUrl: './why-us.component.css',
})
export class WhyUsComponent {
  benefits = BENEFITS;
}
