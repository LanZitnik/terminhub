import { Component } from '@angular/core';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';

@Component({
  selector: 'app-my-bookings-page',
  imports: [PageTitle, BookingItem],
  templateUrl: './my-bookings-page.html',
  styleUrl: './my-bookings-page.css',
})
export class MyBookingsPage {}
