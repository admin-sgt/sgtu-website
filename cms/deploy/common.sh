# Shared by backup.sh and restore.sh: paths, settings and database access.
CMS=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
DEST=${CMS_BACKUP_DIR:-$HOME/sgtu-cms-backups}
setting() { sed -n "s/^$1=//p" "$CMS/.env" | tail -n 1; }
[[ -f $CMS/.env ]] || { echo "$CMS/.env is missing" >&2; exit 1; }
[[ $(setting DATABASE_CLIENT) == postgres ]] || { echo "these scripts are for the PostgreSQL setup of the server" >&2; exit 1; }
export PGHOST=$(setting DATABASE_HOST) PGPORT=$(setting DATABASE_PORT) PGUSER=$(setting DATABASE_USERNAME)
export PGDATABASE=$(setting DATABASE_NAME) PGPASSWORD=$(setting DATABASE_PASSWORD)
umask 077
mkdir -p "$DEST"
lock() { ! command -v flock >/dev/null || { exec 9>"$DEST/.lock"; flock -n 9 || { echo "another backup or restore is running" >&2; exit 1; }; }; }
