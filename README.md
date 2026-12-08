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

## Angular komponente

Projekt uporablja Angular 20, zato Angular CLI ustvari komponente po novem slogovnem vodiču: brez pripone `Component` (npr. razred `Header` v datoteki `header.ts`, selektor `app-header`). Vse komponente so samostojne (standalone).

### Hierarhija

```
App
├── Header
├── <router-outlet>
│   ├── HomePage
│   │   ├── Hero
│   │   ├── SportTile (×5)
│   │   └── FacilityCard (×3)
│   ├── FacilitiesPage
│   │   ├── PageTitle
│   │   ├── FilterBar
│   │   └── FacilityCard (×več)
│   ├── FacilityDetailPage
│   │   ├── PageTitle
│   │   ├── TimeSlot (×več)
│   │   └── FacilityCard (×3)
│   ├── LoginPage
│   │   └── AuthCard
│   ├── RegisterPage
│   │   └── AuthCard
│   ├── MyBookingsPage
│   │   ├── PageTitle
│   │   ├── StatCard (×3)
│   │   └── BookingItem (×več)
│   ├── AdminPage
│   │   ├── PageTitle
│   │   ├── StatCard (×4)
│   │   └── BookingItem (×več)
│   ├── AboutPage
│   │   ├── PageTitle
│   │   └── StatCard (×4)
│   └── ContactPage
│       └── PageTitle
└── Footer
```

### Seznam in opis

| Komponenta | Selektor | Opis |
|---|---|---|
| `Header` | `app-header` | Logotip, navigacija, gumba Prijava in Registracija |
| `Footer` | `app-footer` | Povezave, kontakt, avtorske pravice |
| `HomePage` | `app-home-page` | Domača stran: hero in kartice priljubljenih igrišč |
| `Hero` | `app-hero` | Uvodni razdelek z naslovom in gumbom |
| `FacilityCard` | `app-facility-card` | Kartica igrišča: slika, naziv, lokacija, cena (**večkrat uporabljena**) |
| `FacilitiesPage` | `app-facilities-page` | Seznam igrišč s filtri |
| `FilterBar` | `app-filter-bar` | Filtri po športu, lokaciji, ceni |
| `PageTitle` | `app-page-title` | Naslov strani z opisom (**večkrat uporabljena**) |
| `FacilityDetailPage` | `app-facility-detail-page` | Podrobnosti igrišča, izbira datuma in termina |
| `TimeSlot` | `app-time-slot` | En termin: ura, prost/zaseden, gumb Rezerviraj (**večkrat uporabljena**) |
| `LoginPage` | `app-login-page` | Obrazec za prijavo |
| `RegisterPage` | `app-register-page` | Obrazec za registracijo |
| `MyBookingsPage` | `app-my-bookings-page` | Rezervacije prijavljenega uporabnika |
| `BookingItem` | `app-booking-item` | Ena rezervacija z gumbom Prekliči (**večkrat uporabljena**) |
| `AdminPage` | `app-admin-page` | Tabela igrišč, rezervacije, urejanje |
| `AboutPage` | `app-about-page` | Informacije o aplikaciji |
| `ContactPage` | `app-contact-page` | Kontaktni podatki in obrazec |
| `AuthCard` | `app-auth-card` | Skupni okvir obrazcev za prijavo in registracijo s stranskim pasom prednosti (**večkrat uporabljena**, dodana v 3. tednu) |
| `StatCard` | `app-stat-card` | Okvirček s številko, oznako in opombo (**večkrat uporabljena**, dodana v 3. tednu) |
| `SportTile` | `app-sport-tile` | Ploščica športa s številom igrišč (**večkrat uporabljena**, dodana v 3. tednu) |

Skupaj: **20 lastnih komponent**, od tega **7 večkrat uporabljenih**, **9 prikazov**.

### Sestavljanje komponent (2. teden)

V 2. tednu še ne uporabljamo `@if`, `@for` in `input()`. Kljub temu so skupne komponente večkrat uporabljene z različno vsebino, za kar skrbita dva preprosta prijema:

- **Projekcija vsebine (`<ng-content>`):** komponenta določi okvir in videz, nadrejena stran pa vanjo vstavi besedilo. Z atributom `select` lahko vsebino razporedimo na več mest (npr. `[sport]`, `[price]`, `[date]`).
- **Razred na gostiteljskem elementu (`:host(.razred)`):** nadrejena komponenta komponenti doda razred, ta pa glede nanj spremeni videz (npr. zaseden termin, barva kartice glede na šport).

```html
<!-- facilities-page.html -->
<app-facility-card class="tenis">
  <span sport>Tenis</span>
  <h3>Teniško igrišče Tivoli</h3>
  <p class="muted">Ljubljana · peščena podlaga</p>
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

Stanje rezervacije v `BookingItem` določa razred: privzeto *aktivna*, `class="past"` *zaključena*, `class="cancelled"` *preklicana* (skrije gumb Prekliči in spremeni barvo oznake).

### Struktura map

```
src/app/
├── layout/   (header, footer)
├── pages/    (home-page, facilities-page, facility-detail-page, login-page,
│              register-page, my-bookings-page, admin-page, about-page, contact-page)
└── shared/   (hero, facility-card, filter-bar, page-title, time-slot, booking-item,
               auth-card, stat-card, sport-tile)
```

## Uporabljene tehnologije

| Področje | Tehnologija |
|---|---|
| Čelni del | Angular 20, TypeScript, HTML, SCSS |
| Pisava | Rubik (Google Fonts) |
| UI komponente (5. teden) | Angular Material (toolbar, button, card, form field/input, select, datepicker, tabs, table) |
| Ikone (5. teden) | Font Awesome prek `@fortawesome/angular-fontawesome` (uvoz v TypeScriptu, prikaz z `<fa-icon>`) |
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
- **Izdelano (do zdaj):**
  - prenova videza v **temno temo** z modro primarno barvo, zgledovano po sodobnih rezervacijskih sistemih (npr. termino.eu): temne ploskve, gumbi v obliki kapsule, veliki tanki naslovi (pisava Rubik, debelina 300), mehke sence in zaobljeni robovi;
  - vse barve so zdaj v CSS spremenljivkah v `styles.scss` (`--color-surface`, `--color-primary-text`, `--color-success-light` ...); neposredno zapisane svetle barve v komponentah so zamenjane s spremenljivkami;
  - prvi SCSS prijemi: gnezdenje pravil, mixin `surface-card` za temne kartice, mixin `floating-card` v heroju;
  - nov hero: besedilo na sredini, pod njim lok z maketo tedenskega urnika in lebdečimi karticami terminov (samo HTML/SCSS, brez slik);
  - domača stran: pas »Zakaj TerminHub?« s tremi prednostmi, razdelek »Za koga je TerminHub?«, širok pas s pozivom k registraciji;
  - preverjen prikaz vseh strani pri 1280 px in 500 px.
- **Težave:** star razvojni strežnik (`ng serve`) je po prehodu na SCSS še vedno iskal `styles.css` in pokvaril predpomnilnik prevajanja (`.angular/cache`) – rešeno z ustavitvijo procesa in brisanjem predpomnilnika; vnosna polja z lastnimi slogi (datum, iskanje, razvrščanje) so ostala bela – dodano temno ozadje in `color-scheme: dark`.
- **Sledi:** odprava preostalega podvajanja (slogi zavihkov in tabel na več straneh), morebitne nove skupne komponente.

### 5. teden

*(izpolnite med delom)*

### 6. teden

*(izpolnite med delom)*

## Neimplementirane funkcionalnosti in nadaljnji razvoj

Spodnje funkcionalnosti so načrtovane, vendar v tej vaji niso izdelane:

- Node.js/Express strežnik in REST API
- Podatkovna baza in trajno shranjevanje podatkov
- Prava registracija, prijava in odjava (JWT)
- Avtorizacija po vlogah (route guards)
- Urejanje uporabniškega profila
- Preprečevanje dvojnih rezervacij
- E-poštna obvestila o rezervacijah
- Spletno plačevanje
- Dinamičen prikaz podatkov (`@for`, `@if`, `input()`) in povezava s strežnikom prek storitev (services)
