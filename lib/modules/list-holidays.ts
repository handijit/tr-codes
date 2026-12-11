import type { Holiday } from "../types";
import { describeValue } from "../helpers/describe-value.helper";
import {
  FIRST_YEAR,
  holidaysOfYear,
  LAST_YEAR,
} from "../helpers/holiday-index.helper";

/**
 * Every public holiday day of a year, in date order; a day with two holidays (1 Mayıs 2022 was
 * also the eve of Ramazan Bayramı) has two entries. 1981 starts on 19 March, when Law 2429
 * entered into force. Throws a RangeError for a year outside `HOLIDAY_COVERAGE`.
 */
const listHolidays = (year: number): Holiday[] => {
  if (typeof year !== "number" || !Number.isInteger(year)) {
    throw new TypeError(
      `listHolidays: expected a whole year, received ${
        typeof year === "number" ? String(year) : describeValue(year)
      }`
    );
  }
  if (year < FIRST_YEAR || year > LAST_YEAR) {
    throw new RangeError(
      `listHolidays: ${year} is outside the holiday calendar (${FIRST_YEAR} to ${LAST_YEAR})`
    );
  }
  return [...holidaysOfYear(year)];
};

export default listHolidays;
