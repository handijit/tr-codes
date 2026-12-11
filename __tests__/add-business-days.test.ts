import { describe, expect, test } from "vitest";

import addBusinessDays from "../lib/modules/add-business-days";
import countBusinessDays from "../lib/modules/count-business-days";

describe("addBusinessDays", () => {
  test("should count business days forward, the start left out", () => {
    expect(addBusinessDays("2026-11-10", 1)).toBe("2026-11-11");
    expect(addBusinessDays("2026-11-13", 1)).toBe("2026-11-16");
    expect(addBusinessDays("2027-03-05", 2)).toBe("2027-03-12");
    expect(addBusinessDays("2026-11-14", 1)).toBe("2026-11-16");
  });

  test("should count backward for a negative count", () => {
    expect(addBusinessDays("2026-11-16", -1)).toBe("2026-11-13");
    expect(addBusinessDays("2027-03-12", -2)).toBe("2027-03-05");
  });

  test("should return the start unchanged for 0, even a day off", () => {
    expect(addBusinessDays("2026-11-15", 0)).toBe("2026-11-15");
  });

  test("should agree with countBusinessDays", () => {
    for (const count of [1, 5, 20, 250]) {
      const end = addBusinessDays("2026-01-02", count);
      // The business days from the start (a business day) up to the end, the end not included.
      expect(countBusinessDays("2026-01-02", end)).toBe(count);
    }
  });

  test("should follow the options", () => {
    expect(addBusinessDays("2026-11-13", 1, { weekend: [0] })).toBe(
      "2026-11-14"
    );
  });

  test("should refuse a count that is not a whole number", () => {
    for (const count of [1.5, Number.NaN, Infinity, 2 ** 53]) {
      expect(() => addBusinessDays("2026-11-10", count), String(count)).toThrow(
        new TypeError(
          `addBusinessDays: count must be a whole number, received ${String(count)}`
        )
      );
    }
    // @ts-expect-error a count is a number
    expect(() => addBusinessDays("2026-11-10", "2")).toThrow(TypeError);
  });
});
