import { describe, expect, test } from "vitest";

import eLedgerDeadlines from "../lib/modules/e-ledger-deadlines";
import type { ELedgerDeadlineOptions } from "../lib/types";

const CORPORATE: ELedgerDeadlineOptions = { taxpayer: "corporate" };
const INCOME: ELedgerDeadlineOptions = { taxpayer: "income" };
// A taxpayer who keeps the inventory book as e-Defter too (optional, Sıra No: 6 article 3).
const CORPORATE_INVENTORY = { ...CORPORATE, inventoryBook: true };
const INCOME_INVENTORY = { ...INCOME, inventoryBook: true };

describe("eLedgerDeadlines", () => {
  test("should list the deadlines of a month, books and inventory, in order", () => {
    expect(
      eLedgerDeadlines(
        { from: "2026-05-01", to: "2026-05-31" },
        CORPORATE_INVENTORY
      ).map((deadline) => [deadline.period, deadline.span, deadline.lastDay])
    ).toEqual([
      ["2025-12", "final_month", "2026-05-14"],
      ["2025-12", "inventory_closing", "2026-05-14"],
      ["2026-01", "month", "2026-05-14"],
      ["2026-01", "inventory_opening", "2026-05-14"],
    ]);
  });

  test("should place a deadline by its last day, after a move off a day off", () => {
    expect(
      eLedgerDeadlines({ from: "2026-06-15", to: "2026-06-15" }, CORPORATE)
    ).toEqual([
      {
        period: "2026-02",
        span: "month",
        statutoryDay: "2026-06-14",
        lastDay: "2026-06-15",
        rule: "eledger-s5-corporate-month",
      },
    ]);
    // The rule day 2026-06-14 is in range, its last day is not.
    expect(
      eLedgerDeadlines({ from: "2026-06-14", to: "2026-06-14" }, CORPORATE)
    ).toEqual([]);
    expect(
      eLedgerDeadlines(
        { from: "2026-05-11", to: "2026-06-30" },
        INCOME_INVENTORY
      ).map((deadline) => [deadline.period, deadline.span, deadline.lastDay])
    ).toEqual([
      ["2026-01", "month", "2026-05-11"],
      ["2026-01", "inventory_opening", "2026-05-11"],
      ["2026-02", "month", "2026-06-10"],
    ]);
  });

  test("should list the three months of a quarter under quarterly upload", () => {
    expect(
      eLedgerDeadlines(
        { from: "2026-06-01", to: "2026-06-30" },
        { taxpayer: "corporate", upload: "quarterly" }
      ).map((deadline) => deadline.period)
    ).toEqual(["2026-01", "2026-02", "2026-03"]);
  });

  test("should list a whole year: twelve months and the two inventory files", () => {
    const year = eLedgerDeadlines(
      { from: "2027-01-01", to: "2027-12-31" },
      CORPORATE_INVENTORY
    );
    expect(year).toHaveLength(14);
    expect(year.map((deadline) => deadline.lastDay)).toEqual(
      [...year.map((deadline) => deadline.lastDay)].sort()
    );
  });

  test("should leave the inventory book out unless the taxpayer keeps it as e-Defter", () => {
    const range = { from: "2026-05-01", to: "2026-05-31" };
    const spans = (options: Parameters<typeof eLedgerDeadlines>[1]): string[] =>
      eLedgerDeadlines(range, options).map((deadline) => deadline.span);
    expect(spans(CORPORATE)).toEqual(["final_month", "month"]);
    expect(spans({ ...CORPORATE, inventoryBook: false })).toEqual([
      "final_month",
      "month",
    ]);
    expect(
      eLedgerDeadlines({ from: "2027-01-01", to: "2027-12-31" }, CORPORATE)
    ).toHaveLength(12);
    expect(() =>
      // @ts-expect-error a boolean
      eLedgerDeadlines(range, { ...CORPORATE, inventoryBook: "yes" })
    ).toThrow(
      new TypeError(
        "eLedgerDeadlines: inventoryBook must be true or false, received string"
      )
    );
  });

  test("should answer an empty list for a range in year 1, where no rule governs", () => {
    expect(
      eLedgerDeadlines(
        { from: "0001-01-01", to: "0001-12-31" },
        CORPORATE_INVENTORY
      )
    ).toEqual([]);
  });

  test("should give the deadlines of the coverage's last days and refuse a later one", () => {
    expect(
      eLedgerDeadlines({ from: "2035-12-01", to: "2035-12-31" }, CORPORATE).map(
        (deadline) => [deadline.period, deadline.lastDay]
      )
    ).toEqual([["2035-08", "2035-12-14"]]);
    expect(() =>
      eLedgerDeadlines({ from: "2036-01-01", to: "2036-01-31" }, CORPORATE)
    ).toThrow(
      new RangeError(
        "eLedgerDeadlines: 2036-01-14 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
  });

  test("should hand out frozen deadlines", () => {
    const [first] = eLedgerDeadlines(
      { from: "2026-05-01", to: "2026-05-31" },
      CORPORATE
    );
    expect(Object.isFrozen(first)).toBe(true);
  });

  test("should leave out the months no rule governs", () => {
    expect(
      eLedgerDeadlines({ from: "2019-01-01", to: "2019-10-31" }, CORPORATE).map(
        (deadline) => deadline.period
      )
    ).toEqual(["2019-07"]);
  });

  test("should refuse a malformed range", () => {
    expect(() =>
      eLedgerDeadlines({ from: "2026-06-30", to: "2026-06-01" }, CORPORATE)
    ).toThrow(
      new RangeError(
        "eLedgerDeadlines: from (2026-06-30) is after to (2026-06-01)"
      )
    );
    expect(() =>
      eLedgerDeadlines({ from: "2026-06", to: "2026-06-30" }, CORPORATE)
    ).toThrow(/eLedgerDeadlines: from: expected a calendar day/u);
    // @ts-expect-error a range is required
    expect(() => eLedgerDeadlines(null, CORPORATE)).toThrow(
      new TypeError(
        "eLedgerDeadlines: expected the range as { from, to }, received null"
      )
    );
    // @ts-expect-error a range is an object
    expect(() => eLedgerDeadlines("2026", CORPORATE)).toThrow(
      /received string/u
    );
    expect(() =>
      // @ts-expect-error not a taxpayer
      eLedgerDeadlines({ from: "2026-06-01", to: "2026-06-30" }, {})
    ).toThrow(/eLedgerDeadlines: taxpayer must be/u);
  });
});
