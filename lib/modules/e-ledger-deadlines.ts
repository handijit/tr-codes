import type {
  CalendarDate,
  ELedgerDeadline,
  ELedgerDeadlineOptions,
  ELedgerSpan,
} from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import { formatMonth, monthOfDay } from "../helpers/month.helper";
import {
  ledgerSpan,
  pickRule,
  positionOf,
  resolveELedgerOptions,
  rollForward,
} from "../helpers/e-ledger-rule.helper";

// A berat deadline falls at most seven months after its month of books (the first month of the
// last quarter under quarterly upload: the corporate return's month, the fourth after the fiscal
// year, and the month after it), so the months a year before `from` cover every deadline in range.
const LOOK_BACK = 12;
// January of year 1, the first month a `YYYY-MM` text can name: the look-back from a range in
// year 1 stops there instead of asking the calendar for the months of year 0.
const FIRST_MONTH = 12;

/**
 * Every e-Defter berat deadline whose last day falls from `from` to `to` (both included): each
 * month's journal and ledger, and, with `inventoryBook: true`, the inventory book's opening and
 * closing where a rule governs them, in order of last day (then of month, then of opening before
 * closing). The rules and the move off a day off are `eLedgerDeadline`'s; months no rule governs
 * are left out.
 *
 * `inventoryBook` defaults to false: keeping the inventory book as e-Defter is optional
 * ("envanter defterini ihtiyari bir şekilde e-Defter olarak tutabilirler", Elektronik Defter
 * Genel Tebliği (Sıra No: 6) article 3, paragraph 3.2.6 of the consolidated text,
 * https://edefter.gov.tr/dosyalar/tebligler/ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_%201)'NDE_DEGISIKLIK_YAPILMASINA_sira_6.pdf),
 * and becomes mandatory only for the taxpayers a GİB announcement on edefter.gov.tr names. Pass
 * true for a taxpayer who keeps it as e-Defter.
 *
 * Throws a TypeError for a malformed day or option, a RangeError when `from` is after `to`, and the
 * holiday calendar's RangeError when a last day in range would need a day outside it.
 */
const eLedgerDeadlines = (
  range: { from: CalendarDate; to: CalendarDate },
  options: ELedgerDeadlineOptions & { inventoryBook?: boolean }
): ELedgerDeadline[] => {
  const source = "eLedgerDeadlines";
  if (typeof range !== "object" || range === null) {
    throw new TypeError(
      `${source}: expected the range as { from, to }, received ${range === null ? "null" : typeof range}`
    );
  }
  const from = parseDay(range.from, `${source}: from`);
  const to = parseDay(range.to, `${source}: to`);
  if (from > to) {
    throw new RangeError(
      `${source}: from (${range.from}) is after to (${range.to})`
    );
  }
  const resolved = resolveELedgerOptions(options, source);
  const { inventoryBook = false } = options;
  if (typeof inventoryBook !== "boolean") {
    throw new TypeError(
      `${source}: inventoryBook must be true or false, received ${typeof inventoryBook}`
    );
  }
  const found: ELedgerDeadline[] = [];
  const last = monthOfDay(range.to);
  for (
    let month = Math.max(monthOfDay(range.from) - LOOK_BACK, FIRST_MONTH);
    month <= last;
    month += 1
  ) {
    const position = positionOf(month, resolved.fiscalStart);
    const spans: ELedgerSpan[] = [ledgerSpan(position.index, resolved.upload)];
    if (inventoryBook && position.index === 0) spans.push("inventory_opening");
    if (inventoryBook && position.index === 11) spans.push("inventory_closing");
    for (const span of spans) {
      const picked = pickRule(span, position, resolved);
      // A day off moves the last day forward only, so a rule day after `to` is out of range.
      if (picked === null || parseDay(picked.statutoryDay, source) > to)
        continue;
      const lastDay = rollForward(picked.statutoryDay, source);
      const day = parseDay(lastDay, source);
      if (day < from || day > to) continue;
      found.push(
        Object.freeze({
          period: formatMonth(month),
          span,
          statutoryDay: picked.statutoryDay,
          lastDay,
          rule: picked.row.code,
        })
      );
    }
  }
  // Months are visited in order, so a stable sort by last day keeps month and span order.
  return found.sort(
    (a, b) => Number(a.lastDay > b.lastDay) - Number(a.lastDay < b.lastDay)
  );
};

export default eLedgerDeadlines;
