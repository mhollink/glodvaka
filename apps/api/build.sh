#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

DIST_DIR="dist"

rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

cp composer.json composer.lock phinx.php "$DIST_DIR/"
cp .env.example .htaccess "$DIST_DIR/"

cp -R src public migrations bin "$DIST_DIR/"

composer install \
  --working-dir="$DIST_DIR" \
  --no-dev \
  --prefer-dist \
  --optimize-autoloader \
  --no-interaction

echo "API distribution created in $DIST_DIR"
