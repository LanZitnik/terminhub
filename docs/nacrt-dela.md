# TerminHub – načrt dela

Seznam nalog po tednih. Stanja: **Načrtovano → V delu → Zaključeno**.
Vsaka vrstica je ena naloga: naslov, kratek opis, rok, stanje. Roki so okvirni in jih po potrebi prilagodim.

## 1. teden – Načrtovanje projekta (rok: 13. 12. 2026)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Izbira ideje in imena | Ideja: rezervacija športnih igrišč, ime TerminHub | 9. 12. 2026 | Zaključeno |
| Opis problema in ciljne skupine | Namen aplikacije, problem, ciljni uporabniki v README | 10. 12. 2026 | Zaključeno |
| Funkcionalnosti in vloge | Seznam funkcionalnosti, vloge gost/uporabnik/admin s pravicami | 10. 12. 2026 | Zaključeno |
| Podatkovni model | Entitete User, Sport, Facility, TimeSlot, Booking in povezave | 11. 12. 2026 | Zaključeno |
| Osnutki zaslonov | Žični okvirji 6 zaslonov (namizje in mobilni), PDF v `docs/` | 12. 12. 2026 | Zaključeno |
| Seznam in hierarhija komponent | 17 komponent, selektorji, struktura map | 12. 12. 2026 | Zaključeno |
| Načrt dela | Naloge za vseh 6 tednov z roki in stanji (`docs/nacrt-dela.md`) | 12. 12. 2026 | Zaključeno |
| Angular projekt | `ng new` (Angular 20, CSS, routing, brez SSR) | 8. 12. 2026 | Zaključeno |
| Git repozitorij | Prvi commit, objava na GitHub | 8. 12. 2026 | Zaključeno |
| README.md | Začetna dokumentacija in dnevnik 1. tedna | 13. 12. 2026 | Zaključeno |

## 2. teden – Osnovna struktura s komponentami (rok: 20. 12. 2026)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Generiranje komponent | Ustvariti vseh 17 komponent z `ng generate component` v mapah layout/pages/shared | 15. 12. 2026 | Zaključeno |
| Routing | Poti za 9 prikazov v `app.routes.ts` | 16. 12. 2026 | Zaključeno |
| Header in Footer | Glava z logotipom in navigacijo, noga s povezavami | 17. 12. 2026 | Zaključeno |
| Osnovna postavitev | Header + router-outlet + Footer v `App` | 17. 12. 2026 | Zaključeno |
| Statične vsebine strani | Osnovni prikazi strani, vključitev podkomponent s selektorji (brez @if/@for) | 19. 12. 2026 | Zaključeno |
| Posodobitev README | Dnevnik 2. tedna | 20. 12. 2026 | Zaključeno |

## 3. teden – Razširitev uporabniškega vmesnika (rok: 27. 12. 2026)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Obrazec za prijavo | Vizualni obrazec na `/prijava` | 22. 12. 2026 | Zaključeno |
| Obrazec za registracijo | Vizualni obrazec na `/registracija` | 22. 12. 2026 | Zaključeno |
| Seznam in kartice igrišč | Statične kartice, filtri | 23. 12. 2026 | Zaključeno |
| Podrobnosti igrišča | Opis, izbira datuma, seznam terminov | 24. 12. 2026 | Zaključeno |
| Moje rezervacije in admin | Statični seznami rezervacij, tabela igrišč | 26. 12. 2026 | Zaključeno |
| Barvna shema in tipografija | Globalni slogi, CSS spremenljivke, razmiki | 26. 12. 2026 | Zaključeno |
| Odzivnost | Preverjanje na mobilnem zaslonu, media queries | 27. 12. 2026 | Zaključeno |
| Skupne komponente | AuthCard, StatCard, SportTile; stanja BookingItem | 26. 12. 2026 | Zaključeno |
| Prehod na SCSS | Vse slogovne datoteke iz CSS v SCSS, privzeti slog v `angular.json` | 27. 12. 2026 | Zaključeno |
| Posodobitev README | Dnevnik 3. tedna | 27. 12. 2026 | Zaključeno |

## 4. teden – Dodelava komponent (rok: 3. 1. 2027)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Pregled podvajanja | Poiskati ponavljajočo se HTML/SCSS kodo | 29. 12. 2026 | Zaključeno |
| Skupne komponente | Badge, SectionHeader; SCSS mixini in globalni razredi | 31. 12. 2026 | Zaključeno |
| Vizualna hierarhija in UX | Prenova v temno temo, nov hero, gumbi, razmiki | 2. 1. 2027 | Zaključeno |
| Primerjava z načrtom | Preveriti, ali so izdelani vsi načrtovani prikazi | 3. 1. 2027 | Zaključeno |
| Posodobitev README | Dnevnik 4. tedna | 3. 1. 2027 | Zaključeno |

## 5. teden – Angular Material in Font Awesome (rok: 10. 1. 2027)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Namestitev Angular Material | `ng add @angular/material@20`, izbira teme | 5. 1. 2027 | Zaključeno |
| Material komponente | Vsaj 4 vrste: button, menu, form field/input, select, checkbox, datepicker, tabs, table | 8. 1. 2027 | Zaključeno |
| Namestitev Font Awesome | `@fortawesome/angular-fontawesome` in paketi ikon | 6. 1. 2027 | Zaključeno |
| Ikone | Vsaj 5 ikon, uvoz v TypeScript, prikaz z `<fa-icon>` | 9. 1. 2027 | Zaključeno |
| Posodobitev README | Dnevnik 5. tedna | 10. 1. 2027 | Zaključeno |

## 6. teden – Zaključek in oddaja (rok: 17. 1. 2027)

| Naslov | Opis | Rok | Stanje |
|---|---|---|---|
| Preverjanje zagona in prevajanja | `ng serve`, `ng build`, `ng test` brez napak | 12. 1. 2027 | Zaključeno |
| Preverjanje prikazov | Vse komponente na računalniku in mobilnem zaslonu | 13. 1. 2027 | Zaključeno |
| Popravki | Vizualne in strukturne napake | 14. 1. 2027 | Zaključeno |
| Posnetki zaslona | Posnetki končnega vmesnika v `docs/posnetki/` | 15. 1. 2027 | Zaključeno |
| Končni README | Dopolniti vse razdelke | 16. 1. 2027 | Zaključeno |
| Predstavitev | Kratka predstavitev aplikacije in komponent | 16. 1. 2027 | Zaključeno |
| Oddaja v Moodle | Povezava do repozitorija, osnutki, načrt dela, posnetki | 17. 1. 2027 | Načrtovano |
