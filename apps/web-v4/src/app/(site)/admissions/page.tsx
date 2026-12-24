/**
 * Admissions 2026-27, top to bottom: hero (the homepage's layout, on a
 * photo), quick facts, routes in by level (tabs), the application journey
 * (online or on campus), scholarships and fees, a documents checklist you can
 * tick and print, hostels and transport, career paths by programme, people to
 * talk to, FAQs, then the contact band.
 * Content: data/admissions.ts (see its INTERIM notes before launch).
 */
import Image from "next/image";
import Icon from "@/components/Icon";
import Journey from "@/components/admissions/Journey";
import CareerPaths from "@/components/admissions/CareerPaths";
import TalkToPeople from "@/components/admissions/TalkToPeople";
import Routes from "./Routes";
import Documents from "./Documents";
import { site } from "@/data/site";
import {
  accommodationUrl, alumni, alumniCount, alumniUrl, contact, documents, faqs, feeStructures, haryana, hostelHighlights,
  onlineSteps, payment, placementsUrl, quickFacts, routes, scholarshipPolicyUrl, scholarships, trainingCentreUrl,
  transportHighlights, transportUrl, walkInSteps,
} from "@/data/admissions";
import { recruiters } from "@/data/recruiters";
import { cx } from "@/lib/cx";
import { pageMeta } from "@/lib/meta";
import heroImg from "@/media/students-blazers.jpg";
import hostelImg from "@/media/hostel-blocks.jpg";
import busImg from "@/media/campus-bus-block.jpg";
import s from "./page.module.css";
import "./print.css";

const factHues = ["cyan", "magenta", "mint", "gold"];

export const metadata = pageMeta({
  title: "Admissions 2026-27",
  description: "Apply to SGT University for 2026-27: routes in for every level, how to apply, scholarships of up to 100%, fees, documents and hostels.",
  path: "/admissions",
});

export default function Admissions() {
  return (
    <>
      {/* ── Hero: the homepage's layout, on a still photo ── */}
      <section className={s["adm-hero"]} aria-labelledby="adm-title">
        <Image src={heroImg} alt="" sizes="100vw" className="adm-hero-bg" priority />
        <div className={s["adm-shade"]} aria-hidden="true" />
        <div className={cx("wrap-wide", s["adm-hero-inner"])}>
          <div className={s["adm-copy"]} data-aia-avoid>
            <p className={s["adm-year"]}>Admissions 2026-27</p>
            <h1 id="adm-title" className={s["adm-title"]}>Learn to <em>lead</em> the world.</h1>
            <a className={s["adm-scholarship"]} href={scholarshipPolicyUrl}>
              <Icon name="award" size={20} />
              <span>Merit scholarships of up to 100%</span>
              <Icon name="arrow-right" size={18} className="arrow" />
            </a>
            <a className={s["adm-apply"]} href={site.applyUrl}><Icon name="form" size={22} /> Apply Now</a>
          </div>
        </div>
        <div className={cx("wrap-wide", s["adm-reach-row"])}>
          <ul className={s["adm-reach"]} aria-label="Talk to admissions">
            <li><a href={contact.phoneHref}><Icon name="phone" size={18} /> {contact.phone} <span>toll-free</span></a></li>
            <li><a href={contact.whatsapp} rel="noopener"><Icon name="whatsapp" size={18} /> WhatsApp us</a></li>
          </ul>
        </div>
      </section>

      <section className={s["facts-band"]} aria-label="Admissions at a glance">
        <ul className={cx("wrap-wide", s.facts)}>
          {quickFacts.map((f, i) => <li key={f.label} data-hue={factHues[i % factHues.length]}><strong>{f.value}</strong><span>{f.label}</span></li>)}
        </ul>
      </section>

      {/* ── Routes in ── */}
      <section id="routes" className={cx("band-sm", s.adm)} aria-labelledby="routes-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="routes-title">Find your <em>route</em> in.</h2>
            <p>How you get in depends on what you want to study. Pick your level.</p>
          </div>
          <Routes routes={routes} />
        </div>
      </section>

      {/* ── How to apply ── */}
      <Journey online={onlineSteps} walkIn={walkInSteps} applyUrl={site.applyUrl} />

      {/* ── Scholarships and fees ── */}
      <section id="fees" className={cx("band-sm", s.adm)} data-surface="muted" aria-labelledby="money-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="money-title">Scholarships and <em>fees</em>.</h2>
            <p>Once you join, there are no further fees for cultural activities, events, clubs or projects.</p>
          </div>

          <ul className={s.schol}>
            {scholarships.map((sc) => (
              <li key={sc.title} data-tone={sc.tone}><Icon name="award" size={26} /><strong>{sc.title}</strong><span>{sc.text}</span></li>
            ))}
          </ul>
          <p className={s["schol-more"]}><a className="more" href={scholarshipPolicyUrl}>Scholarship policy 2026-27 (PDF) <span aria-hidden="true">→</span></a></p>

          <div className={s["money-grid"]}>
            <div className={s.haryana}>
              <h3>Haryana quota</h3>
              <p>{haryana.reserved}</p>
              <ul>{haryana.concessions.map((c) => <li key={c.value}><strong>{c.value}</strong><span>{c.label} for {c.share}</span></li>)}</ul>
              <p className={s.note}>{haryana.note}</p>
            </div>
            <div className="fees">
              <h3>Fee structure by faculty</h3>
              <ul className={s["fee-list"]}>
                {feeStructures.map((f) => <li key={f.label}><a href={f.href}><Icon name="download" size={16} />{f.label}</a></li>)}
              </ul>
            </div>
            <div className={s.pay}>
              <h3>Paying your fees</h3>
              <ul className={s["pay-yes"]}>{payment.yes.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
              <p className={s["pay-label"]}>Not accepted</p>
              <ul className={s["pay-no"]}>{payment.no.map((p) => <li key={p}><Icon name="close" size={18} />{p}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Documents ── */}
      <section id="documents" className={cx("band-sm", s.docs, s.adm)} aria-labelledby="docs-title">
        <Documents documents={documents} />
      </section>

      {/* ── Hostels and transport ── */}
      <section id="stay" className={cx("band-sm", s.adm)} data-surface="muted" aria-labelledby="stay-title">
        <div className="wrap-wide">
          <div className="section-head">
            <h2 id="stay-title">Living on <em>campus</em>, or travelling in.</h2>
          </div>
          <div className={s.stay}>
            <article>
              <Image src={hostelImg} alt="Hostel blocks on campus" sizes="(min-width: 64rem) 45vw, 100vw" className="stay-img" />
              <div className={s["stay-body"]}>
                <h3><Icon name="building" size={22} /> Hostels</h3>
                <p>Staying in a hostel is optional. If you do, here is what you get.</p>
                <ul className={s["stay-highlights"]}>
                  {hostelHighlights.map((h) => (
                    <li key={h.title} data-hue={h.hue}><span className={s["sh-icon"]} aria-hidden="true"><Icon name={h.icon} size={20} /></span><strong>{h.title}</strong><span>{h.text}</span></li>
                  ))}
                </ul>
                <a className="more" href={accommodationUrl}>Hostels and accommodation <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article>
              <Image src={busImg} alt="University buses outside an academic block" sizes="(min-width: 64rem) 45vw, 100vw" className="stay-img" />
              <div className={s["stay-body"]}>
                <h3><Icon name="bus" size={22} /> Transport</h3>
                <p>Living at home? University buses bring day scholars in from across the NCR.</p>
                <ul className={s["stay-highlights"]}>
                  {transportHighlights.map((h) => (
                    <li key={h.title} data-hue={h.hue}><span className={s["sh-icon"]} aria-hidden="true"><Icon name={h.icon} size={20} /></span><strong>{h.title}</strong><span>{h.text}</span></li>
                  ))}
                </ul>
                <a className="more" href={transportUrl}>Routes and timings <span aria-hidden="true">→</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Where graduates go: alumni, placements, recruiters ── */}
      <section className={cx("band-sm grads", s.adm)} aria-labelledby="grads-title">
        <div className="wrap-wide">
          <div className={cx("section-head", s["grads-head"])}>
            <h2 id="grads-title">Where our <em>graduates</em> go.</h2>
            <p>{alumniCount} alumni work in hospitals, courts, newsrooms, kitchens and companies in India and abroad.</p>
          </div>

          <ul className={s.alumni} aria-label="Some of our alumni">
            {alumni.map((a) => (
              <li key={a.name} data-hue={a.hue}>
                {/* Linked from the live site, so a plain <img> (not next/image). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s["alum-photo"]} src={a.photo} alt={a.name} width={512} height={512} loading="lazy" decoding="async" />
                <p className={s["alum-org"]}>{a.org}</p>
                <p className={s["alum-role"]}>{a.role}</p>
                <p className={s["alum-name"]}>{a.name}</p>
                <p className={s["alum-meta"]}>{a.school}, {a.batch}</p>
              </li>
            ))}
          </ul>

          <h3 className={s["logos-title"]}>Companies that recruit our students</h3>
          <ul className={s["logo-wall"]}>
            {recruiters.map((r) => (
              <li key={r.name}><Image src={r.src} alt={r.name} width={Math.round((r.src.width / r.src.height) * 44)} height={44} className="logo-img" /></li>
            ))}
          </ul>

          <div className={s["grads-ctas"]}>
            <a href={placementsUrl} data-hue="cyan">
              <Icon name="building" size={22} />
              <span><strong>Placements and internships</strong> Corporate Resource Centre</span>
              <Icon name="arrow-right" size={20} />
            </a>
            <a href={trainingCentreUrl} data-hue="gold">
              <Icon name="graduation-cap" size={22} />
              <span><strong>Free exam coaching</strong> Student Training &amp; Development Centre</span>
              <Icon name="arrow-right" size={20} />
            </a>
            <a href={alumniUrl} data-hue="magenta">
              <Icon name="users" size={22} />
              <span><strong>Meet the alumni network</strong> Office of Alumni Relations</span>
              <Icon name="arrow-right" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Explore: careers and people (placeholders for embedded tools) ── */}
      <CareerPaths />
      <TalkToPeople />

      {/* ── FAQs ── */}
      <section className={cx("band-sm", s.adm)} aria-labelledby="faq-title">
        <div className={cx("wrap-wide", s["faq-grid"])}>
          <h2 id="faq-title">Questions, <em>answered</em>.</h2>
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

      {/* ── Talk to us ── */}
      <section className={cx(s.talk, s.adm)} aria-labelledby="talk-title">
        <div className={cx("wrap-wide", s["talk-grid"])}>
          <div>
            <h2 id="talk-title">Talk to <em>admissions</em>.</h2>
            <p>Our counsellors can help with courses, eligibility, fees and scholarships. {contact.hours}.</p>
          </div>
          <ul className={s["talk-list"]}>
            <li data-hue="cyan"><a href={contact.phoneHref}><Icon name="phone" size={22} /><span><strong>{contact.phone}</strong>Toll-free</span></a></li>
            <li data-hue="mint"><a href={contact.whatsapp} rel="noopener"><Icon name="whatsapp" size={22} /><span><strong>WhatsApp</strong>Chat with a counsellor</span></a></li>
            <li data-hue="magenta"><a href={site.directionsUrl} rel="noopener"><Icon name="map-pin" size={22} /><span><strong>Visit the campus</strong>{contact.address.slice(0, 2).join(", ")}</span></a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
