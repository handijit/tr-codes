import type { Holiday } from "../types";
import FIXED_HOLIDAY_RULES from "../modules/fixed-holiday-rules";
import HOLIDAY_COVERAGE from "../modules/holiday-coverage";
import RELIGIOUS_HOLIDAY_DATES from "../modules/religious-holiday-dates";
import RELIGIOUS_HOLIDAY_RULES from "../modules/religious-holiday-rules";
import {
  dayNumberOf,
  formatDay,
  parseDay,
  yearOf,
} from "./calendar-day.helper";

// Turns the rules and Diyanet's dates into the holiday days of a year. A year is worked out on
// its first use and kept: at most 55 years, a few dozen rows each.

const FIRST = parseDay(HOLIDAY_COVERAGE.from, "HOLIDAY_COVERAGE");
const LAST = parseDay(HOLIDAY_COVERAGE.to, "HOLIDAY_COVERAGE");
const FIRST_YEAR = yearOf(FIRST);
const LAST_YEAR = yearOf(LAST);

const inForce = (
  day: number,
  rule: { validFrom: string; validTo: string | null }
): boolean =>
  day >= parseDay(rule.validFrom, "rule") &&
  (rule.validTo === null || day <= parseDay(rule.validTo, "rule"));

type Entry = { day: number; order: number; holiday: Holiday };

const buildYear = (year: number): readonly Holiday[] => {
  const entries: Entry[] = [];
  const add = (
    day: number,
    order: number,
    code: Holiday["code"],
    name: string,
    index: number,
    rule: { validFrom: string; validTo: string | null }
  ): void => {
    if (
      yearOf(day) !== year ||
      day < FIRST ||
      day > LAST ||
      !inForce(day, rule)
    ) {
      return;
    }
    const holiday: Holiday = Object.freeze({
      date: formatDay(day),
      code,
      name,
      day: index,
      halfDay: index === 0,
    });
    entries.push({ day, order, holiday });
  };

  FIXED_HOLIDAY_RULES.forEach((rule, order) => {
    const day = dayNumberOf(year, rule.month, rule.day);
    if (rule.eve) add(day - 1, order, rule.code, rule.name, 0, rule);
    add(day, order, rule.code, rule.name, 1, rule);
  });
  RELIGIOUS_HOLIDAY_RULES.forEach((rule, index) => {
    const order = FIXED_HOLIDAY_RULES.length + index;
    for (const { feast, firstDay } of RELIGIOUS_HOLIDAY_DATES) {
      if (feast !== rule.code) continue;
      const first = parseDay(firstDay, "RELIGIOUS_HOLIDAY_DATES");
      // The eve (day 0) is the day before the first full day.
      for (let day = 0; day <= rule.days; day += 1) {
        add(first + day - 1, order, rule.code, rule.name, day, rule);
      }
    }
  });
  entries.sort((a, b) => a.day - b.day || a.order - b.order);
  return Object.freeze(entries.map((entry) => entry.holiday));
};

const years = new Map<number, readonly Holiday[]>();

/** The holiday days of a year inside the coverage, in date order. */
const holidaysOfYear = (year: number): readonly Holiday[] => {
  let holidays = years.get(year);
  if (holidays === undefined) {
    holidays = buildYear(year);
    years.set(year, holidays);
  }
  return holidays;
};

/** Throws a RangeError naming `source` when a day number is outside the coverage. */
const assertCovered = (day: number, source: string): void => {
  if (day < FIRST || day > LAST) {
    throw new RangeError(
      `${source}: ${formatDay(day)} is outside the holiday calendar (${HOLIDAY_COVERAGE.from} to ${HOLIDAY_COVERAGE.to})`
    );
  }
};

/** The holidays on a day inside the coverage. */
const holidaysOnDay = (day: number, source: string): Holiday[] => {
  assertCovered(day, source);
  const date = formatDay(day);
  return holidaysOfYear(yearOf(day)).filter((holiday) => holiday.date === date);
};

export { FIRST_YEAR, holidaysOfYear, holidaysOnDay, LAST_YEAR };
