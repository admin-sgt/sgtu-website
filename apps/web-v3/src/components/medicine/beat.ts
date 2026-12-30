/** One heartbeat, shared by the heart (heart.ts) and the trace under the headline, so that both always show the same moment. */
export const BEAT = 1.5; // seconds: a heart at rest

const bump = (f: number, at: number, wide: number) => Math.exp(-(((f - at) / wide) ** 2));
/** The electrocardiogram at a moment of the beat, 0 to 1: P before the atria contract, QRS before the ventricles do, T as they relax. */
export const ecg = (f: number) => 0.12 * bump(f, 0.13, 0.03) - 0.13 * bump(f, 0.252, 0.009) + bump(f, 0.271, 0.0105) - 0.25 * bump(f, 0.292, 0.011) + 0.25 * bump(f, 0.5, 0.05);

/** The trace: `beats` beats side by side, each `wide` long, on a line at `y`, `tall` from the line to the top of R. */
export const TRACE = { beats: 5, wide: 300, y: 96, tall: 82, width: 1500, height: 128 };
export const traceY = (f: number) => TRACE.y - TRACE.tall * ecg(f);
export function trace() {
  const d: string[] = [];
  for (let b = 0; b < TRACE.beats; b++) for (let x = b ? 1 : 0; x <= TRACE.wide; x += x > 72 && x < 94 ? 1 : 4) d.push(`${b * TRACE.wide + x} ${traceY(x / TRACE.wide).toFixed(1)}`);
  return `M${d.join("L")}`;
}
