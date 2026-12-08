import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageTitle } from '../../shared/page-title/page-title';
import { TimeSlot } from '../../shared/time-slot/time-slot';

@Component({
  selector: 'app-facility-detail-page',
  imports: [RouterLink, PageTitle, TimeSlot],
  templateUrl: './facility-detail-page.html',
  styleUrl: './facility-detail-page.css',
})
export class FacilityDetailPage {}
