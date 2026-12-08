import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faBasketball,
  faBolt,
  faBuilding,
  faCalendarDays,
  faFeatherPointed,
  faFutbol,
  faMobileScreen,
  faPersonRunning,
  faTableTennisPaddleBall,
  faVolleyball,
} from '@fortawesome/free-solid-svg-icons';
import { Hero } from '../../shared/hero/hero';
import { FacilityCard } from '../../shared/facility-card/facility-card';
import { SportTile } from '../../shared/sport-tile/sport-tile';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, MatButton, FaIconComponent, Hero, FacilityCard, SportTile, SectionHeader],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  // Font Awesome ikone, uvožene v TypeScript in prikazane z <fa-icon>
  protected readonly icons = {
    // športi
    football: faFutbol,
    basketball: faBasketball,
    tennis: faTableTennisPaddleBall,
    badminton: faFeatherPointed,
    volleyball: faVolleyball,
    // prednosti
    calendar: faCalendarDays,
    mobile: faMobileScreen,
    fast: faBolt,
    // ciljne skupine
    players: faPersonRunning,
    facility: faBuilding,
    arrow: faArrowRight,
  };
}
