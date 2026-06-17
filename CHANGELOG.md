# Changelog

All notable changes to Aether Forge are logged here, newest first.
Format is loosely based on [Keep a Changelog](https://keepachangelog.com/).
Each entry should map to one or more git commits.

---

## [Unreleased]

### Added — Collapsible side panels (2026-06-09)
- The left and right panels can now each collapse to a thin 40px rail via an edge toggle
  (chevron), letting the player focus on the middle buildings/upgrades column — the first
  step of the "too many options on screen" declutter. State persists in
  `G.settings.leftCollapsed` / `rightCollapsed` (saved with the rest of settings).
  The orb canvas re-fits after the left panel's expand tween.
  (`index.html`, `.panel-toggle`/`.collapsed` in `style.css`, `setupPanelToggle` in
  `js/main.js`, defaults in `js/save.js`)

### Changed — Header declutter: icon-only buttons (2026-06-09)
- The five header buttons (Save / Fullscreen / Export / Import / Wipe) were wide text+emoji
  pills crowding the title and resource chips. Collapsed them to compact 32px **icon-only**
  buttons with clean stroke SVGs (label moved to `title`/`aria-label`), reclaiming ~150px of
  header width. (`index.html`, `.hbtn` in `style.css`)
- Save-success feedback and the fullscreen state now use CSS classes (`.saved`, `.active`)
  instead of `textContent` swaps, so they no longer clobber the inline SVG icon.
  (`js/save.js`, `js/main.js`, `style.css`)

### Changed — Replaced old currency/metric icons with animated SVGs (2026-06-09)
- **Currencies** (Aether, Void Shards, Soul Crystals, Spin Tokens) were flat CSS gradient
  circles while buildings had rich animated SVGs. Replaced all four `.res-orb` divs with
  inline animated SVG icons matching the building quality: a faceted Aether gem with a
  sweeping glint, a pulsing Void shard, a beating Soul crystal, and a slowly flipping
  Spin-token coin. Each has a currency-tinted drop-shadow + gentle idle float.
  (`index.html`, `.res-svg`/`.ico-*`/`token-flip` in `style.css`)
- **Orb metrics** (/click, /s, clicks) swapped from `⚡ ∞ 🖱` emoji to crisp inline SVG
  glyphs (`.met-svg`). (`index.html`, `style.css`)
- Removed the now-unused `.res-orb`/`*-orb-ico` rules and `resGlow` keyframe.

### Added — "Now affordable" building pulse (2026-06-09)
- Wired up the previously-unused `.new-available` class: a building card now pulses the
  instant it crosses from unaffordable → affordable (rising-edge detection in
  `updateBuildingAffordability`, `js/ui.js`). Recolored the pulse green with a subtle scale
  pop to match the theme. Guarded so loading a save you can already afford doesn't spam it.
  (`js/ui.js`, `newPulse` in `style.css`)

### Verified — Save data is field-complete (2026-06-09)
- Audited `getSaveObj()`/`loadGame()` against the full `G` state: every persistent field
  round-trips, **including `upgrades`** (`G.upgrades`, keyed by id). No game progress is
  stored outside `G`, and nothing writes to `localStorage` outside the save system — so the
  explicit allow-list captures everything. Only `G._log` (ephemeral on-screen message log)
  is intentionally not persisted. (`js/save.js`)

### Fixed — Wipe didn't actually wipe + green reset animation (2026-06-09)
- **Wipe gave no fresh start:** `wipeSave()` removed only `SAVE_KEY` and left
  `SAVE_KEY_BACKUP`, which `loadGame()` then restored on reload — so progress came back.
  It now clears **both** keys via `clearAllSaveData()`. Also added a `_wiping` guard that
  blocks `saveGame()` for the rest of the page's life, so the autosave / `pagehide` /
  `visibilitychange` / `beforeunload` handlers can't re-persist state mid-wipe and resurrect
  the save. (`js/save.js`)
- **Green wipe animation:** "Delete Everything" now plays a full-screen green burst + scan +
  flash (`#wipe-overlay`, 1.4s) before reloading, using the existing `--green`/`--greenL`
  theme. (`playWipeAnimation` in `js/save.js`, keyframes in `style.css`)

### Fixed — Save reliability on refresh (2026-06-09)
- **Orb clicks now persist:** only buys/prestige called `scheduleSave()`; click-only aether
  could be lost on a quick refresh. `handleOrbClick` now schedules a (throttled) save too.
  (`js/game.js`)
- Added a `beforeunload` save backstop alongside `pagehide`/`visibilitychange`. (`js/save.js`)

### Fixed — Buy something, refresh, lose it (2026-06-09)
- Purchases triggered **no save at all** — they only persisted on the 20s autosave or the
  unload handler, so refreshing right after buying could drop the purchase. Added a
  throttled `scheduleSave()` (saves immediately, then ≤once/sec with a trailing save) and
  wired it into every state-changing action: `buyBuilding`, `buyUpgrade`, `unlockSkill`,
  `buyVoidTreeNode`, `doRebirth`/`doAwakening`/`doTranscendence`, void/soul shop buys.
  (`js/save.js`, `js/game.js`, `js/prestige.js`)

### Added / Changed — Fullscreen + right-side button de-squish (2026-06-09)
- **Fullscreen toggle:** new `⛶ Full` header button (and **F** key) toggles fullscreen via
  the Fullscreen API; label flips to `⛶ Exit` and stays in sync with Esc/F11.
  (`toggleFullscreen`/`updateFullscreenBtn` in `js/main.js`, button in `index.html`)
- **De-squished the right panel:** the long `Void Tree` button was crammed into the
  Prestige sub-tab row (3 `flex:1` buttons in 310px). Pulled it out into its own
  full-width "🌑 Enter Void Tree" button below the Rebirth/Shops tabs. (`index.html`,
  `.vt-open-btn` in `style.css`)
- **Header buttons** given labels (Export/Import/Wipe were icon-only) and more padding/gap.

### Fixed — Save reliability + upgrade display + Void Tree nav + steampunk retheme (2026-06-09)
- **Losing progress on a new version** — autosave only ran every 60s and there was *no*
  save on tab-close/reload, so reloading to pick up a new build could drop a minute+ of
  play. Now: autosave every 20s, plus a silent save on `visibilitychange`(hidden) and
  `pagehide`, **and** a redundant `SAVE_KEY_BACKUP` — `saveGame()` copies the last good
  save to the backup before overwriting, and `loadGame()` falls back to it if the primary
  is missing/corrupt. (`js/save.js`)
- **Upgrades looked like they didn't apply** until you bought another building. The
  production *was* applied immediately, but `buyUpgrade()` only re-rendered the upgrade
  list — header CPS and per-building rates stayed stale until the next `buyBuilding()`
  refresh. `buyUpgrade()` now calls `updateUI()` + `renderBuildings()` + `renderRealm()`.
  (`js/game.js`)

### Changed — Void Tree navigation + size (2026-06-09)
- **Cursor-edge panning** (RTS-style): move the pointer toward any edge of the Void Tree
  viewport and the galaxy glides that way, faster the closer you are. Click-drag grab and
  wheel/trackpad scroll still work; no keyboard needed. (`_vtAttachPan` in `js/prestige.js`)
- **Endlessly wide:** stage grown to 5200×2200 with the node cluster centred in a band, so
  there's a large starfield to roam. Node + connector positions now share one
  `_vtNodePos()` helper so they always agree. (`js/prestige.js`)

### Changed — Full steampunk-metal retheme (2026-06-09)
- Pivoted the `:root` palette to dark-iron/oiled-brass chrome (warm parchment text) while
  keeping the cosmic-violet "aether energy" glows. Appended a `STEAMPUNK RETHEME` block:
  riveted hull panels with brass seams, engraved brass section headers + tabs, bolted
  brass-framed cards with corner rivets, bronze buttons, gauge-style resource chips, brass
  scrollbar. The **crystal ball orb area and the star/galaxy canvases are untouched.**
  (`style.css`)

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
