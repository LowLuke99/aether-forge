# Changelog

All notable changes to Aether Forge are logged here, newest first.
Format is loosely based on [Keep a Changelog](https://keepachangelog.com/).
Each entry should map to one or more git commits.

---

## [Unreleased]

### Fixed (2026-06-09)
- **Saving was completely broken** — `btoa()` throws on non-Latin1 chars and the save
  data contains emoji (quests/abilities/spin history), so every `saveGame()` threw and
  nothing persisted (buildings, production, all progress). Switched to UTF-8-safe base64
  (`_b64encode`/`_b64decode` in `js/save.js`), backward-compatible with legacy ASCII saves.
- **Skills panel** icon overlap fixed (grid layout); each branch's 6 nodes now hue-shift
  per tier so they read as distinct instead of identical.

### Changed — All remaining emoji → animated SVG (2026-06-09)
- **Void Tree nodes**, **achievements** (building ones reuse their building icon),
  **quests** (by category), and **abilities** (gem/hex by rarity & active/passive) now use
  animated SVG icons. Game is now emoji-free across buildings, upgrades, skills, void tree,
  achievements, quests, and abilities.

### Changed — Animated icons, Upgrades/Skills remodel, Void Tree (2026-06-09)
- **Animated-icon library** (`FX_ICONS` in `js/ui.js`): reusable animated SVGs replacing
  emoji — blade/orb/web for click/global/synergy upgrades, flame/gear/flask/rift/star per
  skill branch; building-upgrades reuse their building's own animated icon.
- **Upgrades tab remodelled:** single-column themed cards (per-type colour), glowing icon
  box, now surfaces the effect line.
- **Skills remodelled:** larger nodes with animated branch icons; polished
  owned/available/locked states.
- **Slight skill buff:** f1 15→20%, f2 30→40%, f4 60→80% click; a3 8→10%, al3 12→15%,
  al4 20→25% CPS (effect text + `game.js` multipliers kept in sync).
- **Void Tree:** drag-to-pan (grab cursor) on top of scroll; enlarged 1500×1500 stage and
  **15 new nodes** (vt25–vt39, outer spiral arms); brighter background/nebulas/nodes from
  the earlier pass; view centers on open. (Now 40 nodes total.)

### Added — Easter eggs (2026-06-09)
- **Konami code** (↑↑↓↓←→←→ B A) → "🌈 Aether Overdrive": ×7 production for 30s (reuses
  the `G.lucky` mechanic), rainbow spark storm + screen hue-cycle, 1-minute cooldown.
- **Title secret:** tap the "⚡ AETHER FORGE" logo 7× quickly → +7 Spin Tokens.
- **Secret friend code:** type **`cohen`** anywhere → "👑 Cohen's Blessing": gold banner,
  ~10 min of production as instant Aether + 3 Spin Tokens (`SECRET_WORDS` map / `triggerCohenEgg`
  in `js/ui.js`; extensible — add more words to the map).
- Hidden console hint on load. (`initEasterEggs` / `triggerAetherOverdrive` / `tapTitleSecret`
  in `js/ui.js`, wired from `init` in `js/main.js`; `.egg-flash` / `.egg-rainbow` CSS.)

### Added — Balance, building hype, Realm showcase & content (2026-06-09)
- **Balance: milestone production bonuses.** Each building now gains **×2 production**
  at owned counts 10/25/50/100/150/200 (`calcBuildingMilestoneMult` in `js/game.js`); the
  card's progress bar fills toward the next one. Crossing a tier fires a celebration. Slight
  early-game bump to the two cheapest buildings' `baseCps`. Tooltip shows the milestone bonus.
- **Building cards overhauled.** Larger, taller cards themed to each building's own color
  (per-card `--bc`): colored glow behind a bigger 64px icon, owned-state pulse + accent rail,
  prominent colored count, and a ×N milestone badge. (`renderBuildings`/`updateBuildingUI`, CSS.)
- **Buy & unlock animations.** Every purchase pops the icon + spark burst + floating "+N".
  The **first** of a building triggers a center **"⚡ NEW STRUCTURE UNLOCKED"** banner and a
  sprite that flies to the Realm tab. (`unlockBuilding`, `buildingBuyFeedback`,
  `buildingMilestoneCelebrate`, `flySpriteToRealm` in `js/ui.js`.)
- **Realm showcase tab.** New left-panel **Realm** tab (Cookie-Clicker style): each owned
  building shows as a growing cluster of animated mini-sprites with count + CPS share.
  (`renderRealm` in `js/ui.js`; tab markup in `index.html`.)
- **More content:**
  - Achievements for all 5 new buildings (own 1/10/50 each), plus higher production/CPS tiers
    and a "own 10 of every building" goal. (`ACHIEVEMENTS` in `js/data.js`.)
  - New SP milestones: 1T/s, 1Qa/s, all-15-buildings, any-building-to-100. (`MILESTONES`.)
  - **Synergy upgrades** (new `type:'synergy'`): +2/4/8% all production *per distinct building
    owned* — rewards a broad realm. (`calcGlobalMult` + `UPGRADES` in `js/data.js`.)

### Added — Content expansion (2026-06-09)
- **5 new high-tier buildings** (continuing the cost/CPS curve past Reality Core),
  each with a custom animated inline-SVG icon in a fresh color palette:
  | Building | Color | baseCost | baseCps |
  |---|---|---|---|
  | Chrono Spindle | teal `#14b8a6` | 1.1e12 | 5e8 |
  | Astral Weave | rose `#f43f5e` | 1.6e13 | 5e9 |
  | Quantum Singularity | indigo `#6366f1` | 2.4e14 | 5e10 |
  | Empyrean Throne | gold `#eab308` | 3.6e15 | 5e11 |
  | Genesis Engine | lime `#84cc16` | 5.4e16 | 5e12 |
- **29 new upgrades** in `UPGRADES`:
  - 5 per new building (`cs1–5`, `aw1–5`, `qs1–5`, `et1–5`, `ge1–5`) following the
    standard ×2/×2/×2/×2/×4 pattern at owned counts 1/10/25/50/100.
  - 2 high-tier global upgrades: `gu7` (×2.5), `gu8` (×3).
  - 2 high-tier click upgrades: `cu8` (×15), `cu9` (×25).

### Added — Visual effects (2026-06-09)
- Click sparks now draw from a **14-color palette** (added teal, rose, indigo, gold,
  lime, sky); ~25% spawn as spinning **4-point star** sparks.
- Each click emits a **color-tinted expanding shockwave ring** (`.click-shock`).
- Canvas background upgraded in `ui.js`:
  - Two slowly orbiting **colored nebula accents** (teal + rose) that brighten with CPS.
  - Stars now twinkle in **6 tints** instead of plain white.
  - **26 rising ember motes** in 6 colors drifting toward the orb.
  - Occasional **shooting stars** with colored fading tails.
- New CSS keyframes: `starFly`, `shockExpand`; class `.star-spark`, `.click-shock`.

### Added — Project organization (2026-06-09)
- Initialized **git** version control for the project.
- Added `README.md` (overview, structure, how-to-run, edit map).
- Added `CHANGELOG.md` (this file) and `ROADMAP.md` (what's next).
- Added `.gitignore` (macOS/editor cruft).
- Added `CLAUDE.md` — project context for the Claude Code app (architecture,
  conventions, how to run) so future chats start fully informed.

---

## How to keep this updated
1. Make a change.
2. Add a bullet under **[Unreleased]** describing *what* and *why* (not just *how*).
3. Commit with a message that references the change.
4. When shipping a milestone, rename **[Unreleased]** to a version + date and start
   a fresh **[Unreleased]** section on top.
