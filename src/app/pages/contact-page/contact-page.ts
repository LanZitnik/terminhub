import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faClock, faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';

@Component({
  selector: 'app-contact-page',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButton, FaIconComponent, PageTitle],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss',
})
export class ContactPage {
  protected readonly icons = {
    email: faEnvelope,
    phone: faPhone,
    location: faLocationDot,
    hours: faClock,
    send: faPaperPlane,
  };
}
