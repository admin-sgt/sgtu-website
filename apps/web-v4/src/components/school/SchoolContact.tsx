/** Closing band: apply, talk to the school, find us; who keeps this microsite and when it was checked. */
import Icon from "@/components/Icon";
import { site } from "@/data/site";
import type { School } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./SchoolContact.module.css";

type Props = { school: School };

export default function SchoolContact({ school }: Props) {
  const c = school.contact;
  return (
    <section id="contact" className={s["s-contact"]} aria-labelledby="contact-title">
      <div className={cx("wrap-wide", s["s-contact-grid"])}>
        <div>
          <h2 id="contact-title">{c.title}</h2>
          <p>{c.text}</p>
          <a className={s["s-contact-apply"]} href={site.applyUrl}><Icon name="form" size={20} /> Apply for 2027-28</a>
        </div>
        <ul className={s["s-contact-list"]}>
          <li data-hue="cyan"><a href={site.tollFreeHref}><Icon name="phone" size={22} /><span><strong>{site.tollFree}</strong>Admissions, toll-free</span></a></li>
          <li data-hue="mint"><a href={site.whatsapp} rel="noopener"><Icon name="whatsapp" size={22} /><span><strong>WhatsApp</strong>Chat with a counsellor</span></a></li>
          {c.email && <li data-hue="magenta"><a href={`mailto:${c.email}`}><Icon name="mail" size={22} /><span><strong>Email the school</strong>{c.email}</span></a></li>}
          <li data-hue="gold"><a href={site.directionsUrl} rel="noopener"><Icon name="map-pin" size={22} /><span><strong>Visit</strong>{c.place}</span></a></li>
        </ul>
      </div>
      <p className={cx("wrap-wide", s["s-contact-meta"])}>
        {c.coordinator && <span>This site is kept by {c.coordinator}.</span>}
        <span>Content checked {school.updated}.</span>
      </p>
    </section>
  );
}
