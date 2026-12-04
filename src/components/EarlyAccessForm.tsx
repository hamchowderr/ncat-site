"use client";

import { CONTACT_EMAIL } from "@/lib/contact";
import { type Dispatch, type SetStateAction, useCallback, useEffect, useRef, useState } from "react";
import {
  CONTENT,
  PLATFORMS,
  ROLES,
  SCREENS,
  SOURCES,
  STEPS,
  TEAM_SIZES,
  VOLUMES,
  NEWSLETTER_WORDING,
  checkEarlyAccess,
  screenFor,
  type EarlyAccessInput,
  type Errors,
  type Field,
} from "@/lib/early-access";
import { PICK_EVENT, PREFILL_EVENT, type Pick, type SignedUp } from "@/lib/prefill";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field as FormField, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Option = { readonly value: string; readonly label: string };

/** One answer as a pill: the shadcn radio or checkbox with its words, the whole pill clickable. */
const PILL =
  "pill inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-normal shadow-[inset_0_0_0_1px_var(--line)] transition-[background-color,color,box-shadow] hover:shadow-[inset_0_0_0_1px_#c4c4d0] has-data-[state=checked]:bg-primary has-data-[state=checked]:text-primary-foreground has-data-[state=checked]:shadow-none group-aria-invalid/set:shadow-[inset_0_0_0_1px_#eba59d]";
const PILL_MARK = "bg-white data-[state=checked]:border-white data-[state=checked]:bg-white data-[state=checked]:text-primary [&_svg]:fill-primary";
const INPUT = "h-auto rounded-xl border-0 bg-white px-4 py-[13px] text-base shadow-[inset_0_0_0_1px_var(--line)] focus-visible:shadow-[inset_0_0_0_2px_var(--accent)] focus-visible:ring-0 aria-invalid:shadow-[inset_0_0_0_2px_var(--bad)] aria-invalid:ring-0 md:text-base";
const NAV_BUTTON = "h-12 rounded-full px-6 text-base font-semibold";

const EMPTY: EarlyAccessInput = {
  name: "",
  email: "",
  link: "",
  role: "",
  teamSize: "",
  content: [],
  platforms: [],
  volume: "",
  hosting: "",
  toolkit: "",
  editors: [],
  jobs: [],
  details: "",
  source: "",
  website: "",
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; name: string } | { kind: "error"; message: string };

/** The answers so far and the screen they're on. */
export type Draft = {
  data: EarlyAccessInput;
  setData: Dispatch<SetStateAction<EarlyAccessInput>>;
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  reset: () => void;
};

/**
 * Holds the answers, and writes in what the page passes before the form shows: text typed
 * in an ask bar, or an answer picked on a step preview. The pop-up keeps this while it is
 * closed, so a half-filled form keeps its answers.
 */
export function useEarlyAccessDraft(): Draft {
  const [data, setData] = useState<EarlyAccessInput>(EMPTY);
  const [step, setStep] = useState(0);
  const reset = useCallback(() => {
    setData(EMPTY);
    setStep(0);
  }, []);

  useEffect(() => {
    const on = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (text) setData((d) => (d.details ? d : { ...d, details: text }));
    };
    // an answer picked on the page before the form opened: tick it, never untick
    const onPick = (e: Event) => {
      const { field, value } = (e as CustomEvent<Pick>).detail;
      setData((d) => (field === "source" ? { ...d, [field]: value } : d[field].includes(value) ? d : { ...d, [field]: [...d[field], value] }));
    };
    window.addEventListener(PREFILL_EVENT, on);
    window.addEventListener(PICK_EVENT, onPick);
    return () => {
      window.removeEventListener(PREFILL_EVENT, on);
      window.removeEventListener(PICK_EVENT, onPick);
    };
  }, []);

  return { data, setData, step, setStep, reset };
}

export function EarlyAccessForm({ onSent, tried = "", draft }: { onSent?: (who: SignedUp) => void; tried?: string; draft?: Draft } = {}) {
  const own = useEarlyAccessDraft();
  const { data, setData, step, setStep } = draft ?? own;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const set = <K extends Field>(k: K, v: EarlyAccessInput[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (k: "content" | "platforms", v: string) => {
    const list = data[k];
    set(k, list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  const last = step === SCREENS.length - 1;
  const screen = SCREENS[step];
  const shows = (f: Field) => screen.show.includes(f);

  const next = () => {
    const r = checkEarlyAccess(data, screen.check);
    if (!r.ok) {
      setErrors(r.errors);
      const first = screen.check.find((f) => r.errors[f]);
      if (first) document.getElementById(`ea-${first}`)?.focus();
      return false;
    }
    setErrors({});
    return true;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!next()) return;
    if (!last) {
      moved.current = true;
      setStep((s) => s + 1);
      return;
    }
    const all = checkEarlyAccess(data);
    if (!all.ok) {
      setErrors(all.errors);
      const i = screenFor(Object.keys(all.errors) as Field[]);
      if (i >= 0) setStep(i);
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/early-access", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(tried ? { ...data, tried } : data) });
      if (res.ok) {
        setStatus({ kind: "sent", name: data.name.split(" ")[0] });
        onSent?.({ name: data.name, email: data.email });
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { errors?: Errors; error?: string };
      if (res.status === 422 && body.errors) {
        setErrors(body.errors);
        const i = screenFor(Object.keys(body.errors) as Field[]);
        if (i >= 0) setStep(i);
        setStatus({ kind: "idle" });
        return;
      }
      setStatus({ kind: "error", message: body.error ?? `It didn’t send on my side. Try again in a minute, or email ${CONTACT_EMAIL}.` });
    } catch {
      setStatus({ kind: "error", message: "It couldn’t reach the server. Check your connection and try again." });
    }
  };

  if (status.kind === "sent") {
    return (
      <div className="ea-done" role="status">
        <h3>Thanks{status.name ? `, ${status.name}` : ""}. You’re on the beta list.</h3>
        <p>I read every one of these myself and reply by email.</p>
      </div>
    );
  }

  const err = (f: Field) =>
    errors[f] ? (
      <FieldError id={`ea-${f}-err`} className="text-sm text-[var(--bad)]">
        {errors[f]}
      </FieldError>
    ) : null;
  const describedBy = (f: Field, hint?: boolean) => [hint && `ea-${f}-hint`, errors[f] && `ea-${f}-err`].filter(Boolean).join(" ") || undefined;

  const legend = (text: string, optional: boolean) => (
    <FieldLegend className="mb-2.5 px-0 text-base font-semibold">
      {text}
      {optional && <span className="opt"> (optional)</span>}
    </FieldLegend>
  );

  const choice = (f: "role" | "teamSize" | "volume" | "source", title: string, options: readonly Option[], optional = false) => (
    <FieldSet className="ea-q group/set gap-0" id={`ea-${f}`} tabIndex={-1} aria-describedby={describedBy(f)} aria-invalid={!!errors[f] || undefined}>
      {legend(title, optional)}
      <RadioGroup className="pills" name={f} value={data[f]} onValueChange={(v) => set(f, v)}>
        {options.map((o) => (
          <Label key={o.value} className={PILL}>
            <RadioGroupItem value={o.value} className={PILL_MARK} />
            {o.label}
          </Label>
        ))}
      </RadioGroup>
      {err(f)}
    </FieldSet>
  );

  const multi = (f: "content" | "platforms", title: string, options: readonly Option[], hint: string, optional = false) => (
    <FieldSet className="ea-q group/set gap-0" id={`ea-${f}`} tabIndex={-1} aria-describedby={describedBy(f, true)} aria-invalid={!!errors[f] || undefined}>
      {legend(title, optional)}
      <FieldDescription className="-mt-1.5 mb-2.5 text-sm text-[var(--mute)]" id={`ea-${f}-hint`}>
        {hint}
      </FieldDescription>
      <div className="pills">
        {options.map((o) => (
          <Label key={o.value} className={PILL}>
            <Checkbox name={f} value={o.value} checked={data[f].includes(o.value)} onCheckedChange={() => toggle(f, o.value)} className={PILL_MARK} />
            {o.label}
          </Label>
        ))}
      </div>
      {err(f)}
    </FieldSet>
  );

  const text = (f: "name" | "email" | "link", label: string, type: string, auto: string, optional = false, placeholder?: string) => (
    <FormField className="ea-q gap-2.5">
      <FieldLabel htmlFor={`ea-${f}`} className="text-base font-semibold">
        {label}
        {optional && <span className="opt"> (optional)</span>}
      </FieldLabel>
      <Input
        id={`ea-${f}`}
        name={f}
        type={type}
        autoComplete={auto}
        placeholder={placeholder}
        value={data[f]}
        onChange={(e) => set(f, e.target.value)}
        aria-invalid={!!errors[f] || undefined}
        aria-describedby={describedBy(f)}
        className={INPUT}
      />
      {err(f)}
    </FormField>
  );

  return (
    <form className="ea" onSubmit={submit} noValidate aria-labelledby="ea-step-title">
      <ol className="ea-progress" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s.title} className={i < screen.section ? "done" : i === screen.section ? "now" : undefined} aria-current={i === screen.section ? "step" : undefined}>
            <span>{s.title}</span>
          </li>
        ))}
      </ol>
      <h3 className="ea-step" id="ea-step-title" ref={heading} tabIndex={-1}>
        <span className="sr">
          Step {screen.section + 1} of {STEPS.length}:{" "}
        </span>
        {STEPS[screen.section].title}
      </h3>

      <div className="ea-body" key={step}>
        {shows("name") && (
          <div className="ea-two">
            {text("name", "Your name", "text", "name")}
            {text("email", "Email", "email", "email")}
          </div>
        )}
        {shows("role") && choice("role", "What describes you best?", ROLES)}
        {shows("teamSize") && choice("teamSize", "How many people would use it?", TEAM_SIZES)}
        {shows("link") && text("link", "Your channel, show or website", "url", "url", true, "https://")}
        {shows("content") && multi("content", "What do you make?", CONTENT, "Pick all that apply.")}
        {shows("platforms") && multi("platforms", "Where does it get posted?", PLATFORMS, "Pick all that apply.", true)}
        {shows("volume") && choice("volume", "Roughly how much do you record each week?", VOLUMES)}
        {shows("source") && (
          <>
            {choice("source", "Where did you hear about it?", SOURCES, true)}
            <FormField orientation="horizontal" className="items-start gap-2.5">
              <Checkbox
                id="ea-newsletter"
                name="newsletter"
                checked={data.newsletter === true}
                onCheckedChange={(on) => setData((d) => ({ ...d, newsletter: on === true }))}
                className="mt-0.5 size-[18px] bg-white"
              />
              <FieldLabel htmlFor="ea-newsletter" className="text-[15px] leading-normal font-normal text-[var(--mute)]">
                {NEWSLETTER_WORDING}
              </FieldLabel>
            </FormField>
          </>
        )}
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="ea-website">Website</label>
        <input id="ea-website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      {status.kind === "error" && (
        <p className="mt-5 rounded-xl bg-[var(--bad-soft)] px-4 py-3 text-sm text-[var(--bad)]" role="alert">
          {status.message}
        </p>
      )}

      <div className="ea-nav">
        {step > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="lg"
            className={`${NAV_BUTTON} bg-white hover:bg-white/70`}
            onClick={() => {
              moved.current = true;
              setErrors({});
              setStep((s) => s - 1);
            }}
          >
            Back
          </Button>
        )}
        <Button type="submit" size="lg" className={NAV_BUTTON} disabled={status.kind === "sending"}>
          {last ? (status.kind === "sending" ? "Sending…" : "Join the Beta") : "Next"}
        </Button>
        <span className="ea-count" aria-hidden="true">
          {step + 1} of {SCREENS.length}
        </span>
      </div>
    </form>
  );
}
