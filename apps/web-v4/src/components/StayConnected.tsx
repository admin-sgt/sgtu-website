/**
 * "Stay connected with us": a compact social strip above the admissions
 * callout. The university's profiles as icon buttons, then a row of post
 * tiles (scrolled with buttons, swipe or the keyboard) that open Instagram,
 * each showing its caption on hover.
 * INTERIM: the tiles are campus photos linking to the Instagram profile. To
 * show real posts, connect a feed (the Instagram Graph API at build time, or a
 * service such as Juicer or Curator) and map each post to { src, alt, href }.
 */
import Image from "next/image";
import Icon from "./Icon";
import Scroller from "./Scroller";
import { site } from "@/data/site";
import holi from "@/media/holi.jpg";
import concert from "@/media/concert.jpg";
import fest from "@/media/fest-cheering.jpg";
import football from "@/media/football.jpg";
import lohri from "@/media/lohri-bonfire.jpg";
import evening from "@/media/campus-evening.jpg";
import dance from "@/media/dance.jpg";
import ncc from "@/media/ncc-parade.jpg";
import volleyball from "@/media/volleyball.jpg";
import convocation from "@/media/convocation.jpg";
import s from "./StayConnected.module.css";

const icons: Record<string, string> = { Instagram: "instagram", YouTube: "youtube", LinkedIn: "linkedin", Facebook: "facebook", X: "x" };
const order = ["Instagram", "YouTube", "LinkedIn", "Facebook", "X"];
const networks = order.map((l) => site.social.find((x) => x.label === l)!).map((x) => ({ ...x, icon: icons[x.label], brand: x.label.toLowerCase() }));
const instagram = networks[0].href;

// INTERIM: captions describe each photo until the feed brings in the real
// Instagram captions (map each post's caption to `caption`).
const posts = [
  { src: holi, alt: "Students celebrating Holi with coloured powder", caption: "Holi on campus: colour, music and the whole university out on the lawns." },
  { src: fest, alt: "Students cheering at a campus fest", caption: "The crowd at this year's fest. Who's ready for the next one?" },
  { src: football, alt: "A football match on the campus ground", caption: "Match day on the campus ground." },
  { src: concert, alt: "Students at a concert on campus", caption: "Live music, under the lights." },
  { src: lohri, alt: "Students around a Lohri bonfire", caption: "Lohri night around the bonfire." },
  { src: dance, alt: "Students performing a dance on stage", caption: "On stage at the cultural evening." },
  { src: ncc, alt: "NCC cadets on parade", caption: "Our NCC cadets on parade." },
  { src: volleyball, alt: "Students playing volleyball", caption: "Evening volleyball by the hostels." },
  { src: convocation, alt: "Graduates at convocation", caption: "Convocation day. Congratulations, graduates!" },
  { src: evening, alt: "The campus lit up at night", caption: "The campus after dark." },
];

export default function StayConnected() {
  return (
    <section className={s.connect} aria-labelledby="connect-title">
      <div className="wrap-wide">
        <div className={s["connect-head"]}>
          <div>
            <h2 id="connect-title">Stay <em>connected</em> with us.</h2>
            <p><a href={instagram} rel="noopener">@sgtuniversity</a> · campus life, as it happens</p>
          </div>
          <ul className={s["connect-networks"]} aria-label="SGT University on social media">
            {networks.map((n) => (
              <li data-brand={n.brand} key={n.label}><a href={n.href} rel="noopener"><Icon name={n.icon} size={20} label={n.label} /></a></li>
            ))}
          </ul>
        </div>
        <Scroller label="Recent from Instagram" size="tile" nav="sides">
          {posts.map((p) => (
            <li className={s.post} key={p.alt}>
              <a href={instagram} rel="noopener">
                <Image src={p.src} alt={p.alt} sizes="(min-width: 64rem) 16vw, 40vw" className="cover" />
                <span className={s["connect-badge"]} aria-hidden="true"><Icon name="instagram" size={18} /></span>
                <span className={s["post-caption"]}>{p.caption}</span>
              </a>
            </li>
          ))}
        </Scroller>
      </div>
    </section>
  );
}
