# Changelog

All notable changes to this package are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). The state of the tables has its own
version, `CODES_VERSION`, noted with each release.

## [Unreleased]

## [1.5.0] - 2026-12-22

`CODES_VERSION` 2026.12.4.

### Added

- `TAX_TYPES` 0059, "Konaklama Vergisi", in force from 2023-01-01: GİB's notice of 2022-12-28 and
  the `TaxType` list of the e-Fatura package (29). UBL-TR Kod Listeleri 1.43 does not list it. The
  notice is a new source.
- `TaxType.title`: each tax's name as a person reads it on an invoice ("KDV", "Konaklama vergisi",
  "ÖTV (I sayılı liste)"). `name` and `shortName` stay GİB's own.

## [1.4.0] - 2026-12-22

### Added

- `currencyLabelOf(code)`: a currency as a Turkish reader sees it ("TL", "g has", else the code).

## [1.3.0] - 2026-12-22

`CODES_VERSION` 2026.12.3.

### Added

- `Withholding.title`: each withholding's name in correct Turkish for a person to choose from. `name`
  stays GİB's own text word for word, with its spelling mistakes ("Yapim İşleri").

## [1.2.0] - 2026-12-22

`CODES_VERSION` 2026.12.2.

### Added

- `STATUTORY_LIMITS` (`trcodes_statutory_limit`, types `StatutoryLimit`,
  `StatutoryLimitSubject`): the dated limits of invoices, e-documents and cheques, each read from
  the official text: the seven days to issue an invoice (Law 213 article 231/5), the sale that
  needs an invoice in 2026 (12.000 TL, VUK Sıra No: 588), the e-Fatura turnover (3 million TL) and
  the e-Arşiv Fatura totals by kind of books (Sıra No: 509 as amended by 589), the cheque
  presentation periods (Law 6102 article 796) and the bank's liability per cheque (16.350 TL from
  2026-01-30, TCMB 2026/4). Four sources are new.

## [1.1.0] - 2026-12-15

`CODES_VERSION` 2026.12.1.

### Added

- `UNIT_CODES`: the time units of UN/ECE Recommendation 20 that GİB's schematron accepts
  (`UnitCodeList` of `UBL-TR_Codelist.xml`, e-Fatura Paketi 29, read 2026-12-15) and section 1.5
  does not repeat: `HUR` (SAAT), `DAY` (GÜN), `MON` (AY), `ANN` (YIL), `MIN` (DAKİKA). A labour
  line counted in hours is now a valid invoice line. The codes are checked against the
  schematron; the names are the Turkish words of Recommendation 20's English names (the
  schematron lists codes only).

## [1.0.0] - 2026-12-12

First release under the `@handijitcom` scope: previously `@handijit/tr-codes` 0.4.3, unpublished.
`CODES_VERSION` unchanged (2026.11.4): every table is the same, row for row. The exports,
signatures and results are 0.4.3's apart from the fixes below;
[the README's migration table](./README.md#migrating-from-handijittr-codes) lists them.

### Changed

- **Renamed** to `@handijitcom/tr-codes`.
- **Peers:** `@handijit/tr` gives way to `@handijitcom/tr` ^1.1.0 (letter folding, plate codes)
  and `@handijitcom/date` ^1.0.0 (`addDays`, `daysBetween`, `getDaysInMonth`, `getIsoWeekday`).
  The date functions answer exactly as 0.4.3's did. The data contract key is now
  `uniqueKey`'s rule of `@handijitcom/data`: `foldTurkish` drops every combining mark, where
  `foldText` dropped only those of U+0300 to U+036F, so a code holding a mark of another script
  (`"क़"`) now matches its letter without the mark. Every code of the tables finds what it found
  before. `provinceByPlate` answers `undefined` for a plate code of
  the wrong type, where `getProvinceByCode` threw, so `listDistricts`, `findDistrict` and
  `isMetropolitanProvince` check the type themselves: still a `TypeError`, now naming the function
  called instead of `getProvinceByCode`. A table row whose code is not text is `foldTurkish`'s
  `TypeError` (was `foldText`'s).
- The source follows the house layout (one public unit per module, internal helpers and data
  apart). The source's barrel and types, older than 0.4.3, are written again from 0.4.3's
  declarations; the build, its exports and its declarations are the same.
- The development tooling comes from `@handijitcom/config`; the data contract gate
  (`program-tools verify contract`), its sample database and `vendor/` are gone from the package.
  `TABLES` still declares every table.
- Every table is pinned by the SHA-256 of its rows again (`__tests__/support/tables.ts`), and the
  calendar is tested against the official holiday lists of 2022 to 2027, day for day.
- The size budget of `build/index.mjs` is 44.0 kB gzip (43.04 kB measured, over the old 43.0 kB).

### Fixed

- `eLedgerDeadlines` over a range in year 1 threw `getDaysInMonth`'s `RangeError` for year 0,
  where a range of any other year no rule governs (1990) answers `[]`: its look-back of twelve
  months now stops at January of year 1.
- A `weekend` with a hole (`[, 6]`) was accepted as the weekdays around the hole; it is now the
  options' `TypeError`, like any other value that is not a weekday.
- `findCode` with a table that is not an array, and `isInForce` with a row that is not an object,
  threw the engine's bare `TypeError` ("Cannot read properties of null"); each now throws a
  `TypeError` naming the function and the argument.

### Removed

- Internal exports nothing imported: `assertCovered` and the helper types `Picked`, `Position`,
  `ResolvedELedgerOptions` and `ResolvedOptions` stay inside their modules.

## [0.4.3] - 2026-11-14

`CODES_VERSION` unchanged: no table changed. A finding of the wave 1 review.

### Added

- `eLedgerDeadlines({ from, to }, { …, inventoryBook })`: `inventoryBook` (default `false`)
  lists the inventory book's opening and closing berat deadlines only when true. A value that is
  not a boolean is a `TypeError`.

### Fixed

- `eLedgerDeadlines` no longer lists the inventory book's deadlines for every taxpayer. Keeping
  the inventory book as e-Defter is optional: Elektronik Defter Genel Tebliği (Sıra No: 6),
  article 3, adds to paragraph 3.2.6 "envanter defterini ihtiyari bir şekilde e-Defter olarak
  tutabilirler", and a GİB announcement on edefter.gov.tr may make it mandatory for the taxpayers
  it names. The data file's note, the JSDoc and the README said inventory books were kept as
  e-Defter from the fiscal years beginning in 2025 (citing Sıra No: 5, article 3, which concerns
  the move to e-Defter, not the inventory book); they now say it is optional. A period calendar
  that keeps the old list passes `inventoryBook: true`. `eLedgerDeadline` with
  `book: "inventory_opening"` or `"inventory_closing"` is unchanged.

## [0.4.2] - 2026-11-14

`CODES_VERSION` 2026.11.4: two tables added, the others unchanged. The requests of
`engine-bookkeeping-and-finance` (SOZLESME §3.1, §3.3, §7, §11 K19 and K22).

### Added

- `SCENARIOS` (`trcodes_scenario`): GİB's 16 scenarios (`ProfileID`) of section 2.2 of "UBL-TR
  Kod Listeleri" V1.43, with GİB's description word for word and the document (`"invoice"`, or
  `"despatch"` for the three whose description names irsaliye). The engine checks a rule set's
  and an account's default scenario against it.
- `STATUTORY_DEADLINES` (`trcodes_statutory_deadline`): the dated statutory deadlines, 21 rules.
  The commercial invoice's response period, eight days after receipt (GİB's e-Fatura integration
  guide V1.10, section 3.2), and the e-Defter berat upload deadlines of paragraph 4.3.4 of
  Elektronik Defter Genel Tebliği (Sıra No: 1) in each version: Sıra No: 3 (2019-10-19, the last
  day of the third month after; quarterly upload from the fiscal year 2020), Sıra No: 4
  (2024-05-21, the 10th, from the books of January 2024), Sıra No: 5 (2024-11-08, the 10th for
  income tax taxpayers and the 14th for the others) and Sıra No: 6 (2025-01-01, the inventory
  book's opening and closing). Every rule has its span in force, the period it is first tied to
  where its source ties it, and its source.
- `invoiceResponseDeadline(receivedOn)`, `eLedgerDeadline(period, options)` and
  `eLedgerDeadlines({ from, to }, options)`: the response's last day, a month's berat deadline
  (monthly or quarterly upload, a corporation's special fiscal year, the inventory book) and every
  berat deadline in a range, for the engine's period calendar. The annual and provisional returns'
  months are Law 193's (articles 92 and 120 bis) and Law 5520's (articles 14 and 32); a last day
  on a day off moves to the next business day (Law 213 article 18, as GİB's circular
  VUK-202/2026-8 applied it to 14 June 2026, a Sunday). Checked against the communiqué's table and
  the circular's 10 and 15 June 2026.
- Ten sources: the integration guide, the communiqué's consolidated text and Sıra No: 3 to 6
  (edefter.gov.tr), Laws 193, 5520 and 213 (Mevzuat Bilgi Sistemi), GİB's circular 202.

### Changed

- The size budget of `build/index.mjs` rises from 35.0 to 43.0 kB gzip (42.03 kB measured): the
  two tables, the three functions and their source notes, which ship in the unminified build, add
  7.25 kB gzip (4.6 kB of it code and rows without comments).
- `program-tools.config.json` allows the gate's `times` finding for `trcodes_scenario`'s
  `valid_from` and `valid_to`: GİB's list dates no scenario, as for the other code tables.

## [0.4.1] - 2026-11-12

`CODES_VERSION` 2026.11.3, the tables unchanged.

### Fixed

- The notes on `WITHHOLDING_SHARES` and `withholdingSharesOf` no longer say that every pair
  listed passes GİB's check. The schematron's `WithholdingTaxTotalCheck` asks first for the code
  in `WithholdingTaxType` (601–627, 801–825, the `WITHHOLDINGS` codes), which has no 650, so a
  document with 650 fails GİB's check whatever its share; the rows still keep GİB's list as
  written. The README and the backlog say the same. The longer notes ship in the unminified
  build: `build/index.mjs` is 34.78 kB gzip (was 34.56), within the 35.0 kB budget.

## [0.4.0] - 2026-11-12

`CODES_VERSION` 2026.11.3.

### Added

- `WITHHOLDING_SHARES` (`trcodes_withholding_share`) and `withholdingSharesOf(code)`: the 64
  withholding code and share pairs GİB's e-invoice schematron accepts
  (`WithholdingTaxTypeWithPercent` of `UBL-TR_Codelist.xml`, 2026-08-21): every `WITHHOLDINGS`
  code with its share, the second share of 601, 603, 609, 612, 613, 615 and 627, and 650 with
  2, 3, 5, 7 and 9 tenths. One source for `@handijit/domain-tax`'s check of a document's share
  and `@handijit/connect-e-document`'s writer, which kept its own copy (`EXTRA_TENTHS`, `CODE_650`).
  The rows are made from the schematron's value list kept as GİB writes it. The size budget of
  `build/index.mjs` rises from 34.0 to 35.0 kB gzip (34.56 kB measured).

### Changed

- The data contract gate is `@handijit/program-tools` 0.8.1, and the tests' `@handijit/data` is
  0.8.0, both packed from their repositories' latest commits (`2ddfa0e`, `565af4c`; the README
  names each tarball's commit). `@handijit/tr` 1.1.0 and `@handijit/decimal` 0.1.1 repacked from
  their latest commits (`5f392aa`, `c64c296`, documentation only since) are byte for byte the
  tarballs already in `vendor/`.
- `program-tools.config.json` allows the gate's `times` finding (no value in the sample, asked
  since program-tools 0.7.0) for the 25 validity columns every row stores as null: `valid_to`
  where every row is in force, `valid_from` where the source states no date. Each allowance
  gives its reason; a test holds the list to the rows. Accepted only before 1.0 (README,
  "Reference tables").
- The README states the release order: peers first (`tr`, `decimal`, `data`, `program-tools`),
  the development dependency cycles (`data` ⇄ `program-tools`, `decimal` ⇄ `program-tools`)
  broken by each sibling's own `vendor/`.

### Fixed

- 0.3.1's README and notes said `vendor/` held the siblings' latest commits, but
  `@handijit/program-tools` 0.7.0 and `@handijit/data` 0.6.0 were committed before 0.3.1 and
  0.6.0 and 0.5.0 were vendored; with 0.7.0 the gate was red on the validity columns above.
- The vendored `@handijit/program-tools` 0.8.0 (`fbe4504`) and `@handijit/data` 0.7.0
  (`4eceaba`) fell behind their repositories minutes after they were packed (0.8.1 at `2ddfa0e`,
  0.8.0 at `565af4c`), so the README's "latest commit" and release-order versions were wrong; both
  are repacked and the README follows.
- Tests for two cases of `findCode` no test held: a table that can still change whose row codes
  are not written as keys (`"c62"` is found by `"C62"`), and an array of the caller's holding
  frozen rows (`DISTRICTS.filter(…)`), which is searched afresh after a `push`.

## [0.3.1] - 2026-11-12

Tables `CODES_VERSION` 2026.11.2 (unchanged).

### Fixed

- `findCode` uses the whole data contract key (§8.4), the same as `@handijit/data`'s
  `uniqueKey`: runs of inner white space are one space and the folded text is upper-cased.
  `findCode(DISTRICTS, "55-19  MAYIS")` (a doubled space), `"55-19\tmayıs"` and a non-breaking
  space as Excel writes it returned `null` and now find `"55-19 MAYIS"`; `"straße"` finds a
  code `"STRASSE"`, as `uniqueKey` equates them. 0.3.0's notes called the key
  `upper(foldText(code))` but compared without the space rule.
- `findDistrict` compares names by the same key, so `findDistrict(55, "19  Mayıs")` finds
  19 Mayıs (it returned `null`).
- 0.3.0's notes said the vendored tarballs were the siblings' committed versions, but
  `@handijit/data` 0.4.0 was one commit behind; `vendor/` now holds `@handijit/data` 0.5.0, packed
  from its latest commit (the tests use only `uniqueKey`, `schemaTable` and `migrateModule`,
  unchanged between the two).

### Changed

- `findCode` indexes a frozen table (every package table) by key on its first lookup, so a
  later lookup folds one code instead of every row (`DISTRICTS`: 973). A table that can still
  change, or whose rows can, is searched row by row on every call, as before.
- The tests hold the key equal to `uniqueKey` for every code of every table and for spellings
  with doubled, tab and non-breaking spaces, decomposed letters and `"ß"`.

## [0.3.0] - 2026-11-12

Tables `CODES_VERSION` 2026.11.2.

### Added

- `COUNTRIES` (`trcodes_country`, 254 rows): the country codes GİB's e-invoice validation
  accepts (`CountryCodeList` of the e-Fatura package's `schematron/UBL-TR_Codelist.xml`, ISO
  3166-1 alpha-2 and GİB's few others), named in English as the UN Statistics Division's M49
  list names the same ISO code; `null` for the six codes M49 does not list (`AN`, `TW`, `CTR`,
  `XK`, `ZZ`, `XZ`). New type `Country`; new sources `gib-ubltr-schematron`, `un-m49`.
- `PAYMENT_MEANS_CODES` (`trcodes_payment_means`, 75 rows): the payment means codes GİB accepts
  (`PaymentMeansCodeTypeList`, UN/EDIFACT 4461), codes only: GİB gives no names and UNECE's
  pages could not be read. New type `PaymentMeansCode`.
- The tests pin every table's `codeOrigin` and column types, and check that every column holding
  calendar days is declared `date`: a wrong declaration would have switched off the gate's day
  check (`first_day`) unnoticed.

### Changed

- **Behaviour:** `findCode` compares codes by the data contract's key (§8.4,
  `upper(foldText(code))`) through `@handijit/tr`'s `foldText`, not by `String#toUpperCase`:
  `findCode(DISTRICTS, "01-imamoğlu")` and `findCode(DISTRICTS, "34-şile")` now find their rows
  (they returned `null`), and Turkish letters are folded, so `"34-sile"` finds `"34-ŞİLE"`.
- The tests check the codes' uniqueness with `@handijit/data`'s `uniqueKey`, the contract's key.
- The sample database the data contract gate reads is written through `@handijit/data`'s
  `migrateModule` (`trcodes`), so it records its version in `trcodes_schema`; the gate reads
  `TABLES` together with `schemaTable("trcodes_")` (`scripts/contract-tables.mjs`), as
  `@handijit/program-tools` 0.6.0's `migrations` check asks.
- Vendored development dependencies refreshed to the siblings' committed versions:
  `@handijit/program-tools` 0.6.0; `@handijit/data` 0.4.0 and `@handijit/decimal` 0.1.1 added.
- The size budget is 34.0 kB gzip (the country names).

### Fixed

- `listDistricts`' documentation no longer says the central districts are missing from the
  source; `Currency.nameTr`'s names Law 5083 as the source of `"Türk Lirası"`.

## [0.2.0] - 2026-11-12

Tables `CODES_VERSION` 2026.11.1.

### Added

- The central district, `MERKEZ`, of each of the 51 provinces without a metropolitan
  municipality, from the Ministry of the Interior inventory's district selector: `DISTRICTS`
  holds 973 districts (was 922), so `findDistrict(2, "Merkez")` finds Adıyaman's.
- The lira's Turkish name, `"Türk Lirası"`, from Law 5083 (article 1 with "Yeni" removed from
  2009-01-01); new source `law-5083`.
- `TABLES` entries are table declarations of the data contract: `class` (`"reference"`),
  `columns` (each field in snake case with its type) and `codeOrigin` (`"official"`,
  `"composite"`, `"package"`); their columns and sources are frozen. New types `CodeOrigin`,
  `ReferenceColumnType`.
- `npm run verify` runs the data contract gate (`program-tools verify contract`) on the
  declarations and on a sample database in which the tests store every table, every row.
- Every table is pinned by the SHA-256 of its rows (`__tests__/fixtures/table-digests.json`), so a
  change to any field of any row fails the tests until it is recorded with its source.

### Changed

- **Breaking:** every row of every table is a reference row with `code`, `validFrom` and
  `validTo` (data contract §1). `District` gains `code` (plate code and name, `"01-ÇUKUROVA"`),
  `validFrom` and `validTo`; `ReligiousHolidayDate`'s feast moves from `code` to `feast`, and
  `code` is the feast and its first day (`"ramazan-2000-12-27"`), unique in the table.
- **Breaking:** `TABLES` lists one table per exported constant: `trcodes_holiday_rule` (two
  constants under one name) is split into `trcodes_fixed_holiday_rule` and
  `trcodes_religious_holiday_rule`, and `trcodes_religious_holiday` is
  `trcodes_religious_holiday_date`.
- `findCode` compares both sides in upper case, so it finds the holiday rules' lower-case codes.
- Day arithmetic comes from `@handijit/tr` (`addDays`, `daysBetween`, `getIsoWeekday`,
  `getDaysInMonth`): the package's own calendar arithmetic is gone (data contract §5.2, C0 G10).
  The peer dependency is `@handijit/tr` ^1.1.0, which must be on npm before this version is.

## [0.1.0] - 2026-11-12

First release. Tables `CODES_VERSION` 2026.11.

### Added

- GİB's UBL-TR code lists 1.43 (27.07.2026): `UNIT_CODES`, `TAX_TYPES`,
  `TAX_EXEMPTION_REASONS` (every list of section 1.8, with GİB's footnotes), `WITHHOLDINGS`
  (shares as numerator and denominator), `TRANSPORT_MODES`, `PACKAGING_TYPES`, `INCOTERMS`.
- `CURRENCIES` from ISO 4217 List One (published 2026-09-17) with minor units and Turkish names
  from the Central Bank's bulletin 2026/212, plus the non-ISO unit `HAS-G`; `getCurrency`,
  `isCurrencyCode`, `minorUnitOf`.
- `DISTRICTS` from the Ministry of the Interior's inventory (922 districts, 30 metropolitan
  provinces); `listDistricts`, `findDistrict`, `isMetropolitanProvince`.
- The public-holiday calendar of Law 2429 with Diyanet's feast days, 19 March 1981 to 2035:
  `FIXED_HOLIDAY_RULES`, `RELIGIOUS_HOLIDAY_RULES`, `RELIGIOUS_HOLIDAY_DATES`,
  `HOLIDAY_COVERAGE`, `listHolidays`, `holidaysOn`, `isHoliday`; checked against Diyanet's
  official holiday lists for 2022 to 2035.
- Business days: `isBusinessDay`, `nextBusinessDay`, `previousBusinessDay`,
  `rollToBusinessDay`, `addBusinessDays`, `countBusinessDays`, with a configurable weekend and
  half-day eves.
- `findCode`, `isInForce`, `SOURCES`, `TABLES`, `CODES_VERSION`, `compareCodesVersion`.

[Unreleased]: https://github.com/handijit/tr-codes/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/handijit/tr-codes/releases/tag/v1.0.0
[0.4.3]: https://github.com/handijit/tr-codes/compare/v0.4.2...v0.4.3
[0.4.2]: https://github.com/handijit/tr-codes/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/handijit/tr-codes/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/handijit/tr-codes/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/handijit/tr-codes/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/handijit/tr-codes/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/handijit/tr-codes/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/handijit/tr-codes/releases/tag/v0.1.0
