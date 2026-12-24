"use client";

/**
 * Career paths by programme: pick a programme, then a career, to see what
 * graduates earn, how openings have moved, who recruits and the typical
 * roles. INTERIM: a placeholder for an embedded careers-outcomes tool; the
 * figures are samples and the section says so (data/admissions-explore.ts).
 */
import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "../Icon";
import { useTabs } from "@/hooks/useTabs";
import { programmes, trendRange, type Career, type Programme } from "@/data/admissions-explore";
import { cx } from "@/lib/cx";
import s from "./CareerPaths.module.css";

// Openings chart: a small area chart.
const W = 300, H = 110;
const chart = (c: Career) => {
  const max = 100;
  const pts = c.trend.map((v, i) => [(i / (c.trend.length - 1)) * W, H - (v / max) * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const change = Math.round(((c.trend.at(-1)! - c.trend[0]) / c.trend[0]) * 100);
  return { line, area: `${line} L${W} ${H} L0 ${H} Z`, change };
};

/** One programme: its careers as vertical tabs, and a panel per career. */
function Group({ p, hidden }: { p: Programme; hidden: boolean }) {
  const t = useTabs(p.careers.length, { vertical: true });
  return (
    <div className={s["cx-group"]} data-hue={p.tone} hidden={hidden}>
      <div className={s["cx-list"]}>
        <h3>{p.label} graduates become…</h3>
        <div role="tablist" aria-orientation="vertical" aria-label={`Careers after ${p.label}`}>
          {p.careers.map((c, i) => (
            <button key={c.id} id={`cx-tab-${c.id}`} {...t.tab(i, `cx-${c.id}`)}>
              <span className={s["cx-n"]}>{i + 1}.</span>{c.title}
            </button>
          ))}
        </div>
      </div>

      {p.careers.map((c, i) => {
        const g = chart(c);
        return (
          <article key={c.id} className={s["cx-panel"]} id={`cx-${c.id}`} role="tabpanel" aria-labelledby={`cx-tab-${c.id}`} tabIndex={0} {...t.panel(i)}>
            <h4>{c.title}</h4>
            <div className={s["cx-top"]}>
              <Image src={c.image} alt={c.alt} sizes="(min-width: 64rem) 25vw, 100vw" className="cx-img" />
              <div className={s["cx-stats"]}>
                <div className={s["cx-salary"]}>
                  <p>Graduates typically start on</p>
                  <strong>{c.salary}<span> a year</span></strong>
                  <p>a year after graduating</p>
                </div>
                <figure className={s["cx-chart"]}>
                  <figcaption>
                    Job openings
                    <span className={s["cx-change"]} title="Change since January 2023">{g.change > 0 ? "+" : ""}{g.change}%</span>
                  </figcaption>
                  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Openings ${g.change >= 0 ? "up" : "down"} ${Math.abs(g.change)}% from ${trendRange[0]} to ${trendRange[1]}`}>
                    {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className={s["cx-grid"]} />)}
                    <path d={g.area} className={s["cx-area"]} />
                    <path d={g.line} className={s["cx-line"]} />
                  </svg>
                  <div className={s["cx-axis"]}><span>{trendRange[0]}</span><span>{trendRange[1]}</span></div>
                </figure>
              </div>
            </div>

            <p className={s["cx-label"]}>Recruiters at SGTU placements include</p>
            <ul className={s["cx-chips"]}>{c.recruiters.map((r) => <li key={r}>{r}</li>)}</ul>

            <p className={s["cx-label"]}>Typical roles</p>
            <div className={s["cx-roles"]}>
              {c.roles.map((r) => (
                <details key={r.title}>
                  <summary>
                    <span><strong>{r.title}</strong><span>Salary: {r.salary} a year</span></span>
                    <Icon name="chevron-down" size={22} className="cx-chev" />
                  </summary>
                  <p>{r.text}</p>
                </details>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function CareerPaths() {
  const [ready, setReady] = useState(false);
  const [programme, setProgramme] = useState(programmes[0].id);
  useEffect(() => setReady(true), []);

  return (
    <section id="careers" className={cx("band-sm", s.cx)} aria-labelledby="cx-title">
      <div className="wrap-wide">
        <div className="section-head">
          <div>
            <p className="preview-tag"><Icon name="info" size={14} /> Preview with sample figures</p>
            <h2 id="cx-title">Where your degree can <em>take you</em>.</h2>
          </div>
          <p>Pick a programme to see the careers it leads to, what graduates earn and who recruits them.</p>
        </div>

        <div className={s["cx-programmes"]} role="group" aria-label="Programme" hidden={!ready}>
          {programmes.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === programme} data-hue={p.tone} onClick={() => setProgramme(p.id)}>{p.short}</button>
          ))}
        </div>

        {programmes.map((p) => <Group key={p.id} p={p} hidden={ready && p.id !== programme} />)}

        <p className={s["cx-note"]}>Sample figures for illustration. Real salaries, trends and recruiters for each programme will appear here when the careers data is connected.</p>
      </div>
    </section>
  );
}
