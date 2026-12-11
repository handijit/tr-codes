import { describe, expect, expectTypeOf, test } from "vitest";

import isCurrencyCode from "../lib/modules/is-currency-code";

describe("isCurrencyCode", () => {
  test("should accept a stored code exactly as stored", () => {
    expect(isCurrencyCode("TRY")).toBe(true);
    expect(isCurrencyCode("HAS-G")).toBe(true);
    expect(isCurrencyCode("XXX")).toBe(true);
  });

  test("should neither trim nor fold: a stored code is exact", () => {
    for (const value of ["try", " TRY", "TRY ", "has-g", "", "TRL"]) {
      expect(isCurrencyCode(value), value).toBe(false);
    }
  });

  test("should say no to anything but text", () => {
    for (const value of [949, null, undefined, {}, ["TRY"]]) {
      expect(isCurrencyCode(value)).toBe(false);
    }
  });

  test("should narrow to a string", () => {
    const value: unknown = "EUR";
    if (isCurrencyCode(value)) expectTypeOf(value).toEqualTypeOf<string>();
  });
});
