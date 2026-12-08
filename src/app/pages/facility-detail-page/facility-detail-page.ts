import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageTitle } from '../../shared/page-title/page-title';
import { TimeSlot } from '../../shared/time-slot/time-slot';
import { FacilityCard } from '../../shared/facility-card/facility-card';

@Component({
  selector: 'app-facility-detail-page',
  imports: [RouterLink, PageTitle, TimeSlot, FacilityCard],
  templateUrl: './facility-detail-page.html',
  styleUrl: './facility-detail-page.scss',
})
export class FacilityDetailPage {}
