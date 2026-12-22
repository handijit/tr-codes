# Updating the tables

Every table is read from one official source (`SOURCES`, `lib/modules/sources.ts`). A table changes only when
its source changes, and every changed row is checked against the source document before a
release. This page says, table by table, where the source is, how it is read and what to check.

After any change:

1. Update the source's `version`, `published` and `retrieved` in `lib/modules/sources.ts`.
2. Raise `CODES_VERSION` in `lib/modules/codes-version.ts` (`YYYY.MM`, or `YYYY.MM.N` for a
   second release in a month).
3. Update the row counts and the expected rows in the tests, the table's SHA-256 in
   `__tests__/support/tables.ts` (`TABLE_DIGESTS`, `SOURCES_DIGEST`), the table in the README
   and a CHANGELOG entry naming the source version and the rows that changed.
4. `npm run verify`.

## GİB: `UNIT_CODES`, `TAX_TYPES`, `TAX_EXEMPTION_REASONS`, `WITHHOLDINGS`, `TRANSPORT_MODES`, `PACKAGING_TYPES`, `INCOTERMS`

- Source: the UBL-TR guides archive,
  <https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/UBLTR_1.2.1_Kilavuzlar.zip>; the document is
  `KOD LİSTELERİ/UBL-TR Kod Listeleri - V <version>.pdf`. The archive's `Degisim Tablosu.txt`
  (Windows-1254) and the document's own change table say which pages changed.
- Read: `pdftotext -layout` gives the text. In the tables a long name wraps over several lines
  and the code is printed beside the middle line, so the lines above and below a code belong to
  it; a page break can split a row, and two codes printed close together can swap their middle
  lines (rows 333/334 and 809–812 of version 1.43). Compare every row with the PDF.
- Keep: names word for word (GİB's own spelling, capitals and typos); the footnotes of 351, 151
  and 555 in `note`; the `group` of each exemption list; withholding shares as numerator and
  denominator. The same number can be a withholding code and a special-base exemption code (801
  to 812): they are separate tables.
- `TAX_TYPES` 0059 (accommodation tax) is not in the document. It comes from GİB's notice,
  <https://ebelge.gib.gov.tr/dosyalar/Konaklama_Vergisi_Duyurusu_28_12.pdf>, and the `TaxType`
  list of the e-Fatura package's `UBL-TR_Codelist.xml` takes it. That list also takes 9015, which
  no document of GİB's names: it has no row until one does.

## ISO 4217: `CURRENCIES`

- Source: List One of the maintenance agency,
  <https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml>;
  its root carries the publication date (`Pblshd`).
- Read: one row per `Ccy` (the list repeats a code for every country using it); `CcyMnrUnts`
  "N.A." is `minorUnit: null`; `IsFund="true"` is `fund: true`; the English `CcyNm` is `name`.
- Turkish names: the Central Bank's bulletin, <https://www.tcmb.gov.tr/kurlar/today.xml>
  (`Isim`, trimmed). Note the bulletin number and date.
- `HAS-G` is the programs' own unit of account (a gram of fine gold, 3 decimals) and stays.

## Ministry of the Interior: `DISTRICTS`

- Source: <https://www.e-icisleri.gov.tr/Anasayfa/MulkiIdariBolumleri.aspx>. The page's Excel
  button beside "İlçe Sayısı" gives "İlçeler Genel Listesi" (`Ilce_Listesi.xls`); the one beside
  "Büyükşehir Belediyesi Sayısı" gives the metropolitan municipalities (`Belediye_Listesi.xls`).
  Both are ASP.NET postbacks of the page's form.
- Read: provinces appear as headings with "İlçe Sayısı : N"; the districts follow in columns.
  Match each province heading to its plate code through `@handijitcom/tr`'s `PROVINCES` (Turkish
  upper case), check each province's count against its heading and the total against the page
  (922 districts, 519 in metropolitan provinces, 403 elsewhere).

## Law 2429: `FIXED_HOLIDAY_RULES`, `RELIGIOUS_HOLIDAY_RULES`

- Source: the consolidated text, <https://www.mevzuat.gov.tr/mevzuatmetin/1.5.2429.pdf>, with
  its list of amending laws and their dates of entry into force.
- An amendment becomes a new rule row or a `validTo` on the old one; never rewrite the past.

## Limits: `STATUTORY_LIMITS`

- Every December: the VUK Genel Tebliği of the year's amounts (Resmî Gazete, last repeated issue
  of the year), line "MADDE 232 - Fatura kullanma mecburiyeti"; Mevzuat Bilgi Sistemi writes the
  same amount in brackets into article 232 of Law 213. Add the new year's row; the old one stays.
- Every January: TCMB's communiqué amending 2010/2 (its article 4 is the amount, its last articles
  the day in force). Close the old row on the day before.
- Any amendment of VUK Genel Tebliği Sıra No: 509: sections IV.1.4, IV.1.5 and IV.2.4.3.

## Diyanet: `RELIGIOUS_HOLIDAY_DATES`

- Source: <https://vakithesaplama.diyanet.gov.tr/dini_gunler.php>, searched year by year for
  "RAMAZAN BAYRAMI 1. GÜN" and "KURBAN BAYRAMI 1. GÜN". A year can hold two of one feast (the
  result says so); check each weekday the page gives against the date.
- When Diyanet publishes a further year, add its first days and move `HOLIDAY_COVERAGE.to`.
- Check: the yearly "Resmi Tatil Günleri" pages (linked from the same site's menu) are the test
  fixture `OFFICIAL` in `__tests__/support/holidays.ts` (2022 to 2027); add the new year's page to
  it. `listHolidays` must match every year of it, half days included.
