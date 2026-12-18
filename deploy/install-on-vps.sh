#!/usr/bin/env bash
# Installs Sturdy Alliance in isolation on an existing Hostinger VPS.
# Safe defaults: Docker ports on 127.0.0.1 only + a new nginx server_name only.
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/sturdy}"
REPO_URL="${REPO_URL:-}"
DOMAIN_ROOT="sturdyalliance.com"

if [[ "$(id -u)" -ne 0 ]]; then
  echo "Run as root (ssh root@69.62.80.160)."
  exit 1
fi

echo "==> Installing Docker if needed"
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

echo "==> Preparing app directory at ${APP_DIR}"
mkdir -p "${APP_DIR}"
cd "${APP_DIR}"

if [[ ! -f docker-compose.yml ]]; then
  echo "Copy the project files into ${APP_DIR} first (docker-compose.yml, Dockerfile, frontend/, backend/, package*.json)."
  exit 1
fi

if [[ ! -f .env ]]; then
  if [[ -f deploy/.env.example ]]; then
    cp deploy/.env.example .env
  else
    echo "POSTGRES_PASSWORD=$(openssl rand -hex 24)" > .env
  fi
  # Always randomize if still using the example value
  if grep -q 'change-me-to-a-long-random-password' .env 2>/dev/null; then
    sed -i "s/change-me-to-a-long-random-password/$(openssl rand -hex 24)/" .env
  fi
  echo "Created ${APP_DIR}/.env"
fi

echo "==> Building and starting containers (sturdy-app + sturdy-db only)"
docker compose pull || true
docker compose up -d --build

echo "==> Seeding database (safe to re-run; clears and reloads seed rows)"
docker compose exec -T app npx tsx prisma/seed.ts || {
  echo "Seed failed on first try; waiting for app health then retrying..."
  sleep 8
  docker compose exec -T app npx tsx prisma/seed.ts
}

echo "==> Installing nginx vhost for ${DOMAIN_ROOT} only"
if command -v nginx >/dev/null 2>&1; then
  cp deploy/nginx/sturdyalliance.conf /etc/nginx/sites-available/sturdyalliance.conf
  ln -sfn /etc/nginx/sites-available/sturdyalliance.conf /etc/nginx/sites-enabled/sturdyalliance.conf
  nginx -t
  systemctl reload nginx

  if command -v certbot >/dev/null 2>&1; then
    echo "==> Requesting TLS certificate"
    certbot --nginx -d sturdyalliance.com -d www.sturdyalliance.com --non-interactive --agree-tos --register-unsafely-without-email --redirect || \
      echo "Certbot skipped/failed — run after DNS points to this VPS."
  else
    echo "Certbot not installed. After DNS is updated, run:"
    echo "  apt-get install -y certbot python3-certbot-nginx"
    echo "  certbot --nginx -d sturdyalliance.com -d www.sturdyalliance.com"
  fi
else
  echo "nginx not found. Install nginx (or add an equivalent reverse proxy) and use deploy/nginx/sturdyalliance.conf"
fi

echo
echo "Done. Local checks:"
echo "  curl -s http://127.0.0.1:4000/api/health"
echo "  docker compose -f ${APP_DIR}/docker-compose.yml ps"
echo
echo "DNS: point sturdyalliance.com A record to this VPS IP (69.62.80.160)."
echo "Other websites on this server were not modified."
