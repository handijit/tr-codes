import { describe, expect, test } from "vitest";

import minorUnitOf from "../lib/modules/minor-unit-of";

describe("minorUnitOf", () => {
  test.each([
    ["TRY", 2],
    ["JPY", 0],
    ["KWD", 3],
    ["CLF", 4],
    ["HAS-G", 3],
  ])("should give %s %d digits", (code, digits) => {
    expect(minorUnitOf(code)).toBe(digits);
  });

  test("should refuse a code not in the table, exactly as written", () => {
    for (const code of ["try", "TRL", ""]) {
      expect(() => minorUnitOf(code)).toThrow(
        new RangeError(
          `minorUnitOf: ${JSON.stringify(code)} is not a currency code`
        )
      );
    }
  });

  test("should refuse a code ISO gives no minor unit", () => {
    expect(() => minorUnitOf("XAU")).toThrow(
      new RangeError("minorUnitOf: ISO 4217 gives XAU no minor unit")
    );
    expect(() => minorUnitOf("XDR")).toThrow(RangeError);
  });

  test("should refuse a code that is not text", () => {
    // @ts-expect-error a code is text
    expect(() => minorUnitOf(null)).toThrow(
      new TypeError(
        "minorUnitOf: expected a currency code as a string, received null"
      )
    );
  });
});
