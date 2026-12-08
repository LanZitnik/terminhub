import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-facility-card',
  imports: [RouterLink, MatButton, FaIconComponent],
  templateUrl: './facility-card.html',
  styleUrl: './facility-card.scss',
})
export class FacilityCard {
  protected readonly icons = {
    location: faLocationDot,
  };
}
