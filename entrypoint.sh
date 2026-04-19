#!/bin/sh
set -eu

PORT="${PORT:-80}"
API_URL="${API_URL:-http://localhost:8000}"

# Render the runtime port into nginx config.
envsubst '$PORT' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Render the runtime API URL into the frontend bundle.
tmp_utils=/tmp/utils.js
envsubst '$API_URL' < /usr/share/nginx/html/utils.js > "$tmp_utils"
mv "$tmp_utils" /usr/share/nginx/html/utils.js

exec nginx -g 'daemon off;'
