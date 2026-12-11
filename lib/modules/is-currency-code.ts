import CURRENCIES from "./currencies";

/**
 * Tells whether a value is, exactly, a currency code of the table: the check a `currency` column
 * is written against. No trimming and no case folding: "usd" is not a stored code.
 */
const isCurrencyCode = (value: unknown): value is string =>
  typeof value === "string" &&
  CURRENCIES.some((currency) => currency.code === value);

export default isCurrencyCode;
