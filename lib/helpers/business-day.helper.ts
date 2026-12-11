import type { BusinessDayOptions, Weekday } from "../types";
import { formatDay, weekdayOf } from "./calendar-day.helper";
import { describeValue } from "./describe-value.helper";
import { holidaysOnDay } from "./holiday-index.helper";

/** Business-day options with their defaults filled in and checked. */
type ResolvedOptions = {
  readonly weekend: readonly number[];
  readonly halfDaysOff: boolean;
};

const DEFAULT_WEEKEND: readonly Weekday[] = [6, 0];

/** Checks the options and fills in the defaults; throws a TypeError naming `source`. */
const resolveOptions = (
  options: BusinessDayOptions | undefined,
  source: string
): ResolvedOptions => {
  if (options === undefined) {
    return { weekend: DEFAULT_WEEKEND, halfDaysOff: false };
  }
  if (typeof options !== "object" || options === null) {
    throw new TypeError(
      `${source}: expected options as an object, received ${describeValue(options)}`
    );
  }
  const { weekend = DEFAULT_WEEKEND, halfDays = "workday" } = options;
  if (
    !Array.isArray(weekend) ||
    // Array.from reads a hole as undefined; `some` would skip it and accept [, 6] as Saturday.
    Array.from(weekend).some(
      (day) => !Number.isInteger(day) || day < 0 || day > 6
    ) ||
    new Set(weekend).size !== weekend.length ||
    weekend.length > 6
  ) {
    throw new TypeError(
      `${source}: weekend must list distinct weekdays 0 (Sunday) to 6 (Saturday), and not all seven`
    );
  }
  if (halfDays !== "workday" && halfDays !== "holiday") {
    throw new TypeError(
      `${source}: halfDays must be "workday" or "holiday", received ${JSON.stringify(halfDays)}`
    );
  }
  return { weekend, halfDaysOff: halfDays === "holiday" };
};

/** Tells whether a day is a holiday under the options (a RangeError outside the coverage). */
const isHolidayDay = (
  day: number,
  halfDaysOff: boolean,
  source: string
): boolean =>
  holidaysOnDay(day, source).some((holiday) => halfDaysOff || !holiday.halfDay);

/** Tells whether a day is a business day under resolved options. */
const isBusinessDayNumber = (
  day: number,
  options: ResolvedOptions,
  source: string
): boolean =>
  !isHolidayDay(day, options.halfDaysOff, source) &&
  !options.weekend.includes(weekdayOf(day));

/**
 * Walks from a day, one day at a time in a direction, until it has passed `count` business
 * days, and returns the last one. The walk ends in the coverage or throws a RangeError: a week
 * always has a business day, so it never runs away.
 */
const stepBusinessDays = (
  start: number,
  count: number,
  direction: 1 | -1,
  options: ResolvedOptions,
  source: string
): string => {
  let day = start;
  let left = count;
  while (left > 0) {
    day += direction;
    if (isBusinessDayNumber(day, options, source)) left -= 1;
  }
  return formatDay(day);
};

export { isBusinessDayNumber, isHolidayDay, resolveOptions, stepBusinessDays };
