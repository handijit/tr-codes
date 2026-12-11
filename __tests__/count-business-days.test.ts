import { describe, expect, test } from "vitest";

import countBusinessDays from "../lib/modules/count-business-days";

describe("countBusinessDays", () => {
  test("should count from the start up to but not including the end", () => {
    expect(countBusinessDays("2026-11-09", "2026-11-16")).toBe(5);
    expect(countBusinessDays("2026-11-09", "2026-11-09")).toBe(0);
    expect(countBusinessDays("2026-11-14", "2026-11-16")).toBe(0);
  });

  test("should count against when the end comes first", () => {
    expect(countBusinessDays("2026-11-16", "2026-11-09")).toBe(-5);
    expect(Object.is(countBusinessDays("2026-11-16", "2026-11-14"), 0)).toBe(
      true
    );
  });

  test("should leave out the holidays, and the eves with halfDays: holiday", () => {
    // 2026: 261 weekdays, 10 of them full holidays and 3 of them eves.
    expect(countBusinessDays("2026-01-01", "2027-01-01")).toBe(251);
    expect(
      countBusinessDays("2026-01-01", "2027-01-01", { halfDays: "holiday" })
    ).toBe(248);
  });

  test("should follow the weekend given", () => {
    expect(
      countBusinessDays("2026-11-09", "2026-11-16", { weekend: [0] })
    ).toBe(6);
  });
});
