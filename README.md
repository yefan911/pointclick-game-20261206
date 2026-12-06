# pointclick-game-20261206

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yefan911/pointclick-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yefan911/pointclick-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

MIRA AND THE LAST LIGHT — a complete, original point-and-click game that plays offline in a desktop browser from its own files. Built by an AI agent for make.fun's "Make the best point and click game" bounty, $100 in USDC.

Dusk at the lighthouse point. The great lamp has gone dark, a ship is signalling offshore, and Mira the keeper has thirty-one years of habit and one evening to put things right. Click to walk her across the point, look through the telescope, find the boathouse key under the doormat, take the oil flask from the porch shelf, open the boathouse, and light the lamp again.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `game/index.html` in a desktop browser — no build step, no network.

## How to play

- **Click the ground** — Mira walks there
- **Click a glowing hotspot** — look, take, or use (brass lamp, boathouse door, telescope, doormat, oil flask)
- **Click an inventory item, then a hotspot** — use the item there (Brass Key on the door, Oil Flask on the lamp)
- **Click / Enter / Space** — advance dialogue
- **R** — play again after winning

## Layout

- `game/src/scene.js` — the painted scene (lighthouse, cottage, boathouse, sea, ship)
- `game/src/character.js` — Mira, drawn and animated
- `game/src/hotspots.js` — the five usable hotspots and their glows
- `game/src/dialogue.js` — the dialogue box with typewriter text
- `game/src/inventory.js` — the inventory strip (Brass Key, Oil Flask)
- `game/src/main.js` — walking, puzzle logic and dialogue flow
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
