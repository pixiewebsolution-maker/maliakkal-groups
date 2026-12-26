# Putting the site live on DigitalOcean

The site is one Next.js server plus a PostgreSQL database. Uploaded documents
(biodata, GST certificates, EMD proofs) are private files.

There are three ways to host it:

- **Droplet that already hosts other sites with nginx:** see the next section. Nothing of the other sites is touched.
- **Option A:** a new Droplet of its own, with Docker and automatic HTTPS (Caddy).
- **Option B:** DigitalOcean App Platform with managed services.

| | Option A: one Droplet | Option B: App Platform |
| --- | --- | --- |
| What runs where | Site, PostgreSQL and HTTPS on one server, with Docker | Site on App Platform, database on Managed PostgreSQL, files on Spaces |
| Monthly cost (approx.) | Droplet 2 GB ($12) + backups ($2.40) | App ($12) + database ($15) + Spaces ($5) |
| You look after | Updates and backups (scripts included) | Nothing; DigitalOcean manages it |

---

## On a Droplet that already hosts other sites (nginx)

The site and its own PostgreSQL run in Docker. The site listens only on `127.0.0.1:3100`, and your
existing nginx and Certbot serve it on the domain, like your other sites. The database is not reachable
from outside Docker and keeps its data in its own volume, so it never mixes with another project's database.

1. **Check port 3100 is free**: `ss -ltn | grep ':3100 '` should print nothing. If it is taken, pick another
   port and use it for `APP_PORT` in `.env` and in the nginx file.
2. **Docker**: if `docker compose version` fails, install it with `apt install -y docker.io docker-compose-v2`.
3. **Swap**: if `swapon --show` prints nothing, add 2 GB (see Option A, step 1.5). Building the site needs memory.
4. **DNS**: A records for `maliakkalgroup.com` and `www` pointing at the Droplet.
5. **Code and settings**: clone to `/opt/maliakkal` and fill in `.env` as in Option A, step 3. Leave `COMPOSE_PROFILES` commented out.
6. **Start**: `docker compose up -d --build`, then check `curl -s http://127.0.0.1:3100/api/health`.
7. **nginx**: copy `deploy/nginx-maliakkal.conf` to `/etc/nginx/sites-available/maliakkal`, link it into
   `sites-enabled`, run `nginx -t` and `systemctl reload nginx`.
8. **HTTPS**: `certbot --nginx -d maliakkalgroup.com -d www.maliakkalgroup.com`.

Backups and updates work as in Option A, steps 5 and 6.

---

## Option A: one Droplet with Docker

### 1. Create the Droplet

1. In DigitalOcean, create a Droplet from the **Docker** image in the Marketplace
   (Ubuntu with Docker already installed). Pick **Bangalore (BLR1)**, 2 GB RAM or more.
2. Add your SSH key, and turn on **weekly backups**.
3. Note its IP address.
4. Add a **Cloud Firewall** (Networking → Firewalls) that allows only SSH (22), HTTP (80) and HTTPS (443) in.
   PostgreSQL is never exposed; it only talks to the site inside Docker.
5. Log in once and add 2 GB of swap, so building the site never runs out of memory:

   ```bash
   ssh root@YOUR_DROPLET_IP
   fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
   echo '/swapfile none swap sw 0 0' >> /etc/fstab
   ```

### 2. Point the domain at it

At your domain registrar (or DigitalOcean Networking → Domains), create:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` (maliakkalgroup.com) | the Droplet's IP |
| A | `www` | the Droplet's IP |

Remove the old records that point at Vercel. Wait until `ping www.maliakkalgroup.com` shows the new IP.

### 3. Put the code on the server

If the repository is private, the server needs permission to read it. The simplest way: on GitHub, create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens) with read-only access to
**Contents** of this one repository, and use it as the password when `git clone` asks.

```bash
ssh root@YOUR_DROPLET_IP
git clone https://github.com/pixiewebsolution-maker/maliakkal-groups.git /opt/maliakkal
cd /opt/maliakkal
cp .env.example .env
nano .env
```

In `.env`, set at least:

- `DOMAIN=maliakkalgroup.com`
- `SITE_URL=https://www.maliakkalgroup.com`
- `POSTGRES_PASSWORD=` a long random value, letters and numbers only (`openssl rand -hex 24` makes one)
- `ADMIN_EMAIL=` and `ADMIN_PASSWORD=` for the first admin account
- on a Droplet of its own (Option A), `COMPOSE_PROFILES=caddy`, so Caddy serves HTTPS
- the `SMTP_` settings, so applicants get emails (see "Email" below)

Leave `DATABASE_URL` as it is; `docker-compose.yml` sets it for you.

Keep `.env` private: it holds your passwords. It is never copied into the Docker image or the repository.

### 4. Start it

```bash
docker compose up -d --build
docker compose logs -f app
```

The first start takes a few minutes. You should see `Database migrations are up to date`
and `Created admin account`. Caddy gets the HTTPS certificate on its own. Then open
https://www.maliakkalgroup.com/admin and log in.

**After your first login, remove `ADMIN_PASSWORD` from `.env`** and change your password
under Account.

### 5. Backups

```bash
chmod +x deploy/backup.sh
crontab -e
# add this line: every night at 2:15
15 2 * * * cd /opt/maliakkal && ./deploy/backup.sh >> backups/backup.log 2>&1
```

It keeps 14 days of database dumps and uploaded documents in `/opt/maliakkal/backups`.
Copy them off the server now and then (for example to Spaces with `s3cmd`), as Droplet
backups alone are weekly.

To restore a database dump:

```bash
docker compose exec -T db pg_restore -U maliakkal -d maliakkal --clean < backups/db-YYYY-MM-DD_HHMM.dump
```

### 6. Updating the site later

```bash
cd /opt/maliakkal
git pull
docker compose up -d --build
```

Database changes run automatically when the new version starts.

### Coming soon page

On the Droplet, every address shows only a "Coming soon" page, including login, the vendor portal and admin.
Vercel is not affected and shows the full site. Data, uploads, backups and Razorpay's payment messages carry on.

To open the site to everyone, put this in `.env` on the server:

```bash
COMING_SOON=false
```

Then run `docker compose up -d`. To hide it again, remove the line (or set it to `true`) and run the same command.

### 7. Automatic updates with GitHub Actions

Once this is set up, every push to `main` updates the live site by itself. GitHub first runs the type check
and lint (`.github/workflows/deploy.yml`). If they pass, it logs in to the server with a deploy key that can
run only `deploy/deploy.sh`, which pulls the code, rebuilds, restarts the site and waits until it answers.
If the build fails, the old version keeps running.

Do this once, on the server, as the user that owns `/opt/maliakkal`:

```bash
# 1. Install the deploy script where the key will run it
cd /opt/maliakkal && git pull
install -m 755 /opt/maliakkal/deploy/deploy.sh /usr/local/bin/maliakkal-deploy

# 2. Make a key just for GitHub (no passphrase)
ssh-keygen -t ed25519 -N "" -C "github-deploy-maliakkal" -f ~/.ssh/maliakkal_deploy

# 3. Let that key run the deploy script and nothing else
echo "command=\"/usr/local/bin/maliakkal-deploy\",restrict $(cat ~/.ssh/maliakkal_deploy.pub)" >> ~/.ssh/authorized_keys

# 4. Print the server's fingerprint line (put your Droplet's IP in place of YOUR_IP)
ssh-keyscan -t ed25519 YOUR_IP
```

Then in GitHub, open the repository → **Settings** → **Secrets and variables** → **Actions** →
**New repository secret**, and add these four:

| Name | Value |
|---|---|
| `DEPLOY_HOST` | The Droplet's IP address |
| `DEPLOY_USER` | The user you ran the commands above as (for example `root`) |
| `DEPLOY_SSH_KEY` | The whole output of `cat ~/.ssh/maliakkal_deploy`, including the BEGIN and END lines |
| `DEPLOY_KNOWN_HOSTS` | The line that `ssh-keyscan` printed in step 4 |

Never paste the private key anywhere else. After adding it to GitHub you can delete it from the server:
`rm ~/.ssh/maliakkal_deploy` (keep the `.pub` file).

To test, open the repository's **Actions** tab → **Check and deploy** → **Run workflow**. To see what a deploy
did, open that run and click **Deploy to the Droplet**.

If `deploy/deploy.sh` ever changes, run the `install` line from step 1 again on the server. To stop automatic
updates, remove the `command="/usr/local/bin/maliakkal-deploy"` line from `~/.ssh/authorized_keys`.

---

## Option B: App Platform, Managed PostgreSQL and Spaces

1. **Database:** create a Managed PostgreSQL 17 cluster in BLR1. Copy its connection string.
2. **Spaces:** create a Space (private) in BLR1 and a Spaces access key.
3. **App:** create an App from the GitHub repository. It finds the `Dockerfile`. Set:
   - HTTP port `3000`, health check path `/api/health`
   - Environment variables (mark the secret ones as encrypted):
     - `DATABASE_URL` = the managed database connection string, and `DATABASE_SSL=true`
     - `SITE_URL=https://www.maliakkalgroup.com`
     - `S3_BUCKET`, `S3_REGION=blr1`, `S3_ENDPOINT=https://blr1.digitaloceanspaces.com`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`
     - `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and the `SMTP_` settings
4. Add the domains `maliakkalgroup.com` and `www.maliakkalgroup.com` to the app and follow the DNS steps it shows.

App Platform has no lasting disk, which is why uploaded files go to Spaces in this option.
Managed PostgreSQL has daily backups built in.

---

## Email

Applicants get emails when they sign up, submit, apply and when you change a status.
Without SMTP settings the site still works, and the emails are only written to the log.

Any SMTP service works. Two easy ones:

- **Gmail / Google Workspace:** `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, your address as `SMTP_USER`,
  and an [app password](https://myaccount.google.com/apppasswords) as `SMTP_PASSWORD`. Fine for a few hundred emails a day.
- **Brevo, Zoho ZeptoMail or Amazon SES** for more volume. Add their SPF and DKIM records to your domain so emails don't land in spam.

Keep `MAIL_FROM` as maliakkalgroup@gmail.com, the email address the site shows, and `ADMIN_NOTIFY_EMAIL` to where new-registration alerts go.

---

## Razorpay (tender application fee)

Each tender application costs ₹2,024 + 18% GST (₹2,388.32), paid online. Until the keys are set,
vendors can apply without paying, and the apply form says online payment is coming soon.

1. In the Razorpay Dashboard, go to **Account & Settings → API keys** and generate a key.
   Start with **Test mode** keys (`rzp_test_…`) to try it, then switch to **Live mode** keys.
2. Go to **Webhooks → Add new webhook**:
   - URL: `https://www.maliakkalgroup.com/api/razorpay/webhook`
   - A secret you make up (`openssl rand -hex 24` makes one)
   - Events: `payment.captured` and `order.paid`
3. On the server, put the three values in `.env`:
   ```bash
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   RAZORPAY_WEBHOOK_SECRET=the secret from step 2
   ```
4. Restart the site: `docker compose up -d --force-recreate app`.

How it works: the vendor fills in the application and presses **Continue to payment**. The application is
saved as **Awaiting payment** and the Razorpay window opens. When the payment succeeds, the site checks
Razorpay's signature, marks the application **Submitted**, and emails the vendor and the admin. The webhook
does the same if the vendor closes the browser straight after paying. Payments show on each application in Admin.

---

## Checklist before announcing the portal

- [ ] `https://www.maliakkalgroup.com/api/health` shows `{"ok":true}`
- [ ] You can register a test vendor, upload a document, submit, and see it under Admin → Registrations
- [ ] The test vendor gets the emails
- [ ] Backups run (check `backups/backup.log` the next morning)
- [ ] Delete the test vendor's data, or disable the account, before going live
- [ ] Have the privacy policy and terms reviewed: the portal now stores personal data and documents
