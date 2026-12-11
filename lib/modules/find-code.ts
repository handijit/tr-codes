import type { ReferenceRow } from "../types";
import { contractKey } from "../helpers/contract-key.helper";
import { describeValue } from "../helpers/describe-value.helper";

// A key index per frozen table and rows, built on the first lookup; a table that can change is
// searched row by row.
const indexes = new WeakMap<
  readonly ReferenceRow[],
  Map<string, ReferenceRow>
>();

const indexOf = (
  table: readonly ReferenceRow[]
): Map<string, ReferenceRow> | null => {
  let index = indexes.get(table);
  if (index) return index;
  if (!Object.isFrozen(table) || !table.every((row) => Object.isFrozen(row)))
    return null;
  index = new Map();
  for (const row of table) {
    const key = contractKey(row.code);
    if (!index.has(key)) index.set(key, row); // the first row wins, as a search would
  }
  indexes.set(table, index);
  return index;
};

/**
 * Finds the row of a reference table by its code, or returns `null`. Codes are compared by the
 * data contract's key (§8.4): case, Turkish letters and runs of space are ignored
 * ("c62 " finds "C62", "34-sile" finds "34-ŞİLE", "55-19  mayıs" finds "55-19 MAYIS").
 * Whether the row is in force on a day is `isInForce`'s question.
 */
const findCode = <Row extends ReferenceRow>(
  table: readonly Row[],
  code: string
): Row | null => {
  if (!Array.isArray(table)) {
    throw new TypeError(
      `findCode: expected the table as an array of rows, received ${describeValue(table)}`
    );
  }
  if (typeof code !== "string") {
    throw new TypeError(
      `findCode: expected the code as a string, received ${describeValue(code)}`
    );
  }
  const wanted = contractKey(code);
  const index = indexOf(table);
  if (index) return (index.get(wanted) as Row | undefined) ?? null;
  return table.find((row) => contractKey(row.code) === wanted) ?? null;
};

export default findCode;
