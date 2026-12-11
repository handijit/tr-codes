import { getDaysInMonth } from "@handijitcom/date";

import type { CalendarDate } from "../types";
import { describeValue } from "./describe-value.helper";

// A month of books travels as `YYYY-MM` text; inside the package it is counted as a month number,
// months since January of year 0 (year × 12 + month − 1), so "the fourth month after" is + 4. The
// length of a month is `@handijitcom/date`'s.

const PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

/** The month number of a `YYYY-MM` text; throws a TypeError naming `source` for anything else. */
const parseMonth = (value: unknown, source: string): number => {
  const match = typeof value === "string" ? PATTERN.exec(value) : null;
  if (match === null || Number(match[1]) < 1) {
    throw new TypeError(
      `${source}: expected a month as "YYYY-MM", received ${
        typeof value === "string" ? JSON.stringify(value) : describeValue(value)
      }`
    );
  }
  return Number(match[1]) * 12 + Number(match[2]) - 1;
};

/** The `YYYY-MM` text of a month number. */
const formatMonth = (month: number): string =>
  `${String(Math.floor(month / 12)).padStart(4, "0")}-${String((month % 12) + 1).padStart(2, "0")}`;

/** The month number of the month a calendar day (`YYYY-MM-DD`, already checked) falls in. */
const monthOfDay = (date: CalendarDate): number =>
  Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1;

/** A day of a month number as `YYYY-MM-DD`; `null` is the month's last day. */
const dayOfMonth = (month: number, day: number | null): CalendarDate => {
  const year = Math.floor(month / 12);
  const last = getDaysInMonth(year, (month % 12) + 1);
  return `${formatMonth(month)}-${String(day ?? last).padStart(2, "0")}`;
};

export { dayOfMonth, formatMonth, monthOfDay, parseMonth };
