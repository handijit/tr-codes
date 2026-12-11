import { describe, expect, test } from "vitest";

import listDistricts from "../lib/modules/list-districts";

describe("listDistricts", () => {
  test("should list a province's districts in the Ministry's order", () => {
    expect(listDistricts(77).map((row) => row.name)).toEqual([
      "ALTINOVA",
      "ARMUTLU",
      "ÇINARCIK",
      "ÇİFTLİKKÖY",
      "MERKEZ",
      "TERMAL",
    ]);
    expect(listDistricts(34)).toHaveLength(39);
    expect(listDistricts(6)).toHaveLength(25);
    expect(listDistricts(35)).toHaveLength(30);
  });

  test("should take the plate code as a number or as text", () => {
    expect(listDistricts("06")).toEqual(listDistricts(6));
    expect(listDistricts(" 81 ")).toEqual(listDistricts(81));
    expect(listDistricts("1")).toHaveLength(15);
  });

  test("should give an empty list for a code that names no province", () => {
    for (const code of [0, 82, -1, 6.5, Number.NaN, "", "6.0", "006", "abc"]) {
      expect(listDistricts(code), String(code)).toEqual([]);
    }
  });

  test("should hand out a new list each call, of the shared frozen rows", () => {
    const first = listDistricts(2);
    expect(listDistricts(2)).not.toBe(first);
    expect(Object.isFrozen(first[0])).toBe(true);
  });

  test("should refuse a plate code that is neither a number nor text", () => {
    // @ts-expect-error a plate code is a number or text
    expect(() => listDistricts(null)).toThrow(
      new TypeError(
        "listDistricts: expected a plate code as a number or a string, received null"
      )
    );
    // @ts-expect-error a plate code is a number or text
    expect(() => listDistricts([6])).toThrow(/received object$/);
  });
});
