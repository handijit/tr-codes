import { describe, expect, test } from "vitest";

import isBusinessDay from "../lib/modules/is-business-day";
import type { BusinessDayOptions } from "../lib/types";

describe("isBusinessDay", () => {
  test("should say no to a weekend day and a holiday", () => {
    expect(isBusinessDay("2026-11-10")).toBe(true);
    expect(isBusinessDay("2026-11-14")).toBe(false);
    expect(isBusinessDay("2026-11-15")).toBe(false);
    expect(isBusinessDay("2026-10-29")).toBe(false);
  });

  test("should count an eve as a business day unless halfDays is holiday", () => {
    expect(isBusinessDay("2027-03-08")).toBe(true);
    expect(isBusinessDay("2027-03-08", { halfDays: "holiday" })).toBe(false);
  });

  test("should follow the weekend given", () => {
    // 2027-03-13 is a Saturday.
    expect(isBusinessDay("2027-03-13", { weekend: [0] })).toBe(true);
    expect(isBusinessDay("2027-03-14", { weekend: [0] })).toBe(false);
    expect(isBusinessDay("2026-11-13", { weekend: [5, 6] })).toBe(false);
    expect(isBusinessDay("2026-11-15", { weekend: [] })).toBe(true);
    // A holiday stays a holiday on any weekend.
    expect(isBusinessDay("2026-10-29", { weekend: [] })).toBe(false);
  });

  test("should take empty options as the defaults", () => {
    expect(isBusinessDay("2026-11-14", {})).toBe(false);
  });

  test.each<[unknown, string]>([
    [null, "expected options as an object, received null"],
    ["weekend", "expected options as an object, received string"],
    [
      { weekend: "60" },
      "weekend must list distinct weekdays 0 (Sunday) to 6 (Saturday), and not all seven",
    ],
    [{ weekend: [7] }, "weekend must list distinct weekdays"],
    [{ weekend: [-1] }, "weekend must list distinct weekdays"],
    [{ weekend: [1.5] }, "weekend must list distinct weekdays"],
    [{ weekend: ["6"] }, "weekend must list distinct weekdays"],
    [{ weekend: [6, 6] }, "weekend must list distinct weekdays"],
    [{ weekend: [0, 1, 2, 3, 4, 5, 6] }, "weekend must list distinct weekdays"],
    [
      { halfDays: true },
      'halfDays must be "workday" or "holiday", received true',
    ],
  ])("should refuse the options %j", (options, message) => {
    expect(() =>
      isBusinessDay("2026-11-10", options as BusinessDayOptions)
    ).toThrow(
      new RegExp(`^isBusinessDay: ${message.replace(/[()]/g, "\\$&")}`)
    );
    expect(() =>
      isBusinessDay("2026-11-10", options as BusinessDayOptions)
    ).toThrow(TypeError);
  });

  test("should refuse a day outside the coverage", () => {
    expect(() => isBusinessDay("2036-01-02")).toThrow(
      new RangeError(
        "isBusinessDay: 2036-01-02 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
  });
});
