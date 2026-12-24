/**
 * Erika AI (SGTU's AI guide) search: POST /search { q } → { answer, sources: [{ title, url }] }.
 *
 * Claude answers from two places only: the site's own index (pages, faculties,
 * figures, published by the v3 site at /search-index.json) and web search
 * limited to sgtuniversity.ac.in. Sources are filtered to university domains
 * before they reach the browser.
 *
 * The site calls this service from the browser, so it checks the Origin,
 * caps query length and rate-limits per IP. The API key stays here.
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import Anthropic from "@anthropic-ai/sdk";

const PORT = Number(process.env.PORT ?? 4340);
const SITE_INDEX_URL = process.env.SITE_INDEX_URL ?? "http://localhost:4330/search-index.json";
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? "http://localhost:4330").split(",").map((s) => s.trim());
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
const RATE_LIMIT = Number(process.env.RATE_LIMIT_PER_MINUTE ?? 10);

const MODEL = "claude-opus-5-5";
const SEARCH_DOMAIN = "sgtuniversity.ac.in";
const SOURCE_HOSTS = [SEARCH_DOMAIN, "sgtu.in"]; // and their subdomains
const MAX_QUERY = 300;

const client = new Anthropic();

/* ── Site index ─────────────────────────────────────────────────────── */

let index: { text: string; loadedAt: number } | null = null;

async function siteIndex(): Promise<string> {
  if (index && Date.now() - index.loadedAt < 60 * 60 * 1000) return index.text;
  const res = await fetch(SITE_INDEX_URL);
  if (!res.ok) throw new Error(`Site index ${res.status} from ${SITE_INDEX_URL}`);
  index = { text: JSON.stringify(await res.json()), loadedAt: Date.now() };
  return index.text;
}

/* ── Claude ─────────────────────────────────────────────────────────── */

const INSTRUCTIONS = `You are Erika, SGT University's AI guide. If asked who you are, say so in one sentence. You answer questions from visitors to the SGT University website (Gurugram, Delhi NCR): prospective students, parents, current students, staff and researchers.

Ground every answer in the site index below or in pages you find with web_search (which only covers ${SEARCH_DOMAIN}). Do not use outside knowledge about the university. If neither source answers the question, say you could not find it and point to the closest page or the admissions helpline. Never guess fees, dates, cut-offs or eligibility: quote them only when a source states them, and name the academic year they apply to.

Write for a reader on a phone: plain text, no markdown, two to four short sentences, under 90 words. Answer the question first.

For sources, list one to three pages that back the answer, most useful first, using titles and URLs exactly as they appear in the index or the search results. A question about applying should include the admissions portal.`;

const ANSWER_SCHEMA = {
  type: "object",
  properties: {
    answer: { type: "string" },
    sources: {
      type: "array",
      items: {
        type: "object",
        properties: { title: { type: "string" }, url: { type: "string" } },
        required: ["title", "url"],
        additionalProperties: false,
      },
    },
  },
  required: ["answer", "sources"],
  additionalProperties: false,
};

type Answer = { answer: string; sources: { title: string; url: string }[] };

async function ask(q: string): Promise<Answer> {
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: "user", content: q }];
  const system: Anthropic.Beta.BetaTextBlockParam[] = [
    { type: "text", text: INSTRUCTIONS },
    { type: "text", text: `Site index (JSON):\n${await siteIndex()}`, cache_control: { type: "ephemeral" } },
  ];

  // Web search can pause a long turn; continue it a few times at most.
  for (let turn = 0; turn < 3; turn++) {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages,
      tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 3, allowed_domains: [SEARCH_DOMAIN] }],
      output_config: { effort: "low", format: { type: "json_schema", schema: ANSWER_SCHEMA } },
    });

    if (response.stop_reason === "pause_turn") {
      messages.push({ role: "assistant", content: response.content });
      continue;
    }
    if (response.stop_reason === "refusal") throw new HttpError(422, "This question can't be answered here.");
    if (response.stop_reason === "max_tokens") throw new HttpError(502, "The answer was cut off.");

    // The JSON answer is the text after the last tool block.
    const lastTool = response.content.findLastIndex((b) => b.type !== "text");
    const text = response.content
      .slice(lastTool + 1)
      .flatMap((b) => (b.type === "text" ? [b.text] : []))
      .join("");
    return clean(JSON.parse(text) as Answer);
  }
  throw new HttpError(502, "The search took too long.");
}

function isUniversityUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && SOURCE_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function clean(a: Answer): Answer {
  const seen = new Set<string>();
  const sources = a.sources
    .filter((s) => isUniversityUrl(s.url) && !seen.has(s.url) && seen.add(s.url))
    .slice(0, 3)
    .map((s) => ({ title: s.title.slice(0, 120), url: s.url }));
  return { answer: a.answer.trim(), sources };
}

/* ── HTTP ───────────────────────────────────────────────────────────── */

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function clientIp(req: IncomingMessage): string {
  const fwd = req.headers["x-forwarded-for"];
  if (TRUST_PROXY && typeof fwd === "string") return fwd.split(",")[0].trim();
  return req.socket.remoteAddress ?? "unknown";
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > 4096) throw new HttpError(413, "Request too large.");
    chunks.push(chunk as Buffer);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Send JSON: { \"q\": \"your question\" }.");
  }
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "600");
  }

  try {
    if (req.method === "GET" && req.url === "/health") return send(res, 200, { ok: true });
    if (req.url !== "/search") throw new HttpError(404, "Not found.");
    if (origin && !ALLOWED_ORIGINS.includes(origin)) throw new HttpError(403, "Origin not allowed.");
    if (req.method === "OPTIONS") return void res.writeHead(204).end();
    if (req.method !== "POST") throw new HttpError(405, "Use POST.");
    if (rateLimited(clientIp(req))) throw new HttpError(429, "Too many questions. Try again in a minute.");

    const body = (await readJson(req)) as { q?: unknown };
    const q = typeof body.q === "string" ? body.q.trim() : "";
    if (q.length < 2 || q.length > MAX_QUERY) throw new HttpError(400, `Ask a question of 2 to ${MAX_QUERY} characters.`);

    send(res, 200, await ask(q));
  } catch (err) {
    if (err instanceof HttpError) return send(res, err.status, { error: err.message });
    if (err instanceof Anthropic.RateLimitError) return send(res, 429, { error: "Busy right now. Try again shortly." });
    if (err instanceof Anthropic.AuthenticationError) {
      console.error("Anthropic authentication failed: check ANTHROPIC_API_KEY.");
      return send(res, 503, { error: "AI search is not configured." });
    }
    if (err instanceof Anthropic.APIError) {
      console.error(`Anthropic API error ${err.status}:`, err.message);
      return send(res, 502, { error: "AI search is unavailable." });
    }
    console.error(err);
    send(res, 500, { error: "Something went wrong." });
  }
});

server.listen(PORT, () => {
  console.log(`AI search on http://localhost:${PORT}/search (index: ${SITE_INDEX_URL})`);
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    console.warn("No ANTHROPIC_API_KEY set: add it to apps/ai-search/.env, or questions will fail and the site will fall back to Google.");
  }
});
