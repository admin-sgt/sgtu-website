/** Titles: escape, then set one *word* in italics. Content files are ours, but escape anyway. */
export function titleHtml(s: string) {
  const esc = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/** A file under sgtuniversity.ac.in/assets, with spaces and "&" escaped as the server needs. */
export const asset = (path: string) =>
  "https://sgtuniversity.ac.in" + path.split("/").map((p) => encodeURIComponent(p)).join("/");
