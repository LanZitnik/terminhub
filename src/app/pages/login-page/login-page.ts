import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthCard } from '../../shared/auth-card/auth-card';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, AuthCard],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {}
