/* ===== PRESTIGE SYSTEM ===== */

/* ===== VOID SKILL TREE DATA ===== */
const VOID_TREE_NODES = [
  { id:'vt0', name:'Void Core', icon:'🌑', x:50, y:5, cost:0, requires:[],
    effect:'Unlocks the Void Tree. Root of all void power.', bonus:{type:'none'} },

  { id:'vt1', name:'Power Surge', icon:'⚡', x:25, y:18, cost:3, requires:['vt0'],
    effect:'+20% all production.', bonus:{type:'cps', value:0.20} },
  { id:'vt2', name:'Echo Chamber', icon:'🌀', x:75, y:18, cost:3, requires:['vt0'],
    effect:'+25% click power after rebirth.', bonus:{type:'click', value:0.25} },

  { id:'vt3', name:'Dark Matter', icon:'🖤', x:10, y:33, cost:6, requires:['vt1'],
    effect:'+30% CPS.', bonus:{type:'cps', value:0.30} },
  { id:'vt4', name:'Void Resonance', icon:'💜', x:40, y:33, cost:6, requires:['vt1'],
    effect:'Buildings 15% cheaper.', bonus:{type:'discount', value:0.15} },
  { id:'vt5', name:'Soul Echo', icon:'👻', x:60, y:33, cost:6, requires:['vt2'],
    effect:'+35% click power.', bonus:{type:'click', value:0.35} },
  { id:'vt6', name:'Star Power', icon:'⭐', x:90, y:33, cost:6, requires:['vt2'],
    effect:'+2 SP per Rebirth.', bonus:{type:'rebirth_sp', value:2} },

  { id:'vt7', name:'Infernal Core', icon:'🔴', x:10, y:50, cost:12, requires:['vt3'],
    effect:'+50% global CPS.', bonus:{type:'cps', value:0.50} },
  { id:'vt8', name:'Void Memory', icon:'🧠', x:35, y:50, cost:12, requires:['vt3','vt4'],
    effect:'Keep 1 tier of upgrades through Rebirth.', bonus:{type:'keep_upgrades', value:1} },
  { id:'vt9', name:'Phantom Force', icon:'💨', x:65, y:50, cost:12, requires:['vt4','vt5'],
    effect:'×2 Void Shard gain.', bonus:{type:'shard_mult', value:2} },
  { id:'vt10', name:'Cosmic Flow', icon:'🌌', x:90, y:50, cost:12, requires:['vt5','vt6'],
    effect:'+3 SP per Rebirth.', bonus:{type:'rebirth_sp', value:3} },

  { id:'vt11', name:'Reality Bend', icon:'🌀', x:20, y:65, cost:18, requires:['vt7','vt8'],
    effect:'×2 production for first 3 min after Rebirth.', bonus:{type:'quick_start', value:2} },
  { id:'vt12', name:'Void Mastery', icon:'🏆', x:50, y:65, cost:18, requires:['vt8','vt9'],
    effect:'+80% global CPS.', bonus:{type:'cps', value:0.80} },
  { id:'vt13', name:'Star Forge', icon:'🌟', x:80, y:65, cost:18, requires:['vt9','vt10'],
    effect:'×3 Void Shard gain, +3 SP per Rebirth.', bonus:{type:'shard_mult', value:3} },

  { id:'vt14', name:'Void Tyrant', icon:'👑', x:25, y:80, cost:25, requires:['vt11','vt12'],
    effect:'×1.5 ALL multipliers stacked.', bonus:{type:'global_mult', value:1.5} },
  { id:'vt15', name:'Cosmic Ascension', icon:'✨', x:50, y:80, cost:25, requires:['vt12'],
    effect:'+120% CPS, +5 SP per Rebirth.', bonus:{type:'cps', value:1.20} },
  { id:'vt16', name:'Soul Harvest', icon:'💎', x:75, y:80, cost:25, requires:['vt12','vt13'],
    effect:'×5 Void Shard gain.', bonus:{type:'shard_mult', value:5} },

  { id:'vt17', name:'Infinite Void', icon:'♾️', x:35, y:90, cost:35, requires:['vt14','vt15'],
    effect:'×2.5 ALL production permanently.', bonus:{type:'global_mult', value:2.5} },
  { id:'vt18', name:'Void God', icon:'🌠', x:65, y:90, cost:35, requires:['vt15','vt16'],
    effect:'×8 Void Shard gain + keep 50% upgrades.', bonus:{type:'shard_mult', value:8} },

  /* --- Extra branches (more skills) --- */
  { id:'vt19', name:'Nebula Font', icon:'🔮', x:50, y:33, cost:8, requires:['vt1','vt2'],
    effect:'+40% all production.', bonus:{type:'cps', value:0.40} },
  { id:'vt20', name:'Prism Heart', icon:'💎', x:50, y:50, cost:14, requires:['vt8'],
    effect:'+50% click power.', bonus:{type:'click', value:0.50} },
  { id:'vt21', name:'Astral Spring', icon:'🌟', x:10, y:65, cost:16, requires:['vt7'],
    effect:'+4 SP per Rebirth.', bonus:{type:'rebirth_sp', value:4} },
  { id:'vt22', name:'Crimson Veil', icon:'🌹', x:90, y:65, cost:16, requires:['vt13'],
    effect:'×4 Void Shard gain.', bonus:{type:'shard_mult', value:4} },
  { id:'vt23', name:'Discount Nexus', icon:'🟢', x:10, y:80, cost:20, requires:['vt14'],
    effect:'Buildings 25% cheaper.', bonus:{type:'discount', value:0.25} },

  /* --- Apex capstone --- */
  { id:'vt24', name:'Singularity Heart', icon:'🌀', x:50, y:98, cost:50, requires:['vt17','vt18'],
    effect:'×3 ALL production — the heart of the void.', bonus:{type:'global_mult', value:3} },

  /* --- Outer galaxy (extra spiral arms — pan to explore) --- */
  { id:'vt25', name:'Aether Spark', icon:'✦', x:50, y:18, cost:4, requires:['vt0'],
    effect:'+15% all production.', bonus:{type:'cps', value:0.15} },
  { id:'vt26', name:'Gravity Pull', icon:'🌑', x:3, y:33, cost:6, requires:['vt3'],
    effect:'Buildings 10% cheaper.', bonus:{type:'discount', value:0.10} },
  { id:'vt27', name:'Starlight', icon:'⭐', x:97, y:33, cost:6, requires:['vt6'],
    effect:'+30% click power.', bonus:{type:'click', value:0.30} },
  { id:'vt28', name:'Void Bloom', icon:'🌸', x:22, y:42, cost:9, requires:['vt4'],
    effect:'+35% all production.', bonus:{type:'cps', value:0.35} },
  { id:'vt29', name:'Ghost Light', icon:'👻', x:78, y:42, cost:9, requires:['vt5'],
    effect:'+35% click power.', bonus:{type:'click', value:0.35} },
  { id:'vt38', name:'Prism Veil', icon:'🔻', x:40, y:42, cost:12, requires:['vt19'],
    effect:'×1.3 ALL production.', bonus:{type:'global_mult', value:1.3} },
  { id:'vt30', name:'Deep Current', icon:'🌊', x:3, y:58, cost:14, requires:['vt7'],
    effect:'+3 SP per Rebirth.', bonus:{type:'rebirth_sp', value:3} },
  { id:'vt31', name:'Comet Trail', icon:'☄️', x:97, y:58, cost:14, requires:['vt10'],
    effect:'×2 Void Shard gain.', bonus:{type:'shard_mult', value:2} },
  { id:'vt39', name:'Eventide', icon:'🌒', x:60, y:58, cost:14, requires:['vt20'],
    effect:'Buildings 15% cheaper.', bonus:{type:'discount', value:0.15} },
  { id:'vt32', name:'Nova Core', icon:'💥', x:33, y:73, cost:18, requires:['vt11'],
    effect:'+60% all production.', bonus:{type:'cps', value:0.60} },
  { id:'vt33', name:'Solar Flare', icon:'🔆', x:67, y:73, cost:18, requires:['vt13'],
    effect:'+60% click power.', bonus:{type:'click', value:0.60} },
  { id:'vt34', name:'Crimson Star', icon:'🔴', x:97, y:80, cost:20, requires:['vt22'],
    effect:'×3 Void Shard gain.', bonus:{type:'shard_mult', value:3} },
  { id:'vt35', name:'Galactic Heart', icon:'🌟', x:50, y:86, cost:30, requires:['vt15'],
    effect:'×1.5 ALL production.', bonus:{type:'global_mult', value:1.5} },
  { id:'vt36', name:'Abyssal Font', icon:'🕳️', x:15, y:95, cost:40, requires:['vt17'],
    effect:'+100% all production.', bonus:{type:'cps', value:1.0} },
  { id:'vt37', name:'Void Maw', icon:'🦷', x:85, y:95, cost:40, requires:['vt18'],
    effect:'×4 Void Shard gain.', bonus:{type:'shard_mult', value:4} },
];

/* ===== VOID TREE CALCULATIONS ===== */
function calcVoidTreeCPSMult() {
  let mult = 1;
  if (!G.prestige.voidTree) return mult;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'cps') mult *= (1 + node.bonus.value);
    if (node.bonus.type === 'global_mult') mult *= node.bonus.value;
  }
  return mult;
}

function calcVoidTreeGlobalMult() {
  let mult = 1;
  if (!G.prestige.voidTree) return mult;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'global_mult') mult *= node.bonus.value;
  }
  return mult;
}

function calcVoidTreeClickMult() {
  let mult = 1;
  if (!G.prestige.voidTree) return mult;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'click') mult *= (1 + node.bonus.value);
  }
  return mult;
}

function calcVoidTreeDiscount() {
  let d = 0;
  if (!G.prestige.voidTree) return d;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'discount') d += node.bonus.value;
  }
  return d;
}

function calcVoidTreeRebirthSP() {
  let sp = 0;
  if (!G.prestige.voidTree) return sp;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'rebirth_sp') sp += node.bonus.value;
  }
  return sp;
}

function calcVoidTreeShardMult() {
  let mult = 1;
  if (!G.prestige.voidTree) return mult;
  for (const node of VOID_TREE_NODES) {
    if (!G.prestige.voidTree[node.id]) continue;
    if (node.bonus.type === 'shard_mult') mult *= node.bonus.value;
  }
  return mult;
}

function buyVoidTreeNode(id) {
  if (!G.prestige.voidTree) G.prestige.voidTree = {};
  if (G.prestige.voidTree[id]) return false;
  const node = VOID_TREE_NODES.find(n => n.id === id);
  if (!node) return false;
  if (node.cost > 0 && G.voidShards < node.cost) {
    notify('❌ Not Enough Shards', `Need ${node.cost} Void Shards.`, 'error');
    return false;
  }
  if (!node.requires.every(r => G.prestige.voidTree[r])) {
    notify('🔒 Prerequisites Missing', 'Unlock required nodes first.', 'error');
    return false;
  }
  if (node.cost > 0) G.voidShards -= node.cost;
  G.prestige.voidTree[id] = true;
  notify('🌑 Void Node!', `${node.icon} ${node.name} — ${node.effect}`, 'skill');
  logMsg(`Void Tree: ${node.name}`);
  if (typeof scheduleSave === 'function') scheduleSave();
  return true;
}

/* ===== REBIRTH LOGIC ===== */
function calcVoidShards() {
  const lifetime = (G._lifetimeAether||0) + G.totalAether;
  const base = Math.floor(Math.pow(lifetime / 1000, 0.5));
  return Math.max(1, base);
}

function calcSoulCrystals() {
  const lifetimeVS = G._lifetimeVoidShards || 0;
  return Math.max(1, Math.floor(Math.pow(lifetimeVS / 50, 0.5)));
}

function canRebirth() { return G.totalAether >= 1e6; }
function canAwaken() { return G.prestige.rebirths >= 5 && (G._lifetimeVoidShards||0) >= 100; }
function canTranscend() { return G.prestige.awakenings >= 3; }

function doRebirth() {
  const newShards = calcVoidShards();
  const keepSkills = hasSkill('v6');
  const keepSP = hasSkill('v4') || hasSkill('v6');
  G._lifetimeAether = (G._lifetimeAether||0) + G.totalAether;

  let shardMult = 1;
  if (hasSkill('v1')) shardMult += 0.10;
  if (hasSkill('v2')) shardMult += 0.25;
  if (hasSkill('v5')) shardMult += 0.50;
  shardMult *= calcVoidTreeShardMult();

  const gained = Math.max(1, Math.floor(newShards * shardMult));
  G.voidShards += gained;
  G.totalVoidShards += gained;
  G._lifetimeVoidShards = (G._lifetimeVoidShards||0) + gained;
  G.prestige.rebirths++;

  let bonusSP = 0;
  if (G.prestige.voidShopBought['vs_sp1']) bonusSP += 1;
  if (hasSkill('v5')) bonusSP += 1;
  bonusSP += calcVoidTreeRebirthSP();

  resetRun(keepSkills, keepSP, bonusSP);

  notify('🌑 Rebirth!', `Gained ${fmt(gained)} Void Shards! (Total: ${fmt(G.voidShards)})`, 'ach');
  logMsg(`Rebirth #${G.prestige.rebirths} — +${fmt(gained)} Void Shards`);

  renderPrestige(); renderSkillTree(); renderBuildings(); renderUpgrades(); renderAchievements();
  if (typeof scheduleSave === 'function') scheduleSave();
}

function doAwakening() {
  const newCrystals = calcSoulCrystals();
  G._lifetimeAether = (G._lifetimeAether||0) + G.totalAether;
  G._lifetimeVoidShards = (G._lifetimeVoidShards||0) + G.voidShards;
  const gained = Math.max(1, newCrystals);
  G.soulCrystals += gained;
  G.totalSoulCrystals += gained;
  G.prestige.awakenings++;
  let bonusSP = 0;
  if (G.prestige.soulShopBought['ss_sp1']) bonusSP += 2;
  G.voidShards = 0; G.totalVoidShards = 0; G.prestige.rebirths = 0;
  resetRun(false, false, bonusSP);
  notify('🌅 Awakening!', `Gained ${fmt(gained)} Soul Crystals!`, 'ach');
  logMsg(`Awakening #${G.prestige.awakenings} — +${fmt(gained)} Soul Crystals`);
  renderPrestige(); renderSkillTree(); renderBuildings(); renderUpgrades(); renderAchievements();
  if (typeof scheduleSave === 'function') scheduleSave();
}

function doTranscendence() {
  G._lifetimeAether = (G._lifetimeAether||0) + G.totalAether;
  G.prestige.transcendences++;
  G.soulCrystals=0; G.totalSoulCrystals=0;
  G.voidShards=0; G.totalVoidShards=0;
  G.prestige.rebirths=0; G.prestige.awakenings=0;
  resetRun(false, false, 30);
  notify('✨ TRANSCENDENCE!', `You have transcended! +30 SP, ×${G.prestige.transcendences*0.5+1} permanent multiplier!`, 'ach');
  logMsg(`Transcendence #${G.prestige.transcendences}`);
  renderPrestige(); renderSkillTree();
  if (typeof scheduleSave === 'function') scheduleSave();
}

function resetRun(keepSkills, keepSP, bonusSP=0) {
  const hadV5 = hasSkill('v5');
  G.aether=0; G.totalAether=0;
  G.buildings={}; G.upgrades={};
  G.livingBonus={}; G.lucky={active:false,endTime:0,mult:1};
  G.stats.runStartTime=Date.now(); G.stats.manualAether=0;
  G.combo={count:0,lastClick:0,decayTimer:0};
  G.activeAbilities=[null,null,null];

  if (!keepSkills) { G.skills={}; G.stats.skillsUnlocked=0; }
  G._totalSP = keepSP ? Math.floor((G._totalSP||0)*0.5)+bonusSP : bonusSP;
  G._totalSP = Math.max(G._totalSP, 0);
  G.milestones={};

  // Head starts
  if (G.prestige.voidShopBought['vs_start1']) G.buildings['aetherCrystal']=10;
  if (G.prestige.voidShopBought['vs_start2']) {
    G.buildings['aetherCrystal']=Math.max(G.buildings['aetherCrystal']||0,5);
    G.buildings['manaVent']=Math.max(G.buildings['manaVent']||0,5);
    G.buildings['crystalGarden']=Math.max(G.buildings['crystalGarden']||0,5);
  }
  if (hadV5||hasSkill('v5')) G.aether=100;

  // Check quick start void tree bonus
  if (G.prestige.voidTree && G.prestige.voidTree['vt11']) {
    G._quickStartActive = true;
    G._quickStartEnd = Date.now() + 3*60*1000;
  }
}

/* ===== VOID SHOP ===== */
function buyVoidShopItem(id) {
  const item = VOID_SHOP.find(x=>x.id===id);
  if (!item||G.prestige.voidShopBought[id]) return;
  if (G.voidShards < item.cost) { notify('Not Enough Shards',`Need ${item.cost} Void Shards.`,'error'); return; }
  G.voidShards -= item.cost;
  G.prestige.voidShopBought[id]=true;
  notify('⬥ Void Upgrade!',`${item.name} purchased!`,'skill');
  logMsg(`Void Shop: ${item.name}`);
  renderPrestige();
  if (typeof scheduleSave === 'function') scheduleSave();
}

function buySoulShopItem(id) {
  const item = SOUL_SHOP.find(x=>x.id===id);
  if (!item||G.prestige.soulShopBought[id]) return;
  if (G.soulCrystals < item.cost) { notify('Not Enough Crystals',`Need ${item.cost} Soul Crystals.`,'error'); return; }
  G.soulCrystals -= item.cost;
  G.prestige.soulShopBought[id]=true;
  notify('💜 Soul Upgrade!',`${item.name} purchased!`,'skill');
  logMsg(`Soul Shop: ${item.name}`);
  renderPrestige();
  if (typeof scheduleSave === 'function') scheduleSave();
}

/* ===== PRESTIGE RENDER (main wrapper) ===== */
function renderPrestige() {
  renderRebirths();
  // Void tree and shops render on demand via sub-tabs
}

/* ===== REBIRTHS TAB ===== */
function renderRebirths() {
  const section = document.getElementById('rebirth-section');
  if (!section) return;
  section.innerHTML = '';

  // Rebirth tier
  const shards = calcVoidShards();
  const canR = canRebirth();
  const rebirth = document.createElement('div');
  rebirth.className = 'prestige-tier';
  rebirth.innerHTML = `
    <div class="pt-title"><span class="pt-icon">🌑</span>Rebirth</div>
    <div class="pt-count">Times reborn: <strong style="color:var(--aether3)">${G.prestige.rebirths}</strong></div>
    <div class="pt-desc">Reset your run to gain <strong>Void Shards</strong> — spend them in the Void Tree and Shops for permanent power. More Aether generated = more Shards.</div>
    <div class="pt-reward">You will gain: <span>~${fmt(shards)} Void Shards</span></div>
    ${!canR?`<div class="pt-warning">⚠ Requires 1,000,000 total Aether this run.</div>`:`<div class="pt-warning">⚠ Resets all Aether, buildings, and upgrades.</div>`}
    <button class="pt-btn" id="btn-rebirth" ${canR?'':'disabled'}>🌑 Perform Rebirth</button>`;
  rebirth.querySelector('#btn-rebirth')?.addEventListener('click', ()=>{
    showModal('Confirm Rebirth',
      `Gain ~<strong style="color:#c084fc">${fmt(shards)} Void Shards</strong>. Spend them in the Void Tree for massive permanent bonuses.`,
      [{label:'Cancel',cls:'mbtn-cancel'},{label:'Rebirth!',cls:'mbtn-confirm',action:doRebirth}]);
  });
  section.appendChild(rebirth);

  // Awakening tier
  const crystals = calcSoulCrystals();
  const canA = canAwaken();
  const awaken = document.createElement('div');
  awaken.className = 'prestige-tier';
  awaken.innerHTML = `
    <div class="pt-title"><span class="pt-icon">🌅</span>Awakening</div>
    <div class="pt-count">Times awakened: <strong style="color:var(--pink)">${G.prestige.awakenings}</strong></div>
    <div class="pt-desc">A deeper reset. Earn <strong>Soul Crystals</strong> for even greater power. Requires 5 Rebirths + 100 lifetime Void Shards.</div>
    <div class="pt-reward">You will gain: <span>~${fmt(crystals)} Soul Crystals</span></div>
    ${!canA?`<div class="pt-warning">⚠ Requires 5 Rebirths and 100 lifetime Void Shards.</div>`:`<div class="pt-warning">⚠ Resets Rebirths and Void Shards. Void Shop/Tree kept.</div>`}
    <button class="pt-btn" id="btn-awaken" ${canA?'':'disabled'} style="background:linear-gradient(135deg,#7c3aed,#ec4899)">🌅 Awaken</button>`;
  awaken.querySelector('#btn-awaken')?.addEventListener('click', ()=>{
    showModal('Confirm Awakening',
      `Gain <strong style="color:#f9a8d4">${fmt(crystals)} Soul Crystals</strong>. Void Shop upgrades are permanent.`,
      [{label:'Cancel',cls:'mbtn-cancel'},{label:'Awaken!',cls:'mbtn-confirm',action:doAwakening}]);
  });
  section.appendChild(awaken);

  // Transcendence tier
  const canT = canTranscend();
  const trans = document.createElement('div');
  trans.className = 'prestige-tier';
  trans.innerHTML = `
    <div class="pt-title"><span class="pt-icon">✨</span>Transcendence</div>
    <div class="pt-count">Times transcended: <strong style="color:var(--gold)">${G.prestige.transcendences}</strong></div>
    <div class="pt-desc">The ultimate ascension. Requires 3 Awakenings. Gain 30 SP and a permanent ×${(G.prestige.transcendences+1)*0.5+1} production multiplier.</div>
    ${!canT?`<div class="pt-warning">⚠ Requires 3 Awakenings.</div>`:`<div class="pt-warning">⚠ Resets ALL progress including Soul Crystals.</div>`}
    <button class="pt-btn" id="btn-transcend" ${canT?'':'disabled'} style="background:linear-gradient(135deg,#f59e0b,#ec4899,#7c3aed)">✨ Transcend</button>`;
  trans.querySelector('#btn-transcend')?.addEventListener('click', ()=>{
    showModal('⚠ Confirm Transcendence',
      `This RESETS ALL progress. You gain <strong style="color:#fde68a">30 Skill Points</strong> and a permanent <strong>×${(G.prestige.transcendences+1)*0.5+1} production multiplier</strong>.`,
      [{label:'Cancel',cls:'mbtn-cancel'},{label:'Transcend!',cls:'mbtn-danger',action:doTranscendence}]);
  });
  section.appendChild(trans);
}

/* ===== VOID TREE VISUAL ===== */
function renderVoidTree() {
  const section = document.getElementById('void-tree-section');
  if (!section) return;

  const owned = G.prestige.voidTree || {};
  const containerH = 520;
  const containerW = 284; // right panel minus padding

  let html = `
    <div class="vt-tree-title">🌑 Void Skill Tree</div>
    <div class="vt-shard-count">Void Shards: <strong style="color:var(--aether3)">${fmt(G.voidShards)}</strong></div>
    <div class="void-tree-wrap" id="vt-wrap" style="height:${containerH}px">
      <svg class="void-tree-svg" id="vt-svg" viewBox="0 0 ${containerW} ${containerH}"></svg>`;

  for (const node of VOID_TREE_NODES) {
    const isOwned = owned[node.id];
    const isRoot = node.id === 'vt0';
    const prereqMet = node.requires.length === 0 || node.requires.every(r => owned[r]);
    const x = (node.x / 100) * containerW;
    const y = (node.y / 100) * containerH;
    let cls = 'vt-node-inner';
    if (isRoot) cls += ' root';
    else if (isOwned) cls += ' owned';
    else if (!prereqMet) cls += ' locked';

    html += `
      <div class="vt-node" style="left:${x}px;top:${y}px" data-id="${node.id}">
        <div class="${cls}">
          <span>${node.icon}</span>
          <span class="vt-cost">${isOwned?'✓':node.cost>0?node.cost:'free'}</span>
        </div>
        <div class="vt-label">${node.name}</div>
      </div>`;
  }
  html += '</div>';
  section.innerHTML = html;

  // Draw SVG lines
  setTimeout(() => {
    const svg = document.getElementById('vt-svg');
    const wrap = document.getElementById('vt-wrap');
    if (!svg || !wrap) return;
    svg.innerHTML = '';

    for (const node of VOID_TREE_NODES) {
      for (const reqId of node.requires) {
        const parent = VOID_TREE_NODES.find(n => n.id === reqId);
        if (!parent) continue;
        const x1 = (parent.x / 100) * containerW;
        const y1 = (parent.y / 100) * containerH;
        const x2 = (node.x / 100) * containerW;
        const y2 = (node.y / 100) * containerH;
        const isActive = owned[reqId] && owned[node.id];
        const isPartial = owned[reqId] && !owned[node.id];

        const lineId = `vt-line-${reqId}-${node.id}`;
        // Gradient for active lines
        if (isActive) {
          const gradId = `lg-${reqId}-${node.id}`.replace(/[^a-z0-9-]/gi,'');
          svg.innerHTML += `<defs>
            <linearGradient id="${gradId}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#7c3aed"/>
            </linearGradient></defs>
            <line id="${lineId}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
              stroke="url(#${gradId})" stroke-width="2.5" opacity="0.8"
              style="filter:drop-shadow(0 0 3px #7c3aed)"/>`;
        } else {
          svg.innerHTML += `<line id="${lineId}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${isPartial?'rgba(124,58,237,0.35)':'rgba(255,255,255,0.1)'}"
            stroke-width="${isPartial?1.5:1}" stroke-dasharray="${isPartial?'':'4,4'}"/>`;
        }
      }
    }
  }, 50);

  // Attach click events
  setTimeout(() => {
    document.querySelectorAll('.vt-node').forEach(el => {
      const id = el.dataset.id;
      const node = VOID_TREE_NODES.find(n => n.id === id);
      el.addEventListener('click', () => buyVoidTreeNode(id));
      el.addEventListener('mouseenter', e => {
        showTooltip(`<div class="tt-title">${node.icon} ${node.name}</div>
          <div class="tt-desc">${node.effect}</div>
          <div class="tt-cost">Cost: ${node.cost > 0 ? node.cost + ' Void Shards' : 'Free'}</div>
          ${node.requires.length>0?`<div style="color:var(--textdd);font-size:10px;margin-top:3px">Requires: ${node.requires.map(r=>{const n=VOID_TREE_NODES.find(x=>x.id===r);return n?n.name:r;}).join(', ')}</div>`:''}`, e);
      });
      el.addEventListener('mouseleave', hideTooltip);
      el.addEventListener('mousemove', moveTooltip);
    });
  }, 100);
}

/* ===== VOID TREE FULL-SCREEN OVERLAY ===== */

const VT_NODE_COLORS = {
  none:          '#f59e0b',
  cps:           '#a855f7',
  click:         '#06b6d4',
  discount:      '#10b981',
  rebirth_sp:    '#fbbf24',
  shard_mult:    '#ec4899',
  global_mult:   '#ef4444',
  keep_upgrades: '#3b82f6',
  quick_start:   '#f97316',
};
/* The stage is far wider than the node cluster so there's a huge starfield to
   roam — "endlessly wide". Nodes live in a centred band; the rest is open space. */
const VT_STAGE_W = 5200;
const VT_STAGE_H = 2200;
const VT_NODE_SPAN_W = 1500;   // horizontal width the node cluster occupies
const VT_NODE_SPAN_H = 1500;   // vertical height the node cluster occupies
const VT_NODE_TOP    = 320;    // top margin before the node band begins

/* Map a node's 0–100 layout coords to absolute stage pixels. Used by both the
   node DOM and the connector lines so they always agree. */
function _vtNodePos(node) {
  return {
    x: VT_STAGE_W / 2 + ((node.x - 50) / 100) * VT_NODE_SPAN_W,
    y: VT_NODE_TOP + (node.y / 100) * VT_NODE_SPAN_H
  };
}

let _vtGalaxyAnim = null;
let _vtSelectedNode = null;

/* Animated white SVG icons for void nodes, keyed by bonus type (no gradients/ids,
   so they're safe to repeat across many nodes). They sit on the colour-coded orb body. */
const VT_ICONS = {
  none: `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="9" fill="none" stroke="#fff" stroke-width="2" opacity="0.85"/><circle cx="15" cy="15" r="3.5" fill="#fff"><animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite"/></circle></svg>`,
  cps: `<svg viewBox="0 0 30 30"><polygon points="15,3 18,12 27,15 18,18 15,27 12,18 3,15 12,12" fill="#fff"><animateTransform attributeName="transform" type="rotate" from="0 15 15" to="360 15 15" dur="14s" repeatCount="indefinite"/></polygon></svg>`,
  click: `<svg viewBox="0 0 30 30"><polygon points="15,3 19.5,17 15,22 10.5,17" fill="#fff"/><rect x="12.5" y="21" width="5" height="5" rx="1" fill="#fff" opacity="0.85"/></svg>`,
  discount: `<svg viewBox="0 0 30 30"><path d="M15,4 V20 M8,13.5 L15,21 L22,13.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  rebirth_sp: `<svg viewBox="0 0 30 30"><polygon points="15,3 18.3,11.4 27,12 20,17.8 22.4,26 15,21 7.6,26 10,17.8 3,12 11.7,11.4" fill="#fff"><animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite"/></polygon></svg>`,
  shard_mult: `<svg viewBox="0 0 30 30"><polygon points="15,3 24,12 15,27 6,12" fill="#fff" opacity="0.92"/><polygon points="15,3 24,12 6,12" fill="#fff" opacity="0.5"/><line x1="10" y1="12" x2="15" y2="27" stroke="#cbd5ff" stroke-width="0.7"/><line x1="20" y1="12" x2="15" y2="27" stroke="#cbd5ff" stroke-width="0.7"/></svg>`,
  global_mult: `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="none" stroke="#fff" stroke-width="1.6"/><ellipse cx="15" cy="15" rx="11" ry="4.5" fill="none" stroke="#fff" stroke-width="1.4"><animateTransform attributeName="transform" type="rotate" from="0 15 15" to="360 15 15" dur="8s" repeatCount="indefinite"/></ellipse><line x1="4" y1="15" x2="26" y2="15" stroke="#fff" stroke-width="1.4"/></svg>`,
  keep_upgrades: `<svg viewBox="0 0 30 30"><path d="M15,4 L24,8 V15 Q24,23 15,26 Q6,23 6,15 V8 Z" fill="none" stroke="#fff" stroke-width="2"/><path d="M11,15 l3,3 l5,-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  quick_start: `<svg viewBox="0 0 30 30"><polygon points="5,8 14,15 5,22" fill="#fff"/><polygon points="14,8 23,15 14,22" fill="#fff"/></svg>`,
};
function vtIconHTML(node) {
  return VT_ICONS[node.bonus && node.bonus.type] || VT_ICONS.cps;
}

function vtNodeColor(node) {
  if (node.id === 'vt0') return '#f59e0b';
  return VT_NODE_COLORS[node.bonus.type] || '#a855f7';
}

function openVoidTree() {
  const overlay = document.getElementById('vt-overlay');
  if (!overlay) return;

  overlay.innerHTML = `
    <canvas id="vt-gcanvas"></canvas>
    <div id="vt-ov-header">
      <div id="vt-ov-title">🌑 VOID TREE</div>
      <div id="vt-ov-shards">◈ ${fmt(G.voidShards)} Void Shards</div>
      <button id="vt-ov-close">✕ Close</button>
    </div>
    <div id="vt-scroll">
      <div id="vt-stage" style="width:${VT_STAGE_W}px;height:${VT_STAGE_H}px;position:relative;flex-shrink:0;">
        <svg id="vt-svg-lines" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible;"></svg>
      </div>
    </div>
    <div id="vt-info-bar">
      <div id="vt-ib-icon">🌑</div>
      <div id="vt-ib-text">
        <div id="vt-ib-name">Void Tree</div>
        <div id="vt-ib-desc">Hover a node to inspect it. Spend Void Shards to unlock permanent upgrades.</div>
      </div>
      <button id="vt-ib-buy" class="hidden"></button>
    </div>`;

  overlay.classList.remove('hidden');
  startGalaxyCanvas();
  _vtBuildNodes();
  _vtDrawLines();
  _vtAttachEvents();

  document.getElementById('vt-ov-close').addEventListener('click', closeVoidTree);
  overlay._vtEsc = e => { if (e.key === 'Escape') closeVoidTree(); };
  document.addEventListener('keydown', overlay._vtEsc);

  _vtAttachPan();

  // Center the view on the node cluster (the stage is far bigger — roam to explore)
  const scroll = document.getElementById('vt-scroll');
  if (scroll) setTimeout(() => {
    const bandCenterY = VT_NODE_TOP + VT_NODE_SPAN_H / 2;
    scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) / 2;
    scroll.scrollTop  = Math.max(0, bandCenterY - scroll.clientHeight / 2);
  }, 50);
}

/* Navigation: move the camera by where the cursor is. As the pointer nears an
   edge of the viewport the galaxy pans that way (RTS-style edge scrolling) —
   the closer to the edge, the faster. Click-and-drag still works for grabbing
   the starfield, and wheel/trackpad scroll is untouched. No keyboard needed. */
const VT_EDGE_ZONE = 130;   // px from an edge where panning kicks in
const VT_EDGE_SPEED = 22;   // max px/frame at the very edge

function _vtAttachPan() {
  const scroll = document.getElementById('vt-scroll');
  if (!scroll) return;

  /* --- Edge-of-screen cursor panning --- */
  let px = 0, py = 0, inside = false, dragging = false, raf = null;

  function edgeStep() {
    raf = null;
    if (!inside || dragging) return;          // drag takes over when held
    if (scroll.offsetParent === null) { inside = false; return; } // overlay hidden → stop
    const r = scroll.getBoundingClientRect();
    let vx = 0, vy = 0;
    const lx = px - r.left, rx = r.right - px;
    const ty = py - r.top,  by = r.bottom - py;
    if      (lx < VT_EDGE_ZONE) vx = -(1 - lx / VT_EDGE_ZONE);
    else if (rx < VT_EDGE_ZONE) vx =  (1 - rx / VT_EDGE_ZONE);
    if      (ty < VT_EDGE_ZONE) vy = -(1 - ty / VT_EDGE_ZONE);
    else if (by < VT_EDGE_ZONE) vy =  (1 - by / VT_EDGE_ZONE);
    if (vx) scroll.scrollLeft += vx * VT_EDGE_SPEED;
    if (vy) scroll.scrollTop  += vy * VT_EDGE_SPEED;
    raf = requestAnimationFrame(edgeStep);    // keep panning while inside an edge
  }
  function startEdgeLoop() { if (!raf) raf = requestAnimationFrame(edgeStep); }

  scroll.addEventListener('pointermove', e => {
    px = e.clientX; py = e.clientY; inside = true;
    startEdgeLoop();
  });
  scroll.addEventListener('pointerenter', () => { inside = true; startEdgeLoop(); });
  scroll.addEventListener('pointerleave', () => { inside = false; });

  /* --- Click-and-drag grab panning (only on empty space) --- */
  let sx = 0, sy = 0, sl = 0, st = 0;
  scroll.addEventListener('pointerdown', e => {
    if (e.target.closest('.vt-snode')) return;   // let node clicks through
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    sl = scroll.scrollLeft; st = scroll.scrollTop;
    scroll.classList.add('vt-grabbing');
    scroll.setPointerCapture(e.pointerId);
  });
  scroll.addEventListener('pointermove', e => {
    if (!dragging) return;
    scroll.scrollLeft = sl - (e.clientX - sx);
    scroll.scrollTop  = st - (e.clientY - sy);
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    scroll.classList.remove('vt-grabbing');
    try { scroll.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  scroll.addEventListener('pointerup', endDrag);
  scroll.addEventListener('pointercancel', endDrag);
}

function closeVoidTree() {
  const overlay = document.getElementById('vt-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  stopGalaxyCanvas();
  if (overlay._vtEsc) {
    document.removeEventListener('keydown', overlay._vtEsc);
    delete overlay._vtEsc;
  }
  _vtSelectedNode = null;
}

function _vtBuildNodes() {
  const stage = document.getElementById('vt-stage');
  if (!stage) return;
  stage.querySelectorAll('.vt-snode').forEach(n => n.remove());

  const owned = G.prestige.voidTree || {};
  for (const node of VOID_TREE_NODES) {
    const isRoot  = node.id === 'vt0';
    const isOwned = !!owned[node.id];
    const prereqMet = node.requires.length === 0 || node.requires.every(r => owned[r]);
    const canAfford = G.voidShards >= node.cost;
    const color = vtNodeColor(node);

    let stateCls;
    if (isRoot)         stateCls = 'vt-s-root vt-s-owned';
    else if (isOwned)   stateCls = 'vt-s-owned';
    else if (!prereqMet)stateCls = 'vt-s-locked';
    else if (!canAfford)stateCls = 'vt-s-prereq';
    else                stateCls = 'vt-s-available';

    const badge = isOwned ? '✓' : node.cost > 0 ? `${node.cost}◈` : 'FREE';

    const div = document.createElement('div');
    div.className = `vt-snode ${stateCls}`;
    const pos = _vtNodePos(node);
    div.style.cssText = `left:${pos.x}px;top:${pos.y}px;--vtc:${color}`;
    div.dataset.id = node.id;
    div.innerHTML = `
      <div class="vtn-body">
        <div class="vtn-rings"><div class="vtn-r r1"></div><div class="vtn-r r2"></div><div class="vtn-r r3"></div></div>
        <div class="vtn-icon">${vtIconHTML(node)}</div>
        <div class="vtn-badge">${badge}</div>
      </div>
      <div class="vtn-name">${node.name}</div>`;
    stage.appendChild(div);
  }
}

function _vtDrawLines() {
  const svg = document.getElementById('vt-svg-lines');
  if (!svg) return;
  const owned = G.prestige.voidTree || {};

  let defs = '<defs>';
  let lines = '';

  for (const node of VOID_TREE_NODES) {
    for (const reqId of node.requires) {
      const parent = VOID_TREE_NODES.find(n => n.id === reqId);
      if (!parent) continue;
      const p1 = _vtNodePos(parent), p2 = _vtNodePos(node);
      const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
      const active  = owned[reqId] && owned[node.id];
      const partial = owned[reqId] && !owned[node.id];

      if (active) {
        const gid = `vtg${reqId}${node.id}`;
        const c1 = vtNodeColor(parent), c2 = vtNodeColor(node);
        defs += `<linearGradient id="${gid}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
        </linearGradient>`;
        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="url(#${gid})" stroke-width="3" opacity="0.9" style="filter:drop-shadow(0 0 5px rgba(168,85,247,0.7))"/>`;
        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,0.55)" stroke-width="1.5" stroke-dasharray="3,22" class="vt-flow-line"/>`;
      } else if (partial) {
        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(168,85,247,0.7)" stroke-width="2" stroke-dasharray="5,5"/>`;
      } else {
        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(180,160,255,0.22)" stroke-width="1.2" stroke-dasharray="4,7"/>`;
      }
    }
  }

  svg.innerHTML = defs + '</defs>' + lines;
}

function _vtAttachEvents() {
  document.querySelectorAll('#vt-stage .vt-snode').forEach(el => {
    const id = el.dataset.id;
    const node = VOID_TREE_NODES.find(n => n.id === id);
    if (!node) return;
    el.addEventListener('mouseenter', () => { _vtSelectedNode = node; _vtUpdateInfoBar(node); });
    el.addEventListener('click', () => {
      if (buyVoidTreeNode(id)) {
        el.classList.add('vt-burst');
        setTimeout(() => { _vtRefresh(); _vtUpdateInfoBar(node); }, 420);
      }
    });
  });
}

function _vtUpdateInfoBar(node) {
  const owned = G.prestige.voidTree || {};
  const isOwned   = !!owned[node.id];
  const prereqMet = node.requires.length === 0 || node.requires.every(r => owned[r]);
  const canAfford = G.voidShards >= node.cost;

  const iconEl = document.getElementById('vt-ib-icon');
  const nameEl = document.getElementById('vt-ib-name');
  const descEl = document.getElementById('vt-ib-desc');
  const buyBtn = document.getElementById('vt-ib-buy');

  if (iconEl) iconEl.textContent = node.icon;
  if (nameEl) nameEl.textContent = node.name;
  if (descEl) {
    let desc = node.effect;
    if (node.requires.length > 0) {
      const names = node.requires.map(r => VOID_TREE_NODES.find(n => n.id === r)?.name || r).join(', ');
      desc += `  ·  Requires: ${names}`;
    }
    descEl.textContent = desc;
  }
  if (!buyBtn) return;

  buyBtn.onclick = null;
  if (isOwned) {
    buyBtn.textContent = '✓ Owned';
    buyBtn.disabled = true;
    buyBtn.classList.remove('hidden');
    buyBtn.style.cssText = 'background:rgba(16,185,129,0.25);border-color:#10b981;cursor:default;';
  } else if (!prereqMet) {
    buyBtn.classList.add('hidden');
  } else {
    const costStr = node.cost > 0 ? `${node.cost} Void Shards` : 'Free';
    buyBtn.textContent = `Unlock — ${costStr}`;
    buyBtn.disabled = !canAfford;
    buyBtn.style.cssText = '';
    buyBtn.classList.remove('hidden');
    buyBtn.onclick = () => {
      if (buyVoidTreeNode(node.id)) { _vtRefresh(); _vtUpdateInfoBar(node); }
    };
  }
}

function _vtRefresh() {
  const shardsEl = document.getElementById('vt-ov-shards');
  if (shardsEl) shardsEl.textContent = `◈ ${fmt(G.voidShards)} Void Shards`;
  _vtBuildNodes();
  _vtDrawLines();
  _vtAttachEvents();
  if (_vtSelectedNode) {
    // Re-highlight hovered node
    const el = document.querySelector(`#vt-stage .vt-snode[data-id="${_vtSelectedNode.id}"]`);
    if (el) el.dispatchEvent(new Event('mouseenter'));
  }
}

/* ===== GALAXY CANVAS ANIMATION ===== */
function startGalaxyCanvas() {
  const canvas = document.getElementById('vt-gcanvas');
  if (!canvas) return;
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');

  // Static stars
  const stars = Array.from({length: 350}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.7 + 0.2,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.6 + 0.15,
    color: Math.random() > 0.85 ? '#c084fc' : Math.random() > 0.7 ? '#93c5fd' : '#ffffff',
  }));

  // Nebula blobs — brighter and more colourful so the whole tree reads clearly
  const nebulas = [
    { x: canvas.width * 0.18, y: canvas.height * 0.28, r: 320, color: 'rgba(124,58,237,0.16)'  },
    { x: canvas.width * 0.82, y: canvas.height * 0.55, r: 280, color: 'rgba(168,85,247,0.14)'   },
    { x: canvas.width * 0.50, y: canvas.height * 0.85, r: 360, color: 'rgba(99,102,241,0.15)'   },
    { x: canvas.width * 0.10, y: canvas.height * 0.72, r: 240, color: 'rgba(20,184,166,0.12)'   },
    { x: canvas.width * 0.72, y: canvas.height * 0.16, r: 260, color: 'rgba(236,72,153,0.10)'   },
    { x: canvas.width * 0.40, y: canvas.height * 0.50, r: 300, color: 'rgba(139,92,246,0.10)'   },
  ];

  // Shooting stars pool
  const shooters = [];
  let shootTimer = 0;

  let frame = 0;

  function tick() {
    if (!document.getElementById('vt-gcanvas')) return;
    _vtGalaxyAnim = requestAnimationFrame(tick);

    // Deep-space vertical gradient (richer than flat black)
    const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bg.addColorStop(0,   '#0a0628');
    bg.addColorStop(0.5, '#0b0420');
    bg.addColorStop(1,   '#140a32');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Nebulas (use 'lighter' so colours add up and glow)
    ctx.globalCompositeOperation = 'lighter';
    for (const nb of nebulas) {
      const g = ctx.createRadialGradient(nb.x, nb.y, 0, nb.x, nb.y, nb.r);
      g.addColorStop(0, nb.color);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(nb.x, nb.y, nb.r, 0, Math.PI*2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // Stars with twinkle
    const t = frame * 0.012;
    for (const s of stars) {
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
      if (s.r > 1.2) {
        ctx.globalAlpha = twinkle * 0.25;
        const sg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        sg.addColorStop(0, s.color); sg.addColorStop(1, 'transparent');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI*2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Shooting stars
    if (++shootTimer > 80 + Math.random() * 160) {
      shootTimer = 0;
      shooters.push({
        x: Math.random() * canvas.width * 0.65,
        y: Math.random() * canvas.height * 0.45,
        vx: 4.5 + Math.random() * 5,
        vy: 2   + Math.random() * 3,
        len: 55 + Math.random() * 90,
        life: 0,
        maxLife: 38 + Math.random() * 20,
      });
    }
    for (let i = shooters.length - 1; i >= 0; i--) {
      const sh = shooters[i];
      const progress = sh.life / sh.maxLife;
      const alpha = Math.sin(progress * Math.PI) * 0.85;
      ctx.globalAlpha = alpha;
      const sg = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.45);
      sg.addColorStop(0, '#ffffff');
      sg.addColorStop(0.4, 'rgba(192,132,252,0.6)');
      sg.addColorStop(1, 'transparent');
      ctx.strokeStyle = sg;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.45); ctx.stroke();
      sh.x += sh.vx; sh.y += sh.vy; sh.life++;
      if (sh.life >= sh.maxLife) shooters.splice(i, 1);
    }
    ctx.globalAlpha = 1;
    frame++;
  }
  _vtGalaxyAnim = requestAnimationFrame(tick);
}

function stopGalaxyCanvas() {
  if (_vtGalaxyAnim) { cancelAnimationFrame(_vtGalaxyAnim); _vtGalaxyAnim = null; }
}

/* ===== SHOPS TAB ===== */
function renderShops() {
  const section = document.getElementById('shops-section');
  if (!section) return;
  section.innerHTML = '';

  // Void Shop
  if (G.prestige.rebirths > 0 || G.voidShards > 0 || G.totalVoidShards > 0) {
    const vd = document.createElement('div');
    vd.className = 'void-shop';
    vd.innerHTML = `<div class="vs-title">⬥ Void Shop — <span style="color:var(--aether3)">${fmt(G.voidShards)} Shards</span></div>
      <div class="vs-items" id="void-shop-items"></div>`;
    section.appendChild(vd);
    setTimeout(() => {
      const container = document.getElementById('void-shop-items');
      if (!container) return;
      for (const item of VOID_SHOP) {
        const bought = !!G.prestige.voidShopBought[item.id];
        const canAfford = G.voidShards >= item.cost;
        const el = document.createElement('div');
        el.className = `vs-item ${bought?'bought':''} ${!bought&&!canAfford?'cant-afford':''}`;
        el.innerHTML = `<span class="vs-ico">${item.icon}</span>
          <div class="vs-info"><div class="vs-name">${item.name}</div><div class="vs-effect">${item.effect}</div></div>
          <div class="vs-cost">${bought?'✓':item.cost+' ◈'}</div>`;
        if (!bought) el.addEventListener('click', ()=>buyVoidShopItem(item.id));
        container.appendChild(el);
      }
    }, 50);
  } else {
    const msg = document.createElement('div');
    msg.style.cssText = 'color:var(--textd);padding:20px;text-align:center;';
    msg.textContent = 'Perform a Rebirth to unlock the Void Shop.';
    section.appendChild(msg);
  }

  // Soul Shop
  if (G.prestige.awakenings > 0 || G.soulCrystals > 0) {
    const sd = document.createElement('div');
    sd.className = 'void-shop';
    sd.innerHTML = `<div class="vs-title" style="color:#f9a8d4">💜 Soul Shop — <span style="color:#f9a8d4">${fmt(G.soulCrystals)} Crystals</span></div>
      <div class="vs-items" id="soul-shop-items"></div>`;
    section.appendChild(sd);
    setTimeout(() => {
      const container = document.getElementById('soul-shop-items');
      if (!container) return;
      for (const item of SOUL_SHOP) {
        const bought = !!G.prestige.soulShopBought[item.id];
        const canAfford = G.soulCrystals >= item.cost;
        const el = document.createElement('div');
        el.className = `vs-item ${bought?'bought':''} ${!bought&&!canAfford?'cant-afford':''}`;
        el.innerHTML = `<span class="vs-ico">${item.icon}</span>
          <div class="vs-info"><div class="vs-name">${item.name}</div><div class="vs-effect">${item.effect}</div></div>
          <div class="vs-cost">${bought?'✓':item.cost+' 💜'}</div>`;
        if (!bought) el.addEventListener('click', ()=>buySoulShopItem(item.id));
        container.appendChild(el);
      }
    }, 50);
  }
}
