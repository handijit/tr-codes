import { describe, expect, test } from "vitest";

import WITHHOLDING_SHARES from "../lib/modules/withholding-shares";
import WITHHOLDINGS from "../lib/modules/withholdings";

describe("WITHHOLDING_SHARES", () => {
  test("should hold the schematron's 64 values, each as code, withholding code and tenths", () => {
    expect(WITHHOLDING_SHARES).toHaveLength(64);
    expect(WITHHOLDING_SHARES[0]).toEqual({
      code: "60130",
      withholdingCode: "601",
      numerator: 3,
      denominator: 10,
      validFrom: null,
      validTo: null,
    });
    for (const row of WITHHOLDING_SHARES) {
      expect(row.code, row.code).toBe(
        `${row.withholdingCode}${String(row.numerator * 10)}`
      );
      expect(row.denominator).toBe(10);
    }
  });

  test("should hold every WITHHOLDINGS code with that table's share", () => {
    for (const withholding of WITHHOLDINGS) {
      expect(
        WITHHOLDING_SHARES.some(
          (row) =>
            row.withholdingCode === withholding.code &&
            row.numerator === withholding.numerator
        ),
        withholding.code
      ).toBe(true);
    }
  });

  test("should give seven codes a second share and 650 five, as GİB lists them", () => {
    const counts = new Map<string, number>();
    for (const row of WITHHOLDING_SHARES) {
      counts.set(
        row.withholdingCode,
        (counts.get(row.withholdingCode) ?? 0) + 1
      );
    }
    expect(
      [...counts]
        .filter(([code, count]) => code !== "650" && count === 2)
        .map(([code]) => code)
    ).toEqual(["601", "603", "609", "612", "613", "615", "627"]);
    expect(
      WITHHOLDING_SHARES.filter((row) => row.withholdingCode === "650").map(
        (row) => row.numerator
      )
    ).toEqual([9, 5, 7, 2, 3]);
  });
});
