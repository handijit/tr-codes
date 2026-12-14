// Read from the official sources listed in `SOURCES` (lib/modules/sources.ts), as
// docs/UPDATING.md describes. Every row matches its source word for word; a row changes only
// together with its source.

import { freezeRows } from "../helpers/freeze-rows.helper";
import type { UnitCode } from "../types";

/**
 * UBL-TR Kod Listeleri 1.43, section 1.5: GİB's own unit codes, names as GİB writes them; then
 * the time units of UN/ECE Recommendation 20 that GİB's schematron accepts (`UnitCodeList` of
 * UBL-TR_Codelist.xml), which section 1.5 does not repeat: their names are the Turkish words of
 * Recommendation 20's (hour, day, month, year, minute), since the schematron lists codes only.
 */
const UNIT_CODES: readonly UnitCode[] = /* @__PURE__ */ freezeRows([
  { code: "B32", name: "KG-METRE KARE", validFrom: null, validTo: null },
  { code: "C62", name: "ADET(UNIT)", validFrom: null, validTo: null },
  {
    code: "CCT",
    name: "TON BAŞINA TAŞIMA KAPASİTESİ",
    validFrom: null,
    validTo: null,
  },
  { code: "PR", name: "ÇİFT", validFrom: null, validTo: null },
  { code: "D30", name: "BRÜT KALORİ DEĞERİ", validFrom: null, validTo: null },
  { code: "D40", name: "BİN LİTRE", validFrom: null, validTo: null },
  { code: "GFI", name: "FISSILE İZOTOP GRAMI", validFrom: null, validTo: null },
  { code: "GRM", name: "GRAM", validFrom: null, validTo: null },
  { code: "GT", name: "GROSS TON", validFrom: null, validTo: null },
  { code: "CEN", name: "YÜZ ADET", validFrom: null, validTo: null },
  {
    code: "KPO",
    name: "KİLOGRAM POTASYUM OKSİT",
    validFrom: null,
    validTo: null,
  },
  {
    code: "MND",
    name: "KURUTULMUŞ NET AĞIRLIKLI KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  { code: "3I", name: "KİLOGRAM-ADET", validFrom: null, validTo: null },
  {
    code: "KFO",
    name: "DİFOSFOR PENTAOKSİT KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  { code: "KGM", name: "KİLOGRAM", validFrom: null, validTo: null },
  {
    code: "KHY",
    name: "HİDROJEN PEROKSİT KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  {
    code: "KMA",
    name: "METİL AMİNLERİN KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  { code: "KNI", name: "AZOTUN KİLOGRAMI", validFrom: null, validTo: null },
  {
    code: "KPH",
    name: "KİLOGRAM POTASYUM HİDROKSİT",
    validFrom: null,
    validTo: null,
  },
  {
    code: "KSD",
    name: "%90 KURU ÜRÜN KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  {
    code: "KSH",
    name: "SODYUM HİDROKSİT KİLOGRAMI",
    validFrom: null,
    validTo: null,
  },
  { code: "KUR", name: "URANYUM KİLOGRAMI", validFrom: null, validTo: null },
  { code: "D32", name: "TERAWATT SAAT", validFrom: null, validTo: null },
  { code: "GWH", name: "GİGAWATT SAAT", validFrom: null, validTo: null },
  {
    code: "MWH",
    name: "MEGAWATT SAAT (1000 kW.h)",
    validFrom: null,
    validTo: null,
  },
  { code: "KWH", name: "KİLOWATT SAAT", validFrom: null, validTo: null },
  { code: "KWT", name: "KİLOWATT", validFrom: null, validTo: null },
  { code: "LPA", name: "SAF ALKOL LİTRESİ", validFrom: null, validTo: null },
  { code: "LTR", name: "LİTRE", validFrom: null, validTo: null },
  { code: "MTK", name: "METRE KARE", validFrom: null, validTo: null },
  { code: "DMK", name: "DESİMETRE KARE", validFrom: null, validTo: null },
  { code: "MTQ", name: "METRE KÜP", validFrom: null, validTo: null },
  { code: "MTR", name: "METRE", validFrom: null, validTo: null },
  { code: "NCL", name: "HÜCRE ADEDİ", validFrom: null, validTo: null },
  { code: "CTM", name: "KARAT", validFrom: null, validTo: null },
  { code: "SM3", name: "STANDART METREKÜP", validFrom: null, validTo: null },
  { code: "R9", name: "BİN METRE KÜP", validFrom: null, validTo: null },
  { code: "SET", name: "SET", validFrom: null, validTo: null },
  { code: "T3", name: "BİN ADET", validFrom: null, validTo: null },
  { code: "HUR", name: "SAAT", validFrom: null, validTo: null },
  { code: "DAY", name: "GÜN", validFrom: null, validTo: null },
  { code: "MON", name: "AY", validFrom: null, validTo: null },
  { code: "ANN", name: "YIL", validFrom: null, validTo: null },
  { code: "MIN", name: "DAKİKA", validFrom: null, validTo: null },
]);

export default UNIT_CODES;
