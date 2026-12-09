import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBars,
  faCalendarCheck,
  faChevronDown,
  faGaugeHigh,
  faRightFromBracket,
  faRightToBracket,
  faUserPen,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';

/** Prijavljen uporabnik, kot ga prikaže glava (zaenkrat statični primer) */
interface DemoUser {
  name: string;
  initials: string;
  email: string;
  role: string;
  admin: boolean;
}

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatButton,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatDivider,
    FaIconComponent,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // Font Awesome ikone, uvožene v TypeScript in prikazane z <fa-icon>
  protected readonly icons = {
    menu: faBars,
    login: faRightToBracket,
    register: faUserPlus,
    logout: faRightFromBracket,
    bookings: faCalendarCheck,
    dashboard: faGaugeHigh,
    profile: faUserPen,
    chevron: faChevronDown,
  };

  /*
   * Prave prijave še ni (načrtovana z zalednim delom in JWT). Da je v vmesniku
   * viden tudi uporabniški meni z odjavo, glava stanje "prijavljen" posnema:
   * na straneh, ki so namenjene prijavljenim (Moje rezervacije, Admin),
   * prikaže uporabnika, drugje pa gumba Prijava in Registracija.
   */
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly user = computed<DemoUser | null>(() => {
    const url = this.url();
    if (url.startsWith('/admin')) {
      return { name: 'Maja Admin', initials: 'MA', email: 'admin@terminhub.si', role: 'Administrator', admin: true };
    }
    if (url.startsWith('/moje-rezervacije')) {
      return { name: 'Janez Novak', initials: 'JN', email: 'janez.novak@primer.si', role: 'Uporabnik', admin: false };
    }
    return null;
  });
}
