import { METROPOLITAN_CODES } from "../constants/districts.constants";
import { plateOf } from "../helpers/province.helper";

/** Tells whether a province (by plate code, 34 or "34") has a metropolitan municipality. */
const isMetropolitanProvince = (provinceCode: number | string): boolean => {
  const plate = plateOf(provinceCode, "isMetropolitanProvince");
  return plate !== null && METROPOLITAN_CODES.includes(plate);
};

export default isMetropolitanProvince;
