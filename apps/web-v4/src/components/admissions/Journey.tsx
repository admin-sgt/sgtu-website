"use client";

/**
 * "How to apply" as a journey: a row of coloured step markers joined by a
 * line that fills as you move along. Pick a step (or use Next and Back) to
 * read it. Switch between applying online and on campus. Without JavaScript
 * every step shows, one after another.
 */
import { useEffect, useState, type CSSProperties } from "react";
import Icon from "../Icon";
import { useTabs } from "@/hooks/useTabs";
import type { Tone } from "@/data/admissions-explore";
import { cx } from "@/lib/cx";
import s from "./Journey.module.css";

type Step = { title: string; text: string };
type Props = { online: Step[]; walkIn: Step[]; applyUrl: string };
type Mode = { id: string; title: string; steps: Step[]; icons: string[] };

const hues: Tone[] = ["cyan", "magenta", "gold", "mint", "purple"];

/** One way of applying: its track of step markers and the step panels. */
function Steps({ m, applyUrl, hidden }: { m: Mode; applyUrl: string; hidden: boolean }) {
  const t = useTabs(m.steps.length);
  return (
    <div className={s.jr} hidden={hidden}>
      <h3 className="visually-hidden">{m.title}</h3>
      <div
        className={s["jr-track"]}
        role="tablist"
        aria-label={`Steps: ${m.title}`}
        style={t.ready ? ({ "--jr-progress": String(t.selected / (m.steps.length - 1)) } as CSSProperties) : undefined}
      >
        <span className={s["jr-line"]} aria-hidden="true"><span className={s["jr-fill"]} /></span>
        {m.steps.map((st, i) => (
          <button
            key={i}
            className={s["jr-node"]}
            id={`jr-${m.id}-tab-${i}`}
            data-hue={hues[i % hues.length]}
            data-reached={t.ready ? String(i <= t.selected) : undefined}
            {...t.tab(i, `jr-${m.id}-${i}`)}
          >
            <span className={s["jr-dot"]}><Icon name={m.icons[i] ?? "check"} size={22} /></span>
            <span className={s["jr-node-label"]}><span className={s["jr-num"]}>Step {i + 1}</span>{st.title}</span>
          </button>
        ))}
      </div>
      {m.steps.map((st, i) => (
        <article key={i} className={s["jr-panel"]} id={`jr-${m.id}-${i}`} role="tabpanel" aria-labelledby={`jr-${m.id}-tab-${i}`} tabIndex={0} data-hue={hues[i % hues.length]} {...t.panel(i)}>
          <span className={s["jr-big"]} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div className={s["jr-copy"]}>
            <p className={s["jr-count"]}>Step {i + 1} of {m.steps.length}</p>
            <h4>{st.title}</h4>
            <p>{st.text}</p>
          </div>
          <div className={s["jr-nav"]} hidden={!t.ready}>
            {i > 0 && <button type="button" className={s["jr-back"]} onClick={() => t.select(i - 1, true)}><Icon name="arrow-left" size={18} /> Back</button>}
            {i < m.steps.length - 1
              ? <button type="button" className={s["jr-next"]} onClick={() => t.select(i + 1, true)}>Next: {m.steps[i + 1].title} <Icon name="arrow-right" size={18} /></button>
              : <a className={cx(s["jr-next"], "jr-apply")} href={applyUrl}><Icon name="form" size={20} /> Start your application</a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Journey({ online, walkIn, applyUrl }: Props) {
  const modes: Mode[] = [
    { id: "online", title: "Online, from anywhere", steps: online, icons: ["user", "form", "message", "check-circle", "graduation-cap"] },
    { id: "walkin", title: "In person, at the campus Admission Cell", steps: walkIn, icons: ["map-pin", "users", "form", "message", "check-circle"] },
  ];
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("online");
  useEffect(() => setReady(true), []);

  return (
    <section className={cx("band-sm", s.journey)} aria-labelledby="apply-title">
      <div className="wrap-wide">
        <div className={s["jr-head"]}>
          <div>
            <h2 id="apply-title">Your journey to <em>SGTU</em>.</h2>
            <p>Five steps from first click to your seat. Pick a step to see what happens.</p>
          </div>
          <div className={s["jr-switch"]} hidden={!ready}>
            <p className={s["jr-switch-label"]} id="jr-switch-label">How will you apply?</p>
            <div className={s["jr-modes"]} role="group" aria-labelledby="jr-switch-label">
              <button type="button" aria-pressed={mode === "online"} onClick={() => setMode("online")}><Icon name="globe" size={18} /> Online application process</button>
              <button type="button" aria-pressed={mode === "walkin"} onClick={() => setMode("walkin")}><Icon name="building" size={18} /> On-campus application process</button>
            </div>
          </div>
        </div>

        {modes.map((m) => <Steps key={m.id} m={m} applyUrl={applyUrl} hidden={ready && mode !== m.id} />)}
      </div>
    </section>
  );
}
