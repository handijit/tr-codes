/** A calendar day, `YYYY-MM-DD`, without a time zone (data contract: "takvim günü"). */
type CalendarDate = string;
/**
 * What every row of a reference table carries (data contract §1, the reference class): its code
 * and the span it is in force. `null` means the source states no date: `validFrom: null` is "in
 * force at least since the source's version", `validTo: null` is "still in force".
 */
type ReferenceRow = {
  /**
   * The row's code, unique in its table: the source's own code where it has one, else a code
   * built as `TABLES[].codeOrigin` says.
   */
  readonly code: string;
  /** First day the code is in force, or null when the source states none. */
  readonly validFrom: CalendarDate | null;
  /** Last day the code is in force, or null while it is in force. */
  readonly validTo: CalendarDate | null;
};
/** A unit of measure from GİB's list of UBL-TR unit codes (`unitCode`). */
type UnitCode = ReferenceRow & {
  /** GİB's name, in GİB's capitals: "ADET(UNIT)", "KİLOGRAM". */
  readonly name: string;
};
/** A tax or levy from GİB's list of tax codes (`TaxTypeCode`). */
type TaxType = ReferenceRow & {
  /** GİB's name: "Gerçek Usulde Katma Değer Vergisi". */
  readonly name: string;
  /** GİB's abbreviation: "KDV GERCEK". */
  readonly shortName: string;
  /** The name as a person reads it on an invoice: "KDV", "Konaklama vergisi". */
  readonly title: string;
};
/**
 * The list of section 1.8 of the UBL-TR code lists a `TaxExemptionReasonCode` comes from:
 * partial and full VAT exemptions, other transactions (555), special consumption tax (ÖTV)
 * exemptions, accommodation tax exemptions, special tax bases (özel matrah) and registered
 * exports (ihraç kayıtlı).
 */
type TaxExemptionGroup =
  | "partial"
  | "full"
  | "other"
  | "special_consumption"
  | "accommodation"
  | "special_base"
  | "registered_export";
/** A reason code written in `TaxExemptionReasonCode`. */
type TaxExemptionReason = ReferenceRow & {
  /** The list the code belongs to; which list applies depends on the invoice type. */
  readonly group: TaxExemptionGroup;
  /** GİB's name, word for word. */
  readonly name: string;
  /** GİB's footnote on when to use the code, or null. */
  readonly note: string | null;
};
/** A VAT withholding (tevkifat) code and the share of the VAT it withholds. */
type Withholding = ReferenceRow & {
  /** GİB's name, word for word (its spelling mistakes too: "Yapim"). */
  readonly name: string;
  /** The name as a person reads it in a list: correct Turkish, without GİB's article references. */
  readonly title: string;
  /** Numerator of the withheld share: 9 in 9/10. */
  readonly numerator: number;
  /** Denominator of the withheld share: 10 in 9/10. */
  readonly denominator: number;
};
/**
 * A share of the VAT GİB's e-invoice schematron accepts with a withholding code
 * (`WithholdingTaxTypeWithPercent`). The `code` is GİB's value for the pair: the withholding code
 * followed by the percent (`60130`).
 */
type AcceptedWithholdingShare = ReferenceRow & {
  /** The withholding code (`601`): a `WITHHOLDINGS` code, or 650, which the code list does not name. */
  readonly withholdingCode: string;
  /** Numerator of the share: 3 in 3/10. */
  readonly numerator: number;
  /** Denominator of the share: 10 in 3/10. */
  readonly denominator: number;
};
/** A transport mode from GİB's list (`TransportModeCode`). */
type TransportMode = ReferenceRow & {
  /** GİB's name: "Karayolu". */
  readonly name: string;
};
/** A kind of package from GİB's list (`PackagingTypeCode`). */
type PackagingType = ReferenceRow & {
  /** GİB's name: "Kutu". */
  readonly name: string;
};
/** A delivery term from GİB's list (`DeliveryTerms/ID`, scheme "INCOTERMS"). */
type Incoterm = ReferenceRow & {
  /** GİB's name, Turkish and English: "İşyerinde Teslim / Ex Works". */
  readonly name: string;
};
/**
 * A country code GİB's e-invoice validation accepts (`IdentificationCode` of a `Country`): an
 * ISO 3166-1 alpha-2 code, or one of the few codes GİB accepts besides them.
 */
type Country = ReferenceRow & {
  /**
   * The English name in the UN Statistics Division's M49 list for the same ISO alpha-2 code
   * ("Türkiye"), or null where M49 lists none (a code outside ISO 3166-1, or "TW").
   */
  readonly name: string | null;
};
/**
 * A payment means code GİB's e-invoice validation accepts (`PaymentMeansCode`, UN/EDIFACT 4461).
 * GİB's files give the codes only; nothing more is guessed.
 */
type PaymentMeansCode = ReferenceRow;
/** A currency, or a unit of account a program keeps money in. */
type Currency = ReferenceRow & {
  /** ISO 4217 numeric code ("949"), or null for a unit outside ISO 4217. */
  readonly numericCode: string | null;
  /** Digits after the decimal point (TRY 2, JPY 0, KWD 3), or null where ISO says "N.A.". */
  readonly minorUnit: number | null;
  /** The name in the source: ISO 4217's English name, or the unit's own name. */
  readonly name: string;
  /**
   * The Turkish name, or null when no source gives one: the Central Bank's rate bulletin for the
   * currencies it quotes, Law 5083 for the Turkish lira ("Türk Lirası").
   */
  readonly nameTr: string | null;
  /** Whether the code is an ISO 4217 code. */
  readonly iso: boolean;
  /** Whether ISO 4217 marks the code as a fund (`IsFund`). */
  readonly fund: boolean;
};
/**
 * A district (ilçe) of a province. No public list numbers districts, so the code is the
 * province's plate code (two digits) and the Ministry's name: "01-ÇUKUROVA", "02-MERKEZ".
 */
type District = ReferenceRow & {
  /** The province's plate code, 1 to 81. */
  readonly provinceCode: number;
  /** The district's name in the Ministry of the Interior's spelling: "ÇUKUROVA". */
  readonly name: string;
};
/** Which public holiday a day belongs to. */
type HolidayCode =
  | "new_year"
  | "national_sovereignty"
  | "labour"
  | "youth_and_sports"
  | "democracy"
  | "victory"
  | "republic"
  | "ramazan"
  | "kurban"
  | "one_off";
/**
 * A public holiday fixed to a day of the year by Law 2429. The law numbers no holiday, so the
 * code is the package's stable name for it (`HolidayCode`).
 */
type FixedHolidayRule = ReferenceRow & {
  /** Which holiday. */
  readonly code: HolidayCode;
  /** Its name in Turkish. */
  readonly name: string;
  /** Month of its (last) full day, 1 to 12. */
  readonly month: number;
  /** Day of the month of its (last) full day. */
  readonly day: number;
  /** Whether the holiday starts at 13:00 on the day before (29 Ekim: from 28 Ekim 13:00). */
  readonly eve: boolean;
  /** First day the rule is in force. */
  readonly validFrom: CalendarDate;
  /** Last day the rule is in force, or null while it is. */
  readonly validTo: CalendarDate | null;
};
/** A religious feast of Law 2429: its length and the span the rule is in force. */
type ReligiousHolidayRule = ReferenceRow & {
  /** Which feast. */
  readonly code: "ramazan" | "kurban";
  /** Its name in Turkish. */
  readonly name: string;
  /** Full days after the eve: Ramazan 3, Kurban 4. */
  readonly days: number;
  /** First day the rule is in force. */
  readonly validFrom: CalendarDate;
  /** Last day the rule is in force, or null while it is. */
  readonly validTo: CalendarDate | null;
};
/**
 * The first full day of one religious feast, as Diyanet's calendar gives it. The code is the
 * feast and that day, "ramazan-2027-03-10", since a year can hold two of one feast; Diyanet's
 * list states no validity, so `validFrom` and `validTo` are null.
 */
type ReligiousHolidayDate = ReferenceRow & {
  /** Which feast. */
  readonly feast: "ramazan" | "kurban";
  /** Its first full day; the eve is the day before. */
  readonly firstDay: CalendarDate;
};
/** One day of a public holiday. */
type Holiday = {
  /** The day. */
  readonly date: CalendarDate;
  /** Which holiday. */
  readonly code: HolidayCode;
  /** Its name in Turkish: "Ramazan Bayramı". */
  readonly name: string;
  /** 0 for the eve (from 13:00), else the day of the holiday, from 1. */
  readonly day: number;
  /** Whether only the afternoon is a holiday: from 13:00, on an eve. */
  readonly halfDay: boolean;
};
/** A day of the week as `Date#getUTCDay` numbers it: 0 Sunday, 1 Monday … 6 Saturday. */
type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
/** How business days are counted. */
type BusinessDayOptions = {
  /** The days of the week nobody works. Default Saturday and Sunday (`[6, 0]`). */
  weekend?: readonly Weekday[];
  /** Whether an eve's half holiday counts as a business day. Default `"workday"`. */
  halfDays?: "workday" | "holiday";
};
/**
 * A scenario (`ProfileID`) from section 2.2 of GİB's UBL-TR code lists: the process an e-invoice
 * or an e-despatch advice belongs to. The code is GİB's ("TICARIFATURA").
 */
type Scenario = ReferenceRow & {
  /** GİB's description, word for word: "Ticari Fatura sürecini belirtir." */
  readonly description: string;
  /**
   * The document the scenario is for, as GİB's description says: an invoice (`"invoice"`), or a
   * despatch advice (`"despatch"`, the three whose description names "irsaliye").
   */
  readonly document: "invoice" | "despatch";
};
/** What a statutory deadline is about. */
type StatutoryDeadlineSubject =
  /** The answer (kabul or red) to a TICARIFATURA invoice received. */
  | "invoice_response"
  /** Creating, signing and uploading an e-Defter's berat files. */
  | "e_ledger_berat";
/**
 * Which e-Defter files a berat deadline is for: a month of the journal and ledger (`"month"`), the
 * last month of the fiscal year (`"final_month"`), a month of the first three quarters, or of the
 * last quarter, when the taxpayer uploads by quarter (`"quarter_month"`, `"final_quarter_month"`),
 * and the inventory book's opening and closing (`"inventory_opening"`, `"inventory_closing"`).
 */
type ELedgerSpan =
  | "month"
  | "final_month"
  | "quarter_month"
  | "final_quarter_month"
  | "inventory_opening"
  | "inventory_closing";
/**
 * The taxpayer a berat deadline is written for: an income tax taxpayer (`"income"`, gelir vergisi
 * mükellefi) or any other (`"corporate"`, "diğer mükellefler": corporate tax taxpayers).
 */
type ELedgerTaxpayer = "income" | "corporate";
/**
 * How a taxpayer uploads the monthly e-Defter files: month by month (`"monthly"`, the default of
 * the communiqué) or by the quarter of the provisional tax (`"quarterly"`, on the taxpayer's
 * notice in the first month of the fiscal year).
 */
type ELedgerUpload = "monthly" | "quarterly";
/**
 * The month a deadline counts from: the day the invoice was received (`"receipt"`), the month of
 * the books (`"period_month"`), the month the provisional tax return of the quarter is due
 * (`"quarterly_return_month"`: the second month after the quarter, Law 193 article 120 bis, which
 * Law 5520 article 32 applies to corporations) or the month the annual return is due
 * (`"annual_return_month"`: March of the next year for income tax, Law 193 article 92; the fourth
 * month after the fiscal year for corporate tax, Law 5520 article 14).
 */
type DeadlineAnchor =
  "receipt" | "period_month" | "quarterly_return_month" | "annual_return_month";
/**
 * One rule of the dated table of statutory deadlines: what it is about, whom it binds, what it
 * counts from, its last day, and the span it is in force. The code is the package's stable name for
 * the rule (the sources number none).
 */
type StatutoryDeadline = ReferenceRow & {
  /** The rule as a Turkish sentence for the screen. */
  readonly name: string;
  /** What the deadline is about. */
  readonly subject: StatutoryDeadlineSubject;
  /** Which e-Defter files, or null for an invoice response. */
  readonly span: ELedgerSpan | null;
  /** The taxpayer the rule binds, or null when it binds every taxpayer. */
  readonly taxpayer: ELedgerTaxpayer | null;
  /** The upload the rule is for, or null when it is not about monthly files' upload. */
  readonly upload: ELedgerUpload | null;
  /** What the deadline counts from. */
  readonly anchor: DeadlineAnchor;
  /** Days after the anchor day (`"receipt"`), else null. */
  readonly days: number | null;
  /** Months after the anchor month, else null (`"receipt"`). */
  readonly months: number | null;
  /** Day of that month the deadline ends on, or null for its last day (or for `"receipt"`). */
  readonly day: number | null;
  /**
   * Whether a last day that falls on a Saturday, a Sunday or a public holiday moves to the next
   * business day (Law 213 article 18, as GİB applies it to the berat deadlines).
   */
  readonly roll: boolean;
  /**
   * The first month of the books (`YYYY-MM`) the rule governs when its source ties it to
   * periods; null when it governs the deadlines falling on or after `validFrom`.
   */
  readonly firstPeriod: string | null;
  /** The `SOURCES` id the rule is read from. */
  readonly source: string;
};
/** What a statutory limit is about. */
type StatutoryLimitSubject =
  /** Days from the delivery within which the invoice is issued. */
  | "invoice_issue"
  /** The sale over which an invoice to a buyer who is not a taxpayer is mandatory. */
  | "invoice_required"
  /** The fiscal year's turnover from which the taxpayer moves to e-Fatura. */
  | "e_invoice_turnover"
  /** The total with taxes over which an invoice outside e-Fatura must be an e-Arşiv Fatura. */
  | "e_archive_invoice"
  /** The period a cheque is presented in, from the day after the date written on it. */
  | "cheque_presentation"
  /** What the bank pays at most for each leaf of a dishonoured cheque. */
  | "cheque_bank_liability";
/**
 * One dated limit of invoices, e-documents or cheques: what it is about, whom it binds, its value
 * and the span it is in force. A subject can have several rows on one day (the four presentation
 * periods). A day with no row in force has no known limit: it is never the previous year's.
 */
type StatutoryLimit = ReferenceRow & {
  /** The rule as a Turkish sentence for the screen. */
  readonly name: string;
  /** What the limit is about. */
  readonly subject: StatutoryLimitSubject;
  /**
   * The books of the taxpayer it binds: the business account or the simple method (`"business"`,
   * işletme hesabı, basit usul), the balance sheet (`"balance"`, bilanço esası), or null for all.
   */
  readonly ledger: "business" | "balance" | null;
  /** The limit in `unit`; 0 kuruş means every amount. */
  readonly value: number;
  /** Money in kuruş, or a period in days or months. */
  readonly unit: "kurus" | "day" | "month";
  /** The `SOURCES` id the limit is read from. */
  readonly source: string;
};
/** The options of an e-Defter berat deadline. */
type ELedgerDeadlineOptions = {
  /** Income tax taxpayer or any other. */
  taxpayer: ELedgerTaxpayer;
  /** Monthly (the default) or quarterly upload of the monthly files. */
  upload?: ELedgerUpload;
  /**
   * The month the fiscal year starts, 1 to 12; default 1 (the calendar year). Another month is a
   * special fiscal year (özel hesap dönemi), accepted for corporate taxpayers only.
   */
  fiscalYearStart?: number;
};
/** The last day for one month's (or the inventory book's) e-Defter berat files. */
type ELedgerDeadline = {
  /** The month of the books, `YYYY-MM`. */
  readonly period: string;
  /** Which files. */
  readonly span: ELedgerSpan;
  /** The day the rule names, before any move off a holiday. */
  readonly statutoryDay: CalendarDate;
  /** The last day: `statutoryDay`, or the next business day when it is a day off. */
  readonly lastDay: CalendarDate;
  /** The `STATUTORY_DEADLINES` code of the rule applied. */
  readonly rule: string;
};
/** Where a table's rows come from. */
type Source = {
  /** Stable identifier the tables refer to. */
  readonly id: string;
  /** The document's title as its publisher gives it. */
  readonly title: string;
  /** Who publishes it. */
  readonly publisher: string;
  /** The version or edition read, as the publisher names it. */
  readonly version: string;
  /** The publication date of that version, or null when the publisher gives none. */
  readonly published: CalendarDate | null;
  /** Where it was read. */
  readonly url: string;
  /** The day it was read. */
  readonly retrieved: CalendarDate;
};
/**
 * Where the codes of a table come from: `"official"` is the source's own code; `"composite"` a
 * code built from the source's own fields because the source numbers none (a district: plate
 * code and name; a feast day: feast and first day); `"package"` the package's stable name for a
 * row the source names but does not number (the holidays of Law 2429).
 */
type CodeOrigin = "official" | "composite" | "package";
/**
 * A column's type as the data contract declares it (the data layer's column type names):
 * text, an integer, a boolean (0 or 1), or a calendar day (`YYYY-MM-DD` text).
 */
type ReferenceColumnType = "text" | "integer" | "boolean" | "date";
/**
 * A table of the package and the sources its rows come from; also the table's declaration for
 * the data contract (§1): its class and its columns.
 */
type TableInfo = {
  /** The reserved table name, with the package's `trcodes_` prefix. */
  readonly name: string;
  /** The data contract's class: always `"reference"` (başvuru). */
  readonly class: "reference";
  /**
   * The table's columns as a database would hold them: each field of a row in snake case
   * (`validFrom` is `valid_from`), with its type.
   */
  readonly columns: Readonly<Record<string, ReferenceColumnType>>;
  /** The exported constant that holds the rows. */
  readonly constant: string;
  /** Number of rows. */
  readonly rows: number;
  /** Where the table's codes come from. */
  readonly codeOrigin: CodeOrigin;
  /** Ids of the sources in `SOURCES`. */
  readonly sources: readonly string[];
};

export type {
  AcceptedWithholdingShare,
  BusinessDayOptions,
  CalendarDate,
  CodeOrigin,
  Country,
  Currency,
  DeadlineAnchor,
  District,
  ELedgerDeadline,
  ELedgerDeadlineOptions,
  ELedgerSpan,
  ELedgerTaxpayer,
  ELedgerUpload,
  FixedHolidayRule,
  Holiday,
  HolidayCode,
  Incoterm,
  PackagingType,
  PaymentMeansCode,
  ReferenceColumnType,
  ReferenceRow,
  ReligiousHolidayDate,
  ReligiousHolidayRule,
  Scenario,
  Source,
  StatutoryDeadline,
  StatutoryDeadlineSubject,
  StatutoryLimit,
  StatutoryLimitSubject,
  TableInfo,
  TaxExemptionGroup,
  TaxExemptionReason,
  TaxType,
  TransportMode,
  UnitCode,
  Weekday,
  Withholding,
};
