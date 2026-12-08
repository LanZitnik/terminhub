import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { FacilitiesPage } from './pages/facilities-page/facilities-page';
import { FacilityDetailPage } from './pages/facility-detail-page/facility-detail-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegisterPage } from './pages/register-page/register-page';
import { MyBookingsPage } from './pages/my-bookings-page/my-bookings-page';
import { AdminPage } from './pages/admin-page/admin-page';
import { AboutPage } from './pages/about-page/about-page';
import { ContactPage } from './pages/contact-page/contact-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'TerminHub – rezervacija igrišč' },
  { path: 'igrisca', component: FacilitiesPage, title: 'Igrišča | TerminHub' },
  { path: 'igrisca/:id', component: FacilityDetailPage, title: 'Podrobnosti igrišča | TerminHub' },
  { path: 'prijava', component: LoginPage, title: 'Prijava | TerminHub' },
  { path: 'registracija', component: RegisterPage, title: 'Registracija | TerminHub' },
  { path: 'moje-rezervacije', component: MyBookingsPage, title: 'Moje rezervacije | TerminHub' },
  { path: 'admin', component: AdminPage, title: 'Administracija | TerminHub' },
  { path: 'o-nas', component: AboutPage, title: 'O nas | TerminHub' },
  { path: 'kontakt', component: ContactPage, title: 'Kontakt | TerminHub' },
  { path: '**', redirectTo: '' },
];
