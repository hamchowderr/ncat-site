"use client";

import { useSyncExternalStore } from "react";
import { Check, Cloud, Minus, Server, type LucideIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EDITIONS, EDITION_TABLE, type Cell } from "./editions";

/** The two-way switch above the table: a pill track, the picked side in ink. */
const SWITCH = "mx-auto mb-8 h-auto w-fit gap-1 rounded-full bg-[var(--panel)] p-1";
const SWITCH_TAB =
  "h-auto flex-none cursor-pointer rounded-full px-5 py-2 text-[15px] leading-5 font-semibold text-[var(--soft)] hover:text-[var(--ink)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-[var(--bg)] data-[state=active]:shadow-none";

export type View = "cloud" | "self-hosted";

/** The two views, like n8n's switch: Cloud shows the Hosted plan, Self-hosted shows Community and Business. */
export const VIEWS: { id: View; label: string; icon: LucideIcon; columns: number[] }[] = [
  { id: "cloud", label: "Cloud", icon: Cloud, columns: [1] },
  { id: "self-hosted", label: "Self-hosted", icon: Server, columns: [0, 2] },
];

const EVENT = "pt-view";
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
};
const readView = (): View => (new URLSearchParams(window.location.search).get("view") === "self-hosted" ? "self-hosted" : "cloud");

function setView(v: View) {
  const url = new URL(window.location.href);
  if (v === "cloud") url.searchParams.delete("view");
  else url.searchParams.set("view", v);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENT));
}

/**
 * The cells one view shows for a row. When the row is off everywhere in this view but on in the other,
 * one cell spanning the view says where it is, the way n8n writes "Cloud only".
 */
export function viewCells(cells: Cell[], view: View): { only: string } | { cells: Cell[] } {
  const mine = VIEWS.find((v) => v.id === view)!;
  const other = VIEWS.find((v) => v.id !== view)!;
  const shown = mine.columns.map((i) => cells[i]!);
  if (shown.every((c) => c === false) && other.columns.some((i) => cells[i] !== false)) return { only: `${other.label} only` };
  return { cells: shown };
}

function Mark({ v }: { v: Cell }) {
  if (typeof v === "string") return <span className="pt-cell-text">{v}</span>;
  return v ? (
    <span className="pt-mark is-yes">
      <Check size={13} strokeWidth={3} aria-hidden="true" />
      <span className="sr">Included</span>
    </span>
  ) : (
    <span className="pt-mark">
      <Minus size={13} strokeWidth={3} aria-hidden="true" />
      <span className="sr">Not included</span>
    </span>
  );
}

export function EditionTable() {
  const view = useSyncExternalStore(subscribe, readView, () => "cloud" as View);
  const current = VIEWS.find((v) => v.id === view)!;
  const span = current.columns.length;

  return (
    <div className="pt-table-wrap">
      <h2 className="pt-table-title" id="editions-title">
        What each edition includes
      </h2>
      <Tabs value={view} onValueChange={(v) => setView(v as View)} className="gap-0">
        <TabsList aria-label="Where it runs" className={SWITCH}>
          {VIEWS.map((v) => (
            <TabsTrigger key={v.id} value={v.id} className={SWITCH_TAB}>
              <v.icon size={16} strokeWidth={2.25} aria-hidden="true" data-icon={v.id} />
              {v.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value={view}>
        <table className={`pt-table is-${view}`} aria-labelledby="editions-title">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">Feature</span>
              </th>
              {current.columns.map((i) => {
                const e = EDITIONS[i]!;
                return (
                  <th scope="col" key={e.id} className={e.id === "business" ? "is-key" : undefined}>
                    {e.name}
                  </th>
                );
              })}
            </tr>
          </thead>
          {EDITION_TABLE.map((g) => (
            <tbody key={g.group}>
              <tr className="pt-group">
                <th scope="colgroup" colSpan={span + 1}>
                  {g.group}
                </th>
              </tr>
              {g.rows.map(([label, ...cells]) => {
                const shown = viewCells(cells, view);
                return (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {"only" in shown ? (
                      <td colSpan={span}>
                        <span className="pt-only">{shown.only}</span>
                      </td>
                    ) : (
                      shown.cells.map((c, j) => (
                        <td key={j} className={current.columns[j] === 2 ? "is-key" : undefined}>
                          <Mark v={c} />
                        </td>
                      ))
                    )}
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
        </TabsContent>
      </Tabs>
    </div>
  );
}
