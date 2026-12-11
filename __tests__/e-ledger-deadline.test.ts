import { describe, expect, test } from "vitest";

import eLedgerDeadline from "../lib/modules/e-ledger-deadline";
import type { ELedgerDeadlineOptions } from "../lib/types";

const CORPORATE: ELedgerDeadlineOptions = { taxpayer: "corporate" };
const INCOME: ELedgerDeadlineOptions = { taxpayer: "income" };

const lastDay = (
  period: string,
  options: Parameters<typeof eLedgerDeadline>[1]
): [string, string, string] => {
  const deadline = eLedgerDeadline(period, options);
  return [deadline.statutoryDay, deadline.lastDay, deadline.rule];
};

describe("eLedgerDeadline, Sıra No: 5 (in force since 2024-11-08)", () => {
  test("should give the 14th of the fourth month after to corporations", () => {
    expect(lastDay("2026-01", CORPORATE)).toEqual([
      "2026-05-14",
      "2026-05-14",
      "eledger-s5-corporate-month",
    ]);
  });

  test("should give the 10th to income tax taxpayers, moved off a Sunday", () => {
    // 2026-05-10 is a Sunday.
    expect(lastDay("2026-01", INCOME)).toEqual([
      "2026-05-10",
      "2026-05-11",
      "eledger-s5-income-month",
    ]);
  });

  test("should match GİB's circular VUK-202/2026-8: 10 Haziran and 15 Haziran 2026", () => {
    expect(eLedgerDeadline("2026-02", INCOME).lastDay).toBe("2026-06-10");
    expect(eLedgerDeadline("2026-02", CORPORATE)).toEqual({
      period: "2026-02",
      span: "month",
      statutoryDay: "2026-06-14",
      lastDay: "2026-06-15",
      rule: "eledger-s5-corporate-month",
    });
  });

  test("should give the fiscal year's last month the month after the annual return's", () => {
    // Corporate tax return in April (Law 5520 article 14), income tax in March (Law 193 article 92).
    expect(lastDay("2025-12", CORPORATE)).toEqual([
      "2026-05-14",
      "2026-05-14",
      "eledger-s5-corporate-final-month",
    ]);
    expect(lastDay("2025-12", INCOME)).toEqual([
      "2026-04-10",
      "2026-04-10",
      "eledger-s5-income-final-month",
    ]);
  });

  test("should move a last day off a feast to the first business day after it", () => {
    // Ramazan Bayramı 2027 runs to 2027-03-11; 2027-03-14 is a Sunday.
    expect(eLedgerDeadline("2026-11", INCOME).lastDay).toBe("2027-03-12");
    expect(eLedgerDeadline("2026-11", CORPORATE).lastDay).toBe("2027-03-15");
  });

  test("should keep an eve's half day as the last day", () => {
    // 2033-03-10 is the eve of Kurban Bayramı (from 13:00): income tax, books of 2032-11.
    expect(eLedgerDeadline("2032-11", INCOME)).toMatchObject({
      statutoryDay: "2033-03-10",
      lastDay: "2033-03-10",
    });
  });

  test("should date quarterly uploads by the provisional return's month, the last quarter by the annual return", () => {
    const quarterly: ELedgerDeadlineOptions = {
      taxpayer: "corporate",
      upload: "quarterly",
    };
    // Q1's return in May, Q2's in August, Q3's in November.
    expect(lastDay("2026-01", quarterly)[1]).toBe("2026-06-15");
    expect(lastDay("2026-03", quarterly)).toEqual([
      "2026-06-14",
      "2026-06-15",
      "eledger-s5-corporate-quarter-month",
    ]);
    expect(lastDay("2026-05", quarterly)[0]).toBe("2026-09-14");
    expect(lastDay("2026-07", quarterly)[0]).toBe("2026-12-14");
    expect(lastDay("2026-09", quarterly)[0]).toBe("2026-12-14");
    expect(lastDay("2026-10", quarterly)).toEqual([
      "2027-05-14",
      "2027-05-14",
      "eledger-s5-corporate-final-quarter-month",
    ]);
    expect(lastDay("2026-12", quarterly)[0]).toBe("2027-05-14");
    expect(
      lastDay("2026-12", { taxpayer: "income", upload: "quarterly" })
    ).toEqual([
      "2027-04-10",
      "2027-04-12",
      "eledger-s5-income-final-quarter-month",
    ]);
  });

  test("should follow a corporation's special fiscal year", () => {
    const july: ELedgerDeadlineOptions = {
      taxpayer: "corporate",
      fiscalYearStart: 7,
    };
    // The year closes in June: return in October, berat by 14 November (a Saturday).
    expect(lastDay("2026-06", july)).toEqual([
      "2026-11-14",
      "2026-11-16",
      "eledger-s5-corporate-final-month",
    ]);
    expect(lastDay("2026-07", july)[2]).toBe("eledger-s5-corporate-month");
    // Quarters count from July: September closes the first, March starts the last.
    const quarterly = { ...july, upload: "quarterly" } as const;
    expect(lastDay("2026-09", quarterly)[0]).toBe("2026-12-14");
    expect(lastDay("2027-04", quarterly)).toEqual([
      "2027-11-14",
      "2027-11-15",
      "eledger-s5-corporate-final-quarter-month",
    ]);
  });
});

describe("eLedgerDeadline, the inventory book (Sıra No: 6)", () => {
  test("should date the opening by the fiscal year's first month and the closing by the annual return", () => {
    expect(
      lastDay("2026-01", { taxpayer: "corporate", book: "inventory_opening" })
    ).toEqual([
      "2026-05-14",
      "2026-05-14",
      "eledger-s6-corporate-inventory-opening",
    ]);
    expect(
      lastDay("2026-01", { taxpayer: "income", book: "inventory_opening" })
    ).toEqual([
      "2026-05-10",
      "2026-05-11",
      "eledger-s6-income-inventory-opening",
    ]);
    expect(
      lastDay("2026-12", { taxpayer: "corporate", book: "inventory_closing" })
    ).toEqual([
      "2027-05-14",
      "2027-05-14",
      "eledger-s6-corporate-inventory-closing",
    ]);
    expect(
      lastDay("2025-12", { taxpayer: "income", book: "inventory_closing" })
    ).toEqual([
      "2026-04-10",
      "2026-04-10",
      "eledger-s6-income-inventory-closing",
    ]);
  });

  test("should start with the fiscal years beginning in 2025", () => {
    expect(
      eLedgerDeadline("2025-01", {
        taxpayer: "corporate",
        book: "inventory_opening",
      }).rule
    ).toBe("eledger-s6-corporate-inventory-opening");
    expect(() =>
      eLedgerDeadline("2024-12", {
        taxpayer: "corporate",
        book: "inventory_closing",
      })
    ).toThrow(
      new RangeError(
        "eLedgerDeadline: no berat deadline rule governs 2024-12 (inventory_closing); the rules start with Elektronik Defter Genel Tebliği Sıra No: 3 (2019-10-19) and inventory books with the fiscal years beginning in 2025"
      )
    );
    // A special fiscal year begun in October 2024 keeps its inventory on paper.
    expect(() =>
      eLedgerDeadline("2024-10", {
        taxpayer: "corporate",
        fiscalYearStart: 10,
        book: "inventory_opening",
      })
    ).toThrow(RangeError);
  });

  test("should refuse an opening or a closing on the wrong month", () => {
    expect(() =>
      eLedgerDeadline("2026-03", {
        taxpayer: "corporate",
        book: "inventory_opening",
      })
    ).toThrow(
      new RangeError(
        "eLedgerDeadline: the inventory book's opening is the fiscal year's first month, 2026-01, not 2026-03"
      )
    );
    expect(() =>
      eLedgerDeadline("2026-03", {
        taxpayer: "corporate",
        fiscalYearStart: 7,
        book: "inventory_closing",
      })
    ).toThrow(
      new RangeError(
        "eLedgerDeadline: the inventory book's closing is the fiscal year's last month, 2026-06, not 2026-03"
      )
    );
  });
});

describe("eLedgerDeadline, the earlier versions", () => {
  test("should apply Sıra No: 4 to the books of 2024 whose deadline came before Sıra No: 5", () => {
    expect(lastDay("2024-01", CORPORATE)).toEqual([
      "2024-05-10",
      "2024-05-10",
      "eledger-s4-month",
    ]);
    expect(lastDay("2024-06", CORPORATE)[2]).toBe("eledger-s4-month");
    expect(
      lastDay("2024-01", { taxpayer: "corporate", upload: "quarterly" })
    ).toEqual(["2024-06-10", "2024-06-10", "eledger-s4-quarter-month"]);
  });

  test("should apply Sıra No: 5 from its first deadline on or after 2024-11-08", () => {
    expect(lastDay("2024-07", CORPORATE)).toEqual([
      "2024-11-14",
      "2024-11-14",
      "eledger-s5-corporate-month",
    ]);
    // 2024-11-10 is a Sunday.
    expect(lastDay("2024-07", INCOME)).toEqual([
      "2024-11-10",
      "2024-11-11",
      "eledger-s5-income-month",
    ]);
    expect(
      lastDay("2024-10", { taxpayer: "corporate", upload: "quarterly" })[2]
    ).toBe("eledger-s5-corporate-final-quarter-month");
  });

  test("should keep Sıra No: 4's final quarter where Sıra No: 5's day came before it was in force", () => {
    // Not reachable with a calendar year (the last quarter's deadline is in 2025); a fiscal year
    // closing in March 2024: Sıra No: 5 would name 2024-08-14, before 2024-11-08.
    expect(
      lastDay("2024-03", {
        taxpayer: "corporate",
        upload: "quarterly",
        fiscalYearStart: 4,
      })
    ).toEqual(["2024-08-10", "2024-08-12", "eledger-s4-final-quarter-month"]);
    expect(
      lastDay("2024-03", { taxpayer: "corporate", fiscalYearStart: 4 })[2]
    ).toBe("eledger-s4-final-month");
  });

  test("should apply Sıra No: 3 before 2024: the last day of a month, a leap day included", () => {
    expect(lastDay("2023-11", CORPORATE)).toEqual([
      "2024-02-29",
      "2024-02-29",
      "eledger-s3-month",
    ]);
    expect(lastDay("2023-12", CORPORATE)).toEqual([
      "2024-04-30",
      "2024-04-30",
      "eledger-s3-final-month",
    ]);
    // 2024-03-31 is a Sunday.
    expect(lastDay("2023-12", INCOME)).toEqual([
      "2024-03-31",
      "2024-04-01",
      "eledger-s3-final-month",
    ]);
    expect(lastDay("2019-07", CORPORATE)).toEqual([
      "2019-10-31",
      "2019-10-31",
      "eledger-s3-month",
    ]);
  });

  test("should apply Sıra No: 3's quarterly upload from the fiscal year 2020", () => {
    const quarterly: ELedgerDeadlineOptions = {
      taxpayer: "corporate",
      upload: "quarterly",
    };
    // 2020-05-31 is a Sunday.
    expect(lastDay("2020-01", quarterly)).toEqual([
      "2020-05-31",
      "2020-06-01",
      "eledger-s3-quarter-month",
    ]);
    expect(lastDay("2023-11", quarterly)).toEqual([
      "2024-04-30",
      "2024-04-30",
      "eledger-s3-final-quarter-month",
    ]);
    expect(() => eLedgerDeadline("2019-12", quarterly)).toThrow(
      new RangeError(
        "eLedgerDeadline: no berat deadline rule governs 2019-12 (final_quarter_month); the rules start with Elektronik Defter Genel Tebliği Sıra No: 3 (2019-10-19)"
      )
    );
  });

  test("should refuse a month whose deadline fell before Sıra No: 3", () => {
    // Sıra No: 3 would name 2019-09-30, before it was published.
    expect(() => eLedgerDeadline("2019-06", CORPORATE)).toThrow(RangeError);
  });
});

describe("eLedgerDeadline, its arguments", () => {
  test("should refuse a malformed month", () => {
    for (const period of ["2026-13", "2026-1", "0000-01", "2026-01-01"]) {
      expect(() => eLedgerDeadline(period, CORPORATE), period).toThrow(
        new TypeError(
          `eLedgerDeadline: expected a month as "YYYY-MM", received ${JSON.stringify(period)}`
        )
      );
    }
    // @ts-expect-error a month is text
    expect(() => eLedgerDeadline(202601, CORPORATE)).toThrow(
      /received number/u
    );
  });

  test("should refuse malformed options", () => {
    // @ts-expect-error options are required
    expect(() => eLedgerDeadline("2026-01")).toThrow(
      new TypeError(
        "eLedgerDeadline: expected options as an object, received undefined"
      )
    );
    expect(() =>
      // @ts-expect-error not a taxpayer
      eLedgerDeadline("2026-01", { taxpayer: "sole" })
    ).toThrow(
      new TypeError(
        'eLedgerDeadline: taxpayer must be "income" or "corporate", received "sole"'
      )
    );
    expect(() =>
      // @ts-expect-error not an upload
      eLedgerDeadline("2026-01", { taxpayer: "income", upload: "yearly" })
    ).toThrow(/upload must be "monthly" or "quarterly", received "yearly"/u);
    for (const start of [0, 13, 1.5]) {
      expect(() =>
        eLedgerDeadline("2026-01", {
          taxpayer: "corporate",
          fiscalYearStart: start,
        })
      ).toThrow(
        new TypeError(
          `eLedgerDeadline: fiscalYearStart must be a month from 1 to 12, received ${String(start)}`
        )
      );
    }
    expect(() =>
      eLedgerDeadline("2026-01", {
        taxpayer: "corporate",
        // @ts-expect-error a month number
        fiscalYearStart: null,
      })
    ).toThrow(/received null/u);
    expect(() =>
      // @ts-expect-error not a book
      eLedgerDeadline("2026-01", { taxpayer: "corporate", book: "journal" })
    ).toThrow(
      new TypeError(
        'eLedgerDeadline: book must be "ledger", "inventory_opening" or "inventory_closing", received "journal"'
      )
    );
    expect(() =>
      // @ts-expect-error not a book
      eLedgerDeadline("2026-01", { taxpayer: "corporate", book: 1 })
    ).toThrow(/received number/u);
  });

  test("should refuse a special fiscal year for an income tax taxpayer", () => {
    expect(() =>
      eLedgerDeadline("2026-01", { taxpayer: "income", fiscalYearStart: 7 })
    ).toThrow(
      new RangeError(
        "eLedgerDeadline: an income tax taxpayer's fiscal year is the calendar year (Law 193 article 92); fiscalYearStart must be 1"
      )
    );
  });

  test("should throw the holiday calendar's RangeError past its coverage", () => {
    expect(eLedgerDeadline("2035-08", CORPORATE).lastDay).toBe("2035-12-14");
    expect(() => eLedgerDeadline("2035-09", CORPORATE)).toThrow(
      new RangeError(
        "eLedgerDeadline: 2036-01-14 is outside the holiday calendar (1981-03-19 to 2035-12-31)"
      )
    );
  });

  test("should hand out a frozen answer", () => {
    expect(Object.isFrozen(eLedgerDeadline("2026-01", CORPORATE))).toBe(true);
  });
});
