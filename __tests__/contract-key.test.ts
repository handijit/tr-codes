import { describe, expect, test } from "vitest";

import { contractKey } from "../lib/helpers/contract-key.helper";

describe("contractKey", () => {
  test("should fold Turkish letters and accents, upper-case and make runs of space one", () => {
    expect(contractKey("  Işık  Çağrı ")).toBe("ISIK CAGRI");
    expect(contractKey("İSTANBUL")).toBe("ISTANBUL");
    expect(contractKey("istanbul")).toBe("ISTANBUL");
    expect(contractKey("İstanbul")).toBe("ISTANBUL");
    expect(contractKey("café\tcrème")).toBe("CAFE CREME");
    expect(contractKey("straße")).toBe("STRASSE");
    expect(contractKey("19  mayıs")).toBe("19 MAYIS");
    expect(contractKey("")).toBe("");
  });

  test("should drop every combining mark, as uniqueKey of @handijitcom/data does", () => {
    expect(contractKey("A⃝")).toBe("A");
    expect(contractKey("ş⃝  ı")).toBe("S I");
  });

  test("should refuse what is not text", () => {
    // @ts-expect-error the key is of text
    expect(() => contractKey(5)).toThrow(TypeError);
  });
});
