/** For visitors on a slow or metered connection, or a very small phone: 3D and film stay away, and the still pictures do the work. */
const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
export const light = !!n.connection?.saveData || /2g|3g/.test(n.connection?.effectiveType ?? "") || (n.deviceMemory ?? 8) <= 2;

/** Resolves once the page has loaded and the browser has a quiet moment. */
export const settled = () =>
  new Promise<void>((go) => {
    const rest = () => ("requestIdleCallback" in window ? requestIdleCallback(() => go(), { timeout: 1500 }) : setTimeout(go, 200));
    if (document.readyState === "complete") rest();
    else addEventListener("load", rest, { once: true });
  });

/** Fetches something heavy, or fails at once on a light visit, which leaves the still picture in place. */
export const heavy = <T>(get: () => Promise<T>): Promise<T> => (light ? Promise.reject(new Error("Kept light")) : get());
