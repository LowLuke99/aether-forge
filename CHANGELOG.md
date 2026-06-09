# Changelog

All notable changes to Aether Forge are logged here, newest first.
Format is loosely based on [Keep a Changelog](https://keepachangelog.com/).
Each entry should map to one or more git commits.

---

## [Unreleased]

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
