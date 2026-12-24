/**
 * Life at SGTU: four slim topic cards (festivals, music and culture, sport,
 * hostels) above "24 hours at SGTU", a photo grid ordered through a day, each tile labelled
 * with a time. The times show a typical day, not when each photo was taken
 * (the files carry no capture times). INTERIM: replace with a dedicated
 * day-in-the-life shoot whose real timestamps can be shown.
 */
import Image from "next/image";
import Icon from "./Icon";
import { live } from "@/data/site";
import { cx } from "@/lib/cx";
import type { ImageMetadata } from "@/lib/image";
import holi from "@/media/holi.jpg";
import concert from "@/media/concert.jpg";
import basketball from "@/media/basketball-portrait.jpg";
import hostel from "@/media/hostel-sunset.jpg";
import yoga from "@/media/yoga-lawn.jpg";
import lecture from "@/media/education-lecture.jpg";
import cpr from "@/media/cpr-simulation.jpg";
import library from "@/media/library-reading.jpg";
import evLab from "@/media/engineering-ev-lab.jpg";
import media from "@/media/media-control-room.jpg";
import optics from "@/media/research-optics.jpg";
import football from "@/media/football.jpg";
import fest from "@/media/fest-cheering.jpg";
import lohri from "@/media/lohri-bonfire.jpg";
import hostelMusic from "@/media/hostel-music.jpg";
import evening from "@/media/campus-evening.jpg";
import s from "./DayInTheLife.module.css";

// INTERIM: the live site has no page per topic; each points at the closest one.
const topics = [
  { label: "Festivals", text: "Synergy, Diwali, Holi, Lohri", src: holi, alt: "Students celebrating Holi with coloured powder", href: live("/life-at-sgt/synergy.html"), tone: "magenta" },
  { label: "Music & culture", text: "Concerts, clubs and societies", src: concert, alt: "Students at a concert on campus", href: live("/life-at-sgt/student-welfare-centre.html"), tone: "gold" },
  { label: "Sports", text: "Grounds, courts and teams", src: basketball, alt: "A student playing basketball", href: live("/life-at-sgt/student-welfare-centre.html"), tone: "mint" },
  { label: "Hostels", text: "A home on campus", src: hostel, alt: "Hostel blocks at sunset", href: live("/life-at-sgt/accommodation.html"), tone: "sky" },
];

// Twelve on desktop (6 × 3), ten on tablets (4 × 4) and eight on phones
// (2 × 7). `hide` drops a tile below a width: "tablet" under 64rem,
// "phone" under 48rem. The large tiles sit where the day still reads left
// to right on the six-column grid.
const moments: { time: string; src: ImageMetadata; alt: string; big?: boolean; hide?: "tablet" | "phone" }[] = [
  { time: "6:30 am", src: yoga, alt: "Students doing yoga on the lawn", big: true },
  { time: "9:00 am", src: lecture, alt: "A lecture in progress" },
  { time: "10:15 am", src: cpr, alt: "Students practising CPR on a simulator" },
  { time: "11:30 am", src: library, alt: "A student reading in the library", hide: "tablet" },
  { time: "12:45 pm", src: evLab, alt: "Students in the electric vehicle lab" },
  { time: "3:00 pm", src: media, alt: "Students in the media control room", hide: "phone" },
  { time: "4:15 pm", src: optics, alt: "A researcher at an optics bench", hide: "tablet" },
  { time: "5:30 pm", src: football, alt: "A football match on the campus ground", big: true },
  { time: "7:30 pm", src: fest, alt: "Students cheering at a campus fest" },
  { time: "8:45 pm", src: lohri, alt: "Students around a Lohri bonfire", hide: "phone" },
  { time: "10:00 pm", src: hostelMusic, alt: "Students playing music in the hostel" },
  { time: "11:30 pm", src: evening, alt: "The campus lit up at night" },
];

export default function DayInTheLife() {
  return (
    <section className={cx("band-sm", s.day)} aria-labelledby="day-title">
      <div className="wrap-wide">
        <nav className={s.topics} aria-label="Life at SGTU">
          <h2 className={s["topics-label"]}>Life at <em>SGTU</em></h2>
          <ul>
            {topics.map((t) => (
              <li data-tone={t.tone} key={t.label}>
                <a href={t.href}>
                  <Image src={t.src} alt="" sizes="7rem" className="topic-img" />
                  <span className={s["topic-text"]}><strong>{t.label}</strong><span>{t.text}</span></span>
                  <Icon name="arrow-right" size={18} className="topic-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s["day-head"]}>
          <p className={s["day-num"]} aria-hidden="true"><span>24</span>hours</p>
          <div className={s["day-intro"]}>
            <h2 id="day-title">Always something <em>happening</em>.</h2>
            <p>
              From yoga at sunrise to music in the hostels at night, there is always something on at SGTU,
              and students are at the heart of it. Here is what a day on campus can look like.
            </p>
          </div>
        </div>
        <ul className={s["day-grid"]}>
          {moments.map((m) => (
            <li className={m.big ? s.big : undefined} data-hide={m.hide} key={m.time}>
              <Image src={m.src} alt={m.alt} sizes={m.big ? "(min-width: 64rem) 34vw, 100vw" : "(min-width: 64rem) 17vw, 50vw"} className="cover" />
              <span className={s["day-time"]}>{m.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
