import { Component } from '@angular/core';
import { OWNER_PHONE_DISPLAY } from '../shared/data';
import { VisitService } from '../shared/visit.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  phone = OWNER_PHONE_DISPLAY;
  links = [
    { label: 'Home', id: 'home' },
    { label: 'Collection', id: 'collection' },
    { label: 'How It Works', id: 'how' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Book Visit', id: 'book' },
  ];
  constructor(public visit: VisitService) {}
}
