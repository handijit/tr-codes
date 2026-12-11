// Read from the official sources listed in `SOURCES` (lib/modules/sources.ts), as
// docs/UPDATING.md describes. Every row matches its source word for word; a row changes only
// together with its source.

import { freezeRows } from "../helpers/freeze-rows.helper";
import type { TransportMode } from "../types";

/** UBL-TR Kod Listeleri 1.43, section 1.10 (TransportModeCode). */
const TRANSPORT_MODES: readonly TransportMode[] = /* @__PURE__ */ freezeRows([
  { code: "1", name: "Denizyolu", validFrom: null, validTo: null },
  { code: "2", name: "Demiryolu", validFrom: null, validTo: null },
  { code: "3", name: "Karayolu", validFrom: null, validTo: null },
  { code: "4", name: "Havayolu", validFrom: null, validTo: null },
  { code: "5", name: "Posta", validFrom: null, validTo: null },
  { code: "6", name: "Çok araçlı", validFrom: null, validTo: null },
  { code: "7", name: "Sabit taşıma tesisleri", validFrom: null, validTo: null },
  { code: "8", name: "İç su taşımacılığı", validFrom: null, validTo: null },
]);

export default TRANSPORT_MODES;
