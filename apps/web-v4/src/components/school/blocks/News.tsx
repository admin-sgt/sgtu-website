/** Latest news and events: three or four dated cards and a link to the full list. */
import Photo from "../Photo";
import SectionHead from "../SectionHead";
import type { NewsBlock } from "@/data/schools/types";
import s from "./News.module.css";

type Props = { block: NewsBlock };
const tagHue = { News: "cyan", Event: "magenta", Achievement: "gold", Research: "mint" } as const;
const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function News({ block: b }: Props) {
  const items = [...b.items].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 4);
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      <ul className={s.news}>
        {items.map((n) => (
          <li key={n.href + n.title} data-hue={tagHue[n.tag]}>
            <a href={n.href}>
              {n.photo && <Photo photo={n.photo} className="news-photo" sizes="(min-width: 64rem) 25vw, 90vw" />}
              <span className={s["news-body"]}>
                <span className={s["news-meta"]}><em>{n.tag}</em><time dateTime={n.date}>{fmt(n.date)}</time></span>
                <strong>{n.title}</strong>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {b.links && <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>}
    </div>
  );
}
