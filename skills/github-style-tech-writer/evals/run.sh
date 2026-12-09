#!/bin/bash
# Usage: [MODEL=sonnet] [PROMPT="..."] evals/run.sh ROUND [ARMS]
# Converts each case's input/source.md twice in fresh headless Claude Code
# sessions: "skill" (skill installed and named) and "base" (no skills).
E=$(cd "$(dirname "$0")" && pwd); SKILL=$(cd "$E/.." && pwd)
ROUND=$1; ARMS=${2:-skill base}; W=/tmp/evrun/$ROUND; mkdir -p $W
for id in $(python3 -c "import json;print(' '.join(c['id'] for c in json.load(open('$E/cases.json'))))"); do
  T=$(python3 -c "import json;print([c for c in json.load(open('$E/cases.json')) if c['id']=='$id'][0]['type'])")
  P=${PROMPT:-"Convert source.md into GitHub Docs style. It is a ${T}. Keep every fact in it and add none. Save the result as out.md."}
  for arm in $ARMS; do
    d=$W/$arm/$id; rm -rf $d; mkdir -p $d; cp $E/fixtures/$id/input/source.md $d/
    if [ $arm = skill ]; then
      mkdir -p $d/.claude/skills && cp -r $SKILL $d/.claude/skills/ && rm -rf $d/.claude/skills/github-style-tech-writer/evals
      (cd $d && timeout 1500 claude -p ${MODEL:+--model $MODEL} --settings '{"disableAllHooks":true}' --allowedTools "Read Write Edit Glob Grep Skill Bash(node:*)" -- "Use the github-style-tech-writer skill. $P" > log.txt 2>&1) &
    else
      (cd $d && timeout 1500 claude -p ${MODEL:+--model $MODEL} --disable-slash-commands --settings '{"disableAllHooks":true}' --allowedTools "Read Write Edit Glob Grep" -- "$P" > log.txt 2>&1) &
    fi
  done
done
wait; ls $W/*/*/out.md
