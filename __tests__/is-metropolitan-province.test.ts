import { describe, expect, test } from "vitest";

import isMetropolitanProvince from "../lib/modules/is-metropolitan-province";

const METROPOLITAN = [
  1, 6, 7, 9, 10, 16, 20, 21, 25, 26, 27, 31, 33, 34, 35, 38, 41, 42, 44, 45,
  46, 47, 48, 52, 54, 55, 59, 61, 63, 65,
];

describe("isMetropolitanProvince", () => {
  test("should name the 30 provinces with a metropolitan municipality", () => {
    expect(
      Array.from({ length: 81 }, (_, index) => index + 1).filter((plate) =>
        isMetropolitanProvince(plate)
      )
    ).toEqual(METROPOLITAN);
  });

  test("should take the plate code as text too", () => {
    expect(isMetropolitanProvince("34")).toBe(true);
    expect(isMetropolitanProvince("06")).toBe(true);
    expect(isMetropolitanProvince("02")).toBe(false);
  });

  test("should say no for a code that names no province", () => {
    for (const code of [0, 82, 34.5, "", "x"]) {
      expect(isMetropolitanProvince(code), String(code)).toBe(false);
    }
  });

  test("should refuse a plate code that is neither a number nor text", () => {
    // @ts-expect-error a plate code is a number or text
    expect(() => isMetropolitanProvince(true)).toThrow(
      new TypeError(
        "isMetropolitanProvince: expected a plate code as a number or a string, received boolean"
      )
    );
  });
});
