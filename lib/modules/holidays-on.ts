import type { CalendarDate, Holiday } from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import { holidaysOnDay } from "../helpers/holiday-index.helper";

/**
 * The holidays on a day: none, one, or two when two fall together. Throws a RangeError for a
 * day outside `HOLIDAY_COVERAGE`.
 */
const holidaysOn = (date: CalendarDate): Holiday[] =>
  holidaysOnDay(parseDay(date, "holidaysOn"), "holidaysOn");

export default holidaysOn;
