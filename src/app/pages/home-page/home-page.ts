import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Hero } from '../../shared/hero/hero';
import { FacilityCard } from '../../shared/facility-card/facility-card';
import { SportTile } from '../../shared/sport-tile/sport-tile';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, Hero, FacilityCard, SportTile, SectionHeader],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
