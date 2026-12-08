import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthCard } from '../../shared/auth-card/auth-card';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, AuthCard],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
})
export class RegisterPage {}
