/** The story's chapters: photo and text side by side, alternating sides (Aalto's "lifts"). */
import Icon from "@/components/Icon";
import Photo from "../Photo";
import SectionHead from "../SectionHead";
import type { ChaptersBlock } from "@/data/schools/types";
import s from "./Chapters.module.css";

type Props = { block: ChaptersBlock };

export default function Chapters({ block: b }: Props) {
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      <ol className={s.chapters}>
        {b.items.map((c, i) => (
          <li key={i} className={s.chapter} data-hue={c.hue ?? b.hue ?? "cyan"}>
            <Photo photo={c.photo} className="chapter-photo" sizes="(min-width: 64rem) 50vw, 100vw" />
            <div className={s["chapter-body"]}>
              <p className={s["chapter-kicker"]}><span>{String(i + 1).padStart(2, "0")}</span>{c.kicker}</p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.points && <ul>{c.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>}
              {c.link && <a className="more" href={c.link.href}>{c.link.label} <span aria-hidden="true">→</span></a>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
