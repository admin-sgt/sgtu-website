/**
 * Journey analytics. Records anonymous choices (which answers people pick,
 * whether they carry on or start afresh) as events on window.dataLayer, the
 * standard hand-off point for Google Tag Manager and most analytics tools.
 *
 * Nothing leaves the visitor's browser until the university adds an
 * analytics tool that reads dataLayer. Only choice ids are recorded, never
 * names, contact details or free text.
 */
type Event = { event: string } & Record<string, string | number | boolean>;
declare global { interface Window { dataLayer?: Event[] } }

export const track = (event: string, data: Record<string, string | number | boolean> = {}) => {
  (window.dataLayer ??= []).push({ event, ...data });
};
