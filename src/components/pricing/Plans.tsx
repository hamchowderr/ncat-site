"use client";

import { HOSTED, HOSTED_PLAN, RUNGS, SELF, SELF_PLAN } from "@/lib/pricing";
import { TRIAL_LABEL, trialUrl } from "@/lib/trial";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { BlurFade, BorderBeam, MagicCard } from "./motion/magicui";
import { AnimatedGroup } from "./motion/primitives";
import { DirectionAwareTabs } from "./motion/registries";
import { FoundingOrList, Tick } from "./shared";

const TRIAL = trialUrl();

function HostedCta() {
  return TRIAL ? (
    <a className="btn ghost" href={TRIAL}>
      {TRIAL_LABEL}
    </a>
  ) : (
    <a className="btn ghost" href="#early">
      {HOSTED_PLAN.cta}
    </a>
  );
}

function SelfBody({ cols = false }: { cols?: boolean }) {
  return (
    <>
      <h2 className="pr-plan-name">
        {SELF_PLAN.name} <span className="pr-plan-status">{SELF_PLAN.status}</span>
      </h2>
      <p className="pr-plan-kind">
        {SELF_PLAN.price} · <FoundingOrList />
      </p>
      <p className="pr-plan-desc">{SELF_PLAN.desc}</p>
      <a className="btn primary" href="#early">
        {SELF_PLAN.cta}
      </a>
      <AnimatedGroup className={cols ? "pr-ticks is-cols" : "pr-ticks"}>
        {SELF.map((s) => (
          <Tick key={s}>{s}</Tick>
        ))}
      </AnimatedGroup>
    </>
  );
}

function HostedBody() {
  return (
    <>
      <h2 className="pr-plan-name">
        {HOSTED_PLAN.name} <span className="pr-plan-status">{HOSTED_PLAN.status}</span>
      </h2>
      <p className="pr-plan-kind">{HOSTED_PLAN.price}</p>
      <p className="pr-plan-tba">{HOSTED_PLAN.tba}</p>
      <p className="pr-plan-desc">{HOSTED_PLAN.desc}</p>
      <HostedCta />
      <AnimatedGroup className="pr-ticks">
        {HOSTED.map((s) => (
          <Tick key={s}>{s}</Tick>
        ))}
      </AnimatedGroup>
    </>
  );
}

function Rungs({ className }: { className?: string }) {
  return (
    <div className={`pr-rungs ${className ?? ""}`}>
      {RUNGS.map((r, i) => (
        <BlurFade key={r.name} delay={i * 0.08}>
          <SpotlightCard className="pr-rung" theme="light" spotlightColor="rgba(91, 61, 245, 0.14)" style={{ "--spotlight-card-surface": "var(--panel)", "--spotlight-card-border": "transparent", "--spotlight-card-shadow": "none" } as React.CSSProperties}>
            <h3>
              {r.name} <span className="pr-plan-status">{r.status}</span>
            </h3>
            <p>{r.text}</p>
            {"link" in r && (
              <a className="pr-rung-link" href={r.link.href}>
                {r.link.label}
              </a>
            )}
          </SpotlightCard>
        </BlurFade>
      ))}
    </div>
  );
}

/** 1 · Two cards: the self-hosted card on the one violet wash lights up under the pointer, ticks come in one by one; the free options follow. */
export function PlansCards() {
  return (
    <section data-clip="Plans" className="pr-sec pr-plans" aria-label="Plans">
      <div className="wrap">
        <div className="pr-plans-two">
          <BlurFade>
            <MagicCard className="pr-plan is-main">
              <SelfBody />
            </MagicCard>
          </BlurFade>
          <BlurFade delay={0.1}>
            <div className="pr-plan">
              <HostedBody />
            </div>
          </BlurFade>
        </div>
        <h2 className="pr-h3 pr-free-title">Free and smaller options</h2>
        <Rungs />
      </div>
    </section>
  );
}

/** 2 · Tabs: one plan at a time in a wide card, the next sliding in from the side you picked. */
export function PlansTabs() {
  return (
    <section data-clip="Plans" className="pr-sec pr-plans" aria-label="Plans">
      <div className="wrap">
        <DirectionAwareTabs
          label="Plans"
          tabs={[
            {
              id: "self",
              label: "Self-hosted",
              content: (
                <div className="pr-plan is-main is-wide">
                  <SelfBody cols />
                </div>
              ),
            },
            {
              id: "hosted",
              label: "Hosted",
              content: (
                <div className="pr-plan is-wide">
                  <HostedBody />
                </div>
              ),
            },
            { id: "free", label: "Free options", content: <Rungs className="is-tab" /> },
          ]}
        />
      </div>
    </section>
  );
}

/** 3 · Ladder: free options, then self-hosted in the middle with a light running round it, then hosted. */
export function PlansLadder() {
  return (
    <section data-clip="Plans" className="pr-sec pr-plans" aria-label="Plans">
      <div className="wrap pr-ladder">
        <div className="pr-ladder-side">
          <p className="pr-ladder-step">Smaller first steps</p>
          <Rungs className="is-stack" />
        </div>
        <BlurFade className="pr-plan is-main is-beam">
          <BorderBeam size={140} duration={8} />
          <SelfBody />
        </BlurFade>
        <div className="pr-ladder-side">
          <p className="pr-ladder-step">Or let us run it</p>
          <BlurFade delay={0.12} className="pr-plan">
            <HostedBody />
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
