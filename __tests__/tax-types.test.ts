import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import TAX_TYPES from "../lib/modules/tax-types";

describe("TAX_TYPES", () => {
  test("should hold GİB's 29 tax codes of section 1.9 and 0059, four digits each", () => {
    expect(TAX_TYPES).toHaveLength(30);
    for (const row of TAX_TYPES) expect(row.code).toMatch(/^\d{4}$/);
    expect(TAX_TYPES.map((row) => row.code).slice(0, 6)).toEqual([
      "0003",
      "0011",
      "0015",
      "0021",
      "0022",
      "0059",
    ]);
  });

  test("should carry GİB's name and abbreviation", () => {
    expect(findCode(TAX_TYPES, "0015")).toEqual({
      code: "0015",
      name: "Gerçek Usulde Katma Değer Vergisi",
      shortName: "KDV GERCEK",
      title: "KDV",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(TAX_TYPES, "0003")?.shortName).toBe("GV STOPAJI");
    expect(findCode(TAX_TYPES, "9944")?.shortName).toBe("BEL.ÖD.HAL RÜSUM");
  });

  test("should have the accommodation tax from the day it is taken", () => {
    const row = findCode(TAX_TYPES, "0059");
    expect(row).toMatchObject({ name: "Konaklama Vergisi", validTo: null });
    expect(row?.validFrom).toBe("2023-01-01");
  });

  test("should give each a readable title of its own", () => {
    for (const { code, title } of TAX_TYPES)
      expect(title, code).toMatch(/^[A-ZÇĞİÖŞÜ][^[\]]+$/);
    expect(new Set(TAX_TYPES.map((row) => row.title)).size).toBe(30);
  });

  test("should keep the code's leading zeros: 15 is not 0015", () => {
    expect(findCode(TAX_TYPES, "15")).toBeNull();
  });
});
