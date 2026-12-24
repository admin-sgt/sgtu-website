"use client";

/**
 * The working part of the Future Students decision page: the shortlist side
 * by side, the "Before you apply" checks, the Apply Now band and Erika's
 * suggested questions.
 *
 * The shortlist comes from ?p=a,b,c (or what this browser saved), the chosen
 * programme and the ticked checks from localStorage. The server renders the
 * empty state; saved state is read after hydration.
 */
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import ErikaPrompts from "@/components/journey/ErikaPrompts";
import { cx } from "@/lib/cx";
import { programmes, levels } from "@/data/programmes";
import { clusters, faculties, facultyUrl, live, site } from "@/data/site";
import { applicationFee } from "@/data/admissions";
import { checks, entryRoute, feeBySchool, journeyPath as journey, priorities, shortlistMax as max } from "@/data/journeys/future-students";
import { loadAnswers, loadShortlist, saveShortlist, stateQuery, type Answers } from "@/scripts/shortlist";
import s from "./page.module.css";

const byId = new Map(programmes.map((p) => [p.id, p]));
const facultyBySlug = new Map(faculties.map((f) => [f.slug, f]));
const accent = new Map(clusters.map((c) => [c.id, c.accent]));
const levelLabel = new Map(levels.map((l) => [l.id, l.label]));
const priorityIds = priorities.map((p) => p.id);
const tickIds = checks.map((c) => c.id);

const CHOICE = "sgtu-choice";
const TICKS = "sgtu-checks";
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

type Saved = { answers: Answers; picked: string[]; choice: string | null; ticked: string[] };

export default function Decide() {
  /** null until the saved state has been read in the browser. */
  const [state, setState] = useState<Saved | null>(null);

  useEffect(() => {
    let ticked: string[] = [];
    try { ticked = [...new Set<string>(JSON.parse(store.get(TICKS) ?? "[]"))]; } catch { /* ignore */ }
    setState({ answers: loadAnswers(), picked: loadShortlist(new Set(byId.keys()), max), choice: store.get(CHOICE), ticked });
  }, []);

  const answers = state?.answers ?? {};
  const picked = state?.picked ?? [];
  const ticked = state?.ticked ?? [];
  // The choice only stands while it is on the shortlist; a shortlist of one chooses itself.
  const choice = state && picked.includes(state.choice ?? "") ? state.choice : picked.length === 1 ? picked[0] : null;
  const chosen = choice ? byId.get(choice) : null;

  // Keep the shortlist in the URL and in this browser.
  const pickedKey = picked.join(",");
  useEffect(() => {
    if (!state) return;
    saveShortlist(picked);
    history.replaceState(null, "", `${location.pathname}${stateQuery({ priority: answers.priority }, picked)}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state === null, pickedKey]);
  useEffect(() => {
    if (state) store.set(TICKS, JSON.stringify(ticked));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state === null, ticked.join(",")]);

  const choose = (id: string) => { store.set(CHOICE, id); setState((st) => st && { ...st, choice: id }); };
  const remove = (id: string) => setState((st) => st && { ...st, choice, picked: st.picked.filter((x) => x !== id) });
  const tick = (id: string, on: boolean) =>
    setState((st) => st && { ...st, ticked: tickIds.filter((t) => (t === id ? on : st.ticked.includes(t))) });

  // Checks: the visitor's priorities go first, in the order they're listed, and are flagged.
  const leads = (answers.priority ?? "").split(",").filter((id) => priorityIds.includes(id));
  const ordered = [
    ...priorityIds.filter((id) => leads.includes(id)).flatMap((id) => checks.filter((c) => c.id === id)),
    ...checks.filter((c) => !leads.includes(c.id)),
  ];

  const names = picked.map((id) => { const p = byId.get(id)!; return `${p.degree} ${p.subject}`; });
  const prompts = state
    ? [
        ...(names.length >= 2 ? [`Compare ${names.join(" and ")} at SGT University: what you study, how you get in and where it leads.`] : []),
        ...(chosen ? [`What do I need to apply for ${chosen.name} at SGT University?`] : []),
        "Which scholarships could I get at SGT?",
      ].slice(0, 3)
    : ["Which scholarships could I get at SGT?", "How do I apply to SGT University?"];

  return (
    <>
      <div data-dc="">
        <section className={cx("wrap", s["dc-compare"])} aria-labelledby="dc-compare-title">
          <div className={s["dc-compare-head"]}>
            <h2 id="dc-compare-title">Your <em>shortlist</em></h2>
            <a className={s["dc-back"]} href={`${journey}${stateQuery(answers, picked)}`} data-dc-back=""><Icon name="arrow-left" size={18} /> Change answers or shortlist</a>
          </div>
          <div className={s["dc-empty"]} hidden={picked.length > 0} data-dc-empty="">
            <p><strong>Your shortlist is empty.</strong> Answer three quick questions and pick up to {max} programmes to compare.</p>
            <a className="btn" href={journey}>Find your programme <Icon name="arrow-right" size={18} className="arrow" /></a>
          </div>
          <fieldset className={s["dc-cards"]} hidden={picked.length === 0} data-dc-cards="">
            <legend className="visually-hidden">Choose the programme you want to apply for</legend>
            {picked.map((id) => {
              const p = byId.get(id)!;
              const f = facultyBySlug.get(p.school)!;
              const name = `${p.degree} ${p.subject}`;
              return (
                <article key={id} className="dc-card" data-hue={accent.get(f.cluster) ?? "blue"}>
                  <div className="dc-card-top">
                    <p className="dc-meta"><span className="dc-sq" />{f.name} · {levelLabel.get(p.level)}</p>
                    <h3>{name}</h3>
                    <label className="dc-pick"><input type="radio" name="dc-choice" value={id} checked={choice === id} onChange={() => choose(id)} />This is my choice</label>
                  </div>
                  <dl>
                    <div><dt>Full title</dt><dd>{p.name}</dd></div>
                    <div><dt>Duration</dt><dd>{p.duration}</dd></div>
                    <div><dt>How you get in</dt><dd>{entryRoute(p.level, p.degree)}</dd></div>
                    {p.specialisations?.length ? <div><dt>Specialisations</dt><dd>{p.specialisations.join(", ")}</dd></div> : null}
                    {p.tags?.length ? <div><dt>Highlights</dt><dd>{p.tags.join(" · ")}</dd></div> : null}
                    <div><dt>Fees</dt><dd>{feeBySchool[p.school] ? <a href={feeBySchool[p.school]}>{f.name} fee structure (PDF)</a> : "Ask admissions"}</dd></div>
                    <div><dt>Faculty</dt><dd><a href={facultyUrl(p.school)}>{f.name}</a></dd></div>
                  </dl>
                  <p className="dc-actions">
                    <a href={live(p.href)}>Programme page</a>
                    <button type="button" className="dc-remove" aria-label={`Remove ${name} from your shortlist`} onClick={() => remove(id)}>Remove</button>
                  </p>
                </article>
              );
            })}
            {picked.length > 0 && picked.length < max && (
              <a className="dc-add" href={`${journey}${stateQuery(answers, picked)}`}>
                + Add {picked.length === max - 1 ? "one more" : "another"} to compare
                <span>Up to {max} programmes</span>
              </a>
            )}
          </fieldset>
        </section>

        <section className={s["dc-checks-band"]} data-surface="muted" aria-labelledby="dc-checks-title">
          <div className="wrap">
            <div className={s["dc-checks-head"]}>
              <div>
                <p className="kicker">Before you apply</p>
                <h2 id="dc-checks-title">Four things to <em>check</em></h2>
              </div>
              <p className={s["dc-progress"]} role="status" data-dc-progress="">{ticked.length} of {checks.length} done</p>
            </div>
            <ol className={s["dc-checks"]} role="list" data-dc-checks="">
              {ordered.map((c) => {
                const first = leads.includes(c.id);
                return (
                  <li key={c.id} className={cx(s["dc-check"], first && s["is-first"])} data-check={c.id}>
                    <span className={s["dc-check-ico"]} aria-hidden="true"><Icon name={c.icon} size={22} /></span>
                    <div>
                      <h3>{c.title}{first && <> <small>Your priority</small></>}</h3>
                      <p>{c.text}</p>
                      <p className={s["dc-check-links"]}>{c.links.map((l) => <a key={l.href} href={l.href}>{l.label} <Icon name="arrow-right" size={14} /></a>)}</p>
                    </div>
                    <label className={s["dc-tick"]}>
                      <input type="checkbox" data-dc-tick={c.id} checked={ticked.includes(c.id)} onChange={(e) => tick(c.id, e.target.checked)} />
                      <span>Done</span>
                    </label>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className={s["dc-final"]} data-surface="deep" aria-labelledby="dc-final-title">
          <div className={cx("wrap", s["dc-final-inner"])}>
            <div>
              <p className={s["dc-final-kicker"]}>Your decision</p>
              <h2 id="dc-final-title" data-dc-final="">{chosen ? <>Apply for <em>{chosen.degree} {chosen.subject}</em></> : <>Ready to <em>apply</em>?</>}</h2>
              <p className={s["dc-final-text"]}>Apply online on the admissions portal. The application fee is {applicationFee}, and a confirmation comes by SMS and email.</p>
            </div>
            <div className={s["dc-final-actions"]}>
              <a className={cx("btn", s["dc-apply"])} href={site.applyUrl} data-dc-apply=""><Icon name="form" size={20} /> Apply Now</a>
              <p className={s["dc-final-or"]}>Not sure yet? Talk it through with a counsellor.</p>
              <p className={s["dc-final-help"]}>
                <a href={site.tollFreeHref}><Icon name="phone" size={18} /> {site.tollFree}</a>
                <a href={site.whatsapp}><Icon name="whatsapp" size={18} /> WhatsApp</a>
                <a href="/virtual-tour"><Icon name="map-pin" size={18} /> Virtual tour</a>
              </p>
            </div>
          </div>
        </section>
      </div>

      <ErikaPrompts title="Still deciding?" text="Erika is SGT's AI guide. She can compare your shortlist, explain eligibility and fees, and point you to the right page. She answers from the university's own pages." prompts={prompts} />
    </>
  );
}
