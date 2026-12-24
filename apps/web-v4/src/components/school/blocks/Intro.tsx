/** Who we are: the story in two or three short paragraphs, a photo, and the proof (figures and approvals). */
import Icon from "@/components/Icon";
import Photo from "../Photo";
import { titleHtml } from "@/data/schools/format";
import type { IntroBlock } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./Intro.module.css";

type Props = { block: IntroBlock };
const hues = ["cyan", "magenta", "mint", "gold"];

export default function Intro({ block: b }: Props) {
  return (
    <>
      <div className={cx("wrap-wide", s.intro)}>
        <div className={s["intro-copy"]}>
          {b.kicker && <p className="kicker">{b.kicker}</p>}
          <h2 id={`${b.id}-title`} dangerouslySetInnerHTML={{ __html: titleHtml(b.title) }} />
          {b.paragraphs.map((p, i) => <p key={i} className={i === 0 ? s.lead : undefined}>{p}</p>)}
          {b.badges && (
            <ul className={s["intro-badges"]} aria-label="Approvals and recognition">
              {b.badges.map((x) => <li key={x}><Icon name="check-circle" size={18} />{x}</li>)}
            </ul>
          )}
        </div>
        {b.photo && <Photo photo={b.photo} className="intro-photo" sizes="(min-width: 64rem) 45vw, 100vw" />}
      </div>
      <ul className={cx("wrap-wide", s["intro-stats"])}>
        {b.stats.map((st, i) => (
          <li key={i} data-hue={hues[i % hues.length]}>
            <strong>{st.value}</strong>
            <span>{st.label}</span>
            {st.note && <small>{st.note}</small>}
          </li>
        ))}
      </ul>
    </>
  );
}
