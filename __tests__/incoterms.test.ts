import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import INCOTERMS from "../lib/modules/incoterms";

describe("INCOTERMS", () => {
  test("should hold GİB's 15 delivery terms of section 1.14, the withdrawn 2000 terms included", () => {
    expect(INCOTERMS.map((row) => row.code)).toEqual([
      "CFR",
      "CIF",
      "CIP",
      "CPT",
      "DAF",
      "DAP",
      "DPU",
      "DDP",
      "DDU",
      "DEQ",
      "DES",
      "EXW",
      "FAS",
      "FCA",
      "FOB",
    ]);
  });

  test("should name each in Turkish and English, as GİB does", () => {
    expect(findCode(INCOTERMS, "exw")?.name).toBe(
      "İşyerinde Teslim / Ex Works"
    );
    expect(findCode(INCOTERMS, "FOB")?.name).toBe(
      "Gemide Masrafsız / Free On Board"
    );
    expect(findCode(INCOTERMS, "DDP")?.name).toBe(
      "Gümrük Vergileri Ödenmiş Olarak / Delivered Duty Paid"
    );
    // GİB's spacing as written: "Teslim/ Delivered at Place Unloaded".
    expect(findCode(INCOTERMS, "DPU")?.name).toBe(
      "Belirlenmiş Yerde Boşaltılmış Olarak Teslim/ Delivered at Place Unloaded"
    );
    for (const row of INCOTERMS) expect(row.name, row.code).toContain("/");
  });
});
