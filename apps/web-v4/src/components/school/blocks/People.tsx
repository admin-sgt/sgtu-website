/** Faculty to meet: photo, name, role and area; the full directory one click away. */
import SectionHead from "../SectionHead";
import Photo from "../Photo";
import type { PeopleBlock } from "@/data/schools/types";
import s from "./People.module.css";

type Props = { block: PeopleBlock };
const initials = (n: string) => n.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/g, "").replace(/^(Dr\.)\s*/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
const hues = ["cyan", "magenta", "mint", "gold", "purple", "sky"];

export default function People({ block: b }: Props) {
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      {b.stats && (
        <ul className={s["people-stats"]}>{b.stats.map((st, i) => <li key={i}><strong>{st.value}</strong><span>{st.label}</span></li>)}</ul>
      )}
      <ul className={s.people}>
        {b.people.map((p, i) => (
          <li key={i} data-hue={hues[i % hues.length]}>
            {p.photo ? <Photo photo={p.photo} className="person-photo" sizes="(min-width: 64rem) 20vw, 45vw" /> : <span className={s["person-initials"]} aria-hidden="true">{initials(p.name)}</span>}
            <p className={s["person-name"]}>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</p>
            <p className={s["person-role"]}>{p.role}</p>
            {p.area && <p className={s["person-area"]}>{p.area}</p>}
          </li>
        ))}
      </ul>
      {b.links && <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>}
    </div>
  );
}
