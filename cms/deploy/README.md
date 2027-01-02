# Running the CMS on the server

Strapi runs as the systemd service `sgtu-cms`, from this checkout, with its own database in the
server's PostgreSQL. It listens on `127.0.0.1:1337` only; nginx serves it at
`https://cms.sgtuniversity.in`.

| File | What it is |
|---|---|
| `init-env.sh` | Writes `cms/.env` with random secrets, once |
| `build.sh` | Installs packages and builds |
| `sgtu-cms.service` | Keeps the CMS running, also after a reboot |
| `nginx-cms.conf` | HTTPS, and a limit on login attempts |
| `backup.sh`, `restore.sh` | Backup of database and uploads, and the way back (`common.sh` is shared) |

## First install

Run in `/home/sgtu/dev/sgtu-website/cms`, as `sgtu`.

1. **Secrets:** `deploy/init-env.sh`. Save a copy of `.env` in a password manager; it is not in the backups.
2. **Database (sudo):** give it the `DATABASE_PASSWORD` from `.env` when asked.
   ```bash
   sudo -u postgres createuser --pwprompt sgtu_cms
   sudo -u postgres createdb --owner=sgtu_cms sgtu_cms
   ```
3. **Build:** `deploy/build.sh`
4. **Service (sudo):**
   ```bash
   sudo cp deploy/sgtu-cms.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now sgtu-cms
   curl -i http://127.0.0.1:1337/_health      # 204 when it is ready
   ```
5. **First admin, before the site is opened.** It asks for the details; use a new password.
   ```bash
   PATH=$HOME/.local/share/sgtu-website-node/node/bin:$PATH NODE_ENV=production npm run strapi -- admin:create-user
   ```
6. **Backup:** run `deploy/backup.sh`, then add it to cron (`crontab -e`):
   ```cron
   15 3 * * * /home/sgtu/dev/sgtu-website/cms/deploy/backup.sh >> $HOME/sgtu-cms-backup.log 2>&1
   ```
   Cron does not alert anyone when it fails. Until alerts exist, run `deploy/backup.sh --check` every week.
7. **HTTPS and nginx (sudo):** the admin panel is open to the internet after this, so step 5 comes first.
   ```bash
   sudo certbot certonly --webroot -w /var/www/sgt-domains-acme -d cms.sgtuniversity.in
   sudo cp deploy/nginx-cms.conf /etc/nginx/sites-available/sgtu-cms
   sudo ln -s /etc/nginx/sites-available/sgtu-cms /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

## Every day

| Task | Command (in `cms`) |
|---|---|
| Status, logs | `systemctl status sgtu-cms`, `journalctl -u sgtu-cms -f` |
| Update to new code | `deploy/backup.sh && git pull && deploy/build.sh && sudo systemctl restart sgtu-cms` |
| Is the backup recent? | `deploy/backup.sh --check` |
| Restore | see the top of `deploy/restore.sh` |

- The admin panel may fail for a minute or two during an update. The website is not affected.
- Content types cannot be changed in the admin panel here. Change them locally, commit, then update.
- Uploaded photos are in `cms/public/uploads`, ignored by git. **Never run `git clean -x` in this
  checkout: it deletes them and `.env`.**
- Backups are on the same disk as the CMS. They undo a mistake, not a dead disk: a copy off this
  server is still to be arranged.

## Editors

One account per person, never shared. Create the user in Settings → Users, then add an entry in
Content Manager → School access with their schools, sections, and whether they may publish.
