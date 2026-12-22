import { freezeRows } from "../helpers/freeze-rows.helper";
import type { TableInfo } from "../types";
import COUNTRIES from "./countries";
import CURRENCIES from "./currencies";
import DISTRICTS from "./districts";
import FIXED_HOLIDAY_RULES from "./fixed-holiday-rules";
import INCOTERMS from "./incoterms";
import PACKAGING_TYPES from "./packaging-types";
import PAYMENT_MEANS_CODES from "./payment-means-codes";
import RELIGIOUS_HOLIDAY_DATES from "./religious-holiday-dates";
import RELIGIOUS_HOLIDAY_RULES from "./religious-holiday-rules";
import SCENARIOS from "./scenarios";
import STATUTORY_DEADLINES from "./statutory-deadlines";
import STATUTORY_LIMITS from "./statutory-limits";
import TAX_EXEMPTION_REASONS from "./tax-exemption-reasons";
import TAX_TYPES from "./tax-types";
import TRANSPORT_MODES from "./transport-modes";
import UNIT_CODES from "./unit-codes";
import WITHHOLDING_SHARES from "./withholding-shares";
import WITHHOLDINGS from "./withholdings";

const GIB = ["gib-ubltr-code-lists"];

// Every reference row's span (data contract §1).
const VALIDITY = { valid_from: "date", valid_to: "date" } as const;

const buildTables = (): readonly TableInfo[] =>
  freezeRows(
    (
      [
        {
          name: "trcodes_unit",
          class: "reference",
          columns: { code: "text", name: "text", ...VALIDITY },
          constant: "UNIT_CODES",
          rows: UNIT_CODES.length,
          codeOrigin: "official",
          sources: [...GIB, "gib-ubltr-schematron"],
        },
        {
          name: "trcodes_tax_type",
          class: "reference",
          columns: {
            code: "text",
            name: "text",
            short_name: "text",
            title: "text",
            ...VALIDITY,
          },
          constant: "TAX_TYPES",
          rows: TAX_TYPES.length,
          codeOrigin: "official",
          sources: [
            ...GIB,
            "gib-ubltr-schematron",
            "gib-accommodation-tax-notice",
          ],
        },
        {
          name: "trcodes_tax_exemption",
          class: "reference",
          columns: {
            code: "text",
            group: "text",
            name: "text",
            note: "text",
            ...VALIDITY,
          },
          constant: "TAX_EXEMPTION_REASONS",
          rows: TAX_EXEMPTION_REASONS.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_withholding",
          class: "reference",
          columns: {
            code: "text",
            name: "text",
            title: "text",
            numerator: "integer",
            denominator: "integer",
            ...VALIDITY,
          },
          constant: "WITHHOLDINGS",
          rows: WITHHOLDINGS.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_withholding_share",
          class: "reference",
          columns: {
            code: "text",
            withholding_code: "text",
            numerator: "integer",
            denominator: "integer",
            ...VALIDITY,
          },
          constant: "WITHHOLDING_SHARES",
          rows: WITHHOLDING_SHARES.length,
          codeOrigin: "official",
          sources: ["gib-ubltr-schematron"],
        },
        {
          name: "trcodes_transport_mode",
          class: "reference",
          columns: { code: "text", name: "text", ...VALIDITY },
          constant: "TRANSPORT_MODES",
          rows: TRANSPORT_MODES.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_packaging_type",
          class: "reference",
          columns: { code: "text", name: "text", ...VALIDITY },
          constant: "PACKAGING_TYPES",
          rows: PACKAGING_TYPES.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_incoterm",
          class: "reference",
          columns: { code: "text", name: "text", ...VALIDITY },
          constant: "INCOTERMS",
          rows: INCOTERMS.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_country",
          class: "reference",
          columns: { code: "text", name: "text", ...VALIDITY },
          constant: "COUNTRIES",
          rows: COUNTRIES.length,
          codeOrigin: "official",
          sources: ["gib-ubltr-schematron", "un-m49"],
        },
        {
          name: "trcodes_payment_means",
          class: "reference",
          columns: { code: "text", ...VALIDITY },
          constant: "PAYMENT_MEANS_CODES",
          rows: PAYMENT_MEANS_CODES.length,
          codeOrigin: "official",
          sources: ["gib-ubltr-schematron"],
        },
        {
          name: "trcodes_currency",
          class: "reference",
          columns: {
            code: "text",
            numeric_code: "text",
            minor_unit: "integer",
            name: "text",
            name_tr: "text",
            iso: "boolean",
            fund: "boolean",
            ...VALIDITY,
          },
          constant: "CURRENCIES",
          rows: CURRENCIES.length,
          codeOrigin: "official",
          sources: ["iso-4217", "tcmb-indicative-rates", "law-5083"],
        },
        {
          name: "trcodes_district",
          class: "reference",
          columns: {
            code: "text",
            province_code: "integer",
            name: "text",
            ...VALIDITY,
          },
          constant: "DISTRICTS",
          rows: DISTRICTS.length,
          codeOrigin: "composite",
          sources: [
            "icisleri-district-selector",
            "icisleri-districts",
            "icisleri-metropolitan",
          ],
        },
        {
          name: "trcodes_fixed_holiday_rule",
          class: "reference",
          columns: {
            code: "text",
            name: "text",
            month: "integer",
            day: "integer",
            eve: "boolean",
            ...VALIDITY,
          },
          constant: "FIXED_HOLIDAY_RULES",
          rows: FIXED_HOLIDAY_RULES.length,
          codeOrigin: "package",
          sources: ["law-2429"],
        },
        {
          name: "trcodes_religious_holiday_rule",
          class: "reference",
          columns: { code: "text", name: "text", days: "integer", ...VALIDITY },
          constant: "RELIGIOUS_HOLIDAY_RULES",
          rows: RELIGIOUS_HOLIDAY_RULES.length,
          codeOrigin: "package",
          sources: ["law-2429"],
        },
        {
          name: "trcodes_religious_holiday_date",
          class: "reference",
          columns: {
            code: "text",
            feast: "text",
            first_day: "date",
            ...VALIDITY,
          },
          constant: "RELIGIOUS_HOLIDAY_DATES",
          rows: RELIGIOUS_HOLIDAY_DATES.length,
          codeOrigin: "composite",
          sources: [
            "diyanet-religious-days",
            "diyanet-hijri-method",
            "diyanet-official-holidays",
          ],
        },
        {
          name: "trcodes_scenario",
          class: "reference",
          columns: {
            code: "text",
            description: "text",
            document: "text",
            ...VALIDITY,
          },
          constant: "SCENARIOS",
          rows: SCENARIOS.length,
          codeOrigin: "official",
          sources: GIB,
        },
        {
          name: "trcodes_statutory_deadline",
          class: "reference",
          columns: {
            code: "text",
            name: "text",
            subject: "text",
            span: "text",
            taxpayer: "text",
            upload: "text",
            anchor: "text",
            days: "integer",
            months: "integer",
            day: "integer",
            roll: "boolean",
            first_period: "text",
            source: "text",
            ...VALIDITY,
          },
          constant: "STATUTORY_DEADLINES",
          rows: STATUTORY_DEADLINES.length,
          codeOrigin: "package",
          sources: [
            "gib-efatura-integration-guide",
            "edefter-communique-1",
            "edefter-communique-3",
            "edefter-communique-4",
            "edefter-communique-5",
            "edefter-communique-6",
            "law-193",
            "law-5520",
            "law-213",
            "gib-vuk-circular-202",
          ],
        },
        {
          name: "trcodes_statutory_limit",
          class: "reference",
          columns: {
            code: "text",
            name: "text",
            subject: "text",
            ledger: "text",
            value: "integer",
            unit: "text",
            source: "text",
            ...VALIDITY,
          },
          constant: "STATUTORY_LIMITS",
          rows: STATUTORY_LIMITS.length,
          codeOrigin: "package",
          sources: [
            "law-213",
            "vuk-communique-588",
            "vuk-communique-509",
            "law-6102",
            "tcmb-communique-2026-4",
          ],
        },
      ] satisfies TableInfo[]
    ).map((table) => ({
      ...table,
      // Nobody may edit a declaration either: its columns and sources are frozen with it.
      columns: Object.freeze(table.columns),
      sources: Object.freeze([...table.sources]),
    }))
  );

/**
 * The package's tables, one per exported constant: the name each would have as a database table
 * (the `trcodes_` prefix is reserved for them), the constant that holds it, its size, where its
 * codes come from and its sources.
 */
const TABLES: readonly TableInfo[] = /* @__PURE__ */ buildTables();

export default TABLES;
