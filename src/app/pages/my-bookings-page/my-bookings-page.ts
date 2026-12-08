import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';
import { StatCard } from '../../shared/stat-card/stat-card';

@Component({
  selector: 'app-my-bookings-page',
  imports: [MatTabsModule, PageTitle, BookingItem, StatCard],
  templateUrl: './my-bookings-page.html',
  styleUrl: './my-bookings-page.scss',
})
export class MyBookingsPage {}
