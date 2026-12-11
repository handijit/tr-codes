// Read from the official sources listed in `SOURCES` (lib/modules/sources.ts), as
// docs/UPDATING.md describes. Every row matches its source word for word; a row changes only
// together with its source.

import { freezeRows } from "../helpers/freeze-rows.helper";
import type { Incoterm } from "../types";

/** UBL-TR Kod Listeleri 1.43, section 1.14 (DeliveryTerms/ID, schemeID "INCOTERMS"). */
const INCOTERMS: readonly Incoterm[] = /* @__PURE__ */ freezeRows([
  {
    code: "CFR",
    name: "Masraflar ve Navlun / Cost and Freight",
    validFrom: null,
    validTo: null,
  },
  {
    code: "CIF",
    name: "Masraflar, Sigorta ve Navlun / Cost,İnsurance And Freight",
    validFrom: null,
    validTo: null,
  },
  {
    code: "CIP",
    name: "Taşıma ve Sigorta Ödenmiş Olarak / Carriage and Insured Paid To",
    validFrom: null,
    validTo: null,
  },
  {
    code: "CPT",
    name: "Taşıma Ödenmiş Olarak / Carriage Paid To",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DAF",
    name: "Sınırda Teslim / Delivered At Frontier",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DAP",
    name: "Belirlenen Yerde Teslim / Delivered At Place",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DPU",
    name: "Belirlenmiş Yerde Boşaltılmış Olarak Teslim/ Delivered at Place Unloaded",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DDP",
    name: "Gümrük Vergileri Ödenmiş Olarak / Delivered Duty Paid",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DDU",
    name: "Gümrük Resmi Ödenmemiş Olarak Teslim / Delivered Duty Unpaid",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DEQ",
    name: "Rıhtımda Teslim (Gümrük Vergi ve Harçları Ödenmiş Olarak )/Delivered Ex Quay",
    validFrom: null,
    validTo: null,
  },
  {
    code: "DES",
    name: "Gemide Teslim / Delivered Ex Ship",
    validFrom: null,
    validTo: null,
  },
  {
    code: "EXW",
    name: "İşyerinde Teslim / Ex Works",
    validFrom: null,
    validTo: null,
  },
  {
    code: "FAS",
    name: "Gemi Doğrultusunda Masrafsız / Free Alongside Ship ( FAS)",
    validFrom: null,
    validTo: null,
  },
  {
    code: "FCA",
    name: "Taşıyıcıya Masrafsız / Free Carrier",
    validFrom: null,
    validTo: null,
  },
  {
    code: "FOB",
    name: "Gemide Masrafsız / Free On Board",
    validFrom: null,
    validTo: null,
  },
]);

export default INCOTERMS;
