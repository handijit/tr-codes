import { describe, expect, test } from "vitest";

import isInForce from "../lib/modules/is-in-force";
import SOURCES from "../lib/modules/sources";
import STATUTORY_LIMITS from "../lib/modules/statutory-limits";
import type { StatutoryLimitSubject } from "../lib/types";

const inForce = (subject: StatutoryLimitSubject, day: string) =>
  STATUTORY_LIMITS.filter(
    (row) => row.subject === subject && isInForce(row, day)
  ).map((row) => [row.ledger, row.value, row.unit]);

describe("STATUTORY_LIMITS", () => {
  test("should hold the limits of a day of 2026 as the official texts write them", () => {
    const day = "2026-12-22";
    expect(inForce("invoice_issue", day)).toEqual([[null, 7, "day"]]);
    expect(inForce("invoice_required", day)).toEqual([
      [null, 1_200_000, "kurus"],
    ]);
    expect(inForce("e_invoice_turnover", day)).toEqual([
      [null, 300_000_000, "kurus"],
    ]);
    expect(inForce("e_archive_invoice", day)).toEqual([
      ["business", 300_000, "kurus"],
      ["balance", 0, "kurus"],
    ]);
    expect(inForce("cheque_presentation", day)).toEqual([
      [null, 10, "day"],
      [null, 1, "month"],
      [null, 1, "month"],
      [null, 3, "month"],
    ]);
    expect(inForce("cheque_bank_liability", day)).toEqual([
      [null, 1_635_000, "kurus"],
    ]);
  });

  test("should make every invoice an e-Arşiv Fatura for both books from 2027", () => {
    expect(inForce("e_archive_invoice", "2027-01-01")).toEqual([
      ["business", 0, "kurus"],
      ["balance", 0, "kurus"],
    ]);
  });

  test("should answer nothing for a year whose yearly limit is not published yet", () => {
    expect(inForce("invoice_required", "2027-01-01")).toEqual([]);
  });

  test("should raise the bank's liability on the day its communiqué names", () => {
    expect(inForce("cheque_bank_liability", "2026-01-29")).toEqual([]);
    expect(inForce("cheque_bank_liability", "2026-01-30")).toHaveLength(1);
  });

  test("should read every limit from a source of the package", () => {
    const ids = SOURCES.map((source) => source.id);
    for (const row of STATUTORY_LIMITS)
      expect(ids, row.code).toContain(row.source);
  });
});
