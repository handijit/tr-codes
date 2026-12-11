import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import PACKAGING_TYPES from "../lib/modules/packaging-types";

describe("PACKAGING_TYPES", () => {
  test("should hold GİB's 27 package kinds of section 1.13, two letters each", () => {
    expect(PACKAGING_TYPES.map((row) => row.code).join(" ")).toBe(
      "BA BE BG BH BI BJ BK BX CB CH CI CK CN CR DK DR EC FC JR LV NE SA SU TN VG VL VO"
    );
  });

  test("should carry GİB's Turkish names", () => {
    expect(findCode(PACKAGING_TYPES, "BA")).toEqual({
      code: "BA",
      name: "Varil",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(PACKAGING_TYPES, "bg")?.name).toBe("Torba");
    expect(findCode(PACKAGING_TYPES, "BI")?.name).toBe("Çöp kutusu");
  });
});
