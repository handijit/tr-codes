import { LAW_2429_IN_FORCE } from "../constants/holidays.constants";
import { freezeRows } from "../helpers/freeze-rows.helper";
import type { ReligiousHolidayRule } from "../types";

/**
 * The religious feasts of Law 2429 (article 2/B): Ramazan Bayramı 3.5 days and Kurban Bayramı
 * 4.5 days, each from 13:00 on the eve. Their days come from Diyanet's calendar
 * (`RELIGIOUS_HOLIDAY_DATES`).
 */
const RELIGIOUS_HOLIDAY_RULES: readonly ReligiousHolidayRule[] =
  /* @__PURE__ */ freezeRows([
    {
      code: "ramazan",
      name: "Ramazan Bayramı",
      days: 3,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
    {
      code: "kurban",
      name: "Kurban Bayramı",
      days: 4,
      validFrom: LAW_2429_IN_FORCE,
      validTo: null,
    },
  ]);

export default RELIGIOUS_HOLIDAY_RULES;
