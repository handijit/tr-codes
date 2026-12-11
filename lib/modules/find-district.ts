import { contractKey } from "../helpers/contract-key.helper";
import { describeValue } from "../helpers/describe-value.helper";
import { plateOf } from "../helpers/province.helper";
import type { District } from "../types";
import DISTRICTS from "./districts";

/**
 * Finds a district of a province by name without regard to case, Turkish letters or runs of
 * space (the contract key: "cukurova" finds "ÇUKUROVA", "19  mayıs" "19 MAYIS"), or `null`.
 */
const findDistrict = (
  provinceCode: number | string,
  name: string
): District | null => {
  if (typeof name !== "string") {
    throw new TypeError(
      `findDistrict: expected the name as a string, received ${describeValue(name)}`
    );
  }
  const plate = plateOf(provinceCode, "findDistrict");
  const wanted = contractKey(name);
  return (
    DISTRICTS.find(
      (district) =>
        district.provinceCode === plate && contractKey(district.name) === wanted
    ) ?? null
  );
};

export default findDistrict;
