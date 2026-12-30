/**
 * Whether the visitor's connection is too weak for things that only decorate, or they asked to save data. The 3D scenes ask this before
 * they are fetched; their still pictures stay instead. Browsers that do not tell (Safari, Firefox) count as fast.
 * The measured speed (`downlink`) is not used: it is often far too low at the start of a visit.
 */
type Connection = { saveData?: boolean; effectiveType?: string };
export const weak = () => {
  const c = (navigator as Navigator & { connection?: Connection }).connection;
  return !!c && (!!c.saveData || /2g|3g/.test(c.effectiveType ?? ""));
};
/** Runs once the page itself has arrived, so that what is fetched then does not hold up the first view. */
export const afterLoad = (run: () => void) => {
  const soon = () => { setTimeout(run); };
  if (document.readyState === "complete") soon(); else addEventListener("load", soon, { once: true });
};
