import { describe, expect, test } from "vitest";

import invoiceResponseDeadline from "../lib/modules/invoice-response-deadline";

describe("invoiceResponseDeadline", () => {
  test("should end eight days after receipt, the day of receipt left out", () => {
    expect(invoiceResponseDeadline("2026-11-14")).toBe("2026-11-22");
  });

  test("should cross months, years and leap days", () => {
    expect(invoiceResponseDeadline("2026-12-28")).toBe("2027-01-05");
    expect(invoiceResponseDeadline("2028-02-25")).toBe("2028-03-04");
    expect(invoiceResponseDeadline("2027-02-25")).toBe("2027-03-05");
  });

  test("should not move off a holiday: GİB's guide moves it for no day off", () => {
    // 2027-03-10 is the second day of Ramazan Bayramı; 2026-11-22 is a Sunday.
    expect(invoiceResponseDeadline("2027-03-02")).toBe("2027-03-10");
  });

  test("should refuse anything but a calendar day", () => {
    expect(() => invoiceResponseDeadline("2026-02-30")).toThrow(TypeError);
    // @ts-expect-error a day is text
    expect(() => invoiceResponseDeadline(20261114)).toThrow(
      /invoiceResponseDeadline: expected a calendar day/u
    );
  });
});

describe("invoiceResponseDeadline, outside the holiday calendar", () => {
  test("should count days without the calendar, which it never consults", () => {
    expect(invoiceResponseDeadline("1970-01-01")).toBe("1970-01-09");
    expect(invoiceResponseDeadline("2040-12-30")).toBe("2041-01-07");
  });
});
