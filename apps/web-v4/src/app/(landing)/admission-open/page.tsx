/**
 * Admissions campaign landing page, top to bottom, following the structure of
 * admission-open.sgtuniversity.ac.in: hero with the enquiry form, rankings and
 * accreditation, degree finder (medical / non-medical, with search), about SGT
 * with figures, international collaborations, placements and recruiters, why
 * SGT, campus life, alumni, admission process, FAQs, then the closing call.
 * Built on the v3 brand: Fraunces Light headlines with one italic word, Inter
 * body, square shapes, SGTU Blue actions, colour from the hue sets.
 * Content: data/admission-open.ts, plus shared data (faculties, programmes,
 * partners, recruiters, alumni, approvals).
 */
import Image from "next/image";
import Script from "next/script";
import Landing from "@/components/Landing";
import Icon from "@/components/Icon";
import Scroller from "@/components/Scroller";
import Finder from "./Finder";
import { clusters, faculties, facultyProgrammesUrl, site } from "@/data/site";
import { programmes } from "@/data/programmes";
import { recruiters } from "@/data/recruiters";
import { alumni, alumniCount, placementsUrl } from "@/data/admissions";
import { approvals, internationalUrl, partnerCount, recognitionUrl } from "@/data/home";
import { about, faqs, npf, placements, rankings, reasons, session, steps, streamOf, streams } from "@/data/admission-open";
import { mediaIn } from "@/lib/media";
import { pageMeta } from "@/lib/meta";
import { cx } from "@/lib/cx";
import s from "./page.module.css";

import heroImg from "@/media/students-walking.jpg";
import aerial from "@/media/campus-aerial.jpg";
import concert from "@/media/concert.jpg";
import fest from "@/media/fest-cheering.jpg";
import library from "@/media/library-reading.jpg";
import football from "@/media/football.jpg";
import dance from "@/media/dance.jpg";
import hostel from "@/media/hostel-music.jpg";
import ncc from "@/media/ncc-parade.jpg";
import yoga from "@/media/yoga-lawn.jpg";

export const metadata = pageMeta({
  title: `Admissions ${session} open`,
  description: `Admissions ${session} are open at SGT University, Gurugram: NAAC A+, 19 faculties, 200+ programmes, 275+ recruiters. Enquire for free counselling.`,
  path: "/admission-open",
});

/* Degree finder: one card per faculty, with its programme counts and the words search matches on. */
const clusterIcon: Record<string, string> = { health: "heart", science: "flask", business: "building", arts: "sparkles" };
const clusterHue = Object.fromEntries(clusters.map((c) => [c.id, c.accent]));
const cards = faculties.map((f) => {
  const own = programmes.filter((p) => p.school === f.slug);
  const count = (level: string) => own.filter((p) => p.level === level).length;
  return {
    slug: f.slug,
    name: f.name,
    stream: streamOf(f.slug, f.cluster),
    total: own.length,
    levels: [
      { label: "UG", n: count("ug") },
      { label: "PG", n: count("pg") },
      { label: "Ph.D.", n: count("phd") },
    ].filter((l) => l.n > 0),
    keywords: [f.name, ...own.flatMap((p) => [p.degree, p.subject])].join(" ").toLowerCase(),
    href: facultyProgrammesUrl(f.slug),
    icon: clusterIcon[f.cluster],
    hue: clusterHue[f.cluster],
  };
});
const streamCount = (id: string) => cards.filter((c) => c.stream === id).length;

/* Partner logos, as on the homepage. */
const partnerFiles = mediaIn("partners");
const partnerNames: Record<string, string> = {
  "university-of-kent": "University of Kent", "keele-university": "Keele University",
  "the-university-of-queensland": "The University of Queensland", "university-of-plymouth": "University of Plymouth",
  "the-hebrew-university-of-jerusalem": "The Hebrew University of Jerusalem", "ajman-university": "Ajman University",
  "universiti-sains-malaysia": "Universiti Sains Malaysia", "universiti-teknologi-mara": "Universiti Teknologi MARA",
  "vilnius-tech": "Vilnius Tech", "budapest-metropolitan-university": "Budapest Metropolitan University",
  "polonia-university": "Polonia University", "bhms-business-hotel-management-school": "BHMS Business & Hotel Management School",
};
const partners = Object.entries(partnerNames).map(([slug, name]) => {
  const src = partnerFiles[slug];
  if (!src) throw new Error(`Missing partner logo: ${slug}`);
  return { name, src };
});

const life = [
  { src: fest, caption: "Synergy, the annual techno-fest" },
  { src: library, caption: "Six libraries, 95,000+ books" },
  { src: concert, caption: "Concerts and cultural nights" },
  { src: football, caption: "Football, cricket and 20+ sports" },
  { src: hostel, caption: "Hostel life" },
  { src: dance, caption: "Dance and music clubs" },
  { src: ncc, caption: "NCC on campus" },
  { src: yoga, caption: "Yoga on the lawns" },
];

const figureHues = ["cyan", "magenta", "mint", "gold", "sky", "purple"];
/** Width that keeps a logo's proportions at the given height. */
const widthAt = (img: { width: number; height: number }, height: number) => Math.round((img.width / img.height) * height);

export default function AdmissionOpen() {
  return (
    <Landing>
      <div className={s.lp}>
        {/* ── Hero: heading and actions, enquiry form on the right ── */}
        <section id="hero" className={s["lp-hero"]} aria-labelledby="lp-title">
          <Image src={heroImg} alt="" sizes="100vw" className="lp-hero-bg" priority />
          <div className={s["lp-shade"]} aria-hidden="true" />
          <div className={cx("wrap-wide", s["lp-hero-grid"])}>
            <div className={s["lp-copy"]}>
              <p className={s["lp-year"]}>Admissions {session} open</p>
              <h1 id="lp-title" className={s["lp-title"]}>Empowering young minds to make a <em>global</em> impact.</h1>
              <ul className={s["lp-proof"]}>
                <li><Icon name="award" size={18} /> NAAC A+</li>
                <li><Icon name="graduation-cap" size={18} /> 200+ programmes</li>
                <li><Icon name="building" size={18} /> 275+ recruiters</li>
              </ul>
              <div className={s["lp-ctas"]}>
                <a className={s["lp-cta"]} href="#programmes">Explore programmes <Icon name="arrow-down" size={18} /></a>
                <a className={cx(s["lp-cta"], s["lp-cta-quiet"])} href="/virtual-tour"><Icon name="play" size={18} /> Explore SGT</a>
              </div>
            </div>

            <div id="apply" className={s.enquiry} tabIndex={-1}>
              <div className={s["enquiry-head"]}>
                <h2>Enquire for {session}</h2>
                <p>Free counselling on programmes, eligibility, fees and scholarships.</p>
              </div>
              {/* NoPaperForms fills this with its form; the loader script below finds it by class. */}
              <div className="npf_wgts" data-height={npf.height} data-w={npf.widgetId} />
              <p className={s["enquiry-alt"]}>
                <a href={site.applyUrl}>Apply on the admission portal <span aria-hidden="true">→</span></a>
                <a href={site.tollFreeHref}><Icon name="phone" size={16} /> {site.tollFree}</a>
              </p>
            </div>
          </div>
        </section>

        {/* ── Rankings & accreditation ── */}
        <section id="rankings" className="band-sm" aria-labelledby="rankings-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="rankings-title">Rankings and <em>accreditation</em>.</h2>
              <p><a className="more" href={recognitionUrl}>All accreditations and rankings <span aria-hidden="true">→</span></a></p>
            </div>
            <ul className={s.ranks}>
              {rankings.map((r, i) => (
                <li key={i} data-hue={r.hue}><strong>{r.value}</strong><span className={s["rank-label"]}>{r.label}</span><span className={s["rank-body"]}>{r.body}</span></li>
              ))}
            </ul>
            <h3 className={s["logos-title"]}>Approved and recognised by</h3>
            <ul className={s.approvals}>
              {approvals.map((a) => <li key={a.name}><img src={a.src} alt={a.name} width="56" height="56" loading="lazy" /><span>{a.short}</span></li>)}
            </ul>
          </div>
        </section>

        {/* ── Degree finder ── */}
        <section id="programmes" className="band-sm" data-surface="muted" aria-labelledby="programmes-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="programmes-title">Discover your <em>degree</em> path.</h2>
              <p>Pick a stream, or search for a subject or degree, then open a faculty to see every programme.</p>
            </div>
            <Finder streams={streams.map((x) => ({ id: x.id, label: x.label, count: streamCount(x.id) }))} cards={cards} />
          </div>
        </section>

        {/* ── About SGT, with figures ── */}
        <section id="about" className="band-sm" aria-labelledby="about-title">
          <div className={cx("wrap-wide", s["about-grid"])}>
            <div className={s["about-text"]}>
              <h2 id="about-title">About SGT University, <em>Gurugram</em>.</h2>
              {about.paras.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <figure className={s["about-photo"]}>
              <Image src={aerial} alt="Aerial view of the SGT University campus in Gurugram" sizes="(min-width: 64rem) 45vw, 100vw" className="cover" />
            </figure>
          </div>
          <ul className={cx("wrap-wide", s.figures)}>
            {about.figures.map((f, i) => <li key={i} data-hue={figureHues[i % 6]}><strong>{f.value}</strong><span>{f.label}</span></li>)}
          </ul>
        </section>

        {/* ── International collaborations ── */}
        <section id="international" className="band-sm" data-surface="muted" aria-labelledby="intl-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="intl-title">{partnerCount} international <em>collaborations</em>.</h2>
              <p>Student exchanges, joint research and global learning with universities in the UK, Europe, Australia and South-East Asia.</p>
            </div>
            <ul className={s.partners}>
              {partners.map((p) => <li key={p.name}><Image src={p.src} alt={p.name} width={widthAt(p.src, 56)} height={56} className="logo-img" /></li>)}
            </ul>
            <p className={s["after-list"]}><a className="more" href={internationalUrl}>International collaborations <span aria-hidden="true">→</span></a></p>
          </div>
        </section>

        {/* ── Placements ── */}
        <section id="placements" className={cx("band-sm", s.placements)} data-surface="deep" aria-labelledby="placements-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="placements-title"><em>Placements</em>.</h2>
              <p>Training, internships and placement drives with the Corporate Resource Centre, from your first year.</p>
            </div>
            <ul className={s["place-figures"]}>
              {placements.map((p, i) => <li key={i}><strong>{p.value}</strong><span>{p.label}</span></li>)}
            </ul>
            <h3 className={s["logos-title"]}>Our students are recruited by</h3>
            <ul className={s["logo-wall"]}>
              {recruiters.map((r) => <li key={r.name}><Image src={r.src} alt={r.name} width={widthAt(r.src, 44)} height={44} className="logo-img" /></li>)}
            </ul>
            <p className={s["after-list"]}><a className="more" href={placementsUrl}>Placements and internships <span aria-hidden="true">→</span></a></p>
          </div>
        </section>

        {/* ── Why SGT ── */}
        <section id="why-sgt" className="band-sm" aria-labelledby="why-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="why-title">Why <em>SGT</em>.</h2>
              <p>Nine reasons students and parents choose SGT University.</p>
            </div>
            <ol className={s.reasons}>
              {reasons.map((r, i) => (
                <li key={r.title} data-hue={r.hue}>
                  <span className={s["reason-top"]}><span className={s["reason-n"]}>{String(i + 1).padStart(2, "0")}</span><Icon name={r.icon} size={22} /></span>
                  <span className={s["reason-tag"]}>{r.tag}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Campus life ── */}
        <section id="campus-life" className="band-sm" data-surface="muted" aria-labelledby="life-title">
          <div className="wrap-wide">
            <h2 id="life-title" className={s["life-title"]}>Life at <em>SGT</em>.</h2>
            <Scroller label="Campus life">
              {life.map((l) => (
                <li key={l.caption} className={s["life-card"]}>
                  <Image src={l.src} alt="" sizes="20rem" className="cover" />
                  <p>{l.caption}</p>
                </li>
              ))}
            </Scroller>
          </div>
        </section>

        {/* ── Alumni ── */}
        <section id="alumni" className="band-sm" aria-labelledby="alumni-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="alumni-title">Our alumni, our <em>pride</em>.</h2>
              <p>{alumniCount} graduates making a difference in India and around the world.</p>
            </div>
            <ul className={s.alumni} aria-label="Some of our alumni">
              {alumni.map((a) => (
                <li key={a.name} data-hue={a.hue}>
                  <img className={s["alum-photo"]} src={a.photo} alt={a.name} width="512" height="512" loading="lazy" decoding="async" />
                  <p className={s["alum-org"]}>{a.org}</p>
                  <p className={s["alum-role"]}>{a.role}</p>
                  <p className={s["alum-name"]}>{a.name}</p>
                  <p className={s["alum-meta"]}>{a.school}, {a.batch}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Admission process ── */}
        <section id="process" className="band-sm" data-surface="muted" aria-labelledby="process-title">
          <div className="wrap-wide">
            <div className="section-head">
              <h2 id="process-title">Admission <em>process</em>.</h2>
              <p>Six steps from your first question to your first day.</p>
            </div>
            <ol className={s.steps}>
              {steps.map((x, i) => (
                <li key={x.title}><span className={s["step-n"]} aria-hidden="true">{i + 1}</span><h3>{x.title}</h3><p>{x.text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQs ── */}
        <section id="faq" className="band-sm" aria-labelledby="faq-title">
          <div className={cx("wrap-wide", s["faq-grid"])}>
            <h2 id="faq-title">Admission <em>questions</em>, answered.</h2>
            <div className={s.faqs}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<Icon name="chevron-down" size={20} className="faq-chevron" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Closing call ── */}
        <section className={s.closing} aria-labelledby="closing-title">
          <div className={cx("wrap-wide", s["closing-grid"])}>
            <div>
              <h2 id="closing-title">Your future <em>starts</em> here.</h2>
              <p>Talk to a counsellor today. Monday to Saturday, 8:30 am to 4:30 pm.</p>
            </div>
            <ul className={s["closing-actions"]}>
              <li><a className={s["closing-primary"]} href="#apply"><Icon name="form" size={20} /> Enquire now</a></li>
              <li><a href={site.tollFreeHref}><Icon name="phone" size={20} /> {site.tollFree}</a></li>
              <li><a href={site.whatsapp} rel="noopener"><Icon name="whatsapp" size={20} /> WhatsApp</a></li>
            </ul>
          </div>
        </section>
      </div>

      {/* Enquiry form: load the NoPaperForms widget (an external script, so no inline code). */}
      <Script src={npf.loader} strategy="afterInteractive" />
    </Landing>
  );
}
