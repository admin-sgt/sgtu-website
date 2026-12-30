/** Picture sizes for `widths` and `sizes`, so a screen downloads a file close to the size it shows. */
type Shape = { width: number; height: number };

/** The widths given, with more between them wherever the next is over a third wider. */
export const steps = (...marks: number[]) =>
  marks.flatMap((from, i) => {
    const to = marks[i + 1];
    if (!to || to <= from) return [from];
    const parts = Math.ceil(Math.log(to / from) / Math.log(1.34));
    return Array.from({ length: parts }, (_, n) => (n ? Math.round((from * (to / from) ** (n / parts)) / 20) * 20 : from));
  });

/** How much wider than its frame a picture is drawn when it fills a frame of the given shape and is cropped at the sides. */
export const spread = (picture: Shape, shape: number) => Math.max(1, picture.width / picture.height / shape);
/** The same as a `sizes` length, for a frame `frame` vw wide. */
export const vw = (picture: Shape, frame: number, shape: number) => `${Math.ceil(frame * spread(picture, shape))}vw`;

/** The format for pictures. AVIF takes seconds to make, and the dev server makes each picture while the page waits, so there it is WebP. */
export const best = import.meta.env.DEV ? "webp" : "avif";
