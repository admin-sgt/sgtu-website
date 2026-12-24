/**
 * The step navigation at the top of the Info for decision pages: a progress
 * rail with one stop per step. Each stop has its own icon and colour, shows
 * a tick once done, and done stops can be clicked to go back.
 *
 * Used on the decision pages, where it shows how the visitor got there:
 * the done stops link back to the journey. `current` is 1-based.
 * Styles: styles/journey.css (a global sheet, so no CSS Module here). Made for five steps.
 */
import Icon from "@/components/Icon";

type Step = { label: string; icon: string; hue: string; edit?: string; href?: string };
type Props = { steps: Step[]; current: number; label?: string };

export default function JourneySteps({ steps, current, label = "Your journey" }: Props) {
  return (
    <nav className="jn" aria-label={label} data-steps="" data-current={current}>
      <p className="jn-count" data-steps-count="">Step {current} of {steps.length}</p>
      <ol className="jn-rail">
        {steps.map((s, i) => {
          const state = i + 1 < current ? "done" : i + 1 === current ? "current" : "todo";
          const inner = (
            <>
              <span className="jn-dot" aria-hidden="true">
                <span className="jn-icon"><Icon name={s.icon} size={20} /></span>
                <span className="jn-tick"><Icon name="check" size={20} /></span>
              </span>
              <span className="jn-text">
                <span className="jn-label">{s.label}</span>
                <span className="jn-answer" data-step-answer="" />
              </span>
            </>
          );
          return (
            <li key={s.label} className="jn-step" data-step={i + 1} data-state={state} data-hue={s.hue} aria-current={state === "current" ? "step" : undefined}>
              {s.href ? (
                <a className="jn-hit" href={s.href}>{inner}</a>
              ) : s.edit ? (
                <button type="button" className="jn-hit" data-step-edit={s.edit}>{inner}</button>
              ) : (
                <span className="jn-hit">{inner}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
