import type { BusinessDayOptions, CalendarDate } from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import { isHolidayDay, resolveOptions } from "../helpers/business-day.helper";

/**
 * Tells whether a day is a public holiday. An eve, a holiday from 13:00 only, counts as one only
 * with `halfDays: "holiday"`. Throws a RangeError for a day outside `HOLIDAY_COVERAGE`.
 */
const isHoliday = (
  date: CalendarDate,
  options?: Pick<BusinessDayOptions, "halfDays">
): boolean =>
  isHolidayDay(
    parseDay(date, "isHoliday"),
    resolveOptions(options, "isHoliday").halfDaysOff,
    "isHoliday"
  );

export default isHoliday;
