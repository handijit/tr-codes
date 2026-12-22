import { describe, expect, test } from "vitest";

import { contractKey } from "../lib/helpers/contract-key.helper";
import findCode from "../lib/modules/find-code";
import isInForce from "../lib/modules/is-in-force";
import SOURCES from "../lib/modules/sources";
import TABLES from "../lib/modules/tables";
import {
  CALENDAR_DAY,
  digestOf,
  TABLE_DIGESTS,
  TABLE_ROWS,
} from "./support/tables";

const snakeCase = (field: string): string =>
  field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

describe("TABLES", () => {
  test("should declare one table per exported constant, in order", () => {
    expect(TABLES.map((table) => table.constant)).toEqual(
      Object.keys(TABLE_ROWS)
    );
    expect(TABLES.map((table) => table.name)).toEqual([
      "trcodes_unit",
      "trcodes_tax_type",
      "trcodes_tax_exemption",
      "trcodes_withholding",
      "trcodes_withholding_share",
      "trcodes_transport_mode",
      "trcodes_packaging_type",
      "trcodes_incoterm",
      "trcodes_country",
      "trcodes_payment_means",
      "trcodes_currency",
      "trcodes_district",
      "trcodes_fixed_holiday_rule",
      "trcodes_religious_holiday_rule",
      "trcodes_religious_holiday_date",
      "trcodes_scenario",
      "trcodes_statutory_deadline",
      "trcodes_statutory_limit",
    ]);
  });

  test("should count every table's rows", () => {
    expect(
      Object.fromEntries(TABLES.map((table) => [table.constant, table.rows]))
    ).toEqual({
      UNIT_CODES: 44,
      TAX_TYPES: 29,
      TAX_EXEMPTION_REASONS: 112,
      WITHHOLDINGS: 52,
      WITHHOLDING_SHARES: 64,
      TRANSPORT_MODES: 8,
      PACKAGING_TYPES: 27,
      INCOTERMS: 15,
      COUNTRIES: 254,
      PAYMENT_MEANS_CODES: 75,
      CURRENCIES: 179,
      DISTRICTS: 973,
      FIXED_HOLIDAY_RULES: 8,
      RELIGIOUS_HOLIDAY_RULES: 2,
      RELIGIOUS_HOLIDAY_DATES: 113,
      SCENARIOS: 16,
      STATUTORY_DEADLINES: 21,
      STATUTORY_LIMITS: 12,
    });
    for (const table of TABLES) {
      expect(TABLE_ROWS[table.constant], table.constant).toHaveLength(
        table.rows
      );
    }
  });

  test("should say where each table's codes come from", () => {
    const origins = Object.fromEntries(
      TABLES.map((table) => [table.constant, table.codeOrigin])
    );
    expect(origins).toMatchObject({
      DISTRICTS: "composite",
      RELIGIOUS_HOLIDAY_DATES: "composite",
      FIXED_HOLIDAY_RULES: "package",
      RELIGIOUS_HOLIDAY_RULES: "package",
      STATUTORY_DEADLINES: "package",
      STATUTORY_LIMITS: "package",
    });
    expect(
      TABLES.filter((table) => table.codeOrigin === "official")
    ).toHaveLength(12);
    for (const table of TABLES) expect(table.class).toBe("reference");
  });

  test("should declare every field of every row as a snake-case column", () => {
    for (const table of TABLES) {
      const rows = TABLE_ROWS[table.constant] ?? [];
      for (const row of rows) {
        expect(Object.keys(row).map(snakeCase).sort(), table.constant).toEqual(
          Object.keys(table.columns).sort()
        );
      }
    }
  });

  test("should hold in each column a value of its declared type", () => {
    const fits: Record<string, (value: unknown) => boolean> = {
      text: (value) => typeof value === "string",
      integer: (value) => Number.isSafeInteger(value),
      boolean: (value) => typeof value === "boolean",
      date: (value) => typeof value === "string" && CALENDAR_DAY.test(value),
    };
    for (const table of TABLES) {
      const rows = TABLE_ROWS[table.constant] ?? [];
      for (const [column, type] of Object.entries(table.columns)) {
        const field = column.replace(/_([a-z])/g, (_, letter: string) =>
          letter.toUpperCase()
        );
        for (const row of rows) {
          const value = (row as Record<string, unknown>)[field];
          expect(
            value === null || fits[type]?.(value),
            `${table.constant}.${field} = ${String(value)}`
          ).toBe(true);
        }
      }
    }
  });

  test("should declare the validity columns and every calendar-day column as dates", () => {
    for (const table of TABLES) {
      expect(table.columns.valid_from, table.name).toBe("date");
      expect(table.columns.valid_to, table.name).toBe("date");
    }
    const religious = TABLES.find(
      (table) => table.constant === "RELIGIOUS_HOLIDAY_DATES"
    );
    expect(religious?.columns.first_day).toBe("date");
  });

  test("should name only sources that exist, and every source should feed a table", () => {
    const ids = SOURCES.map((source) => source.id);
    const used = new Set(TABLES.flatMap((table) => table.sources));
    for (const id of used) expect(ids, id).toContain(id);
    expect([...used].sort()).toEqual([...ids].sort());
  });

  test("should keep every code unique by the contract key, and findCode should find it", () => {
    for (const table of TABLES) {
      const rows = TABLE_ROWS[table.constant] ?? [];
      const keys = rows.map((row) => contractKey(row.code));
      expect(new Set(keys).size, table.constant).toBe(rows.length);
      for (const row of rows) {
        expect(findCode(rows, row.code), row.code).toBe(row);
        expect(findCode(rows, ` ${row.code.toLowerCase()} `), row.code).toBe(
          row
        );
      }
    }
  });

  test("should date each row's validity as days, its start no later than its end", () => {
    for (const table of TABLES) {
      for (const row of TABLE_ROWS[table.constant] ?? []) {
        for (const day of [row.validFrom, row.validTo]) {
          if (day !== null) expect(day, row.code).toMatch(CALENDAR_DAY);
        }
        if (row.validFrom !== null && row.validTo !== null) {
          expect(row.validFrom <= row.validTo, row.code).toBe(true);
          expect(isInForce(row, row.validFrom)).toBe(true);
          expect(isInForce(row, row.validTo)).toBe(true);
        }
      }
    }
  });

  test("should pin every table's rows, field by field", () => {
    for (const table of TABLES) {
      expect(digestOf(TABLE_ROWS[table.constant]), table.constant).toBe(
        TABLE_DIGESTS[table.constant]
      );
    }
  });

  test("should freeze the tables, their rows and the declarations", () => {
    expect(Object.isFrozen(TABLES)).toBe(true);
    for (const table of TABLES) {
      expect(Object.isFrozen(table)).toBe(true);
      expect(Object.isFrozen(table.columns)).toBe(true);
      expect(Object.isFrozen(table.sources)).toBe(true);
      const rows = TABLE_ROWS[table.constant] ?? [];
      expect(Object.isFrozen(rows), table.constant).toBe(true);
      expect(
        rows.every((row) => Object.isFrozen(row)),
        table.constant
      ).toBe(true);
    }
  });
});
