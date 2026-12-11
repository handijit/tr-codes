import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import FIXED_HOLIDAY_RULES from "../lib/modules/fixed-holiday-rules";
import isInForce from "../lib/modules/is-in-force";

describe("FIXED_HOLIDAY_RULES", () => {
  test("should hold Law 2429's days of the year, coded by the package", () => {
    expect(
      FIXED_HOLIDAY_RULES.map((rule) => [
        rule.code,
        rule.month,
        rule.day,
        rule.eve,
      ])
    ).toEqual([
      ["new_year", 1, 1, false],
      ["national_sovereignty", 4, 23, false],
      ["labour", 5, 1, false],
      ["youth_and_sports", 5, 19, false],
      ["democracy", 7, 15, false],
      ["victory", 8, 30, false],
      ["republic", 10, 29, true],
      ["one_off", 12, 31, false],
    ]);
  });

  test("should date each rule by the law that made it", () => {
    const span = (code: string): [string | null, string | null] => {
      const rule = findCode(FIXED_HOLIDAY_RULES, code);
      return [rule?.validFrom ?? null, rule?.validTo ?? null];
    };
    expect(span("new_year")).toEqual(["1981-03-19", null]);
    // Law 5892, in force 27 April 2009.
    expect(span("labour")).toEqual(["2009-04-27", null]);
    // Law 6752, in force 29 October 2016.
    expect(span("democracy")).toEqual(["2016-10-29", null]);
    // Law 4500, provisional article 1: one full day.
    expect(span("one_off")).toEqual(["1999-12-31", "1999-12-31"]);
  });

  test("should answer isInForce by the rule's span", () => {
    const labour = findCode(FIXED_HOLIDAY_RULES, "labour");
    expect(labour && isInForce(labour, "2009-04-26")).toBe(false);
    expect(labour && isInForce(labour, "2009-05-01")).toBe(true);
    const once = findCode(FIXED_HOLIDAY_RULES, "ONE_OFF");
    expect(once && isInForce(once, "2000-12-31")).toBe(false);
  });

  test("should carry the current Turkish names", () => {
    expect(findCode(FIXED_HOLIDAY_RULES, "republic")?.name).toBe(
      "Cumhuriyet Bayramı"
    );
    expect(findCode(FIXED_HOLIDAY_RULES, "democracy")?.name).toBe(
      "Demokrasi ve Milli Birlik Günü"
    );
  });
});
