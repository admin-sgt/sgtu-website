/**
 * The decision page at the end of the Future Students journey.
 * Top to bottom: the shortlist side by side (pick one), the four checks to
 * make before applying (the visitor's priorities first), then one clear
 * action: Apply Now, with a counsellor as the fallback.
 *
 * The shortlist comes from ?p=a,b,c (or what this browser saved), so
 * Decide.tsx (a client component) builds it in the browser from
 * data/programmes.ts. Without JavaScript the page shows the checks and the
 * Apply Now band, which still work on their own.
 */
import { pageMeta } from "@/lib/meta";
import JourneySteps from "@/components/journey/JourneySteps";
import { journeyPath } from "@/data/journeys/future-students";
import Decide from "./Decide";

export const metadata = pageMeta({
  title: "Future Students: compare and decide",
  description: "Compare your shortlisted SGT University programmes side by side, check eligibility, fees and careers, then apply.",
  path: "/for/future-students/decide",
});

export default function FutureStudentsDecidePage() {
  return (
    <>
      <section className="fj-head" aria-labelledby="dc-title">
        <div className="wrap">
          <p className="kicker">Info for · Future Students</p>
          <h1 id="dc-title">Compare, <em>decide</em>, apply.</h1>
          <p className="fj-lead">Your shortlist side by side. Pick the one that feels right, tick off the essentials, and apply when you&apos;re ready.</p>
          <JourneySteps current={5} steps={[
            { label: "Your stage", icon: "graduation-cap", hue: "cyan", href: journeyPath },
            { label: "Interests", icon: "heart", hue: "magenta", href: journeyPath },
            { label: "Priority", icon: "award", hue: "gold", href: journeyPath },
            { label: "Shortlist", icon: "check-circle", hue: "mint", href: journeyPath },
            { label: "Decide & apply", icon: "form", hue: "sky" },
          ]} />
        </div>
      </section>

      <Decide />
    </>
  );
}
