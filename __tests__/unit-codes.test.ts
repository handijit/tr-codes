import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import UNIT_CODES from "../lib/modules/unit-codes";

describe("UNIT_CODES", () => {
  test("should hold GİB's 39 unit codes of section 1.5 in GİB's order, then the time units", () => {
    expect(UNIT_CODES.map((row) => row.code).join(" ")).toBe(
      "B32 C62 CCT PR D30 D40 GFI GRM GT CEN KPO MND 3I KFO KGM KHY KMA KNI KPH KSD KSH KUR D32 GWH MWH KWH KWT LPA LTR MTK DMK MTQ MTR NCL CTM SM3 R9 SET T3 HUR DAY MON ANN MIN"
    );
  });

  test("should find the hour of a labour line (HUR, the schematron's UnitCodeList)", () => {
    expect(findCode(UNIT_CODES, "HUR")?.name).toBe("SAAT");
    expect(findCode(UNIT_CODES, "day")?.name).toBe("GÜN");
  });

  test("should keep GİB's names word for word, in GİB's capitals", () => {
    expect(findCode(UNIT_CODES, "C62")).toEqual({
      code: "C62",
      name: "ADET(UNIT)",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(UNIT_CODES, "kgm")?.name).toBe("KİLOGRAM");
    expect(findCode(UNIT_CODES, "LTR")?.name).toBe("LİTRE");
    expect(findCode(UNIT_CODES, "MTK")?.name).toBe("METRE KARE");
    expect(findCode(UNIT_CODES, "KWH")?.name).toBe("KİLOWATT SAAT");
  });

  test("should date no code: GİB's list states no validity", () => {
    expect(
      UNIT_CODES.every((row) => row.validFrom === null && row.validTo === null)
    ).toBe(true);
  });

  test("should find nothing for a code GİB does not list", () => {
    expect(findCode(UNIT_CODES, "XYZ")).toBeNull();
    expect(findCode(UNIT_CODES, "")).toBeNull();
  });
});
