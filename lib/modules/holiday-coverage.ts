import { LAW_2429_IN_FORCE } from "../constants/holidays.constants";
import type { CalendarDate } from "../types";

/**
 * The days the holiday calendar answers for: from Law 2429's entry into force to the last year
 * of Diyanet's published religious calendar. A day outside is a RangeError, never a guess.
 */
const HOLIDAY_COVERAGE: {
  readonly from: CalendarDate;
  readonly to: CalendarDate;
} = /* @__PURE__ */ Object.freeze({
  from: LAW_2429_IN_FORCE,
  to: "2035-12-31",
});

export default HOLIDAY_COVERAGE;
