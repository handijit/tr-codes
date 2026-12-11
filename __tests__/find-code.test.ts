import { describe, expect, test } from "vitest";

import DISTRICTS from "../lib/modules/districts";
import findCode from "../lib/modules/find-code";
import FIXED_HOLIDAY_RULES from "../lib/modules/fixed-holiday-rules";
import UNIT_CODES from "../lib/modules/unit-codes";
import type { ReferenceRow } from "../lib/types";

const row = (code: string): ReferenceRow => ({
  code,
  validFrom: null,
  validTo: null,
});

describe("findCode", () => {
  test("should find a row by its code, whatever its case and surrounding space", () => {
    expect(findCode(UNIT_CODES, "C62")?.name).toBe("ADET(UNIT)");
    expect(findCode(UNIT_CODES, "c62 ")?.name).toBe("ADET(UNIT)");
    expect(findCode(FIXED_HOLIDAY_RULES, "REPUBLIC")?.code).toBe("republic");
  });

  test("should fold Turkish letters both ways", () => {
    expect(findCode(DISTRICTS, "34-şile")?.code).toBe("34-ŞİLE");
    expect(findCode(DISTRICTS, "34-sile")?.code).toBe("34-ŞİLE");
    expect(findCode(DISTRICTS, "01-imamoğlu")?.code).toBe("01-İMAMOĞLU");
    expect(findCode(DISTRICTS, "01-IMAMOGLU")?.code).toBe("01-İMAMOĞLU");
  });

  test("should make every run of inner space one space, a tab and a no-break space included", () => {
    for (const code of [
      "55-19  MAYIS",
      "55-19\tmayıs",
      "55-19 Mayıs",
      " 55-19 mayis ",
    ]) {
      expect(findCode(DISTRICTS, code)?.code, JSON.stringify(code)).toBe(
        "55-19 MAYIS"
      );
    }
  });

  test("should find decomposed letters and ß as their key", () => {
    expect(findCode(DISTRICTS, "34-ŞILE")?.code).toBe("34-ŞİLE");
    expect(findCode([row("STRASSE")], "straße")?.code).toBe("STRASSE");
  });

  test("should give null for a code no row has", () => {
    expect(findCode(UNIT_CODES, "C63")).toBeNull();
    expect(findCode([], "C62")).toBeNull();
  });

  test("should search a table that can still change afresh on every call", () => {
    const table = [row("A1")];
    expect(findCode(table, "a1")).toBe(table[0]);
    table.push(row("B2"));
    expect(findCode(table, "b2")).toBe(table[1]);
    // Frozen rows in an array of the caller's own: still searched afresh.
    const mine = DISTRICTS.filter((district) => district.provinceCode === 77);
    expect(findCode(mine, "77-termal")?.name).toBe("TERMAL");
    mine.push(...DISTRICTS.filter((district) => district.provinceCode === 81));
    expect(findCode(mine, "81-yigilca")?.name).toBe("YIĞILCA");
  });

  test("should index a frozen table of frozen rows once, the first row of a key winning", () => {
    const first = Object.freeze(row("x-1"));
    const table = Object.freeze([first, Object.freeze(row("X-1"))]);
    expect(findCode(table, "X-1")).toBe(first);
    expect(findCode(table, "x-1")).toBe(first);
    expect(findCode(table, "y")).toBeNull();
  });

  test("should search a frozen table whose rows can change row by row", () => {
    const loose = row("Q");
    const table = Object.freeze([loose]);
    expect(findCode(table, "q")).toBe(loose);
    (loose as { code: string }).code = "R";
    expect(findCode(table, "r")).toBe(loose);
  });

  test("should refuse a code that is not text and a table that is not an array", () => {
    // @ts-expect-error a code is text
    expect(() => findCode(UNIT_CODES, 62)).toThrow(
      new TypeError("findCode: expected the code as a string, received number")
    );
    // @ts-expect-error a table is an array of rows
    expect(() => findCode(null, "C62")).toThrow(
      new TypeError(
        "findCode: expected the table as an array of rows, received null"
      )
    );
  });

  test("should keep its row type", () => {
    const unit = findCode(UNIT_CODES, "C62");
    expect(unit?.name.length).toBe(10);
  });
});
