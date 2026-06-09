# Roadmap / TODO

Working list of what's planned or worth doing next. Check items off as they ship and
move the details into `CHANGELOG.md`. Ordered roughly by priority.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done

---

## 🎯 Next up (content keeps pace with the 5 new buildings)
- [ ] **Achievements** for the new buildings (own 1 / 50 / 100 of each, "Own all 15
      buildings", reach 1T/s, 1Qa/s production milestones). → `js/data.js` `ACHIEVEMENTS`.
- [ ] **Milestone Skill-Point rewards** for the new production tiers (1Qa/s, 1Qi/s)
      → `MILESTONES` in `js/game.js`.
- [ ] **Quests** that reference the new buildings so they appear in rotation
      → check `js/quests.js` generation pool.
- [ ] Verify **prestige scaling** (rebirth gain, Void Tree) still feels right now that
      end-game production is much higher → `js/prestige.js`.

## ✨ Polish / visual
- [ ] Add a subtle **per-building unlock flash** the first time each new building is
      affordable (the `.new-available` pulse class already exists in CSS).
- [ ] Consider a **"reduce motion"** toggle that throttles canvas embers/shooting stars
      for lower-end machines.
- [ ] Resource-bar chips for the new buildings' theme colors (optional flavor).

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
