import { describe, expect, test } from "vitest";

import currencyLabelOf from "../lib/modules/currency-label-of";

describe("currencyLabelOf", () => {
  test.each([
    ["TRY", "TL"],
    ["HAS-G", "g has"],
    ["USD", "USD"],
  ])("should write %s as %s", (code, label) => {
    expect(currencyLabelOf(code)).toBe(label);
  });
});
