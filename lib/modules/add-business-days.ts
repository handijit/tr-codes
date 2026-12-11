import type { BusinessDayOptions, CalendarDate } from "../types";
import {
  resolveOptions,
  stepBusinessDays,
} from "../helpers/business-day.helper";
import { formatDay, parseDay } from "../helpers/calendar-day.helper";

/**
 * The day `count` business days after a day (before it when `count` is negative). The start
 * itself is not counted, whatever it is; a count of 0 returns the start unchanged.
 */
const addBusinessDays = (
  date: CalendarDate,
  count: number,
  options?: BusinessDayOptions
): CalendarDate => {
  const source = "addBusinessDays";
  const day = parseDay(date, source);
  if (typeof count !== "number" || !Number.isSafeInteger(count)) {
    throw new TypeError(
      `${source}: count must be a whole number, received ${String(count)}`
    );
  }
  const resolved = resolveOptions(options, source);
  if (count === 0) return formatDay(day);
  return stepBusinessDays(
    day,
    Math.abs(count),
    count > 0 ? 1 : -1,
    resolved,
    source
  );
};

export default addBusinessDays;
