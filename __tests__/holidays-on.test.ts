import { describe, expect, test } from "vitest";

import holidaysOn from "../lib/modules/holidays-on";

describe("holidaysOn", () => {
  test("should give no holiday, one, or two that fall together", () => {
    expect(holidaysOn("2026-11-10")).toEqual([]);
    expect(holidaysOn("2026-10-29")).toEqual([
      {
        date: "2026-10-29",
        code: "republic",
        name: "Cumhuriyet Bayramı",
        day: 1,
        halfDay: false,
      },
    ]);
    expect(holidaysOn("2022-05-01").map((holiday) => holiday.code)).toEqual([
      "labour",
      "ramazan",
    ]);
  });

  test("should give an eve as a half day", () => {
    expect(holidaysOn("2026-10-28")).toEqual([
      {
        date: "2026-10-28",
        code: "republic",
        name: "Cumhuriyet Bayramı",
        day: 0,
        halfDay: true,
      },
    ]);
  });

  test("should answer for the first and the last day of the coverage and refuse beyond", () => {
    expect(holidaysOn("1981-03-19")).toEqual([]);
    expect(holidaysOn("2035-12-31")).toEqual([]);
    expect(() => holidaysOn("1981-03-18")).toThrow(
      new RangeError(
        "holidaysOn: 1981-03-18 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
    expect(() => holidaysOn("2036-01-01")).toThrow(RangeError);
  });

  test("should refuse a malformed day and one that does not exist", () => {
    expect(() => holidaysOn("2026-02-30")).toThrow(
      new TypeError("holidaysOn: 2026-02-30 is not a day that exists")
    );
    for (const day of [
      "2026-2-01",
      "26-02-01",
      "2026-02-01T00:00",
      "0000-01-01",
      "2026-00-10",
      "2026-13-01",
      "2026-01-00",
    ]) {
      expect(() => holidaysOn(day), day).toThrow(TypeError);
    }
    expect(() => holidaysOn("2026/02/01")).toThrow(
      new TypeError(
        'holidaysOn: expected a calendar day as "YYYY-MM-DD", received "2026/02/01"'
      )
    );
    // @ts-expect-error a day is text
    expect(() => holidaysOn(new Date())).toThrow(
      new TypeError(
        'holidaysOn: expected a calendar day as "YYYY-MM-DD", received object'
      )
    );
  });
});
