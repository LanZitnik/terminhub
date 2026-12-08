import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { Badge } from '../badge/badge';

@Component({
  selector: 'app-booking-item',
  imports: [Badge, MatButton, FaIconComponent],
  templateUrl: './booking-item.html',
  styleUrl: './booking-item.scss',
})
export class BookingItem {
  protected readonly icons = {
    cancel: faXmark,
  };
}
