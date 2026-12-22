import { freezeRows } from "../helpers/freeze-rows.helper";
import type { StatutoryLimit } from "../types";

// The dated limits a bookkeeping program warns about: when an invoice is due and mandatory, when a
// taxpayer moves to e-Fatura and an invoice must be an e-Arşiv Fatura, how long a cheque may be
// presented and what its bank answers for. Every row was read from the official text itself on
// 2026-12-22; a limit that could not be read there is not listed.
//
// - Law 213 article 231/5 ("azami yedi gün içinde düzenlenir") and article 232, whose limit VUK
//   Genel Tebliği Sıra No: 588 (Resmî Gazete 31/12/2025, 33124, 5th repeated issue) sets at
//   12.000 TL from 1/1/2026. The limit is revalued every year (bis article 414), so its row ends
//   with 2026: a year whose communiqué is not in the table has no row rather than an old one.
// - VUK Genel Tebliği Sıra No: 509, consolidated with Sıra No: 535, 573, 589 and read beside Sıra
//   No: 598 (Resmî Gazete 24/11/2026, 33440, which changes none of these): IV.1.4/a-1 and IV.1.5/a
//   (e-Fatura by turnover, from the seventh month after the fiscal year), IV.2.4.3 (e-Arşiv
//   Fatura of a taxpayer outside the application, by the total with taxes). The lower turnovers
//   of named sectors (e-commerce, property and vehicle trade) are not listed.
// - Law 6102 article 796, in force since 1/7/2012 (article 1534). The period starts the day after
//   the date written on the cheque.
// - Central Bank communiqué 2010/2 article 4, as communiqué 2026/4 (Resmî Gazete 29/01/2026,
//   33152) wrote it, in force on 30/1/2026. Cheques printed under the communiqués before 2010/2
//   have a lower amount (its provisional article 2), not listed.

const LAW_213 = "law-213";
const VUK_509 = "vuk-communique-509";
const LAW_6102 = "law-6102";

/** A cheque's presentation period: Law 6102 article 796. */
const presentation = (
  code: string,
  name: string,
  value: number,
  unit: "day" | "month"
): StatutoryLimit => ({
  code,
  name,
  subject: "cheque_presentation",
  ledger: null,
  value,
  unit,
  validFrom: "2012-07-01",
  validTo: null,
  source: LAW_6102,
});

/** The total with taxes over which a taxpayer outside e-Arşiv must issue an e-Arşiv Fatura. */
const eArchive = (
  row: Pick<
    StatutoryLimit,
    "code" | "name" | "ledger" | "value" | "validFrom" | "validTo"
  >
): StatutoryLimit => ({
  code: row.code,
  name: row.name,
  subject: "e_archive_invoice",
  ledger: row.ledger,
  value: row.value,
  unit: "kurus",
  validFrom: row.validFrom,
  validTo: row.validTo,
  source: VUK_509,
});

/** The dated limits of invoices, e-documents and cheques: see `StatutoryLimit`. */
const STATUTORY_LIMITS: readonly StatutoryLimit[] = /* @__PURE__ */ freezeRows([
  {
    code: "invoice-issue-days",
    name: "Fatura, malın teslimi veya hizmetin yapıldığı tarihten itibaren en geç 7 gün içinde düzenlenir.",
    subject: "invoice_issue",
    ledger: null,
    value: 7,
    unit: "day",
    validFrom: null,
    validTo: null,
    source: LAW_213,
  },
  {
    code: "invoice-required-2026",
    name: "Mükellef olmayan alıcıya 12.000 TL'yi geçen satışta fatura düzenlenmesi zorunludur; altında alıcı isterse düzenlenir.",
    subject: "invoice_required",
    ledger: null,
    value: 1_200_000,
    unit: "kurus",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    source: "vuk-communique-588",
  },
  {
    code: "e-invoice-turnover",
    name: "Bir hesap dönemindeki brüt satış hasılatı 3 milyon TL ve üzeri olan mükellef, izleyen yılın yedinci ayının başından itibaren e-Fatura uygulamasına geçer.",
    subject: "e_invoice_turnover",
    ledger: null,
    value: 300_000_000,
    unit: "kurus",
    validFrom: "2022-01-01",
    validTo: null,
    source: VUK_509,
  },
  eArchive({
    code: "e-archive-business-2025",
    name: "İşletme hesabı esasına göre defter tutan veya basit usuldeki mükellefin vergiler dahil 3.000 TL'yi aşan faturası e-Arşiv Fatura olarak düzenlenir.",
    ledger: "business",
    value: 300_000,
    validFrom: "2025-01-01",
    validTo: "2026-12-31",
  }),
  eArchive({
    code: "e-archive-business-2027",
    name: "İşletme hesabı esasına göre defter tutan veya basit usuldeki mükellefin faturası, tutarına bakılmaksızın e-Arşiv Fatura olarak düzenlenir.",
    ledger: "business",
    value: 0,
    validFrom: "2027-01-01",
    validTo: null,
  }),
  eArchive({
    code: "e-archive-balance-2025",
    name: "Bilanço esasına göre defter tutan mükellefin vergiler dahil 3.000 TL'yi aşan faturası e-Arşiv Fatura olarak düzenlenir.",
    ledger: "balance",
    value: 300_000,
    validFrom: "2025-01-01",
    validTo: "2025-12-31",
  }),
  eArchive({
    code: "e-archive-balance-2026",
    name: "Bilanço esasına göre defter tutan mükellefin faturası, tutarına bakılmaksızın e-Arşiv Fatura olarak düzenlenir.",
    ledger: "balance",
    value: 0,
    validFrom: "2026-01-01",
    validTo: null,
  }),
  presentation(
    "cheque-same-place",
    "Düzenlendiği yerde ödenecek çek 10 gün içinde ibraz edilir.",
    10,
    "day"
  ),
  presentation(
    "cheque-other-place",
    "Düzenlendiği yerden başka bir yerde ödenecek çek 1 ay içinde ibraz edilir.",
    1,
    "month"
  ),
  presentation(
    "cheque-same-continent",
    "Ödeneceği ülkeden başka, aynı kıtadaki bir ülkede düzenlenen çek 1 ay içinde ibraz edilir.",
    1,
    "month"
  ),
  presentation(
    "cheque-other-continent",
    "Ödeneceği ülkeden başka, ayrı kıtadaki bir ülkede düzenlenen çek 3 ay içinde ibraz edilir.",
    3,
    "month"
  ),
  {
    code: "cheque-bank-liability-2026",
    name: "Süresinde ibraz edilen karşılıksız çekte muhatap banka çek yaprağı başına en çok 16.350 TL öder.",
    subject: "cheque_bank_liability",
    ledger: null,
    value: 1_635_000,
    unit: "kurus",
    validFrom: "2026-01-30",
    validTo: null,
    source: "tcmb-communique-2026-4",
  },
]);

export default STATUTORY_LIMITS;
