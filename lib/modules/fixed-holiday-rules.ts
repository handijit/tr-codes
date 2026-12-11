import { LAW_2429_IN_FORCE } from "../constants/holidays.constants";
import { freezeRows } from "../helpers/freeze-rows.helper";
import type { FixedHolidayRule } from "../types";

/**
 * The holidays Law 2429 fixes to a day of the year, with the span each rule is in force:
 * 1 Mayıs since Law 5892 (in force 27/4/2009), 15 Temmuz since Law 6752 (in force 29/10/2016),
 * and the one-off full day of 31 Aralık 1999 (Law 4500, provisional article 1). The republic's
 * feast starts on 28 Ekim at 13:00 (article 1). Names are the current ones.
 */
const FIXED_HOLIDAY_RULES: readonly FixedHolidayRule[] =
  /* @__PURE__ */ freezeRows([
    {
      code: "new_year",
      name: "Yılbaşı",
      month: 1,
      day: 1,
      eve: false,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "national_sovereignty",
      name: "Ulusal Egemenlik ve Çocuk Bayramı",
      month: 4,
      day: 23,
      eve: false,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "labour",
      name: "Emek ve Dayanışma Günü",
      month: 5,
      day: 1,
      eve: false,
      validFrom: "2009-04-27",
      validTo: null,
    },
    {
      code: "youth_and_sports",
      name: "Atatürk'ü Anma ve Gençlik ve Spor Bayramı",
      month: 5,
      day: 19,
      eve: false,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "democracy",
      name: "Demokrasi ve Milli Birlik Günü",
      month: 7,
      day: 15,
      eve: false,
      validFrom: "2016-10-29",
      validTo: null,
    },
    {
      code: "victory",
      name: "Zafer Bayramı",
      month: 8,
      day: 30,
      eve: false,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "republic",
      name: "Cumhuriyet Bayramı",
      month: 10,
      day: 29,
      eve: true,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "one_off",
      name: "31 Aralık 1999 genel tatili",
      month: 12,
      day: 31,
      eve: false,
      validFrom: "1999-12-31",
      validTo: "1999-12-31",
    },
  ]);

export default FIXED_HOLIDAY_RULES;
