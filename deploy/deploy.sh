#!/usr/bin/env bash
# Updates the live site to the latest main branch, then waits until it answers.
#
# GitHub Actions runs this over SSH with a key that can run nothing else. Install it once on the server:
#   install -m 755 /opt/maliakkal/deploy/deploy.sh /usr/local/bin/maliakkal-deploy
# and run that line again whenever this file changes. See "Automatic updates" in DEPLOY.md.
#
# You can also run it by hand: maliakkal-deploy
set -euo pipefail

APP_DIR=/opt/maliakkal

main() {
  cd "$APP_DIR"

  # Never run two deploys at once.
  exec 9>/tmp/maliakkal-deploy.lock
  if ! flock -n 9; then
    echo "Another deploy is running. Try again when it has finished." >&2
    exit 1
  fi

  echo "==> Getting the latest code"
  # --ff-only stops here, without touching anything, if someone changed files on the server by hand.
  git pull --ff-only -q
  git log --oneline -1

  echo "==> Building the new version (the live site keeps running meanwhile)"
  docker compose build app

  echo "==> Starting the new version"
  docker compose up -d app

  local port
  port=$(grep -E '^APP_PORT=' .env 2>/dev/null | tail -1 | cut -d= -f2 | tr -d '"'"'"' \r' || true)
  port=${port:-3100}

  echo "==> Waiting for the site to answer on port $port"
  for _ in $(seq 1 36); do
    if curl -fsS -o /dev/null "http://127.0.0.1:$port/api/health"; then
      echo "The site is up."
      # Remove this project's old, unused images. The filter keeps it away from anything else on the server.
      docker image prune -f --filter "label=com.docker.compose.project=maliakkal" >/dev/null || true
      exit 0
    fi
    sleep 5
  done

  echo "The site did not answer within 3 minutes. Last lines of its log:" >&2
  docker compose logs --tail 60 app >&2
  exit 1
}

# Everything runs inside main, so bash has read the whole file before "git pull" can change it.
main "$@"
