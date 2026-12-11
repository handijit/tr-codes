import { describe, expect, test } from "vitest";

import CURRENCIES from "../lib/modules/currencies";
import getCurrency from "../lib/modules/get-currency";

describe("getCurrency", () => {
  test("should find a currency by its code, as findCode does", () => {
    expect(getCurrency("EUR")).toBe(
      CURRENCIES.find((row) => row.code === "EUR")
    );
    expect(getCurrency("usd")?.code).toBe("USD");
    expect(getCurrency(" HAS-G")?.minorUnit).toBe(3);
    expect(getCurrency("has-g ")?.code).toBe("HAS-G");
  });

  test("should give null for a code not in the table", () => {
    expect(getCurrency("TRL")).toBeNull();
    expect(getCurrency("")).toBeNull();
  });

  test("should refuse a code that is not text", () => {
    // @ts-expect-error a code is text
    expect(() => getCurrency(949)).toThrow(
      new TypeError("findCode: expected the code as a string, received number")
    );
  });
});
