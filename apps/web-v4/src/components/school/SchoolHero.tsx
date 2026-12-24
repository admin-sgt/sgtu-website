/**
 * School hero: the school's name, one-line promise and photo, with the two
 * things most visitors came for (programmes, apply). Same build as the
 * admissions hero: copy pinned to the bottom edge of a full-bleed photo.
 */
import Icon from "@/components/Icon";
import Photo from "./Photo";
import { titleHtml } from "@/data/schools/format";
import { site } from "@/data/site";
import type { School } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./SchoolHero.module.css";

type Props = { school: School; studyId?: string };

export default function SchoolHero({ school, studyId = "study" }: Props) {
  const { hero } = school;
  return (
    <section className={s["s-hero"]} aria-labelledby="s-hero-title">
      <Photo photo={hero.photo} className="s-hero-bg" eager />
      <div className={s["s-shade"]} aria-hidden="true"></div>
      <div className={cx("wrap-wide", s["s-hero-inner"])}>
        <div className={s["s-copy"]} data-aia-avoid="">
          <p className={s["s-name"]}>{school.name}<span>SGT University</span></p>
          <h1 id="s-hero-title" dangerouslySetInnerHTML={{ __html: titleHtml(hero.title) }} />
          <p className={s["s-text"]}>{hero.text}</p>
          <div className={s["s-actions"]}>
            <a className={s["s-primary"]} href={`#${studyId}`}>Explore Programmes <Icon name="arrow-down" size={20} /></a>
            <a className={s["s-secondary"]} href={site.applyUrl}><Icon name="form" size={20} /> Apply for 2027-28</a>
          </div>
        </div>
        {hero.badges && (
          <ul className={s["s-badges"]} aria-label="Approvals and recognition">
            {hero.badges.map((b) => <li key={b}><Icon name="check-circle" size={16} />{b}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
