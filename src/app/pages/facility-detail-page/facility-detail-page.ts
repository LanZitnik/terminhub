import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faClock, faEuroSign, faLayerGroup, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { TimeSlot } from '../../shared/time-slot/time-slot';
import { FacilityCard } from '../../shared/facility-card/facility-card';
import { SectionHeader } from '../../shared/section-header/section-header';
import { Badge } from '../../shared/badge/badge';

@Component({
  selector: 'app-facility-detail-page',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    FaIconComponent,
    PageTitle,
    TimeSlot,
    FacilityCard,
    SectionHeader,
    Badge,
  ],
  templateUrl: './facility-detail-page.html',
  styleUrl: './facility-detail-page.scss',
})
export class FacilityDetailPage {
  // Privzeto izbran datum v koledarju (Material Datepicker)
  protected readonly selectedDate = new Date(2026, 11, 15);
  protected readonly today = new Date(2026, 11, 8);

  protected readonly icons = {
    back: faArrowLeft,
    location: faLocationDot,
    surface: faLayerGroup,
    hours: faClock,
    price: faEuroSign,
  };
}
