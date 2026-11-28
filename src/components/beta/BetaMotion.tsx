"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import {
  Bug,
  CircleCheckBig,
  CircleDashed,
  Clapperboard,
  Compass,
  Film,
  Gift,
  KeyRound,
  LayoutTemplate,
  Mail,
  MessageCircle,
  MessageSquareText,
  PhoneCall,
  Play,
  Repeat,
  Scissors,
  Search,
  UserPlus,
  Inbox,
  type LucideIcon,
} from "lucide-react";
import { FeatureVideo } from "@/components/FeatureVideo";
import { useReducedMotion } from "@/lib/useReducedMotion";

/* ---------- small hooks ---------- */

function useMedia(query: string, server = false) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia?.(query);
      mq?.addEventListener("change", cb);
      return () => mq?.removeEventListener("change", cb);
    },
    () => window.matchMedia?.(query).matches ?? server,
    () => server,
  );
}

/** Desktop and motion allowed: the pinned and scroll-linked effects run. Otherwise the plain layout shows. */
function useRich() {
  const wide = useMedia("(min-width: 761px)");
  const reduce = useReducedMotion();
  return wide && !reduce;
}

const ease = [0.16, 1, 0.3, 1] as const;

/* ---------- scroll-linked: reading progress along the top ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });
  return <motion.div className="beta-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ---------- parallax: the hero recording rises and grows as you scroll ---------- */

export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.88, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [14, 0]);
  const y = useTransform(scrollYProgress, [0.45, 1], [0, -60]);
  return (
    <div className="beta-hero-stage" ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={reduce ? undefined : { scale, rotateX, y, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  );
}

/** Background shapes behind the hero that drift at different speeds (parallax layers). */
export function HeroGlow() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const a = useTransform(scrollY, [0, 900], [0, 180]);
  const b = useTransform(scrollY, [0, 900], [0, -120]);
  return (
    <div className="beta-glow" aria-hidden="true">
      <motion.span className="g1" style={reduce ? undefined : { y: a }} />
      <motion.span className="g2" style={reduce ? undefined : { y: b }} />
    </div>
  );
}

/* ---------- scroll-triggered: lists that come in one item after another ---------- */

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Stagger({ children, className, label, as = "ul" }: { children: ReactNode; className?: string; label?: string; as?: "ul" | "ol" }) {
  const reduce = useReducedMotion();
  const Tag = as === "ol" ? motion.ol : motion.ul;
  return (
    <Tag className={className} aria-label={label} variants={list} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={item}>
      {children}
    </motion.li>
  );
}

/** An icon in a soft tile that pops in, then wobbles when its row is hovered. */
function IconTile({ icon: Icon, size = 22 }: { icon: LucideIcon; size?: number }) {
  return (
    <motion.span
      className="beta-icon"
      aria-hidden="true"
      variants={{ hidden: { scale: 0.4, rotate: -20, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 380, damping: 16 } } }}
    >
      <Icon size={size} strokeWidth={2} />
    </motion.span>
  );
}

const GET_ICONS = [Play, Gift, MessageCircle, Compass];
const ASK_ICONS = [Clapperboard, Bug, PhoneCall];
const AIM_ICONS = [Repeat, Scissors, KeyRound];

export function Points({ list: rows, kind, label }: { list: { title: string; body: string }[]; kind: "gets" | "asks"; label: string }) {
  const icons = kind === "gets" ? GET_ICONS : ASK_ICONS;
  return (
    <Stagger className="beta-points" label={label}>
      {rows.map((g, i) => (
        <StaggerItem key={g.title}>
          <IconTile icon={icons[i]!} />
          <div>
            <h4>{g.title}</h4>
            <p>{g.body}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function Aims({ aims }: { aims: { title: string; body: string }[] }) {
  return (
    <Stagger className="beta-aims" label="What the goal means">
      {aims.map((a, i) => (
        <StaggerItem key={a.title}>
          <IconTile icon={AIM_ICONS[i]!} size={24} />
          <h3>{a.title}</h3>
          <p>{a.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- sticky: the steps stay put while the recordings scroll past ---------- */

const SHOW_ICONS = [LayoutTemplate, Play, MessageSquareText, Search, CircleCheckBig, Film];

export function StickyShowcase({ items }: { items: { video: string; title: string; body: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="beta-sticky">
      <ol className="beta-sticky-list" aria-label="What you can do in the beta">
        {items.map((c, i) => {
          const Icon = SHOW_ICONS[i]!;
          const on = i === active;
          return (
            <li key={c.video} className={on ? "on" : undefined}>
              <a
                href={`#show-${c.video}`}
                onClick={(e) => {
                  e.preventDefault();
                  rows.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              >
                <motion.span className="beta-icon" aria-hidden="true" animate={on ? { scale: 1.12, rotate: [0, -10, 8, 0] } : { scale: 1, rotate: 0 }} transition={{ duration: 0.5 }}>
                  <Icon size={20} strokeWidth={2} />
                </motion.span>
                <span className="beta-sticky-t">{c.title}</span>
              </a>
              <motion.p initial={false} animate={on ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                {c.body}
              </motion.p>
            </li>
          );
        })}
      </ol>
      <div className="beta-sticky-media">
        {items.map((c, i) => (
          <div
            key={c.video}
            id={`show-${c.video}`}
            data-i={i}
            ref={(el) => {
              rows.current[i] = el;
            }}
            className={i === active ? "beta-shot on" : "beta-shot"}
          >
            <div className="beta-shot-text">
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
            <FeatureVideo name={c.video} label={c.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- horizontal scroll: the steps after applying slide sideways as you scroll down ---------- */

const AFTER_ICONS = [Inbox, Mail, UserPlus, MessageCircle];

export function HorizontalSteps({ steps, children }: { steps: { title: string; body: string }[]; children?: ReactNode }) {
  const rich = useRich();
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    if (!rich) return;
    const measure = () => {
      const t = track.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth + 2 * Math.max(16, (window.innerWidth - 1200) / 2 + 24)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [rich]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.08, 0.92], [0, -dist]);
  const line = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  return (
    <div className={rich ? "beta-hscroll rich" : "beta-hscroll"} ref={ref}>
      <div className="beta-hscroll-pin">
        {children}
        <motion.ol className="beta-after" ref={track} style={rich ? { x } : undefined}>
          {rich ? <motion.span className="beta-after-line" style={{ scaleX: line }} aria-hidden="true" /> : null}
          {steps.map((s, i) => {
            const Icon = AFTER_ICONS[i]!;
            return (
              <li key={s.title}>
                <span className="beta-n" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="beta-after-icon" aria-hidden="true">
                  <Icon size={30} strokeWidth={1.8} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            );
          })}
        </motion.ol>
      </div>
    </div>
  );
}

/* ---------- roadmap: bars fill as you scroll to them, ticks pop in ---------- */

export function RoadStages({ stages }: { stages: { stage: string; note: string; items: string[] }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 30%"] });
  const f0 = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const f1 = useTransform(scrollYProgress, [0, 1], [0, 0.35]);
  const fills = [1, 0.35, 0];
  const live = [f0, f1, 0];
  return (
    <ol className="beta-stages" ref={ref}>
      {stages.map((r, i) => (
        <li key={r.stage} className={`beta-stage stage-${i}`}>
          <span className="beta-stage-bar" aria-hidden="true">
            <motion.span
              className="beta-stage-fill"
              style={{ scaleX: reduce ? fills[i] : live[i] }}
            />
          </span>
          <h4>{r.stage}</h4>
          <p className="beta-stage-note">{r.note}</p>
          <Stagger>
            {r.items.map((it) => (
              <StaggerItem key={it}>
                <motion.span
                  className="beta-tick"
                  aria-hidden="true"
                  variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: "spring", stiffness: 500, damping: 18 } } }}
                >
                  {i === 0 ? <CircleCheckBig size={18} strokeWidth={2.2} /> : <CircleDashed size={18} strokeWidth={2} />}
                </motion.span>
                <span>{it}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </li>
      ))}
    </ol>
  );
}

