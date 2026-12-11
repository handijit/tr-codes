import { describe, expect, test } from "vitest";

import HOLIDAY_COVERAGE from "../lib/modules/holiday-coverage";
import RELIGIOUS_HOLIDAY_DATES from "../lib/modules/religious-holiday-dates";

describe("HOLIDAY_COVERAGE", () => {
  test("should run from Law 2429's entry into force to the end of Diyanet's last year", () => {
    expect(HOLIDAY_COVERAGE).toEqual({ from: "1981-03-19", to: "2035-12-31" });
    expect(RELIGIOUS_HOLIDAY_DATES.at(-1)?.firstDay.slice(0, 4)).toBe(
      HOLIDAY_COVERAGE.to.slice(0, 4)
    );
    expect(Object.isFrozen(HOLIDAY_COVERAGE)).toBe(true);
  });
});
