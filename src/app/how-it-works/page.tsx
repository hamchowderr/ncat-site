import type { Metadata } from "next";
import { FeatureVideo } from "@/components/FeatureVideo";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { Reveal } from "@/components/Reveal";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { SplitScene } from "@/components/sections/SplitScene";

const PATH = "/how-it-works";
const LEDE =
  "Upload one recording. takewon files and transcribes it, cuts it at the pauses into clips, reshapes and captions each one, and holds them in Review until someone approves them for every feed.";
const QUESTIONS = ["Where does the AI come in?", "Where does takewon run?", "Do I need n8n?", "Can I finish a clip in my own editor?"];

const RECORDINGS = new Map([...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, r]));

/** The old way, in three cards, the way n8n opens its MCP page. */
const BEFORE = [
  ["Every clip cut by hand", "One recording becomes many exports: a tall cut, a square cut, captions, a thumbnail. The same steps, every time."],
  ["AI billed on every video", "Clipping apps run AI on every video and bill you for it, and editing with an AI assistant spends tokens on every cut."],
  ["Files everywhere", "Clips sit in downloads folders and chat threads, and nobody knows which version was approved."],
];

/** One recording's path through takewon, step by step, each with its screen recording. */
const STEPS: { step: string; video: string }[] = [
  { step: "It comes in", video: "zoom" },
  { step: "It runs by itself", video: "runs" },
  { step: "Clips are cut and shaped", video: "follow" },
  { step: "Someone says yes", video: "review" },
  { step: "Files go where they belong", video: "files" },
];

const TONES = ["#efecff", "#e5f5ee", "#e6f0fc", "#fdeee6", "#efecff"];

export const metadata: Metadata = productMetadata("How It Works", LEDE, PATH);

export default function HowItWorksPage() {
  return (
    <>
      <ProductHero href={PATH} title="From a recording to clips for every feed" lede={LEDE} />

      <section data-clip="Before" className="fp-own" aria-labelledby="before-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="before-title">Without takewon, every recording is the same job again</h2>
          </Reveal>
          <ul className="fp-cards fp-cards-3">
            {BEFORE.map(([t, b]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Steps" className="uc-jobs" aria-labelledby="steps-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2 id="steps-title">With takewon, you set it up once</h2>
            <p className="sec-lead">Screen recordings of the app, doing each step.</p>
          </Reveal>
          <ol className="uc-job-list">
            {STEPS.map((s, i) => {
              const r = RECORDINGS.get(s.video)!;
              return (
                <li key={s.video} className="uc-job" style={{ "--tone": TONES[i] } as React.CSSProperties}>
                  <div className="uc-job-stage">
                    <FeatureVideo name={r.video} label={r.alt} />
                  </div>
                  <div className="uc-job-text">
                    <p className="fp-label">
                      {i + 1}. {s.step}
                    </p>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <SplitScene />
      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
