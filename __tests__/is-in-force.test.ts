import { describe, expect, test } from "vitest";

import isInForce from "../lib/modules/is-in-force";

describe("isInForce", () => {
  const span = { validFrom: "2024-05-21", validTo: "2024-11-07" };

  test("should include both ends of a span", () => {
    expect(isInForce(span, "2024-05-20")).toBe(false);
    expect(isInForce(span, "2024-05-21")).toBe(true);
    expect(isInForce(span, "2024-11-07")).toBe(true);
    expect(isInForce(span, "2024-11-08")).toBe(false);
  });

  test("should read a null end as open", () => {
    expect(isInForce({ validFrom: null, validTo: null }, "0001-01-01")).toBe(
      true
    );
    expect(
      isInForce({ validFrom: "2009-04-27", validTo: null }, "9999-12-31")
    ).toBe(true);
    expect(
      isInForce({ validFrom: null, validTo: "1999-12-31" }, "2000-01-01")
    ).toBe(false);
  });

  test("should refuse a malformed day, in the date or in the row", () => {
    expect(() => isInForce(span, "2024-02-30")).toThrow(
      new TypeError("isInForce: 2024-02-30 is not a day that exists")
    );
    expect(() =>
      isInForce({ validFrom: "2024-5-21", validTo: null }, "2024-06-01")
    ).toThrow(/^isInForce: expected a calendar day/);
    expect(() =>
      isInForce({ validFrom: null, validTo: "end" }, "2024-06-01")
    ).toThrow(TypeError);
  });

  test("should refuse a row that is not an object", () => {
    // @ts-expect-error a row is an object
    expect(() => isInForce(null, "2024-06-01")).toThrow(
      new TypeError(
        "isInForce: expected a row with validFrom and validTo, received null"
      )
    );
    // @ts-expect-error a row is an object
    expect(() => isInForce("2024", "2024-06-01")).toThrow(/received string$/);
  });
});
