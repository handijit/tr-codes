import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import WITHHOLDINGS from "../lib/modules/withholdings";

describe("WITHHOLDINGS", () => {
  test("should hold the partial withholdings 601 to 627 and the full ones 801 to 825", () => {
    expect(WITHHOLDINGS.map((row) => row.code)).toEqual([
      ...Array.from({ length: 27 }, (_, index) => String(601 + index)),
      ...Array.from({ length: 25 }, (_, index) => String(801 + index)),
    ]);
  });

  test("should give each share as a fraction in tenths, never a decimal", () => {
    for (const row of WITHHOLDINGS) {
      expect(row.denominator, row.code).toBe(10);
      expect(Number.isInteger(row.numerator), row.code).toBe(true);
      expect(row.numerator, row.code).toBeGreaterThanOrEqual(2);
      expect(row.numerator, row.code).toBeLessThanOrEqual(10);
    }
    for (const row of WITHHOLDINGS.filter((row) => row.code >= "801")) {
      expect(row.numerator, row.code).toBe(10);
    }
  });

  test("should keep GİB's names and shares as written", () => {
    expect(findCode(WITHHOLDINGS, "601")).toEqual({
      code: "601",
      name: "Yapim İşleri İle Bu İşlerle Birlikte İfa Edilen Mühendislik-Mimarlik Ve Etüt-Proje Hizmetleri",
      title:
        "Yapım işleri ve bu işlerle birlikte ifa edilen mühendislik, mimarlık ve etüt-proje hizmetleri",
      numerator: 4,
      denominator: 10,
      validFrom: null,
      validTo: null,
    });
    expect(findCode(WITHHOLDINGS, "603")).toMatchObject({
      numerator: 7,
      denominator: 10,
    });
    expect(findCode(WITHHOLDINGS, "624")?.numerator).toBe(2);
    expect(findCode(WITHHOLDINGS, "825")?.name).toBe(
      "Demir-Çelik Ürünlerinin Teslimi [KDVGUT-(I/C-2.1.3.3.8)]"
    );
  });

  test("should give each a readable title, one per name's meaning", () => {
    for (const { code, title } of WITHHOLDINGS)
      expect(title, code).toMatch(/^[A-ZÇĞİÖŞÜ][^[\]]+$/);
    expect(findCode(WITHHOLDINGS, "602")?.title).toBe(
      findCode(WITHHOLDINGS, "802")?.title
    );
  });

  test("should not list 650, which the code list does not name", () => {
    expect(findCode(WITHHOLDINGS, "650")).toBeNull();
  });
});
