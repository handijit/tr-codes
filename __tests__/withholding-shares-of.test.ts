import { describe, expect, test } from "vitest";

import withholdingSharesOf from "../lib/modules/withholding-shares-of";

const shares = (code: string): string[] =>
  withholdingSharesOf(code).map((row) => `${row.numerator}/${row.denominator}`);

describe("withholdingSharesOf", () => {
  test("should give the shares of a code in GİB's order", () => {
    expect(shares("601")).toEqual(["3/10", "4/10"]);
    expect(shares("602")).toEqual(["9/10"]);
    expect(shares("650")).toEqual(["9/10", "5/10", "7/10", "2/10", "3/10"]);
    expect(shares("825")).toEqual(["10/10"]);
  });

  test("should trim the code", () => {
    expect(shares(" 627 ")).toEqual(["4/10", "5/10"]);
  });

  test("should give an empty, frozen list for a code the schematron does not know", () => {
    const none = withholdingSharesOf("999");
    expect(none).toEqual([]);
    expect(Object.isFrozen(none)).toBe(true);
    expect(withholdingSharesOf("60130")).toEqual([]);
  });

  test("should hand out the same frozen list on every call", () => {
    const first = withholdingSharesOf("603");
    expect(withholdingSharesOf("603")).toBe(first);
    expect(Object.isFrozen(first)).toBe(true);
  });

  test("should refuse a code that is not text", () => {
    // @ts-expect-error a code is text
    expect(() => withholdingSharesOf(601)).toThrow(
      new TypeError(
        "withholdingSharesOf: expected the code as a string, received number"
      )
    );
  });
});
