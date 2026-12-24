#!/usr/bin/env bash
# Run the website locally: PostgreSQL -> Strapi CMS (:1337) -> web-v3 (:4330),
# plus the AI search service (:4340) when asked. Ctrl-C stops everything it started.
#
#   scripts/dev.sh            CMS + web-v3
#   scripts/dev.sh --seed     also load the school files into Strapi first (cms/scripts/seed-v3.mjs)
#   scripts/dev.sh --ai       also start apps/ai-search (needs ANTHROPIC_API_KEY in apps/ai-search/.env)
#   scripts/dev.sh --no-cms   web-v3 only; it builds from src/data/schools when the CMS is down
#
# A service whose port is already in use is assumed to be running and is not started again.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CMS_PORT=1337
WEB_PORT=4330
AI_PORT=4340
PG_FORMULA=postgresql@18

WITH_CMS=1 WITH_AI=0 SEED=0
for arg in "$@"; do
  case "$arg" in
    --seed) SEED=1 ;;
    --ai) WITH_AI=1 ;;
    --no-cms) WITH_CMS=0 ;;
    -h|--help) sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "Unknown option: $arg (see --help)" >&2; exit 2 ;;
  esac
done

say() { printf '\033[1m[dev]\033[0m %s\n' "$*"; }
die() { printf '\033[31m[dev]\033[0m %s\n' "$*" >&2; exit 1; }
port_busy() { lsof -nP -iTCP:"$1" -sTCP:LISTEN >/dev/null 2>&1; }

# Prefix every output line with a coloured tag so the three logs can share one terminal.
prefix() {
  local tag="$1" colour="$2" line
  while IFS= read -r line; do printf '\033[%sm%-5s\033[0m %s\n' "$colour" "$tag" "$line"; done
}

# Start a command in the background with its output tagged.
start() {
  local tag="$1" colour="$2" dir="$3"; shift 3
  ( cd "$dir" && exec "$@" ) 2>&1 | prefix "$tag" "$colour" &
}

wait_for() {
  local name="$1" url="$2" secs="$3" i
  for ((i = 0; i < secs; i++)); do
    curl -fsS -o /dev/null "$url" 2>/dev/null && return 0
    sleep 1
  done
  die "$name did not answer at $url within ${secs}s"
}

cleanup() {
  trap - INT TERM EXIT
  say "stopping"
  kill 0 2>/dev/null || true
}
trap cleanup INT TERM EXIT

# --- Tools and dependencies -------------------------------------------------
command -v node >/dev/null || die "Node 22.18+ is required"
command -v pnpm >/dev/null || die "pnpm is required (corepack enable)"
[[ -d "$ROOT/node_modules" ]] || { say "installing workspace packages"; (cd "$ROOT" && pnpm install); }

# --- CMS ---------------------------------------------------------------------
if ((WITH_CMS)); then
  [[ -f "$ROOT/cms/.env" ]] || die "cms/.env is missing (copy cms/.env.example and set the DATABASE_* values)"
  [[ -d "$ROOT/cms/node_modules" ]] || { say "installing CMS packages"; (cd "$ROOT/cms" && npm ci); }

  if ! pg_isready -q -h 127.0.0.1 -p 5432 2>/dev/null; then
    say "starting PostgreSQL ($PG_FORMULA)"
    brew services start "$PG_FORMULA" >/dev/null
    for _ in {1..20}; do pg_isready -q -h 127.0.0.1 -p 5432 && break; sleep 1; done
    pg_isready -q -h 127.0.0.1 -p 5432 || die "PostgreSQL did not start on 127.0.0.1:5432"
  fi

  if ((SEED)); then
    say "seeding schools into Strapi"
    (cd "$ROOT/cms" && node scripts/seed-v3.mjs)
  fi

  if port_busy "$CMS_PORT"; then
    say "CMS already running on :$CMS_PORT"
  else
    say "starting CMS on :$CMS_PORT (first start builds the admin panel, ~1 min)"
    start cms 35 "$ROOT/cms" npm run develop
    wait_for CMS "http://127.0.0.1:$CMS_PORT/_health" 240
  fi
fi

# --- AI search ---------------------------------------------------------------
if ((WITH_AI)); then
  grep -qE '^ANTHROPIC_API_KEY=.+' "$ROOT/apps/ai-search/.env" 2>/dev/null \
    || die "apps/ai-search/.env needs ANTHROPIC_API_KEY (copy .env.example)"
  if port_busy "$AI_PORT"; then
    say "AI search already running on :$AI_PORT"
  else
    say "starting AI search on :$AI_PORT"
    start ai 33 "$ROOT" pnpm dev:ai
  fi
fi

# --- Website -----------------------------------------------------------------
if port_busy "$WEB_PORT"; then
  say "web-v3 already running on :$WEB_PORT"
else
  say "starting web-v3 on :$WEB_PORT"
  start web 36 "$ROOT" pnpm dev:v3
  wait_for web-v3 "http://localhost:$WEB_PORT/" 120
fi

say "ready"
say "  website   http://localhost:$WEB_PORT/"
((WITH_CMS)) && say "  CMS admin http://localhost:$CMS_PORT/admin"
((WITH_AI)) && say "  AI search http://localhost:$AI_PORT/search"
say "Ctrl-C to stop"
wait
