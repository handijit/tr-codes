// Every example of the README, as written there: a README example that does not run is a bug.
import { describe, expect, test } from "vitest";

import {
  addBusinessDays,
  CODES_VERSION,
  compareCodesVersion,
  DISTRICTS,
  eLedgerDeadline,
  findCode,
  findDistrict,
  HOLIDAY_COVERAGE,
  holidaysOn,
  invoiceResponseDeadline,
  isBusinessDay,
  isCurrencyCode,
  minorUnitOf,
  RELIGIOUS_HOLIDAY_DATES,
  rollToBusinessDay,
  TAX_EXEMPTION_REASONS,
  UNIT_CODES,
  withholdingSharesOf,
  WITHHOLDINGS,
} from "../lib/index";

describe("README", () => {
  test("quick start", () => {
    expect(findCode(UNIT_CODES, "C62")?.name).toBe("ADET(UNIT)");
    expect(findCode(TAX_EXEMPTION_REASONS, "301")?.name).toBe(
      "11/1-a Mal İhracatı"
    );
    expect(findCode(WITHHOLDINGS, "603")).toMatchObject({
      numerator: 7,
      denominator: 10,
    });
    expect(rollToBusinessDay("2027-03-10")).toBe("2027-03-12");
  });

  test("lookups", () => {
    for (const code of ["34-şile", "34-ŞİLE", "34-sile"]) {
      expect(findCode(DISTRICTS, code)?.code).toBe("34-ŞİLE");
    }
    for (const code of ["55-19  mayıs", "55-19\tmayıs", "55-19 mayıs"]) {
      expect(findCode(DISTRICTS, code)?.code).toBe("55-19 MAYIS");
    }
    expect(
      findCode([{ code: "क़", validFrom: null, validTo: null }], "क")
    ).toBeNull();
    expect(withholdingSharesOf("601").map((row) => row.numerator)).toEqual([
      3, 4,
    ]);
    expect(
      withholdingSharesOf("650")
        .map((row) => row.numerator)
        .sort((a, b) => a - b)
    ).toEqual([2, 3, 5, 7, 9]);
  });

  test("currencies and districts", () => {
    expect(findCode(DISTRICTS, "34-KADIKÖY")?.code).toBe("34-KADIKÖY");
    expect([
      minorUnitOf("TRY"),
      minorUnitOf("JPY"),
      minorUnitOf("KWD"),
      minorUnitOf("HAS-G"),
    ]).toEqual([2, 0, 3, 3]);
    expect(isCurrencyCode("usd")).toBe(false);
    expect(findDistrict(2, "Merkez")?.code).toBe("02-MERKEZ");
    expect(findDistrict(1, "cukurova")?.name).toBe("ÇUKUROVA");
    expect(findDistrict(55, "19  mayıs")?.name).toBe("19 MAYIS");
  });

  test("holidays and business days", () => {
    expect(holidaysOn("2022-05-01").map((h) => h.code)).toEqual([
      "labour",
      "ramazan",
    ]);
    expect(isBusinessDay("2027-03-08")).toBe(true);
    expect(isBusinessDay("2027-03-08", { halfDays: "holiday" })).toBe(false);
    expect(addBusinessDays("2027-03-05", 2)).toBe("2027-03-12");
    expect(isBusinessDay("2027-03-13", { weekend: [0] })).toBe(true);
    expect(HOLIDAY_COVERAGE).toEqual({ from: "1981-03-19", to: "2035-12-31" });
    expect(
      RELIGIOUS_HOLIDAY_DATES.some((row) => row.code === "ramazan-2027-03-09")
    ).toBe(true);
    expect(
      RELIGIOUS_HOLIDAY_DATES.some((row) => row.code === "kurban-2027-05-16")
    ).toBe(true);
  });

  test("statutory deadlines", () => {
    expect(invoiceResponseDeadline("2026-11-14")).toBe("2026-11-22");
    expect(eLedgerDeadline("2026-02", { taxpayer: "corporate" }).lastDay).toBe(
      "2026-06-15"
    );
    expect(eLedgerDeadline("2026-02", { taxpayer: "income" }).lastDay).toBe(
      "2026-06-10"
    );
  });

  test("versioning the tables", () => {
    expect(CODES_VERSION).toBe("2026.11.4");
    expect(compareCodesVersion("2026.11", CODES_VERSION)).toBeLessThan(0);
  });
});
