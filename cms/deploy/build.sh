#!/usr/bin/env bash
# Install packages and build the CMS for production. No sudo. Restart the service afterwards.
set -Eeuo pipefail
cd "$(dirname "$0")/.."
# The website's Node 24: the system Node 22 has npm 10, which rejects package-lock.json
export PATH="${CMS_NODE:-$HOME/.local/share/sgtu-website-node/node/bin}:$PATH"
[[ $(node -p 'process.versions.node.split(".")[0]') -ge 24 ]] || { echo "Node 24 or newer is needed, found $(node -v)" >&2; exit 1; }
[[ -f .env ]] || { echo "cms/.env is missing: run deploy/init-env.sh" >&2; exit 1; }
# Without install scripts nothing is compiled: only better-sqlite3 needs that, and the server uses PostgreSQL
npm ci --ignore-scripts --no-audit --no-fund
NODE_ENV=production npm run build
echo "build ok. Now: sudo systemctl restart sgtu-cms"
