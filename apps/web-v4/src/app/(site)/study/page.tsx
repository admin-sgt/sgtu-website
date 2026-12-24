/**
 * Study: the programme hub the header's "Study" link opens.
 * Top to bottom: hero with a search box, the four levels of study, the
 * nineteen faculties by subject area, every programme with search and
 * filters, help choosing, then the admissions callout.
 * Content: data/programmes.ts (read from each faculty's programme page).
 */
import Image from "next/image";
import Icon from "@/components/Icon";
import FinalCallout from "@/components/FinalCallout";
import ProgrammeFinder from "@/components/study/ProgrammeFinder";
import { clusters, faculties, site } from "@/data/site";
import { levels, programmes } from "@/data/programmes";
import { cx } from "@/lib/cx";
import { pageMeta } from "@/lib/meta";
import heroImg from "@/media/library-reading.jpg";
import s from "./page.module.css";

const total = programmes.length;
const count = (pred: (p: (typeof programmes)[number]) => boolean) => programmes.filter(pred).length;
const levelIcon: Record<string, string> = { ug: "graduation-cap", pg: "award", phd: "flask", short: "clock" };
const areaIcon: Record<string, string> = { health: "hospital", science: "flask", business: "building", arts: "sparkles" };
const levelCode: Record<string, string> = { ug: "UG", pg: "PG", phd: "Ph.D.", short: "Dip." };

const areas = clusters.map((c) => {
  const list = faculties
    .filter((f) => f.cluster === c.id)
    .map((f) => ({
      ...f,
      n: count((p) => p.school === f.slug),
      offers: levels.filter((l) => programmes.some((p) => p.school === f.slug && p.level === l.id)).map((l) => l.id),
    }));
  return { ...c, list, n: list.reduce((sum, f) => sum + f.n, 0) };
});

const popular = ["B.Tech", "MBBS", "Nursing", "MBA", "Law", "Psychology"];

export const metadata = pageMeta({
  title: "Study at SGTU: all programmes",
  description: `Explore all ${total} programmes at SGT University across 19 faculties: undergraduate, postgraduate, Ph.D., diplomas and certificates. Search by name or browse by level and subject.`,
  path: "/study",
});

export default function Study() {
  return (
    <>
      {/* ── Hero ── */}
      <section className={s["st-hero"]} aria-labelledby="st-title">
        <Image src={heroImg} alt="" sizes="100vw" className="st-hero-bg" priority />
        <div className={s["st-shade"]} aria-hidden="true" />
        <div className={cx("wrap-wide", s["st-hero-inner"])}>
          <div className={s["st-copy"]} data-aia-avoid>
            <p className={s["st-tag"]}>Study at SGTU</p>
            <h1 id="st-title" className={s["st-title"]}>What will you <em>study</em>?</h1>
            <p className={s["st-body"]}>{total} programmes across {faculties.length} faculties, from short certificates to Ph.D. research. Search by name, or browse by level and subject.</p>
            {/* The programme finder takes over this form's submit (data-pf-search). */}
            <form className={s["st-search"]} action="/study#programmes" method="get" role="search" aria-label="Search programmes" data-pf-search>
              <label className="visually-hidden" htmlFor="st-q">Search programmes</label>
              <Icon name="search" size={22} />
              <input id="st-q" type="search" name="q" placeholder="B.Tech, nursing, MBA…" autoComplete="off" enterKeyHint="search" />
              <button type="submit">Search</button>
            </form>
            <p className={s["st-popular"]}>
              <span>Popular:</span>
              {popular.map((q) => <a key={q} href={`/study?q=${encodeURIComponent(q)}#programmes`}>{q}</a>)}
            </p>
          </div>
        </div>
      </section>

      {/* ── Levels ── */}
      <section className={cx("band-sm", s.st)} aria-labelledby="levels-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="levels-title">Start with your <em>level</em>.</h2>
            <p>Where you are now decides where you can start. Pick a level to see every programme at it.</p>
          </div>
          <ul className={s.levels}>
            {levels.map((l) => (
              <li key={l.id} className={s.level} data-hue={l.hue}>
                <a href={`/study?level=${l.id}#programmes`} data-pf-level={l.id}>
                  <span className={s["level-icon"]}><Icon name={levelIcon[l.id]} size={26} /></span>
                  <span className={s["level-entry"]}>{l.entry}</span>
                  <span className={s["level-name"]}>{l.plural}</span>
                  <span className={s["level-count"]}><strong>{count((p) => p.level === l.id)}</strong> programmes</span>
                  <span className={s["level-blurb"]}>{l.blurb}</span>
                  <span className={s["level-more"]}>See the programmes <Icon name="arrow-right" size={18} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Subject areas and faculties ── */}
      <section className={cx("band-sm areas-band", s.st)} data-surface="muted" aria-labelledby="areas-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="areas-title">Explore by <em>subject</em>.</h2>
            <p>Our {faculties.length} faculties sit in four families of study. Choose a faculty to see its programmes.</p>
          </div>
          <ul className={s["area-key"]} aria-label="Key to the coloured dots">
            {levels.map((l) => <li key={l.id} data-hue={l.hue}>{l.label}</li>)}
          </ul>
          <div className={s.areas}>
            {areas.map((a) => (
              <article key={a.id} className={s.area} data-hue={a.accent}>
                <header className={s["area-head"]}>
                  <span className={s["area-icon"]}><Icon name={areaIcon[a.id]} size={24} /></span>
                  <h3>{a.label}</h3>
                  <a className={s["area-all"]} href={`/study?area=${a.id}#programmes`} data-pf-area={a.id}>All {a.n} programmes <Icon name="arrow-right" size={16} /></a>
                </header>
                <ul className={s["area-list"]}>
                  {a.list.map((f) => (
                    <li key={f.slug}>
                      <a href={`/study?school=${f.slug}#programmes`} data-pf-school={f.slug}>
                        <span className={s["area-name"]}>{f.name}</span>
                        <span className={s["area-meta"]}>
                          <span className={s["area-offers"]} aria-label={`Offers: ${f.offers.map((o) => levels.find((l) => l.id === o)!.label).join(", ")}`}>
                            {f.offers.map((o) => {
                              const level = levels.find((l) => l.id === o)!;
                              return <abbr key={o} data-hue={level.hue} title={level.label}>{levelCode[o]}</abbr>;
                            })}
                          </span>
                          <span className={s["area-n"]}>{f.n}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Every programme ── */}
      <ProgrammeFinder />

      {/* ── Help choosing ── */}
      <section className={cx("band-sm", s["help-band"], s.st)} aria-labelledby="help-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="help-title">Not sure <em>yet</em>?</h2>
            <p>Talk it through with our admissions counsellors, or see the campus for yourself first.</p>
          </div>
          <ul className={s.help}>
            <li data-hue="cyan">
              <a href={site.tollFreeHref}>
                <Icon name="phone" size={26} />
                <strong>Call a counsellor</strong>
                <span>{site.tollFree}, toll-free</span>
              </a>
            </li>
            <li data-hue="mint">
              <a href={site.whatsapp} rel="noopener">
                <Icon name="whatsapp" size={26} />
                <strong>Ask on WhatsApp</strong>
                <span>Quick answers about any programme</span>
              </a>
            </li>
            <li data-hue="magenta">
              <a href={site.admissionsUrl}>
                <Icon name="form" size={26} />
                <strong>How admissions work</strong>
                <span>Routes in, scholarships, fees and documents</span>
              </a>
            </li>
            <li data-hue="gold">
              <a href="/virtual-tour">
                <Icon name="compass" size={26} />
                <strong>Take the virtual tour</strong>
                <span>Walk the campus from wherever you are</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <FinalCallout />
    </>
  );
}
