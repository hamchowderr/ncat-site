"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Play } from "lucide-react";
import { COURSES, type Course, courseMinutes, lengthOf, readDone, writeDone } from "@/lib/academy";

/** Finished lessons in this browser, kept in step across tabs and components. */
function useDone() {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const load = () => setDone(readDone());
    load();
    window.addEventListener("academy-progress", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("academy-progress", load);
      window.removeEventListener("storage", load);
    };
  }, []);
  const set = (slug: string, on: boolean) => {
    const next = readDone();
    if (on) next.add(slug);
    else next.delete(slug);
    writeDone(next);
    setDone(next);
  };
  return [done, set] as const;
}

function countDone(c: Course, done: Set<string>) {
  return c.lessons.filter((l) => done.has(l.slug)).length;
}

/** Every course as a card, with how far this browser has got. */
export function AcademyHub() {
  const [done] = useDone();
  return (
    <section data-clip="Intro" className="uc-hero ac-hero" aria-labelledby="ac-title">
      <div className="wrap">
        <h1 id="ac-title">takewon Academy</h1>
        <p className="uc-lede">Short video lessons on how takewon works, from your first upload to a team running automations for clients.</p>
        <p className="ac-note">No account needed. Lessons you finish stay ticked in this browser.</p>
        <ul className="ac-courses">
          {COURSES.map((c) => {
            const n = countDone(c, done);
            return (
              <li key={c.id}>
                <Link className="ac-course" href={`/academy/${c.id}`}>
                  <span className="ac-code">{c.code}</span>
                  <span className="ac-course-title">{c.title}</span>
                  <span className="ac-course-line">{c.line}</span>
                  <span className="ac-meta">
                    {c.lessons.length} lessons · {courseMinutes(c)} min
                    {n > 0 && <span className="ac-progress"> · {n === c.lessons.length ? "Finished" : `${n} of ${c.lessons.length} done`}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** One course: the lesson list beside the lesson playing now. */
export function CoursePlayer({ course }: { course: Course }) {
  const [done, setDone] = useDone();
  const [at, setAt] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const lesson = course.lessons[at]!;
  const next = course.lessons[at + 1];
  const nextCourse = COURSES[COURSES.findIndex((c) => c.id === course.id) + 1];
  const n = countDone(course, done);

  // #lesson-<slug> opens that lesson
  useEffect(() => {
    const pick = () => {
      const i = course.lessons.findIndex((l) => `#lesson-${l.slug}` === window.location.hash);
      if (i >= 0) setAt(i);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [course]);

  const open = (i: number) => {
    setAt(i);
    history.replaceState(null, "", `#lesson-${course.lessons[i]!.slug}`);
    const top = video.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) video.current?.scrollIntoView?.({ block: "start", behavior: "smooth" });
  };

  return (
    <section data-clip="Lessons" className="ac-course-page" aria-labelledby="ac-title">
      <div className="wrap">
        <p className="uc-eyebrow">
          <Link href="/academy">Academy</Link>
          <span aria-hidden="true">/</span>
          {course.code}
        </p>
        <h1 id="ac-title">{course.title}</h1>
        <p className="ac-lede">{course.line}</p>
        <p className="ac-count" aria-live="polite">
          {n} of {course.lessons.length} lessons done
        </p>
        <div className="ac-layout">
          <div className="ac-stage">
            <video
              ref={video}
              key={lesson.slug}
              className="ac-video"
              src={`/watch/${lesson.slug}.mp4`}
              controls
              playsInline
              preload="metadata"
              aria-label={`Lesson: ${lesson.title}`}
              onEnded={() => setDone(lesson.slug, true)}
            />
            <div className="ac-lesson-text">
              <h2>
                {at + 1}. {lesson.title}
              </h2>
              <p>{lesson.line}</p>
              <div className="ac-actions">
                <button type="button" className="btn" aria-pressed={done.has(lesson.slug)} onClick={() => setDone(lesson.slug, !done.has(lesson.slug))}>
                  {done.has(lesson.slug) ? (
                    <>
                      <Check size={16} aria-hidden="true" /> Done
                    </>
                  ) : (
                    "Mark as done"
                  )}
                </button>
                {next ? (
                  <button type="button" className="btn dark" onClick={() => open(at + 1)}>
                    Next: {next.title}
                  </button>
                ) : nextCourse ? (
                  <Link className="btn dark" href={`/academy/${nextCourse.id}`}>
                    Next course: {nextCourse.title}
                  </Link>
                ) : (
                  <Link className="btn dark" href="/academy">
                    All courses
                  </Link>
                )}
              </div>
            </div>
          </div>
          <ol className="ac-lessons" aria-label={`${course.title} lessons`}>
            {course.lessons.map((l, i) => (
              <li key={l.slug}>
                <button type="button" className="ac-lesson" aria-current={i === at ? "true" : undefined} onClick={() => open(i)}>
                  <span className={`ac-tick${done.has(l.slug) ? " is-done" : ""}`} aria-hidden="true">
                    {done.has(l.slug) ? <Check size={14} /> : i === at ? <Play size={12} /> : i + 1}
                  </span>
                  <span className="ac-lesson-title">{l.title}</span>
                  <span className="ac-length">{lengthOf(l.seconds)}</span>
                  {done.has(l.slug) && <span className="sr-only">, done</span>}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
