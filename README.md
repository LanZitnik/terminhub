# TerminHub

Spletna aplikacija za rezervacijo športnih igrišč in terminov. Uporabniki poiščejo igrišče (nogomet, košarka, tenis, badminton, odbojka), pogledajo proste termine in jih rezervirajo. Upravljavci objektov urejajo igrišča in termine ter spremljajo rezervacije.

> V tej fazi projekta je izdelan samo **čelni del (Angular 20)**. Zaledni del (Node.js), podatkovna baza, prava prijava in avtorizacija so načrtovani, še ne implementirani.

## Problem, ki ga aplikacija rešuje

Rezervacije igrišč se pogosto dogajajo po telefonu ali e-pošti. Pregleda nad prostimi termini ni, prihaja do dvojnih rezervacij in težav pri usklajevanju. TerminHub vse to združi na enem mestu: prosti termini so vidni vsem, rezervacija je izvedena v nekaj klikih, upravljavec pa ima pregled nad vsemi rezervacijami.

## Ciljna skupina

- rekreativci in skupine prijateljev,
- športna društva in ekipe,
- šole,
- upravljavci športnih objektov.

## Načrtovane funkcionalnosti

**Avtentikacija:** registracija, prijava, odjava.

**Vsebinske funkcionalnosti:**

1. Pregled in filtriranje igrišč (po športu, lokaciji, ceni)
2. Rezervacija termina (izbira igrišča, datuma in ure)
3. Moje rezervacije (pregled in preklic)
4. Administracija igrišč in terminov (dodajanje, urejanje, brisanje)
5. Pregled vseh rezervacij in uporabnikov (administrator)

**Informacijske strani:** O nas, Kontakt.

## Uporabniške vloge in pravice

| Vloga | Pravice |
|---|---|
| Gost | Ogled igrišč in prostih terminov, informacijske strani, registracija, prijava |
| Uporabnik | Vse kot gost + rezervacija termina, pregled in preklic lastnih rezervacij, urejanje profila, odjava |
| Administrator | Vse kot uporabnik + upravljanje igrišč, terminov, uporabnikov in vseh rezervacij |

## Podatkovni model (načrt)

| Entiteta | Atributi |
|---|---|
| **User** (uporabnik) | id, ime, priimek, e-pošta, geslo (hash), vloga (`user` / `admin`), datum registracije |
| **Sport** (šport) | id, naziv |
| **Facility** (igrišče) | id, naziv, opis, lokacija, cena na uro, slika, sportId |
| **TimeSlot** (termin) | id, facilityId, datum, začetek, konec, prost (da/ne) |
| **Booking** (rezervacija) | id, userId, timeSlotId, status (aktivna/preklicana), čas nastanka |

**Povezave:**

- Sport 1 : N Facility
- Facility 1 : N TimeSlot
- User 1 : N Booking
- TimeSlot 1 : N Booking (največ ena rezervacija je lahko *aktivna*; preklicane ostanejo v zgodovini)

```
User 1 ──── N Booking N ──── 1 TimeSlot N ──── 1 Facility N ──── 1 Sport
```

## Zasloni (prikazi) in poti

| Pot | Prikaz |
|---|---|
| `/` | Domača stran |
| `/igrisca` | Seznam igrišč s filtri |
| `/igrisca/:id` | Podrobnosti igrišča in izbira termina |
| `/prijava` | Obrazec za prijavo |
| `/registracija` | Obrazec za registracijo |
| `/moje-rezervacije` | Rezervacije uporabnika |
| `/admin` | Nadzorna plošča administratorja |
| `/o-nas` | Informacije o aplikaciji |
| `/kontakt` | Kontaktni podatki |

Osnutki 6 glavnih zaslonov (namizna in mobilna različica, z označenimi mejami komponent): [docs/TerminHub_osnutki_zaslonov.pdf](docs/TerminHub_osnutki_zaslonov.pdf)

### Posnetki zaslona končnega vmesnika

Posnetki vseh 9 prikazov so v mapi [docs/posnetki/](docs/posnetki/), vsak v namizni (1280 px) in mobilni (500 px) različici.

| Prikaz | Namizje | Mobilno |
|---|---|---|
| Domača stran | [01-domov-namizje.png](docs/posnetki/01-domov-namizje.png) | [01-domov-mobilno.png](docs/posnetki/01-domov-mobilno.png) |
| Seznam igrišč | [02-igrisca-namizje.png](docs/posnetki/02-igrisca-namizje.png) | [02-igrisca-mobilno.png](docs/posnetki/02-igrisca-mobilno.png) |
| Podrobnosti igrišča | [03-podrobnosti-igrisca-namizje.png](docs/posnetki/03-podrobnosti-igrisca-namizje.png) | [03-podrobnosti-igrisca-mobilno.png](docs/posnetki/03-podrobnosti-igrisca-mobilno.png) |
| Prijava | [04-prijava-namizje.png](docs/posnetki/04-prijava-namizje.png) | [04-prijava-mobilno.png](docs/posnetki/04-prijava-mobilno.png) |
| Registracija | [05-registracija-namizje.png](docs/posnetki/05-registracija-namizje.png) | [05-registracija-mobilno.png](docs/posnetki/05-registracija-mobilno.png) |
| Moje rezervacije | [06-moje-rezervacije-namizje.png](docs/posnetki/06-moje-rezervacije-namizje.png) | [06-moje-rezervacije-mobilno.png](docs/posnetki/06-moje-rezervacije-mobilno.png) |
| Nadzorna plošča (admin) | [07-admin-namizje.png](docs/posnetki/07-admin-namizje.png) | [07-admin-mobilno.png](docs/posnetki/07-admin-mobilno.png) |
| O nas | [08-o-nas-namizje.png](docs/posnetki/08-o-nas-namizje.png) | [08-o-nas-mobilno.png](docs/posnetki/08-o-nas-mobilno.png) |
| Kontakt | [09-kontakt-namizje.png](docs/posnetki/09-kontakt-namizje.png) | [09-kontakt-mobilno.png](docs/posnetki/09-kontakt-mobilno.png) |

![Domača stran](docs/posnetki/01-domov-namizje.png)

![Podrobnosti igrišča z izbiro termina](docs/posnetki/03-podrobnosti-igrisca-namizje.png)

## Angular komponente

Projekt uporablja Angular 20, zato Angular CLI ustvari komponente po novem slogovnem vodiču: brez pripone `Component` (npr. razred `Header` v datoteki `header.ts`, selektor `app-header`). Vse komponente so samostojne (standalone).

### Hierarhija

```
App
├── Header
├── <router-outlet>
│   ├── HomePage
│   │   ├── Hero
│   │   ├── SectionHeader (×3)
│   │   ├── SportTile (×5)
│   │   └── FacilityCard (×3)
│   ├── FacilitiesPage
│   │   ├── PageTitle
│   │   ├── FilterBar
│   │   └── FacilityCard (×več)
│   ├── FacilityDetailPage
│   │   ├── PageTitle
│   │   ├── Badge (×5)
│   │   ├── TimeSlot (×več) → Badge
│   │   ├── SectionHeader
│   │   └── FacilityCard (×3)
│   ├── LoginPage
│   │   └── AuthCard
│   ├── RegisterPage
│   │   └── AuthCard
│   ├── MyBookingsPage
│   │   ├── PageTitle
│   │   ├── StatCard (×3)
│   │   └── BookingItem (×6, v zavihkih mat-tab) → Badge
│   ├── AdminPage
│   │   ├── PageTitle
│   │   ├── StatCard (×4)
│   │   ├── SectionHeader (×2)
│   │   ├── Badge (×8)
│   │   └── BookingItem (×3) → Badge
│   ├── AboutPage
│   │   ├── PageTitle
│   │   ├── StatCard (×4)
│   │   └── SectionHeader
│   └── ContactPage
│       └── PageTitle
└── Footer
```

### Seznam in opis

| Komponenta | Selektor | Opis |
|---|---|---|
| `Header` | `app-header` | Logotip, navigacija, gumba Prijava in Registracija oziroma uporabniški meni z odjavo; na ožjih zaslonih mobilni meni (Material Menu) |
| `Footer` | `app-footer` | Povezave, kontakt, avtorske pravice |
| `HomePage` | `app-home-page` | Domača stran: hero in kartice priljubljenih igrišč |
| `Hero` | `app-hero` | Uvodni razdelek z naslovom in gumbom |
| `FacilityCard` | `app-facility-card` | Kartica igrišča: slika, naziv, lokacija, cena (**večkrat uporabljena**) |
| `FacilitiesPage` | `app-facilities-page` | Seznam igrišč s filtri |
| `FilterBar` | `app-filter-bar` | Filtri po športu, lokaciji, ceni |
| `PageTitle` | `app-page-title` | Naslov strani z opisom (**večkrat uporabljena**) |
| `FacilityDetailPage` | `app-facility-detail-page` | Podrobnosti igrišča, izbira datuma (Material Datepicker) in termina |
| `TimeSlot` | `app-time-slot` | En termin: ura, prost/zaseden, gumb Rezerviraj (**večkrat uporabljena**) |
| `LoginPage` | `app-login-page` | Obrazec za prijavo |
| `RegisterPage` | `app-register-page` | Obrazec za registracijo |
| `MyBookingsPage` | `app-my-bookings-page` | Rezervacije prijavljenega uporabnika v zavihkih prihajajoče/pretekle/preklicane (Material Tabs) |
| `BookingItem` | `app-booking-item` | Ena rezervacija z gumbom Prekliči (**večkrat uporabljena**) |
| `AdminPage` | `app-admin-page` | Nadzorna plošča v zavihkih: igrišča (tabela, obrazec za dodajanje), termini, rezervacije, uporabniki (Material Table) |
| `AboutPage` | `app-about-page` | Informacije o aplikaciji |
| `ContactPage` | `app-contact-page` | Kontaktni podatki in obrazec |
| `AuthCard` | `app-auth-card` | Skupni okvir obrazcev za prijavo in registracijo s stranskim pasom prednosti (**večkrat uporabljena**, dodana v 3. tednu) |
| `StatCard` | `app-stat-card` | Okvirček s številko, oznako in opombo (**večkrat uporabljena**, dodana v 3. tednu) |
| `SportTile` | `app-sport-tile` | Ploščica športa s številom igrišč (**večkrat uporabljena**, dodana v 3. tednu) |
| `Badge` | `app-badge` | Oznaka stanja v obliki kapsule; barva z razredom `primary`, `success`, `danger`, `accent`, `violet` (**večkrat uporabljena**, dodana v 4. tednu) |
| `SectionHeader` | `app-section-header` | Naslov razdelka z neobvezno povezavo ali vnosnim poljem na desni (`[action]`); razred `small` za manjši naslov (**večkrat uporabljena**, dodana v 4. tednu) |

Skupaj: **22 lastnih komponent**, od tega **9 večkrat uporabljenih**, **9 prikazov**.

### Sestavljanje komponent (2. teden)

V 2. tednu še ne uporabljamo `@if`, `@for` in `input()`. Kljub temu so skupne komponente večkrat uporabljene z različno vsebino, za kar skrbita dva preprosta prijema:

- **Projekcija vsebine (`<ng-content>`):** komponenta določi okvir in videz, nadrejena stran pa vanjo vstavi besedilo. Z atributom `select` lahko vsebino razporedimo na več mest (npr. `[sport]`, `[price]`, `[date]`).
- **Razred na gostiteljskem elementu (`:host(.razred)`):** nadrejena komponenta komponenti doda razred, ta pa glede nanj spremeni videz (npr. zaseden termin, barva kartice glede na šport).

```html
<!-- facilities-page.html -->
<app-facility-card class="tenis">
  <span sport>Tenis</span>
  <span title>Teniško igrišče Tivoli</span>
  <span location>Ljubljana · peščena podlaga</span>
  <span price>15 €/h</span>
</app-facility-card>

<!-- facility-detail-page.html -->
<app-time-slot>08:00 – 09:00</app-time-slot>
<app-time-slot class="busy">09:00 – 10:00</app-time-slot>
```

| Skupna komponenta | Uporabljena v |
|---|---|
| `PageTitle` | FacilitiesPage, FacilityDetailPage, MyBookingsPage, AdminPage, AboutPage, ContactPage |
| `FacilityCard` | HomePage (×3), FacilitiesPage (×6), FacilityDetailPage (×3) |
| `BookingItem` | MyBookingsPage (×6), AdminPage (×3) |
| `TimeSlot` | FacilityDetailPage (×6) |
| `AuthCard` | LoginPage, RegisterPage |
| `StatCard` | MyBookingsPage (×3), AdminPage (×4), AboutPage (×4) |
| `SportTile` | HomePage (×5) |
| `Badge` | AdminPage (×8, od tega 4 v vrsticah Material tabele), FacilityDetailPage (×5), znotraj `BookingItem` in `TimeSlot` |
| `SectionHeader` | HomePage (×3), AdminPage (×2), FacilityDetailPage, AboutPage |

Komponente so sestavljene tudi med seboj: `BookingItem` in `TimeSlot` za prikaz stanja uporabljata `Badge`.

Stanje rezervacije v `BookingItem` določa razred: privzeto *aktivna*, `class="past"` *zaključena*, `class="cancelled"` *preklicana* (skrije gumb Prekliči in spremeni barvo oznake).

### Struktura map

```
src/
├── styles.scss       globalni slogi: CSS spremenljivke, gumbi, mreže, obrazci, zavihki
├── styles/
│   └── _mixins.scss  SCSS mixini: bp() (točke preloma), surface-card, input-base, pill
└── app/
    ├── layout/   (header, footer)
    ├── pages/    (home-page, facilities-page, facility-detail-page, login-page,
    │              register-page, my-bookings-page, admin-page, about-page, contact-page)
    └── shared/   (hero, facility-card, filter-bar, page-title, time-slot, booking-item,
                   auth-card, stat-card, sport-tile, badge, section-header)
```

### Skupni slogi (SCSS)

Mixini v `src/styles/_mixins.scss` so na voljo vsem komponentam z `@use 'mixins' as *;` (pot je dodana v `angular.json` → `stylePreprocessorOptions.includePaths`).

| Mixin | Namen |
|---|---|
| `bp(sm \| md \| lg)` | enotne točke preloma (600 / 800 / 960 px) namesto ročnih `@media` |
| `surface-card` | temna kartica (ozadje, rob, zaobljenost, senca) |
| `input-base` | videz samostojnih vnosnih polj (globalni `.input`, npr. razvrščanje) |
| `pill` | oblika kapsule za oznake |

Globalni razredi v `styles.scss`: `.container`, `.section`, `.grid`, `.stats` (`.stats-3`), `.stack`, `.panel`, `.muted`, `.form`, `.form-row`, `.input`, `.field-icon` (ikona pred vnosnim poljem), `.submit` (gumb čez celo širino). Lastni gumbi, zavihki in vnosna polja (`.btn`, `.tabs`, `.form-field`, `.checkbox`) so bili v 5. tednu odstranjeni, ker jih nadomeščajo komponente Angular Material.

Tema Angular Material je nastavljena na vrhu `styles.scss`: `mat.theme` (temna tema M3, pisava Rubik), `mat.theme-overrides` (barve ploskev in obrob, usklajene z našimi CSS spremenljivkami) in `mat.button-overrides` (modri polni gumbi `#0b78d0`).

## Uporabljene tehnologije

| Področje | Tehnologija |
|---|---|
| Čelni del | Angular 20, TypeScript, HTML, SCSS |
| Pisava | Rubik (Google Fonts) |
| UI komponente | Angular Material 20 (M3, temna tema): Button in Icon Button, Menu, Form Field + Input, Select, Checkbox, Datepicker, Tabs, Table |
| Ikone | Font Awesome 7 (`@fortawesome/angular-fontawesome`, `free-solid-svg-icons`): uvoz v TypeScriptu, prikaz z `<fa-icon>` |
| Orodja | Git/GitHub, Visual Studio Code, Figma ali papir (osnutki), Markdown (načrt dela) |
| Predvideno za kasneje | Node.js (Express), podatkovna baza (PostgreSQL ali MongoDB), JWT avtentikacija |

## Navodila za namestitev in zagon

**Zahteve:**

- Node.js 20.19+, 22.12+ ali 24 (LTS) in npm
- Angular CLI 20: `npm install -g @angular/cli@20`

**Namestitev in zagon:**

```bash
git clone https://github.com/LanZitnik/terminhub.git
cd terminhub
npm install
ng serve
```

Aplikacija je dostopna na <http://localhost:4200>.

**Prevajanje za produkcijo:**

```bash
ng build
```

Rezultat se shrani v mapo `dist/terminhub`.

**Testi:**

```bash
ng test --watch=false
```

Testi (Karma + Jasmine) preverijo, da se korenska komponenta izriše z glavo in nogo ter da se vseh 9 prikazov iz usmerjevalnika ustvari brez napak in vsebuje glavni naslov (`src/app/pages/pages.spec.ts`). Karma potrebuje brskalnik Chrome; na računalniku samo z Edge pred zagonom nastavite pot do brskalnika, npr. v PowerShellu `$env:CHROME_BIN = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`.

## Izpolnjevanje zahtev naloge

| Zahteva | Izvedba |
|---|---|
| Vsaj 8 lastnih komponent | 22 komponent (2 postavitveni, 9 strani, 11 skupnih) |
| Vsaj 2 večkrat uporabljeni komponenti | 9 skupnih komponent, uporabljenih večkrat (glej [Sestavljanje komponent](#sestavljanje-komponent-2-teden)) |
| Vsaj 4 različni prikazi | 9 prikazov z lastnimi potmi |
| Vsaj 4 vrste komponent Angular Material | 8 vrst: Button, Menu, Form Field + Input, Select, Checkbox, Datepicker, Tabs, Table |
| Vsaj 5 ikon Font Awesome, uvoženih v TypeScriptu | 35 ikon, prikaz z `<fa-icon>` (brez `<i class>` in CDN) |
| Odzivna postavitev | točke preloma 600 / 800 / 960 px, mobilni meni; preverjeno pri 1280 px in 500 px |
| README s tedenskim dnevnikom | ta dokument |
| Načrt nalog | [docs/nacrt-dela.md](docs/nacrt-dela.md) |

## Organizacija dela

Naloge spremljam v datoteki [docs/nacrt-dela.md](docs/nacrt-dela.md), razdeljene po tednih. Vsaka naloga ima naslov, kratek opis, rok in stanje (**Načrtovano → V delu → Zaključeno**). Stanje nalog posodobim vsaj enkrat tedensko, spremembe pa so vidne v zgodovini Git repozitorija.

### Tedenski načrt

| Teden | Vsebina | Rezultat |
|---|---|---|
| 1 | Načrtovanje, dokumentacija, osnutki, seznam komponent, načrt dela, začetni projekt | Dokumentiran načrt in začetni projekt |
| 2 | Komponente z Angular CLI, postavitev, routing, statična vsebina | Povezana osnovna struktura |
| 3 | Obrazci, statični prikazi, barvna shema, tipografija, odzivnost | Zasloni z enotnim videzom |
| 4 | Odprava podvajanja, skupne komponente, izboljšana odzivnost | Dodelan osnutek čelnega dela |
| 5 | Angular Material (vsaj 4 vrste), Font Awesome (vsaj 5 ikon) | Poenoten uporabniški vmesnik |
| 6 | Preverjanje, popravki, README, predstavitev, oddaja | Končna oddaja |

## Tedenski dnevnik

### 1. teden

- **Načrtovano:** izbira ideje, dokumentacija, podatkovni model, osnutki zaslonov, seznam komponent, načrt dela, Angular projekt.
- **Izdelano:** izbrana ideja (TerminHub); napisan opis, funkcionalnosti, vloge in podatkovni model; izdelani osnutki 6 zaslonov (namizna in mobilna različica, PDF); pripravljen seznam in hierarhija 17 komponent; pripravljen načrt dela z nalogami za vseh 6 tednov; ustvarjen Angular 20 projekt (`ng new`, CSS, routing, brez SSR) in Git repozitorij na GitHubu.
- **Težave:** namestitev orodij (Node.js, Git, Angular CLI); Angular CLI je bilo treba namestiti v različici 20 (`@angular/cli@20`); pred prvim commitom je bilo treba nastaviti Git ime in e-pošto.
- **Sledi:** 2. teden: generiranje komponent, osnovna postavitev in routing.

### 2. teden

- **Načrtovano:** generiranje komponent z Angular CLI, osnovna postavitev, glava, navigacija, noga, routing, osnovni prikazi strani, statična vsebina brez `@if`/`@for`.
- **Izdelano:** z `ng generate component` ustvarjenih vseh 17 komponent v mapah `layout/`, `pages/` in `shared/`; postavitev `Header` + `<router-outlet>` + `Footer` v `App`; 9 poti v `app.routes.ts` (z naslovi zavihkov in preusmeritvijo neznanih poti na domačo stran); navigacija z `routerLink` in označevanjem aktivne strani (`routerLinkActive`); globalni slogi s CSS spremenljivkami (barvna shema, gumbi, mreža, vsebniki); osnovni prikazi vseh strani s statično vsebino; skupne komponente (`PageTitle`, `FacilityCard`, `TimeSlot`, `BookingItem`) vključene s selektorji in večkrat uporabljene z različno vsebino prek `<ng-content>`; osnovna odzivnost (mreža 3 → 2 → 1 stolpec, navigacija v drugi vrstici na ožjih zaslonih).
- **Težave:** brez `input()` in `@for` ni bilo mogoče podati različnih podatkov komponentam – rešeno s projekcijo vsebine (`<ng-content select="...">`) in razredi na gostiteljskem elementu (`:host(.busy)`); skrajšana lastnost `padding` na razredu `.section` je prepisala stranski odmik `.container`, zato je vsebina na telefonu segala do roba – popravljeno z ločenima `padding-top`/`padding-bottom`.
- **Sledi:** 3. teden: obrazca za prijavo in registracijo, kontaktni obrazec, dodelava prikazov, tipografija in preverjanje na različnih zaslonih.

### 3. teden

- **Načrtovano:** obrazci za prijavo, registracijo in druge postopke; statični prikazi seznamov, kartic in podrobnosti; izločanje ponavljajočih se elementov v komponente; postavitev, tipografija, barve, razmiki; preverjanje na različnih zaslonih.
- **Izdelano:**
  - obrazci (samo vizualni): prijava, registracija, kontaktni obrazec, v admin plošči obrazca *Dodaj igrišče* in *Dodaj termine*;
  - skupni slogi obrazcev v `styles.scss` (`.form`, `.form-row`, `.form-field`, `.checkbox`) – vsi obrazci imajo enak videz in stanje fokusa;
  - tri nove skupne komponente: `AuthCard` (prijava + registracija), `StatCard` (moje rezervacije, admin, o nas), `SportTile` (domača stran);
  - `BookingItem` dobil tri stanja (aktivna, zaključena, preklicana);
  - domača stran: izbira športa, poziv za upravljavce objektov; seznam igrišč: razvrščanje in oštevilčenje strani; podrobnosti igrišča: podatki, oprema, pravila, legenda terminov, podobna igrišča; moje rezervacije: povzetek, zavihki, pretekle in preklicane rezervacije; admin: statistika, zavihki, iskanje, stanje igrišč, tabela uporabnikov z vlogami; O nas: poslanstvo, številke, ciljne skupine;
  - tipografska lestvica (`--fs-*`) in lestvica razmikov (`--space-*`) v CSS spremenljivkah;
  - vse slogovne datoteke (globalni `styles.scss` in slogi vseh 20 komponent) pretvorjene iz CSS v **SCSS**; v `angular.json` nastavljen SCSS kot privzeti slog za nove komponente (`ng generate component` odslej ustvari `.scss`);
  - preverjen prikaz pri širini 1280 px in 500 px.
- **Težave:** v obrazcu so oznaka polja in pripis »(neobvezno)« v stolpčni postavitvi padli v dve vrstici – rešeno z ovojem v en `<span>`; zavihki in iskanje so brez logike samo vizualni, delovali bodo v 5. tednu (Material Tabs) oziroma z zalednim delom.
- **Sledi:** 4. teden: pregled podvajanja (npr. sloge zavihkov in tabel ima več strani), dodatne skupne komponente, izboljšave uporabniške izkušnje in odzivnosti.

### 4. teden

- **Načrtovano:** pregled strukture komponent, odprava podvajanja HTML in SCSS, dodatne skupne komponente, izboljšanje vizualne hierarhije, odzivnosti in uporabniške izkušnje.
- **Izdelano:**
  - prenova videza v **temno temo** z modro primarno barvo, zgledovano po sodobnih rezervacijskih sistemih (npr. termino.eu): temne ploskve, gumbi v obliki kapsule, veliki tanki naslovi (pisava Rubik, debelina 300), mehke sence in zaobljeni robovi;
  - vse barve so zdaj v CSS spremenljivkah v `styles.scss` (`--color-surface`, `--color-primary-text`, `--color-success-light` ...); neposredno zapisane svetle barve v komponentah so zamenjane s spremenljivkami;
  - prvi SCSS prijemi: gnezdenje pravil, mixin `surface-card` za temne kartice, mixin `floating-card` v heroju;
  - nov hero: besedilo na sredini, pod njim lok z maketo tedenskega urnika in lebdečimi karticami terminov (samo HTML/SCSS, brez slik);
  - domača stran: pas »Zakaj TerminHub?« s tremi prednostmi, razdelek »Za koga je TerminHub?«, širok pas s pozivom k registraciji;
  - **odprava podvajanja:**
    - nov SCSS partial `src/styles/_mixins.scss` z mixini `bp()`, `surface-card`, `input-base`, `pill`; 18 ročnih `@media` poizvedb s sedmimi različnimi mejami (500–960 px) zamenjanih s tremi enotnimi točkami preloma (`sm`, `md`, `lg`);
    - slogi zavihkov, seznamov (`.stack`) in vrstic s številkami (`.stats`) premaknjeni iz strani v globalne sloge;
    - vsa vnosna polja (filtri, datum, iskanje, razvrščanje) uporabljajo skupni `.form-field` oziroma `.input` namesto lastnih slogov;
    - `FacilityCard` in `BookingItem` imata reže `[title]`, `[location]`, `[details]` in sama oblikujeta naslov in opis – odstranjena ponovljena pravila `app-facility-card h3/p` na treh in `app-booking-item h3/p` na dveh straneh;
  - **dve novi skupni komponenti:** `Badge` (oznake stanja v tabelah, rezervacijah, terminih in pri opremi igrišča) in `SectionHeader` (naslovi razdelkov s povezavo ali iskanjem); `BookingItem` in `TimeSlot` zdaj uporabljata `Badge` – primer sestavljanja komponent med seboj;
  - preverjen prikaz vseh strani pri 1280 px in 500 px.
- **Težave:**
  - star razvojni strežnik (`ng serve`) je po prehodu na SCSS še vedno iskal `styles.css` in pokvaril predpomnilnik prevajanja (`.angular/cache`) – rešeno z ustavitvijo procesa in brisanjem predpomnilnika;
  - vnosna polja z lastnimi slogi (datum, iskanje, razvrščanje) so ostala bela – dodano temno ozadje in `color-scheme: dark`;
  - komponenta ne more oblikovati vsebine, ki jo vanjo vstavi nadrejena komponenta (enkapsulacija slogov) – zato imata kartici zdaj lastne reže za naslov in opis in ju oblikujeta sami; povezava v `SectionHeader` je zato oblikovana v slogu domače strani.
- **Sledi:** 5. teden: Angular Material (vsaj 4 vrste komponent) in Font Awesome (vsaj 5 ikon; emoji ikone športov in prednosti bodo zamenjane s `<fa-icon>`).

### 5. teden

- **Načrtovano:** namestitev Angular Material in Font Awesome, uporaba vsaj 4 vrst Material komponent in vsaj 5 ikon, poenoten videz uporabniškega vmesnika.
- **Izdelano:**
  - `ng add @angular/material` (različica 20) in ročno nastavljena **temna tema M3** (`mat.theme` s pisavo Rubik + `mat.theme-overrides` in `mat.button-overrides`), da se Material komponente ujemajo z obstoječimi barvami; v `app.config.ts` dodana `provideNativeDateAdapter()` in slovenski jezik datumov (`MAT_DATE_LOCALE = 'sl-SI'`);
  - **uporabljene Material komponente (8 vrst):**

    | Komponenta | Kje |
    |---|---|
    | Button (`matButton` filled/outlined), Icon Button | glava, hero, kartice igrišč, termini, rezervacije, obrazci, admin |
    | Menu | mobilni meni v glavi (gumb s tremi črtami), uporabniški meni z odjavo (6. teden, skupaj z Divider) |
    | Form Field + Input | filtri, prijava, registracija, kontakt, iskanje in obrazci v adminu |
    | Select | filtri (šport, lokacija), kontakt (zadeva), admin (šport, igrišče, dolžina termina) |
    | Checkbox | prijava (zapomni si me), registracija (pogoji uporabe) |
    | Datepicker | izbira datuma na podrobnostih igrišča, dodajanje terminov v adminu |
    | Tabs | moje rezervacije (prihajajoče/pretekle/preklicane), admin (igrišča/termini/rezervacije/uporabniki) – zavihki zdaj zares preklapljajo |
    | Table | tabela uporabnikov v adminu (podatki v polju `users` v TypeScriptu) |

  - **Font Awesome:** ikone se uvozijo v TypeScriptu komponente (npr. `import { faClock } from '@fortawesome/free-solid-svg-icons'`), shranijo v objekt `icons` in prikažejo z `<fa-icon [icon]="icons.clock" />`; uporabljenih je več kot 30 ikon, med drugim:
    - glava in noga: `faBars`, `faRightToBracket`, `faUserPlus`, `faEnvelope`, `faPhone`, `faLocationDot`;
    - športi (namesto emojijev): `faFutbol`, `faBasketball`, `faTableTennisPaddleBall`, `faFeatherPointed`, `faVolleyball`;
    - prednosti in ciljne skupine: `faCalendarDays`, `faMobileScreen`, `faBolt`, `faPersonRunning`, `faBuilding`;
    - obrazci in akcije: `faMagnifyingGlass`, `faLock`, `faUser`, `faPaperPlane`, `faClock`, `faXmark`, `faPen`, `faTrash`, `faPlus`, `faArrowLeft`, `faArrowRight`, `faCircleCheck`;
  - vse emoji ikone in lastni HTML gumbi, zavihki, potrditvena polja ter vnosna polja zamenjani z Material komponentami oziroma `<fa-icon>`; neuporabljeni globalni slogi (`.btn*`, `.tabs`, `.form-field`, `.checkbox`, `.form-hint`) odstranjeni;
  - mobilni meni: pod 960 px se navigacija skrije in pokaže gumb, ki odpre Material Menu;
  - povečana omejitev velikosti paketa v `angular.json` (Material poveča začetni paket na približno 1 MB);
  - preverjen prikaz vseh strani pri 1280 px in 500 px, vključno z vsemi zavihki.
- **Težave:**
  - `ng add` je v `styles.scss` vstavil svetlo temo pred `@use 'mixins'` (Sass zahteva vse `@use` na začetku) ter v `index.html` dodal pisavi Roboto in Material Icons, ki ju ne uporabljamo – tema prepisana na temno, odvečne povezave odstranjene;
  - v temni temi M3 je primarna barva svetlo modra, polni gumbi pa so bili zato skoraj beli – rešeno z `mat.button-overrides` (ozadje `#0b78d0`, bel napis);
  - reža `[icon]` v `SportTile` se je ujela z vhodom `icon` komponente `<fa-icon>` – reža preimenovana v `[tile-icon]`;
  - Font Awesome nima ikone za badminton žogico – uporabljena ikona peresa (`faFeatherPointed`), za tenis lopar (`faTableTennisPaddleBall`).
- **Sledi:** 6. teden: končno preverjanje zagona in prevajanja, posnetki zaslona, končni README, predstavitev in oddaja.

### 6. teden

- **Načrtovano:** preverjanje zagona, prevajanja in vseh prikazov, popravki, posnetki zaslona, končni README, predstavitev in oddaja.
- **Izdelano:**
  - `ng build` in `ng serve` delujeta brez napak in opozoril;
  - dodan test `pages.spec.ts`, ki ustvari vseh 9 prikazov iz usmerjevalnika in preveri glavni naslov; vseh 12 testov uspešnih (`ng test --watch=false`);
  - pregled vseh strani na namizju (1280 px) in telefonu (500 px), vključno z vsemi zavihki na straneh Moje rezervacije in Admin;
  - popravki: v obrazcih z dvema poljema v vrsti se polje brez pripisa ni več raztegnilo do višine soseda s pripisom (`align-items: start` v `.form-row`); poljem Ime, Priimek in Geslo pri registraciji dodane ikone, enako kot pri prijavi; okrasne pike niso več elementi `<i>`, ampak `<span>`, da se ne mešajo z ikonami;
  - posnetki vseh 9 prikazov v namizni in mobilni različici v `docs/posnetki/`;
  - končni README: razdelek o izpolnjevanju zahtev, posnetki zaslona, navodila za teste, posodobljena hierarhija komponent;
  - **uporabniški meni z odjavo** v glavi: krog z začetnicama, ime ter Material Menu s podatki o uporabniku, povezavami Moje rezervacije in Nadzorna plošča (samo administrator), onemogočenim Urejanjem profila in Odjavo. Ker prave prijave še ni, glava stanje »prijavljen« posnema glede na pot: na `/moje-rezervacije` prikaže uporabnika Janeza Novaka, na `/admin` administratorko Majo Admin, drugje gumba Prijava in Registracija. Odjava vodi na domačo stran, kjer se spet pokažeta gumba. Za to je prvič uporabljen nadzorni tok `@if` in signal, izpeljan iz dogodkov usmerjevalnika;
  - predstavitev aplikacije (13 diapozitivov): problem, vloge, prikazi, rezervacija termina, struktura komponent, ponovna uporaba, Angular Material, Font Awesome, odzivnost, potek dela in nadaljnji razvoj.
- **Težave:** urejevalnik VS Code uporablja TypeScript 6, projekt pa 5.9, zato je v `tsconfig.app.json` javil napako o manjkajočem `rootDir` – dodan `"rootDir": "./src"`, ki deluje z obema različicama; Karma privzeto išče Chrome – testi so bili zagnani z Edge prek spremenljivke `CHROME_BIN`.
- **Sledi:** predstavitev aplikacije in oddaja v Moodle (povezava do repozitorija, osnutki, načrt dela, posnetki zaslona); nadaljnji razvoj po spodnjem načrtu.

## Neimplementirane funkcionalnosti in nadaljnji razvoj

Spodnje funkcionalnosti so načrtovane, vendar v tej vaji niso izdelane:

- Node.js/Express strežnik in REST API
- Podatkovna baza in trajno shranjevanje podatkov
- Prava registracija, prijava in odjava (JWT); uporabniški meni v glavi stanje prijave zaenkrat le posnema glede na odprto stran
- Avtorizacija po vlogah (route guards)
- Urejanje uporabniškega profila
- Preprečevanje dvojnih rezervacij
- E-poštna obvestila o rezervacijah
- Spletno plačevanje
- Dinamičen prikaz podatkov (`@for`, `@if`, `input()`) in povezava s strežnikom prek storitev (services)
- Delujoči filtri in iskanje na seznamu igrišč ter preverjanje vnosov v obrazcih (reaktivni obrazci)

### Načrt nadaljnjega razvoja

| Faza | Vsebina | Rezultat |
|---|---|---|
| 1. Dinamični čelni del | Podatki iz statičnega HTML v TypeScript modele (`Facility`, `TimeSlot`, `Booking`); prikaz z `@for`/`@if`; komponente prejmejo podatke prek `input()` in sporočajo dogodke prek `output()`; reaktivni obrazci z validacijo; delujoči filtri in razvrščanje | Aplikacija deluje z lažnimi podatki brez strežnika |
| 2. Zaledni del | Node.js + Express REST API (`/api/facilities`, `/api/timeslots`, `/api/bookings`, `/api/users`); podatkovna baza po podatkovnem modelu zgoraj; Angular storitve s `HttpClient` | Trajno shranjeni podatki |
| 3. Avtentikacija in vloge | Registracija in prijava z JWT, zgoščena gesla, route guards za `/moje-rezervacije` in `/admin`, prikaz menija glede na vlogo | Ločene pravice gosta, uporabnika in administratorja |
| 4. Poslovna pravila | Preprečevanje dvojnih rezervacij (en aktiven `Booking` na `TimeSlot`), preklic do 24 ur pred terminom, samodejno ustvarjanje terminov iz delovnega časa | Zanesljivo rezerviranje |
| 5. Nadgradnje | E-poštna obvestila, urejanje profila, spletno plačevanje, statistika zasedenosti za upravljavce | Popolnejša storitev |
