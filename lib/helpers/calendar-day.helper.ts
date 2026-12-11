import {
  addDays,
  daysBetween,
  getDaysInMonth,
  getIsoWeekday,
} from "@handijitcom/date";

import { describeValue } from "./describe-value.helper";

// A calendar day travels as `YYYY-MM-DD` text; inside the package it is counted as a day number,
// whole days since 1970-01-01. The arithmetic itself is `@handijitcom/date`'s, the one owner of
// day arithmetic: this module only checks the text and converts.

const EPOCH = "1970-01-01";
const PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** The `YYYY-MM-DD` text of a day number. */
const formatDay = (dayNumber: number): string => addDays(EPOCH, dayNumber);

/**
 * The day number of a `YYYY-MM-DD` text; throws a TypeError naming `source` for anything else,
 * a day that does not exist (2027-02-29) included.
 */
const parseDay = (value: unknown, source: string): number => {
  const match = typeof value === "string" ? PATTERN.exec(value) : null;
  if (match === null) {
    throw new TypeError(
      `${source}: expected a calendar day as "YYYY-MM-DD", received ${
        typeof value === "string" ? JSON.stringify(value) : describeValue(value)
      }`
    );
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (
    year < 1 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > getDaysInMonth(year, month)
  ) {
    throw new TypeError(
      `${source}: ${value as string} is not a day that exists`
    );
  }
  return daysBetween(EPOCH, value as string);
};

/** The day number of a year, month and day that are known to exist. */
const dayNumberOf = (year: number, month: number, day: number): number =>
  parseDay(
    `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    "dayNumberOf"
  );

/** The day of the week of a day number, as `Date#getUTCDay` numbers it (0 Sunday). */
const weekdayOf = (dayNumber: number): number =>
  getIsoWeekday(formatDay(dayNumber)) % 7;

/** The year a day number falls in. */
const yearOf = (dayNumber: number): number =>
  Number(formatDay(dayNumber).slice(0, 4));

export { dayNumberOf, formatDay, parseDay, weekdayOf, yearOf };
