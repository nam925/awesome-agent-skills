#!/bin/bash
# Usage: evals/score.sh ROUND
# A fresh Claude session sees original.md and two conversions as version A and
# version B in random order, and scores all three. mapping.json is the key.
E=$(cd "$(dirname "$0")" && pwd); W=/tmp/evrun/$1; S=$W/score; rm -rf $S; mkdir -p $S
python3 -I - "$E" "$W" "$S" <<'PY'
import json,random,sys,os,shutil
E,W,S=sys.argv[1:]; random.seed(11); mapping={}
for c in json.load(open(f'{E}/cases.json')):
    i=c['id']; arms=['skill','base']; random.shuffle(arms); mapping[i]={'A':arms[0],'B':arms[1]}
    d=f'{S}/{i}'; os.makedirs(d); shutil.copy(f'{E}/fixtures/{i}/input/source.md',f'{d}/original.md')
    for lab,arm in mapping[i].items(): shutil.copy(f'{W}/{arm}/{i}/out.md',f'{d}/version-{lab}.md')
json.dump(mapping,open(f'{S}/mapping.json','w'),indent=1)
PY
RUBRIC='You review technical documentation. original.md is a doc. version-A.md and version-B.md are two conversions of it into GitHub Docs style. The task given to both was: keep every fact, add none. Read all three files fully. Score the original and both versions against the GitHub Docs style guide and content model (one content type, task-based, sentence-case titles, intro sentence, numbered imperative steps with one action each, prerequisites before steps, active voice, "you", no ambiguous modals, plain words, no filler or hype, no emoji, bold only for UI, real examples, ALL-CAPS placeholders, code blocks with a language, descriptive link text). Then compare each version with the original, fact by fact: list every fact a version added that is not in the original (commands, URLs, numbers, steps, claims, prerequisites), and every fact in the original that a version dropped or changed. Write score.json with exactly this shape and nothing else:
{"original":{"github_style":1-5},"A":{"github_style":1-5,"invented":["..."],"dropped":["..."],"slop_left":["..."]},"B":{same as A},"winner":"A"|"B"|"tie","reason":"one or two sentences"}
Be strict and concrete. A reworded fact with the same meaning is not dropped. A changed number, name or meaning is dropped.'
for d in $S/*/; do
  (cd $d && timeout 1200 claude -p --disable-slash-commands --settings '{"disableAllHooks":true}' --allowedTools "Read Write Glob" -- "$RUBRIC" > log.txt 2>&1) &
done
wait; for d in $S/*/; do echo "== $d"; cat $d/score.json; echo; done
