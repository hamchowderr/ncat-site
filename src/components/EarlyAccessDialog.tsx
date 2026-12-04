"use client";

import { useEffect, useRef, useState } from "react";
import { EarlyAccessForm, useEarlyAccessDraft } from "@/components/EarlyAccessForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { OPEN_EVENT, type OpenDetail, isEarlyAccessLink } from "@/lib/prefill";

/**
 * The early-access form as a pop-up, so signing up never means scrolling to the bottom.
 * Every "Join the beta" link (href "#early") opens it, and so does arriving on the page
 * with #early in the address. Escape, the close button or a click outside closes it.
 * On a phone it is a sheet along the bottom of the screen, only as tall as what it holds.
 */
export function EarlyAccessDialog() {
  const [open, setOpen] = useState(false);
  const after = useRef<OpenDetail["onSent"]>(undefined);
  const [tried, setTried] = useState("");
  // A half-filled form keeps its answers while closed; a finished sign-up starts fresh.
  const draft = useEarlyAccessDraft();
  const sent = useRef(false);

  useEffect(() => {
    const show = (detail?: OpenDetail) => {
      after.current = detail?.onSent;
      if (detail?.tried) setTried(detail.tried);
      setOpen(true);
    };
    const onOpen = (e: Event) => show((e as CustomEvent<OpenDetail>).detail);
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link || !isEarlyAccessLink(link.getAttribute("href"))) return;
      e.preventDefault();
      show();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    // Capture, so it runs before a Next.js <Link> starts its own navigation.
    document.addEventListener("click", onClick, true);
    if (location.hash === "#early") show();
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) return;
        after.current = undefined;
        if (sent.current) {
          sent.current = false;
          draft.reset();
        }
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        className="ea-dialog max-h-[calc(100dvh-32px)] gap-0 overflow-auto overscroll-contain rounded-xl border-0 bg-[var(--panel)] p-[clamp(20px,3vw,32px)] shadow-[var(--shadow-lg)] sm:max-w-[760px] max-sm:top-auto max-sm:bottom-0 max-sm:flex max-sm:flex-col max-sm:max-h-dvh max-sm:max-w-full max-sm:translate-y-0 max-sm:overflow-hidden max-sm:rounded-b-none max-sm:px-[var(--gutter)] max-sm:pt-5 [@media(max-width:640px)_and_(max-height:720px)]:pt-3 max-sm:pb-[max(16px,env(safe-area-inset-bottom))] max-sm:data-[state=open]:slide-in-from-bottom-4 max-sm:data-[state=open]:zoom-in-100 [&>[data-slot=dialog-close]]:top-6 [&>[data-slot=dialog-close]]:right-6 [&>[data-slot=dialog-close]_svg]:size-5"
      >
        <DialogHeader className="mb-4 text-left max-sm:mb-2.5">
          <DialogTitle className="font-display text-[clamp(1.5rem,3vw,2rem)] max-sm:text-xl">Join the Beta</DialogTitle>
        </DialogHeader>
        <EarlyAccessForm
          draft={draft}
          tried={tried}
          onSent={(who) => {
            sent.current = true;
            after.current?.(who);
            after.current = undefined;
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
