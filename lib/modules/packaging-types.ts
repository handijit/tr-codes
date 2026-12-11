// Read from the official sources listed in `SOURCES` (lib/modules/sources.ts), as
// docs/UPDATING.md describes. Every row matches its source word for word; a row changes only
// together with its source.

import { freezeRows } from "../helpers/freeze-rows.helper";
import type { PackagingType } from "../types";

/** UBL-TR Kod Listeleri 1.43, section 1.13 (PackagingTypeCode). */
const PACKAGING_TYPES: readonly PackagingType[] = /* @__PURE__ */ freezeRows([
  { code: "BA", name: "Varil", validFrom: null, validTo: null },
  { code: "BE", name: "Bohça", validFrom: null, validTo: null },
  { code: "BG", name: "Torba", validFrom: null, validTo: null },
  { code: "BH", name: "Demet", validFrom: null, validTo: null },
  { code: "BI", name: "Çöp kutusu", validFrom: null, validTo: null },
  { code: "BJ", name: "Kova", validFrom: null, validTo: null },
  { code: "BK", name: "Sepet", validFrom: null, validTo: null },
  { code: "BX", name: "Kutu", validFrom: null, validTo: null },
  { code: "CB", name: "Bira kasası", validFrom: null, validTo: null },
  { code: "CH", name: "Sandık", validFrom: null, validTo: null },
  { code: "CI", name: "Teneke kutu", validFrom: null, validTo: null },
  { code: "CK", name: "Fıçı", validFrom: null, validTo: null },
  { code: "CN", name: "Konteyner", validFrom: null, validTo: null },
  { code: "CR", name: "Kasa", validFrom: null, validTo: null },
  { code: "DK", name: "Karton kasa", validFrom: null, validTo: null },
  { code: "DR", name: "Bidon", validFrom: null, validTo: null },
  { code: "EC", name: "Plastik torba", validFrom: null, validTo: null },
  { code: "FC", name: "Meyve kasası", validFrom: null, validTo: null },
  { code: "JR", name: "Kavanoz", validFrom: null, validTo: null },
  { code: "LV", name: "Liftvan", validFrom: null, validTo: null },
  { code: "NE", name: "Ambalajsız", validFrom: null, validTo: null },
  { code: "SA", name: "Çuval", validFrom: null, validTo: null },
  { code: "SU", name: "Bavul", validFrom: null, validTo: null },
  { code: "TN", name: "Teneke", validFrom: null, validTo: null },
  { code: "VG", name: "Dökme gaz", validFrom: null, validTo: null },
  { code: "VL", name: "Dökme sıvı", validFrom: null, validTo: null },
  { code: "VO", name: "Dökme katı", validFrom: null, validTo: null },
]);

export default PACKAGING_TYPES;
