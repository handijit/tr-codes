import { describe, expect, test } from "vitest";

import nextBusinessDay from "../lib/modules/next-business-day";

describe("nextBusinessDay", () => {
  test("should give the first business day after a day", () => {
    expect(nextBusinessDay("2026-11-10")).toBe("2026-11-11");
    expect(nextBusinessDay("2026-11-13")).toBe("2026-11-16");
    // Kurban Bayramı 2026 runs to Saturday 30 May.
    expect(nextBusinessDay("2026-05-26")).toBe("2026-06-01");
  });

  test("should follow the options", () => {
    expect(nextBusinessDay("2026-11-13", { weekend: [0] })).toBe("2026-11-14");
    expect(nextBusinessDay("2027-03-05", { halfDays: "holiday" })).toBe(
      "2027-03-12"
    );
  });

  test("should refuse to walk out of the coverage", () => {
    expect(() => nextBusinessDay("2035-12-31")).toThrow(
      new RangeError(
        "nextBusinessDay: 2036-01-01 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
  });
});
