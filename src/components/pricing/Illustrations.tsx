"use client";

/**
 * ILLUSTRATIONS, drawn in code for the "What you get" parts that have no screen to capture yet.
 * They are not screenshots and not real messages: names are neutral placeholders, and nothing
 * here quotes a real person. Each one is a small animated card in the site's own look; the motion
 * is CSS only and stops with reduced motion (see .pr-art rules in pricing.css). Swap in a real
 * photo or screenshot when one exists (list in 50-pricing-redesign.md).
 */

import { useEffect, useState, type CSSProperties } from "react";
import { BadgeCheck, Check, FileCode2, Folder, GitBranch, Lock, Mail, RefreshCw, ShieldCheck, Video } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type ArtName = "repo" | "updates" | "licence" | "setup" | "cohort" | "ffmpeg" | "guarantee" | "skills";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

function Repo() {
  const rows: [typeof Folder, string][] = [
    [Folder, "apps/desktop"],
    [Folder, "convex"],
    [Folder, "packages/agent"],
    [Folder, "docs"],
    [FileCode2, "README.md"],
  ];
  return (
    <div className="pr-art-card">
      <p className="pr-art-head">
        <Lock size={14} /> Private repository <span className="pr-art-pill">
          <GitBranch size={12} /> main
        </span>
      </p>
      <ul className="pr-art-rows">
        {rows.map(([Icon, name], n) => (
          <li key={name} style={i(n)}>
            <Icon size={15} /> {name}
          </li>
        ))}
      </ul>
      <p className="pr-art-foot" style={i(5)}>
        <Check size={14} /> Invitation to your GitHub account
      </p>
    </div>
  );
}

function Updates() {
  return (
    <div className="pr-art-card is-center">
      <div className="pr-art-toast">
        <BrandMark size={28} />
        <span>
          <b>An update is ready</b>
          Restart takewon from its tray menu to use it.
        </span>
        <RefreshCw className="pr-art-spin" size={18} />
      </div>
      <p className="pr-art-foot">Every update, for good, at the founding price</p>
    </div>
  );
}

function Licence() {
  const ok = ["Run it for your own work", "Run it for your clients", "Any team size"];
  return (
    <div className="pr-art-card is-paper">
      <p className="pr-art-title">Licence for client work</p>
      <ul className="pr-art-checks">
        {ok.map((t, n) => (
          <li key={t} style={i(n)}>
            <span className="pr-tick">
              <Check size={12} strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <span className="pr-art-stamp" style={i(3)}>
        <BadgeCheck size={16} /> In writing
      </span>
    </div>
  );
}

function Setup() {
  return (
    <div className="pr-art-card">
      <p className="pr-art-head">
        <Mail size={14} /> Setup help
      </p>
      <div className="pr-art-thread">
        <div className="pr-art-msg" style={i(0)}>
          <b>You</b> Setting it up on my Mac. The engine check fails at step 4.
        </div>
        <div className="pr-art-msg is-us" style={i(1)}>
          <b>takewon setup help</b> Send me the output of step 4 and we’ll go through it.
        </div>
        <div className="pr-art-msg" style={i(2)}>
          <b>You</b> That fixed it. It runs.
        </div>
      </div>
      <p className="pr-art-foot" style={i(3)}>
        Illustration. The address arrives in your purchase email.
      </p>
    </div>
  );
}

function Cohort() {
  return (
    <div className="pr-art-card">
      <p className="pr-art-head">
        <Video size={14} /> 4-week group cohort
      </p>
      <ol className="pr-art-weeks">
        {[1, 2, 3, 4].map((w, n) => (
          <li key={w} style={i(n)}>
            <b>Week {w}</b>
            <span>Live session</span>
            <span className="pr-art-pill">Recorded</span>
          </li>
        ))}
      </ol>
      <p className="pr-art-foot">Starts [TAKEWON COHORT START]</p>
    </div>
  );
}

const CMD = "ffmpeg -i talk.mp4 -vf scale=1080:1920 -c:a copy vertical.mp4";
function Ffmpeg() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(CMD.length);
  useEffect(() => {
    if (reduce) return;
    let k = 0;
    const t = window.setInterval(() => {
      k = k >= CMD.length + 24 ? 0 : k + 1;
      setN(Math.min(k, CMD.length));
    }, 70);
    return () => window.clearInterval(t);
  }, [reduce]);
  return (
    <div className="pr-art-term">
      <p className="pr-art-term-bar">
        <i />
        <i />
        <i />
      </p>
      <pre>
        <span className="pr-art-prompt">$ </span>
        {CMD.slice(0, n)}
        <span className="pr-art-caret" />
        {n === CMD.length && (
          <>
            {"\n"}
            <span className="pr-art-ok">{"Output #0, mp4, to 'vertical.mp4':"}</span>
          </>
        )}
      </pre>
    </div>
  );
}

function Guarantee() {
  return (
    <div className="pr-art-card is-center">
      <div className="pr-art-seal">
        <ShieldCheck size={40} strokeWidth={1.8} />
        <b>It runs, or your money back</b>
      </div>
      <p className="pr-art-foot">And a full refund any time before the first cohort session</p>
    </div>
  );
}

function Skills() {
  const rows: [string, string][] = [
    ["skills/ffmpeg-editing", "SKILL.md"],
    ["skills/your-next-skill", "SKILL.md"],
    ["knowledge", "your guide pages"],
  ];
  return (
    <div className="pr-art-card">
      <p className="pr-art-head">
        <Folder size={14} /> packages/agent
      </p>
      <ul className="pr-art-rows">
        {rows.map(([a, b], n) => (
          <li key={a} style={i(n)}>
            <Folder size={15} /> {a} <span className="pr-art-pill">{b}</span>
          </li>
        ))}
      </ul>
      <p className="pr-art-foot" style={i(3)}>
        <Check size={14} /> Add a folder, add a skill
      </p>
    </div>
  );
}

/** One drawn card per part with no real screen yet. Decorative: the part's own words say what it is. */
export function Illustration({ name }: { name: ArtName }) {
  return (
    <div className={`pr-art pr-art-${name}`} aria-hidden="true">
      {name === "repo" && <Repo />}
      {name === "updates" && <Updates />}
      {name === "licence" && <Licence />}
      {name === "setup" && <Setup />}
      {name === "cohort" && <Cohort />}
      {name === "ffmpeg" && <Ffmpeg />}
      {name === "guarantee" && <Guarantee />}
      {name === "skills" && <Skills />}
    </div>
  );
}
