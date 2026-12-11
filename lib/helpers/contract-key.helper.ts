import { foldTurkish } from "@handijitcom/tr";

/**
 * The data contract's key, the same rule as `uniqueKey` of `@handijitcom/data`: Turkish letters
 * and accents folded ("IŞIK", "ışık" and "Isik" give one key), surrounding space trimmed, runs of
 * space made one, upper case. A non-string is `foldTurkish`'s TypeError.
 */
const contractKey = (value: string): string =>
  foldTurkish(value.normalize("NFC")).trim().replace(/\s+/g, " ").toUpperCase();

export { contractKey };
