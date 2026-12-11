import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import SCENARIOS from "../lib/modules/scenarios";

describe("SCENARIOS", () => {
  test("should hold GİB's 16 scenarios of section 2.2, in GİB's order", () => {
    expect(SCENARIOS.map((row) => row.code).join(" ")).toBe(
      "TEMELFATURA TICARIFATURA YOLCUBERABERFATURA EARSIVFATURA IHRACAT OZELFATURA KAMU HKS STDKODFATURA TEMELIRSALIYE HKSIRSALIYE ENERJI ILAC_TIBBICIHAZ YATIRIMTESVIK IDIS IDISIRSALIYE"
    );
  });

  test("should keep GİB's description word for word", () => {
    expect(findCode(SCENARIOS, "TICARIFATURA")).toEqual({
      code: "TICARIFATURA",
      description: "Ticari Fatura sürecini belirtir.",
      document: "invoice",
      validFrom: null,
      validTo: null,
    });
    expect(findCode(SCENARIOS, "earsivfatura")?.description).toBe(
      "e-Arşiv Fatura sürecini belirtir."
    );
  });

  test("should tag the three despatch advice scenarios, whose description names irsaliye", () => {
    expect(
      SCENARIOS.filter((row) => row.document === "despatch").map(
        (row) => row.code
      )
    ).toEqual(["TEMELIRSALIYE", "HKSIRSALIYE", "IDISIRSALIYE"]);
    for (const row of SCENARIOS) {
      // Turkish lower case: "İrsaliye" is "irsaliye" only by the Turkish rule.
      expect(
        row.description.toLocaleLowerCase("tr").includes("irsaliye"),
        row.code
      ).toBe(row.document === "despatch");
    }
  });
});
