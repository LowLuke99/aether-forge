/* ===== GAME STATE ===== */
let G = {
  aether: 0, totalAether: 0,
  voidShards: 0, totalVoidShards: 0,
  soulCrystals: 0, totalSoulCrystals: 0,
  spinTokens: 0, spinsTotal: 0,
  buildings: {}, upgrades: {}, skills: {}, achievements: {},
  prestige: { rebirths:0, awakenings:0, transcendences:0, voidShopBought:{}, soulShopBought:{}, voidTree:{} },
  stats: { clicks:0, crits:0, manualAether:0, timePlayed:0, upgradesBought:0, skillsUnlocked:0, runStartTime:Date.now() },
  settings: { bulk:1 },
  lucky: { active:false, endTime:0, mult:1 },
  abilityInventory: {}, abilityPassives: {}, activeAbilities: [null,null,null],
  spinHistory: [],
  quests: null,
  combo: { count:0, lastClick:0, decayTimer:0 },
  _maxCombo: 0,
  _log: [], milestones: {}, livingBonus: {}
};

/* ===== NUMBER FORMAT ===== */
const SUFFIXES = ['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd'];

function fmt(n, decimals=2) {
  if (n === Infinity) return '∞';
  if (!isFinite(n) || n === null || n === undefined) return '0';
  if (n < 0) return '-' + fmt(-n, decimals);
  if (n < 1000) return n.toFixed(n < 10 ? decimals : 0);
  const exp = Math.floor(Math.log10(Math.abs(n)) / 3);
  const idx = Math.min(exp, SUFFIXES.length - 1);
  if (exp >= SUFFIXES.length) return n.toExponential(2);
  return (n / Math.pow(1000, idx)).toFixed(decimals) + SUFFIXES[idx];
}

function fmtTime(s) {
  if (s < 60) return s.toFixed(0) + 's';
  if (s < 3600) return Math.floor(s/60) + 'm ' + (s%60|0) + 's';
  return Math.floor(s/3600) + 'h ' + Math.floor((s%3600)/60) + 'm';
}

/* ===== BUILDING COST ===== */
function buildingCost(id, count, n) {
  const b = BUILDINGS.find(x => x.id === id);
  const discount = calcBuildingDiscount();
  let total = 0;
  for (let i = 0; i < n; i++) total += b.baseCost * Math.pow(1.15, count + i);
  return total * (1 - discount);
}

function buildingCostSingle(id) {
  return buildingCost(id, G.buildings[id] || 0, 1);
}

function maxAffordable(id) {
  const b = BUILDINGS.find(x => x.id === id);
  const discount = calcBuildingDiscount();
  const count = G.buildings[id] || 0;
  let n = 0, total = 0;
  while (n < 5000) {
    const next = b.baseCost * Math.pow(1.15, count + n) * (1 - discount);
    if (total + next > G.aether) break;
    total += next;
    n++;
  }
  return n;
}

/* ===== CPS ===== */
function calcCPS() {
  let total = 0;
  for (const b of BUILDINGS) {
    const count = G.buildings[b.id] || 0;
    if (count <= 0) continue;
    total += b.baseCps * count * calcBuildingMult(b.id);
  }
  total *= calcGlobalMult();
  // Ability CPS multiplier
  total *= calcAbilityCPSMult();
  // Cosmic c2: +0.1% per minute
  if (hasSkill('c2')) {
    const mins = (Date.now() - G.stats.runStartTime) / 60000;
    total *= 1 + Math.min(0.5, mins * 0.001);
  }
  // Lucky event
  if (G.lucky.active && Date.now() < G.lucky.endTime) total *= G.lucky.mult;
  // Transcendence stacking bonus
  if (G.prestige.transcendences > 0) total *= (1 + G.prestige.transcendences * 0.5);
  return total;
}

/* Owned-count milestones that each grant a ×2 production bonus to that building.
   The building card's progress bar fills toward the next one of these. */
const BUILDING_MILESTONES = [10, 25, 50, 100, 150, 200];

/* How many ×2 bonuses a given owned count has earned (and the total multiplier). */
function calcBuildingMilestoneMult(id) {
  const count = G.buildings[id] || 0;
  let m = 1;
  for (const t of BUILDING_MILESTONES) { if (count >= t) m *= 2; }
  return m;
}

/* The next milestone threshold not yet reached (or null once all are earned). */
function nextBuildingMilestone(id) {
  const count = G.buildings[id] || 0;
  return BUILDING_MILESTONES.find(t => count < t) || null;
}

function calcBuildingMult(id) {
  let mult = 1;
  for (const u of UPGRADES) {
    if (u.target === id && G.upgrades[u.id]) mult *= u.mult;
  }
  // Owned-count milestone bonus (×2 per threshold reached)
  mult *= calcBuildingMilestoneMult(id);
  if (hasSkill('a3')) mult *= 1.10;
  if (hasSkill('a6')) mult *= 1.25;
  if (hasSkill('al3')) mult *= 1.15;
  if (hasSkill('al4')) mult *= 1.25;
  if (hasSkill('al6')) mult *= 1.40;
  if (hasSkill('a4')) {
    let bonus = 0;
    for (const bld of BUILDINGS) bonus += Math.floor((G.buildings[bld.id]||0) / 10) * 0.005;
    mult *= (1 + bonus);
  }
  if (hasSkill('a5') && G.livingBonus) mult *= (1 + (G.livingBonus[id] || 0));
  // Void tree bonuses
  mult *= calcVoidTreeCPSMult();
  return mult;
}

/* Number of distinct building types with at least one owned (for synergy upgrades). */
function distinctBuildingTypes() {
  let n = 0;
  for (const b of BUILDINGS) if ((G.buildings[b.id] || 0) > 0) n++;
  return n;
}

function calcGlobalMult() {
  let mult = 1;
  let synTypes = -1;
  for (const u of UPGRADES) {
    if (!G.upgrades[u.id]) continue;
    if (u.target === 'global') mult *= u.mult;
    else if (u.type === 'synergy') {
      if (synTypes < 0) synTypes = distinctBuildingTypes();
      mult *= 1 + u.per * synTypes;
    }
  }
  for (const item of VOID_SHOP) {
    if ((item.type === 'cps' || item.type === 'cps_mult') && G.prestige.voidShopBought[item.id]) {
      mult *= item.type === 'cps' ? (1 + item.value) : item.value;
    }
  }
  for (const item of SOUL_SHOP) {
    if ((item.type === 'cps' || item.type === 'cps_mult') && G.prestige.soulShopBought[item.id]) {
      mult *= item.type === 'cps' ? (1 + item.value) : item.value;
    }
  }
  if (hasSkill('c1')) mult *= 1.05;
  if (hasSkill('c5')) mult *= 1.15;
  if (hasSkill('c6')) mult *= 1.10;
  // Void tree global mult
  mult *= calcVoidTreeGlobalMult();
  return mult;
}

function calcClickPower() {
  let base = 1;
  for (const u of UPGRADES) {
    if (u.target === 'click' && G.upgrades[u.id]) base *= u.mult;
  }
  if (hasSkill('f1')) base *= 1.20;
  if (hasSkill('f2')) base *= 1.40;
  if (hasSkill('f4')) base *= 1.80;
  if (hasSkill('al2')) base += calcCPS() / 1000 * 0.1;
  if (hasSkill('al6')) base *= 1.50;
  for (const item of VOID_SHOP) {
    if (item.type === 'click' && G.prestige.voidShopBought[item.id]) base *= (1 + item.value);
  }
  for (const item of SOUL_SHOP) {
    if (item.type === 'click' && G.prestige.soulShopBought[item.id]) base *= (1 + item.value);
  }
  if (hasSkill('f6')) base = Math.max(base, calcCPS() * 0.02);
  if (G.upgrades['cu6']) base = Math.max(base, calcCPS() * 0.01);
  // Ability multiplier
  base *= calcAbilityClickMult();
  // Void tree click bonus
  base *= calcVoidTreeClickMult();
  return base;
}

function calcCritChance() {
  let c = 0;
  if (hasSkill('f3')) c += 0.05;
  if (hasSkill('f5')) c += 0.10;
  return c;
}
function calcCritMult() { return hasSkill('f5') ? 8 : 5; }

function calcBuildingDiscount() {
  let d = 0;
  if (hasSkill('a1')) d += 0.05;
  if (hasSkill('a2')) d += 0.10;
  if (hasSkill('a6')) d += 0.20;
  for (const item of VOID_SHOP) {
    if (item.type === 'discount' && G.prestige.voidShopBought[item.id]) d += item.value;
  }
  for (const item of SOUL_SHOP) {
    if (item.type === 'discount' && G.prestige.soulShopBought[item.id]) d += item.value;
  }
  d += calcAbilityDiscount();
  // Void tree discount
  d += calcVoidTreeDiscount();
  return Math.min(d, 0.85);
}

function calcSkillPoints() {
  let spent = 0;
  for (const branch of Object.values(SKILLS)) {
    for (const node of branch.nodes) {
      if (G.skills[node.id]) spent += node.cost;
    }
  }
  return Math.max(0, (G._totalSP || 0) - spent);
}

function hasSkill(id) { return !!G.skills[id]; }

function isSkillUnlocked(branchKey, nodeIdx) {
  const branch = SKILLS[branchKey];
  return nodeIdx === 0 || !!G.skills[branch.nodes[nodeIdx - 1].id];
}

/* ===== COMBO SYSTEM ===== */
const COMBO_WINDOW_MS = 800; // ms between clicks to maintain combo
const COMBO_MAX = 8;

function updateCombo() {
  const now = Date.now();
  const elapsed = now - G.combo.lastClick;
  if (elapsed <= COMBO_WINDOW_MS) {
    G.combo.count = Math.min(G.combo.count + 1, COMBO_MAX);
  } else {
    G.combo.count = 1;
  }
  G.combo.lastClick = now;
  if (G.combo.count > (G._maxCombo || 0)) G._maxCombo = G.combo.count;
  return G.combo.count;
}

function getComboMult() {
  const c = G.combo.count;
  if (c <= 1) return 1;
  return 1 + (c - 1) * 0.15; // +15% per combo level
}

function tickCombo(dt) {
  const now = Date.now();
  if (G.combo.count > 1 && now - G.combo.lastClick > COMBO_WINDOW_MS + 200) {
    G.combo.count = Math.max(1, G.combo.count - 1);
    updateComboUI();
  }
}

function updateComboUI() {
  const display = document.getElementById('combo-display');
  const multEl = document.getElementById('combo-mult');
  const bar = document.getElementById('combo-bar');
  if (!display) return;
  if (G.combo.count > 1) {
    display.classList.remove('hidden');
    multEl.textContent = G.combo.count + '× COMBO!';
    const pct = (G.combo.count / COMBO_MAX) * 100;
    if (bar) bar.style.width = pct + '%';
  } else {
    display.classList.add('hidden');
  }
}

/* ===== GAME TICK ===== */
let lastTick = Date.now(), tickCount = 0;

function gameTick() {
  const now = Date.now();
  const dt = Math.min((now - lastTick) / 1000, 5);
  lastTick = now;
  tickCount++;

  const cps = calcCPS();
  const gained = cps * dt;
  G.aether += gained;
  G.totalAether += gained;
  G.stats.timePlayed += dt;

  // Living architecture
  if (hasSkill('a5')) {
    for (const b of BUILDINGS) {
      if ((G.buildings[b.id]||0) > 0) {
        G.livingBonus[b.id] = (G.livingBonus[b.id]||0) + dt/60*0.01;
      }
    }
  }

  // Lucky event
  if (hasSkill('al5') && !G.lucky.active && Math.random() < 0.05 * dt / 10) {
    G.lucky.active = true; G.lucky.mult = 2; G.lucky.endTime = Date.now() + 5000;
    notify('✨ Perfect Synthesis!', 'Production doubled for 5 seconds!', 'gold');
  }
  if (G.lucky.active && Date.now() >= G.lucky.endTime) G.lucky.active = false;

  // Tick combo decay
  tickCombo(dt);

  // Tick active abilities
  tickActiveAbilities(dt);

  // Check quests
  if (tickCount % 20 === 0) checkQuestProgress();

  // Check achievements
  checkAchievements();

  // Auto-save every 60s
  if (tickCount % 1200 === 0) saveGame();

  updateUI();
}

/* ===== CLICK ===== */
function handleOrbClick(e) {
  if (e.target === document.getElementById('combo-display')) return;

  const comboLevel = updateCombo();
  const comboMult = getComboMult();
  const basePow = calcClickPower();
  const critChance = calcCritChance();
  let isCrit = Math.random() < critChance;
  let amount = basePow * comboMult;
  if (isCrit) { amount *= calcCritMult(); G.stats.crits++; }

  G.aether += amount;
  G.totalAether += amount;
  G.stats.clicks++;
  G.stats.manualAether += amount;

  spawnFloat(amount, isCrit, e);
  spawnParticles(e);
  updateComboUI();

  // Orb click scale
  const orb = document.getElementById('orb-click-target');
  if (orb) { orb.style.transform = 'scale(0.92)'; setTimeout(()=>{ orb.style.transform=''; },80); }

  // Pulse ring animation
  animateOrbPulse();

  // Persist click progress too (throttled to ≤1 write/sec) so refreshing right
  // after clicking — not just after a buy — keeps the aether you earned.
  if (typeof scheduleSave === 'function') scheduleSave();
}

function animateOrbPulse() {
  const ring = document.getElementById('orb-pulse-ring');
  if (!ring) return;
  ring.style.opacity = '0.7';
  ring.style.r = '30';
  ring.style.transition = 'none';
  setTimeout(() => {
    ring.style.transition = 'all 0.5s ease-out';
    ring.style.r = '80';
    ring.style.opacity = '0';
  }, 10);
}

/* ===== BUY BUILDING ===== */
function buyBuilding(id, n) {
  if (n === 0) n = maxAffordable(id);
  if (n <= 0) return;
  const cost = buildingCost(id, G.buildings[id]||0, n);
  if (G.aether < cost) return;
  const prev = G.buildings[id] || 0;
  G.aether -= cost;
  G.buildings[id] = prev + n;
  const newCount = G.buildings[id];
  const b = BUILDINGS.find(x => x.id === id);
  logMsg(`Built ${n>1?n+'× ':''}${b.name}`);
  updateBuildingUI(id);
  checkUpgradesAvailable();
  if (typeof renderRealm === 'function') renderRealm();

  // First-ever of this building → big unlock moment
  if (prev === 0 && typeof unlockBuilding === 'function') {
    unlockBuilding(b);
  } else if (typeof buildingBuyFeedback === 'function') {
    buildingBuyFeedback(b, n);
  }
  // Crossed a production milestone (×2 bonus) during this purchase → celebrate
  const crossed = BUILDING_MILESTONES.find(t => prev < t && newCount >= t);
  if (crossed && typeof buildingMilestoneCelebrate === 'function') {
    buildingMilestoneCelebrate(b, crossed, calcBuildingMilestoneMult(id));
  }
  if (typeof scheduleSave === 'function') scheduleSave();
}

/* ===== BUY UPGRADE ===== */
function buyUpgrade(id) {
  const u = UPGRADES.find(x => x.id === id);
  if (!u || G.upgrades[u.id] || G.aether < u.cost) return;
  G.aether -= u.cost;
  G.upgrades[u.id] = true;
  G.stats.upgradesBought++;
  logMsg(`Purchased: ${u.name}`);
  notify('Upgrade!', `${u.name} — ${u.effect}`, 'upgrade');
  renderUpgrades();
  // Refresh the CPS/header and building cards immediately so the new multiplier
  // shows right away — previously the display stayed stale until the next
  // building purchase triggered a re-render.
  if (typeof updateUI === 'function') updateUI();
  if (typeof renderBuildings === 'function') renderBuildings();
  if (typeof renderRealm === 'function') renderRealm();
  if (typeof scheduleSave === 'function') scheduleSave();
}

/* ===== UNLOCK SKILL ===== */
function unlockSkill(branchKey, nodeIdx) {
  const branch = SKILLS[branchKey];
  const node = branch.nodes[nodeIdx];
  if (G.skills[node.id]) return;
  if (!isSkillUnlocked(branchKey, nodeIdx)) { notify('Skill Locked','Unlock the previous skill first.','error'); return; }
  const sp = calcSkillPoints();
  if (sp < node.cost) { notify('Not Enough SP',`Need ${node.cost} SP, have ${sp}.`,'error'); return; }
  G.skills[node.id] = 1;
  G.stats.skillsUnlocked++;
  logMsg(`Learned: ${node.name}`);
  notify('⚡ Skill!', `${node.name} — ${node.effect}`, 'skill');
  renderSkillTree();
  if (typeof scheduleSave === 'function') scheduleSave();
}

/* ===== AVAILABLE UPGRADES ===== */
function getAvailableUpgrades() {
  return UPGRADES.filter(u => {
    if (G.upgrades[u.id]) return false;
    const t = u.trigger;
    if (t.type === 'building') return (G.buildings[t.id]||0) >= t.count;
    if (t.type === 'aether') return G.totalAether >= t.amount;
    if (t.type === 'clicks') return G.stats.clicks >= t.count;
    return false;
  });
}

function checkUpgradesAvailable() {
  renderUpgrades();
  const avail = getAvailableUpgrades();
  const badge = document.getElementById('upg-badge');
  if (badge) badge.textContent = avail.length || '';
}

/* ===== LOGS ===== */
function logMsg(msg) {
  const time = new Date();
  const ts = `${time.getHours().toString().padStart(2,'0')}:${time.getMinutes().toString().padStart(2,'0')}:${time.getSeconds().toString().padStart(2,'0')}`;
  if (!G._log) G._log = [];
  G._log.unshift({ msg, ts });
  if (G._log.length > 60) G._log.pop();
  const logEl = document.getElementById('game-log');
  if (logEl) {
    const div = document.createElement('div');
    div.className = 'log-entry';
    div.innerHTML = `<span class="le-time">${ts}</span><span class="le-msg">${msg}</span>`;
    logEl.insertBefore(div, logEl.firstChild);
    while (logEl.children.length > 60) logEl.lastChild.remove();
  }
}

/* ===== MILESTONES ===== */
const MILESTONES = [
  { id:'m1', name:'1K/s Production', desc:'Reach 1,000 Aether/s', check:()=>calcCPS()>=1000, sp:2 },
  { id:'m2', name:'100K/s Production', desc:'Reach 100K Aether/s', check:()=>calcCPS()>=100000, sp:3 },
  { id:'m3', name:'1M/s Production', desc:'Reach 1M Aether/s', check:()=>calcCPS()>=1e6, sp:5 },
  { id:'m4', name:'1B/s Production', desc:'Reach 1B Aether/s', check:()=>calcCPS()>=1e9, sp:8 },
  { id:'m5', name:'All Buildings', desc:'Own 1 of every building', check:()=>BUILDINGS.every(b=>(G.buildings[b.id]||0)>=1), sp:5 },
  { id:'m6', name:'50 of One', desc:'Own 50 of any building', check:()=>BUILDINGS.some(b=>(G.buildings[b.id]||0)>=50), sp:3 },
  { id:'m7', name:'All Click Upgrades', desc:'Buy all click upgrades', check:()=>['cu1','cu2','cu3','cu4','cu5','cu6','cu7'].every(id=>G.upgrades[id]), sp:5 },
  { id:'m8', name:'50 Upgrades', desc:'Own 50 upgrades', check:()=>G.stats.upgradesBought>=50, sp:5 },
  { id:'m9', name:'1 Trillion', desc:'Have 1T Aether at once', check:()=>G.aether>=1e12, sp:5 },
  { id:'m10', name:'Rebirth Ready', desc:'Generate 1M Aether total', check:()=>G.totalAether>=1e6, sp:0 },
  { id:'m11', name:'Combo Master', desc:'Reach 5× combo', check:()=>(G._maxCombo||0)>=5, sp:2 },
  { id:'m12', name:'Spin 5 Times', desc:'Spin 5 times', check:()=>(G.spinsTotal||0)>=5, sp:2 },
  { id:'m13', name:'1T/s Production', desc:'Reach 1T Aether/s', check:()=>calcCPS()>=1e12, sp:10 },
  { id:'m14', name:'1Qa/s Production', desc:'Reach 1Qa Aether/s', check:()=>calcCPS()>=1e15, sp:15 },
  { id:'m15', name:'Realm of 15', desc:'Own all 15 buildings', check:()=>BUILDINGS.every(b=>(G.buildings[b.id]||0)>=1), sp:5 },
  { id:'m16', name:'Milestone Hunter', desc:'Get any building to 100', check:()=>BUILDINGS.some(b=>(G.buildings[b.id]||0)>=100), sp:8 },
];

function checkMilestones() {
  for (const m of MILESTONES) {
    if (!G.milestones[m.id] && m.check()) {
      G.milestones[m.id] = true;
      if (m.sp > 0) {
        G._totalSP = (G._totalSP||0) + m.sp;
        notify('🎯 Milestone!', `${m.name} — +${m.sp} SP`, 'milestone');
        logMsg(`Milestone: ${m.name}`);
      }
      renderGoals();
      renderSkillTree();
    }
  }
}
