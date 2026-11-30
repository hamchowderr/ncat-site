"use client";

/**
 * Your own content factory, with an agent you own and control. Three variants:
 * 1 · Harness: engine → takewon → agent, with skills plugging in; the connecting lines run like
 *     Magic UI Animated Beam (https://magicui.design/r/animated-beam.json, MIT), drawn here as SVG.
 * 2 · Skills folder: the agent's folder fills as cards slide in, Motion Primitives Animated Group
 *     (https://motion-primitives.com/c/animated-group.json, MIT).
 * 3 · Control panel: an ILLUSTRATION of Settings, Agent, drawn in code from what the screen holds
 *     (model per team, your own key, skills, guide, MCP). Not a screenshot; swap one in when it exists.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { BookOpen, Bot, Brain, Cpu, Film, Folder, KeyRound, Plug, Users } from "lucide-react";
import { ChatGptMark } from "@/components/brand/AppLogos";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandIcon, icons } from "@/components/brand/Logo";
import { AGENT_LEDE, AGENT_POINTS, AGENT_TITLE, HELPER_AGENTS } from "@/lib/pricing";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BlurFade } from "./motion/magicui";
import { AnimatedGroup, TextEffect } from "./motion/primitives";
import { useOnScreen } from "./motion/useReveal";

const ICON: Record<string, typeof Folder> = { skills: Folder, guide: BookOpen, model: Cpu, memory: Brain, mcp: Plug, agents: Users };

function Head() {
  return (
    <div className="pr-head">
      <TextEffect id="agent-title" className="pr-h2" text={AGENT_TITLE} step={0.07} />
      <p className="pr-sub">{AGENT_LEDE}</p>
    </div>
  );
}

function Points({ className }: { className?: string }) {
  return (
    <AnimatedGroup as="ul" className={`pr-agent-points ${className ?? ""}`}>
      {AGENT_POINTS.map((p) => {
        const Icon = ICON[p.id] ?? Folder;
        return (
          <div key={p.id} className="pr-agent-point">
            <span className="pr-agent-ico" aria-hidden="true">
              <Icon size={18} strokeWidth={2.2} />
            </span>
            <span>
              <b>{p.title}</b> {p.text}
            </span>
          </div>
        );
      })}
    </AnimatedGroup>
  );
}

/** 1 · Harness: the free engine feeds takewon, takewon runs your agent, and skills plug into the agent one after another. */
export function AgentHarness() {
  const box = useRef<HTMLDivElement>(null);
  const on = useOnScreen(box, 0.3);
  const reduce = useReducedMotion();
  const live = on && !reduce;
  const skills = ["FFmpeg editing", "Your guide", "Your next skill"];
  return (
    <section className="pr-sec pr-agent" aria-labelledby="agent-title">
      <div className="wrap">
        <Head />
        <div ref={box} className="pr-harness" data-live={live ? "" : undefined} aria-hidden="true">
          <svg className="pr-harness-lines" viewBox="0 0 1000 220" preserveAspectRatio="none">
            <path d="M170 110 H410" />
            <path d="M590 110 H830" />
            <path className="pr-beam-path" d="M170 110 H410" />
            <path className="pr-beam-path is-2" d="M590 110 H830" />
          </svg>
          <div className="pr-harness-node">
            <Film size={20} />
            <b>The engine</b>
            <span>free and open source</span>
          </div>
          <div className="pr-harness-node is-us">
            <BrandMark size={28} />
            <b>takewon</b>
            <span>your own copy</span>
          </div>
          <div className="pr-harness-node is-agent">
            <Bot size={22} />
            <b>Your agent</b>
            <span>your model, your key</span>
            <div className="pr-harness-skills">
              {skills.map((s, n) => (
                <motion.span key={s} className="pr-harness-skill" initial={false} animate={live || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ delay: 0.6 + n * 0.35, type: "spring", stiffness: 260, damping: 22 }}>
                  <Folder size={12} /> {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
        <Points />
      </div>
    </section>
  );
}

const FOLDER: { name: string; note: string }[] = [
  { name: "skills/ffmpeg-editing", note: "ships with takewon" },
  { name: "knowledge", note: "the guide every chat reads" },
  ...HELPER_AGENTS.map((a) => ({ name: `agents/${a}`, note: "helper agent" })),
  { name: "prompts", note: "for building new agents" },
  { name: "skills/your-next-skill", note: "add a folder, add a skill" },
];

/** 2 · Skills folder: the agent's own folder fills, card by card, with what you can change. */
export function AgentFolder() {
  return (
    <section className="pr-sec pr-agent" aria-labelledby="agent-title">
      <div className="wrap pr-agent-split">
        <div>
          <Head />
          <Points className="is-tight" />
        </div>
        <div className="pr-agent-folder" aria-hidden="true">
          <p className="pr-agent-folder-head">
            <Folder size={16} /> packages/agent
          </p>
          <AnimatedGroup as="ul" className="pr-agent-files" step={0.12}>
            {FOLDER.map((f) => (
              <div key={f.name} className="pr-agent-file">
                <Folder size={15} /> <code>{f.name}</code> <span>{f.note}</span>
              </div>
            ))}
          </AnimatedGroup>
        </div>
      </div>
    </section>
  );
}

const MODELS = [
  { id: "claude", label: "Anthropic Claude", mark: <BrandIcon icon={icons.claude} /> },
  { id: "openai", label: "OpenAI", mark: <ChatGptMark /> },
];

/** 3 · Control panel: an illustration of Settings, Agent, cycling through what you control. */
export function AgentPanel() {
  const box = useRef<HTMLDivElement>(null);
  const on = useOnScreen(box, 0.3);
  const reduce = useReducedMotion();
  const [m, setM] = useState(0);
  useEffect(() => {
    if (!on || reduce) return;
    const t = window.setInterval(() => setM((x) => (x + 1) % MODELS.length), 2600);
    return () => window.clearInterval(t);
  }, [on, reduce]);
  return (
    <section className="pr-sec pr-agent" aria-labelledby="agent-title">
      <div className="wrap pr-agent-split">
        <div>
          <Head />
          <Points className="is-tight" />
        </div>
        <BlurFade className="pr-agent-panel">
          <div ref={box} aria-hidden="true">
            <p className="pr-agent-panel-crumb">Settings · Agent</p>
            <div className="pr-agent-row">
              <span>Model for this team</span>
              <span className="pr-seg is-mini">
                {MODELS.map((x, n) => (
                  <span key={x.id} className={n === m ? "is-on" : undefined} style={{ "--n": n } as CSSProperties}>
                    {x.mark} {x.label}
                  </span>
                ))}
              </span>
            </div>
            <div className="pr-agent-row">
              <span>
                <KeyRound size={14} /> Your API key
              </span>
              <code>sk-••••••••••••</code>
            </div>
            <div className="pr-agent-row">
              <span>
                <Folder size={14} /> Skills
              </span>
              <span className="pr-art-pill">FFmpeg editing</span>
            </div>
            <div className="pr-agent-row">
              <span>
                <BookOpen size={14} /> Guide
              </span>
              <span className="pr-art-pill">markdown pages</span>
            </div>
            <div className="pr-agent-row">
              <span>
                <Plug size={14} /> MCP server
              </span>
              <span className="pr-agent-toggle" />
            </div>
            <p className="pr-agent-panel-note">Illustration of the Settings screen.</p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
