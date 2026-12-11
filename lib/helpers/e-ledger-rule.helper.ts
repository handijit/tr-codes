import type {
  CalendarDate,
  ELedgerDeadlineOptions,
  ELedgerSpan,
  ELedgerTaxpayer,
  ELedgerUpload,
  StatutoryDeadline,
} from "../types";
import STATUTORY_DEADLINES from "../modules/statutory-deadlines";
import {
  isBusinessDayNumber,
  resolveOptions,
  stepBusinessDays,
} from "./business-day.helper";
import { parseDay } from "./calendar-day.helper";
import { describeValue } from "./describe-value.helper";
import { dayOfMonth, parseMonth } from "./month.helper";

/** Names a received option for an error message. */
const show = (value: unknown): string =>
  typeof value === "string"
    ? JSON.stringify(value)
    : typeof value === "number"
      ? String(value)
      : describeValue(value);

/** The checked options of a berat deadline. */
type ResolvedELedgerOptions = {
  readonly taxpayer: ELedgerTaxpayer;
  readonly upload: ELedgerUpload;
  /** The fiscal year's first month, 0 (January) to 11. */
  readonly fiscalStart: number;
};

/** Checks the options and fills in the defaults; throws naming `source`. */
const resolveELedgerOptions = (
  options: ELedgerDeadlineOptions,
  source: string
): ResolvedELedgerOptions => {
  if (typeof options !== "object" || options === null) {
    throw new TypeError(
      `${source}: expected options as an object, received ${describeValue(options)}`
    );
  }
  const { taxpayer, upload = "monthly", fiscalYearStart = 1 } = options;
  if (taxpayer !== "income" && taxpayer !== "corporate") {
    throw new TypeError(
      `${source}: taxpayer must be "income" or "corporate", received ${show(taxpayer)}`
    );
  }
  if (upload !== "monthly" && upload !== "quarterly") {
    throw new TypeError(
      `${source}: upload must be "monthly" or "quarterly", received ${show(upload)}`
    );
  }
  if (
    !Number.isInteger(fiscalYearStart) ||
    fiscalYearStart < 1 ||
    fiscalYearStart > 12
  ) {
    throw new TypeError(
      `${source}: fiscalYearStart must be a month from 1 to 12, received ${show(fiscalYearStart)}`
    );
  }
  // Law 193 article 92 dates the income tax return for a calendar year ("Bir takvim yılına ait
  // beyanname izleyen yılın Mart ayının …"); a special fiscal year is not covered for it.
  if (taxpayer === "income" && fiscalYearStart !== 1) {
    throw new RangeError(
      `${source}: an income tax taxpayer's fiscal year is the calendar year (Law 193 article 92); fiscalYearStart must be 1`
    );
  }
  return { taxpayer, upload, fiscalStart: fiscalYearStart - 1 };
};

/** Where a month of books sits in its fiscal year. */
type Position = {
  /** The month number of the books. */
  readonly month: number;
  /** Its place in the fiscal year, 0 (first month) to 11 (last). */
  readonly index: number;
  /** The month number of the fiscal year's first month. */
  readonly first: number;
  /** The month number of the fiscal year's last month. */
  readonly last: number;
};

const positionOf = (month: number, fiscalStart: number): Position => {
  const index = ((((month % 12) - fiscalStart) % 12) + 12) % 12;
  return { month, index, first: month - index, last: month - index + 11 };
};

/**
 * The month number a rule counts from. The provisional tax return of a quarter is due in the
 * second month after it (Law 193 article 120 bis: "üç aylık dönemi izleyen ikinci ayın
 * ondördüncü günü"; Law 5520 article 32 (2) applies it to corporations). The annual return is
 * due in March of the next year for income tax (Law 193 article 92) and in the fourth month after
 * the month the fiscal year closes for corporate tax (Law 5520 article 14 (3): "hesap döneminin
 * kapandığı ayı izleyen dördüncü ayın"). Sources: https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf
 * and https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf.
 */
const anchorMonth = (
  row: StatutoryDeadline,
  position: Position,
  taxpayer: ELedgerTaxpayer
): number => {
  if (row.anchor === "period_month") return position.month;
  if (row.anchor === "quarterly_return_month") {
    return position.month + (2 - (position.index % 3)) + 2;
  }
  // The annual return: an income tax taxpayer's fiscal year ends in December, so March of the
  // next year is three months after it.
  return position.last + (taxpayer === "income" ? 3 : 4);
};

/** The rules of a span for a taxpayer and an upload, newest first. */
const candidates = (
  span: ELedgerSpan,
  options: ResolvedELedgerOptions
): StatutoryDeadline[] =>
  STATUTORY_DEADLINES.filter(
    (row) =>
      row.subject === "e_ledger_berat" &&
      row.span === span &&
      (row.taxpayer === null || row.taxpayer === options.taxpayer) &&
      (row.upload === null || row.upload === options.upload)
  ).reverse();

/** A rule picked for a month of books, with the day it names. */
type Picked = {
  readonly row: StatutoryDeadline;
  readonly statutoryDay: CalendarDate;
};

/**
 * The rule that governs a span of a month of books, or null when none does: the newest rule
 * whose source ties it to the books from its `firstPeriod` on (compared with the fiscal year's
 * first month for the inventory book), or, for a rule without one, whose day falls on or after
 * the day it entered into force.
 */
const pickRule = (
  span: ELedgerSpan,
  position: Position,
  options: ResolvedELedgerOptions
): Picked | null => {
  const inventory =
    span === "inventory_opening" || span === "inventory_closing";
  for (const row of candidates(span, options)) {
    const statutoryDay = dayOfMonth(
      anchorMonth(row, position, options.taxpayer) + (row.months as number),
      row.day
    );
    const governs =
      row.firstPeriod === null
        ? statutoryDay >= (row.validFrom as string)
        : (inventory ? position.first : position.month) >=
          parseMonth(row.firstPeriod, "pickRule");
    if (governs) return { row, statutoryDay };
  }
  return null;
};

/**
 * The day itself, or the next business day when it is a Saturday, a Sunday or a full public
 * holiday (Law 213 article 18 (4): "sürenin son günü resmi tatile rastlarsa tatili takibeden ilk
 * iş gününün tatil saatinde biter", https://www.mevzuat.gov.tr/mevzuatmetin/1.4.213.pdf). An eve's
 * half day is a business day here, as by default everywhere in the package. A RangeError, naming
 * `source`, outside the holiday calendar.
 */
const rollForward = (date: CalendarDate, source: string): CalendarDate => {
  const resolved = resolveOptions(undefined, source);
  const day = parseDay(date, source);
  if (isBusinessDayNumber(day, resolved, source)) return date;
  return stepBusinessDays(day, 1, 1, resolved, source);
};

/** The span of a month of the journal and ledger under an upload. */
const ledgerSpan = (index: number, upload: ELedgerUpload): ELedgerSpan => {
  if (upload === "monthly") return index === 11 ? "final_month" : "month";
  return index >= 9 ? "final_quarter_month" : "quarter_month";
};

export { ledgerSpan, pickRule, positionOf, resolveELedgerOptions, rollForward };
