// @ts-check
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { NOT_WORDS, readable } from "../src/lib/cms-words.ts";

/**
 * Makes the words that stand in the templates of the six schools editable in the CMS, without touching the templates: while a page is
 * compiled, each text in it is passed through `line` of src/lib/cms.ts, which gives the CMS's version or else the text itself. A picture
 * that a template imports goes through `swap` in the same way. Words in the data files go through `words` there.
 *
 * Works only with a CMS, or when CMS_RECORD names a file: then the build writes down every text and picture that passes, and
 * cms/scripts/seed-v3.mjs fills the CMS's "Page text" entries from that list.
 */

/** The folders of each school: [route, folder in src and in src/components]. */
const SCHOOLS = { fashion: "design", cm: "business", pharmacy: "pharmacy", ims: "ayurveda", medical: "medicine", fnys: "naturopathy" };
const title = (/** @type {string} */ s) => s.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase()).replace(/^(nmc|ncism|bnys)\b/i, (c) => c.toUpperCase());

/** Which entry holds a template's words. Undefined: not one of the six schools' templates. @param {string} file below src @returns {{ key: string, title: string } | undefined} */
export function entryOf(file) {
  const [top, name, ...rest] = file.replace(/\.astro$/, "").split("/");
  if (top === "components" && Object.values(SCHOOLS).includes(name ?? "")) return { key: `${name}/home`, title: "Home page: headings and labels" };
  if (Object.values(SCHOOLS).includes(top) && name) return { key: `${top}/shared`, title: "All inner pages: menu and labels" };
  const school = top === "pages" && SCHOOLS[/** @type {keyof typeof SCHOOLS} */ (name)];
  if (!school) return;
  if (!rest.length) return { key: `${school}/home`, title: "Home page: headings and labels" };
  const last = rest.at(-1), folder = rest.slice(0, -1).join("/");
  if (last === "index") return { key: `${school}/${folder}`, title: title(folder) };
  if (last === "[slug]") return { key: `${school}/${folder}/every`, title: `${title(folder)}: headings on every page` };
  return { key: `${school}/${rest.join("/")}`, title: title(/** @type {string} */ (last)) };
}

const ENTITIES = { amp: "&", nbsp: "\u00a0", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", middot: "·", hellip: "…", lt: "<", gt: ">", quot: '"' };
/** @param {string} t @returns {string | null} null when there is an entity this does not know */
const decode = (t) => { let bad = false; const out = t.replace(/&(#?\w+);/g, (all, n) => ENTITIES[/** @type {keyof typeof ENTITIES} */ (n)] ?? ((bad = true), all)); return bad ? null : out; };

const PLACES = { h1: "Page heading", h2: "Heading", h3: "Small heading", h4: "Small heading", p: "Paragraph", li: "List", a: "Link", dt: "Label", dd: "Fact", summary: "Opening line", small: "Small text", strong: "Bold text", span: "Text", figcaption: "Caption", button: "Button", description: "Description for Google", alt: "What the photo shows", label: "Label", title: "Title", text: "Text" };
const SHOWN = new Set(["title", "text", "lead", "description", "label", "kicker", "note", "name"]);

/**
 * The template with its words passed through the CMS, and the list of them.
 * @param {string} source @param {(s: string) => any} parse
 * @returns {{ code: string, lines: { text: string, where: string }[] } | undefined}
 */
export function wire(source, parse) {
  /* The parser counts bytes' worth of UTF-16 units as JavaScript does; every cut below is checked against the source all the same. */
  const { ast } = parse(source), root = typeof ast === "string" ? JSON.parse(ast) : ast;
  /** @type {{ start: number, end: number, by: string }[]} */
  const cuts = [], lines = /** @type {{ text: string, where: string }[]} */ ([]);
  const call = (/** @type {string} */ text, /** @type {string} */ where) => { lines.push({ text: text.replace(/\s+/g, " "), where: PLACES[/** @type {keyof typeof PLACES} */ (where)] ?? title(where) }); return `$line(${JSON.stringify(text)})`; };

  /** @param {any} n @param {boolean} shown whether a text here would be read on the page @param {string} where */
  const walk = (n, shown, where) => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) { for (const x of n) walk(x, shown, where); return; }
    switch (n.type) {
      case "AstroFrontmatter": return walk(n.program?.body, false, "text");
      case "ImportDeclaration": case "TSTypeAliasDeclaration": case "TSInterfaceDeclaration": case "ExportNamedDeclaration": case "ExportDefaultDeclaration": case "AstroScript": return;
      case "VariableDeclarator": {
        const name = n.id?.name ?? "";
        // `about` is the page's description for machines; its words come from the same texts
        return walk(n.init, !/^(about|to|order|organisation|picks|rows|unsharp|files|asked|arteries|ld|graph|jsonLd|schema|structured)$/.test(name) && !/^(Literal|TemplateLiteral)$/.test(n.init?.type) || (n.init?.type === "Literal" && /\s/.test(String(n.init.value))), name);
      }
      case "JSXElement": {
        const tag = n.openingElement.name?.name ?? "";
        if (/^(script|style)$/.test(tag)) return;
        for (const a of n.openingElement.attributes) attribute(a, tag);
        return walk(n.children, true, /^[a-z]/.test(tag) ? tag : where);
      }
      case "JSXText": case "AstroText": {
        const raw = source.slice(n.start, n.end), core = raw.trim(), text = decode(core);
        if (!core || text === null || !/\p{L}{2}|\d/u.test(text) || /[<{]/.test(core)) return;
        const at = n.start + raw.indexOf(core);
        cuts.push({ start: at, end: at + core.length, by: `{${call(text, where)}}` });
        return;
      }
      case "JSXExpressionContainer": return walk(n.expression, shown, where);
      case "Literal": {
        if (shown && !/^@/.test(where) && typeof n.value === "string" && readable(n.value) && /^["']/.test(source.slice(n.start, n.end))) cuts.push({ start: n.start, end: n.end, by: call(n.value, where) });
        return;
      }
      case "ConditionalExpression": walk(n.test, false, where); walk(n.consequent, shown, where); return walk(n.alternate, shown, where);
      case "BinaryExpression": { const sum = n.operator === "+"; walk(n.left, sum && shown, where); return walk(n.right, sum && shown, where); }
      case "CallExpression": case "NewExpression":
        // A list that is only there to find other things by, or to look pictures up, is not for reading
        if (n.callee?.type === "MemberExpression" && n.callee.object?.elements?.[0]?.type !== "ObjectExpression" && /\.find\(|=== (name|title|label|area|q)\b|\bmedia\(|\b(story|article|programme|album)\)?\(?/.test(n.arguments.map((/** @type {any} */ a) => source.slice(a.start, a.end)).join())) walk(n.callee, false, where);
        else walk(n.callee, shown, where);
        return walk(n.arguments, false, where);
      case "MemberExpression": walk(n.object, shown, where); return walk(n.property, false, where);
      case "Property": {
        const name = n.key?.name ?? n.key?.value ?? "";
        if (n.computed) walk(n.key, false, where);
        return walk(n.value, shown && !NOT_WORDS.test(name), name || where);
      }
      case "ArrowFunctionExpression": case "FunctionExpression": case "FunctionDeclaration": return walk(n.body, shown || n.body?.type !== "BlockStatement", where);
      default:
        if (/^TS(?!As|Satisfies|NonNull)/.test(n.type ?? "")) return;
        for (const [k, v] of Object.entries(n)) if (k !== "type" && v && typeof v === "object") walk(v, shown, where);
    }
  };
  /** @param {any} a @param {string} tag */
  const attribute = (a, tag) => {
    const name = a.name?.name ?? "", own = /^[A-Z]/.test(tag), words = name === "alt" || (own && SHOWN.has(name));
    if (a.type !== "JSXAttribute") return walk(a.argument, false, name);
    if (!a.value) return;
    if (a.value.type === "Literal") {
      const text = decode(a.value.value);
      if (words && text !== null && readable(text)) cuts.push({ start: a.value.start, end: a.value.end, by: `{${call(text, name)}}` });
      return;
    }
    walk(a.value, words || (own && !NOT_WORDS.test(name) && name !== "about") || (own && name === "photo"), name);
  };
  walk(root.frontmatter, false, "text");
  walk(root.body ?? root.children, true, "text");

  const head = source.match(/^\s*---\r?\n/);
  if (!head || (!cuts.length && !/^import \w+ from "@\/media\//m.test(source))) return;
  let code = source;
  for (const c of cuts.sort((a, b) => b.start - a.start)) code = code.slice(0, c.start) + c.by + code.slice(c.end);
  /** @type {string[]} */
  const pictures = [];
  code = code.replace(/^import (\w+) from ("@\/media\/[^"]+\.(?:webp|jpe?g|png)");/gm, (_, name, from) => { pictures.push(`const ${name} = $swap($$${name});`); return `import $$${name} from ${from};`; });
  return { code: `${head[0]}import { lineOf as $lineOf, swapOf as $swapOf } from "@/lib/cms";\nconst $line = $lineOf($KEY), $swap = $swapOf($KEY);\n${pictures.join("\n")}\n${code.slice(head[0].length)}`, lines };
}

/** @param {{ url?: string, record?: string }} options @returns {import("astro").AstroIntegration} */
export default function cmsWords({ url, record }) {
  return {
    name: "cms-words",
    hooks: {
      "astro:config:setup": async ({ config, updateConfig }) => {
        if (!url && !record) return;
        const src = fileURLToPath(config.srcDir);
        // Astro's own parser
        const require = createRequire(import.meta.url), at = createRequire(require.resolve("astro/package.json")).resolve("@astrojs/compiler-rs");
        const { parse } = await import(pathToFileURL(at).href);
        updateConfig({
          vite: {
            define: { "import.meta.env.CMS_RECORD": JSON.stringify(Boolean(record)) },
            plugins: [{
              name: "cms-words", enforce: "pre",
              transform: {
                order: "pre",
                handler(source, id) {
                  if (!id.endsWith(".astro")) return;
                  const entry = entryOf(relative(src, id));
                  if (!entry) return;
                  const wired = wire(source, parse);
                  if (!wired) return;
                  if (record) note(entry, wired.lines);
                  return { code: wired.code.replaceAll("$KEY", () => JSON.stringify(entry.key)), map: null };
                },
              },
            }],
          },
        });
      },
      "astro:build:done": ({ logger }) => {
        if (!record) return;
        const all = [...book().values()].sort((a, b) => a.key.localeCompare(b.key)).map((e) => ({ key: e.key, title: e.title, words: [...e.words].map(([text, where]) => ({ where, text })), pictures: [...e.pictures].map(([source, where]) => ({ where, source })) }));
        writeFileSync(record, `${JSON.stringify(all.filter((e) => e.words.length || e.pictures.length), null, 1)}\n`);
        logger.info(`${all.length} pages' words and pictures written to ${record}`);
      },
    },
  };
}

/** What has been recorded: shared with src/lib/cms.ts, which runs in the same process. @returns {Map<string, { key: string, title: string, words: Map<string, string>, pictures: Map<string, string> }>} */
const book = () => (/** @type {any} */ (globalThis).__cmsBook ??= new Map());
/** @param {{ key: string, title: string }} entry @param {{ text: string, where: string }[]} lines */
function note(entry, lines) {
  const e = book().get(entry.key) ?? { ...entry, words: new Map(), pictures: new Map() };
  book().set(entry.key, e);
  e.title = entry.title;
  for (const l of lines) if (!e.words.has(l.text)) e.words.set(l.text, l.where);
}
