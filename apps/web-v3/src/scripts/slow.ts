/** For visitors on a slow or metered connection, or a very small phone: 3D and film stay away, and the still pictures do the work. */
const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
export const light = !!n.connection?.saveData || /2g|3g/.test(n.connection?.effectiveType ?? "") || (n.deviceMemory ?? 8) <= 2;

/** Resolves as soon as the first screen has been drawn. It does not wait for the page's other pictures, so what moves starts moving at once. */
export const painted = () => new Promise<void>((go) => requestAnimationFrame(() => setTimeout(go)));

/** Fetches something heavy, or fails at once on a light visit, which leaves the still picture in place. */
export const heavy = <T>(get: () => Promise<T>): Promise<T> => (light ? Promise.reject(new Error("Kept light")) : get());
