# Funniest 'I'm Not a Robot' Proof Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/AryFlows/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/AryFlows/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

## The entry

> One sock in my drawer has been single since 2019, and I keep it because throwing it away would mean admitting I lost.

Word count: 23 words. Character count: 117 characters.

### Why it works

It proves humanity through one stubborn, irrational habit rather than a checklist of quirks. The single sock dating back to 2019 is concrete and specific, and the turn — keeping it not from hope, but from refusing to admit defeat to laundry — lands in one breath. An AI optimizing for usefulness would throw the sock away; a human keeps score against a drawer.

## How it works

`main.ts` (Node 22, standard library only) holds the entry line as a constant, runs a gate guard that throws unless the line is exactly one sentence, at most 25 words, 1–250 characters, and not whitespace-only, then writes it as UTF-8 to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating that directory recursively first.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/robot-proof-builder-out node main.ts
cat /tmp/robot-proof-builder-out/entry.txt
```
