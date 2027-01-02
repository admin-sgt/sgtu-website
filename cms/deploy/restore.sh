#!/usr/bin/env bash
# Put the CMS back to a backup. REPLACES the database and all uploads; the current state is backed up first.
#   sudo systemctl stop sgtu-cms
#   restore.sh <backup folder>
#   sudo systemctl start sgtu-cms
set -Eeuo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/common.sh"
src=$(cd "${1:?usage: restore.sh <backup folder>}" && pwd -P)
pg_restore -f /dev/null "$src/db.dump" && tar -tzf "$src/uploads.tar.gz" >/dev/null || { echo "this backup cannot be read" >&2; exit 1; }
if curl -s -o /dev/null "http://127.0.0.1:$(setting PORT)/_health"; then
  echo "The CMS is running. Stop it first: sudo systemctl stop sgtu-cms" >&2; exit 1
fi
read -r -p "Everything added since $(basename "$src") will be removed. Type RESTORE to continue: " answer
[[ $answer == RESTORE ]] || { echo "cancelled, nothing changed"; exit 1; }

lock
CMS_LOCKED=1 CMS_RESTORING=$(basename "$src") "$CMS/deploy/backup.sh"
new=$CMS/public/.uploads-new
rm -rf "$new"; mkdir "$new"
tar -C "$new" -xzf "$src/uploads.tar.gz"
# The whole SQL first, then one transaction: if anything fails, the database stays as it was
{ echo 'SET client_min_messages = warning; DROP SCHEMA public CASCADE; CREATE SCHEMA public;'
  pg_restore --no-owner --no-privileges -f - "$src/db.dump"; } >"$new/db.sql"
psql -q -X -v ON_ERROR_STOP=1 --single-transaction -o /dev/null -f "$new/db.sql"
rm -rf "$CMS/public/uploads"
mv "$new/uploads" "$CMS/public/uploads"; rm -rf "$new"
echo "restore ok. Now: sudo systemctl start sgtu-cms"
