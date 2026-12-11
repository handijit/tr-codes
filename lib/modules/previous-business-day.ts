import type { BusinessDayOptions, CalendarDate } from "../types";
import {
  resolveOptions,
  stepBusinessDays,
} from "../helpers/business-day.helper";
import { parseDay } from "../helpers/calendar-day.helper";

/** The last business day before a day. */
const previousBusinessDay = (
  date: CalendarDate,
  options?: BusinessDayOptions
): CalendarDate =>
  stepBusinessDays(
    parseDay(date, "previousBusinessDay"),
    1,
    -1,
    resolveOptions(options, "previousBusinessDay"),
    "previousBusinessDay"
  );

export default previousBusinessDay;
