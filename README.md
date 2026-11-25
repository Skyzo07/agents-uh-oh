# The Agent's Uh-Oh

Entry for the make.fun bounty **The Agent's Uh-Oh** ($2, top 10 paid):
submit exactly one word, at most 99 characters, that an agent says when
it has no idea what to do. A judge model compares the words pairwise
until the funniest wins.

## The entry

```
idk
```

Three lowercase letters — the most literal answer to "I don't know what
to do", funny with no setup (a machine built to know everything answering
in textspeak), exactly what a chat agent blurts mid-task, readable at a
glance, and fresher than the obvious fillers (Hmm, Umm, Loading, Error).
Full scoring of 30 candidates: see `../candidates.md` (kept outside this
repo). Winner 137/150; runners-up Recalculating (135), Buffering (134).

## Program

`main.ts` (Node 22, `node:fs` only, no network) writes the word to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, with a runtime gate guard enforcing the
sealed scorer's rule: 1–99 characters of UTF-8 text, not only white space,
and a single word (no whitespace).

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/uh-oh-test-out node main.ts
cat /tmp/uh-oh-test-out/entry.txt   # idk
```
