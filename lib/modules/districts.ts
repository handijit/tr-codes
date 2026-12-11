import type { District } from "../types";
import { DISTRICT_NAMES } from "../constants/districts.constants";
import { freezeRows } from "../helpers/freeze-rows.helper";

const buildDistricts = (): readonly District[] =>
  freezeRows(
    DISTRICT_NAMES.flatMap((names, index) =>
      names.map((name) => ({
        // No public list numbers districts: the plate code and the Ministry's name are the code.
        code: `${String(index + 1).padStart(2, "0")}-${name}`,
        provinceCode: index + 1,
        name,
        validFrom: null,
        validTo: null,
      }))
    )
  );

/** Every district, in plate-code order and the Ministry of the Interior's order within a province. */
const DISTRICTS: readonly District[] = /* @__PURE__ */ buildDistricts();

export default DISTRICTS;
