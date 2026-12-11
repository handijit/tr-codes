import { describe, expect, test } from "vitest";

import rollToBusinessDay from "../lib/modules/roll-to-business-day";

describe("rollToBusinessDay", () => {
  test("should keep a business day", () => {
    expect(rollToBusinessDay("2026-11-10")).toBe("2026-11-10");
    expect(rollToBusinessDay("2026-11-10", "backward")).toBe("2026-11-10");
  });

  test("should move a day off forward by default, backward on request", () => {
    // The second day of Ramazan Bayramı 2027.
    expect(rollToBusinessDay("2027-03-10")).toBe("2027-03-12");
    expect(rollToBusinessDay("2027-03-10", "forward")).toBe("2027-03-12");
    expect(rollToBusinessDay("2027-03-10", "backward")).toBe("2027-03-08");
    expect(rollToBusinessDay("2026-11-15", "backward")).toBe("2026-11-13");
  });

  test("should follow the options", () => {
    expect(
      rollToBusinessDay("2027-03-08", "backward", { halfDays: "holiday" })
    ).toBe("2027-03-05");
    expect(rollToBusinessDay("2026-11-14", "forward", { weekend: [0] })).toBe(
      "2026-11-14"
    );
  });

  test("should refuse an unknown direction", () => {
    // @ts-expect-error not a direction
    expect(() => rollToBusinessDay("2026-11-10", "sideways")).toThrow(
      new TypeError(
        'rollToBusinessDay: direction must be "forward" or "backward", received "sideways"'
      )
    );
  });
});
