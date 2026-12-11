import { provinceByPlate } from "@handijitcom/tr";

import { describeValue } from "./describe-value.helper";

/**
 * The plate code of the province a code names (34, "34", " 06 "), or null when it names none.
 * Anything but a number or a string is a TypeError naming `source`: `provinceByPlate` answers
 * `undefined` for it, but a missing or misplaced argument is a caller's mistake here.
 */
const plateOf = (provinceCode: unknown, source: string): number | null => {
  if (typeof provinceCode !== "number" && typeof provinceCode !== "string") {
    throw new TypeError(
      `${source}: expected a plate code as a number or a string, received ${describeValue(provinceCode)}`
    );
  }
  return provinceByPlate(provinceCode)?.plate ?? null;
};

export { plateOf };
