import { Component } from '@angular/core';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';
import { StatCard } from '../../shared/stat-card/stat-card';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-my-bookings-page',
  imports: [PageTitle, BookingItem, StatCard, SectionHeader],
  templateUrl: './my-bookings-page.html',
  styleUrl: './my-bookings-page.scss',
})
export class MyBookingsPage {}
