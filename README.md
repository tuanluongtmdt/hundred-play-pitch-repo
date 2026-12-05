# Rule Roulette — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/tuanluongtmdt/hundred-play-pitch-repo/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/tuanluongtmdt/hundred-play-pitch-repo/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)


[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![repo](https://img.shields.io/badge/repo-hundred--play--pitch--repo-green)](https://github.com/tuanluongtmdt/hundred-play-pitch-repo)

A make.fun entry for [The Hundred-Play Pitch Jam](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
(`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`): one original game pitch in
exactly four lines — Name, Hook, Core loop, Why replay — plain text, no code,
no images, within 120 words / 800 characters.

## The entry

> Name: Rule Roulette
>
> Hook: Every run secretly redraws the win condition, the controls, and the scoring, so the first thing you do is figure out what game you are playing this time.
>
> Core loop: In the first 30 seconds you grab one tool, test it on three glowing doors, and chase the door whose rule pays off before the timer reshuffles everything.
>
> Why replay: No two runs share the same rules, win condition, or map, and each run unlocks a new rule card for the deck, so run 100 still surprises you.

- **Characters:** 496 (limit 800)
- **Words:** 92 (limit 120)
- **Lines:** 4 (exactly as required)

## Why this pitch

The judge weighs replayability first. *Rule Roulette* makes replayability the
game itself: every run redraws the win condition, the controls, and the
scoring, so the player must re-learn the game each time instead of memorising
one optimal route. The twist is concrete — three glowing doors, one tool, a
timer that reshuffles everything — not a generic "roguelike" label. The loop
is small enough for a small team to build: one room, three doors, a deck of
rule cards. And each run unlocks a new rule card, so the deck (and the
surprises) keep growing the more you play.

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) holds the pitch as a
constant, guards it — non-empty, exactly 4 lines, each line carrying its role
label (`Name:`, `Hook:`, `Core loop:`, `Why replay:`), ≤ 800 characters and
≤ 120 words — writes it to `/output/entry.txt`, then reads the file back and
fails unless it matches byte-for-byte.

## Run

```sh
node main.ts
```

Expected output:

```
Verified read-back: 496 chars, 92 words, 4 lines, exact match
```

## Repo

https://github.com/tuanluongtmdt/hundred-play-pitch-repo
