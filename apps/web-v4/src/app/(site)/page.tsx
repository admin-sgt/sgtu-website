/**
 * v4 home, top to bottom: campus-reel hero, proof strip, AI-assisted search,
 * research and innovation, faculties, life at SGTU and 24 hours on campus,
 * virtual tour (placeholder), centres of excellence, the university in figures, guests (message of the week, experts, personalities),
 * careers, international partners, news and events, voices, recognition,
 * stay connected (social), then the admissions callout. Facts come from data/site.ts and data/home.ts.
 */
import Image from "next/image";
import VideoHero from "@/components/VideoHero";
import SearchSection from "@/components/SearchSection";
import Scroller from "@/components/Scroller";
import DayInTheLife from "@/components/DayInTheLife";
import Guests from "@/components/Guests";
import Voices from "@/components/Voices";
import FinalCallout from "@/components/FinalCallout";
import StayConnected from "@/components/StayConnected";
import Icon from "@/components/Icon";
import { recruiters } from "@/data/recruiters";
import { clusters, faculties, facultyUrl, figures, impact, live } from "@/data/site";
import { storySections, toneOf } from "@/data/menu";
import {
  approvals, blogs, blogsUrl, centres, internationalUrl, press, pressUrl, partnerCount, placementsUrl,
  recognitionUrl, researchFigures, researchStories,
} from "@/data/home";
import { cx } from "@/lib/cx";
import type { ImageMetadata } from "@/lib/image";
import { media, mediaIn } from "@/lib/media";
import { pageMeta } from "@/lib/meta";
import Figures from "./Figures";
import s from "./page.module.css";

import medical from "@/media/medical-patient-care.jpg";
import aiLab from "@/media/engineering-ai-lab.jpg";
import law from "@/media/law-students-steps.jpg";
import runway from "@/media/design-runway.jpg";
import aerial from "@/media/campus-aerial.jpg";
import visitors from "@/media/international-visitors.jpg";
import worldMap from "@/media/global-collaborations-with-sgt.png";

export const metadata = pageMeta({ path: "/" });

const clusterImage = {
  health: { src: medical, alt: "Medical students attending to a patient" },
  science: { src: aiLab, alt: "Students in the artificial intelligence lab" },
  business: { src: law, alt: "Law students on the campus steps" },
  arts: { src: runway, alt: "Models on the runway at the student fashion show" },
};

/** Logos, named from the files cut by v2 from the live site's graphics. */
const byName = (files: Record<string, ImageMetadata>, names: Record<string, string>) =>
  Object.entries(names).map(([slug, name]) => {
    const src = files[slug];
    if (!src) throw new Error(`Missing logo: ${slug}`);
    return { name, src };
  });

const partners = byName(mediaIn("partners"), {
  "university-of-kent": "University of Kent", "keele-university": "Keele University",
  "the-university-of-queensland": "The University of Queensland", "university-of-plymouth": "University of Plymouth",
  "the-hebrew-university-of-jerusalem": "The Hebrew University of Jerusalem", "ajman-university": "Ajman University",
  "universiti-sains-malaysia": "Universiti Sains Malaysia", "universiti-teknologi-mara": "Universiti Teknologi MARA",
  "vilnius-tech": "Vilnius Tech", "budapest-metropolitan-university": "Budapest Metropolitan University",
  "polonia-university": "Polonia University", "bhms-business-hotel-management-school": "BHMS Business & Hotel Management School",
});

const news = storySections.find((x) => x.id === "news")!;
const events = storySections.find((x) => x.id === "events")!;
const sdg3 = impact.sdgs.find((x) => x.sdg === 3)!;
const storyImage = (slug: string) => {
  const hit = media[`${slug}.jpg`] ?? media[`${slug}.png`];
  if (!hit) throw new Error(`Missing story image: ${slug}`);
  return hit;
};
const [highlight, ...stories] = researchStories.map((x) => ({ ...x, src: storyImage(x.image) }));
const [lead, ...latest] = [...news.cards.slice(0, 3), ...events.cards.slice(1, 3)];

/** A logo at a fixed height; the width follows the file's proportions. */
const Logo = ({ src, alt, height }: { src: ImageMetadata; alt: string; height: number }) => (
  <Image src={src} alt={alt} width={Math.round((src.width * height) / src.height)} height={height} className="logo-img" />
);

export default function Home() {
  return (
    <>
      <VideoHero />

      <section className={s["proof-band"]} aria-label="Recognition">
        <ul className={cx("wrap-wide", s.proof)}>
          <li><strong>NAAC A+</strong><span>Accredited university</span></li>
          <li><strong>61st</strong><span>in the world for Good Health, THE Impact 2026</span></li>
          <li><strong>200+</strong><span>Programmes, diploma to doctoral</span></li>
          <li><strong>UGC</strong><span>Recognised; approved by NMC, DCI and INC</span></li>
        </ul>
      </section>

      <SearchSection />

      {/* ── Research and innovation ─────────────────────────────────── */}
      <section className={cx("band-sm", s.research)} data-surface="deep" aria-labelledby="research-title">
        <div className="wrap-wide">
          <h2 id="research-title" className={s["research-title"]}>Research and <em>innovation</em>.</h2>
          <dl className={s["research-figures"]}>
            {researchFigures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>

          <div className={s.stories}>
            <article className={s.highlight}>
              <Image src={highlight.src} alt={highlight.alt} sizes="(min-width: 64rem) 30vw, 100vw" className="highlight-img" />
              <p className={s["highlight-label"]}><Icon name="sparkles" size={18} /> Research highlight of the week</p>
              <p className={s["story-tag"]}>{highlight.tag}</p>
              <h3><a href={highlight.href}>{highlight.title}</a></h3>
              <p>{highlight.text}</p>
              <a className={s["story-more"]} href={highlight.href} aria-hidden="true" tabIndex={-1}>Read more <span>→</span></a>
            </article>
            <div className={s["stories-list"]}>
              <h3 className={s["stories-title"]}>Featured stories</h3>
              <Scroller label="Featured research stories" tone="dark">
                {stories.map((x) => (
                  <li className={s.story} key={x.title}>
                    <Image src={x.src} alt={x.alt} sizes="22rem" className="story-img" />
                    <p className={s["story-tag"]}>{x.tag}</p>
                    <h4><a href={x.href}>{x.title}</a></h4>
                    <p>{x.text}</p>
                  </li>
                ))}
              </Scroller>
              <a className={cx("more", s["research-all"])} href={live("/research/introduction.html")}>All research at SGTU <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Faculties ───────────────────────────────────────────────── */}
      <section id="faculties" className={cx("band-sm", s["faculties-band"])} aria-labelledby="faculties-title">
        <div className="wrap-wide">
          <div className={cx("section-head", s["section-head"])}>
            <h2 id="faculties-title">Multiple disciplines, <em>infinite</em> possibilities.</h2>
            <p>Four families of study, from the hospital wards to the film studio. Pick the one that fits you.</p>
          </div>
          <div className={s.families}>
            {clusters.map((c) => {
              const list = faculties.filter((f) => f.cluster === c.id);
              return (
                <article className={s.family} data-accent={c.accent} key={c.id}>
                  <div className={s["family-img"]}>
                    <Image src={clusterImage[c.id].src} alt={clusterImage[c.id].alt} sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 50vw, 100vw" className="cover" />
                    <span className={s["family-count"]}>{list.length} faculties</span>
                  </div>
                  <div className={s["family-body"]}>
                    <h3 className="t-h4">{c.label}</h3>
                    <ul>
                      {list.map((f) => <li key={f.slug}><a href={facultyUrl(f.slug)}>{f.name}</a></li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <DayInTheLife />

      {/* ── The university in figures (compact) ─────────────────────── */}
      <section className={s.scale} aria-labelledby="figures-title">
        <div className={cx("wrap-wide", s["scale-inner"])}>
          <h2 id="figures-title">A university at <em>scale</em>.</h2>
          <Figures figures={figures.map(({ label, value }) => ({ label, value }))} />
        </div>
      </section>

      {/* ── Virtual tour (placeholder) ──────────────────────────────── */}
      <section className={s.tour} aria-labelledby="tour-title">
        <Image src={aerial} alt="" sizes="100vw" className="cover tour-bg" />
        <div className={cx("wrap-wide", s["tour-inner"])}>
          <span className={s["tour-icon"]}><Icon name="compass" size={36} /></span>
          <p className={s["tour-soon"]}>Preview</p>
          <h2 id="tour-title">Explore the campus, take a <em>virtual tour</em>.</h2>
          <p className={s["tour-text"]}>See the 70-acre campus, from the hospital to the hostels, and step inside its labs, from wherever you are.</p>
          <a className={cx("btn btn-quiet", s["tour-btn"])} href="/virtual-tour">Start the virtual tour</a>
        </div>
      </section>

      {/* ── Centres of excellence ───────────────────────────────────── */}
      <section id="centres" className={cx("band-sm", s.centres)} aria-labelledby="centres-title">
        <div className="wrap-wide">
          <div className={s["centres-head"]}>
            <h2 id="centres-title">Centres of <em>excellence</em>.</h2>
            <p>Where students, researchers and industry work on real problems.</p>
          </div>
          <ul className={s["centre-grid"]}>
            {centres.map((c) => (
              <li className={s.centre} data-hue={c.hue} key={c.short}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className={s["centre-logo"]}><img src={c.logo} alt="" width={72} height={72} loading="lazy" decoding="async" /></span>
                <div className={s["centre-body"]}>
                  <h3 className={s["centre-name"]}><a href={c.href} rel="noopener"><span className={s["centre-short"]}>{c.short}</span> {c.name}</a></h3>
                  <p className={s["centre-text"]}>{c.text}</p>
                </div>
                <Icon name="arrow-up-right" size={20} className="centre-arrow" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Guests />

      {/* ── Careers ─────────────────────────────────────────────────── */}
      <section className={cx("band-sm", s.careers)} data-surface="muted" aria-labelledby="careers-title">
        <div className="wrap-wide">
          <div className={cx("section-head", s["section-head"])}>
            <h2 id="careers-title">Careers that <em>start</em> here.</h2>
            <p className={s["careers-lede"]}>Students are hired by companies like these, with two centres on campus to help them get there.</p>
          </div>
          <div className={s.marquee} aria-label="Some of our recruiters" role="region">
            <ul className={s["marquee-track"]}>
              {recruiters.map((r) => <li key={r.name}><Logo src={r.src} alt={r.name} height={48} /></li>)}
              {recruiters.map((r) => <li aria-hidden="true" key={`${r.name}-copy`}><Logo src={r.src} alt="" height={48} /></li>)}
            </ul>
          </div>
          <ul className={s["career-ctas"]}>
            <li data-hue="cyan">
              <span className={s["career-icon"]} aria-hidden="true"><Icon name="building" size={22} /></span>
              <div>
                <h3><a href={placementsUrl}>Corporate Resource Centre</a></h3>
                <p>Placements, internships and campus recruitment drives, with interview and CV preparation.</p>
              </div>
              <span className={s["career-go"]} aria-hidden="true"><Icon name="arrow-right" size={20} /></span>
            </li>
            <li data-hue="gold">
              <span className={s["career-icon"]} aria-hidden="true"><Icon name="graduation-cap" size={22} /></span>
              <div>
                <h3><a href={live("/stdc/index.html")}>Student Training &amp; Development Centre</a></h3>
                <p>Free coaching for UPSC, SSC, banking, CAT, GATE, NET and more, plus skills courses.</p>
              </div>
              <span className={s["career-go"]} aria-hidden="true"><Icon name="arrow-right" size={20} /></span>
            </li>
          </ul>
        </div>
      </section>

      {/* ── International partners ──────────────────────────────────── */}
      <section className={cx("band-sm", s.intl)} aria-labelledby="intl-title">
        <div className="wrap-wide">
          <div className={s["intl-grid"]}>
            <div className={s["intl-text"]}>
              <h2 id="intl-title">Partners <em>around</em> the world.</h2>
              <p>
                {partnerCount} tie-ups with international universities, from the UK and Europe to Australia and
                South-East Asia, for exchanges, joint research and global learning.
              </p>
              <a className="more" href={internationalUrl}>International collaborations <span aria-hidden="true">→</span></a>
            </div>
            <figure className={s["intl-photo"]}>
              <Image src={visitors} alt="International students with SGT University staff in a lab" sizes="(min-width: 64rem) 30vw, 100vw" className="cover" />
            </figure>
            <figure className={cx(s["intl-photo"], s["intl-map"])}>
              <Image src={worldMap} alt="World map marking SGT University's partner institutions across Europe, the Middle East, South-East Asia, North America and Australia" sizes="(min-width: 64rem) 30vw, 100vw" className="cover" />
            </figure>
          </div>
          <div className={cx(s.marquee, s["marquee-slow"])} aria-label="Partner universities" role="region">
            <ul className={s["marquee-track"]}>
              {partners.map((p) => <li key={p.name}><Logo src={p.src} alt={p.name} height={64} /></li>)}
              {partners.map((p) => <li aria-hidden="true" key={`${p.name}-copy`}><Logo src={p.src} alt="" height={64} /></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ── News and events ─────────────────────────────────────────── */}
      <section className="band-sm" data-surface="muted" aria-labelledby="news-title">
        <div className="wrap-wide">
          <h2 id="news-title" className={s["news-heading"]}>News and <em>events</em>.</h2>
          <div className={s.bento}>
            <a className={cx(s.tile, s["tile-lead"])} href={lead.href}>
              <span className={s["tile-img"]}><Image src={lead.image} alt={lead.alt} sizes="(min-width: 64rem) 50vw, 100vw" className="cover" /></span>
              <span className={s["tile-text"]}>
                <span className={s["news-tag"]} data-tone={toneOf(lead.tag)}>{lead.tag}</span>
                <span className={s["tile-title"]}>{lead.title}</span>
              </span>
            </a>
            {latest.map((c) => (
              <a className={s.tile} href={c.href} key={c.title}>
                <span className={s["tile-img"]}><Image src={c.image} alt={c.alt} sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 50vw, 100vw" className="cover" /></span>
                <span className={s["tile-text"]}>
                  <span className={s["news-tag"]} data-tone={toneOf(c.tag)}>{c.tag}</span>
                  <span className={s["tile-title"]}>{c.title}</span>
                </span>
              </a>
            ))}

            <section className={cx(s.panel, s["panel-press"])} aria-labelledby="press-title">
              <h3 id="press-title"><Icon name="newspaper" size={22} /> In the press</h3>
              <ul>
                {press.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} rel="noopener" className={s["press-item"]}>
                      <span className={s["press-logo"]}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {p.logo ? <img src={p.logo} alt="" loading="lazy" decoding="async" width={88} height={56} /> : <span aria-hidden="true">{p.outlet.split(/\s+/).map((w) => w[0]).join("")}</span>}
                      </span>
                      <span className={s["press-text"]}>
                        <span className={s["panel-meta"]}><span className={s["news-tag"]} data-tone="blue">{p.outlet}</span>{p.date && <span>{p.date}</span>}</span>
                        <span className={s["panel-title"]} lang={p.lang}>{p.title}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className={s["panel-more"]} href={pressUrl}>All press coverage <span aria-hidden="true">→</span></a>
            </section>

            <section className={cx(s.panel, s["panel-blogs"])} aria-labelledby="blogs-title">
              <h3 id="blogs-title"><Icon name="file" size={22} /> From our blog</h3>
              <ul>
                {blogs.map((b) => (
                  <li key={b.href}>
                    <a href={b.href}>
                      <span className={s["panel-meta"]}><span className={s["news-tag"]} data-tone="pesto">Blog</span></span>
                      <span className={s["panel-title"]}>{b.title}</span>
                      <span className={s["panel-text"]}>{b.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className={s["panel-more"]} href={blogsUrl}>All blogs <span aria-hidden="true">→</span></a>
            </section>
          </div>
          <div className={s["news-actions"]}>
            <a className={s["news-btn"]} href={news.more.href}><Icon name="file" size={18} /> {news.more.label}</a>
            <a className={s["news-btn"]} href={events.more.href}><Icon name="calendar" size={18} /> {events.more.label}</a>
          </div>
        </div>
      </section>

      <Voices />

      {/* ── Recognition, accreditation and approvals ────────────────── */}
      <section className={cx("band-sm", s.recognition)} aria-labelledby="recognition-title">
        <div className="wrap-wide">
          <div className={cx("section-head", s["section-head"])}>
            <h2 id="recognition-title">Recognised and <em>approved</em>.</h2>
            <p className={s["recognition-link"]}><a className="more" href={recognitionUrl}>Accreditation and rankings <span aria-hidden="true">→</span></a></p>
          </div>
          <ul className={s.honours}>
            <li><strong>NAAC A+</strong><span>Accredited by the National Assessment and Accreditation Council</span></li>
            <li><strong>{sdg3.rank}</strong><span>in the world for {sdg3.name}, THE Impact Rankings 2026</span></li>
            <li><strong>{impact.overall}</strong><span>Overall, Times Higher Education Impact Rankings 2026</span></li>
          </ul>
          <h3 className={s["logos-title"]}>Approved and recognised by</h3>
          <ul className={s.approvals}>
            {approvals.map((a) => (
              // eslint-disable-next-line @next/next/no-img-element
              <li key={a.name}><img src={a.src} alt={a.name} width={72} height={72} loading="lazy" /><span>{a.short}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <StayConnected />

      <FinalCallout />
    </>
  );
}
