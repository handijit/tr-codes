import { describe, expect, test } from "vitest";

import isHoliday from "../lib/modules/is-holiday";

describe("isHoliday", () => {
  test("should say whether a day is a public holiday", () => {
    expect(isHoliday("2026-01-01")).toBe(true);
    expect(isHoliday("2026-05-28")).toBe(true);
    expect(isHoliday("2026-01-02")).toBe(false);
    // A Sunday is a day off, not a holiday.
    expect(isHoliday("2026-11-15")).toBe(false);
  });

  test("should count an eve only with halfDays: holiday", () => {
    expect(isHoliday("2026-05-26")).toBe(false);
    expect(isHoliday("2026-05-26", { halfDays: "workday" })).toBe(false);
    expect(isHoliday("2026-05-26", { halfDays: "holiday" })).toBe(true);
    // An eve on a full holiday is a holiday anyway.
    expect(isHoliday("2022-05-01")).toBe(true);
  });

  test("should refuse an unknown halfDays and a day outside the coverage", () => {
    // @ts-expect-error not a halfDays value
    expect(() => isHoliday("2026-05-26", { halfDays: "half" })).toThrow(
      new TypeError(
        'isHoliday: halfDays must be "workday" or "holiday", received "half"'
      )
    );
    expect(() => isHoliday("1980-01-01")).toThrow(RangeError);
  });
});
