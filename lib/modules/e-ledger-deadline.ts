import type {
  ELedgerDeadline,
  ELedgerDeadlineOptions,
  ELedgerSpan,
} from "../types";
import { formatMonth, parseMonth } from "../helpers/month.helper";
import {
  ledgerSpan,
  pickRule,
  positionOf,
  resolveELedgerOptions,
  rollForward,
} from "../helpers/e-ledger-rule.helper";

/** Which e-Defter files of a month: its journal and ledger, or the inventory book. */
type ELedgerBook = "ledger" | "inventory_opening" | "inventory_closing";

/**
 * The last day to create, sign and upload a month's e-Defter berat files (Elektronik Defter
 * Genel Tebliği (Sıra No: 1), paragraph 4.3.4, in the version that governs the month:
 * `STATUTORY_DEADLINES`). `period` is the month of the books, `YYYY-MM`; `book` is `"ledger"`
 * (the default) or the inventory book's opening (`period` the fiscal year's first month) or
 * closing (its last month), for a taxpayer who keeps the inventory book as e-Defter (optional,
 * Sıra No: 6 article 3, unless a GİB announcement makes it mandatory). The day the rule names moves to the next business day when it is a
 * day off (Law 213 article 18). Extensions GİB grants by circular (paragraph 4.3.6) are not known
 * here.
 *
 * Throws a TypeError for a malformed month or option, and a RangeError for a month no rule since
 * Sıra No: 3 (2019) governs, for an inventory book before the fiscal years beginning in 2025,
 * for an inventory `period` that is not the first (opening) or last (closing) month of the fiscal
 * year, for an income tax taxpayer's special fiscal year, and for a last day outside the holiday
 * calendar (`HOLIDAY_COVERAGE`).
 */
const eLedgerDeadline = (
  period: string,
  options: ELedgerDeadlineOptions & { book?: ELedgerBook }
): ELedgerDeadline => {
  const source = "eLedgerDeadline";
  const month = parseMonth(period, source);
  const resolved = resolveELedgerOptions(options, source);
  const { book = "ledger" } = options;
  const position = positionOf(month, resolved.fiscalStart);
  let span: ELedgerSpan;
  if (book === "ledger") span = ledgerSpan(position.index, resolved.upload);
  else if (book === "inventory_opening" || book === "inventory_closing") {
    const expected = book === "inventory_opening" ? 0 : 11;
    if (position.index !== expected) {
      throw new RangeError(
        `${source}: the inventory book's ${book === "inventory_opening" ? "opening is the fiscal year's first" : "closing is the fiscal year's last"} month, ${formatMonth(book === "inventory_opening" ? position.first : position.last)}, not ${period}`
      );
    }
    span = book;
  } else {
    throw new TypeError(
      `${source}: book must be "ledger", "inventory_opening" or "inventory_closing", received ${typeof book === "string" ? JSON.stringify(book) : typeof book}`
    );
  }
  const picked = pickRule(span, position, resolved);
  if (picked === null) {
    throw new RangeError(
      `${source}: no berat deadline rule governs ${period} (${span}); the rules start with Elektronik Defter Genel Tebliği Sıra No: 3 (2019-10-19)${span.startsWith("inventory") ? " and inventory books with the fiscal years beginning in 2025" : ""}`
    );
  }
  return Object.freeze({
    period,
    span,
    statutoryDay: picked.statutoryDay,
    lastDay: rollForward(picked.statutoryDay, source),
    rule: picked.row.code,
  });
};

export type { ELedgerBook };
export default eLedgerDeadline;
