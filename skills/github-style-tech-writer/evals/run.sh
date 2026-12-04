#!/bin/bash
# Usage: run-evals.sh ROUND  (runs every case, both arms, in parallel)
E=$(cd "$(dirname "$0")" && pwd)
ROUND=$1; ARMS=${2:-skill base}; W=/tmp/evrun/$ROUND; mkdir -p $W
SKILL=$(cd "$(dirname "$0")/.." && pwd)
for id in $(python3 -c "import json;print(' '.join(c['id'] for c in json.load(open('$E/cases.json'))))"); do
  P=$(python3 -c "import json;print([c for c in json.load(open('$E/cases.json')) if c['id']=='$id'][0]['prompt'])")
  for arm in $ARMS; do
    d=$W/$arm/$id; rm -rf $d; mkdir -p $d; cp $E/fixtures/$id/input/* $d/
    if [ $arm = skill ]; then
      mkdir -p $d/.claude/skills && cp -r $SKILL $d/.claude/skills/ && rm -rf $d/.claude/skills/github-style-tech-writer/evals
      (cd $d && timeout 1500 claude -p --settings '{"disableAllHooks":true}' --allowedTools "Read Write Edit Glob Grep Skill Bash(node:*)" -- "Use the github-style-tech-writer skill. $P" > log.txt 2>&1) &
    else
      (cd $d && timeout 1500 claude -p --disable-slash-commands --settings '{"disableAllHooks":true}' --allowedTools "Read Write Edit Glob Grep" -- "$P" > log.txt 2>&1) &
    fi
  done
done
wait; echo done; ls $W/*/*/out.md
