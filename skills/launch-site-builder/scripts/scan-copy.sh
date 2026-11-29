#!/bin/sh
# Extract the visible copy from index.html and run the vendored no-slop scanner on it.
# Usage: sh scan-copy.sh <project-dir>
SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${1:?usage: sh scan-copy.sh <project-dir>}"
OUT="${TMPDIR:-/tmp}/site-copy.txt"
node -e "
const h=require('fs').readFileSync(process.argv[1],'utf8');
const main=h.slice(h.indexOf('<main'),h.indexOf('</main>'));
const t=main.replace(/<pre[\s\S]*?<\/pre>/g,'').replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'\n')
 .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').split('\n').map(s=>s.trim()).filter(s=>s.length>1).join('\n');
require('fs').writeFileSync(process.argv[2],t);" "$DIR/index.html" "$OUT"
node "$SKILL_DIR/vendor/skills/no-slop-yet-exec/scripts/scan.js" "$OUT"
