/**
 * Home hero: the 16:9 campus reel playing behind the admissions message.
 * The poster is the first frame and the LCP image; the film starts from the
 * client (HeroFilm) only when the visitor has not asked for reduced motion,
 * and pauses while the tab is hidden. Social links sit along the bottom edge.
 */
import { getImageProps } from "next/image";
import Icon from "./Icon";
import HeroFilm from "./HeroFilm";
import { live, site } from "@/data/site";
import { cx } from "@/lib/cx";
import posterSrc from "@/media/hero-reel-poster.jpg";
import s from "./VideoHero.module.css";

// The optimised poster: `src` is the 2x candidate, 1200 px wide.
const poster = getImageProps({ src: posterSrc, alt: "", width: 600 }).props.src;
// INTERIM: the live site has no scholarships page yet, only the policy PDF.
const icons: Record<string, string> = { Instagram: "instagram", YouTube: "youtube", LinkedIn: "linkedin", Facebook: "facebook", X: "x" };
const order = ["Instagram", "YouTube", "LinkedIn", "Facebook", "X"];
const social = order.map((l) => site.social.find((x) => x.label === l)!).map((x) => ({ ...x, icon: icons[x.label] }));
const scholarshipUrl = live("/about/docs/scholarship-policy-2026-27-I.pdf");

export default function VideoHero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <HeroFilm className={s["hero-film"]} poster={poster} />
      <div className={s["hero-shade"]} aria-hidden="true"></div>

      <div className={cx("wrap-wide", s["hero-inner"])}>
        <div className={s["hero-copy"]} data-aia-avoid>
          <p className={s["hero-year"]}>2027-28</p>
          <h1 id="hero-title" className={s["hero-title"]}>Admissions <em>open</em> now.</h1>
          <p className={s["hero-body"]}>Come as you are, leave ready to change the world.</p>
          <a className={s["hero-scholarship"]} href={scholarshipUrl}>
            <Icon name="award" size={20} />
            <span>Merit scholarships of up to 100%</span>
            <Icon name="arrow-right" size={18} className="arrow" />
          </a>
          <a className={s["hero-apply"]} href={site.admissionsUrl}><Icon name="form" size={22} /><span>Apply Now</span></a>
        </div>
      </div>

      <div className={cx("wrap-wide", s["hero-social-row"])}>
        <ul className={s["hero-social"]} aria-label="SGT University on social media">
          {social.map((n) => (
            <li key={n.label}><a href={n.href} rel="noopener"><Icon name={n.icon} size={20} label={n.label} /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
