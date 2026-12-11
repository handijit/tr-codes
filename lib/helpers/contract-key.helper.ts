import { foldTurkish } from "@handijitcom/tr";

// A combining mark outside the Combining Diacritical Marks block (U+0300 to U+036F): a Cyrillic,
// Hebrew or Indic mark, an enclosing circle. The key has always kept these as they are and dropped
// only the block's accents ("ç" is "c", "क़" stays "क़"). `foldTurkish` drops every mark, so text
// that holds one is folded piece by piece around its marks.
const OTHER_MARKS = /((?:(?![\u0300-\u036f])\p{M})+)/u;
const WHITESPACE_RUN = /\s+/g;
// A space at either end of a piece, past the accents the fold drops.
const LEADING_SPACE = /^[\u0300-\u036f]*\s/;
const TRAILING_SPACE = /\s[\u0300-\u036f]*$/;

/**
 * `foldTurkish` of a piece between two kept marks. `foldTurkish` trims, but a space at either end
 * of the piece is a space of the whole text, so it is put back; the key makes every run of space
 * one space anyway.
 */
const foldPiece = (piece: string): string => {
  const folded = foldTurkish(piece);
  const leading = LEADING_SPACE.test(piece) ? " " : "";
  const trailing = folded !== "" && TRAILING_SPACE.test(piece) ? " " : "";
  return `${leading}${folded}${trailing}`;
};

/**
 * The data contract's key (§8.4): folded (Turkish lower case, "ç ğ ı ö ş ü" and the accents of
 * U+0300 to U+036F to plain letters), trimmed, inner runs of white space made one space, upper
 * case. A non-string is `foldTurkish`'s TypeError.
 */
const contractKey = (value: string): string => {
  const folded = foldTurkish(value);
  const decomposed = value.normalize("NFD");
  const key = OTHER_MARKS.test(decomposed)
    ? decomposed
        .split(OTHER_MARKS)
        // split keeps each captured run of marks at an odd index.
        .map((piece, index) => (index % 2 === 1 ? piece : foldPiece(piece)))
        .join("")
    : folded;
  return key.trim().replace(WHITESPACE_RUN, " ").toUpperCase();
};

export { contractKey };
