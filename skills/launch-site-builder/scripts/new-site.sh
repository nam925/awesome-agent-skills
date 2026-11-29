#!/bin/sh
# Scaffold a new launch site from the local template, fully offline.
# Usage: sh new-site.sh <project-name> [parent-dir]
# Default parent is C:/workspace/claude-app (the user's workspace rule).
set -e
SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
NAME="$1"
PARENT="${2:-/c/workspace/claude-app}"
[ -n "$NAME" ] || { echo "usage: sh new-site.sh <project-name> [parent-dir]"; exit 2; }
case "$NAME" in *[!A-Za-z0-9._-]*) echo "project name: letters, digits, . _ - only"; exit 2;; esac
DEST="$PARENT/$NAME"
[ ! -e "$DEST" ] || { echo "already exists: $DEST (pick another name or remove it yourself)"; exit 1; }

mkdir -p "$DEST"
cp -r "$SKILL_DIR/template/." "$DEST/"
echo "copied template -> $DEST"

# Skills the build uses, available to any Claude session opened in the project.
mkdir -p "$DEST/.claude/skills"
cp -r "$SKILL_DIR/vendor/skills/." "$DEST/.claude/skills/"
echo "copied $(ls "$SKILL_DIR/vendor/skills" | wc -l | tr -d ' ') vendored skills -> .claude/skills"

cd "$DEST"
if npm ci --offline --cache "$SKILL_DIR/vendor/npm-cache" --no-audit --no-fund >/dev/null 2>&1; then
  echo "installed dependencies offline from vendor/npm-cache"
else
  echo "offline install failed; retrying online (needs network)"
  npm ci --cache "$SKILL_DIR/vendor/npm-cache" --no-audit --no-fund
fi
npm run fonts >/dev/null 2>&1 && echo "fonts copied to public/fonts"

git init -q && echo "git init done (no commit yet)"

if [ -d "${LOCALAPPDATA:-/nonexistent}/ms-playwright" ] || [ -d "$HOME/AppData/Local/ms-playwright" ] || [ -d "$HOME/.cache/ms-playwright" ]; then
  echo "Playwright browsers: found locally"
else
  echo "Playwright browsers: MISSING. Run 'npx playwright install chromium webkit firefox' once (needs network)."
fi
echo "next: write BRIEF.md and SPEC.md, then follow references/template-map.md"
