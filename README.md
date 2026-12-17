# mf-spot-diff-1217

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chillboy67/mf-spot-diff-1217/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chillboy67/mf-spot-diff-1217/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**SPOT IT!** — a spot-the-difference game with five hand-drawn animated scenes
(Sunny Park, Harbour Lights, Moon Base, Coral Reef, Autumn Market) and 31 sneaky
changes to hunt down. Every scene is drawn in code as SVG — no image assets, no
external requests, one self-contained HTML file.

## How to play

- Two pictures sit side by side: **ORIGINAL** and **CHANGED**. Click a difference
  on either picture to ring it on both.
- Each scene is timed. A wrong click costs 5 seconds; finding differences in
  quick succession builds a score combo up to ×5.
- Stuck? Spend one of 3 hints to pulse a dashed circle around a hiding spot
  (−50 points).
- Clear a scene for stars and a time bonus; clear all five for the Master
  Spotter trophy. Run out of time and the game reveals what hid from you.
- Keyboard: `1`–`5` jump between scenes, `H` for a hint, `R` to restart.
  Scenes stay alive while you hunt — drifting clouds, swimming fish, twinkling
  stars, bobbing lanterns.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
open game/index.html                                  # or just open it in any browser
```

Node 22.18+ for `main.ts`; the game itself is plain HTML/CSS/JS with zero
dependencies and zero network calls.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
