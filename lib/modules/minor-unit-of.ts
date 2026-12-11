import CURRENCIES from "./currencies";
import { describeValue } from "../helpers/describe-value.helper";

/**
 * The digits after the decimal point an amount in a currency is kept to (TRY 2, JPY 0, KWD 3,
 * HAS-G 3): the `d` of the data contract's `Kurus` scale. Throws a RangeError for a code that
 * is not in the table or that ISO 4217 gives no minor unit (gold, SDR: "N.A.").
 */
const minorUnitOf = (code: string): number => {
  if (typeof code !== "string") {
    throw new TypeError(
      `minorUnitOf: expected a currency code as a string, received ${describeValue(code)}`
    );
  }
  const currency = CURRENCIES.find((row) => row.code === code);
  if (currency === undefined) {
    throw new RangeError(
      `minorUnitOf: ${JSON.stringify(code)} is not a currency code`
    );
  }
  if (currency.minorUnit === null) {
    throw new RangeError(`minorUnitOf: ISO 4217 gives ${code} no minor unit`);
  }
  return currency.minorUnit;
};

export default minorUnitOf;
