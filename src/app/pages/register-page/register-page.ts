import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faLock, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { AuthCard } from '../../shared/auth-card/auth-card';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, MatFormFieldModule, MatInputModule, MatCheckbox, MatButton, FaIconComponent, AuthCard],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
})
export class RegisterPage {
  protected readonly icons = {
    email: faEnvelope,
    password: faLock,
    phone: faPhone,
    user: faUser,
  };
}
