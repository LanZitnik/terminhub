import { Component } from '@angular/core';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';
import { StatCard } from '../../shared/stat-card/stat-card';
import { SectionHeader } from '../../shared/section-header/section-header';
import { Badge } from '../../shared/badge/badge';

@Component({
  selector: 'app-admin-page',
  imports: [PageTitle, BookingItem, StatCard, SectionHeader, Badge],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.scss',
})
export class AdminPage {}
