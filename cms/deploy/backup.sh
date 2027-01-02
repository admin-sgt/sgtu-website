#!/usr/bin/env bash
# Back up the CMS database and uploads, and check that the result can be read.
#   backup.sh           make a backup; keeps the newest 7 (CMS_BACKUP_KEEP)
#   backup.sh --check   fail if the last good backup is older than 26 hours
# They go to ~/sgtu-cms-backups (CMS_BACKUP_DIR).
set -Eeuo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/common.sh"

if [[ ${1:-} == --check ]]; then
  last=$(cat "$DEST/last-success" 2>/dev/null || echo 0)
  (($(date +%s) - last < 26 * 3600)) || { echo "BACKUP CHECK FAILED: no good backup in the last 26 hours" >&2; exit 1; }
  echo "backup check ok"; exit 0
fi

new=$DEST/.incoming
trap 's=$?; if ((s)); then rm -rf "$new"; echo "BACKUP FAILED" >&2; fi' EXIT
[[ -n ${CMS_LOCKED:-} ]] || lock # restore.sh already holds it
rm -rf "$new"; mkdir "$new"

pg_dump -Fc -f "$new/db.dump"
pg_restore -f /dev/null "$new/db.dump" # reads every row, so a damaged dump is caught
# tar fails when a file changes while it is read: try again once
tar -C "$CMS/public" -czf "$new/uploads.tar.gz" uploads || { sleep 5; tar -C "$CMS/public" -czf "$new/uploads.tar.gz" uploads; }
tar -tzf "$new/uploads.tar.gz" >/dev/null

name=$(date +%Y%m%d-%H%M%S)
mv "$new" "$DEST/$name"
date +%s >"$DEST/last-success"
# names sort by date; the backup being restored is never deleted
ls -1 "$DEST" | { grep -E '^[0-9]{8}-[0-9]{6}$' || true; } | sort -r | tail -n +$((${CMS_BACKUP_KEEP:-7} + 1)) | while read -r old; do
  [[ $old == "${CMS_RESTORING:-}" ]] || rm -rf "${DEST:?}/$old"
done
echo "backup ok $DEST/$name $(du -sh "$DEST/$name" | cut -f1)"
