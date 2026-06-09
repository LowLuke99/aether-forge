# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Aether Forge** — a browser-based incremental/idle ("clicker") game. Pure vanilla
**HTML + CSS + JavaScript**. There is **no build step, no package manager, no tests,
and no server**.

## Running & "testing"

- **Run:** open `index.html` directly in a browser (`open index.html` on macOS). That's it.
- **No build / lint / test tooling exists.** Do not invent npm scripts or a test runner.
- **Syntax-check JS** edits with `node --check js/<file>.js` (the files use browser globals,
  so `node --check` is for syntax only — it cannot execute them).
- **Game state** persists to `localStorage`; the header has Save / Export / Import / Wipe.
  To reset while developing, use the Wipe button or clear the site's localStorage.

## Architecture (the big picture)

Scripts are plain `<script>` tags loaded **in dependency order** at the bottom of
`index.html` — there are no modules/imports, so **every top-level `const`/`function`
is a global** shared across files. Load order matters:

```
data → game → ui → prestige → achievements → save → spin → quests → main
```

Two pillars hold the whole game together:

1. **`js/game.js` — state + math.** A single mutable global object **`G`** holds *all*
   game state (resources, `buildings{}`, `upgrades{}`, `skills{}`, prestige, stats, combo,
   abilities…). The economy is computed by aggregator functions that **scan every source
   of multipliers** rather than storing derived totals:
   - `calcCPS()` → total aether/sec (sums buildings × `calcBuildingMult` × `calcGlobalMult`,
     then applies ability/skill/lucky/transcendence modifiers).
   - `calcClickPower()`, `calcBuildingMult(id)`, `calcGlobalMult()`, `calcBuildingDiscount()`
     — each loops over `UPGRADES`, `SKILLS`, the shops, and Void-Tree bonuses.
   - `gameTick()` is the heartbeat (~runs on an interval from `main.js`): accrues aether,
     decays combo, ticks abilities, checks quests/achievements/milestones, auto-saves every 60s.
   Because totals are always recomputed, **adding a new multiplier source means adding a
   loop/clause inside the relevant `calc*` function** — there is no central registry.

2. **`js/data.js` — all content as data.** Buildings, upgrades, skills, achievements, and
   prestige shops are declarative arrays/objects. Most systems iterate these arrays, so
   **adding content is usually append-only** and automatically flows into rendering, CPS,
   upgrades, and the "own all buildings" milestone — *but not* into achievements/quests/
   milestones, which reference content by hardcoded id and must be extended separately.

Other files: **`ui.js`** (all DOM rendering, tooltips, the `<canvas>` star/nebula background,
and click particle effects), **`prestige.js`** (Rebirth/Awakening/Transcendence + the
full-screen Void Tree), **`spin.js`** (gacha-style ability rewards), **`quests.js`**,
**`achievements.js`**, **`save.js`** (serialize/deserialize `G`), **`main.js`** (bootstrap +
event wiring).

## Conventions when adding content

`data.js` has the shapes:

```js
// BUILDINGS entry
{ id, name, desc, flavor, baseCost, baseCps, color, icon /* inline SVG string */ }

// UPGRADES entry
{ id, name, type:'building'|'click'|'global', icon, desc, effect,
  mult, target, cost, trigger:{ type:'building'|'aether'|'clicks', ... } }
```

- Building cost scales **×1.15 per purchase** (`buildingCost` in `game.js`).
- Per-building upgrades conventionally unlock at owned counts **1 / 10 / 25 / 50 / 100**,
  with the count-100 one being the big (`×4`) upgrade; the rest are `×2`.
- New content is **append-only and save-compatible** — `G.buildings`/`G.upgrades` are keyed
  by id, so existing saves keep working when you add entries.
- `UPGRADES.target` must equal a building `id` (for `type:'building'`), or `'click'` /
  `'global'`. The `calc*` functions in `game.js` match on `target`.

## Keep the logs current

This repo is deliberately documented so work can be picked up across sessions:
- **`CHANGELOG.md`** — add a bullet under `[Unreleased]` for every change (what + why).
- **`ROADMAP.md`** — the TODO list; its "Pick-up notes" section says what to do next.
- **`README.md`** — human-facing overview, file map, and an "I want to… → edit this" table.

After a meaningful change, update `CHANGELOG.md` and (if relevant) tick/append `ROADMAP.md`,
then commit. Current top priority (per ROADMAP): the 5 newest buildings work in-game but are
**not yet covered by achievements, milestones, or quests** — extend those in `data.js`/`game.js`.
