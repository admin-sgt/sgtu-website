# Running the project locally

How to run **every app in this monorepo at once**, what each one is, which port it
uses, and the credentials you need. This is the practical "how do I start it" guide;
`README.md` explains the design system and architecture.

> Snapshot date: 2026-12-28 · macOS (Apple Silicon) · Node 24 · pnpm 12

---

## 1. What is in here

This repo is a **pnpm monorepo** that holds **several versions of the SGT University
website** built in parallel (to compare approaches), plus supporting services. So yes —
it is **multiple tech stacks** on purpose.

| # | App | Folder | Tech stack | What it is |
|---|-----|--------|-----------|------------|
| 1 | `@sgtu/web` | `apps/web` | **Astro 7** | The main website (v1): landing + microsites |
| 2 | `@sgtu/web-v2` | `apps/web-v2` | **Astro 7** | Website redesign v2 |
| 3 | `@sgtu/web-v3` | `apps/web-v3` | **Astro 7** | Website redesign v3 (used by `dev:all`) |
| 4 | `@sgtu/web-v4` | `apps/web-v4` | **Next.js 16 + React 19** | Website redesign v4 (different framework) |
| 5 | `@sgtu/styleguide` | `apps/styleguide` | **Astro 7** | Design-system reference docs |
| 6 | `@sgtu/ai-search` | `apps/ai-search` | **Node + TypeScript** (Anthropic SDK) | Backend API for AI site search |
| 7 | `cms` | `cms` | **Strapi 5 + React 18** | Headless CMS (content admin) |
| — | `@sgtu/design-system` | `packages/design-system` | Astro components + tokens | Shared UI library (not a server) |

> **Note:** `cms` is **not** part of the pnpm workspace (the workspace only covers
> `apps/*` and `packages/*`). It is a standalone Strapi project and needs its **own
> `npm install`**, not `pnpm install`.

---

## 2. Prerequisites

- **Node 22.12+** (24.x works; `pnpm tokens` wants 22.18+)
- **pnpm 12** — `corepack enable` or `npm i -g pnpm`
- Xcode Command Line Tools (for Strapi's native `better-sqlite3` build) — `xcode-select --install`

---

## 3. Ports at a glance

| App | URL | Notes |
|-----|-----|-------|
| web (v1) | http://localhost:4321 | Open in browser |
| styleguide | http://localhost:4322 | Open in browser |
| web-v2 | http://localhost:4325 | Open in browser |
| web-v3 | http://localhost:4330 | Open in browser |
| web-v4 (Next.js) | http://localhost:4350 | Open in browser |
| ai-search | http://localhost:4340/search | **API only — accepts `POST`**, a `GET` returns `405` |
| Strapi CMS | http://localhost:1337/admin | Admin panel (login below) |

---

## 4. Quick start — run everything

Run these from the repo root. The Astro apps start as a **detached daemon** (the command
returns immediately but the server keeps running); the Next.js, ai-search and Strapi
servers run in the foreground, so start each in its own terminal tab (or background them).

```bash
# 0. one-time install
pnpm install                 # installs apps/* and packages/* (NOT cms)

# 1. Astro apps (each returns immediately — it daemonizes)
pnpm dev                     # web          -> http://localhost:4321
pnpm dev:styleguide          # styleguide   -> http://localhost:4322
pnpm dev:v2                  # web-v2       -> http://localhost:4325
pnpm dev:v3                  # web-v3       -> http://localhost:4330

# 2. Next.js app (stays in foreground — use its own terminal tab)
pnpm dev:v4                  # web-v4       -> http://localhost:4350

# 3. AI search API (needs a key to actually answer — see section 6)
pnpm dev:ai                  # ai-search    -> http://localhost:4340/search

# 4. Strapi CMS (one-time setup below, then:)
cd cms && npm run dev        # Strapi       -> http://localhost:1337/admin
```

Health-check all ports in one go:

```bash
for p in 4321 4322 4325 4330 4350; do
  printf "%s -> " "$p"; curl -s -o /dev/null -w "%{http_code}\n" http://localhost:$p/
done
curl -s -o /dev/null -w "ai-search(405=ok) -> %{http_code}\n" http://localhost:4340/search
curl -s -o /dev/null -w "strapi -> %{http_code}\n" http://localhost:1337/admin
```

A healthy run shows `200` for all except ai-search, which shows `405` (it only takes POST).

---

## 5. Strapi CMS — setup & login

Strapi is a standalone project, so it needs a separate install and an `.env`.

### One-time setup

```bash
cd cms
npm install                                     # standalone, not pnpm

# create .env (sqlite DB + random secrets). Example in cms/.env.example
# a ready .env already exists in this repo for local dev.

npm run dev                                      # starts on :1337, builds the admin panel
```

> **Native module gotcha (npm 11 supply-chain policy):** npm 11 blocks package install
> scripts by default (`allow-scripts = [""]`), so Strapi's native SQLite driver and the
> admin bundler don't build and you get `Cannot find module 'better-sqlite3'`. Fix:
> ```bash
> cd cms
> npm install better-sqlite3 --save
> npm install-scripts approve better-sqlite3 esbuild @swc/core fsevents core-js-pure
> npm rebuild better-sqlite3 --foreground-scripts
> ```

### Login — admin credentials

Strapi has **no default login**. A local admin account was created for this repo:

| Field | Value |
|-------|-------|
| URL | http://localhost:1337/admin |
| Email (username) | `admin@sgtu.local` |
| Password | `SgtuAdmin@2026` |

> ⚠️ **Local development only.** These credentials live in the local SQLite DB
> (`cms/.tmp/data.db`, git-ignored). Do **not** reuse this password anywhere real, and
> create proper accounts before any deployment.

Create another admin from the CLI if needed:

```bash
cd cms
npm run strapi -- admin:create-user \
  --firstname=Your --lastname=Name \
  --email=you@example.com --password='ChangeMe@2026'
# password needs: 8+ chars, upper + lower + a number
```

---

## 6. AI search — API key

`apps/ai-search` is an HTTP API that answers site-search questions using the Anthropic
API. It **starts without a key** but every question then fails and the site falls back to
Google. To make it actually answer:

```bash
# apps/ai-search/.env
ANTHROPIC_API_KEY=sk-ant-...          # <-- add your key
SITE_INDEX_URL=http://localhost:4330/search-index.json   # needs web-v3 running
ALLOWED_ORIGINS=http://localhost:4330
PORT=4340
```

Then restart `pnpm dev:ai`. It reads the search index from **web-v3 (:4330)**, so keep
that running too. Test it:

```bash
curl -s -X POST http://localhost:4340/search \
  -H "Content-Type: application/json" \
  -d '{"question":"how do I apply?"}'
```

---

## 7. There is no public "login page"

The websites are **informational** (landing page, faculty microsites, admissions, news,
programmes). There is **no visitor login / sign-up** anywhere in `apps/*`. The only login
in the whole repo is the **Strapi admin panel** above, which is for content editors, not
site visitors.

---

## 8. `pnpm dev:all` (the scripted combo)

`scripts/dev.sh` runs a curated combo — **Postgres → Strapi → web-v3**, plus ai-search on
request — and tags all logs in one terminal. Unlike section 4 (which uses sqlite), this
script expects **PostgreSQL**.

```bash
pnpm dev:all               # CMS + web-v3
scripts/dev.sh --seed      # also seed schools into Strapi
scripts/dev.sh --ai        # also start ai-search (needs ANTHROPIC_API_KEY)
scripts/dev.sh --no-cms    # web-v3 only (builds from src/data when CMS is down)
scripts/dev.sh --help
```

---

## 9. Stopping everything

```bash
# Astro apps (run inside each app folder, or pass the port)
cd apps/web && npx astro dev stop
cd apps/web-v2 && npx astro dev stop
cd apps/web-v3 && npx astro dev stop
cd apps/styleguide && npx astro dev stop

# Next.js / ai-search / Strapi: Ctrl-C in their terminal, or free the ports:
for p in 4350 4340 1337; do lsof -ti tcp:$p | xargs kill 2>/dev/null; done
```

---

## 10. Troubleshooting

| Symptom | Cause / fix |
|--------|-------------|
| `Cannot find module 'better-sqlite3'` | npm blocked install scripts — see section 5 gotcha |
| Strapi admin blank / build errors | esbuild/swc scripts not approved — run the `approve` + `rebuild` commands |
| ai-search: "No ANTHROPIC_API_KEY set" | add the key to `apps/ai-search/.env` (section 6) |
| `GET /search` returns 405 | expected — the API only accepts `POST` |
| Port already in use | something is already running on it; `lsof -ti tcp:<port> \| xargs kill` |
| `pnpm install` didn't touch `cms` | correct — `cms` is standalone; `cd cms && npm install` |
