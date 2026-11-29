#!/bin/sh
# Quality gates for a launch site built from the template.
# Usage: sh gates.sh <project-dir> [--no-e2e]
# Prints one line per gate and a summary. Playwright runs with ONE worker:
# perf budgets are only valid when tests do not share the GPU.
SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${1:?usage: sh gates.sh <project-dir> [--no-e2e]}"
cd "$DIR" || exit 2
FAIL=0
gate() { if [ "$2" = 0 ]; then echo "PASS  $1"; else echo "FAIL  $1"; FAIL=$((FAIL + 1)); fi; }

npx tsc --noEmit >/tmp/gate-tsc.log 2>&1; gate "typecheck" $?
npx vitest run >/tmp/gate-unit.log 2>&1; gate "unit tests ($(grep -o 'Tests  *[0-9]* passed' /tmp/gate-unit.log | head -1))" $?

npm run fonts >/dev/null 2>&1
rm -rf dist-test
VITE_CONFIG_NATIVE_IGNORE_WARNING=true npm run build:test >/tmp/gate-build.log 2>&1; gate "test build" $?
node -e "
const z=require('zlib'),fs=require('fs');let init=0,scene=0;
for(const f of fs.readdirSync('dist-test/assets').filter(f=>f.endsWith('.js')&&!/testHooks/.test(f))){
  const n=z.gzipSync(fs.readFileSync('dist-test/assets/'+f)).length; if(/^scene-/.test(f))scene+=n; else init+=n;}
const ok=init/1024<=60&&scene/1024<=190;
console.log((ok?'PASS':'FAIL')+'  bundle: initial '+(init/1024).toFixed(1)+' KB gz (<=60), 3D '+(scene/1024).toFixed(1)+' KB gz (<=190)');
process.exit(ok?0:1)"; [ $? = 0 ] || FAIL=$((FAIL + 1))

sh "$SKILL_DIR/scripts/scan-copy.sh" "$DIR" >/tmp/gate-copy.log 2>&1
HITS=$(grep -o 'Hits: [0-9]*' /tmp/gate-copy.log | grep -o '[0-9]*')
[ "${HITS:-1}" = 0 ]; gate "copy scan (AI tells: ${HITS:-?})" $?

if [ "$2" != "--no-e2e" ]; then
  if netstat -ano 2>/dev/null | grep -q ':4174 .*LISTEN'; then
    echo "FAIL  port 4174 is busy: Playwright would test that stale server. Stop it and rerun."; FAIL=$((FAIL + 1))
  else
    npx playwright test --grep-invert @visual --workers 1 --reporter=line >/tmp/gate-e2e.log 2>&1; R=$?
    gate "e2e: $(grep -E '^\s+[0-9]+ (passed|failed|flaky)' /tmp/gate-e2e.log | tr -s ' ' | tr '\n' ' ')" $R
    [ $R = 0 ] || grep -E '^\s+[0-9]+\) \[' /tmp/gate-e2e.log | cut -c1-160
  fi
fi

echo "Impeccable (run with the dev server up): sh \"$SKILL_DIR/vendor/skills/impeccable/scripts/impeccable\" detect --json http://127.0.0.1:5173/"
echo "logs: /tmp/gate-*.log"
[ $FAIL = 0 ] && echo "ALL GATES PASS" || echo "$FAIL gate(s) failed. Check references/process.md 'Test traps' before changing the site."
exit $FAIL
