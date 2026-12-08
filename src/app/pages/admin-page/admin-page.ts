import { Component } from '@angular/core';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';

@Component({
  selector: 'app-admin-page',
  imports: [PageTitle, BookingItem],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.css',
})
export class AdminPage {}
