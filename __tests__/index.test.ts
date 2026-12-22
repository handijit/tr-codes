import { describe, expect, test } from "vitest";

import * as api from "../lib/index";

const EXPECTED_FUNCTIONS = [
  "addBusinessDays",
  "compareCodesVersion",
  "countBusinessDays",
  "eLedgerDeadline",
  "eLedgerDeadlines",
  "findCode",
  "findDistrict",
  "getCurrency",
  "holidaysOn",
  "invoiceResponseDeadline",
  "isBusinessDay",
  "isCurrencyCode",
  "isHoliday",
  "isInForce",
  "isMetropolitanProvince",
  "listDistricts",
  "listHolidays",
  "currencyLabelOf",
  "minorUnitOf",
  "nextBusinessDay",
  "previousBusinessDay",
  "rollToBusinessDay",
  "withholdingSharesOf",
] as const;

const EXPECTED_TABLES = [
  "COUNTRIES",
  "CURRENCIES",
  "DISTRICTS",
  "FIXED_HOLIDAY_RULES",
  "INCOTERMS",
  "PACKAGING_TYPES",
  "PAYMENT_MEANS_CODES",
  "RELIGIOUS_HOLIDAY_DATES",
  "RELIGIOUS_HOLIDAY_RULES",
  "SCENARIOS",
  "SOURCES",
  "STATUTORY_DEADLINES",
  "STATUTORY_LIMITS",
  "TABLES",
  "TAX_EXEMPTION_REASONS",
  "TAX_TYPES",
  "TRANSPORT_MODES",
  "UNIT_CODES",
  "WITHHOLDING_SHARES",
  "WITHHOLDINGS",
] as const;

const EXPECTED_VALUES = ["CODES_VERSION", "HOLIDAY_COVERAGE"] as const;

describe("public entry point", () => {
  test("should expose exactly the documented surface", () => {
    expect(Object.keys(api).sort()).toEqual(
      [...EXPECTED_FUNCTIONS, ...EXPECTED_TABLES, ...EXPECTED_VALUES].sort()
    );
  });

  test("should expose every function as a function and every table as a frozen array", () => {
    for (const name of EXPECTED_FUNCTIONS)
      expect(typeof api[name], name).toBe("function");
    for (const name of EXPECTED_TABLES) {
      expect(Array.isArray(api[name]), name).toBe(true);
      expect(Object.isFrozen(api[name]), name).toBe(true);
    }
  });

  test("should keep the internal helpers and data off the surface", () => {
    for (const name of [
      "contractKey",
      "plateOf",
      "DISTRICT_NAMES",
      "METROPOLITAN_CODES",
      "LAW_2429_IN_FORCE",
      "parseDay",
    ]) {
      expect(name in api, name).toBe(false);
    }
  });

  test("should work through the barrel", () => {
    expect(api.findCode(api.UNIT_CODES, "c62")?.name).toBe("ADET(UNIT)");
    expect(api.rollToBusinessDay("2027-03-10")).toBe("2027-03-12");
    expect(
      api.eLedgerDeadline("2026-02", { taxpayer: "corporate" }).lastDay
    ).toBe("2026-06-15");
    expect(api.TABLES).toHaveLength(18);
    expect(api.CODES_VERSION).toBe("2026.12.3");
    expect(api.HOLIDAY_COVERAGE.to).toBe("2035-12-31");
  });
});
