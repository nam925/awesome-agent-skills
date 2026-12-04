#!/bin/bash
# Usage: score.sh ROUND. Blind-scores skill vs base for each case with a fresh Claude.
E=$(cd "$(dirname "$0")" && pwd)
W=/tmp/evrun/$1; S=$W/score; rm -rf $S; mkdir -p $S
python3 -I - "$E" "$W" "$S" <<'PY'
import json,random,sys,os
E,W,S=sys.argv[1:]
random.seed(7)
mapping={}
for c in json.load(open(f'{E}/cases.json')):
    i=c['id']; arms=['skill','base']; random.shuffle(arms)
    mapping[i]={'A':arms[0],'B':arms[1]}
    d=f'{S}/{i}'; os.makedirs(d)
    for f in c['input']: os.system(f'cp {E}/fixtures/{i}/input/{f} {d}/source-{f}')
    for lab,arm in mapping[i].items(): os.system(f'cp {W}/{arm}/{i}/out.md {d}/version-{lab}.md')
    open(f'{d}/task.txt','w').write(c['prompt'])
json.dump(mapping,open(f'{S}/mapping.json','w'),indent=1)
PY
RUBRIC='You are a blind reviewer of technical documentation. task.txt is the writing task. source-* files are the only allowed facts. version-A.md and version-B.md are two answers to the task. Judge both against the GitHub Docs style guide and content model (task-based, just enough docs, one content type, sentence-case titles, imperative numbered steps, active voice, no ambiguous modals, plain words, no filler, real examples, ALL-CAPS placeholders, code blocks with language). Read every file. Then write score.json with exactly this shape and nothing else:
{"A":{"github_style":1-5,"detail_fit":1-5,"slop_tells":INT,"invented_facts":INT,"facts_lost":INT,"invented_examples":["..."],"lost_examples":["..."]},"B":{same},"winner":"A"|"B"|"tie","reason":"one sentence"}
github_style: how closely it follows GitHub Docs. detail_fit: right level of detail and abstraction for the audience, no padding, nothing needed missing. slop_tells: count of AI-writing tells (filler, hype words, vague claims, needless sections, em-dash asides). invented_facts: count of commands, flags, paths, numbers, behaviours or claims NOT supported by the source files. facts_lost: count of source facts the task needed that the version dropped. Be strict and concrete.'
for d in $S/*/; do
  (cd $d && timeout 1200 claude -p --disable-slash-commands --settings '{"disableAllHooks":true}' --allowedTools "Read Write Glob" -- "$RUBRIC" > log.txt 2>&1) &
done
wait
for d in $S/*/; do echo "== $d"; cat $d/score.json; echo; done
