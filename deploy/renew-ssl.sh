#!/bin/bash
set -euo pipefail
umask 077
cd /var/www/warehouse
exec 9>/run/lock/magrarom-cert.lock
flock -n 9 || exit 0
domain=magrarom.sssklad.ru
src="$PWD/letsencrypt/live/$domain"
dst=/var/www/magrarom/tls
args=(renew --non-interactive --cert-name "$domain")
case "${1:-}" in
  --dry-run) args+=(--dry-run) ;;
  '') args+=(--quiet) ;;
  *) exit 2 ;;
esac
docker run --rm --pull never -v "$PWD/certbot/www:/webroot" -v "$PWD/letsencrypt:/etc/letsencrypt" -v "$PWD/letsencrypt-lib:/var/lib/letsencrypt" certbot/certbot "${args[@]}"
if [[ ${1:-} == --dry-run ]]; then exit 0; fi
if ! cmp -s "$src/fullchain.pem" "$dst/fullchain.pem" || ! cmp -s "$src/privkey.pem" "$dst/privkey.pem"; then
  openssl x509 -in "$src/fullchain.pem" -noout -checkhost "$domain" | grep -q 'does match certificate'
  openssl x509 -in "$src/fullchain.pem" -noout -checkend 86400
  cmp <(openssl x509 -in "$src/fullchain.pem" -pubkey -noout) <(openssl pkey -in "$src/privkey.pem" -pubout)
  tmp=$(mktemp -d "$dst/.update.XXXXXXXX")
  trap 'rm -f "$tmp/fullchain.pem" "$tmp/privkey.pem"; rmdir "$tmp"' EXIT
  install -m 0644 "$src/fullchain.pem" "$tmp/fullchain.pem"
  install -m 0600 "$src/privkey.pem" "$tmp/privkey.pem"
  mv -f "$tmp/privkey.pem" "$dst/privkey.pem"
  mv -f "$tmp/fullchain.pem" "$dst/fullchain.pem"
fi
disk=$(openssl x509 -in "$dst/fullchain.pem" -noout -serial)
live=$(timeout 10 openssl s_client -connect 127.0.0.1:443 -servername "$domain" </dev/null 2>/dev/null | openssl x509 -noout -serial) || live=''
if [[ "$live" != "$disk" ]]; then
  docker exec antiquar-proxy nginx -t
  docker exec antiquar-proxy nginx -s reload
fi
