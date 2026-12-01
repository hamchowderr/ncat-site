import { describe, expect, it } from "vitest";
import { HERO_VARIANT_NAMES, HERO_VARIANTS, pickVariant } from "./variants";

describe("hero lab variants", () => {
  it("names every direction and falls back to the first", () => {
    for (const v of HERO_VARIANTS) expect(HERO_VARIANT_NAMES[v]).toBeTruthy();
    expect(pickVariant("b")).toBe("b");
    expect(pickVariant("zzz")).toBe("a");
    expect(pickVariant(undefined)).toBe("a");
  });
});
