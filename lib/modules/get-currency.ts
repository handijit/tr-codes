import type { Currency } from "../types";
import findCode from "./find-code";
import CURRENCIES from "./currencies";

/** Finds a currency or unit of account by its code ("usd", " HAS-G"), or returns `null`. */
const getCurrency = (code: string): Currency | null =>
  findCode(CURRENCIES, code);

export default getCurrency;
