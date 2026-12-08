import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButton, MatIconButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faPen, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { BookingItem } from '../../shared/booking-item/booking-item';
import { StatCard } from '../../shared/stat-card/stat-card';
import { SectionHeader } from '../../shared/section-header/section-header';
import { Badge } from '../../shared/badge/badge';

/** Uporabnik v tabeli (statični podatki; kasneje iz REST API-ja) */
interface AdminUser {
  name: string;
  email: string;
  role: 'uporabnik' | 'administrator';
  bookings: number | null;
  registered: string;
}

@Component({
  selector: 'app-admin-page',
  imports: [
    MatTabsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButton,
    MatIconButton,
    FaIconComponent,
    PageTitle,
    BookingItem,
    StatCard,
    SectionHeader,
    Badge,
  ],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.scss',
})
export class AdminPage {
  protected readonly icons = {
    search: faMagnifyingGlass,
    add: faPlus,
    edit: faPen,
    remove: faTrash,
  };

  // Material Table: stolpci in vrstice tabele uporabnikov
  protected readonly userColumns = ['name', 'email', 'role', 'bookings', 'registered'];
  protected readonly users: AdminUser[] = [
    { name: 'Janez Novak', email: 'janez.novak@primer.si', role: 'uporabnik', bookings: 12, registered: '3. 9. 2026' },
    { name: 'Ana Kovač', email: 'ana.kovac@primer.si', role: 'uporabnik', bookings: 5, registered: '21. 10. 2026' },
    { name: 'Luka Horvat', email: 'luka.horvat@primer.si', role: 'uporabnik', bookings: 2, registered: '30. 11. 2026' },
    { name: 'Maja Admin', email: 'admin@terminhub.si', role: 'administrator', bookings: null, registered: '1. 9. 2026' },
  ];
}
