/** Where graduates go: figures, recruiters (logos where we have them, names otherwise), alumni. */
import Image from "next/image";
import SectionHead from "../SectionHead";
import Photo from "../Photo";
import { recruiters as logos } from "@/data/recruiters";
import type { CareersBlock } from "@/data/schools/types";
import s from "./Careers.module.css";

type Props = { block: CareersBlock };
const hues = ["cyan", "magenta", "mint", "gold"];

export default function Careers({ block: b }: Props) {
  const withLogo = (b.recruiters ?? []).map((n) => ({ name: n, logo: logos.find((l) => l.name.toLowerCase() === n.toLowerCase())?.src }));
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      {b.stats && (
        <ul className={s["c-stats"]}>{b.stats.map((st, i) => <li key={i} data-hue={hues[i % hues.length]}><strong>{st.value}</strong><span>{st.label}</span>{st.note && <small>{st.note}</small>}</li>)}</ul>
      )}
      {b.alumni && (
        <ul className={s["c-alumni"]} aria-label="Some of our alumni">
          {b.alumni.map((a, i) => (
            <li key={i} data-hue={hues[i % hues.length]}>
              {a.photo && <Photo photo={a.photo} className="c-alum-photo" sizes="(min-width: 64rem) 22vw, 70vw" />}
              <p className={s["c-org"]}>{a.org}</p>
              <p className={s["c-role"]}>{a.role}</p>
              <p className={s["c-name"]}>{a.name}{a.batch && <span>, {a.batch}</span>}</p>
            </li>
          ))}
        </ul>
      )}
      {withLogo.length > 0 && <>
        <h3 className={s["c-logos-title"]}>Where our students have been placed or trained</h3>
        <ul className={s["c-logos"]}>
          {withLogo.map((r) => <li key={r.name}>{r.logo ? <Image src={r.logo} alt={r.name} height={40} className="c-logo" /> : <span>{r.name}</span>}</li>)}
        </ul>
      </>}
      {b.links && <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>}
    </div>
  );
}
