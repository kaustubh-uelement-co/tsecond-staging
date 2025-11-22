#!/bin/sh
set -e

TEMPLATE_FILE="/app/public/env-config.template.js"
TARGET_FILE="/app/public/env-config.js"

if [ -f "$TEMPLATE_FILE" ]; then
  envsubst \
    <"$TEMPLATE_FILE" \
    >"$TARGET_FILE"
fi

exec "$@"
