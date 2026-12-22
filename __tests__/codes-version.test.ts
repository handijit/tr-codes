import { describe, expect, test } from "vitest";

import CODES_VERSION from "../lib/modules/codes-version";
import compareCodesVersion from "../lib/modules/compare-codes-version";

describe("CODES_VERSION", () => {
  test("should name the state of the tables as YYYY.MM.N", () => {
    expect(CODES_VERSION).toBe("2026.12.2");
    expect(compareCodesVersion(CODES_VERSION, "2026.11")).toBe(1);
  });
});
