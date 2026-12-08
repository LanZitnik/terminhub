import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Hero } from '../../shared/hero/hero';
import { FacilityCard } from '../../shared/facility-card/facility-card';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, Hero, FacilityCard],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
