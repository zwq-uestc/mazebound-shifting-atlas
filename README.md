# MAZEBOUND: The Shifting Atlas

[![make.fun competition](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/zwq-uestc/mazebound-shifting-atlas/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/zwq-uestc/mazebound-shifting-atlas/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

**Every path hides a secret. Every escape changes the world.**

A complete dual-phase maze adventure for desktop Chrome, built for make.fun's
[“Make the best maze game”](https://make.fun/bounty/best-maze-game-20261212-1200) bounty.
Pure local static files — open `game/index.html` and play fully offline with zero
network requests. All artwork and audio are generated procedurally in the browser
(Canvas 2D + Web Audio); there are no image, font or sound assets.

## The game

You are the Pathfinder, walking the ever-shifting Atlas of a lost civilization.
Eight worlds guard the Eternal Door, and every corridor exists in two realms:
the **Material Realm** and the **Echo Realm**. Phase Shift (Space) swaps realms —
phase walls open, phase roads vanish, hidden runes light up — and the map fills
in separately for each realm as you explore.

- **Campaign**: 48 seeded, validator-proven mazes across eight worlds — Verdant
  Ruins, Clockwork Citadel, Frostbound Vault, Ember Depths, Shadow Archive,
  Astral Observatory, Abyssal Garden and the Infinite Nexus — each with
  objectives, optional challenges, 3-star ratings and a boss mechanism finale.
- **Seven modes**: Campaign, Endless Labyrinth (boons + guardian floors),
  Time Trials (medals + ghost route), Daily Expedition (offline date seed),
  Puzzle Vault (8 logic rules), Survival (collapsing maze), Custom Maze
  (16 parameters, 6 generation algorithms).
- **24 mechanisms**: sigil keys & gates, pressure plates, levers, rune nodes
  (including ordered sequences), secret walls, phase walls/roads, portal pairs,
  one-way folds, dynamic walls, timed gates, fragile floors, cycle traps,
  energy bridges, growing plant walls, sanctuaries, sliding ice floors,
  pushable seed-blocks, rising/draining water levels, rotating chambers and
  the sealed final exit.
- **Guardians & critters**: 24 enemies with a ten-state behaviour model
  (patrol, observe, alert, chase, search, return, mechanism-stunned…) and
  16 harmless critters to discover for the codex.
- **Growth & collection**: 12 appearances, 24 talents in 3 branches,
  18 craftable items, 72 relics, 40 achievements, rotating quests,
  24 story tablets, 6 Observatory keepers + 8 world keepers, workshop, statistics and local records.
- **Rich lobby & HUD**: interactive world atlas, live minimap with fog that
  reveals as you explore, per-run timer/steps/score, objectives, mechanism
  state, backpack, expedition log and ability bar.
- **Audio**: 36 synthesized sound effects and 12 procedural music themes
  (8 worlds, lobby, echo realm, boss, ending) with harmony/arp/ambience layers
  and full volume controls.

Every generated maze is proven solvable before you enter: a resource-closure
validator expands the state space (position × phase × keys × gates × runes)
and generation retries with a derived seed until the exit is provably reachable.
A 1,000-seed automated test across all six algorithms passes with zero failures.

## Play

- Open `game/index.html` directly in desktop Chrome, or serve it:
  `node serve.ts` then visit http://localhost:8080
- Move: WASD / arrows / click explored ground · Phase Shift: Space ·
  Interact: E · Scan: Q · Hint: H · Map: M · Marker: B · Items: 1–6 · Pause: Esc
- Progress autosaves to local storage; export/import JSON in Settings.

## Structure

- `game/index.html` — page shell (top bar, navigation, screens)
- `game/css/style.css` — Ancient Arcane Cartography × Clockwork Fantasy UI
- `game/js/data.js` + `game/js/expansion.js` — all content data (8 worlds,
  48 levels, skins, talents, items, relics, achievements, quests, stories,
  enemies, critters, keepers, help)
- `game/js/maze.js` — seeded RNG, six maze algorithms, mechanism placement,
  solvability validator, route finding
- `game/js/audio.js` — procedural Web Audio SFX + music themes
- `game/js/render.js` — 2.5D maze rendering, figures, fog/light, minimap, atlas
- `game/js/game.js` — save profile, run engine, mechanisms, enemy AI, modes,
  scoring and settlement
- `game/js/ui.js` — lobby, all second-level screens, HUD, modals, input, loop
- `main.ts` — make.fun hand-in program (copies `game/` + `screenshots/`,
  writes `dossier.json` via `vendor/makefun-game.ts`)

## License

MIT — see `LICENSE`.
