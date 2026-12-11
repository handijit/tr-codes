import type { BusinessDayOptions, CalendarDate } from "../types";
import {
  resolveOptions,
  stepBusinessDays,
} from "../helpers/business-day.helper";
import { parseDay } from "../helpers/calendar-day.helper";

/** The first business day after a day. */
const nextBusinessDay = (
  date: CalendarDate,
  options?: BusinessDayOptions
): CalendarDate =>
  stepBusinessDays(
    parseDay(date, "nextBusinessDay"),
    1,
    1,
    resolveOptions(options, "nextBusinessDay"),
    "nextBusinessDay"
  );

export default nextBusinessDay;
