import type { BusinessDayOptions, CalendarDate } from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import {
  isBusinessDayNumber,
  resolveOptions,
} from "../helpers/business-day.helper";

/**
 * The business days from `start` up to but not including `end`; negative when `end` comes
 * before `start` (the business days from `end` up to `start`, counted against).
 */
const countBusinessDays = (
  start: CalendarDate,
  end: CalendarDate,
  options?: BusinessDayOptions
): number => {
  const source = "countBusinessDays";
  const from = parseDay(start, source);
  const to = parseDay(end, source);
  const resolved = resolveOptions(options, source);
  const [low, high, sign] = from <= to ? [from, to, 1] : [to, from, -1];
  let count = 0;
  for (let day = low; day < high; day += 1) {
    if (isBusinessDayNumber(day, resolved, source)) count += 1;
  }
  return count === 0 ? 0 : sign * count;
};

export default countBusinessDays;
