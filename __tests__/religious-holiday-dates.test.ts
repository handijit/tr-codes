import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import RELIGIOUS_HOLIDAY_DATES from "../lib/modules/religious-holiday-dates";

const dayNumber = (day: string): number =>
  Date.parse(`${day}T00:00:00Z`) / 86_400_000;

describe("RELIGIOUS_HOLIDAY_DATES", () => {
  test("should hold Diyanet's first days from 1981 to 2035 in date order", () => {
    expect(RELIGIOUS_HOLIDAY_DATES).toHaveLength(113);
    expect(RELIGIOUS_HOLIDAY_DATES[0]).toEqual({
      code: "ramazan-1981-08-01",
      feast: "ramazan",
      firstDay: "1981-08-01",
      validFrom: null,
      validTo: null,
    });
    expect(RELIGIOUS_HOLIDAY_DATES.at(-1)?.code).toBe("ramazan-2035-12-01");
    const days = RELIGIOUS_HOLIDAY_DATES.map((row) => row.firstDay);
    expect(days).toEqual([...days].sort());
  });

  test("should code a row by its feast and first day", () => {
    for (const row of RELIGIOUS_HOLIDAY_DATES) {
      expect(row.code).toBe(`${row.feast}-${row.firstDay}`);
    }
    expect(
      findCode(RELIGIOUS_HOLIDAY_DATES, "kurban-2027-05-16")?.firstDay
    ).toBe("2027-05-16");
  });

  test("should hold two of one feast in 2000 and 2033 (Ramazan) and 2006 (Kurban)", () => {
    const twice: string[] = [];
    for (let year = 1981; year <= 2035; year += 1) {
      for (const feast of ["ramazan", "kurban"]) {
        const count = RELIGIOUS_HOLIDAY_DATES.filter(
          (row) => row.feast === feast && row.firstDay.startsWith(String(year))
        ).length;
        if (count === 2) twice.push(`${feast}-${year}`);
        expect(count, `${feast} ${year}`).toBeGreaterThanOrEqual(1);
      }
    }
    expect(twice).toEqual(["ramazan-2000", "kurban-2006", "ramazan-2033"]);
  });

  test("should keep the lunar calendar's rhythm: a year of 354 or 355 days, Kurban 67 to 69 days after Ramazan", () => {
    let lastRamazan: string | null = null;
    let lastKurban: string | null = null;
    for (const row of RELIGIOUS_HOLIDAY_DATES) {
      if (row.feast === "ramazan") {
        if (lastRamazan !== null) {
          expect([354, 355], row.code).toContain(
            dayNumber(row.firstDay) - dayNumber(lastRamazan)
          );
        }
        lastRamazan = row.firstDay;
      } else {
        if (lastKurban !== null) {
          expect([354, 355], row.code).toContain(
            dayNumber(row.firstDay) - dayNumber(lastKurban)
          );
        }
        expect([67, 68, 69], row.code).toContain(
          dayNumber(row.firstDay) - dayNumber(lastRamazan ?? row.firstDay)
        );
        lastKurban = row.firstDay;
      }
    }
  });
});
