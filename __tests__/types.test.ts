import { describe, expect, expectTypeOf, test } from "vitest";

import type {
  AcceptedWithholdingShare,
  BusinessDayOptions,
  CalendarDate,
  CodeOrigin,
  Country,
  Currency,
  District,
  ELedgerBook,
  ELedgerDeadline,
  ELedgerDeadlineOptions,
  Holiday,
  HolidayCode,
  ReferenceColumnType,
  ReferenceRow,
  Scenario,
  StatutoryDeadline,
  StatutoryLimit,
  TableInfo,
  UnitCode,
  Validity,
  Weekday,
} from "../lib/index";
import {
  COUNTRIES,
  DISTRICTS,
  eLedgerDeadline,
  eLedgerDeadlines,
  findCode,
  findDistrict,
  getCurrency,
  holidaysOn,
  isCurrencyCode,
  isInForce,
  listHolidays,
  rollToBusinessDay,
  SCENARIOS,
  STATUTORY_DEADLINES,
  STATUTORY_LIMITS,
  TABLES,
  UNIT_CODES,
  WITHHOLDING_SHARES,
  withholdingSharesOf,
} from "../lib/index";

describe("type surface", () => {
  test("should type each table as read-only rows of its kind, every row a reference row", () => {
    expectTypeOf(UNIT_CODES).toEqualTypeOf<readonly UnitCode[]>();
    expectTypeOf(COUNTRIES).toEqualTypeOf<readonly Country[]>();
    expectTypeOf(DISTRICTS).toEqualTypeOf<readonly District[]>();
    expectTypeOf(SCENARIOS).toEqualTypeOf<readonly Scenario[]>();
    expectTypeOf(STATUTORY_DEADLINES).toEqualTypeOf<
      readonly StatutoryDeadline[]
    >();
    expectTypeOf(STATUTORY_LIMITS).toEqualTypeOf<readonly StatutoryLimit[]>();
    expectTypeOf(WITHHOLDING_SHARES).toEqualTypeOf<
      readonly AcceptedWithholdingShare[]
    >();
    expectTypeOf<District>().toExtend<ReferenceRow>();
    expectTypeOf<Currency["minorUnit"]>().toEqualTypeOf<number | null>();
    expectTypeOf<
      ReferenceRow["validFrom"]
    >().toEqualTypeOf<CalendarDate | null>();
    expect(UNIT_CODES.length).toBeGreaterThan(0);
  });

  test("should give findCode the row type of the table it searches", () => {
    expectTypeOf(findCode(UNIT_CODES, "C62")).toEqualTypeOf<UnitCode | null>();
    expectTypeOf(
      findCode(DISTRICTS, "01-SEYHAN")
    ).toEqualTypeOf<District | null>();
    expectTypeOf(getCurrency("TRY")).toEqualTypeOf<Currency | null>();
    expectTypeOf(findDistrict(1, "Seyhan")).toEqualTypeOf<District | null>();
    // @ts-expect-error a table holds reference rows
    expect(() => findCode([{ name: "x" }], "x")).toThrow(TypeError);
  });

  test("should type the calendar", () => {
    expectTypeOf(listHolidays(2026)).toEqualTypeOf<Holiday[]>();
    expectTypeOf(holidaysOn("2026-01-01")).toEqualTypeOf<Holiday[]>();
    expectTypeOf<Holiday["code"]>().toEqualTypeOf<HolidayCode>();
    expectTypeOf<BusinessDayOptions["weekend"]>().toEqualTypeOf<
      readonly Weekday[] | undefined
    >();
    expectTypeOf(rollToBusinessDay)
      .parameter(1)
      .toEqualTypeOf<"forward" | "backward" | undefined>();
    expect(() =>
      // @ts-expect-error 7 is no weekday
      rollToBusinessDay("2026-11-14", "forward", { weekend: [7] })
    ).toThrow(TypeError);
  });

  test("should type the deadlines", () => {
    expectTypeOf(
      eLedgerDeadline("2026-01", { taxpayer: "income" })
    ).toEqualTypeOf<ELedgerDeadline>();
    expectTypeOf(
      eLedgerDeadlines(
        { from: "2026-01-01", to: "2026-12-31" },
        { taxpayer: "income" }
      )
    ).toEqualTypeOf<ELedgerDeadline[]>();
    expectTypeOf<ELedgerBook>().toEqualTypeOf<
      "ledger" | "inventory_opening" | "inventory_closing"
    >();
    expectTypeOf<ELedgerDeadlineOptions["taxpayer"]>().toEqualTypeOf<
      "income" | "corporate"
    >();
    // @ts-expect-error the taxpayer is required
    expect(() => eLedgerDeadline("2026-01", {})).toThrow(TypeError);
  });

  test("should type the rest of the surface", () => {
    expectTypeOf(withholdingSharesOf("601")).toEqualTypeOf<
      readonly AcceptedWithholdingShare[]
    >();
    expectTypeOf(isInForce).parameter(0).toEqualTypeOf<Validity>();
    expectTypeOf<TableInfo["codeOrigin"]>().toEqualTypeOf<CodeOrigin>();
    expectTypeOf<TableInfo["columns"]>().toEqualTypeOf<
      Readonly<Record<string, ReferenceColumnType>>
    >();
    expectTypeOf(TABLES).toEqualTypeOf<readonly TableInfo[]>();
    const value: unknown = "TRY";
    if (isCurrencyCode(value)) expectTypeOf(value).toEqualTypeOf<string>();
  });
});
