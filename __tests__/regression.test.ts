import { describe, expect, test } from "vitest";

import eLedgerDeadlines from "../lib/modules/e-ledger-deadlines";
import findCode from "../lib/modules/find-code";
import isBusinessDay from "../lib/modules/is-business-day";
import isInForce from "../lib/modules/is-in-force";
import type { ReferenceRow, Weekday } from "../lib/types";

describe("1.0.0 (previously @handijit/tr-codes 0.4.3)", () => {
  test("eLedgerDeadlines threw the calendar's error for a range in year 1 instead of finding nothing", () => {
    // The twelve months looked back from January of year 1 fall in year 0, which no `YYYY-MM`
    // names; 0.4.3 threw "getDaysInMonth: expected a year from 1 to 9999, received 0".
    expect(
      eLedgerDeadlines(
        { from: "0001-01-01", to: "0001-01-31" },
        { taxpayer: "corporate" }
      )
    ).toEqual([]);
  });

  test("a weekend with a hole was accepted as the weekdays around the hole", () => {
    // eslint-disable-next-line no-sparse-arrays -- the hole is the point
    const weekend = [, 6] as Weekday[];
    expect(() => isBusinessDay("2026-11-14", { weekend })).toThrow(
      new TypeError(
        "isBusinessDay: weekend must list distinct weekdays 0 (Sunday) to 6 (Saturday), and not all seven"
      )
    );
  });

  test("findCode named no function when the table was not an array", () => {
    // 0.4.3 threw "Cannot read properties of null (reading 'every')".
    expect(() => findCode(null as unknown as ReferenceRow[], "C62")).toThrow(
      new TypeError(
        "findCode: expected the table as an array of rows, received null"
      )
    );
  });

  test("isInForce named no function when the row was not an object", () => {
    // 0.4.3 threw "Cannot read properties of null (reading 'validFrom')".
    expect(() =>
      isInForce(
        null as unknown as { validFrom: null; validTo: null },
        "2026-01-01"
      )
    ).toThrow(
      new TypeError(
        "isInForce: expected a row with validFrom and validTo, received null"
      )
    );
  });
});
