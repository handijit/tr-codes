import { describe, expect, test } from "vitest";

import DISTRICTS from "../lib/modules/districts";
import isMetropolitanProvince from "../lib/modules/is-metropolitan-province";

describe("DISTRICTS", () => {
  test("should hold the 973 districts of the inventory's selector for all 81 provinces", () => {
    expect(DISTRICTS).toHaveLength(973);
    expect(new Set(DISTRICTS.map((row) => row.provinceCode)).size).toBe(81);
    const codes = DISTRICTS.map((row) => row.provinceCode);
    expect(codes).toEqual([...codes].sort((a, b) => a - b));
  });

  test("should code a district by its two-digit plate code and the Ministry's name", () => {
    expect(DISTRICTS[0]).toEqual({
      code: "01-ALADAĞ",
      provinceCode: 1,
      name: "ALADAĞ",
      validFrom: null,
      validTo: null,
    });
    for (const row of DISTRICTS) {
      expect(row.code).toBe(
        `${String(row.provinceCode).padStart(2, "0")}-${row.name}`
      );
    }
  });

  test("should count 519 districts in the 30 metropolitan provinces and 403 plus 51 central ones elsewhere", () => {
    const metropolitan = DISTRICTS.filter((row) =>
      isMetropolitanProvince(row.provinceCode)
    );
    expect(metropolitan).toHaveLength(519);
    expect(metropolitan.some((row) => row.name === "MERKEZ")).toBe(false);
    const others = DISTRICTS.filter(
      (row) => !isMetropolitanProvince(row.provinceCode)
    );
    expect(others).toHaveLength(454);
    const central = others.filter((row) => row.name === "MERKEZ");
    expect(central).toHaveLength(51);
    expect(new Set(central.map((row) => row.provinceCode)).size).toBe(51);
  });

  test("should write names in the Ministry's capitals, 19 MAYIS the one with a space", () => {
    for (const row of DISTRICTS) {
      expect(row.name).toBe(row.name.toLocaleUpperCase("tr"));
    }
    expect(
      DISTRICTS.filter((row) => /\s/.test(row.name)).map((row) => row.code)
    ).toEqual(["55-19 MAYIS"]);
  });
});
