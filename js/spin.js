/* ===== SPIN & ABILITY SYSTEM ===== */

const ABILITIES = [
  // ---- COMMON (40%) ----
  { id:'ab_c1', name:'Aether Rush', icon:'⚡', rarity:'common', type:'active',
    desc:'Double CPS for 30 seconds.', duration:30, effect:'cps_mult', value:2 },
  { id:'ab_c2', name:'Quick Hands', icon:'👐', rarity:'common', type:'active',
    desc:'Triple click power for 45 seconds.', duration:45, effect:'click_mult', value:3 },
  { id:'ab_c3', name:'Mana Surge', icon:'💧', rarity:'common', type:'active',
    desc:'+50% CPS for 60 seconds.', duration:60, effect:'cps_mult', value:1.5 },
  { id:'ab_c4', name:'Crystal Pulse', icon:'💠', rarity:'common', type:'passive',
    desc:'+3% global CPS permanently.', effect:'cps_pct', value:0.03 },
  { id:'ab_c5', name:'Minor Resonance', icon:'🔔', rarity:'common', type:'passive',
    desc:'+2% click power permanently.', effect:'click_pct', value:0.02 },
  { id:'ab_c6', name:'Ember Touch', icon:'🔥', rarity:'common', type:'active',
    desc:'×1.5 all production for 30 seconds.', duration:30, effect:'cps_mult', value:1.5 },
  { id:'ab_c7', name:'Stone Skin', icon:'🪨', rarity:'common', type:'passive',
    desc:'Buildings 3% cheaper.', effect:'discount', value:0.03 },
  { id:'ab_c8', name:'Spark', icon:'✨', rarity:'common', type:'active',
    desc:'+5 Skill Points.', duration:0, effect:'sp', value:5 },

  // ---- UNCOMMON (30%) ----
  { id:'ab_u1', name:'Void Tap', icon:'🌑', rarity:'uncommon', type:'active',
    desc:'×2 CPS for 60 seconds.', duration:60, effect:'cps_mult', value:2 },
  { id:'ab_u2', name:'Rune Strike', icon:'🗡️', rarity:'uncommon', type:'active',
    desc:'×4 click power for 45 seconds.', duration:45, effect:'click_mult', value:4 },
  { id:'ab_u3', name:'Arcane Flow', icon:'🌊', rarity:'uncommon', type:'active',
    desc:'×2.5 CPS for 90 seconds.', duration:90, effect:'cps_mult', value:2.5 },
  { id:'ab_u4', name:'Crystal Focus', icon:'🔹', rarity:'uncommon', type:'passive',
    desc:'+8% global CPS permanently.', effect:'cps_pct', value:0.08 },
  { id:'ab_u5', name:'Ley Line', icon:'💚', rarity:'uncommon', type:'passive',
    desc:'+7% click power permanently.', effect:'click_pct', value:0.07 },
  { id:'ab_u6', name:'Stone Touch', icon:'⚙️', rarity:'uncommon', type:'passive',
    desc:'Buildings 7% cheaper.', effect:'discount', value:0.07 },
  { id:'ab_u7', name:'Rune Blessing', icon:'📜', rarity:'uncommon', type:'active',
    desc:'+8 Skill Points.', duration:0, effect:'sp', value:8 },
  { id:'ab_u8', name:'Power Surge', icon:'⚡', rarity:'uncommon', type:'active',
    desc:'×3 all production for 45 seconds.', duration:45, effect:'cps_mult', value:3 },

  // ---- RARE (20%) ----
  { id:'ab_r1', name:'Void Surge', icon:'🖤', rarity:'rare', type:'active',
    desc:'×4 CPS for 45 seconds.', duration:45, effect:'cps_mult', value:4 },
  { id:'ab_r2', name:'Dragon Breath', icon:'🐲', rarity:'rare', type:'active',
    desc:'×6 click power for 60 seconds.', duration:60, effect:'click_mult', value:6 },
  { id:'ab_r3', name:'Cosmic Echo', icon:'🌌', rarity:'rare', type:'active',
    desc:'×3 all production for 120 seconds.', duration:120, effect:'cps_mult', value:3 },
  { id:'ab_r4', name:'Void Crystal', icon:'💜', rarity:'rare', type:'passive',
    desc:'+18% global CPS permanently.', effect:'cps_pct', value:0.18 },
  { id:'ab_r5', name:'Arcane Mastery', icon:'🔮', rarity:'rare', type:'active',
    desc:'+12 Skill Points.', duration:0, effect:'sp', value:12 },
  { id:'ab_r6', name:'Star Fragment', icon:'🌟', rarity:'rare', type:'active',
    desc:'Gain 5 Void Shards instantly.', duration:0, effect:'void_shards', value:5 },
  { id:'ab_r7', name:'Power Core', icon:'⚛️', rarity:'rare', type:'passive',
    desc:'+12% click power permanently.', effect:'click_pct', value:0.12 },
  { id:'ab_r8', name:'Reality Crack', icon:'💥', rarity:'rare', type:'active',
    desc:'×4 CPS + ×4 click for 30 seconds.', duration:30, effect:'all_mult', value:4 },

  // ---- EPIC (8%) ----
  { id:'ab_e1', name:'Void Storm', icon:'🌪️', rarity:'epic', type:'active',
    desc:'×6 CPS for 60 seconds.', duration:60, effect:'cps_mult', value:6 },
  { id:'ab_e2', name:'Reality Shatter', icon:'💫', rarity:'epic', type:'active',
    desc:'×8 click power for 90 seconds.', duration:90, effect:'click_mult', value:8 },
  { id:'ab_e3', name:'Aetherstorm', icon:'⛈️', rarity:'epic', type:'active',
    desc:'×5 all production for 45 seconds.', duration:45, effect:'all_mult', value:5 },
  { id:'ab_e4', name:'Eternal Rune', icon:'🔱', rarity:'epic', type:'passive',
    desc:'+35% global CPS permanently.', effect:'cps_pct', value:0.35 },
  { id:'ab_e5', name:'Soul Spark', icon:'💎', rarity:'epic', type:'active',
    desc:'+20 Skill Points.', duration:0, effect:'sp', value:20 },
  { id:'ab_e6', name:'Void Gem', icon:'♦️', rarity:'epic', type:'active',
    desc:'Gain 15 Void Shards instantly.', duration:0, effect:'void_shards', value:15 },
  { id:'ab_e7', name:'Grand Resonance', icon:'🎇', rarity:'epic', type:'passive',
    desc:'×1.3 all production permanently.', effect:'cps_mult_perm', value:1.3 },
  { id:'ab_e8', name:'Time Warp', icon:'⏱️', rarity:'epic', type:'active',
    desc:'×10 CPS for 20 seconds.', duration:20, effect:'cps_mult', value:10 },

  // ---- LEGENDARY (2%) ----
  { id:'ab_l1', name:'Cosmic Resonance', icon:'🌠', rarity:'legendary', type:'active',
    desc:'×10 all production for 120 seconds.', duration:120, effect:'all_mult', value:10 },
  { id:'ab_l2', name:'Reality Storm', icon:'🌈', rarity:'legendary', type:'active',
    desc:'×15 click power for 120 seconds.', duration:120, effect:'click_mult', value:15 },
  { id:'ab_l3', name:'Aether Apocalypse', icon:'☄️', rarity:'legendary', type:'active',
    desc:'×20 CPS for 60 seconds.', duration:60, effect:'cps_mult', value:20 },
  { id:'ab_l4', name:'Infinity Core', icon:'♾️', rarity:'legendary', type:'passive',
    desc:'+75% global CPS permanently.', effect:'cps_pct', value:0.75 },
  { id:'ab_l5', name:'Cosmic SP', icon:'👑', rarity:'legendary', type:'active',
    desc:'+40 Skill Points.', duration:0, effect:'sp', value:40 },
  { id:'ab_l6', name:'Void Harvest', icon:'🌑', rarity:'legendary', type:'active',
    desc:'Gain 50 Void Shards instantly.', duration:0, effect:'void_shards', value:50 },
  { id:'ab_l7', name:'Universal Harmony', icon:'🔯', rarity:'legendary', type:'passive',
    desc:'×1.75 all production permanently.', effect:'cps_mult_perm', value:1.75 },
  { id:'ab_l8', name:'Grand Cosmic', icon:'🌌', rarity:'legendary', type:'active',
    desc:'×5 everything for 60 seconds.', duration:60, effect:'all_mult', value:5 }
];

const RARITY_WEIGHTS = { common:40, uncommon:30, rare:20, epic:8, legendary:2 };
const RARITY_COLORS = { common:'#9ca3af', uncommon:'#34d399', rare:'#60a5fa', epic:'#a855f7', legendary:'#f59e0b' };

function spinRollRarity() {
  const r = Math.random() * 100;
  let cum = 0;
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    cum += weight;
    if (r < cum) return rarity;
  }
  return 'common';
}

function spinRollAbility() {
  const rarity = spinRollRarity();
  const pool = ABILITIES.filter(a => a.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function calcSpinCost() {
  const base = 10000;
  const n = G.spinsTotal || 0;
  return Math.floor(base * Math.pow(1.8, Math.min(n, 20)));
}

function canSpinAether() {
  return G.aether >= calcSpinCost();
}

function canSpinToken() {
  return (G.spinTokens || 0) > 0;
}

function doSpin(useToken) {
  if (useToken) {
    if (!canSpinToken()) return;
    G.spinTokens--;
  } else {
    const cost = calcSpinCost();
    if (G.aether < cost) return;
    G.aether -= cost;
    G.spinsTotal = (G.spinsTotal || 0) + 1;
  }

  const ability = spinRollAbility();
  runSpinAnimation(ability);
}

function runSpinAnimation(ability) {
  const overlay = document.getElementById('spin-overlay');
  overlay.classList.remove('hidden');

  const card = document.getElementById('sc0');
  const result = document.getElementById('spin-result');
  const closeBtn = document.getElementById('spin-close');
  const collectBtn = document.getElementById('sr-collect');

  // Reset state
  result.classList.add('hidden');
  closeBtn.classList.add('hidden');
  card.querySelector('.sc-inner').style.transform = '';

  // Front face shows ?
  const front = card.querySelector('.sc-front');
  const back = card.querySelector('.sc-back');
  front.innerHTML = '<span>✦</span>';
  back.innerHTML = '';
  back.className = 'sc-face sc-back';

  // Animate card spinning
  let spins = 0;
  const maxSpins = 6 + Math.floor(Math.random() * 4);
  const spinInterval = setInterval(() => {
    card.classList.add('flipping');
    setTimeout(() => card.classList.remove('flipping'), 500);
    spins++;
    if (spins >= maxSpins) {
      clearInterval(spinInterval);
      // Reveal
      setTimeout(() => revealSpin(ability, back, result, closeBtn, collectBtn), 600);
    }
  }, 250);
}

function revealSpin(ability, back, result, closeBtn, collectBtn) {
  const color = RARITY_COLORS[ability.rarity];

  // Fill back face
  back.className = `sc-face sc-back rarity-${ability.rarity}`;
  back.innerHTML = `
    <div style="width:52px;height:52px;margin:0 auto 8px">${abilityIconHTML(ability)}</div>
    <div style="font-size:12px;font-weight:800;color:${color};text-transform:uppercase;letter-spacing:1px">${ability.rarity}</div>
    <div style="font-size:13px;font-weight:700;color:#fff;margin-top:4px;padding:0 8px;text-align:center">${ability.name}</div>`;

  // Flip card to show back
  document.getElementById('sc0').querySelector('.sc-inner').style.transform = 'rotateY(180deg)';
  back.style.transform = 'rotateY(180deg)';

  // Show result
  document.getElementById('sr-rarity').textContent = ability.rarity.toUpperCase();
  document.getElementById('sr-rarity').style.color = color;
  document.getElementById('sr-icon').innerHTML = abilityIconHTML(ability);
  document.getElementById('sr-name').textContent = ability.name;
  document.getElementById('sr-desc').textContent = ability.desc;

  result.classList.remove('hidden');

  // Epic/legendary flash
  if (ability.rarity === 'legendary' || ability.rarity === 'epic') {
    spawnSpinParticles(ability.rarity);
  }

  // Collect button
  collectBtn.onclick = () => collectAbility(ability, closeBtn, collectBtn, result);
  closeBtn.classList.add('hidden');
}

function collectAbility(ability, closeBtn, collectBtn, result) {
  if (!G.abilityInventory) G.abilityInventory = {};
  G.abilityInventory[ability.id] = (G.abilityInventory[ability.id] || 0) + 1;

  // Track spin history
  if (!G.spinHistory) G.spinHistory = [];
  G.spinHistory.unshift({ id: ability.id, name: ability.name, icon: ability.icon, rarity: ability.rarity });
  if (G.spinHistory.length > 8) G.spinHistory.pop();

  // Instant effects (SP, void shards)
  if (ability.effect === 'sp') {
    G._totalSP = (G._totalSP || 0) + ability.value;
    notify('✦ Ability Collected!', `${ability.icon} ${ability.name} — +${ability.value} Skill Points!`, 'spin');
    renderSkillTree();
  } else if (ability.effect === 'void_shards') {
    G.voidShards += ability.value;
    G.totalVoidShards += ability.value;
    notify('✦ Ability Collected!', `${ability.icon} ${ability.name} — +${ability.value} Void Shards!`, 'spin');
  } else if (ability.type === 'passive' && (ability.effect === 'cps_pct' || ability.effect === 'click_pct' || ability.effect === 'discount' || ability.effect === 'cps_mult_perm')) {
    // Passive: apply immediately & permanently
    if (!G.abilityPassives) G.abilityPassives = {};
    const key = ability.id;
    if (!G.abilityPassives[key]) {
      G.abilityPassives[key] = true;
      notify('✦ Passive Ability!', `${ability.icon} ${ability.name} — ${ability.desc}`, 'spin');
    } else {
      notify('✦ Duplicate!', `${ability.icon} ${ability.name} stacked (×${G.abilityInventory[ability.id]})`, 'spin');
    }
  } else {
    notify('✦ Ability Collected!', `${ability.icon} ${ability.name} added to inventory!`, 'spin');
  }

  logMsg(`Spin: Got ${ability.rarity.toUpperCase()} — ${ability.name}`);

  collectBtn.classList.add('hidden');
  closeBtn.classList.remove('hidden');
  closeBtn.onclick = () => {
    document.getElementById('spin-overlay').classList.add('hidden');
    renderSpinUI();
    renderAbilitiesUI();
    updateTokenDisplay();
  };

  renderAbilitiesUI();
}

function activateAbility(abilityId) {
  const ab = ABILITIES.find(a => a.id === abilityId);
  if (!ab) return;
  if (!G.abilityInventory || !G.abilityInventory[abilityId]) return;
  if (ab.type === 'passive') return; // passives auto-apply

  // Find empty active slot
  if (!G.activeAbilities) G.activeAbilities = [null, null, null];
  const freeSlot = G.activeAbilities.findIndex(s => !s);
  if (freeSlot === -1) {
    notify('⚠ Slots Full', 'All 3 ability slots are occupied. Wait for one to expire.', 'default');
    return;
  }

  G.abilityInventory[abilityId]--;
  if (G.abilityInventory[abilityId] <= 0) delete G.abilityInventory[abilityId];

  G.activeAbilities[freeSlot] = {
    id: abilityId,
    name: ab.name,
    icon: ab.icon,
    rarity: ab.rarity,
    effect: ab.effect,
    value: ab.value,
    endTime: Date.now() + (ab.duration || 1) * 1000,
    duration: ab.duration
  };

  notify('✦ Ability Activated!', `${ab.icon} ${ab.name} is now active!`, 'spin');
  logMsg(`Activated: ${ab.name}`);
  renderActiveAbilities();
  renderAbilitiesUI();
}

function tickActiveAbilities(dt) {
  if (!G.activeAbilities) return;
  let changed = false;
  for (let i = 0; i < G.activeAbilities.length; i++) {
    const s = G.activeAbilities[i];
    if (s && Date.now() >= s.endTime) {
      G.activeAbilities[i] = null;
      notify('⏰ Expired', `${s.icon} ${s.name} has expired.`, 'default');
      changed = true;
    }
  }
  if (changed) renderActiveAbilities();
}

function calcAbilityCPSMult() {
  let mult = 1;
  if (!G.activeAbilities) return mult;
  for (const s of G.activeAbilities) {
    if (!s) continue;
    if (s.effect === 'cps_mult' || s.effect === 'all_mult') mult *= s.value;
  }
  // Permanent passives
  if (G.abilityPassives) {
    for (const id of Object.keys(G.abilityPassives)) {
      const ab = ABILITIES.find(a => a.id === id);
      if (!ab) continue;
      if (ab.effect === 'cps_pct') mult *= (1 + ab.value * (G.abilityInventory?.[id] ? G.abilityInventory[id] + 1 : 1));
      if (ab.effect === 'cps_mult_perm') mult *= ab.value;
    }
  }
  return mult;
}

function calcAbilityClickMult() {
  let mult = 1;
  if (!G.activeAbilities) return mult;
  for (const s of G.activeAbilities) {
    if (!s) continue;
    if (s.effect === 'click_mult' || s.effect === 'all_mult') mult *= s.value;
  }
  // Permanent passives
  if (G.abilityPassives) {
    for (const id of Object.keys(G.abilityPassives)) {
      const ab = ABILITIES.find(a => a.id === id);
      if (!ab) continue;
      if (ab.effect === 'click_pct') mult *= (1 + ab.value);
    }
  }
  return mult;
}

function calcAbilityDiscount() {
  let d = 0;
  if (G.abilityPassives) {
    for (const id of Object.keys(G.abilityPassives)) {
      const ab = ABILITIES.find(a => a.id === id);
      if (ab && ab.effect === 'discount') d += ab.value;
    }
  }
  return d;
}

/* ===== SPIN UI ===== */
function renderSpinUI() {
  const el = document.getElementById('spin-ui');
  if (!el) return;

  const cost = calcSpinCost();
  const tokens = G.spinTokens || 0;

  el.innerHTML = `
    <div class="spin-header-text">
      <h2>✦ AETHER SPIN ✦</h2>
      <p>Spin the aetheric wheel for powerful abilities and bonuses.</p>
    </div>
    <div class="spin-cost-panel">
      <div class="scp-row"><span class="scp-label">Aether Cost</span><span class="scp-val">${fmt(cost)} ◈</span></div>
      <div class="scp-row"><span class="scp-label">Spin Tokens</span><span class="scp-val" style="color:var(--gold)">${tokens} 🎟</span></div>
      <div class="scp-row"><span class="scp-label">Total Spins</span><span class="scp-val">${G.spinsTotal || 0}</span></div>
    </div>
    <div class="spin-btns">
      <button class="spin-btn spin-btn-token" ${tokens > 0 ? '' : 'disabled'} onclick="doSpin(true)">
        🎟 Free Spin ${tokens > 0 ? `(${tokens})` : '(0)'}
      </button>
      <button class="spin-btn spin-btn-aether" ${G.aether >= cost ? '' : 'disabled'} onclick="doSpin(false)">
        ◈ Spin (${fmt(cost)})
      </button>
    </div>
    <div class="spin-odds">
      <div class="so-title">Drop Rates</div>
      ${Object.entries(RARITY_WEIGHTS).map(([r,w]) => `
        <div class="so-row">
          <div class="so-gem" style="background:${RARITY_COLORS[r]};box-shadow:0 0 6px ${RARITY_COLORS[r]}"></div>
          <span class="so-name" style="color:${RARITY_COLORS[r]}">${r.charAt(0).toUpperCase()+r.slice(1)}</span>
          <span class="so-pct" style="color:${RARITY_COLORS[r]}">${w}%</span>
        </div>`).join('')}
    </div>
    ${G.spinHistory && G.spinHistory.length > 0 ? `
    <div class="spin-history">
      <div class="sh-title">Recent Spins</div>
      <div class="sh-list">
        ${G.spinHistory.slice(0,5).map(h => `
          <div class="sh-item">
            <span class="sh-icon">${abilityIconHTML(h)}</span>
            <span class="sh-name">${h.name}</span>
            <span class="sh-rarity" style="color:${RARITY_COLORS[h.rarity]}">${h.rarity.toUpperCase()}</span>
          </div>`).join('')}
      </div>
    </div>` : ''}`;
}

function renderAbilitiesUI() {
  const el = document.getElementById('abilities-ui');
  if (!el) return;

  const inv = G.abilityInventory || {};
  const passives = G.abilityPassives || {};

  // Build grouped inventory
  const invItems = Object.keys(inv).filter(id => inv[id] > 0);
  const passiveItems = Object.keys(passives);

  const badge = document.getElementById('abil-badge');
  const total = invItems.length + passiveItems.length;
  if (badge) badge.textContent = total || '';

  el.innerHTML = `
    ${invItems.length > 0 ? `
    <div class="abil-section-title">⚡ Active Abilities (click to use)</div>
    <div class="abil-grid">
      ${invItems.map(id => {
        const ab = ABILITIES.find(a => a.id === id);
        if (!ab || ab.type === 'passive') return '';
        return `<div class="abil-card rarity-${ab.rarity}" onclick="activateAbility('${ab.id}')">
          <div class="ac-count">${inv[id]}</div>
          <div class="ac-icon">${abilityIconHTML(ab)}</div>
          <div class="ac-name">${ab.name}</div>
          <div class="ac-type">${ab.duration}s</div>
        </div>`;
      }).join('')}
    </div>` : ''}
    ${passiveItems.length > 0 ? `
    <div class="abil-section-title">🔒 Passive Abilities (always active)</div>
    <div class="abil-grid">
      ${passiveItems.map(id => {
        const ab = ABILITIES.find(a => a.id === id);
        if (!ab) return '';
        return `<div class="abil-card rarity-${ab.rarity}">
          <div class="ac-icon">${abilityIconHTML(ab)}</div>
          <div class="ac-name">${ab.name}</div>
          <div class="ac-type">Passive</div>
        </div>`;
      }).join('')}
    </div>` : ''}
    ${total === 0 ? `<div style="color:var(--textd);padding:30px;text-align:center;">
      No abilities yet.<br><br>Head to the <strong style="color:var(--gold)">✦ Spin</strong> tab and spin for abilities!
    </div>` : ''}`;
}

function renderActiveAbilities() {
  const slots = document.querySelectorAll('.active-slot');
  if (!G.activeAbilities) G.activeAbilities = [null, null, null];
  slots.forEach((slot, i) => {
    const s = G.activeAbilities[i];
    if (s && Date.now() < s.endTime) {
      const remaining = Math.max(0, (s.endTime - Date.now()) / 1000);
      const pct = remaining / s.duration * 100;
      const color = RARITY_COLORS[s.rarity];
      slot.className = `active-slot filled rarity-${s.rarity}`;
      slot.innerHTML = `
        <span class="slot-icon">${abilityIconHTML(s)}</span>
        <span class="slot-timer">${remaining.toFixed(0)}s</span>
        <div class="slot-bar" style="width:${pct}%;background:${color}"></div>`;
    } else {
      slot.className = 'active-slot empty';
      slot.innerHTML = '<span>—</span>';
    }
  });
}

function updateTokenDisplay() {
  const el = document.getElementById('tokens-display');
  if (el) el.textContent = G.spinTokens || 0;
}

function spawnSpinParticles(rarity) {
  const colors = rarity === 'legendary'
    ? ['#fde68a','#f59e0b','#fbbf24','#ffffff']
    : ['#c084fc','#a855f7','#e879f9','#7c3aed'];
  const modal = document.getElementById('spin-modal');
  const rect = modal.getBoundingClientRect();
  for (let i = 0; i < 25; i++) {
    const el = document.createElement('div');
    el.className = 'spark';
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 120;
    const size = 3 + Math.random() * 5;
    const dur = 0.5 + Math.random() * 0.8;
    const color = colors[Math.floor(Math.random() * colors.length)];
    el.style.cssText = `
      position:fixed;
      width:${size}px;height:${size}px;
      background:${color};border-radius:50%;
      left:${rect.left + rect.width/2}px;
      top:${rect.top + rect.height/2}px;
      --tx:${Math.cos(angle)*dist}px;
      --ty:${Math.sin(angle)*dist}px;
      --dur:${dur}s;
      box-shadow:0 0 6px ${color};
      z-index:600;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }
}
