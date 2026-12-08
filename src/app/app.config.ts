import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideNativeDateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // ob menjavi strani se pomaknemo na vrh
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    // Material Datepicker: privzeti adapter za datume in slovenski zapis (dd. mm. llll)
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'sl-SI' },
  ],
};
