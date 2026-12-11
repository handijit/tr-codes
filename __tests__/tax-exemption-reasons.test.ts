import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import TAX_EXEMPTION_REASONS from "../lib/modules/tax-exemption-reasons";
import WITHHOLDINGS from "../lib/modules/withholdings";

describe("TAX_EXEMPTION_REASONS", () => {
  test("should tag every row with the list of section 1.8 it comes from", () => {
    const groups: Record<string, number> = {};
    for (const row of TAX_EXEMPTION_REASONS) {
      groups[row.group] = (groups[row.group] ?? 0) + 1;
    }
    expect(groups).toEqual({
      partial: 39,
      full: 46,
      other: 1,
      special_consumption: 9,
      accommodation: 1,
      special_base: 12,
      registered_export: 4,
    });
  });

  test("should keep GİB's names word for word", () => {
    expect(findCode(TAX_EXEMPTION_REASONS, "301")).toEqual({
      code: "301",
      group: "full",
      name: "11/1-a Mal İhracatı",
      note: null,
      validFrom: null,
      validTo: null,
    });
    expect(findCode(TAX_EXEMPTION_REASONS, "201")?.name).toBe(
      "17/1 Kültür ve Eğitim Amacı Taşıyan İşlemler"
    );
    expect(findCode(TAX_EXEMPTION_REASONS, "701")).toMatchObject({
      group: "registered_export",
      name: "3065 s. KDV Kanununun 11/1-c md. Kapsamındaki İhraç Kayıtlı Satış",
    });
  });

  test("should keep GİB's three footnotes, on 351, 555 and 151 only", () => {
    expect(
      TAX_EXEMPTION_REASONS.filter((row) => row.note !== null).map(
        (row) => row.code
      )
    ).toEqual(["351", "555", "151"]);
    expect(findCode(TAX_EXEMPTION_REASONS, "555")).toMatchObject({
      group: "other",
      name: "KDV Oran Kontrolüne Tabi Olmayan Satışlar",
    });
    expect(findCode(TAX_EXEMPTION_REASONS, "351")?.note).toMatch(
      /^1 no\.lu kdv beyannamesinin doldurulmasına ilişkin açıklamalar/
    );
  });

  test("should keep the special bases 801 to 812 apart from the withholding codes of the same number", () => {
    const special = TAX_EXEMPTION_REASONS.filter(
      (row) => row.group === "special_base"
    );
    expect(special.map((row) => row.code)).toEqual(
      Array.from({ length: 12 }, (_, index) => String(801 + index))
    );
    expect(findCode(TAX_EXEMPTION_REASONS, "801")?.name).toBe(
      "Milli Piyango, Spor Toto vb. Oyunlar"
    );
    expect(findCode(WITHHOLDINGS, "801")?.name).not.toBe(
      findCode(TAX_EXEMPTION_REASONS, "801")?.name
    );
  });
});
