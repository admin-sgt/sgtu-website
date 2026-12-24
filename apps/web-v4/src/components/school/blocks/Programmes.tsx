/**
 * What you can study: the school's programmes from data/programmes.ts, one tab
 * per level. Adding a programme there adds it here; nothing to edit twice.
 */
import { Fragment } from "react";
import Icon from "@/components/Icon";
import SectionHead from "../SectionHead";
import ProgrammeTabs from "./ProgrammeTabs";
import { levels, programmes } from "@/data/programmes";
import { live } from "@/data/site";
import type { ProgrammesBlock } from "@/data/schools/types";
import s from "./Programmes.module.css";

type Props = { block: ProgrammesBlock };
const href = (p: string) => (p.startsWith("http") ? p : live(p));

export default function Programmes({ block: b }: Props) {
  const mine = programmes.filter((p) => b.schools.includes(p.school));
  const groups = levels.map((l) => ({ ...l, items: mine.filter((p) => p.level === l.id) })).filter((g) => g.items.length);
  /** Where several programmes share a subject ("Law"), the full title tells them apart. */
  const key = (p: (typeof mine)[number]) => `${p.level}|${p.subject}`;
  const shared = new Set(mine.map(key).filter((k, i, a) => a.indexOf(k) !== i));
  const heading = (p: (typeof mine)[number]) => (shared.has(key(p)) ? p.name : p.subject);

  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      <ProgrammeTabs
        id={b.id}
        tabs={groups.map((g) => ({ id: g.id, label: g.label, hue: g.hue, count: g.items.length }))}
        panels={groups.map((g) => (
          <Fragment key={g.id}>
            <div className={s["prog-panel-head"]}>
              <h3>{g.plural}</h3>
              <p>{b.levelNotes?.[g.id] ?? g.entry}</p>
            </div>
            <ul className={s["prog-list"]}>
              {g.items.map((p) => (
                <li key={p.id}>
                  <a href={href(p.href)}>
                    <span className={s["prog-degree"]}>{p.degree}</span>
                    <strong>{heading(p)}</strong>
                    {p.specialisations && <span className={s["prog-spec"]}>{p.specialisations.join(" · ")}</span>}
                    <span className={s["prog-meta"]}><Icon name="clock" size={16} />{p.duration}</span>
                    {p.tags && <span className={s["prog-tags"]}>{p.tags.map((t) => <em key={t}>{t}</em>)}</span>}
                    <Icon name="arrow-right" size={18} className="prog-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      />
      {b.links && (
        <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>
      )}
    </div>
  );
}
