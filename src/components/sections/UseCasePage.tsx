import Link from "next/link";
import { FeatureVideo } from "@/components/FeatureVideo";
import { Reveal } from "@/components/Reveal";
import { Logo } from "@/components/brand/Logo";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { CASES, CASE_JOBS, CASE_LINES, ShapeArt } from "@/components/sections/use-case-data";

/** Every screen recording on the site, by id, with its own title, words and description. */
const RECORDINGS = new Map([...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, { title: r.title, body: r.body, alt: r.alt }]));

/** The questions every group's page answers. */
const QUESTIONS = ["Where does takewon run?", "Is it out yet?", "Can I read and change the code?"];

const TONES = ["#efecff", "#fdeee6", "#e5f5ee", "#e6f0fc"];

export function caseById(id: string) {
  return CASES.find((c) => c.id === id);
}

export function caseJobs(id: string) {
  return (CASE_JOBS[id] ?? []).map((v) => ({ video: v, ...RECORDINGS.get(v)! }));
}

/**
 * One page per group, laid out like n8n's team pages: what the group gets, what comes out of one
 * recording, real screen recordings of the steps, the week without takewon, questions, then the beta form.
 */
export function UseCasePage({ id }: { id: string }) {
  const c = caseById(id)!;
  const Icon = c.icon;
  const others = CASES.filter((x) => x.id !== id);
  return (
    <>
      <section data-clip="Intro" className="uc-hero" aria-labelledby="uc-title">
        <div className="wrap">
          <p className="uc-eyebrow">
            <span className="uc-eyebrow-icon" aria-hidden="true" inert>
              <Icon size={18} />
            </span>
            <Link href="/use-cases">Use cases</Link>
            <span aria-hidden="true">/</span>
            {c.tab}
          </p>
          <h1 id="uc-title">{c.title}</h1>
          <p className="uc-lede">{c.body}</p>
          <div className="uc-ctas">
            <Link className="btn dark" href="#early">
              Join the beta
            </Link>
            <Link className="btn" href="/pricing">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section data-clip="Output" className="uc-out" aria-labelledby="uc-out-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="uc-out-title">What comes out of one recording</h2>
          </Reveal>
          <div className="uc-flow">
            <p className="case-in">
              <span className="case-in-label">In</span>
              {c.input}
            </p>
            <ul className="uc-outs" aria-label="What comes out">
              {c.outputs.map((o) => (
                <li key={o.label}>
                  <span className={`case-shape shape-${o.shape}`} aria-hidden="true">
                    <ShapeArt shape={o.shape} />
                  </span>
                  <span className="uc-out-label">{o.label}</span>
                  {o.logos && (
                    <span className="case-logos">
                      {o.logos.map((l) => (
                        <Logo key={l} name={l} />
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-clip="How" className="uc-jobs" aria-labelledby="uc-jobs-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="uc-jobs-title">How takewon does it</h2>
            <p className="sec-lead">Screen recordings of the app, doing each step.</p>
          </Reveal>
          <ol className="uc-job-list">
            {caseJobs(id).map((j, i) => (
              <li key={j.video} className="uc-job" style={{ "--tone": TONES[i % TONES.length] } as React.CSSProperties}>
                <div className="uc-job-stage">
                  <FeatureVideo name={j.video} label={j.alt} />
                </div>
                <div className="uc-job-text">
                  <h3>{j.title}</h3>
                  <p>{j.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-clip="Without" className="uc-without" aria-labelledby="uc-without-title">
        <div className="wrap">
          <h2 id="uc-without-title">The week without takewon</h2>
          <p>{c.without}</p>
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />

      <section data-clip="More" className="uc-more" aria-labelledby="uc-more-title">
        <div className="wrap">
          <h2 id="uc-more-title">Other use cases</h2>
          <ul className="mm-grid uc-more-grid">
            {others.map((o) => {
              const OIcon = o.icon;
              return (
                <li key={o.id}>
                  <Link className="mm-card" href={`/use-cases/${o.id}`}>
                    <span className="mm-icon" aria-hidden="true" inert>
                      <OIcon size={20} />
                    </span>
                    <span className="mm-name">{o.tab}</span>
                    <span className="mm-line">{CASE_LINES[o.id]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <EarlyAccess />
    </>
  );
}

/** The hub: every group as a card. */
export function UseCaseHub() {
  return (
    <>
      <section data-clip="Intro" className="uc-hero" aria-labelledby="uc-title">
        <div className="wrap">
          <h1 id="uc-title">Built for the people who were in the room</h1>
          <p className="uc-lede">Pick your team to see what takewon makes from one recording, and how.</p>
          <ul className="mm-grid uc-hub-grid">
            {CASES.map((o) => {
              const OIcon = o.icon;
              return (
                <li key={o.id}>
                  <Link className="mm-card" href={`/use-cases/${o.id}`}>
                    <span className="mm-icon" aria-hidden="true" inert>
                      <OIcon size={20} />
                    </span>
                    <span className="mm-name">{o.tab}</span>
                    <span className="mm-line">{CASE_LINES[o.id]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <EarlyAccess />
    </>
  );
}
