import type { AcceptedWithholdingShare } from "../types";
import { freezeRows } from "../helpers/freeze-rows.helper";

/**
 * The `WithholdingTaxTypeWithPercent` list of GİB's e-invoice schematron
 * (`schematron/UBL-TR_Codelist.xml`, e-Fatura package, file of 2026-08-21), as GİB writes it and
 * in GİB's order: each value is a withholding code followed by the percent of the VAT withheld
 * (`60130`: code 601, 30 %).
 */
const SCHEMATRON_VALUES =
  "60130,60140,60290,60350,60370,60450,60550,60690,60790,60890,60950,60970,61090,61190," +
  "61270,61290,61370,61390,61450,61550,61570,61650,61770,61870,61970,62070,62190,62290," +
  "62350,62420,62530,62620,65090,65050,65070,65020,65030,62740,62750,801100,802100," +
  "803100,804100,805100,806100,807100,808100,809100,810100,811100,812100,813100,814100," +
  "815100,816100,817100,818100,819100,820100,821100,822100,823100,824100,825100";

/**
 * The withholding codes and the shares GİB's schematron accepts with each, one row per value
 * of `SCHEMATRON_VALUES`: the value as the row's `code`, its first three digits as the
 * withholding code and the percent as tenths (data contract: a fraction, never a decimal). The
 * list names no day for any pair.
 *
 * It holds every `WITHHOLDINGS` code with that table's share, a second share for seven codes
 * (601 3/10, 603 5/10, 609 5/10, 612 7/10, 613 7/10, 615 5/10, 627 4/10), and 650 with 2, 3, 5,
 * 7 and 9 tenths, which "UBL-TR Kod Listeleri" V1.43 does not name.
 *
 * A pair listed here is not by itself a valid one: the schematron's `WithholdingTaxTotalCheck`
 * (`UBL-TR_Common_Schematron.xml`) first asks for the code in its `WithholdingTaxType` list,
 * which holds exactly the `WITHHOLDINGS` codes (601–627, 801–825) and no 650, and only then for
 * the code and percent here. So every 650 pair fails GİB's check; the rows keep GİB's list as
 * written.
 */
const WITHHOLDING_SHARES: readonly AcceptedWithholdingShare[] =
  /* @__PURE__ */ freezeRows(
    SCHEMATRON_VALUES.split(",").map((value) => ({
      code: value,
      withholdingCode: value.slice(0, 3),
      numerator: Number(value.slice(3)) / 10,
      denominator: 10,
      validFrom: null,
      validTo: null,
    }))
  );

export default WITHHOLDING_SHARES;
