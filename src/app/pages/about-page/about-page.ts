import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageTitle } from '../../shared/page-title/page-title';
import { StatCard } from '../../shared/stat-card/stat-card';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, PageTitle, StatCard],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {}
