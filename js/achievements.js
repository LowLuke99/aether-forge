/* ===== ACHIEVEMENT CHECKING ===== */

let _achCheckTimer = 0;

function checkAchievements() {
  _achCheckTimer++;
  if (_achCheckTimer % 10 !== 0) return; // check every 10 ticks

  let anyNew = false;
  for (const a of ACHIEVEMENTS) {
    if (G.achievements[a.id]) continue;
    if (meetsAchCondition(a)) {
      G.achievements[a.id] = true;
      anyNew = true;
      if (a.reward && a.reward.sp) {
        G._totalSP = (G._totalSP || 0) + a.reward.sp;
        notify('🏆 Achievement!', `${a.icon} ${a.name} — +${a.reward.sp} SP`, 'ach');
      } else {
        notify('🏆 Achievement!', `${a.icon} ${a.name}`, 'ach');
      }
      logMsg(`Achievement: ${a.name}`);
    }
  }
  if (anyNew) {
    renderAchievements();
    renderSkillTree();
  }
}

function meetsAchCondition(a) {
  const t = a.trigger;
  switch (t.type) {
    case 'totalAether':
      return G.totalAether >= t.amount || (G._lifetimeAether || 0) + G.totalAether >= t.amount;
    case 'cps':
      return calcCPS() >= t.amount;
    case 'clicks':
      return G.stats.clicks >= t.count;
    case 'building':
      return (G.buildings[t.id] || 0) >= t.count;
    case 'rebirths':
      return G.prestige.rebirths >= t.count;
    case 'awakenings':
      return G.prestige.awakenings >= t.count;
    case 'transcendences':
      return G.prestige.transcendences >= t.count;
    case 'skillsUnlocked':
      return G.stats.skillsUnlocked >= t.count;
    case 'crits':
      return G.stats.crits >= t.count;
    case 'upgradesBought':
      return G.stats.upgradesBought >= t.count;
    case 'anyBuildingCount':
      return BUILDINGS.some(b => (G.buildings[b.id]||0) >= t.count);
    case 'allBuildings':
      return BUILDINGS.every(b => (G.buildings[b.id]||0) >= t.count);
    case 'timePlayed':
      return G.stats.timePlayed >= t.seconds;
    default:
      return false;
  }
}
