/** The three directions for the top of /pricing, kept out of the client module so a server page can read them. */
export const TOP_VARIANTS = ["a", "b", "c"] as const;
export type TopVariant = (typeof TOP_VARIANTS)[number];

export const TOP_NAMES: Record<TopVariant, string> = {
  a: "Editions side by side",
  b: "The key, then the rest",
  c: "Choose how you run it",
};

export function pickTopVariant(v: string | string[] | undefined): TopVariant {
  const s = Array.isArray(v) ? v[0] : v;
  return (TOP_VARIANTS as readonly string[]).includes(s ?? "") ? (s as TopVariant) : "a";
}
