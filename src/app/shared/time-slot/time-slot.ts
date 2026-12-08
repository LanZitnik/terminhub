import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';
import { Badge } from '../badge/badge';

@Component({
  selector: 'app-time-slot',
  imports: [Badge, MatButton, FaIconComponent],
  templateUrl: './time-slot.html',
  styleUrl: './time-slot.scss',
})
export class TimeSlot {
  protected readonly icons = {
    clock: faClock,
  };
}
