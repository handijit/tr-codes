import { describe, expect, test } from "vitest";

import findDistrict from "../lib/modules/find-district";

describe("findDistrict", () => {
  test("should find a district by name, whatever its case or Turkish letters", () => {
    expect(findDistrict(1, "cukurova")).toEqual({
      code: "01-ÇUKUROVA",
      provinceCode: 1,
      name: "ÇUKUROVA",
      validFrom: null,
      validTo: null,
    });
    expect(findDistrict("34", "Şile")?.code).toBe("34-ŞİLE");
    expect(findDistrict(34, "sile")?.code).toBe("34-ŞİLE");
    expect(findDistrict(1, "IMAMOGLU")?.code).toBe("01-İMAMOĞLU");
  });

  test("should ignore surrounding space and runs of inner space", () => {
    expect(findDistrict(55, "19  mayıs")?.code).toBe("55-19 MAYIS");
    expect(findDistrict(55, " 19\tMayıs ")?.code).toBe("55-19 MAYIS");
    expect(findDistrict(55, "19 mayis")?.code).toBe("55-19 MAYIS");
  });

  test("should find the central district of a province without a metropolitan municipality", () => {
    expect(findDistrict(2, "Merkez")?.code).toBe("02-MERKEZ");
    expect(findDistrict(34, "Merkez")).toBeNull();
  });

  test("should look in the province named only", () => {
    expect(findDistrict(6, "Şile")).toBeNull();
    expect(findDistrict(99, "Şile")).toBeNull();
    expect(findDistrict("abc", "Şile")).toBeNull();
  });

  test("should refuse a name that is not text, then a plate code that is neither a number nor text", () => {
    // @ts-expect-error a name is text
    expect(() => findDistrict(34, null)).toThrow(
      new TypeError(
        "findDistrict: expected the name as a string, received null"
      )
    );
    // @ts-expect-error a plate code is a number or text
    expect(() => findDistrict(undefined, "Şile")).toThrow(
      new TypeError(
        "findDistrict: expected a plate code as a number or a string, received undefined"
      )
    );
  });
});
