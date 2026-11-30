"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CONTACT_EMAIL, CONTACT_HREF } from "@/lib/contact";
import { PRICING_FAQ, PURCHASE_LINE } from "@/lib/pricing";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BorderBeam } from "./motion/magicui";
import { TransitionPanel } from "./motion/primitives";
import { Countdown, PriceLine } from "./shared";

function Head() {
  return (
    <div className="pr-head">
      <h2 className="pr-h2" id="pfaq-title">
        Questions about buying
      </h2>
      <p className="pr-sub">
        Anything else, email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>. More answers on the <Link href="/#faq">home page</Link>.
      </p>
    </div>
  );
}

/** 1 · Accordion: the site’s own question list; an answer eases open under its question. */
export function FaqAccordion() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section data-clip="FAQ" className="pr-sec pr-faq" aria-labelledby="pfaq-title">
      <div className="wrap pr-faq-in">
        <Head />
        <div className="pr-acc">
          {PRICING_FAQ.map((f, i) => (
            <div key={f.q} className="pr-acc-item" data-open={open === i ? "" : undefined}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`pfaq-${i}`} id={`pfaq-q-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <motion.div
                id={`pfaq-${i}`}
                role="region"
                aria-labelledby={`pfaq-q-${i}`}
                className="pr-acc-a"
                initial={false}
                animate={open === i ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden={open !== i}
              >
                <p>{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 2 · Split: the questions as a column of pills; the answer panel beside them swaps to the one picked. Every answer is in the page for search engines and screen readers. */
export function FaqSplit() {
  const [i, setI] = useState(0);
  return (
    <section data-clip="FAQ" className="pr-sec pr-faq" aria-labelledby="pfaq-title">
      <div className="wrap">
        <Head />
        <div className="pr-faq-split">
          <ul className="pr-faq-qs">
            {PRICING_FAQ.map((f, n) => (
              <li key={f.q}>
                <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                  {f.q}
                </button>
              </li>
            ))}
          </ul>
          <div className="pr-faq-panel" aria-live="polite">
            <TransitionPanel active={i}>
              {PRICING_FAQ.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </TransitionPanel>
          </div>
          <dl className="sr">
            {PRICING_FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** 1 · The site’s beta form, as it is. */
export function CloseForm() {
  return <EarlyAccess />;
}

/** 2 · A price recap with the time left, then the beta form. */
export function CloseRecap() {
  return (
    <>
      <section data-clip="Price" className="pr-sec pr-recap" aria-label="Price">
        <div className="wrap">
          <div className="pr-recap-in">
            <BorderBeam size={160} duration={10} />
            <PriceLine size="lg" />
            <Countdown />
            <p className="pr-stage-note">
              {PURCHASE_LINE} takewon and the cohort come together as one purchase.
            </p>
          </div>
        </div>
      </section>
      <EarlyAccess />
    </>
  );
}
