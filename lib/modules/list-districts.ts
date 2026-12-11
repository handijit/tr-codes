import { plateOf } from "../helpers/province.helper";
import type { District } from "../types";
import DISTRICTS from "./districts";

/**
 * The districts of a province, by plate code (6 or "06"); an empty list for a code that names no
 * province. A province without a metropolitan municipality lists its central district, "MERKEZ",
 * as the Ministry of the Interior's district selector does.
 */
const listDistricts = (provinceCode: number | string): District[] => {
  const plate = plateOf(provinceCode, "listDistricts");
  return plate === null
    ? []
    : DISTRICTS.filter((district) => district.provinceCode === plate);
};

export default listDistricts;
