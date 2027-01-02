/** Which texts of the data files and templates are words on a page. Shared by lib/cms.ts and integrations/cms-words.mjs. */

/** Properties and attributes that are never words on the page: names and addresses that the code uses. */
export const NOT_WORDS = /^(@.*|ids?|slug|href|url|path|page|file|folder|src|at|icon|hue|level|form|scale|kind|key|class|style|sizes|widths|formats|surface|layout|department|from|live|row|look|tone|act|type|to|rel|target|width|height|school|story|map|phoneHref|loading|ext|cut)$/;

/** Whether a text is something to read, not an address, a file, a measure or a name that the code uses. */
export const readable = (t: string) =>
  /\p{L}{2}|\d/u.test(t) && !/^(https?:|mailto:|tel:|\/|#|\.|\(m(in|ax)-)/.test(t) && !/^[a-z]+([-_][a-z0-9]+)*$/.test(t) && !/^(h[1-6]|P\d+Y(\d+M)?|M[\d.]+[ ,][-\d.].*)$/.test(t) && !/^[-\d.]+(%|rem|px|vw)( [-\d.]+(%|rem|px|vw)?)*$/.test(t)
  && !/^\d{4}-\d\d(-\d\d)?$/.test(t) && !/\.(webp|jpe?g|png|svg|pdf|html)$/i.test(t);
