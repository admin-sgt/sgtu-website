#!/usr/bin/env bash
# Write cms/.env for the server, with fresh random secrets. Run once; never overwrites.
#   init-env.sh [public-url]     default https://cms.sgtuniversity.in
set -Eeuo pipefail
file=$(cd "$(dirname "$0")/.." && pwd)/.env
[[ ! -e "$file" ]] || { echo "$file already exists; not touched" >&2; exit 1; }
umask 077
key() { openssl rand -hex 32; }
cat > "$file" <<EOF
# Secrets of this server. Keep a copy in a password manager: a restore on a new machine needs them.
HOST=127.0.0.1
PORT=1337
PUBLIC_URL=${1:-https://cms.sgtuniversity.in}
BEHIND_PROXY=true
DATABASE_CLIENT=postgres
DATABASE_HOST=127.0.0.1
DATABASE_PORT=5432
DATABASE_NAME=sgtu_cms
DATABASE_USERNAME=sgtu_cms
DATABASE_PASSWORD=$(key)
APP_KEYS=$(key),$(key)
API_TOKEN_SALT=$(key)
ADMIN_JWT_SECRET=$(key)
TRANSFER_TOKEN_SALT=$(key)
JWT_SECRET=$(key)
ENCRYPTION_KEY=$(key)
STRAPI_TELEMETRY_DISABLED=true
FLAG_NPS=false
FLAG_PROMOTE_EE=false
EOF
echo "wrote $file"
