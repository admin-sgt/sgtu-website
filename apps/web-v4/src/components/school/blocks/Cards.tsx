/** A grid of cards: centres, labs, clubs, research themes. Icon or photo, title, two lines, optional link. */
import Icon from "@/components/Icon";
import Photo from "../Photo";
import SectionHead from "../SectionHead";
import type { CardsBlock } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./Cards.module.css";

type Props = { block: CardsBlock };
const hues = ["cyan", "magenta", "mint", "gold", "purple", "sky"] as const;

export default function Cards({ block: b }: Props) {
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      <ul className={cx(s.cards, b.layout === "compact" && s.compact)}>
        {b.items.map((c, i) => {
          const inner = (
            <>
              {c.photo ? <Photo photo={c.photo} className="card-photo" sizes="(min-width: 64rem) 30vw, 100vw" /> : c.icon && <span className={s["card-icon"]} aria-hidden="true"><Icon name={c.icon} size={22} /></span>}
              <span className={s["card-body"]}>
                {c.meta && <span className={s["card-meta"]}>{c.meta}</span>}
                <strong>{c.title}</strong>
                <span className={s["card-text"]}>{c.text}</span>
                {c.href && <Icon name="arrow-right" size={18} className="card-arrow" />}
              </span>
            </>
          );
          return (
            <li key={i} data-hue={c.hue ?? hues[i % hues.length]}>
              {c.href ? <a className={s.card} href={c.href}>{inner}</a> : <div className={s.card}>{inner}</div>}
            </li>
          );
        })}
      </ul>
      {b.links && <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>}
    </div>
  );
}
