/** The three directions for the top of the home page, shown at /lab/hero?v=a|b|c. */
export const HERO_VARIANTS = ["a", "b", "c"] as const;
export type HeroVariant = (typeof HERO_VARIANTS)[number];
export const HERO_VARIANT_NAMES: Record<HeroVariant, string> = {
  a: "The clips lead",
  b: "Today's app, big",
  c: "What one recording becomes",
};
export const pickVariant = (v: string | undefined): HeroVariant => ((HERO_VARIANTS as readonly string[]).includes(v ?? "") ? (v as HeroVariant) : "a");
