/**
 * The decision page at the end of the Parents & Guardians journey.
 * Top to bottom: a cost planner (the family's own figures, from the fee PDFs
 * for their child's field), a checklist of questions for the campus visit
 * (their concerns ticked first) that prints or saves as PDF, then one clear
 * action: Book a Campus Visit, with a call, directions and Apply Now.
 *
 * Decide.tsx (a client component) reads ?stage=&interest=&concerns= from the
 * journey. Without JavaScript the planner's fields and the checklist still
 * show; only the totals need it.
 */
import { pageMeta } from "@/lib/meta";
import JourneySteps from "@/components/journey/JourneySteps";
import ErikaPrompts from "@/components/journey/ErikaPrompts";
import { faculties } from "@/data/site";
import { feeBySchool, interests } from "@/data/journeys/future-students";
import { parentsPath, visitFields } from "@/data/journeys/parents";
import Decide from "./Decide";
import "./print.css";

export const metadata = pageMeta({
  title: "Parents & Guardians: plan the cost and visit",
  description: "Work out a year at SGT University with your own figures, prepare your questions, and book a campus visit.",
  path: "/for/parents/decide",
});

const feeLinks = faculties.filter((f) => feeBySchool[f.slug]).map((f) => ({ slug: f.slug, name: f.name, href: feeBySchool[f.slug] }));
const interestFields = Object.fromEntries(interests.map((i) => [i.id, { schools: i.schools, field: visitFields[i.id] ?? "" }]));

export default function ParentsDecidePage() {
  return (
    <>
      <section className="fj-head" aria-labelledby="pd-title">
        <div className="wrap">
          <p className="kicker">Info for · Parents &amp; Guardians</p>
          <h1 id="pd-title">Plan the cost, then <em>come and see</em>.</h1>
          <p className="fj-lead">Add up a year at SGT with your own figures, take your questions with you, and book a visit with the admissions team.</p>
          <JourneySteps current={5} steps={[
            { label: "Your child", icon: "users", hue: "cyan", href: parentsPath },
            { label: "Their interest", icon: "heart", hue: "magenta", href: parentsPath },
            { label: "Your concerns", icon: "info", hue: "gold", href: parentsPath },
            { label: "Family plan", icon: "file", hue: "mint", href: parentsPath },
            { label: "Cost & visit", icon: "calendar", hue: "sky" },
          ]} />
        </div>
      </section>

      <Decide feeLinks={feeLinks} fields={interestFields} />

      <ErikaPrompts text="Erika is SGT's AI guide. Get quick answers now, in your own words, and save the visit for what you want to see in person." prompts={["What should we bring to the Admission Cell?", "What does the hostel fee include?", "Which bus routes run near Delhi?"]} />
    </>
  );
}
