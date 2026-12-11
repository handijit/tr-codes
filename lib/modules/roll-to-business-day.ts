import type { BusinessDayOptions, CalendarDate } from "../types";
import {
  isBusinessDayNumber,
  resolveOptions,
  stepBusinessDays,
} from "../helpers/business-day.helper";
import { formatDay, parseDay } from "../helpers/calendar-day.helper";

/**
 * The day itself when it is a business day, else the nearest business day in the direction
 * given: forward (the default) moves a due date that falls on a holiday to the next business
 * day, backward to the one before.
 */
const rollToBusinessDay = (
  date: CalendarDate,
  direction: "forward" | "backward" = "forward",
  options?: BusinessDayOptions
): CalendarDate => {
  const source = "rollToBusinessDay";
  const day = parseDay(date, source);
  if (direction !== "forward" && direction !== "backward") {
    throw new TypeError(
      `${source}: direction must be "forward" or "backward", received ${JSON.stringify(direction)}`
    );
  }
  const resolved = resolveOptions(options, source);
  if (isBusinessDayNumber(day, resolved, source)) return formatDay(day);
  return stepBusinessDays(
    day,
    1,
    direction === "forward" ? 1 : -1,
    resolved,
    source
  );
};

export default rollToBusinessDay;
