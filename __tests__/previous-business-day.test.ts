import { describe, expect, test } from "vitest";

import previousBusinessDay from "../lib/modules/previous-business-day";

describe("previousBusinessDay", () => {
  test("should give the last business day before a day", () => {
    expect(previousBusinessDay("2026-11-11")).toBe("2026-11-10");
    expect(previousBusinessDay("2026-11-16")).toBe("2026-11-13");
    // 2026-01-01 is a Thursday holiday.
    expect(previousBusinessDay("2026-01-02")).toBe("2025-12-31");
  });

  test("should keep an eve as a business day by default", () => {
    expect(previousBusinessDay("2026-05-27")).toBe("2026-05-26");
    expect(previousBusinessDay("2026-05-27", { halfDays: "holiday" })).toBe(
      "2026-05-25"
    );
  });

  test("should refuse to walk out of the coverage", () => {
    expect(() => previousBusinessDay("1981-03-19")).toThrow(
      new RangeError(
        "previousBusinessDay: 1981-03-18 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
  });
});
