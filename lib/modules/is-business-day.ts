import type { BusinessDayOptions, CalendarDate } from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import {
  isBusinessDayNumber,
  resolveOptions,
} from "../helpers/business-day.helper";

/**
 * Tells whether a day is a business day: neither a weekend day nor a public holiday. Throws a
 * RangeError for a day outside `HOLIDAY_COVERAGE`.
 */
const isBusinessDay = (
  date: CalendarDate,
  options?: BusinessDayOptions
): boolean =>
  isBusinessDayNumber(
    parseDay(date, "isBusinessDay"),
    resolveOptions(options, "isBusinessDay"),
    "isBusinessDay"
  );

export default isBusinessDay;
