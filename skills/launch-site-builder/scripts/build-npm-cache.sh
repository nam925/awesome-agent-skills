#!/bin/sh
# Rebuild vendor/npm-cache from template/package-lock.json (needs network once).
# After this, scripts/new-site.sh installs fully offline.
set -e
SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
T="$(mktemp -d)"
cp "$SKILL_DIR/template/package.json" "$SKILL_DIR/template/package-lock.json" "$T/"
cd "$T" && npm ci --cache "$SKILL_DIR/vendor/npm-cache" --ignore-scripts --no-audit --no-fund
rm -rf "$T"
echo "npm cache ready: $SKILL_DIR/vendor/npm-cache"
