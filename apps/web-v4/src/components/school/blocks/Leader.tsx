/** The dean's message as a quote, with a photo and the gist in two short paragraphs. */
import Icon from "@/components/Icon";
import Photo from "../Photo";
import type { LeaderBlock } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./Leader.module.css";

type Props = { block: LeaderBlock };

export default function Leader({ block: b }: Props) {
  return (
    <div className={cx("wrap-wide", s.leader)}>
      {b.photo && <Photo photo={b.photo} className="leader-photo" sizes="(min-width: 64rem) 25vw, 60vw" />}
      <figure>
        <h2 id={`${b.id}-title`} className="visually-hidden">{b.title}</h2>
        <Icon name="quote" size={40} className="leader-mark" />
        <blockquote><p>{b.quote}</p></blockquote>
        {b.paragraphs?.map((p, i) => <p key={i} className={s["leader-more"]}>{p}</p>)}
        <figcaption><strong>{b.name}</strong><span>{b.role}</span></figcaption>
        {b.link && <a className="more" href={b.link.href}>{b.link.label} <span aria-hidden="true">→</span></a>}
      </figure>
    </div>
  );
}
