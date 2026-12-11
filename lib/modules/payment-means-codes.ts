// Read from the official sources listed in `SOURCES` (lib/modules/sources.ts), as
// docs/UPDATING.md describes. Every row matches its source word for word; a row changes only
// together with its source.

import type { PaymentMeansCode } from "../types";
import { freezeRows } from "../helpers/freeze-rows.helper";

/**
 * The payment means codes GİB's e-invoice validation accepts (`PaymentMeansCodeTypeList` of the
 * e-Fatura package's `schematron/UBL-TR_Codelist.xml`), in its order: the codes of UN/EDIFACT
 * 4461 (d06a) as UBL-TR Kod Listeleri section 1.6 prescribes. GİB's files carry no names; the
 * names are UN/EDIFACT's (see the README's "Not included").
 */
const PAYMENT_MEANS_CODES: readonly PaymentMeansCode[] =
  /* @__PURE__ */ freezeRows([
    { code: "1", validFrom: null, validTo: null },
    { code: "2", validFrom: null, validTo: null },
    { code: "3", validFrom: null, validTo: null },
    { code: "4", validFrom: null, validTo: null },
    { code: "5", validFrom: null, validTo: null },
    { code: "6", validFrom: null, validTo: null },
    { code: "7", validFrom: null, validTo: null },
    { code: "8", validFrom: null, validTo: null },
    { code: "9", validFrom: null, validTo: null },
    { code: "10", validFrom: null, validTo: null },
    { code: "11", validFrom: null, validTo: null },
    { code: "12", validFrom: null, validTo: null },
    { code: "13", validFrom: null, validTo: null },
    { code: "14", validFrom: null, validTo: null },
    { code: "15", validFrom: null, validTo: null },
    { code: "16", validFrom: null, validTo: null },
    { code: "17", validFrom: null, validTo: null },
    { code: "18", validFrom: null, validTo: null },
    { code: "19", validFrom: null, validTo: null },
    { code: "20", validFrom: null, validTo: null },
    { code: "21", validFrom: null, validTo: null },
    { code: "22", validFrom: null, validTo: null },
    { code: "23", validFrom: null, validTo: null },
    { code: "24", validFrom: null, validTo: null },
    { code: "25", validFrom: null, validTo: null },
    { code: "26", validFrom: null, validTo: null },
    { code: "27", validFrom: null, validTo: null },
    { code: "28", validFrom: null, validTo: null },
    { code: "29", validFrom: null, validTo: null },
    { code: "30", validFrom: null, validTo: null },
    { code: "31", validFrom: null, validTo: null },
    { code: "32", validFrom: null, validTo: null },
    { code: "33", validFrom: null, validTo: null },
    { code: "34", validFrom: null, validTo: null },
    { code: "35", validFrom: null, validTo: null },
    { code: "36", validFrom: null, validTo: null },
    { code: "37", validFrom: null, validTo: null },
    { code: "38", validFrom: null, validTo: null },
    { code: "39", validFrom: null, validTo: null },
    { code: "40", validFrom: null, validTo: null },
    { code: "41", validFrom: null, validTo: null },
    { code: "42", validFrom: null, validTo: null },
    { code: "43", validFrom: null, validTo: null },
    { code: "44", validFrom: null, validTo: null },
    { code: "45", validFrom: null, validTo: null },
    { code: "46", validFrom: null, validTo: null },
    { code: "47", validFrom: null, validTo: null },
    { code: "48", validFrom: null, validTo: null },
    { code: "49", validFrom: null, validTo: null },
    { code: "50", validFrom: null, validTo: null },
    { code: "51", validFrom: null, validTo: null },
    { code: "52", validFrom: null, validTo: null },
    { code: "53", validFrom: null, validTo: null },
    { code: "60", validFrom: null, validTo: null },
    { code: "61", validFrom: null, validTo: null },
    { code: "62", validFrom: null, validTo: null },
    { code: "63", validFrom: null, validTo: null },
    { code: "64", validFrom: null, validTo: null },
    { code: "65", validFrom: null, validTo: null },
    { code: "66", validFrom: null, validTo: null },
    { code: "67", validFrom: null, validTo: null },
    { code: "70", validFrom: null, validTo: null },
    { code: "74", validFrom: null, validTo: null },
    { code: "75", validFrom: null, validTo: null },
    { code: "76", validFrom: null, validTo: null },
    { code: "77", validFrom: null, validTo: null },
    { code: "78", validFrom: null, validTo: null },
    { code: "91", validFrom: null, validTo: null },
    { code: "92", validFrom: null, validTo: null },
    { code: "93", validFrom: null, validTo: null },
    { code: "94", validFrom: null, validTo: null },
    { code: "95", validFrom: null, validTo: null },
    { code: "96", validFrom: null, validTo: null },
    { code: "97", validFrom: null, validTo: null },
    { code: "ZZZ", validFrom: null, validTo: null },
  ]);

export default PAYMENT_MEANS_CODES;
