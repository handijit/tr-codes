import { describe, expect, test } from "vitest";

import findCode from "../lib/modules/find-code";
import TRANSPORT_MODES from "../lib/modules/transport-modes";

describe("TRANSPORT_MODES", () => {
  test("should hold GİB's eight transport modes of section 1.10", () => {
    expect(TRANSPORT_MODES.map((row) => [row.code, row.name])).toEqual([
      ["1", "Denizyolu"],
      ["2", "Demiryolu"],
      ["3", "Karayolu"],
      ["4", "Havayolu"],
      ["5", "Posta"],
      ["6", "Çok araçlı"],
      ["7", "Sabit taşıma tesisleri"],
      ["8", "İç su taşımacılığı"],
    ]);
  });

  test("should find a mode by its code", () => {
    expect(findCode(TRANSPORT_MODES, " 3 ")?.name).toBe("Karayolu");
    expect(findCode(TRANSPORT_MODES, "9")).toBeNull();
  });
});
