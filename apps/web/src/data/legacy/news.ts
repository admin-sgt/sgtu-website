import { img } from "@/lib/media";
import { latestNews } from "./news.generated";
import type { NewsItem } from "./types";

/** Items whose image is a designed poster: templates frame these instead of cropping. */
const posters = new Set([
  "3-day-radio-programme-production-workshop-smcf",
  "celebrates-world-pharmacist-day",
  "haryanas-only-qci-a-grade-accredited-pharmacy-institution",
  "jagran-film-festival-2026",
  "organises-entrepreneur-achievers-galaxy-award",
]);

/** Homepage stories that are not in the dated listings. */
const curated: NewsItem[] = [
  {
    slug: "the-impact-rankings-2026",
    title: "SGT ranked 601–800 in the THE Impact Rankings 2026, and 61st in the world for health",
    date: null,
    category: "Achievement",
    school: null,
    summary:
      "SGT University has secured an overall global rank of 601–800 in the Times Higher Education (THE) Impact Rankings 2026, with 61st place for Good Health and Well-being (SDG 3) and 98th for Zero Hunger (SDG 2).",
    body: [
      "We are proud to be recognized in the Times Higher Education (THE) Impact Rankings 2026, reflecting our commitment to creating a better world through education and action.",
      "SDG rankings: Good Health and Well-being (SDG 3) 61st; Zero Hunger (SDG 2) 98th; Gender Equality (SDG 5) 401–600; Partnerships for the Goals (SDG 17) 401–600; Quality Education (SDG 4) 601–800.",
    ],
    image: img("/media/site/the-impact-ranking.jpg", "THE Impact Rankings 2026 results for SGT University by Sustainable Development Goal"),
    poster: true,
    legacyUrl:
      "https://sgtuniversity.ac.in/life-at-sgt/blogs/sgt-university-ranked-among-the-worlds-top-universities-in-the-impact-rankings-2026",
  },
  {
    slug: "justice-rajesh-bindal-honorary-distinguished-jurist",
    title: "Justice Rajesh Bindal, former judge of the Supreme Court, joins the School of Law",
    date: null,
    category: "News",
    school: "law",
    summary:
      "The School of Law welcomes Hon'ble Mr. Justice Rajesh Bindal, Former Judge of the Supreme Court of India, as an Honorary Distinguished Jurist.",
    body: [
      "The School of Law, SGT University, is honored to extend a warm welcome to Hon'ble Mr. Justice Rajesh Bindal, Former Judge of the Supreme Court of India, as an Honorary Distinguished Jurist.",
      "Justice Bindal's extensive judicial experience and profound contributions to the Indian legal system bring an invaluable dimension to our academic and research environment. His guidance will play a pivotal role in enriching our academic initiatives, mentoring legal scholars, and inspiring the next generation of legal professionals to strive for excellence, integrity, and justice.",
    ],
    image: img("/media/site/justice-rajesh-bindal.jpg", "Hon'ble Mr. Justice Rajesh Bindal, Former Judge, Supreme Court of India"),
    poster: true,
    legacyUrl:
      "https://www.linkedin.com/posts/sgt-university-faculty-of-law_sgtuniversity-schooloflaw-legaleducation-activity-7491852596597411840-VLRF/",
  },
];

/** Newest first; undated items follow the dated ones. */
export const news: NewsItem[] = [...latestNews.map((n) => ({ ...n, poster: posters.has(n.slug) })), ...curated].sort(
  (a, b) => (b.date ?? "").localeCompare(a.date ?? ""),
);

/** Homepage selection: one lead photograph, then a mix. */
export const homeNews = [
  "womenastic-top-6-startup-undp-2026",
  "the-impact-rankings-2026",
  "winner-at-the-icc-national-nursing-excellence-awards-2026",
  "sgt-university-ultratech-cement-mou-centre-of-excellence",
  "justice-rajesh-bindal-honorary-distinguished-jurist",
]
  .map((slug) => news.find((n) => n.slug === slug))
  .filter((n): n is NewsItem => Boolean(n));

export function getNews(slug: string) {
  return news.find((n) => n.slug === slug);
}

export function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(
    new Date(iso + "T00:00:00+05:30"),
  );
}
