import { describe, expect, test } from "vitest";

import RELIGIOUS_HOLIDAY_RULES from "../lib/modules/religious-holiday-rules";

describe("RELIGIOUS_HOLIDAY_RULES", () => {
  test("should give Ramazan Bayramı three full days and Kurban Bayramı four, each after an eve", () => {
    expect(RELIGIOUS_HOLIDAY_RULES).toEqual([
      {
        code: "ramazan",
        name: "Ramazan Bayramı",
        days: 3,
        validFrom: "1981-03-19",
        validTo: null,
      },
      {
        code: "kurban",
        name: "Kurban Bayramı",
        days: 4,
        validFrom: "1981-03-19",
        validTo: null,
      },
    ]);
  });
});
