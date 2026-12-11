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

  test("should keep a combining mark outside U+0300 to U+036F, as the key always has", () => {
    // An enclosing circle, a Devanagari nukta (क़ decomposes to क + nukta), a Cyrillic titlo.
    expect(contractKey("A⃝")).toBe("A⃝");
    expect(contractKey("क़")).toBe("क़");
    expect(contractKey("क")).not.toBe(contractKey("क़"));
    expect(contractKey("҃")).toBe("҃");
  });

  test("should fold the text around a kept mark, its spaces included", () => {
    expect(contractKey("ş⃝  ı")).toBe("S⃝ I");
    expect(contractKey(" é ⃝ é ")).toBe("E ⃝ E");
    // The breve of Ğ is dropped, the mark after it kept, the space after both kept.
    expect(contractKey("Ğ᷊ 6")).toBe("G᷊ 6");
    expect(contractKey("a ̣⃐b")).toBe("A ⃐B");
    expect(contractKey("⃐́ ")).toBe("⃐");
  });

  test("should refuse what is not text", () => {
    // @ts-expect-error the key is of text
    expect(() => contractKey(5)).toThrow(TypeError);
  });
});
