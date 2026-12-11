import { describe, expect, test } from "vitest";

import CURRENCIES from "../lib/modules/currencies";
import findCode from "../lib/modules/find-code";

describe("CURRENCIES", () => {
  test("should hold ISO 4217 List One, one row per code, and the gram of fine gold", () => {
    expect(CURRENCIES).toHaveLength(179);
    expect(CURRENCIES.filter((row) => row.iso)).toHaveLength(178);
    expect(CURRENCIES.at(-1)).toEqual({
      code: "HAS-G",
      numericCode: null,
      minorUnit: 3,
      name: "Gram has altın",
      nameTr: "GRAM HAS ALTIN",
      iso: false,
      fund: false,
      validFrom: null,
      validTo: null,
    });
  });

  test("should write ISO's codes as three capitals with a three-digit numeric code", () => {
    for (const row of CURRENCIES.filter((row) => row.iso)) {
      expect(row.code).toMatch(/^[A-Z]{3}$/);
      expect(row.numericCode, row.code).toMatch(/^\d{3}$/);
    }
    const numeric = CURRENCIES.map((row) => row.numericCode);
    expect(new Set(numeric).size).toBe(numeric.length);
  });

  test("should carry ISO's minor units, and null where ISO says N.A.", () => {
    const minor = (code: string): number | null | undefined =>
      findCode(CURRENCIES, code)?.minorUnit;
    expect([minor("TRY"), minor("JPY"), minor("KWD"), minor("CLF")]).toEqual([
      2, 0, 3, 4,
    ]);
    expect(
      CURRENCIES.filter((row) => row.minorUnit === null).map((row) => row.code)
    ).toEqual([
      "XAG",
      "XAU",
      "XBA",
      "XBB",
      "XBC",
      "XBD",
      "XDR",
      "XPD",
      "XPT",
      "XSU",
      "XTS",
      "XUA",
      "XXX",
    ]);
  });

  test("should mark ISO's funds", () => {
    expect(CURRENCIES.filter((row) => row.fund).map((row) => row.code)).toEqual(
      ["BOV", "CHE", "CHW", "CLF", "COU", "MXV", "USN", "UYI", "UYW", "XAD"]
    );
  });

  test("should name in Turkish the Central Bank's 22 currencies, the lira from Law 5083", () => {
    expect(findCode(CURRENCIES, "TRY")).toMatchObject({
      numericCode: "949",
      name: "Turkish Lira",
      nameTr: "Türk Lirası",
    });
    expect(findCode(CURRENCIES, "USD")?.nameTr).toBe("ABD DOLARI");
    expect(findCode(CURRENCIES, "XDR")?.nameTr).toBe("ÖZEL ÇEKME HAKKI (SDR)");
    expect(findCode(CURRENCIES, "AFN")?.nameTr).toBeNull();
    expect(CURRENCIES.filter((row) => row.nameTr !== null)).toHaveLength(24);
  });
});
