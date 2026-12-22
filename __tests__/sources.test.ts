import { describe, expect, test } from "vitest";

import SOURCES from "../lib/modules/sources";
import { CALENDAR_DAY, digestOf, SOURCES_DIGEST } from "./support/tables";

describe("SOURCES", () => {
  test("should list 28 documents, each under its own id", () => {
    expect(SOURCES).toHaveLength(28);
    const ids = SOURCES.map((source) => source.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  test("should name for each its title, publisher, version, address and the day it was read", () => {
    for (const source of SOURCES) {
      expect(source.title.length, source.id).toBeGreaterThan(10);
      expect(source.publisher.length, source.id).toBeGreaterThan(3);
      expect(source.version.length, source.id).toBeGreaterThan(0);
      expect(source.url, source.id).toMatch(
        /^https:\/\/[a-z0-9.-]+\.(?:gov\.tr|org|com)\//
      );
      expect(source.retrieved, source.id).toMatch(CALENDAR_DAY);
      if (source.published !== null) {
        expect(source.published, source.id).toMatch(CALENDAR_DAY);
        expect(source.published <= source.retrieved, source.id).toBe(true);
      }
    }
  });

  test("should read GİB's code lists 1.43 of 27 July 2026 and ISO 4217 of 17 September 2026", () => {
    expect(
      SOURCES.find((source) => source.id === "gib-ubltr-code-lists")
    ).toMatchObject({
      publisher: "Gelir İdaresi Başkanlığı",
      version: "1.43",
      published: "2026-07-27",
      retrieved: "2026-11-12",
    });
    expect(SOURCES.find((source) => source.id === "iso-4217")).toMatchObject({
      published: "2026-09-17",
      url: "https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml",
    });
  });

  test("should date the e-Defter communiqués by their Resmî Gazete", () => {
    const published = Object.fromEntries(
      SOURCES.filter((source) =>
        source.id.startsWith("edefter-communique-")
      ).map((source) => [source.id, source.published])
    );
    expect(published).toEqual({
      "edefter-communique-1": null,
      "edefter-communique-3": "2019-10-19",
      "edefter-communique-4": "2024-05-21",
      "edefter-communique-5": "2024-11-08",
      "edefter-communique-6": "2024-12-31",
    });
  });

  test("should be pinned and frozen", () => {
    expect(digestOf(SOURCES)).toBe(SOURCES_DIGEST);
    expect(Object.isFrozen(SOURCES)).toBe(true);
    expect(SOURCES.every((source) => Object.isFrozen(source))).toBe(true);
  });
});
