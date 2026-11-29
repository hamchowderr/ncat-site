/**
 * The footer timeline: the page read as an edit. Each section is a clip, the scroll
 * position is the playhead and the timecode counts as you go down. Pure helpers here, so
 * they can be tested without a browser; the bar itself is `components/TimelineBar.tsx`.
 */

/** How many pixels of page make one second of "footage". A long home page reads as a few minutes. */
export const PX_PER_SECOND = 100;
export const FPS = 30;

export type ClipSpan = { label: string; top: number; height: number };

/** `00:00:19:18`: hours, minutes, seconds and frames, the way an editor shows it. */
export function timecode(seconds: number, fps = FPS): string {
  const total = Math.max(0, Math.floor(seconds * fps));
  const f = total % fps;
  const s = Math.floor(total / fps);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60, f].map((n) => String(n).padStart(2, "0")).join(":");
}

/**
 * The point of the page the playhead is on. At the top it is the top of the page, at the
 * bottom it is the bottom of the page, and in between it moves down the screen with the
 * scroll, so the last clips are reached even though they never reach the top of the screen.
 */
export function readingPoint(scrollY: number, viewport: number, pageHeight: number): number {
  const max = pageHeight - viewport;
  if (max <= 0) return 0;
  const p = Math.min(1, Math.max(0, scrollY / max));
  return scrollY + viewport * p;
}

/** Which clip the point is in and how far through it (0 to 1). Before the first clip is clip 0 at 0. */
export function locate(clips: ClipSpan[], point: number): { index: number; fraction: number } {
  if (!clips.length) return { index: -1, fraction: 0 };
  if (point < clips[0].top) return { index: 0, fraction: 0 };
  for (let i = 0; i < clips.length; i++) {
    const c = clips[i];
    const end = i + 1 < clips.length ? clips[i + 1].top : c.top + c.height;
    if (point < end) return { index: i, fraction: Math.min(1, Math.max(0, (point - c.top) / Math.max(1, end - c.top))) };
  }
  return { index: clips.length - 1, fraction: 1 };
}

/** A label short enough for a clip: the given one, or a heading's text cut to a few words. */
export function clipLabel(text: string, maxWords = 3): string {
  const words = text.replace(/\s+/g, " ").trim().replace(/[.?!:]+$/, "").split(" ");
  return words.length > maxWords ? `${words.slice(0, maxWords).join(" ")}…` : words.join(" ");
}
