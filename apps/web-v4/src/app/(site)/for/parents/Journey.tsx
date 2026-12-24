"use client";

/**
 * The Parents & Guardians journey, in the browser: the three questions
 * (asked one at a time; answers fold into a summary with Change), then the
 * family plan built from the answers.
 *
 * State lives in the URL (?stage=&interest=&concerns=a,b) and is mirrored in
 * localStorage. A shared link opens where it left off; a plain visit starts
 * empty and, if this device has earlier answers, offers them ("Welcome
 * back"). The server renders the empty state; saved state is read after
 * hydration.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "@/components/Icon";
import ErikaOrb from "@/components/journey/ErikaOrb";
import ErikaPrompts from "@/components/journey/ErikaPrompts";
import { cx } from "@/lib/cx";
import { track } from "@/scripts/track";
import type { Concern } from "@/data/journeys/parents";
import s from "./page.module.css";

const KEY = "sgtu-parents";
const keys = ["stage", "interest", "concerns"] as const;
type K = (typeof keys)[number];
type State = { stage?: string; interest?: string; concerns?: string[]; done?: boolean };

export type Choice = { id: string; label: string; hint: string; icon: string };
export type RadioQuestion = { id: "stage" | "interest"; n: number; title: string; choices: Choice[] };
export type Faculty = { slug: string; name: string; hue: string; fee?: string; url: string; n: Record<string, number>; a: Record<string, number> };
type Props = {
  radioQs: RadioQuestion[];
  concerns: Concern[];
  faculties: Faculty[];
  /** Interest id → faculty slugs. */
  schoolsFor: Record<string, string[]>;
  aiInterests: string[];
  decide: string;
  student: string;
};

const levelWord: Record<string, string> = { ug: "undergraduate", pg: "postgraduate", phd: "doctoral", short: "short" };
const smooth = (): ScrollBehavior => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
const scrollTo = (el: Element | null | undefined) => el?.scrollIntoView({ behavior: smooth(), block: "start" });

const query = (st: State) => {
  const p = new URLSearchParams();
  if (st.stage) p.set("stage", st.stage);
  if (st.interest) p.set("interest", st.interest);
  if (st.done) p.set("concerns", (st.concerns ?? []).join(","));
  const q = p.toString();
  return q ? `?${q}` : "";
};
const sync = (st: State) => {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* ignore */ }
  history.replaceState(null, "", `${location.pathname}${query(st)}`);
};

export default function Journey({ radioQs, concerns, faculties, schoolsFor, aiInterests, decide, student }: Props) {
  const [state, setState] = useState<State>({ concerns: [] });
  const [editing, setEditing] = useState<K | null>(null);
  /** "Welcome back": what the parent said last time, or null when not offered. */
  const [resume, setResume] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const saved = useRef<State>({});
  /** The latest answers, for handlers that can fire twice before a re-render. */
  const live = useRef<State>({ concerns: [] });
  const set = (st: State) => { live.current = st; setState(st); };
  const fieldsets = useRef<Partial<Record<K, HTMLFieldSetElement | null>>>({});
  const plan = useRef<HTMLElement>(null);

  const choicesOf = (k: "stage" | "interest") => radioQs.find((q) => q.id === k)!.choices;

  // A shared link (?stage=…) opens where it left off. A plain visit starts
  // empty; if this device has earlier answers, we offer them.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let was: State = {};
    try { was = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch { /* ignore */ }
    const fromUrl = q.has("stage") || q.has("interest") || q.has("concerns");
    const ok = (k: "stage" | "interest", v?: string) => !!v && choicesOf(k).some((c) => c.id === v);
    const clean = (st: State) => {
      if (!ok("stage", st.stage)) delete st.stage;
      if (!ok("interest", st.interest)) delete st.interest;
      st.concerns = (Array.isArray(st.concerns) ? st.concerns : []).filter((c) => concerns.some((x) => x.id === c));
    };
    clean(was);
    saved.current = was;
    // Only a shared link changes what's saved; a plain visit keeps the earlier answers until the parent chooses.
    if (fromUrl) {
      const st: State = { stage: q.get("stage") ?? undefined, interest: q.get("interest") ?? undefined, concerns: q.get("concerns")?.split(",").filter(Boolean), done: q.has("concerns") };
      clean(st);
      set(st);
      sync(st);
      return;
    }
    const said = [
      choicesOf("stage").find((c) => c.id === was.stage)?.label,
      choicesOf("interest").find((c) => c.id === was.interest)?.label,
    ].filter(Boolean);
    if (said.length) setResume(`${said.join(", ")}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const answered = (k: K, st: State = state) => (k === "concerns" ? !!st.done : !!st[k]);
  const next = keys.find((k) => !answered(k));
  const openKey = editing ?? next;
  const done = keys.filter((k) => answered(k)).length;
  const all = done === keys.length && !editing;
  const picked = state.concerns ?? [];

  // The family plan: faculties for the child's interest at their stage, and the family's concerns first.
  const stage = state.stage ?? "ug";
  const schools = schoolsFor[state.interest ?? ""] ?? [];
  const ai = aiInterests.includes(state.interest ?? "");
  const facs = faculties.map((f) => {
    const n = (ai ? f.a : f.n)[stage] ?? 0;
    return { ...f, count: n, show: n > 0 && (!schools.length || schools.includes(f.slug)) };
  });
  const everything = picked.length === 0;
  // Keep the family's concerns in the order they appear in the question.
  const mine = concerns.filter((c) => everything || picked.includes(c.id));
  const others = concerns.filter((c) => !mine.includes(c));

  const firstInput = (k: K | undefined) => (k ? fieldsets.current[k]?.querySelector<HTMLInputElement>("input") : null) ?? null;

  const onRadio = (k: "stage" | "interest", value: string) => {
    const st = { ...live.current, [k]: value };
    track("journey_answer", { journey: "parents", question: k, answer: value });
    flushSync(() => { setResume(null); set(st); setEditing(null); });
    sync(st);
    const open = keys.find((x) => !answered(x, st));
    if (open) { scrollTo(fieldsets.current[open]); firstInput(open)?.focus({ preventScroll: true }); }
    else scrollTo(plan.current);
  };
  const onConcern = (id: string, on: boolean) => {
    const was = live.current.concerns ?? [];
    const st = { ...live.current, concerns: concerns.filter((c) => (c.id === id ? on : was.includes(c.id))).map((c) => c.id) };
    setResume(null);
    set(st);
    sync(st);
  };
  const onShow = () => {
    const st = { ...live.current, done: true };
    for (const c of st.concerns ?? []) track("journey_priority", { journey: "parents", priority: c });
    track("journey_answer", { journey: "parents", question: "concerns", answer: (st.concerns ?? []).join(",") || "everything" });
    flushSync(() => { set(st); setEditing(null); });
    sync(st);
    scrollTo(plan.current);
    const h2 = plan.current?.querySelector("h2");
    h2?.setAttribute("tabindex", "-1");
    h2?.focus({ preventScroll: true });
  };
  const onChange = (k: K) => {
    flushSync(() => setEditing(k));
    firstInput(k)?.focus();
  };

  // Hand the journey to the child, already set to their stage and interest.
  const onShare = async () => {
    const p = new URLSearchParams();
    if (state.stage) p.set("stage", state.stage);
    if (state.interest) p.set("interest", state.interest);
    const url = `${location.origin}${student}${p.toString() ? `?${p}` : ""}`;
    const text = "Have a look at these SGT University programmes and shortlist the ones you like.";
    try {
      if (navigator.share) { await navigator.share({ title: "Find your programme at SGT University", text, url }); setStatus("Shared."); }
      else { await navigator.clipboard.writeText(`${text} ${url}`); setStatus("Link copied. Paste it into a message to your child."); }
    } catch {
      setStatus("");
    }
  };

  const startOver = (st: State) => {
    flushSync(() => { set(st); setEditing(null); setResume(null); });
    sync(st);
  };
  const onRestart = () => {
    startOver({ concerns: [] });
    firstInput("stage")?.focus({ preventScroll: true });
    fieldsets.current.stage?.scrollIntoView({ behavior: smooth(), block: "center" });
  };

  const summaryOf = (k: K, labels: string[]) => (
    <div className="fj-summary" hidden={k === openKey || !answered(k)} data-q-summary="">
      <Icon name="check" size={18} /><strong data-q-answer="">{k === "concerns" && !labels.length ? "Show me everything" : labels.join(", ")}</strong>
      <button type="button" className="fj-change" data-q-change="" onClick={() => onChange(k)}>Change</button>
    </div>
  );
  const stateOf = (k: K) => (k === openKey ? "open" : answered(k) ? "done" : "todo");
  const concernCard = (c: Concern) => (
    <article key={c.id} className={s["pj-concern"]} data-concern={c.id}>
      <header>
        <span className="fj-ico" aria-hidden="true"><Icon name={c.icon} size={22} /></span>
        <div><p className={s["pj-concern-label"]}>{c.label}</p><h3>{c.title}</h3></div>
      </header>
      <ul>{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      <p className={s["pj-links"]}>
        {c.links.map((l) => <a key={l.href} href={l.href}>{l.label} <Icon name="arrow-right" size={14} /></a>)}
        <button type="button" className={s["pj-ask"]} data-aia-ask={c.ask}><ErikaOrb /> Ask Erika</button>
      </p>
    </article>
  );

  return (
    <>
      <div data-pj="">
        <section className="fj-head" aria-labelledby="pj-title">
          <div className="wrap">
            <p className="kicker">Info for · Parents &amp; Guardians</p>
            <h1 id="pj-title">Let&apos;s help your child <em>decide</em>.</h1>
            <p className="fj-lead">Answer three quick questions and we&apos;ll put together a plan with what families ask about most: cost, safety, where your child will live, and admission.</p>
            <form className="fj-questions" data-fj-form="" onSubmit={(e) => e.preventDefault()}>
              <div className="fj-resume" hidden={resume === null} data-fj-resume="">
                <p><strong>Welcome back.</strong> Last time you told us: <span data-fj-resume-text="">{resume}</span></p>
                <div className="fj-resume-actions">
                  <button type="button" className="btn" data-fj-resume-yes="" onClick={() => { track("journey_resume", { journey: "parents", choice: "carry_on" }); startOver({ ...saved.current, concerns: [...(saved.current.concerns ?? [])] }); }}>Carry on from there</button>
                  <button type="button" className="fj-link" data-fj-resume-no="" onClick={() => { track("journey_resume", { journey: "parents", choice: "start_afresh" }); startOver({ concerns: [] }); }}>Start afresh</button>
                </div>
              </div>
              {radioQs.map((q) => (
                <fieldset key={q.id} className="fj-q" data-q={q.id} data-state={stateOf(q.id)} ref={(el) => { fieldsets.current[q.id] = el; }}>
                  <legend><span className="fj-n">Question {q.n} of 3</span><span className="fj-say">{q.title}</span></legend>
                  {summaryOf(q.id, q.choices.filter((c) => c.id === state[q.id]).map((c) => c.label))}
                  <div className="fj-choices" data-q-choices="" hidden={q.id !== openKey}>
                    {q.choices.map((c) => (
                      <label key={c.id} className="fj-choice">
                        <input type="radio" name={q.id} value={c.id} data-label={c.label} checked={state[q.id] === c.id} onChange={() => onRadio(q.id, c.id)} />
                        <span className="fj-ico" aria-hidden="true"><Icon name={c.icon} size={22} /></span>
                        <span className="fj-text"><strong>{c.label}</strong><span>{c.hint}</span></span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
              <fieldset className="fj-q" data-q="concerns" data-state={stateOf("concerns")} ref={(el) => { fieldsets.current.concerns = el; }}>
                <legend><span className="fj-n">Question 3 of 3</span><span className="fj-say">Last one. What would you most like to be sure about?</span></legend>
                {summaryOf("concerns", concerns.filter((c) => picked.includes(c.id)).map((c) => c.label))}
                <div data-q-choices="" className="pj-multi" hidden={openKey !== "concerns"}>
                  <p className={s["pj-hint"]}>Choose as many as you like.</p>
                  <div className="fj-choices">
                    {concerns.map((c) => (
                      <label key={c.id} className={cx("fj-choice", s["pj-check"])}>
                        <input type="checkbox" name="concerns" value={c.id} data-label={c.label} checked={picked.includes(c.id)} onChange={(e) => onConcern(c.id, e.target.checked)} />
                        <span className="fj-ico" aria-hidden="true"><Icon name={c.icon} size={22} /></span>
                        <span className="fj-text"><strong>{c.label}</strong><span>{c.hint}</span></span>
                        <span className={s["pj-box"]} aria-hidden="true"><Icon name="check" size={16} /></span>
                      </label>
                    ))}
                  </div>
                  <button type="button" className={cx("btn", s["pj-show"])} data-pj-show="" onClick={onShow}>Show our family plan <Icon name="arrow-right" size={18} className="arrow" /></button>
                </div>
              </fieldset>
              <button type="button" className="fj-restart" hidden={done === 0 || resume !== null} data-fj-restart="" onClick={onRestart}><Icon name="arrow-left" size={16} /> Start again</button>
            </form>
          </div>
        </section>

        <div className="wrap fj-body">
          <section className={s["pj-plan"]} aria-labelledby="pj-plan-title" hidden={!all} data-pj-plan="" ref={plan}>
            <div className={s["pj-plan-head"]}>
              <p className="kicker">Your family plan</p>
              <h2 id="pj-plan-title">Your family <em>plan</em></h2>
              <p className={s["fj-muted"]} data-pj-summary="">
                {everything
                  ? "Everything families ask about most, in one place."
                  : `Answers to what matters to you first: ${mine.map((c) => c.label.toLowerCase()).join(", ")}.`}
              </p>
            </div>

            <div className={s["pj-where"]} hidden={!facs.some((f) => f.show)} data-pj-where="">
              <h3>Where your child could study</h3>
              <ul className={s["pj-faculties"]} role="list">
                {facs.map((f) => (
                  <li key={f.slug} className={s["pj-faculty"]} data-hue={f.hue} data-school={f.slug} hidden={!f.show}>
                    <p className={s["pj-fac-name"]}><span className={s["fj-sq"]} aria-hidden="true" />{f.name}</p>
                    <p className={s["pj-fac-n"]} data-pj-n="">{f.show ? `${f.count} ${levelWord[stage]} ${ai ? "AI and data " : ""}programme${f.count === 1 ? "" : "s"}` : ""}</p>
                    <p className={s["pj-fac-links"]}>
                      {f.fee && <a href={f.fee}>Fee structure (PDF)</a>}
                      <a href={f.url}>About the faculty</a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s["pj-concerns"]} data-pj-mine="">{mine.map(concernCard)}</div>
            <details className={s["pj-more"]} hidden={others.length === 0} data-pj-more="">
              <summary>Other things families ask about</summary>
              <div className={s["pj-concerns"]} data-pj-others="">{others.map(concernCard)}</div>
            </details>

            <div className={s["pj-next"]}>
              <div className={s["pj-next-main"]} data-surface="deep">
                <p className="kicker">Next: cost &amp; visit</p>
                <h3>Work out the cost, then come and see us.</h3>
                <p>Add up a year at SGT with your own figures, get a checklist of questions for your visit, and book it.</p>
                <a className="btn" href={`${decide}${query(state)}`} data-pj-go="">Plan the cost &amp; visit <Icon name="arrow-right" size={18} className="arrow" /></a>
              </div>
              <div className={s["pj-next-share"]}>
                <h3>Bring your child in</h3>
                <p>Send them the Future Students journey, already set to their stage and interest, so they can shortlist programmes.</p>
                <button type="button" className="btn btn-quiet" data-pj-share="" onClick={onShare}><Icon name="send" size={18} /> Send to my child</button>
                <p className={s["pj-status"]} role="status" data-pj-status="">{status}</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <ErikaPrompts text="Erika is SGT's AI guide. Ask her anything about fees, hostels, safety or admission, in your own words, any time of day. She answers from the university's own pages." prompts={["How safe are the hostels at SGT?", "Which scholarships could my child get?", "How do we book a campus visit?"]} />
    </>
  );
}
