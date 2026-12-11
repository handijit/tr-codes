import { describe, expect, test } from "vitest";

import listHolidays from "../lib/modules/list-holidays";
import { holidays, OFFICIAL } from "./support/holidays";

describe("listHolidays", () => {
  test.each(Object.keys(OFFICIAL).map(Number))(
    "should match the official list of %d day for day, half days included",
    (year) => {
      expect(listHolidays(year)).toEqual(OFFICIAL[year]);
    }
  );

  test("should list a day with two holidays twice, the fixed holiday first", () => {
    expect(
      listHolidays(2022)
        .filter((holiday) => holiday.date === "2022-05-01")
        .map((holiday) => [holiday.code, holiday.day])
    ).toEqual([
      ["labour", 1],
      ["ramazan", 0],
    ]);
  });

  test("should start on 19 March 1981, when Law 2429 entered into force", () => {
    const year = listHolidays(1981);
    expect(year[0]?.date).toBe("1981-04-23");
    expect(year.some((holiday) => holiday.code === "new_year")).toBe(false);
    expect(year.some((holiday) => holiday.code === "labour")).toBe(false);
  });

  test("should follow each rule's span: 1 Mayıs from 2009, 15 Temmuz from 2017, 31 Aralık 1999 once", () => {
    const has = (year: number, code: string): boolean =>
      listHolidays(year).some((holiday) => holiday.code === code);
    expect([has(2008, "labour"), has(2009, "labour")]).toEqual([false, true]);
    expect([has(2016, "democracy"), has(2017, "democracy")]).toEqual([
      false,
      true,
    ]);
    expect([
      has(1998, "one_off"),
      has(1999, "one_off"),
      has(2000, "one_off"),
    ]).toEqual([false, true, false]);
    expect(listHolidays(1999).at(-1)).toEqual(
      holidays([["1999-12-31", "one_off", 1]])[0]
    );
  });

  test("should hold both feasts of a year that has two of one", () => {
    expect(
      listHolidays(2000)
        .filter((holiday) => holiday.code === "ramazan" && holiday.day === 1)
        .map((holiday) => holiday.date)
    ).toEqual(["2000-01-08", "2000-12-27"]);
    expect(
      listHolidays(2006).filter(
        (holiday) => holiday.code === "kurban" && holiday.day === 1
      )
    ).toHaveLength(2);
    expect(
      listHolidays(2033).filter(
        (holiday) => holiday.code === "ramazan" && holiday.day === 1
      )
    ).toHaveLength(2);
  });

  test("should split a feast across the turn of the year", () => {
    // The second Kurban Bayramı of 2006 began on 31 December: its eve and first day are listed in
    // 2006, its other three days in 2007.
    const december = listHolidays(2006).filter(
      (holiday) => holiday.date >= "2006-12-30"
    );
    expect(
      december.map((holiday) => [holiday.date, holiday.code, holiday.day])
    ).toEqual([
      ["2006-12-30", "kurban", 0],
      ["2006-12-31", "kurban", 1],
    ]);
    expect(
      listHolidays(2007)
        .slice(0, 4)
        .map((holiday) => [holiday.date, holiday.code, holiday.day])
    ).toEqual([
      ["2007-01-01", "new_year", 1],
      ["2007-01-01", "kurban", 2],
      ["2007-01-02", "kurban", 3],
      ["2007-01-03", "kurban", 4],
    ]);
  });

  test("should hand out a copy, so a caller cannot change the calendar", () => {
    const year = listHolidays(2026);
    year.length = 0;
    expect(listHolidays(2026)).toHaveLength(17);
    expect(Object.isFrozen(listHolidays(2026)[0])).toBe(true);
  });

  test("should cover 1981 to 2035 and refuse any other year", () => {
    expect(listHolidays(2035).length).toBeGreaterThan(0);
    expect(() => listHolidays(1980)).toThrow(
      new RangeError(
        "listHolidays: 1980 is outside the holiday calendar (1981 to 2035)"
      )
    );
    expect(() => listHolidays(2036)).toThrow(RangeError);
  });

  test("should refuse a year that is not a whole number", () => {
    expect(() => listHolidays(2026.5)).toThrow(
      new TypeError("listHolidays: expected a whole year, received 2026.5")
    );
    // @ts-expect-error a year is a number
    expect(() => listHolidays("2026")).toThrow(
      new TypeError("listHolidays: expected a whole year, received string")
    );
  });
});
