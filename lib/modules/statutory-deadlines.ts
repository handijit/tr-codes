import type {
  DeadlineAnchor,
  ELedgerSpan,
  ELedgerTaxpayer,
  ELedgerUpload,
  StatutoryDeadline,
} from "../types";
import { freezeRows } from "../helpers/freeze-rows.helper";

// The dated statutory deadlines a bookkeeping program shows: the commercial invoice's response
// period and the e-Defter berat upload deadline. Each row is one rule of one source, with the span
// it is in force; nothing here is taken from anywhere else.
//
// The invoice response: "e-Fatura Uygulaması (Entegrasyon Kılavuzu)" V1.10, Haziran 2018,
// https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/e-FaturaUygulamasiEntegrasyonKilavuzu-v1.10.pdf
// section 3.2: "Posta kutusu, uygulama yanıtını, faturayı aldıktan sonra sekiz gün içerisinde
// göndericiye yollamalıdır. Uyguluma yanıtının fatura alındıktan sekiz gün sonra dönülmesi
// engellenmelidir." (added in V1.6, 01.12.2014; the guide states no day it is in force from).
//
// The berat deadlines: Elektronik Defter Genel Tebliği (Sıra No: 1), paragraph 4.3.4, as each
// amending communiqué wrote it (https://edefter.gov.tr/edeftermevzuat.html):
// - Sıra No: 3 (Resmî Gazete 19/10/2019, 30923), in force on publication, its third item (the
//   quarterly upload) from 1/1/2020: the third month's last day after the month; the last month
//   of the fiscal year and the last quarter by the last day of the month the annual return is
//   due; a quarter's months by the last day of the month its provisional return is due.
// - Sıra No: 4 (Resmî Gazete 21/05/2024, 32552), applied "2024/1 dönemi için oluşturulacak
//   e-Defterlerden başlamak": the 10th of the fourth month after, of the month after the annual
//   return's month, of the month after the provisional return's month.
// - Sıra No: 5 (Resmî Gazete 08/11/2024, 32716), article 4 in force on publication: the same
//   months, the 10th for income tax taxpayers and the 14th for the others.
// - Sıra No: 6 (Resmî Gazete 31/12/2024, 32769), article 6 in force on 1/1/2025: the inventory
//   book's opening (the fourth month after the fiscal year's first month) and closing (the month
//   after the annual return's month), the 10th or the 14th, for the inventory books kept as
//   e-Defter from the fiscal years beginning in 2025. Keeping it so is optional: Sıra No: 6,
//   article 3 (paragraph 3.2.6 of the consolidated text), "envanter defterini ihtiyari bir şekilde
//   e-Defter olarak tutabilirler"; a GİB announcement on edefter.gov.tr may make it mandatory for
//   the taxpayers it names. These rows apply only to a taxpayer who keeps it as e-Defter.
// Sıra No: 3's quarterly upload is chosen in the first month of a fiscal year (its item 3) and
// in force from 1/1/2020, so the first fiscal year it can govern begins in January 2020.
//
// A last day that is a day off moves to the next business day: Law 213 article 18, and GİB's
// VUK circular 202 (VUK-202/2026-8, 8/6/2026) names "15 Haziran 2026 (14 Haziran 2026 tarihinin
// resmi tatile rastlaması nedeniyle)" for a 14th that was a Sunday. GİB may extend a deadline by
// up to a month (paragraph 4.3.6) by circular; extensions are not rules and are not listed.

type Rule = {
  readonly code: string;
  readonly name: string;
  readonly span: ELedgerSpan;
  readonly taxpayer: ELedgerTaxpayer | null;
  readonly upload: ELedgerUpload | null;
  readonly anchor: DeadlineAnchor;
  readonly months: number;
  readonly day: number | null;
  readonly firstPeriod: string | null;
  readonly validFrom: string;
  readonly validTo: string | null;
  readonly source: string;
};

const berat = (rule: Rule): StatutoryDeadline => ({
  code: rule.code,
  name: rule.name,
  subject: "e_ledger_berat",
  span: rule.span,
  taxpayer: rule.taxpayer,
  upload: rule.upload,
  anchor: rule.anchor,
  days: null,
  months: rule.months,
  day: rule.day,
  roll: true,
  firstPeriod: rule.firstPeriod,
  validFrom: rule.validFrom,
  validTo: rule.validTo,
  source: rule.source,
});

// Sıra No: 3: in force from its publication until Sıra No: 4's.
const S3 = {
  firstPeriod: null,
  validFrom: "2019-10-19",
  validTo: "2024-05-20",
  source: "edefter-communique-3",
} as const;
// Sıra No: 3's quarterly upload.
const S3_QUARTERLY = { ...S3, firstPeriod: "2020-01" } as const;
// Sıra No: 4: from the books of January 2024, until Sıra No: 5.
const S4 = {
  firstPeriod: "2024-01",
  validFrom: "2024-05-21",
  validTo: "2024-11-07",
  source: "edefter-communique-4",
} as const;
// Sıra No: 5, in force.
const S5 = {
  firstPeriod: null,
  validFrom: "2024-11-08",
  validTo: null,
  source: "edefter-communique-5",
} as const;
// Sıra No: 6, in force; inventory books kept as e-Defter (optional, article 3) from the fiscal
// years beginning in 2025.
const S6 = {
  firstPeriod: "2025-01",
  validFrom: "2025-01-01",
  validTo: null,
  source: "edefter-communique-6",
} as const;

/** The rules of Sıra No: 5 and 6 for one taxpayer: the 10th or the 14th of the month. */
const byTaxpayer = (
  taxpayer: ELedgerTaxpayer,
  day: number,
  who: string
): StatutoryDeadline[] => [
  berat({
    ...S5,
    code: `eledger-s5-${taxpayer}-month`,
    name: `Aylık yüklemede, ${who} defter ve berat dosyaları ilgili olduğu ayı takip eden dördüncü ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "month",
    taxpayer,
    upload: "monthly",
    anchor: "period_month",
    months: 4,
    day,
  }),
  berat({
    ...S5,
    code: `eledger-s5-${taxpayer}-final-month`,
    name: `Aylık yüklemede, ${who} hesap döneminin son ayına ait dosyalar yıllık beyannamenin verileceği ayı takip eden ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "final_month",
    taxpayer,
    upload: "monthly",
    anchor: "annual_return_month",
    months: 1,
    day,
  }),
  berat({
    ...S5,
    code: `eledger-s5-${taxpayer}-quarter-month`,
    name: `Geçici vergi dönemleri bazında yüklemede, ${who} ilk üç geçici vergi döneminin aylarına ait dosyalar geçici vergi beyannamesinin verileceği ayı takip eden ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "quarter_month",
    taxpayer,
    upload: "quarterly",
    anchor: "quarterly_return_month",
    months: 1,
    day,
  }),
  berat({
    ...S5,
    code: `eledger-s5-${taxpayer}-final-quarter-month`,
    name: `Geçici vergi dönemleri bazında yüklemede, ${who} üçüncü geçici vergi dönemini takip eden üç aya ait dosyalar yıllık beyannamenin verileceği ayı takip eden ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "final_quarter_month",
    taxpayer,
    upload: "quarterly",
    anchor: "annual_return_month",
    months: 1,
    day,
  }),
  berat({
    ...S6,
    code: `eledger-s6-${taxpayer}-inventory-opening`,
    name: `${who.charAt(0).toLocaleUpperCase("tr")}${who.slice(1)} envanter defterinin açılış dosyaları hesap döneminin ilk ayını takip eden dördüncü ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "inventory_opening",
    taxpayer,
    upload: null,
    anchor: "period_month",
    months: 4,
    day,
  }),
  berat({
    ...S6,
    code: `eledger-s6-${taxpayer}-inventory-closing`,
    name: `${who.charAt(0).toLocaleUpperCase("tr")}${who.slice(1)} envanter defterinin kapanış dosyaları yıllık beyannamenin verileceği ayı takip eden ayın ${String(day)}. günü sonuna kadar yüklenir.`,
    span: "inventory_closing",
    taxpayer,
    upload: null,
    anchor: "annual_return_month",
    months: 1,
    day,
  }),
];

/**
 * The dated statutory deadlines: the response period of a TICARIFATURA invoice received, and the
 * e-Defter berat upload deadlines of every version of paragraph 4.3.4 since Sıra No: 3 (2019).
 * `eLedgerDeadline` picks the rule of a month of books, `invoiceResponseDeadline` applies the
 * response period.
 */
const STATUTORY_DEADLINES: readonly StatutoryDeadline[] =
  /* @__PURE__ */ freezeRows([
    {
      code: "invoice-response",
      name: "Ticari faturaya uygulama yanıtı (kabul ya da red), fatura alındıktan sonra sekiz gün içinde verilir; sonra verilemez.",
      subject: "invoice_response",
      span: null,
      taxpayer: null,
      upload: null,
      anchor: "receipt",
      days: 8,
      months: null,
      day: null,
      roll: false,
      firstPeriod: null,
      validFrom: null,
      validTo: null,
      source: "gib-efatura-integration-guide",
    },
    berat({
      ...S3,
      code: "eledger-s3-month",
      name: "Aylık yüklemede defter ve berat dosyaları ilgili olduğu ayı takip eden üçüncü ayın son gününe kadar yüklenir.",
      span: "month",
      taxpayer: null,
      upload: "monthly",
      anchor: "period_month",
      months: 3,
      day: null,
    }),
    berat({
      ...S3,
      code: "eledger-s3-final-month",
      name: "Aylık yüklemede hesap döneminin son ayına ait dosyalar yıllık beyannamenin verildiği ayın son gününe kadar yüklenir.",
      span: "final_month",
      taxpayer: null,
      upload: "monthly",
      anchor: "annual_return_month",
      months: 0,
      day: null,
    }),
    berat({
      ...S3_QUARTERLY,
      code: "eledger-s3-quarter-month",
      name: "Geçici vergi dönemleri bazında yüklemede dosyalar geçici vergi beyannamesinin verileceği ayın sonuna kadar yüklenir.",
      span: "quarter_month",
      taxpayer: null,
      upload: "quarterly",
      anchor: "quarterly_return_month",
      months: 0,
      day: null,
    }),
    berat({
      ...S3_QUARTERLY,
      code: "eledger-s3-final-quarter-month",
      name: "Geçici vergi dönemleri bazında yüklemede son geçici vergi döneminin aylarına ait dosyalar yıllık beyannamenin verileceği ayın sonuna kadar yüklenir.",
      span: "final_quarter_month",
      taxpayer: null,
      upload: "quarterly",
      anchor: "annual_return_month",
      months: 0,
      day: null,
    }),
    berat({
      ...S4,
      code: "eledger-s4-month",
      name: "Aylık yüklemede defter ve berat dosyaları ilgili olduğu ayı takip eden dördüncü ayın 10. günü sonuna kadar yüklenir.",
      span: "month",
      taxpayer: null,
      upload: "monthly",
      anchor: "period_month",
      months: 4,
      day: 10,
    }),
    berat({
      ...S4,
      code: "eledger-s4-final-month",
      name: "Aylık yüklemede hesap döneminin son ayına ait dosyalar yıllık beyannamenin verildiği ayı takip eden ayın 10. günü sonuna kadar yüklenir.",
      span: "final_month",
      taxpayer: null,
      upload: "monthly",
      anchor: "annual_return_month",
      months: 1,
      day: 10,
    }),
    berat({
      ...S4,
      code: "eledger-s4-quarter-month",
      name: "Geçici vergi dönemleri bazında yüklemede dosyalar geçici vergi beyannamesinin verileceği ayı takip eden ayın 10. günü sonuna kadar yüklenir.",
      span: "quarter_month",
      taxpayer: null,
      upload: "quarterly",
      anchor: "quarterly_return_month",
      months: 1,
      day: 10,
    }),
    berat({
      ...S4,
      code: "eledger-s4-final-quarter-month",
      name: "Geçici vergi dönemleri bazında yüklemede üçüncü geçici vergi dönemini takip eden üç aya ait dosyalar yıllık beyannamenin verileceği ayı takip eden ayın 10. günü sonuna kadar yüklenir.",
      span: "final_quarter_month",
      taxpayer: null,
      upload: "quarterly",
      anchor: "annual_return_month",
      months: 1,
      day: 10,
    }),
    ...byTaxpayer("income", 10, "gelir vergisi mükelleflerinde"),
    ...byTaxpayer("corporate", 14, "diğer mükelleflerde"),
  ]);

export default STATUTORY_DEADLINES;
