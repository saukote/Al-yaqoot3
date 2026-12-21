import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { StatsComponent } from './stats/stats.component';
import { FeaturesComponent } from './features/features.component';
import { HowItWorksComponent } from './how-it-works/how-it-works.component';
import { CollectionComponent } from './collection/collection.component';
import { WhyUsComponent } from './why-us/why-us.component';
import { ReviewsComponent } from './reviews/reviews.component';
import { BookingComponent } from './booking/booking.component';
import { FooterComponent } from './footer/footer.component';
import { VisitBagComponent } from './visit-bag/visit-bag.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent, HeroComponent, StatsComponent, FeaturesComponent, HowItWorksComponent,
    CollectionComponent, WhyUsComponent, ReviewsComponent, BookingComponent, FooterComponent,
    VisitBagComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {}
