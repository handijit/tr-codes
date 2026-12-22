// Every table of the package by its constant's name, and the fingerprint the tests pin each one
// with: a change to any field of any row turns a test red until it is recorded with its source.
import { createHash } from "node:crypto";

import COUNTRIES from "../../lib/modules/countries";
import CURRENCIES from "../../lib/modules/currencies";
import DISTRICTS from "../../lib/modules/districts";
import FIXED_HOLIDAY_RULES from "../../lib/modules/fixed-holiday-rules";
import INCOTERMS from "../../lib/modules/incoterms";
import PACKAGING_TYPES from "../../lib/modules/packaging-types";
import PAYMENT_MEANS_CODES from "../../lib/modules/payment-means-codes";
import RELIGIOUS_HOLIDAY_DATES from "../../lib/modules/religious-holiday-dates";
import RELIGIOUS_HOLIDAY_RULES from "../../lib/modules/religious-holiday-rules";
import SCENARIOS from "../../lib/modules/scenarios";
import STATUTORY_DEADLINES from "../../lib/modules/statutory-deadlines";
import STATUTORY_LIMITS from "../../lib/modules/statutory-limits";
import TAX_EXEMPTION_REASONS from "../../lib/modules/tax-exemption-reasons";
import TAX_TYPES from "../../lib/modules/tax-types";
import TRANSPORT_MODES from "../../lib/modules/transport-modes";
import UNIT_CODES from "../../lib/modules/unit-codes";
import WITHHOLDING_SHARES from "../../lib/modules/withholding-shares";
import WITHHOLDINGS from "../../lib/modules/withholdings";
import type { ReferenceRow } from "../../lib/types";

/** Every table, by the name of the constant that holds it. */
const TABLE_ROWS: Readonly<Record<string, readonly ReferenceRow[]>> = {
  UNIT_CODES,
  TAX_TYPES,
  TAX_EXEMPTION_REASONS,
  WITHHOLDINGS,
  WITHHOLDING_SHARES,
  TRANSPORT_MODES,
  PACKAGING_TYPES,
  INCOTERMS,
  COUNTRIES,
  PAYMENT_MEANS_CODES,
  CURRENCIES,
  DISTRICTS,
  FIXED_HOLIDAY_RULES,
  RELIGIOUS_HOLIDAY_RULES,
  RELIGIOUS_HOLIDAY_DATES,
  SCENARIOS,
  STATUTORY_DEADLINES,
  STATUTORY_LIMITS,
};

/** The SHA-256 of a value's JSON: every field of every row, in order. */
const digestOf = (value: unknown): string =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

/**
 * The digest of each table as released. A new source version changes it on purpose: record the
 * source in `SOURCES`, raise `CODES_VERSION`, and update the digest with the changed rows named in
 * the CHANGELOG (docs/UPDATING.md).
 */
const TABLE_DIGESTS: Readonly<Record<string, string>> = {
  UNIT_CODES:
    "f0748765f3fb6f042940f266db6e04e36edd279391557d97dc72b9f55177c346",
  TAX_TYPES: "1f1969287f14843bae7518f69aa12a45ec35806568836238056ed5c4cc6d1b35",
  TAX_EXEMPTION_REASONS:
    "baeb8cd452abc141b3f72e0a088b8afd234b4e15da4d93a2100dc8f04b619601",
  WITHHOLDINGS:
    "654242df17d7c0baa3b2c26afacc594fc5b8df6e6cb9ff7dae8925e1b1cf7785",
  WITHHOLDING_SHARES:
    "85d5b48480651918a898b1e9cf0d69d35c03d891fb1d9706d6af0d85d9c1a9d3",
  TRANSPORT_MODES:
    "9a4a80817b61befacc058d23a2116a736fc21694490b38bd18276622269d5a7d",
  PACKAGING_TYPES:
    "8369bc511bb7e7608f73c76959228951584d50cbe860a5a7db28561011c507ae",
  INCOTERMS: "e7ad40c4c636dccc5ed0349399d03844d9a5b4c3988f80b73902cdd8522bc185",
  COUNTRIES: "5b0c325c4e6cc2d926f296ae5f9faf67debeb6adb706bfc4f3886446084d0461",
  PAYMENT_MEANS_CODES:
    "98aae365007835972d5b5f8ab255fb326e15c9b123fe2e905c0e7877c3e9f826",
  CURRENCIES:
    "4528948cd31b53034b6dc2d4bc82422e87bcfbe6acd54fa72c540b13733ce71b",
  DISTRICTS: "8db7022cbd9a4b72f09fca3391633c013ef9a76a6705d792af718630b8a191aa",
  FIXED_HOLIDAY_RULES:
    "801acd47b27d7add8d5c93329dd66dc77977b335fbd15b3a4453d205077b1648",
  RELIGIOUS_HOLIDAY_RULES:
    "905b7b1ff72f35992c3e643ba560112e3361799e6f55d978147cc76beb922754",
  RELIGIOUS_HOLIDAY_DATES:
    "6ffa6f9497d504578cb32015ed88abd3073e1df6f56e6e6c142b1845d641769e",
  SCENARIOS: "059f1f7885eb56276785cc3c420a2239b9f5581fe6b9465e9017843236371e67",
  STATUTORY_DEADLINES:
    "aa0aa42ccdd90129690cef6909f24212df996427d08cf95efae37c688a443fa4",
  STATUTORY_LIMITS:
    "6cdd318615d408737f6d8bc75ee0f7014992a9384dd6242e67ee3940c7c2b172",
};

/** The digest of `SOURCES` as released. */
const SOURCES_DIGEST =
  "1a6efb69e78b8e4e2fbf8fb461fdd0a8b4d2044be988aaba5a6d17ef003d16d4";

/** A calendar day, `YYYY-MM-DD`. */
const CALENDAR_DAY = /^\d{4}-\d{2}-\d{2}$/;

export { CALENDAR_DAY, digestOf, SOURCES_DIGEST, TABLE_DIGESTS, TABLE_ROWS };
