import type { CalendarDate } from "../types";
import { parseDay } from "../helpers/calendar-day.helper";
import { describeValue } from "../helpers/describe-value.helper";

/** The span a row is in force: `null` ends are open (see `ReferenceRow`). */
type Validity = {
  readonly validFrom: CalendarDate | null;
  readonly validTo: CalendarDate | null;
};

/** Tells whether a row is in force on a day: on or after `validFrom` and on or before `validTo`. */
const isInForce = (row: Validity, date: CalendarDate): boolean => {
  const day = parseDay(date, "isInForce");
  if (typeof row !== "object" || row === null) {
    throw new TypeError(
      `isInForce: expected a row with validFrom and validTo, received ${describeValue(row)}`
    );
  }
  if (row.validFrom !== null && day < parseDay(row.validFrom, "isInForce")) {
    return false;
  }
  return row.validTo === null || day <= parseDay(row.validTo, "isInForce");
};

export type { Validity };
export default isInForce;
