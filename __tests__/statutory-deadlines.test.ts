import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import SOURCES from "../lib/modules/sources";
import STATUTORY_DEADLINES from "../lib/modules/statutory-deadlines";

describe("STATUTORY_DEADLINES", () => {
  test("should keep one rule per span, taxpayer and upload in each communiqué", () => {
    expect(STATUTORY_DEADLINES).toHaveLength(21);
    const keys = STATUTORY_DEADLINES.map((row) =>
      [row.subject, row.span, row.taxpayer, row.upload, row.source].join("|")
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  test("should give the invoice response eight days and no business-day move", () => {
    expect(findCode(STATUTORY_DEADLINES, "invoice-response")).toMatchObject({
      subject: "invoice_response",
      anchor: "receipt",
      days: 8,
      months: null,
      roll: false,
    });
  });

  test("should write every berat rule in months and roll it off a day off", () => {
    for (const row of STATUTORY_DEADLINES) {
      if (row.subject !== "e_ledger_berat") continue;
      expect(row.days, row.code).toBeNull();
      expect(row.months, row.code).not.toBeNull();
      expect(row.roll, row.code).toBe(true);
      expect(row.validFrom, row.code).not.toBeNull();
      expect([null, 10, 14], row.code).toContain(row.day);
    }
  });

  test("should give income tax taxpayers the 10th and the others the 14th since Sıra No: 5", () => {
    for (const row of STATUTORY_DEADLINES) {
      if (row.taxpayer === "income") expect(row.day, row.code).toBe(10);
      if (row.taxpayer === "corporate") expect(row.day, row.code).toBe(14);
    }
  });

  test("should read every rule from a source of the package", () => {
    const ids = new Set(SOURCES.map((source) => source.id));
    for (const row of STATUTORY_DEADLINES)
      expect(ids.has(row.source), row.code).toBe(true);
    expect([...new Set(STATUTORY_DEADLINES.map((row) => row.source))]).toEqual([
      "gib-efatura-integration-guide",
      "edefter-communique-3",
      "edefter-communique-4",
      "edefter-communique-5",
      "edefter-communique-6",
    ]);
  });

  test("should date each communiqué's rules by its span in force, one following the other", () => {
    const span = (
      code: string
    ): [string | null, string | null, string | null] => {
      const row = findCode(STATUTORY_DEADLINES, code);
      return [
        row?.validFrom ?? null,
        row?.validTo ?? null,
        row?.firstPeriod ?? null,
      ];
    };
    expect(span("eledger-s3-month")).toEqual([
      "2019-10-19",
      "2024-05-20",
      null,
    ]);
    expect(span("eledger-s3-quarter-month")).toEqual([
      "2019-10-19",
      "2024-05-20",
      "2020-01",
    ]);
    expect(span("eledger-s4-month")).toEqual([
      "2024-05-21",
      "2024-11-07",
      "2024-01",
    ]);
    expect(span("eledger-s5-corporate-month")).toEqual([
      "2024-11-08",
      null,
      null,
    ]);
    expect(span("eledger-s6-income-inventory-opening")).toEqual([
      "2025-01-01",
      null,
      "2025-01",
    ]);
    expect(span("invoice-response")).toEqual([null, null, null]);
  });

  test("should name each rule as a Turkish sentence", () => {
    expect(findCode(STATUTORY_DEADLINES, "eledger-s5-income-month")?.name).toBe(
      "Aylık yüklemede, gelir vergisi mükelleflerinde defter ve berat dosyaları ilgili olduğu ayı takip eden dördüncü ayın 10. günü sonuna kadar yüklenir."
    );
    expect(
      findCode(STATUTORY_DEADLINES, "eledger-s6-corporate-inventory-closing")
        ?.name
    ).toBe(
      "Diğer mükelleflerde envanter defterinin kapanış dosyaları yıllık beyannamenin verileceği ayı takip eden ayın 14. günü sonuna kadar yüklenir."
    );
    for (const row of STATUTORY_DEADLINES)
      expect(row.name, row.code).toMatch(/^[A-ZÇĞİÖŞÜ].*\.$/u);
  });
});
