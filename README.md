# @handijitcom/tr-codes

[![npm](https://img.shields.io/npm/v/@handijitcom/tr-codes)](https://www.npmjs.com/package/@handijitcom/tr-codes)
[![downloads](https://img.shields.io/npm/dm/@handijitcom/tr-codes)](https://www.npmjs.com/package/@handijitcom/tr-codes)
[![license](https://img.shields.io/npm/l/@handijitcom/tr-codes)](./LICENSE)

> Formerly `@handijit/tr-codes` 0.4.3 (never published to npm). See
> [Migrating from @handijit/tr-codes](#migrating-from-handijittr-codes).

Türkiye's official code tables for Han Dijit's desktop programs, each one read from an official
source, versioned and dated: GİB's unit, tax type, tax exemption, withholding (tevkifat),
transport, packaging and delivery-term codes and its scenarios (`ProfileID`) from the UBL-TR code
list, the country and payment means codes GİB's e-invoice validation accepts, ISO 4217
currencies with their minor units (and the gram of fine gold, `HAS-G`), the 973 districts of
every province, and the public-holiday calendar of Law 2429 with Diyanet's feast days, with
business-day arithmetic on top, and the dated statutory deadlines of the bookkeeping programs: the
commercial invoice's eight-day response period and the e-Defter berat upload deadlines of every
version since 2019; and the dated limits of invoices, e-documents and cheques.

- **Sourced, never guessed.** Every table names its document, version, publication date and
  address (`SOURCES`, `TABLES`); a table no official source could fill is left out and listed
  under [Not included](#not-included).
- **Checked against the source.** The holiday calendar reproduces the official holiday lists of
  2022 to 2027 day for day, half days included; every table is pinned by the SHA-256 of its rows,
  so no row changes without its source.
- **Pure and offline**: one entry, no I/O, loads in Electron's main, a renderer, a worker or
  Node. Its two peers are [`@handijitcom/tr`][tr] (Turkish letter folding, plate codes) and
  [`@handijitcom/date`][date] (all the day arithmetic: the package keeps no calendar arithmetic of
  its own).
- **Reference tables.** Every row has a `code`, `validFrom` and `validTo`; `TABLES` declares
  each table with its class and columns.
- **262 tests, 100 % coverage** of statements, branches, functions and lines.
- **Size**: 45.47 kB gzip (unminified ESM, all tables); each table is its own pure constant, so a
  bundler drops the ones a program does not import.

## Table of contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Tables and sources](#tables-and-sources)
- [Not included](#not-included)
- [API reference](#api-reference)
- [Semantics](#semantics)
- [Versioning the tables](#versioning-the-tables)
- [Errors](#errors)
- [Bundle size](#bundle-size)
- [TypeScript](#typescript)
- [Updating the tables](#updating-the-tables)
- [Migrating from @handijit/tr-codes](#migrating-from-handijittr-codes)
- [Contributing](#contributing)
- [Releasing](#releasing)
- [License](#license)

## Requirements

- Node.js 24 or later (the `engines` floor), Electron's main process, a renderer, a browser or a
  worker: the package uses nothing but the language, `Intl` and its peers.
- [`@handijitcom/tr`][tr] 1.1 or later and [`@handijitcom/date`][date] 1.0 or later as peer
  dependencies.

## Installation

```sh
npm install @handijitcom/tr-codes @handijitcom/tr @handijitcom/date
```

## Quick start

```ts
import {
  findCode,
  rollToBusinessDay,
  TAX_EXEMPTION_REASONS,
  UNIT_CODES,
  WITHHOLDINGS,
} from "@handijitcom/tr-codes";

findCode(UNIT_CODES, "C62")?.name; // "ADET(UNIT)"
findCode(TAX_EXEMPTION_REASONS, "301")?.name; // "11/1-a Mal İhracatı"
findCode(WITHHOLDINGS, "603"); // { numerator: 7, denominator: 10, … }

// A due date on the second day of Ramazan Bayramı 2027 moves to the next business day.
rollToBusinessDay("2027-03-10"); // "2027-03-12"
```

## Tables and sources

Every row of every table has a `code`, unique in its table, and `validFrom` and `validTo` (the
reference class of the data contract, §1; `null` means the source states no date). Where the
source numbers its rows the code is the source's own; where it does not, `TABLES[].codeOrigin`
says so and the code is built as the last column below says. Names are the source's, word for
word, typos and capitals included.

| Constant                  | Rows | What                                                                                                                                                                     | Source                                                                                                                    | Code                                               |
| ------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `UNIT_CODES`              | 39   | Unit codes (`unitCode`), section 1.5                                                                                                                                     | GİB, UBL-TR Kod Listeleri 1.43 (27.07.2026)                                                                               | GİB's                                              |
| `TAX_TYPES`               | 30   | Tax codes (`TaxTypeCode`) with a readable `title`, section 1.9; 0059 from GİB's notice of 28.12.2022                                                                     | same                                                                                                                      | GİB's                                              |
| `TAX_EXEMPTION_REASONS`   | 112  | Every list of section 1.8 (`TaxExemptionReasonCode`), tagged by `group`, with GİB's footnotes                                                                            | same                                                                                                                      | GİB's                                              |
| `WITHHOLDINGS`            | 52   | Withholding codes and shares (`numerator` / `denominator`), a readable `title`, section 1.9                                                                              | same                                                                                                                      | GİB's                                              |
| `WITHHOLDING_SHARES`      | 64   | Withholding code and share pairs the schematron accepts (`WithholdingTaxTypeWithPercent`)                                                                                | GİB, e-Fatura package, `schematron/UBL-TR_Codelist.xml` (2026-08-21)                                                      | GİB's value: code and percent, `"60130"`           |
| `TRANSPORT_MODES`         | 8    | Transport modes, section 1.10                                                                                                                                            | same                                                                                                                      | GİB's                                              |
| `PACKAGING_TYPES`         | 27   | Package kinds, section 1.13                                                                                                                                              | same                                                                                                                      | GİB's                                              |
| `INCOTERMS`               | 15   | Delivery terms, section 1.14                                                                                                                                             | same                                                                                                                      | GİB's                                              |
| `COUNTRIES`               | 254  | Country codes (`IdentificationCode`), section 1.2: ISO 3166-1 alpha-2 and GİB's few others                                                                               | GİB, e-Fatura package, `schematron/UBL-TR_Codelist.xml` (2026-08-21); names from UN M49 (English)                         | GİB's                                              |
| `PAYMENT_MEANS_CODES`     | 75   | Payment means codes (`PaymentMeansCode`, UN/EDIFACT 4461), section 1.6; codes only                                                                                       | GİB, e-Fatura package, `schematron/UBL-TR_Codelist.xml` (2026-08-21)                                                      | GİB's                                              |
| `CURRENCIES`              | 179  | ISO 4217 codes with numeric code, minor unit and fund flag; Turkish names; `HAS-G`                                                                                       | ISO 4217 List One (SIX, published 2026-09-17); TCMB bulletin 2026/212 (11.11.2026); Law 5083 for the lira                 | ISO's (`HAS-G` the programs')                      |
| `DISTRICTS`               | 973  | Districts per province (plate code), the central district (`MERKEZ`) of 51 provinces included                                                                            | Ministry of the Interior, Mülki İdare Bölümleri Envanteri, read 2026-11-12                                                | Plate code and name: `"02-MERKEZ"`                 |
| `FIXED_HOLIDAY_RULES`     | 8    | The holidays Law 2429 fixes to a day of the year and the span each rule is in force                                                                                      | Law 2429, consolidated text (Mevzuat Bilgi Sistemi)                                                                       | The package's name: `"republic"`                   |
| `RELIGIOUS_HOLIDAY_RULES` | 2    | Ramazan and Kurban Bayramı: their length and the span the rule is in force                                                                                               | same                                                                                                                      | The package's name: `"ramazan"`                    |
| `RELIGIOUS_HOLIDAY_DATES` | 113  | First day of every Ramazan and Kurban Bayramı, 1981 to 2035                                                                                                              | Diyanet, "1900-2035 Dini Günler"                                                                                          | Feast and first day: `"kurban-2027-05-16"`         |
| `SCENARIOS`               | 16   | Scenarios (`ProfileID`), section 2.2, with GİB's description and the document (invoice or despatch advice)                                                               | GİB, UBL-TR Kod Listeleri 1.43 (27.07.2026)                                                                               | GİB's                                              |
| `STATUTORY_DEADLINES`     | 21   | The commercial invoice's response period; the e-Defter berat deadlines of Sıra No: 3, 4, 5 and 6                                                                         | GİB e-Fatura integration guide 1.10; Elektronik Defter Genel Tebliği (Sıra No: 1) and its amendments; Laws 193, 5520, 213 | The package's name: `"eledger-s5-corporate-month"` |
| `STATUTORY_LIMITS`        | 12   | Days to issue an invoice, the sale that needs one, the e-Fatura turnover, the e-Arşiv Fatura totals, the cheque presentation periods and the bank's liability per cheque | Laws 213 and 6102; VUK Genel Tebliği Sıra No: 509 and 588; TCMB communiqué 2026/4                                         | The package's name: `"cheque-same-place"`          |

The addresses:

- GİB UBL-TR guides (the code list is `KOD LİSTELERİ/UBL-TR Kod Listeleri - V 1.43.pdf` inside):
  <https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/UBLTR_1.2.1_Kilavuzlar.zip>
- GİB e-Fatura package (the lists are `CountryCodeList`, `PaymentMeansCodeTypeList` and `TaxType` in
  `schematron/UBL-TR_Codelist.xml`): <https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/e-FaturaPaketi%20(29).zip>
- GİB's notice on the accommodation tax (code 0059):
  <https://ebelge.gib.gov.tr/dosyalar/Konaklama_Vergisi_Duyurusu_28_12.pdf>
- UN Statistics Division, M49 (a country's English name, matched on its ISO alpha-2 code; null
  where M49 lists no such code: `AN`, `TW`, `CTR`, `XK`, `ZZ`, `XZ`):
  <https://unstats.un.org/unsd/methodology/m49/overview/>
- ISO 4217 List One: <https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml>
- TCMB indicative rates: <https://www.tcmb.gov.tr/kurlar/today.xml>
- Law 5083 (the lira; "Yeni" removed from 1 January 2009 by Council of Ministers decision
  2007/11963, the text's footnote 1): <https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5083.pdf>
- Ministry of the Interior inventory: <https://www.e-icisleri.gov.tr/Anasayfa/MulkiIdariBolumleri.aspx>
  (the "Listeler" province and district selector; "İlçeler Genel Listesi" and "Genel Belediye
  Listesi" from the Excel buttons)
- Law 2429: <https://www.mevzuat.gov.tr/mevzuatmetin/1.5.2429.pdf>
- Diyanet religious days: <https://vakithesaplama.diyanet.gov.tr/dini_gunler.php>; the method
  of the hijri months: <https://vakithesaplama.diyanet.gov.tr/hicri_farki.php>; the yearly
  official holiday lists, from <https://vakithesaplama.diyanet.gov.tr/resmitatiller.php?yil=2022>
  and the pages linked from it up to 2035 (the tests compare the calendar with those of 2022 to
  2027).

- GİB e-Fatura integration guide 1.10 (the response "faturayı aldıktan sonra sekiz gün
  içerisinde", section 3.2): <https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/e-FaturaUygulamasiEntegrasyonKilavuzu-v1.10.pdf>
- Elektronik Defter Genel Tebliği (Sıra No: 1), its consolidated text and the amending
  communiqués Sıra No: 3 to 6 (paragraph 4.3.4): <https://edefter.gov.tr/edeftermevzuat.html>
- Law 193 (articles 92 and 120 bis), Law 5520 (articles 14 and 32), Law 213 (article 18):
  <https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf>, <https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf>,
  <https://www.mevzuat.gov.tr/mevzuatmetin/1.4.213.pdf>
- GİB VUK circular 202 (VUK-202/2026-8, a berat deadline on a Sunday moved to the Monday):
  <https://edefter.gov.tr/dosyalar/duyurular/e-Defter_Beratlari_Uzatma_Sirkuleri-8.6.2026-VUK_202_Say%C4%B1l%C4%B1_Sirkuler.pdf>
- VUK Genel Tebliği Sıra No: 588 (the invoice limit of 2026):
  <https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-31.pdf>; Sıra No: 509, consolidated
  (sections IV.1.4, IV.1.5, IV.2.4.3): the address is in `SOURCES`
- Law 6102 (article 796): <https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6102.pdf>
- TCMB communiqué 2026/4 (the bank's liability per cheque):
  <https://www.resmigazete.gov.tr/eskiler/2026/01/20260129-5.htm>

`SOURCES` carries the same list in code, with the version read and the day it was read.

## Not included

These tables, and these parts of two tables, are in the package's remit but no official source
could fill them; they wait for one rather than being guessed.

| Table                       | Why it is left out                                                                                                                                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Country names in Turkish    | No official source pairs the ISO codes with Turkish names (the customs list of the Ministry of Trade uses its own numeric codes); `COUNTRIES` carries M49's English names.                                               |
| Payment means names         | GİB's files give the codes only and point to UN/EDIFACT 4461 (d06a) for their meaning; UNECE's code list pages refuse automated reads (403), so `PAYMENT_MEANS_CODES` carries no names rather than names from elsewhere. |
| Tax offices (vergi dairesi) | GİB publishes no downloadable list of tax office codes.                                                                                                                                                                  |
| Official district codes     | No public, downloadable list of the population register's (MERNİS/UAVT) district codes; a district's code is its plate code and name (`"01-ÇUKUROVA"`).                                                                  |
| Neighbourhoods (mahalle)    | No official codes; the inventory lists 32,327 names without them, and 11 of its rows appear twice with the same name in the same municipality, so no code built from its fields would tell them apart.                   |

## API reference

### Lookups

- `findCode(table, code)` → the row with that code, or `null`, in any table of the package.
  Codes are compared by the data contract's key (§8.4, the same as `uniqueKey` of
  `@handijitcom/data`): case, Turkish letters, accents, surrounding space and runs of inner space
  are ignored, so
  `"34-şile"`, `"34-ŞİLE"` and `"34-sile"` all find `"34-ŞİLE"`, `"55-19  mayıs"` with a doubled,
  tab or non-breaking space finds `"55-19 MAYIS"`, and a code typed by a user or read from a
  file is found. A package table is indexed on its first lookup, so later lookups take one key.
  Throws a `TypeError` for a code that is not a string or a table that is not an array.
- `isInForce(row, date)` → whether a row is in force on a `YYYY-MM-DD` day.
- `withholdingSharesOf(code)` → the shares GİB's e-invoice schematron accepts with a
  withholding code (`WITHHOLDING_SHARES`), in GİB's order: `"601"` gives 3/10 and 4/10, `"650"`
  2, 3, 5, 7 and 9 tenths; an empty list for a code the schematron does not know. The code is
  trimmed; a code that is not a string is a `TypeError`. `WITHHOLDINGS` keeps the code list's
  one share per code, the default. A document may carry a share listed here only with a code of
  `WITHHOLDINGS`: GİB's schematron checks the code against its `WithholdingTaxType` list (the
  `WITHHOLDINGS` codes, 601–627 and 801–825) before the share, and that list has no 650, so a
  document with 650 fails GİB's check whatever its share.

### Currencies

- `CURRENCIES` → every code with `numericCode`, `minorUnit`, `name` (ISO's English name),
  `nameTr` (the Central Bank's, the lira's from Law 5083: `"Türk Lirası"`), `iso` and `fund`.
- `getCurrency(code)` → the currency, found like `findCode`, or `null`.
- `isCurrencyCode(value)` → whether a value is exactly a code of the table: the check a
  `currency` column is written against (no trimming, no case folding).
- `currencyLabelOf(code)` → how a Turkish reader sees it: `TRY` "TL", `HAS-G` "g has", any other its code.
- `minorUnitOf(code)` → the digits after the decimal point (TRY 2, JPY 0, KWD 3, `HAS-G` 3).
  Throws a `RangeError` for an unknown code or one ISO gives no minor unit (gold, SDR).

### Districts

- `DISTRICTS` → every district as `{ code, provinceCode, name, validFrom, validTo }`, the code
  being the two-digit plate code and the name (`"34-KADIKÖY"`).
- `listDistricts(provinceCode)` → the districts of a province, by plate code (`6` or `"06"`); an
  empty list for a code that names no province.
- `findDistrict(provinceCode, name)` → the district whose name matches by the same key, regardless
  of case, Turkish letters and runs of space (`"cukurova"` finds `"ÇUKUROVA"`, `"19  mayıs"`
  finds `"19 MAYIS"`), or `null`.
- `isMetropolitanProvince(provinceCode)` → whether the province has a metropolitan municipality
  (the 51 others have a central district, `MERKEZ`).

Plate codes are read by [`@handijitcom/tr`][tr]'s `provinceByPlate` (`34`, `"34"`, `" 06 "`); a
plate code that is neither a number nor text is a `TypeError`.

### Holidays and business days

All take and return calendar days as `YYYY-MM-DD` text. A malformed day, or one that does not
exist, is a `TypeError`; a day outside `HOLIDAY_COVERAGE` is a `RangeError`.

- `listHolidays(year)` → every holiday day of a year, in date order, as
  `{ date, code, name, day, halfDay }`: `day` 0 is an eve (a holiday from 13:00, `halfDay: true`),
  then 1, 2 …. A day with two holidays has two entries.
- `holidaysOn(date)` → the holidays on one day.
- `isHoliday(date, { halfDays })` → whether the day is a holiday; an eve counts only with
  `halfDays: "holiday"`.
- `isBusinessDay(date, options)` → neither a weekend day nor a holiday.
- `nextBusinessDay(date, options)`, `previousBusinessDay(date, options)` → the first business day
  after, the last one before.
- `rollToBusinessDay(date, direction = "forward", options)` → the day itself when it is a
  business day, else the nearest one in the direction given.
- `addBusinessDays(date, count, options)` → `count` business days after the day (before it when
  negative); the start is not counted, and a count of 0 returns it unchanged.
- `countBusinessDays(start, end, options)` → the business days from `start` up to but not
  including `end`; negative when `end` comes first.
- `HOLIDAY_COVERAGE` → `{ from: "1981-03-19", to: "2035-12-31" }`.
- `FIXED_HOLIDAY_RULES`, `RELIGIOUS_HOLIDAY_RULES` → the rules, coded by the package's names
  (`HolidayCode`); `RELIGIOUS_HOLIDAY_DATES` → `{ code, feast, firstDay, validFrom, validTo }`,
  the code being the feast and its first day (`"ramazan-2027-03-09"`), since 2000, 2006 and 2033
  hold two of one feast.

`options` are `{ weekend?: Weekday[]; halfDays?: "workday" | "holiday" }`: the weekend defaults to
Saturday and Sunday (`[6, 0]`, numbered like `Date#getUTCDay`), and an eve counts as a business
day unless `halfDays` is `"holiday"`.

```ts
import {
  addBusinessDays,
  holidaysOn,
  isBusinessDay,
} from "@handijitcom/tr-codes";

holidaysOn("2022-05-01").map((h) => h.code); // ["labour", "ramazan"]: 1 Mayıs and the eve
isBusinessDay("2027-03-08"); // true: the eve is a holiday from 13:00 only
isBusinessDay("2027-03-08", { halfDays: "holiday" }); // false
addBusinessDays("2027-03-05", 2); // "2027-03-12"
isBusinessDay("2027-03-13", { weekend: [0] }); // true: a shop that opens on Saturdays
```

### Statutory deadlines

- `invoiceResponseDeadline(receivedOn)` → the last day to answer (kabul or red) a TICARIFATURA
  invoice received on a day: eight days after it, the day of receipt left out
  (`"2026-11-14"` gives `"2026-11-22"`). GİB's guide moves it off no holiday. A malformed day is
  a `TypeError`.
- `eLedgerDeadline(period, { taxpayer, upload, fiscalYearStart, book })` → the last day to
  create, sign and upload the e-Defter berat files of a month of books (`"YYYY-MM"`), as
  `{ period, span, statutoryDay, lastDay, rule }`. `taxpayer` is `"income"` (gelir vergisi
  mükellefi, the 10th) or `"corporate"` (the others, the 14th); `upload` `"monthly"` (default) or
  `"quarterly"` (geçici vergi dönemleri bazında); `fiscalYearStart` 1 to 12 (default 1; another
  month, a special fiscal year, for corporations only); `book` `"ledger"` (default),
  `"inventory_opening"` (the fiscal year's first month) or `"inventory_closing"` (its last).
  `statutoryDay` is the day the rule names, `lastDay` that day or, when it is a Saturday, a
  Sunday or a full public holiday, the next business day (Law 213 article 18; an eve's half day
  stays a business day). `rule` is the `STATUTORY_DEADLINES` code applied: the newest version of
  paragraph 4.3.4 that governs the month (Sıra No: 4 from the books of January 2024, Sıra No: 5
  from its first day on or after 2024-11-08, Sıra No: 3 before; the inventory book from the fiscal
  years beginning in 2025, for a taxpayer who keeps it as e-Defter). Extensions GİB grants by circular are not known. A malformed month
  or option is a `TypeError`; a month no rule governs, a wrong inventory month, an income tax
  taxpayer's special fiscal year or a last day outside `HOLIDAY_COVERAGE` a `RangeError`.
- `eLedgerDeadlines({ from, to }, { taxpayer, upload, fiscalYearStart, inventoryBook })` → every
  berat deadline whose last day falls from `from` to `to`: the months of books and, with
  `inventoryBook: true`, the inventory book's opening and closing, in order of last day; for a
  calendar such as a bookkeeping program's period calendar. `inventoryBook` defaults to `false`:
  keeping the inventory book as e-Defter is optional (Elektronik Defter Genel Tebliği Sıra No: 6,
  article 3; paragraph 3.2.6 of the consolidated text: "envanter defterini ihtiyari bir şekilde
  e-Defter olarak tutabilirler") until a GİB announcement on edefter.gov.tr makes it mandatory for
  a taxpayer, so pass `true` only for a taxpayer who keeps it so.
- `STATUTORY_LIMITS` → the dated limits as `{ code, name, subject, ledger, value, unit, source }`:
  `value` in kuruş (0 is every amount), days or months. Read the rows in force on the document's
  day with `isInForce`; `ledger` is `"business"` (işletme hesabı, basit usul), `"balance"`
  (bilanço) or null for every taxpayer. A subject with no row on a day has no known limit: the
  invoice limit is set anew every year and its row ends with the year.
- `SCENARIOS` → GİB's scenarios as `{ code, description, document }`, `document` being
  `"invoice"` or `"despatch"`: the codes a rule set's default scenario is checked against.

```ts
import {
  eLedgerDeadline,
  invoiceResponseDeadline,
} from "@handijitcom/tr-codes";

invoiceResponseDeadline("2026-11-14"); // "2026-11-22"
// The books of February 2026: the 14th of June was a Sunday (GİB's circular VUK-202/2026-8).
eLedgerDeadline("2026-02", { taxpayer: "corporate" }).lastDay; // "2026-06-15"
eLedgerDeadline("2026-02", { taxpayer: "income" }).lastDay; // "2026-06-10"
```

### The tables' metadata

- `SOURCES` → `{ id, title, publisher, version, published, url, retrieved }` for every document.
- `TABLES` → `{ name, class, columns, constant, rows, codeOrigin, sources }`, one per exported
  table: `name` with the package's reserved `trcodes_` prefix, `class` the data contract's
  (`"reference"`), `columns` each field of a row in snake case with its type (`text`, `integer`,
  `boolean`, `date`), `codeOrigin` `"official"`, `"composite"` or `"package"`. It is a table
  declaration a program's migration can read as it is.
- `CODES_VERSION`, `compareCodesVersion(a, b)` → see [Versioning the tables](#versioning-the-tables).

## Semantics

### The holiday calendar

- **The rule.** Law 2429 makes 1 Ocak, 23 Nisan, 1 Mayıs, 19 Mayıs, 15 Temmuz, 30 Ağustos and
  29 Ekim holidays, 29 Ekim from 28 Ekim at 13:00; Ramazan Bayramı lasts 3.5 days and Kurban
  Bayramı 4.5 days, each from 13:00 on the eve. 1 Mayıs is a holiday since Law 5892 (in force
  27 April 2009), 15 Temmuz since Law 6752 (in force 29 October 2016), and 31 Aralık 1999 was a
  one-off full day (Law 4500).
- **The feast days.** Ramazan Bayramı starts on 1 Şevval and Kurban Bayramı on 10 Zilhicce of
  Diyanet's hijri calendar, whose months begin when the crescent can be seen anywhere on Earth.
  The package does not compute the astronomy: it takes each first day from Diyanet's list, so a
  year Diyanet has not published is outside the coverage, never a guess.
- **Coverage.** From 19 March 1981, when Law 2429 entered into force, to 31 December 2035, the
  last year of Diyanet's list.
- **Names** are the current ones.
- **Not modelled:** administrative leave (idari izin) granted to public servants by a
  presidential circular is not a public holiday and is not in the calendar; nor is the law's
  rule that a holiday ending on a Friday evening makes the following Saturday a holiday for
  public offices.

### Districts

The Ministry of the Interior's inventory names 973 districts in its district selector: the 922 of
its "İlçeler Genel Listesi" and the central district, `MERKEZ`, of each of the 51 provinces
without a metropolitan municipality, which that list counts apart as provincial municipalities.
`DISTRICTS` holds all 973, so an address form needs nothing else (`findDistrict(2, "Merkez")`).
Names are in the Ministry's capitals; `toTitleTr` of [`@handijitcom/tr`][tr] writes them for
display.

### Currencies and `HAS-G`

`HAS-G` is not an ISO 4217 code: it is the unit of account Han Dijit's programs keep fine-gold
balances in, a gram of fine gold to three decimals (`iso: false`). Codes with no minor unit in
ISO 4217 (gold, silver, SDR, the testing codes) are in the table with `minorUnit: null`.

### Reference tables

The tables are reference data: a program never edits them and never syncs them between
computers; each computer gets them with the program's version. The package writes nothing to a
database. Should a table be stored, `TABLES` is its declaration: the name (the `trcodes_` prefix
is reserved for this package), the class and the columns, each field of a row in snake case with
its type. Every column of `validFrom` and `validTo` is declared `date`; where the source states no
date the value is `null`, never an invented day.

## Versioning the tables

`CODES_VERSION` (`"2026.12.4"`) names the state of the tables, as `YYYY.MM`, with `.N` for a
second release in the same month. A program writes it into what it hands another computer (a
sync package); the receiver compares it with its own using `compareCodesVersion(a, b)` (negative
when `a` is older) and waits for an update when its tables are older. A new source version, a
new table or a corrected row raises it; the package's semver follows its API.

## Errors

| Case                                                                                      | Behaviour                                         |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------- |
| A day that is not `YYYY-MM-DD` text, or a day that does not exist (`2027-02-29`)          | `TypeError` naming the function                   |
| A day, a year or a last day outside `HOLIDAY_COVERAGE`                                    | `RangeError` naming the function and the coverage |
| A code, a name or a plate code of the wrong type; a table that is not an array            | `TypeError` naming the function                   |
| An option of the wrong kind (`weekend`, `halfDays`, `direction`, `taxpayer`, `upload` …)  | `TypeError` naming the option                     |
| A month no berat rule governs, a wrong inventory month, an income tax special fiscal year | `RangeError`                                      |
| An unknown currency code, or one ISO gives no minor unit (`minorUnitOf`)                  | `RangeError`                                      |
| A code no row has, a plate code that names no province                                    | `null`, `false` or an empty list                  |

Errors are programmer errors: a code typed by a user is looked up (`findCode` answers `null`),
never thrown on.

## Bundle size

Measured by `npm run size` on the unminified builds (Node 26):

| File              | Raw       | Gzip     | Brotli   |
| ----------------- | --------- | -------- | -------- |
| `build/index.mjs` | 226.38 kB | 45.47 kB | 36.55 kB |
| `build/index.cjs` | 227.45 kB | 45.63 kB | 36.71 kB |

The tables are most of it; the gzip budget is 48 kB for `build/index.mjs`, and `npm run verify`
fails past it. Every table is a pure constant and the package declares `"sideEffects": false`, so
a bundler drops the tables a program does not import.

## TypeScript

The package is written in TypeScript and ships its declarations (`.d.mts` for `import`, `.d.ts`
for `require`). Rows are read-only types (`UnitCode`, `TaxType`, `TaxExemptionReason`,
`Withholding`, `Country`, `PaymentMeansCode`, `Currency`, `District`, `Holiday`, `Scenario`,
`StatutoryDeadline` …, all `ReferenceRow`s), and `findCode` returns the row type of the table it
searches.

## Updating the tables

[docs/UPDATING.md](./docs/UPDATING.md) lists, for each table, where its source is, how it is read
and what to check before a new `CODES_VERSION` is released.

## Migrating from @handijit/tr-codes

`@handijit/tr-codes` 0.4.3 was never published to npm; this is the same API under the
`@handijitcom` scope, with the same exports, signatures, tables and results apart from the rows
below. Change the imports and the dependencies:

| `@handijit/tr-codes` 0.4.3                                                  | `@handijitcom/tr-codes` 1.0.0                                                           |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `import … from "@handijit/tr-codes"`                                        | `import … from "@handijitcom/tr-codes"`                                                 |
| peer `@handijit/tr`                                                         | peers `@handijitcom/tr` ^1.1.0 and `@handijitcom/date` ^1.0.0                           |
| `eLedgerDeadlines` over a range in year 1 → `RangeError` (`getDaysInMonth`) | `[]`, as for any range no rule governs                                                  |
| `isBusinessDay(day, { weekend: [, 6] })` (a hole) → the hole skipped        | `TypeError`: `weekend must list distinct weekdays …`                                    |
| `findCode(null, …)`, `isInForce(null, …)` → a bare `TypeError`              | `TypeError` naming the function and the argument                                        |
| `listDistricts(null)` → `TypeError` naming `getProvinceByCode`              | the same `TypeError`, naming `listDistricts` (`findDistrict`, `isMetropolitanProvince`) |
| a table row whose code is not text → `TypeError` naming `foldText`          | the same `TypeError`, naming `foldTurkish`                                              |

Every other input gives the same result, value for value and error for error: a one-off
comparison of the two builds over 154,345 calls found no other difference.

## Contributing

```sh
npm install
npm run verify       # lint + Prettier, typecheck, tests with coverage, build, build checks, size, publint + attw, tarball smoke test
npm run test:smoke   # the smoke test alone: installs the packed tarball and its peers in a temporary project (needs the network)
```

The ESLint, Prettier, TypeScript and Vitest settings come from
[`@handijitcom/config`](https://github.com/handijit/config)'s library presets. CI runs the gate
on Node 24 (the engines floor) and 26 (the Active LTS).

The 262 tests run in Node; coverage must stay at 100 %. Each module has its own test file;
`tables.test.ts` holds every table to its declaration, its unique codes, its validity and its
SHA-256, `index.test.ts` pins the exports, `types.test.ts` the type surface, `regression.test.ts`
the fixed bugs and `readme.test.ts` the examples of this README. `scripts/verify-build.mjs` checks
that the build imports its two peers and nothing else, that ES modules and CommonJS export the same
names, and that every path `package.json` promises exists.

A change to a table comes with its source: the document, its version and the rows that changed
([docs/UPDATING.md](./docs/UPDATING.md)).

## Releasing

1. Add the version's section to `CHANGELOG.md`.
2. Bump `version` in `package.json`.
3. Push to `master`. The publish workflow runs every gate and the tarball smoke test, publishes
   with provenance using the repository's npm token (`NPM_ACCESS_TOKEN`), tags `v<version>` and
   creates the GitHub Release from the changelog section. A push without a version bump publishes
   nothing.

Its peers, `@handijitcom/tr` and `@handijitcom/date`, are on npm before it.

## License

[MIT](./LICENSE)

[tr]: https://www.npmjs.com/package/@handijitcom/tr
[date]: https://www.npmjs.com/package/@handijitcom/date
