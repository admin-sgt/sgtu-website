/**
 * A school microsite home: /law, /engineering, /business (later
 * law.sgtuniversity.ac.in and so on). The page is the school's content file in
 * data/schools/ rendered block by block, in the order the file lists them.
 * To change the page, edit that file; the template stays the same for every school.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SchoolHero from "@/components/school/SchoolHero";
import SchoolNav from "@/components/school/SchoolNav";
import SchoolContact from "@/components/school/SchoolContact";
import Intro from "@/components/school/blocks/Intro";
import Programmes from "@/components/school/blocks/Programmes";
import Chapters from "@/components/school/blocks/Chapters";
import Cards from "@/components/school/blocks/Cards";
import Leader from "@/components/school/blocks/Leader";
import People from "@/components/school/blocks/People";
import Careers from "@/components/school/blocks/Careers";
import Partners from "@/components/school/blocks/Partners";
import News from "@/components/school/blocks/News";
import Faq from "@/components/school/blocks/Faq";
import { schools } from "@/data/schools";
import type { Block } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import { pageMeta } from "@/lib/meta";
import s from "./page.module.css";

type Props = { params: Promise<{ school: string }> };

/** Only the schools in data/schools (or the CMS) have a page; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return schools.map((school) => ({ school: school.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { school: slug } = await params;
  const school = schools.find((x) => x.slug === slug);
  if (!school) return {};
  return pageMeta({ title: school.seo.title, description: school.seo.description, path: `/${school.slug}` });
}

/** Default backgrounds, so neighbouring blocks don't run together. A block's own `surface` wins. */
const defaultSurface: Record<Block["kind"], "plain" | "muted" | "tint"> = {
  intro: "plain", programmes: "muted", chapters: "plain", cards: "muted", leader: "tint",
  people: "plain", careers: "muted", partners: "plain", news: "plain", faq: "muted",
};

function BlockContent({ block: b }: { block: Block }) {
  switch (b.kind) {
    case "intro": return <Intro block={b} />;
    case "programmes": return <Programmes block={b} />;
    case "chapters": return <Chapters block={b} />;
    case "cards": return <Cards block={b} />;
    case "leader": return <Leader block={b} />;
    case "people": return <People block={b} />;
    case "careers": return <Careers block={b} />;
    case "partners": return <Partners block={b} />;
    case "news": return <News block={b} />;
    case "faq": return <Faq block={b} />;
  }
}

export default async function SchoolPage({ params }: Props) {
  const { school: slug } = await params;
  const school = schools.find((x) => x.slug === slug);
  if (!school) notFound();
  const blocks = school.sections.filter((b) => !b.hidden);
  const studyId = blocks.find((b) => b.kind === "programmes")?.id;

  return (
    <div className={s.school} data-hue={school.hue} id="top">
      <SchoolHero school={school} studyId={studyId} />
      <SchoolNav school={school} />
      {blocks.map((b) => (
        <section key={b.id} id={b.id} className={cx(s["s-block"], "band-sm")} data-kind={b.kind} data-surface-s={b.surface ?? defaultSurface[b.kind]} data-hue={b.hue} aria-labelledby={`${b.id}-title`}>
          <BlockContent block={b} />
        </section>
      ))}
      <SchoolContact school={school} />
    </div>
  );
}
