#!/usr/bin/env bash
# Daily backup of the database and uploaded documents. Keeps 14 days.
# Run from the project folder on the Droplet, or add to cron:
#   15 2 * * * cd /opt/maliakkal && ./deploy/backup.sh >> backups/backup.log 2>&1
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p backups
stamp=$(date +%Y-%m-%d_%H%M)

docker compose exec -T db pg_dump -U maliakkal -d maliakkal --format=custom > "backups/db-$stamp.dump"
docker compose run --rm --no-deps -T --user root -v "$(pwd)/backups:/backups" --entrypoint tar app \
  -czf "/backups/uploads-$stamp.tar.gz" -C /app/storage uploads

find backups -name 'db-*.dump' -mtime +14 -delete
find backups -name 'uploads-*.tar.gz' -mtime +14 -delete
echo "Backup done: $stamp"
