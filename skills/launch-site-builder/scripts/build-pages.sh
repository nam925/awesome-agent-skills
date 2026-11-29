#!/bin/sh
# Production build for a sub-path host such as GitHub Pages.
# Usage: sh build-pages.sh <project-dir> </repo/path/>
# Output: <project-dir>/dist-pages. Publishing (commit/push) is a separate step
# that needs the user's go-ahead.
set -e
DIR="${1:?usage: sh build-pages.sh <project-dir> </repo/path/>}"
BASE="${2:?base path, e.g. /myrepo/ or /myrepo/v2/}"
cd "$DIR"
npm run fonts >/dev/null 2>&1
rm -rf dist-pages
# MSYS_NO_PATHCONV stops Git Bash turning /repo/ into a Windows path.
MSYS_NO_PATHCONV=1 VITE_CONFIG_NATIVE_IGNORE_WARNING=true npx tsc --noEmit
MSYS_NO_PATHCONV=1 VITE_CONFIG_NATIVE_IGNORE_WARNING=true npx vite build --base "$BASE" --outDir dist-pages >/dev/null
echo "built dist-pages for base $BASE"
BAD=$(grep -o "[\"'(]/[a-z][^\"')]*" dist-pages/index.html | grep -v "^.$BASE" | grep -v "^./api/" || true)
if [ -n "$BAD" ]; then echo "WARNING: root-absolute URLs not under $BASE:"; echo "$BAD"; else echo "all index.html URLs are under $BASE"; fi
