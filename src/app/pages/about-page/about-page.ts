import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { PageTitle } from '../../shared/page-title/page-title';
import { StatCard } from '../../shared/stat-card/stat-card';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, MatButton, FaIconComponent, PageTitle, StatCard, SectionHeader],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly icons = {
    email: faEnvelope,
  };
}
