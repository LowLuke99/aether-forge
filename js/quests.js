/* ===== QUEST SYSTEM ===== */

const QUEST_TEMPLATES = [
  { id:'qt_click1', name:'First Strikes', icon:'👊', cat:'Clicking',
    desc:'Click the orb {goal} times.', type:'clicks', goal:50,
    reward:{ aether:500, tokens:1 }, weight:10 },
  { id:'qt_click2', name:'Rapid Forger', icon:'⚡', cat:'Clicking',
    desc:'Click the orb {goal} times.', type:'clicks', goal:200,
    reward:{ aether:2000, tokens:1 }, weight:8 },
  { id:'qt_click3', name:'Tireless Smith', icon:'🔨', cat:'Clicking',
    desc:'Click the orb {goal} times.', type:'clicks', goal:1000,
    reward:{ aether:10000, tokens:2 }, weight:6 },
  { id:'qt_click4', name:'Combo Master', icon:'💥', cat:'Clicking',
    desc:'Land {goal} critical strikes.', type:'crits', goal:5,
    reward:{ tokens:2, sp:1 }, weight:5 },

  { id:'qt_build1', name:'Foundation', icon:'🏗️', cat:'Building',
    desc:'Purchase {goal} buildings total.', type:'buildings_total', goal:5,
    reward:{ aether:1000, sp:1 }, weight:10 },
  { id:'qt_build2', name:'Expansion', icon:'🏙️', cat:'Building',
    desc:'Purchase {goal} buildings total.', type:'buildings_total', goal:20,
    reward:{ aether:8000, sp:1 }, weight:8 },
  { id:'qt_build3', name:'Empire Builder', icon:'🏰', cat:'Building',
    desc:'Purchase {goal} buildings total.', type:'buildings_total', goal:50,
    reward:{ aether:50000, sp:2 }, weight:5 },
  { id:'qt_build4', name:'Crystal Hoarder', icon:'💠', cat:'Building',
    desc:'Own {goal} Aether Crystals.', type:'building_count', bId:'aetherCrystal', goal:10,
    reward:{ aether:3000, tokens:1 }, weight:7 },
  { id:'qt_build5', name:'Void Collector', icon:'🌑', cat:'Building',
    desc:'Own {goal} Void Siphons.', type:'building_count', bId:'voidSiphon', goal:5,
    reward:{ aether:5e6, tokens:2 }, weight:3 },

  { id:'qt_upg1', name:'Upgrade Rush', icon:'📦', cat:'Upgrades',
    desc:'Purchase {goal} upgrades.', type:'upgrades_bought', goal:3,
    reward:{ aether:2000, sp:1 }, weight:9 },
  { id:'qt_upg2', name:'Power Shopper', icon:'🛒', cat:'Upgrades',
    desc:'Purchase {goal} upgrades.', type:'upgrades_bought', goal:10,
    reward:{ aether:25000, sp:2, tokens:1 }, weight:6 },
  { id:'qt_upg3', name:'Upgrade Hoarder', icon:'🏺', cat:'Upgrades',
    desc:'Purchase {goal} upgrades.', type:'upgrades_bought', goal:25,
    reward:{ aether:500000, sp:3, tokens:2 }, weight:4 },

  { id:'qt_prod1', name:'Steady Production', icon:'💧', cat:'Production',
    desc:'Reach {goal} Aether/s.', type:'cps_goal', goal:100,
    reward:{ aether:5000, sp:1 }, weight:9 },
  { id:'qt_prod2', name:'Power Plant', icon:'⚡', cat:'Production',
    desc:'Reach {goal} Aether/s.', type:'cps_goal', goal:10000,
    reward:{ aether:500000, sp:2 }, weight:6 },
  { id:'qt_prod3', name:'Aether Factory', icon:'🌀', cat:'Production',
    desc:'Reach {goal} Aether/s.', type:'cps_goal', goal:1000000,
    reward:{ aether:5e7, sp:3, tokens:2 }, weight:3 },
  { id:'qt_prod4', name:'Total Wealth', icon:'💰', cat:'Production',
    desc:'Generate {goal} Aether total.', type:'total_aether', goal:50000,
    reward:{ aether:10000, tokens:1 }, weight:8 },
  { id:'qt_prod5', name:'Vast Wealth', icon:'💎', cat:'Production',
    desc:'Generate {goal} Aether total.', type:'total_aether', goal:10000000,
    reward:{ aether:2e6, sp:2 }, weight:5 },

  { id:'qt_skill1', name:'Scholar', icon:'📚', cat:'Skills',
    desc:'Unlock {goal} skills.', type:'skills_unlocked', goal:3,
    reward:{ sp:3, tokens:1 }, weight:7 },
  { id:'qt_skill2', name:'Expert', icon:'🎓', cat:'Skills',
    desc:'Unlock {goal} skills.', type:'skills_unlocked', goal:10,
    reward:{ sp:5, tokens:2 }, weight:4 },

  { id:'qt_ach1', name:'Trophy Hunter', icon:'🏆', cat:'Special',
    desc:'Earn {goal} achievements.', type:'achievements_count', goal:5,
    reward:{ tokens:2, sp:2 }, weight:7 },
  { id:'qt_ach2', name:'Achievement Seeker', icon:'🌟', cat:'Special',
    desc:'Earn {goal} achievements.', type:'achievements_count', goal:15,
    reward:{ tokens:3, sp:4 }, weight:4 },

  { id:'qt_prestige1', name:'Awakened', icon:'🌑', cat:'Prestige',
    desc:'Perform your first Rebirth.', type:'rebirths', goal:1,
    reward:{ tokens:3, sp:5 }, weight:5 },
  { id:'qt_spin1', name:'Fortune Seeker', icon:'🎰', cat:'Spinning',
    desc:'Perform {goal} spins.', type:'spins_total', goal:3,
    reward:{ tokens:2, sp:1 }, weight:7 },
  { id:'qt_spin2', name:'Lucky Gambler', icon:'🍀', cat:'Spinning',
    desc:'Obtain a Rare or better ability from a spin.', type:'rare_spin', goal:1,
    reward:{ tokens:3, sp:3 }, weight:5 },
  { id:'qt_combo1', name:'Combo Artist', icon:'🎯', cat:'Clicking',
    desc:'Reach a {goal}× click combo.', type:'max_combo', goal:3,
    reward:{ tokens:1, sp:1 }, weight:6 },
];

const MAX_ACTIVE_QUESTS = 3;

function initQuests() {
  if (!G.quests) G.quests = { active: [], completed: 0, done_ids: {} };
  // Fill up to max active quests
  while (G.quests.active.length < MAX_ACTIVE_QUESTS) {
    const q = generateQuest();
    if (q) G.quests.active.push(q);
    else break;
  }
}

function generateQuest() {
  // Pick a random template not already active
  const activeTemplateIds = G.quests.active.map(q => q.templateId);
  const pool = QUEST_TEMPLATES.filter(t => {
    if (activeTemplateIds.includes(t.id)) return false;
    if (G.quests.done_ids && G.quests.done_ids[t.id] > (Date.now() - 300000)) return false; // 5 min cooldown
    return true;
  });
  if (pool.length === 0) return null;
  // Weighted random
  const totalWeight = pool.reduce((s, t) => s + t.weight, 0);
  let r = Math.random() * totalWeight;
  for (const t of pool) {
    r -= t.weight;
    if (r <= 0) {
      return {
        templateId: t.id,
        progress: 0,
        goal: t.goal || 1,
        completed: false,
        rewarded: false
      };
    }
  }
  return { templateId: pool[0].id, progress: 0, goal: pool[0].goal || 1, completed: false, rewarded: false };
}

function checkQuestProgress() {
  if (!G.quests) return;
  let changed = false;
  for (const q of G.quests.active) {
    if (q.completed) continue;
    const t = QUEST_TEMPLATES.find(x => x.id === q.templateId);
    if (!t) continue;
    let progress = 0;
    switch (t.type) {
      case 'clicks': progress = G.stats.clicks; break;
      case 'crits': progress = G.stats.crits; break;
      case 'buildings_total': progress = BUILDINGS.reduce((s,b)=>(s+(G.buildings[b.id]||0)),0); break;
      case 'building_count': progress = G.buildings[t.bId] || 0; break;
      case 'upgrades_bought': progress = G.stats.upgradesBought; break;
      case 'cps_goal': progress = calcCPS() >= t.goal ? t.goal : calcCPS(); break;
      case 'total_aether': progress = G.totalAether; break;
      case 'skills_unlocked': progress = G.stats.skillsUnlocked; break;
      case 'achievements_count': progress = Object.keys(G.achievements||{}).length; break;
      case 'rebirths': progress = G.prestige.rebirths; break;
      case 'spins_total': progress = G.spinsTotal || 0; break;
      case 'rare_spin':
        progress = (G.spinHistory||[]).filter(h=>['rare','epic','legendary'].includes(h.rarity)).length; break;
      case 'max_combo': progress = G._maxCombo || 0; break;
      default: break;
    }
    const prevProg = q.progress;
    q.progress = Math.min(progress, q.goal);
    if (q.progress >= q.goal && !q.completed) {
      q.completed = true;
      changed = true;
      notify('📋 Quest Complete!', `${t.icon} ${t.name} — Click to claim reward!`, 'quest');
    } else if (Math.floor(q.progress) !== Math.floor(prevProg)) {
      changed = true;
    }
  }
  if (changed) renderQuests();
  // Update badge
  const completable = G.quests.active.filter(q => q.completed && !q.rewarded).length;
  const badge = document.getElementById('quest-badge');
  if (badge) badge.textContent = completable || '';
}

function claimQuestReward(idx) {
  if (!G.quests) return;
  const q = G.quests.active[idx];
  if (!q || !q.completed || q.rewarded) return;
  const t = QUEST_TEMPLATES.find(x => x.id === q.templateId);
  if (!t) return;

  q.rewarded = true;
  G.quests.completed++;
  if (!G.quests.done_ids) G.quests.done_ids = {};
  G.quests.done_ids[t.id] = Date.now();

  // Apply rewards
  let rewardStr = [];
  if (t.reward.aether) { G.aether += t.reward.aether; rewardStr.push(`${fmt(t.reward.aether)} Aether`); }
  if (t.reward.tokens) { G.spinTokens = (G.spinTokens||0) + t.reward.tokens; rewardStr.push(`${t.reward.tokens} Spin Token${t.reward.tokens>1?'s':''}`); updateTokenDisplay(); }
  if (t.reward.sp) { G._totalSP = (G._totalSP||0) + t.reward.sp; rewardStr.push(`${t.reward.sp} SP`); renderSkillTree(); }

  notify('🎁 Reward Claimed!', `${t.icon} ${t.name}: ${rewardStr.join(', ')}`, 'quest');
  logMsg(`Quest reward: ${t.name} → ${rewardStr.join(', ')}`);

  // Replace with new quest after short delay
  setTimeout(() => {
    G.quests.active.splice(idx, 1);
    const newQ = generateQuest();
    if (newQ) G.quests.active.splice(idx, 0, newQ);
    renderQuests();
  }, 1500);

  renderQuests();
  renderSpinUI(); // update token display in spin UI
}

function renderQuests() {
  const list = document.getElementById('quests-list');
  if (!list) return;
  if (!G.quests || G.quests.active.length === 0) {
    list.innerHTML = '<div style="color:var(--textd);padding:16px;text-align:center;">No active quests.<br>Check back soon!</div>';
    return;
  }
  list.innerHTML = '';
  G.quests.active.forEach((q, idx) => {
    const t = QUEST_TEMPLATES.find(x => x.id === q.templateId);
    if (!t) return;
    const pct = Math.min(100, (q.progress / q.goal) * 100);
    const isComplete = q.completed;
    const rewarded = q.rewarded;

    const rewardParts = [];
    if (t.reward.aether) rewardParts.push(`${fmt(t.reward.aether)} ◈`);
    if (t.reward.tokens) rewardParts.push(`${t.reward.tokens} 🎟`);
    if (t.reward.sp) rewardParts.push(`${t.reward.sp} SP`);

    const desc = t.desc.replace('{goal}', fmt(q.goal, 0));

    const div = document.createElement('div');
    div.className = `quest-card ${isComplete && !rewarded ? 'completable' : ''} ${rewarded ? 'done' : ''}`;
    div.innerHTML = `
      <div class="qc-header">
        <span class="qc-icon">${questIconHTML(t)}</span>
        <span class="qc-name">${t.name}</span>
        <span class="qc-cat">${t.cat}</span>
      </div>
      <div style="font-size:10px;color:var(--textdd);margin-bottom:5px;">${desc}</div>
      <div class="qc-bar-wrap"><div class="qc-bar" style="width:${pct}%"></div></div>
      <div class="qc-foot">
        <span class="qc-progress">${fmt(q.progress,0)} / ${fmt(q.goal,0)}</span>
        ${isComplete && !rewarded
          ? `<button class="qc-claim" onclick="claimQuestReward(${idx})">Claim!</button>`
          : rewarded
          ? `<span style="color:var(--green);font-size:10px">✓ Done</span>`
          : `<span class="qc-reward">🎁 ${rewardParts.join(' + ')}</span>`
        }
      </div>`;
    list.appendChild(div);
  });
}
