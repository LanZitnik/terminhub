import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faUserPlus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, MatButton, FaIconComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly icons = {
    search: faMagnifyingGlass,
    register: faUserPlus,
  };
}
