import { describe, expect, test } from "vitest";

import COUNTRIES from "../lib/modules/countries";
import findCode from "../lib/modules/find-code";

describe("COUNTRIES", () => {
  test("should hold the schematron's 254 codes in its order", () => {
    expect(COUNTRIES).toHaveLength(254);
    expect(COUNTRIES.slice(0, 3).map((row) => row.code)).toEqual([
      "AF",
      "AX",
      "AL",
    ]);
    expect(COUNTRIES.slice(-3).map((row) => row.code)).toEqual([
      "ZZ",
      "XZ",
      "SS",
    ]);
  });

  test("should name a code as M49 names the same ISO alpha-2 code, in English", () => {
    expect(findCode(COUNTRIES, "tr")).toEqual({
      code: "TR",
      name: "Türkiye",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(COUNTRIES, "DE")?.name).toBe("Germany");
    expect(findCode(COUNTRIES, "GB")?.name).toBe(
      "United Kingdom of Great Britain and Northern Ireland"
    );
    expect(findCode(COUNTRIES, "CY")?.name).toBe("Cyprus");
  });

  test("should leave the name null for the six codes M49 does not list", () => {
    expect(
      COUNTRIES.filter((row) => row.name === null).map((row) => row.code)
    ).toEqual(["AN", "TW", "CTR", "XK", "ZZ", "XZ"]);
  });

  test("should write ISO codes as two capitals and GİB's own as up to three", () => {
    for (const row of COUNTRIES) expect(row.code).toMatch(/^[A-Z]{2,3}$/);
    expect(
      COUNTRIES.filter((row) => row.code.length === 3).map((row) => row.code)
    ).toEqual(["CTR"]);
  });
});
