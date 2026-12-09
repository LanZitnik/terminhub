import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNativeDateAdapter } from '@angular/material/core';
import { routes } from '../app.routes';

/**
 * Preverjanje prikazov (6. teden): vsaka stran iz usmerjevalnika se mora ustvariti
 * in izrisati brez napak ter vsebovati glavni naslov (h1).
 */
describe('Strani (prikazi)', () => {
  const pages = routes.filter((route) => route.component) as { path: string; component: Type<unknown> }[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideNativeDateAdapter()],
    }).compileComponents();
  });

  it('usmerjevalnik vsebuje vseh 9 prikazov', () => {
    expect(pages.length).toBe(9);
  });

  for (const page of routes.filter((route) => route.component)) {
    it(`/${page.path} se izriše z naslovom h1`, () => {
      const fixture = TestBed.createComponent(page.component as Type<unknown>);
      fixture.detectChanges();
      const element = fixture.nativeElement as HTMLElement;

      expect(fixture.componentInstance).toBeTruthy();
      expect(element.querySelector('h1')?.textContent?.trim()).toBeTruthy();
    });
  }
});
