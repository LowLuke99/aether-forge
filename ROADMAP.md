# Roadmap / TODO

Working list of what's planned or worth doing next. Check items off as they ship and
move the details into `CHANGELOG.md`. Ordered roughly by priority.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done

---

## 🎯 Next up (content keeps pace with the 5 new buildings)
- [x] **Achievements** for the new buildings (own 1/10/50 each) + higher production/CPS
      tiers + "own 10 of every building". → `js/data.js` `ACHIEVEMENTS`. (2026-06-09)
- [x] **Milestone Skill-Point rewards** for the new production tiers (1T/s, 1Qa/s, all-15,
      any-to-100). → `MILESTONES` in `js/game.js`. (2026-06-09)
- [x] **Building milestone production bonuses** (×2 at 10/25/50/100/150/200) — major
      mid/late balance lever. `calcBuildingMilestoneMult` in `js/game.js`. (2026-06-09)
- [x] **Realm showcase** + buy/unlock animations + themed building cards. (2026-06-09)
- [x] **Synergy upgrades** scaling with distinct buildings owned. (2026-06-09)
- [ ] **Quests** that reference the new buildings so they appear in rotation
      → check `js/quests.js` generation pool.
- [ ] Verify **prestige scaling** (rebirth gain, Void Tree) still feels right now that
      end-game production is much higher (milestone bonuses make late-game CPS much larger)
      → `js/prestige.js`.
- [ ] **Perf:** `renderRealm()` rebuilds all sprite SVGs on every buy; if late-game janky,
      switch to incremental sprite add (the `.realm-sprite.pop` CSS is already in place).
      NOTE: `buyUpgrade()` now also calls `renderRealm()`/`renderBuildings()` — same
      consideration applies there if it gets janky.

## 🔧 Done 2026-06-09 (this session)
- [x] **Save reliability:** 20s autosave + save on tab hide/close + backup key fallback.
- [x] **Upgrade display bug:** CPS/building rates refresh immediately on upgrade purchase.
- [x] **Void Tree:** cursor-edge panning + much wider (5200px) stage.
- [x] **Steampunk retheme:** brass/iron chrome over the cosmic core (`style.css`).

## ✨ Polish / visual
- [x] Add a subtle **per-building unlock flash** the first time each new building is
      affordable (the `.new-available` pulse class already exists in CSS). → wired into
      `updateBuildingAffordability` (rising-edge), recolored green. (2026-06-09)
- [ ] Consider a **"reduce motion"** toggle that throttles canvas embers/shooting stars
      for lower-end machines.
- [x] Resource-bar currency icons upgraded to animated SVGs with per-currency tinted
      glow (Aether/Void/Soul/Token) + orb-metric SVG glyphs. (2026-06-09)

## 🧪 Quality / housekeeping
- [ ] Manual playtest pass: buy each new building + upgrade, confirm CPS/cost display,
      tooltips, and milestone bar all render correctly.
- [ ] Balance review: confirm cost→CPS ratio of new tiers matches the existing curve
      (currently ~×14–15 cost / ~×10 CPS per tier).
- [ ] Decide on a **versioning scheme** (e.g. tag `v1.0` once the 15-building set is
      fully supported by achievements/quests/milestones).

## 💡 Ideas / maybe-later
- [ ] A 6th building tier + its own prestige layer.
- [ ] Sound effects / mute toggle.
- [ ] Offline-progress summary modal on load.

---

### Pick-up notes (last session: 2026-06-09)
Added 5 buildings + 29 upgrades + a batch of new visual effects, then set up git and
these docs. **The new buildings work in-game** (rendering, buying, CPS, upgrades all
hook in automatically) — but they are **not yet covered by achievements, milestones,
or quests**. That's the most valuable next step (top of "Next up").
