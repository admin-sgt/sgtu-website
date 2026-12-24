"use client";

/**
 * The Future Students journey, in the browser: the three questions (asked
 * one at a time; answers fold into a summary with Change), the programmes
 * that fit, the shortlist bar and Erika's suggested questions.
 *
 * State lives in the URL (?stage=&interest=&priority=&p=) and is mirrored in
 * localStorage (scripts/shortlist.ts). A shared or bookmarked link opens
 * where it left off; a plain visit starts empty and, if this device has
 * earlier answers, offers them ("Welcome back"). The server renders the
 * empty state; saved state is read after hydration.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "@/components/Icon";
import ErikaPrompts from "@/components/journey/ErikaPrompts";
import { cx } from "@/lib/cx";
import { track } from "@/scripts/track";
import { loadAnswers, loadShortlist, saveAnswers, saveShortlist, stateQuery, type Answers } from "@/scripts/shortlist";
import s from "./page.module.css";

const keys = ["stage", "interest", "priority"] as const;
type Key = (typeof keys)[number];

export type Choice = { id: string; label: string; hint: string; icon: string };
export type Question = { id: Key; n: number; title: string; choices: Choice[]; multi?: boolean; hint?: string };
export type Card = {
  id: string; hue: string; level: string; school: string; ai: boolean; search: string; meta: string;
  degree: string; subject: string; duration: string; tags?: string[]; name: string; faculty: string; href: string;
};
type Props = {
  questions: Question[];
  cards: Card[];
  /** Interest id → faculty slugs. */
  schoolsFor: Record<string, string[]>;
  aiInterests: string[];
  /** Erika's suggested questions, by step. */
  erika: Record<string, string[]>;
  erikaText: string;
  decide: string;
  max: number;
  total: number;
};

// Answers are choice ids; priority can hold several, comma-separated.
const chosen = (k: Key, a: Answers) => (a[k] ?? "").split(",").filter(Boolean);
const smooth = (): ScrollBehavior => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

export default function Journey({ questions, cards, schoolsFor, aiInterests, erika, erikaText, decide, max, total }: Props) {
  const [answers, setAnswers] = useState<Answers>({});
  const [picked, setPicked] = useState<string[]>([]);
  const [editing, setEditing] = useState<Key | null>(null);
  /** Priorities ticked but not yet confirmed with "Show my programmes". */
  const [ticks, setTicks] = useState<string[]>([]);
  /** "Welcome back": what the visitor said last time, or null when not offered. */
  const [resume, setResume] = useState<string | null>(null);
  const [aiOnly, setAiOnly] = useState(false);
  const [filter, setFilter] = useState("");
  const saved = useRef<{ answers: Answers; picked: string[] }>({ answers: {}, picked: [] });
  /** The latest journey state, for handlers that can fire twice before a re-render. */
  const live = useRef<{ answers: Answers; picked: string[]; editing: Key | null }>({ answers: {}, picked: [], editing: null });
  const fieldsets = useRef<Partial<Record<Key, HTMLFieldSetElement | null>>>({});
  const results = useRef<HTMLElement>(null);

  const choicesOf = (k: Key) => questions.find((q) => q.id === k)!.choices;
  const labelOf = (k: Key, a: Answers) => choicesOf(k).filter((c) => chosen(k, a).includes(c.id)).map((c) => c.label).join(", ");
  const nameOf = (id: string) => { const c = cards.find((x) => x.id === id); return c ? `${c.degree} ${c.subject}` : undefined; };

  const sync = (a: Answers, ids: string[]) => {
    saveAnswers(a);
    saveShortlist(ids);
    history.replaceState(null, "", `${location.pathname}${stateQuery(a, ids)}${location.hash}`);
  };
  /** Set the journey state in one go; unconfirmed priority ticks fall back to the saved answer. */
  const apply = (a: Answers, ids: string[], edit: Key | null) => {
    live.current = { answers: a, picked: ids, editing: edit };
    setAnswers(a);
    setPicked(ids);
    setEditing(edit);
    setTicks(chosen("priority", a));
  };

  // A shared or bookmarked link (?stage=…) opens where it left off. A plain
  // visit starts empty; if this device has earlier answers, we offer them.
  useEffect(() => {
    const valid = new Set(cards.map((c) => c.id));
    const params = new URLSearchParams(location.search);
    const fromUrl = ["stage", "interest", "priority", "p"].some((k) => params.has(k));
    const savedAnswers = loadAnswers();
    const savedPicked = loadShortlist(valid, max);
    // Drop answers that no longer match a choice.
    for (const k of keys) {
      const ok = chosen(k, savedAnswers).filter((v) => choicesOf(k).some((c) => c.id === v));
      if (ok.length) savedAnswers[k] = ok.join(","); else delete savedAnswers[k];
    }
    saved.current = { answers: savedAnswers, picked: savedPicked };
    // Only a shared link changes what's saved; a plain visit keeps the earlier answers until the visitor chooses.
    if (fromUrl) {
      apply({ ...savedAnswers }, savedPicked, null);
      sync(savedAnswers, savedPicked);
      return;
    }
    const said = keys.map((k) => labelOf(k, savedAnswers)).filter(Boolean);
    if (said.length) setResume(`${said.join(", ")}${savedPicked.length ? `, with ${savedPicked.length} shortlisted` : ""}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = keys.find((k) => !answers[k]);
  const openKey = editing ?? next;
  const done = keys.filter((k) => answers[k]).length;
  const allDone = done === keys.length && !editing;

  // The programmes that fit: level, the interest's faculties, AI where asked, and the search words.
  const schools = schoolsFor[answers.interest ?? ""] ?? [];
  const words = filter.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const aiInterest = aiInterests.includes(answers.interest ?? "");
  const base = cards.filter((c) => c.level === answers.stage
    && (!schools.length || schools.includes(c.school))
    && (!aiInterest || c.ai)
    && words.every((w) => c.search.includes(w)));
  const ai = base.filter((c) => c.ai).length;
  const aiHidden = aiInterest || ai === 0;
  // The "AI & data only" switch turns itself off when it has nothing to offer.
  if (allDone && aiHidden && aiOnly) setAiOnly(false);
  const shown = new Set(base.filter((c) => !aiOnly || aiHidden || c.ai).map((c) => c.id));
  const full = picked.length >= max;

  // Erika's questions follow the step the visitor is on; with two or more shortlisted, she offers to compare them.
  const names = picked.map(nameOf).filter((n): n is string => !!n);
  const prompts = [
    ...(allDone && names.length >= 2 ? [`Compare ${names.join(" and ")} at SGT University.`] : []),
    ...(erika[allDone ? "results" : (openKey ?? "results")] ?? []),
  ].slice(0, 3);

  const firstInput = (k: Key | undefined) => (k ? fieldsets.current[k]?.querySelector<HTMLInputElement>("input") : null) ?? null;

  /** After an answer: show the next question (or the results) and move focus to it. */
  const advance = (a: Answers) => {
    const ids = live.current.picked;
    flushSync(() => apply(a, ids, null));
    sync(a, ids);
    const open = keys.find((k) => !a[k]);
    const input = firstInput(open);
    const target: HTMLElement | null | undefined = input ? input.closest("fieldset") : open ? null : results.current;
    target?.scrollIntoView({ behavior: smooth(), block: "start" });
    input?.focus({ preventScroll: true });
  };

  const onRadio = (k: Key, value: string) => {
    setResume(null);
    track("journey_answer", { journey: "future-students", question: k, answer: value });
    advance({ ...live.current.answers, [k]: value });
  };
  // Several priorities can be ticked; they're saved with the "Show my programmes" button.
  const onTick = (value: string, on: boolean) => {
    setResume(null);
    setTicks((t) => (on ? [...t, value] : t.filter((v) => v !== value)));
  };
  const onNext = () => {
    const priority = choicesOf("priority").filter((c) => ticks.includes(c.id)).map((c) => c.id).join(",");
    const a = { ...live.current.answers, priority };
    // One event per priority, so each can be counted, plus the combination.
    for (const v of chosen("priority", a)) track("journey_priority", { journey: "future-students", priority: v });
    track("journey_answer", { journey: "future-students", question: "priority", answer: priority });
    advance(a);
  };
  const onChange = (k: Key) => {
    flushSync(() => apply(live.current.answers, live.current.picked, k));
    firstInput(k)?.focus();
  };

  const toggle = (id: string) => {
    const { answers: a, picked: was, editing: edit } = live.current;
    const on = was.includes(id);
    if (!on && was.length < max) track("journey_shortlist", { journey: "future-students", programme: id });
    const ids = on ? was.filter((x) => x !== id) : was.length < max ? [...was, id] : was;
    apply(a, ids, edit);
    sync(a, ids);
  };

  const startOver = (a: Answers, ids: string[]) => {
    flushSync(() => { apply(a, ids, null); setResume(null); });
    sync(a, ids);
  };
  const onRestart = () => {
    startOver({}, []);
    firstInput("stage")?.focus({ preventScroll: true });
    fieldsets.current.stage?.scrollIntoView({ behavior: smooth(), block: "center" });
  };

  return (
    <>
      <div data-fj="">
        <section className="fj-head" aria-labelledby="fj-title">
          <div className="wrap">
            <p className="kicker">Info for · Future Students</p>
            <h1 id="fj-title">Let&apos;s find your <em>programme</em>.</h1>
            <p className="fj-lead">Answer three quick questions and we&apos;ll narrow {total} programmes down to the ones that fit you.</p>
            <form className="fj-questions" action="/study#programmes" method="get" data-fj-form="" onSubmit={(e) => e.preventDefault()}>
              <div className="fj-resume" hidden={resume === null} data-fj-resume="">
                <p><strong>Welcome back.</strong> Last time you told us: <span data-fj-resume-text="">{resume}</span></p>
                <div className="fj-resume-actions">
                  <button type="button" className="btn" data-fj-resume-yes="" onClick={() => { track("journey_resume", { journey: "future-students", choice: "carry_on" }); startOver({ ...saved.current.answers }, saved.current.picked); }}>Carry on from there</button>
                  <button type="button" className="fj-link" data-fj-resume-no="" onClick={() => { track("journey_resume", { journey: "future-students", choice: "start_afresh" }); startOver({}, []); }}>Start afresh</button>
                </div>
              </div>
              {questions.map((q) => {
                const open = q.id === openKey;
                const picks = q.multi ? ticks : chosen(q.id, answers);
                return (
                  <fieldset key={q.id} className="fj-q" data-q={q.id} data-state={open ? "open" : answers[q.id] ? "done" : "todo"} ref={(el) => { fieldsets.current[q.id] = el; }}>
                    <legend><span className="fj-n">Question {q.n} of {questions.length}</span><span className="fj-say">{q.title}</span></legend>
                    <div className="fj-summary" hidden={open || !answers[q.id]} data-q-summary="">
                      <Icon name="check" size={18} />
                      <strong data-q-answer="">{labelOf(q.id, answers)}</strong>
                      <button type="button" className="fj-change" data-q-change="" onClick={() => onChange(q.id)}>Change</button>
                    </div>
                    <div data-q-choices="" hidden={!open}>
                      {q.hint && <p className="fj-hint">{q.hint}</p>}
                      <div className={`fj-choices fj-${q.id}`}>
                        {q.choices.map((c) => (
                          <label key={c.id} className={cx("fj-choice", q.multi && "fj-check")}>
                            <input
                              type={q.multi ? "checkbox" : "radio"}
                              name={q.id === "stage" ? "level" : q.id}
                              value={c.id}
                              data-label={c.label}
                              checked={picks.includes(c.id)}
                              onChange={(e) => (q.multi ? onTick(c.id, e.target.checked) : onRadio(q.id, c.id))}
                            />
                            <span className="fj-ico" aria-hidden="true"><Icon name={c.icon} size={22} /></span>
                            <span className="fj-text"><strong>{c.label}</strong><span>{c.hint}</span></span>
                            {q.multi && <span className="fj-box" aria-hidden="true"><Icon name="check" size={16} /></span>}
                          </label>
                        ))}
                      </div>
                      {q.multi && <button type="button" className="btn fj-next" disabled={ticks.length === 0} data-fj-next="" onClick={onNext}>Show my programmes <Icon name="arrow-right" size={18} className="arrow" /></button>}
                    </div>
                  </fieldset>
                );
              })}
              <button type="button" className="fj-restart" hidden={done === 0 || resume !== null} data-fj-restart="" onClick={onRestart}><Icon name="arrow-left" size={16} /> Start again</button>
              <noscript><button className="btn" type="submit">See programmes <Icon name="arrow-right" size={18} /></button></noscript>
            </form>
          </div>
        </section>

        <div className="wrap fj-body">
          <section className={cx("fj-results", s["fj-results"])} aria-labelledby="fj-results-title" hidden={!allDone} data-fj-results="" ref={results}>
            <div className={s["fj-results-head"]}>
              <div>
                <p className="kicker">Your shortlist</p>
                <h2 id="fj-results-title"><span data-fj-count="">{shown.size}</span> programmes <em>fit</em> you</h2>
                <p className={s["fj-muted"]}>Add up to {max} to your shortlist. You&apos;ll compare them on the next page. <a className={s["fj-jump"]} href="#fj-shortlist" hidden={picked.length === 0} data-fj-jump="">Compare your <span data-fj-jump-n="">{picked.length === 1 ? "1 shortlisted programme" : `${picked.length} shortlisted programmes`}</span> <Icon name="arrow-down" size={14} /></a></p>
              </div>
              <div className={s["fj-tools"]}>
                <button type="button" className={s["fj-aitoggle"]} aria-pressed={aiOnly && !aiHidden} hidden={aiHidden} data-fj-ai="" onClick={() => setAiOnly((v) => !v)}>
                  <Icon name="sparkles" size={16} /> AI &amp; data only <span data-fj-ai-n="">({ai})</span>
                </button>
                <label className={s["fj-filter"]}>
                  <span className="visually-hidden">Narrow these programmes</span>
                  <Icon name="search" size={18} />
                  <input type="search" placeholder="Narrow down: CSE, MBA, nursing…" autoComplete="off" data-fj-filter="" value={filter} onChange={(e) => setFilter(e.target.value)} />
                </label>
              </div>
            </div>
            <p className={s["fj-empty"]} hidden={shown.size > 0} data-fj-empty="">Nothing matches yet. Try &quot;I&apos;m not sure yet&quot;, or clear the search box.</p>
            <ul className={s["fj-list"]} role="list">
              {cards.map((p) => {
                const on = picked.includes(p.id);
                return (
                  <li key={p.id} className={cx(s["fj-card"], on && s["is-picked"])} data-hue={p.hue} data-id={p.id} hidden={!shown.has(p.id)}>
                    <p className={s["fj-card-meta"]}><span className={s["fj-sq"]} aria-hidden="true" />{p.meta}</p>
                    <h3>{p.degree} <span>{p.subject}</span></h3>
                    <p className={s["fj-card-dur"]}><Icon name="clock" size={16} /> {p.duration}</p>
                    {(p.tags || p.ai) && (
                      <p className={s["fj-tags"]}>
                        {p.ai && <span className={s["fj-tag-ai"]}><Icon name="sparkles" size={12} /> AI &amp; data</span>}
                        {p.tags?.map((t) => <span key={t}>{t}</span>)}
                      </p>
                    )}
                    <div className={s["fj-card-actions"]}>
                      <button type="button" className={s["fj-add"]} aria-pressed={on} disabled={full && !on} data-fj-add="" onClick={() => toggle(p.id)}>
                        <Icon name="plus" size={18} className="fj-add-plus" /><Icon name="check" size={18} className="fj-add-check" />
                        <span className="fj-add-label">{on ? "Shortlisted" : full ? "Shortlist full" : "Shortlist"}</span>
                      </button>
                      <a href={p.href} className={s["fj-more"]}>Details<span className="visually-hidden">: {p.name}, on the {p.faculty} site</span> <Icon name="arrow-right" size={14} /></a>
                    </div>
                  </li>
                );
              })}
            </ul>
            <aside className={s["fj-bar"]} id="fj-shortlist" aria-label="Your shortlist" hidden={picked.length === 0} data-fj-bar="">
              <div className={s["fj-bar-inner"]}>
                <p className={s["fj-bar-count"]}><strong data-fj-n="">{picked.length}</strong> of {max} shortlisted</p>
                <ul className={s["fj-bar-list"]} role="list" data-fj-chips="">
                  {picked.map((id) => {
                    const name = nameOf(id);
                    return <li key={id}><button type="button" aria-label={`Remove ${name} from your shortlist`} onClick={() => toggle(id)}>{name} ✕</button></li>;
                  })}
                </ul>
                <a className={cx("btn", s["fj-bar-go"])} href={`${decide}${stateQuery({ priority: answers.priority }, picked)}`} data-fj-go="">Compare &amp; decide <Icon name="arrow-right" size={18} className="arrow" /></a>
              </div>
            </aside>
            <p className={s["fj-alt"]}>Not finding it? <a href="/study#programmes">Browse every programme</a> or <a href="/admissions#talk-title">talk to a counsellor</a>.</p>
          </section>
        </div>
      </div>

      <ErikaPrompts text={erikaText} prompts={prompts} />
    </>
  );
}
