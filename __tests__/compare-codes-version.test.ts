import { describe, expect, test } from "vitest";

import compareCodesVersion from "../lib/modules/compare-codes-version";

describe("compareCodesVersion", () => {
  test.each([
    ["2026.11", "2026.12", -1],
    ["2026.12", "2026.11", 1],
    ["2025.12", "2026.01", -1],
    ["2026.11", "2026.11.1", -1],
    ["2026.11.4", "2026.11.10", -1],
    ["2026.11.10", "2026.11.4", 1],
    ["2026.11", "2026.11.0", 0],
    ["2026.11.4", "2026.11.4", 0],
  ])("should compare %s with %s as %d", (a, b, expected) => {
    expect(compareCodesVersion(a, b)).toBe(expected);
  });

  test("should give only -1, 0 or 1, whatever the gap", () => {
    expect(compareCodesVersion("2001.01", "2099.12.99")).toBe(-1);
  });

  test.each([
    "2026.13",
    "2026.1",
    "26.11",
    "2026.11.",
    "2026-11",
    "",
    " 2026.11",
  ])("should refuse %j", (version) => {
    expect(() => compareCodesVersion(version, "2026.11")).toThrow(
      new TypeError(
        `compareCodesVersion: expected a codes version as "YYYY.MM" or "YYYY.MM.N", received ${JSON.stringify(version)}`
      )
    );
    expect(() => compareCodesVersion("2026.11", version)).toThrow(TypeError);
  });

  test("should name a version that is not text by its type", () => {
    // @ts-expect-error a version is text
    expect(() => compareCodesVersion(2026.11, "2026.11")).toThrow(
      /received number$/
    );
    // @ts-expect-error a version is text
    expect(() => compareCodesVersion("2026.11", null)).toThrow(
      /received null$/
    );
  });
});
