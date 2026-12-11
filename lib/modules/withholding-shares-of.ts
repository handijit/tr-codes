import type { AcceptedWithholdingShare } from "../types";
import WITHHOLDING_SHARES from "./withholding-shares";
import { describeValue } from "../helpers/describe-value.helper";

// The shares by withholding code, built on the first lookup.
let byCode: Map<string, readonly AcceptedWithholdingShare[]> | null = null;

const index = (): Map<string, readonly AcceptedWithholdingShare[]> => {
  if (byCode !== null) return byCode;
  const groups = new Map<string, AcceptedWithholdingShare[]>();
  for (const row of WITHHOLDING_SHARES) {
    const group = groups.get(row.withholdingCode) ?? [];
    group.push(row);
    groups.set(row.withholdingCode, group);
  }
  byCode = new Map(
    [...groups].map(([code, rows]) => [code, Object.freeze(rows)] as const)
  );
  return byCode;
};

const NONE: readonly AcceptedWithholdingShare[] = Object.freeze([]);

/**
 * The shares GİB's e-invoice schematron accepts with a withholding code (`WITHHOLDING_SHARES`),
 * in GİB's order; empty for a code the schematron does not know. The code is trimmed; it is
 * digits, so case and Turkish letters do not arise. Neither the schematron nor the code list
 * dates a share: which one a document uses is the issuer's (KDV Genel Uygulama Tebliği). A
 * share listed passes GİB's percent check only; its code must also be in `WITHHOLDINGS` (the
 * schematron's `WithholdingTaxType`), which 650 is not, so a document with 650 fails GİB's check
 * whatever its share.
 */
const withholdingSharesOf = (
  code: string
): readonly AcceptedWithholdingShare[] => {
  if (typeof code !== "string") {
    throw new TypeError(
      `withholdingSharesOf: expected the code as a string, received ${describeValue(code)}`
    );
  }
  return index().get(code.trim()) ?? NONE;
};

export default withholdingSharesOf;
