import { Component } from '@angular/core';
import { PageTitle } from '../../shared/page-title/page-title';
import { FilterBar } from '../../shared/filter-bar/filter-bar';
import { FacilityCard } from '../../shared/facility-card/facility-card';

@Component({
  selector: 'app-facilities-page',
  imports: [PageTitle, FilterBar, FacilityCard],
  templateUrl: './facilities-page.html',
  styleUrl: './facilities-page.scss',
})
export class FacilitiesPage {}
