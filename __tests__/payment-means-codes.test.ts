import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import PAYMENT_MEANS_CODES from "../lib/modules/payment-means-codes";

describe("PAYMENT_MEANS_CODES", () => {
  test("should hold the schematron's 75 codes of UN/EDIFACT 4461, in its order", () => {
    expect(PAYMENT_MEANS_CODES.map((row) => row.code).join(" ")).toBe(
      [
        ...Array.from({ length: 53 }, (_, index) => String(index + 1)),
        "60 61 62 63 64 65 66 67 70 74 75 76 77 78 91 92 93 94 95 96 97 ZZZ",
      ].join(" ")
    );
  });

  test("should carry the code alone: GİB's files give no names", () => {
    expect(findCode(PAYMENT_MEANS_CODES, "42")).toEqual({
      code: "42",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(PAYMENT_MEANS_CODES, "zzz")?.code).toBe("ZZZ");
    expect(findCode(PAYMENT_MEANS_CODES, "54")).toBeNull();
  });
});
