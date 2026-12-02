/** Talks Chowderr gave, each kept as its own page under /talks, exactly as presented. */
export type Talk = { id: string; title: string; where: string; description: string };

export const TALKS_LIST: Talk[] = [
  {
    id: "summit",
    title: "Claude Code Creators Summit Talk",
    where: "Tech Week LA, Oct 15, 2026",
    description: "The slides and resources from the Creator Summit talk: edit and transform content for less.",
  },
  {
    id: "kinn",
    title: "The KINN Talk",
    where: "The KINN, Venice",
    description: "The slides and resources from the talk at The KINN: edit and transform content for less.",
  },
];

export function talkById(id: string) {
  return TALKS_LIST.find((t) => t.id === id);
}
