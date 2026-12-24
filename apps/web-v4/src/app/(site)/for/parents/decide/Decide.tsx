"use client";

/**
 * The working part of the Parents & Guardians decision page: the cost
 * planner, the visit checklist and the Book a Campus Visit band.
 *
 * Reads ?stage=&interest=&concerns= from the journey (or what this browser
 * saved). The planner's figures and the checklist are kept on this device
 * only. The server renders the empty state; saved state is read after
 * hydration.
 */
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import ErikaOrb from "@/components/journey/ErikaOrb";
import { cx } from "@/lib/cx";
import { site } from "@/data/site";
import { accommodationUrl, contact, transportUrl } from "@/data/admissions";
import { journeyPath } from "@/data/journeys/future-students";
import { concerns, costFields, parentsPath, visitMessage, whatsappLink } from "@/data/journeys/parents";
import s from "./page.module.css";

const COST = "sgtu-parents-cost";
const VISIT = "sgtu-parents-visit";
const store = {
  get: <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) ?? "") as T; } catch { return d; } },
  set: (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
/** The planner's fields, in page order. */
const costNames = [...costFields.map((f) => f.id), "years", "scholarship"];
const emptyCost: Record<string, string> = Object.fromEntries(costNames.map((k) => [k, k === "years" ? "4" : ""]));

type Props = {
  feeLinks: { slug: string; name: string; href: string }[];
  /** Interest id → its faculties and how the field is named in the visit message. */
  fields: Record<string, { schools: string[]; field: string }>;
};
type Journey = { stage?: string; interest?: string; mine: string[]; hasConcerns: boolean };

export default function Decide({ feeLinks, fields }: Props) {
  const [ready, setReady] = useState(false);
  const [journey, setJourney] = useState<Journey>({ mine: [], hasConcerns: false });
  const [cost, setCost] = useState(emptyCost);
  const [ticked, setTicked] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let saved: { stage?: string; interest?: string; concerns?: string[] } = {};
    try { saved = JSON.parse(localStorage.getItem("sgtu-parents") ?? "{}") ?? {}; } catch { /* ignore */ }
    const mine = (q.get("concerns") ?? saved.concerns?.join(",") ?? "").split(",").filter(Boolean);
    setJourney({ stage: q.get("stage") ?? saved.stage, interest: q.get("interest") ?? saved.interest, mine, hasConcerns: q.has("concerns") });

    const values = store.get<Record<string, string>>(COST, {}) ?? {};
    setCost(Object.fromEntries(costNames.map((k) => [k, typeof values[k] === "string" ? values[k] : emptyCost[k]])));

    // Visit checklist: the family's concerns ticked; saved choices win.
    const visit = store.get<{ ticked?: string[]; notes?: string } | null>(VISIT, null);
    live.current = { ticked: visit?.ticked ?? concerns.filter((c) => mine.includes(c.id)).flatMap((c) => c.questions), notes: visit?.notes ?? "" };
    setTicked(live.current.ticked);
    setNotes(live.current.notes);
    setReady(true);
  }, []);

  const { stage, interest, mine } = journey;
  const field = interest ? fields[interest] : undefined;

  // Links carry the family's answers back and on.
  const back = new URLSearchParams();
  if (stage) back.set("stage", stage);
  if (interest) back.set("interest", interest);
  const child = back.toString();
  if (mine.length || journey.hasConcerns) back.set("concerns", mine.join(","));

  // Cost planner.
  const num = (k: string) => Math.max(0, Number(cost[k]) || 0);
  const tuition = num("tuition") * (1 - Math.min(100, num("scholarship")) / 100);
  const year = tuition + num("hostel") + num("transport") + num("other");
  const years = Math.max(1, num("years") || 1);
  useEffect(() => {
    if (ready) store.set(COST, cost);
  }, [ready, cost]);
  const costInput = (name: string, rest: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input type="number" inputMode="numeric" name={name} value={cost[name]} onChange={(e) => setCost((c) => ({ ...c, [name]: e.target.value }))} {...rest} />
  );

  // Visit checklist: the family's concerns first.
  const groups = [...concerns.filter((c) => mine.includes(c.id)), ...concerns.filter((c) => !mine.includes(c.id))];
  const live = useRef({ ticked, notes });
  const saveVisit = (t: string[], n: string) => {
    live.current = { ticked: t, notes: n };
    setTicked(t);
    setNotes(n);
    store.set(VISIT, { ticked: t, notes: n });
  };
  const all = groups.flatMap((c) => c.questions);
  const onTick = (qn: string, on: boolean) => saveVisit(all.filter((x) => (x === qn ? on : live.current.ticked.includes(x))), live.current.notes);
  const onNotes = (n: string) => saveVisit(all.filter((x) => live.current.ticked.includes(x)), n);

  return (
    <div data-pd="">
      <section className={cx("wrap", s["pd-cost"])} aria-labelledby="pd-cost-title">
        <div className={s["pd-head"]}>
          <div>
            <p className="kicker">Cost planner</p>
            <h2 id="pd-cost-title">What a year will <em>cost</em></h2>
          </div>
          <a className={s["pd-back"]} href={`${parentsPath}${back.toString() ? `?${back}` : ""}`} data-pd-back=""><Icon name="arrow-left" size={18} /> Back to your family plan</a>
        </div>
        <div className={s["pd-cost-grid"]}>
          <form className={s["pd-form"]} data-pd-form="" onSubmit={(e) => e.preventDefault()}>
            <div className={s["pd-fees"]}>
              <p><strong>Start with the fee structure.</strong> Tuition is published for each faculty. Hostel and bus pass costs are on the <a href={accommodationUrl}>accommodation</a> and <a href={transportUrl}>transport</a> pages.</p>
              <ul className={s["pd-fee-links"]} role="list">
                {/* Only the faculties for the child's interest, if there is one. */}
                {feeLinks.map((f) => <li key={f.slug} data-school={f.slug} hidden={!!field?.schools.length && !field.schools.includes(f.slug)}><a href={f.href}><Icon name="file" size={16} /> {f.name}</a></li>)}
              </ul>
            </div>
            {costFields.map((f) => (
              <label key={f.id} className={s["pd-field"]}>
                <span><strong>{f.label}</strong><small>{f.hint}</small></span>
                <span className={s["pd-input"]}><span aria-hidden="true">₹</span>{costInput(f.id, { min: 0, step: 1000, placeholder: "0" })}</span>
              </label>
            ))}
            <div className={s["pd-row"]}>
              <label className={s["pd-field"]}>
                <span><strong>Years of study</strong><small>See the programme page</small></span>
                <span className={s["pd-input"]}>{costInput("years", { min: 1, max: 6, step: 0.5 })}</span>
              </label>
              <label className={s["pd-field"]}>
                <span><strong>Scholarship on tuition</strong><small>If you expect one</small></span>
                <span className={s["pd-input"]}>{costInput("scholarship", { min: 0, max: 100, step: 5, placeholder: "0" })}<span aria-hidden="true">%</span></span>
              </label>
            </div>
          </form>
          <aside className={s["pd-total"]} data-surface="deep" aria-labelledby="pd-total-title">
            <h3 id="pd-total-title">Your estimate</h3>
            <dl aria-live="polite">
              <div><dt>Each year</dt><dd data-pd-out="year">{inr(year)}</dd></div>
              <div><dt>First year, with one-time charges</dt><dd data-pd-out="first">{inr(year + num("once"))}</dd></div>
              <div className={s["pd-big"]}><dt>Whole course</dt><dd data-pd-out="total">{inr(year * years + num("once"))}</dd></div>
            </dl>
            <p className={s["pd-note"]}>A planning estimate from your own figures, kept on this device only. Fees are paid in full each time, not in instalments, so plan for each payment. Confirm the final amounts with admissions.</p>
            <button type="button" className={s["pd-ask"]} data-aia-ask="As a parent, what does a year at SGT University cost in total, including tuition, hostel, mess and transport?"><ErikaOrb /> Ask Erika about costs</button>
          </aside>
        </div>
      </section>

      <section className={s["pd-visit-band"]} data-surface="muted" aria-labelledby="pd-visit-title">
        <div className="wrap">
          <div className={s["pd-head"]}>
            <div>
              <p className="kicker">Your campus visit</p>
              <h2 id="pd-visit-title">Questions to <em>ask</em> on the day</h2>
            </div>
            <button type="button" className="btn btn-quiet" data-pd-print="" onClick={() => window.print()}><Icon name="download" size={18} /> Print or save as PDF</button>
          </div>
          <p className={s["pd-visit-lead"]}>Your concerns are ticked already. Untick anything you don&apos;t need, and add your own.</p>
          <div className={s["pd-groups"]} data-pd-groups="">
            {groups.map((c) => (
              <fieldset key={c.id} className={cx(s["pd-group"], mine.includes(c.id) && s["is-mine"])} data-concern={c.id}>
                <legend><Icon name={c.icon} size={18} /> {c.label}</legend>
                {c.questions.map((qn) => (
                  <label key={qn} className={s["pd-q"]}><input type="checkbox" value={qn} checked={ticked.includes(qn)} onChange={(e) => onTick(qn, e.target.checked)} /><span>{qn}</span></label>
                ))}
              </fieldset>
            ))}
          </div>
          <label className={s["pd-notes"]}>
            <strong>Your own questions and notes</strong>
            <textarea rows={3} maxLength={800} placeholder="Anything else you want to ask or see" data-pd-notes="" value={notes} onChange={(e) => onNotes(e.target.value)} />
          </label>
        </div>
      </section>

      <section className={s["dc-final"]} data-surface="deep" aria-labelledby="pd-final-title">
        <div className={cx("wrap", s["dc-final-inner"])}>
          <div>
            <p className={s["dc-final-kicker"]}>Your decision</p>
            <h2 id="pd-final-title">Come and <em>see</em> SGT.</h2>
            <p className={s["dc-final-text"]}>Meet the admissions team and the faculty, see the classrooms, labs and hostels, and ask your questions in person. The Admission Cell is open {contact.hours}.</p>
          </div>
          <div className={s["dc-final-actions"]}>
            <a className={cx("btn", s["dc-apply"])} href={whatsappLink(visitMessage(field?.field || undefined))} data-pd-book=""><Icon name="whatsapp" size={20} /> Book a Campus Visit</a>
            <p className={s["dc-final-or"]}>Opens WhatsApp with a message ready to send to admissions.</p>
            <p className={s["dc-final-help"]}>
              <a href={site.tollFreeHref}><Icon name="phone" size={18} /> {site.tollFree}</a>
              <a href={site.directionsUrl}><Icon name="map-pin" size={18} /> Directions</a>
              <a href="/virtual-tour"><Icon name="play" size={18} /> Virtual tour first</a>
            </p>
            <p className={s["pd-ready"]}>Already decided? <a href={site.applyUrl}>Apply Now</a> or <a href={`${journeyPath}${child ? `?${child}` : ""}`} data-pd-child="">send the programme finder to your child</a>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
