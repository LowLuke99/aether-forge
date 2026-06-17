/* ===== UI RENDERING ===== */

/* ===== CANVAS STAR FIELD ===== */
let canvasCtx = null, canvasStars = [], canvasAnim = null;

function initOrbCanvas() {
  const canvas = document.getElementById('orb-canvas');
  if (!canvas) return;
  canvasCtx = canvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  generateStars();
  animateCanvas();
}

function resizeCanvas() {
  const canvas = document.getElementById('orb-canvas');
  if (!canvas) return;
  const area = document.getElementById('orb-area');
  canvas.width = area.offsetWidth;
  canvas.height = area.offsetHeight;
  generateStars();
}

const STAR_TINTS = ['255,255,255','201,210,255','253,230,138','167,243,208','249,168,212','94,234,212'];
let canvasEmbers = [], canvasShootStars = [];

function generateStars() {
  const canvas = document.getElementById('orb-canvas');
  if (!canvas) return;
  canvasStars = [];
  const count = 90;
  for (let i = 0; i < count; i++) {
    canvasStars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.05 + 0.01,
      tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)]
    });
  }
  // Rising ember motes that drift upward toward the orb.
  canvasEmbers = [];
  const emberColors = ['168,85,247','45,212,191','251,113,133','99,102,241','163,230,53','250,204,21'];
  for (let i = 0; i < 26; i++) {
    canvasEmbers.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.6,
      vy: Math.random() * 0.4 + 0.15,
      drift: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      color: emberColors[Math.floor(Math.random() * emberColors.length)]
    });
  }
}

function animateCanvas() {
  const canvas = document.getElementById('orb-canvas');
  if (!canvas || !canvasCtx) return;
  const ctx = canvasCtx;
  const W = canvas.width, H = canvas.height;

  ctx.clearRect(0, 0, W, H);

  // Draw nebula clouds
  const cps = calcCPS ? calcCPS() : 0;
  const intensity = Math.min(1, cps / 10000);
  const t = Date.now() * 0.0004;
  const gradient = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W/2);
  gradient.addColorStop(0, `rgba(124,58,237,${0.06 + intensity * 0.08})`);
  gradient.addColorStop(0.4, `rgba(76,29,149,${0.04 + intensity * 0.04})`);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  // Two slowly orbiting coloured nebula accents (teal + rose) that brighten with CPS.
  const accents = [
    { col:'20,184,166', ox:Math.cos(t)*W*0.28, oy:Math.sin(t)*H*0.28 },
    { col:'244,63,94',  ox:Math.cos(t+Math.PI)*W*0.30, oy:Math.sin(t+Math.PI)*H*0.30 }
  ];
  for (const ac of accents) {
    const ax = W/2 + ac.ox, ay = H/2 + ac.oy;
    const g = ctx.createRadialGradient(ax, ay, 0, ax, ay, W*0.32);
    g.addColorStop(0, `rgba(${ac.col},${0.03 + intensity * 0.06})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // Draw stars
  for (const s of canvasStars) {
    s.twinkle += s.twinkleSpeed;
    const a = s.alpha * (0.5 + 0.5 * Math.sin(s.twinkle));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${s.tint},${a})`;
    ctx.fill();

    // Drift slowly
    s.y -= s.speed * 0.05;
    if (s.y < 0) { s.y = H; s.x = Math.random() * W; }
  }

  // Rising coloured ember motes
  for (const em of canvasEmbers) {
    em.phase += 0.04;
    em.y -= em.vy;
    em.x += em.drift + Math.sin(em.phase) * 0.2;
    if (em.y < -4) { em.y = H + 4; em.x = Math.random() * W; }
    const ea = 0.35 + 0.35 * Math.sin(em.phase);
    ctx.beginPath();
    ctx.arc(em.x, em.y, em.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${em.color},${ea})`;
    ctx.shadowBlur = 6; ctx.shadowColor = `rgba(${em.color},${ea})`;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Occasionally launch a shooting star with a coloured tail
  if (Math.random() < 0.012 && canvasShootStars.length < 3) {
    const tint = STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)];
    canvasShootStars.push({
      x: Math.random() * W, y: Math.random() * H * 0.4,
      vx: -(2 + Math.random()*2), vy: 1.2 + Math.random()*1.5,
      life: 1, tint
    });
  }
  for (let i = canvasShootStars.length - 1; i >= 0; i--) {
    const sh = canvasShootStars[i];
    sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.018;
    if (sh.life <= 0 || sh.x < -40 || sh.y > H + 40) { canvasShootStars.splice(i, 1); continue; }
    const tg = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx*8, sh.y - sh.vy*8);
    tg.addColorStop(0, `rgba(${sh.tint},${sh.life})`);
    tg.addColorStop(1, `rgba(${sh.tint},0)`);
    ctx.strokeStyle = tg;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(sh.x - sh.vx*8, sh.y - sh.vy*8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI*2);
    ctx.fillStyle = `rgba(${sh.tint},${sh.life})`;
    ctx.fill();
  }

  // Draw energy lines flowing toward center
  if (intensity > 0.1) {
    for (let i = 0; i < 3; i++) {
      const angle = (Date.now() * 0.0005 + i * Math.PI * 2 / 3) % (Math.PI * 2);
      const x1 = W/2 + Math.cos(angle) * W * 0.5;
      const y1 = H/2 + Math.sin(angle) * H * 0.5;
      const grad2 = ctx.createLinearGradient(x1, y1, W/2, H/2);
      grad2.addColorStop(0, `rgba(168,85,247,0)`);
      grad2.addColorStop(1, `rgba(168,85,247,${intensity * 0.15})`);
      ctx.strokeStyle = grad2;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(W/2, H/2);
      ctx.stroke();
    }
  }

  canvasAnim = requestAnimationFrame(animateCanvas);
}

/* ===== MAIN UI UPDATE ===== */
let _lastCPS = -1;

function updateUI() {
  const cps = calcCPS();
  document.getElementById('aether-display').textContent = fmt(G.aether);
  document.getElementById('cps-display').textContent = '+' + fmt(cps) + '/s';
  if (G.prestige.rebirths > 0 || G.voidShards > 0) {
    document.getElementById('res-void').classList.remove('hidden');
    document.getElementById('void-display').textContent = fmt(G.voidShards);
  }
  if (G.prestige.awakenings > 0 || G.soulCrystals > 0) {
    document.getElementById('res-soul').classList.remove('hidden');
    document.getElementById('soul-display').textContent = fmt(G.soulCrystals);
  }
  document.getElementById('click-pow-disp').textContent = fmt(calcClickPower());
  document.getElementById('cps-disp').textContent = fmt(cps);
  document.getElementById('clicks-disp').textContent = fmt(G.stats.clicks, 0);
  updateTokenDisplay();

  // Update aura size based on CPS
  updateOrbAura(cps);

  if (Math.abs(cps - _lastCPS) > 0.1) {
    updateStatsGrid();
    _lastCPS = cps;
  }

  checkMilestones();
  updateBuildingAffordability();
  updateUpgradeAffordability();
}

function updateOrbAura(cps) {
  const aura = document.getElementById('orb-aura-ring');
  const halo = document.getElementById('orb-glow-halo');
  if (!aura || !halo) return;
  const intensity = Math.min(1, Math.log10(Math.max(1, cps)) / 9);
  const size = 220 + intensity * 80;
  aura.style.width = size + 'px';
  aura.style.height = size + 'px';
  aura.style.opacity = 0.5 + intensity * 0.5;
  halo.style.opacity = 0.5 + intensity * 0.5;
}

function updateStatsGrid() {
  const el = document.getElementById('stats-grid');
  if (!el) return;
  const total = BUILDINGS.reduce((s,b)=>s+(G.buildings[b.id]||0),0);
  const stats = [
    {label:'Aether/s', val:fmt(calcCPS())},
    {label:'Click Power', val:fmt(calcClickPower())},
    {label:'Total Aether', val:fmt(G.totalAether)},
    {label:'Total Clicks', val:fmt(G.stats.clicks,0)},
    {label:'Buildings', val:total},
    {label:'Upgrades', val:G.stats.upgradesBought},
    {label:'Skills', val:G.stats.skillsUnlocked},
    {label:'Time Played', val:fmtTime(G.stats.timePlayed)},
    {label:'Rebirths', val:G.prestige.rebirths},
    {label:'Max Combo', val:(G._maxCombo||0)+'×'}
  ];
  el.innerHTML = stats.map(s=>`<div class="stat-card"><div class="sc-label">${s.label}</div><div class="sc-val">${s.val}</div></div>`).join('');
}

/* ===== BUILDINGS ===== */
function renderBuildings() {
  const list = document.getElementById('buildings-list');
  if (!list) return;
  list.innerHTML = '';
  for (const b of BUILDINGS) {
    const count = G.buildings[b.id] || 0;
    const n = G.settings.bulk === 0 ? (maxAffordable(b.id)||1) : G.settings.bulk;
    const cost = buildingCost(b.id, count, n);
    const canAfford = G.aether >= cost;
    const bCps = count > 0 ? b.baseCps * count * calcBuildingMult(b.id) * calcGlobalMult() : 0;

    const nextMilestone = [1,10,25,50,100,150,200].find(m => count < m) || 250;
    const prevMilestone = [0,1,10,25,50,100,150,200].reverse().find(m => count >= m) || 0;
    const milePct = prevMilestone === nextMilestone ? 100 : ((count - prevMilestone) / (nextMilestone - prevMilestone)) * 100;

    const mileMult = calcBuildingMilestoneMult(b.id);
    const card = document.createElement('div');
    card.className = `building-card ${canAfford?'can-afford':'cant-afford'} ${count>0?'owned':''}`;
    card.id = 'bcard-' + b.id;
    card.style.setProperty('--bc', b.color);
    card.innerHTML = `
      <div class="b-glow"></div>
      <div class="b-icon">${b.icon}<span class="b-mile-badge"${mileMult>1?'':' style="display:none"'}>×${mileMult}</span></div>
      <div class="b-info">
        <div class="b-name">${b.name}</div>
        <div class="b-desc">${b.desc}</div>
        ${count > 0 ? `<div class="b-rate">+${fmt(bCps)}/s</div>` : ''}
      </div>
      <div class="b-right">
        <div class="b-count">${count}</div>
        <div class="b-cost">${G.settings.bulk===0?'Max ':(G.settings.bulk>1?'×'+n+' ':'')}${fmt(cost)} ◈</div>
      </div>
      <div class="b-milestone-bar"><div class="b-milestone-fill" style="width:${milePct}%"></div></div>`;

    card.addEventListener('click', () => {
      buyBuilding(b.id, G.settings.bulk);
      card.classList.add('buy-flash');
      setTimeout(()=>card.classList.remove('buy-flash'), 360);
    });
    card.addEventListener('mouseenter', e=>showBuildingTooltip(b, e));
    card.addEventListener('mouseleave', hideTooltip);
    card.addEventListener('mousemove', moveTooltip);
    list.appendChild(card);
  }
}

function updateBuildingUI(id) {
  const card = document.getElementById('bcard-' + id);
  if (!card) { renderBuildings(); return; }
  const b = BUILDINGS.find(x=>x.id===id);
  const count = G.buildings[b.id]||0;
  const n = G.settings.bulk===0?(maxAffordable(b.id)||1):G.settings.bulk;
  const cost = buildingCost(b.id, count, n);
  const bCps = count>0 ? b.baseCps*count*calcBuildingMult(b.id)*calcGlobalMult() : 0;
  card.querySelector('.b-count').textContent = count;
  card.querySelector('.b-cost').textContent = (G.settings.bulk===0?'Max ':(G.settings.bulk>1?'×'+n+' ':''))+fmt(cost)+' ◈';
  if (count > 0) card.classList.add('owned');
  const rateEl = card.querySelector('.b-rate');
  if (count > 0) {
    if (rateEl) rateEl.textContent = '+'+fmt(bCps)+'/s';
    else { const r=document.createElement('div'); r.className='b-rate'; r.textContent='+'+fmt(bCps)+'/s'; card.querySelector('.b-info').appendChild(r); }
  }
  // Milestone progress bar + ×N badge
  const nextMile = [1,10,25,50,100,150,200].find(m => count < m) || 250;
  const prevMile = [0,1,10,25,50,100,150,200].reverse().find(m => count >= m) || 0;
  const milePct = prevMile === nextMile ? 100 : ((count - prevMile) / (nextMile - prevMile)) * 100;
  const fill = card.querySelector('.b-milestone-fill');
  if (fill) fill.style.width = milePct + '%';
  const mileMult = calcBuildingMilestoneMult(id);
  const badge = card.querySelector('.b-mile-badge');
  if (badge) {
    badge.textContent = '×' + mileMult;
    badge.style.display = mileMult > 1 ? '' : 'none';
  }
}

// Tracks each building's affordability last check, so we can pulse a card on the
// *rising edge* (couldn't afford → can now) — a small "you can buy this!" cue.
const _bAffordable = {};
function updateBuildingAffordability() {
  for (const b of BUILDINGS) {
    const card = document.getElementById('bcard-'+b.id);
    if (!card) continue;
    const cost = buildingCostSingle(b.id);
    const afford = G.aether >= cost;
    if (afford) {
      card.classList.remove('cant-afford'); card.classList.add('can-afford');
      // Only on a real transition (was explicitly false, not first-ever check),
      // so loading a save where you can already afford things doesn't spam pulses.
      if (_bAffordable[b.id] === false) {
        card.classList.remove('new-available');
        void card.offsetWidth;                 // reflow → restart the animation
        card.classList.add('new-available');
        setTimeout(() => card.classList.remove('new-available'), 2800);
      }
    } else {
      card.classList.add('cant-afford'); card.classList.remove('can-afford');
    }
    _bAffordable[b.id] = afford;
  }
}

/* ===== REALM SHOWCASE ===== */
/* How many sprites to actually render for a given owned count (capped, laddered). */
function realmSpriteCount(count) {
  if (count <= 12) return count;
  if (count <= 50) return 12 + Math.floor((count - 12) / 4);   // up to ~21
  if (count <= 100) return 21 + Math.floor((count - 50) / 8);  // up to ~27
  return Math.min(34, 27 + Math.floor((count - 100) / 20));
}

function renderRealm() {
  const view = document.getElementById('realm-view');
  if (!view) return;
  const owned = BUILDINGS.filter(b => (G.buildings[b.id] || 0) > 0);
  if (owned.length === 0) {
    view.innerHTML = `<div class="realm-empty">Your realm is empty.<br>Buy a building to populate it!</div>`;
    return;
  }
  const totalCps = calcCPS();
  view.innerHTML = owned.map(b => {
    const count = G.buildings[b.id] || 0;
    const sprites = realmSpriteCount(count);
    const bCps = b.baseCps * count * calcBuildingMult(b.id) * calcGlobalMult();
    const share = totalCps > 0 ? Math.round((bCps / totalCps) * 100) : 0;
    let cells = '';
    for (let i = 0; i < sprites; i++) {
      cells += `<div class="realm-sprite" style="animation-delay:${(i % 8) * 0.18}s">${b.icon}</div>`;
    }
    return `<div class="realm-row" style="--bc:${b.color}">
      <div class="realm-head">
        <span class="realm-name">${b.name}</span>
        <span class="realm-count">×${count}</span>
      </div>
      <div class="realm-sprites">${cells}</div>
      <div class="realm-stat">+${fmt(bCps)}/s · ${share}% of total</div>
    </div>`;
  }).join('');
}

/* ===== ANIMATED ICON LIBRARY (replaces emoji) ===== */
/* Reusable animated SVGs themed by category. Fixed ids/colors per kind, so the
   duplicate-id reuse across many cards renders identically (same as building icons). */
const FX_ICONS = {
  // Click upgrades — a glinting blade
  blade: `<svg viewBox="0 0 40 40" class="fxico"><defs><linearGradient id="fxBlade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5f3fc"/><stop offset="1" stop-color="#0891b2"/></linearGradient></defs>
    <polygon points="20,4 26,25 20,31 14,25" fill="url(#fxBlade)" stroke="#22d3ee" stroke-width="1"/>
    <rect x="16.5" y="30" width="7" height="6" rx="1" fill="#155e75"/>
    <line x1="20" y1="6" x2="20" y2="29" stroke="#ecfeff" stroke-width="1" opacity="0.6"/>
    <polygon points="14,9 26,9 24,15 16,15" fill="#ecfeff"><animate attributeName="opacity" values="0;0.6;0" dur="2s" repeatCount="indefinite"/></polygon></svg>`,
  // Global upgrades — a pulsing aura orb
  orb: `<svg viewBox="0 0 40 40" class="fxico"><defs><radialGradient id="fxOrb" cx="40%" cy="35%"><stop offset="0" stop-color="#fffbeb"/><stop offset="55%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#92400e"/></radialGradient></defs>
    <ellipse cx="20" cy="20" rx="15" ry="5" fill="none" stroke="#fbbf24" stroke-width="1" opacity="0.5"><animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="6s" repeatCount="indefinite"/></ellipse>
    <circle cx="20" cy="20" r="11" fill="url(#fxOrb)"/>
    <circle cx="20" cy="20" r="11" fill="none" stroke="#fde68a" stroke-width="1" opacity="0.6"/>
    <circle cx="20" cy="20" r="4" fill="#fffbeb" opacity="0.85"><animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite"/></circle></svg>`,
  // Synergy upgrades — a shimmering web/lattice
  web: `<svg viewBox="0 0 40 40" class="fxico"><g stroke="#2dd4bf" stroke-width="1" fill="none" opacity="0.85">
    <polygon points="20,6 32,14 28,30 12,30 8,14"/>
    <line x1="20" y1="6" x2="20" y2="20"/><line x1="32" y1="14" x2="20" y2="20"/><line x1="28" y1="30" x2="20" y2="20"/><line x1="12" y1="30" x2="20" y2="20"/><line x1="8" y1="14" x2="20" y2="20"/></g>
    <g fill="#99f6e4"><circle cx="20" cy="6" r="1.5"/><circle cx="32" cy="14" r="1.5"/><circle cx="28" cy="30" r="1.5"/><circle cx="12" cy="30" r="1.5"/><circle cx="8" cy="14" r="1.5"/></g>
    <circle cx="20" cy="20" r="3" fill="#5eead4"><animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite"/></circle></svg>`,
  // Skill branches
  forge: `<svg viewBox="0 0 40 40" class="fxico"><defs><radialGradient id="fxForge" cx="50%" cy="78%"><stop offset="0" stop-color="#fef08a"/><stop offset="45%" stop-color="#f97316"/><stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.4"/></radialGradient></defs>
    <path d="M20,5 Q13,16 16,22 Q11,20 14,29 Q16,35 20,35 Q24,35 26,29 Q29,20 24,22 Q27,16 20,5 Z" fill="url(#fxForge)"><animate attributeName="opacity" values="1;0.78;1" dur="1.1s" repeatCount="indefinite"/></path>
    <path d="M20,14 Q17,23 20,31 Q23,23 20,14 Z" fill="#fef9c3" opacity="0.85"/></svg>`,
  arch: `<svg viewBox="0 0 40 40" class="fxico"><g><circle cx="20" cy="20" r="7" fill="none" stroke="#34d399" stroke-width="3"/>
    <g stroke="#6ee7b7" stroke-width="3" stroke-linecap="round"><line x1="20" y1="6" x2="20" y2="10.5"/><line x1="20" y1="29.5" x2="20" y2="34"/><line x1="6" y1="20" x2="10.5" y2="20"/><line x1="29.5" y1="20" x2="34" y2="20"/><line x1="10" y1="10" x2="13.5" y2="13.5"/><line x1="26.5" y1="26.5" x2="30" y2="30"/><line x1="30" y1="10" x2="26.5" y2="13.5"/><line x1="13.5" y1="26.5" x2="10" y2="30"/></g>
    <animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="10s" repeatCount="indefinite"/></g><circle cx="20" cy="20" r="3" fill="#d1fae5"/></svg>`,
  alch: `<svg viewBox="0 0 40 40" class="fxico"><path d="M17,8 L17,16 L10,30 Q9,34 14,34 L26,34 Q31,34 30,30 L23,16 L23,8 Z" fill="none" stroke="#c084fc" stroke-width="1.5"/>
    <path d="M13,26 L27,26 L30,30 Q31,34 26,34 L14,34 Q9,34 10,30 Z" fill="#a855f7" opacity="0.6"/>
    <rect x="15" y="5.5" width="10" height="3" rx="1" fill="#e9d5ff"/>
    <circle cx="18" cy="29" r="1.3" fill="#f3e8ff"><animate attributeName="cy" values="31;24;31" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite"/></circle>
    <circle cx="23" cy="30" r="1" fill="#f3e8ff"><animate attributeName="cy" values="31;25;31" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.8;0;0.8" dur="2.6s" repeatCount="indefinite"/></circle></svg>`,
  void: `<svg viewBox="0 0 40 40" class="fxico"><defs><radialGradient id="fxVoidI" cx="50%" cy="50%"><stop offset="0" stop-color="#0b0820"/><stop offset="55%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#818cf8" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="20" cy="20" rx="14" ry="7" fill="url(#fxVoidI)"/>
    <ellipse cx="20" cy="20" rx="14" ry="7" fill="none" stroke="#818cf8" stroke-width="1.5"><animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="7s" repeatCount="indefinite"/></ellipse>
    <ellipse cx="20" cy="20" rx="7" ry="3.5" fill="#1e1b4b"/>
    <circle cx="20" cy="20" r="2" fill="#c7d2fe"><animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite"/></circle></svg>`,
  cosmic: `<svg viewBox="0 0 40 40" class="fxico"><polygon points="20,4 24,15 36,15 26,22 30,34 20,27 10,34 14,22 4,15 16,15" fill="#fcd34d" stroke="#fef08a" stroke-width="1"><animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="22s" repeatCount="indefinite"/></polygon>
    <circle cx="20" cy="20" r="3" fill="#fffbeb"><animate attributeName="r" values="2.5;4;2.5" dur="2s" repeatCount="indefinite"/></circle></svg>`,
};

function upgradeIconHTML(u) {
  if (u.type === 'building') {
    const b = BUILDINGS.find(x => x.id === u.target);
    if (b) return b.icon;
  }
  if (u.type === 'click')   return FX_ICONS.blade;
  if (u.type === 'global')  return FX_ICONS.orb;
  if (u.type === 'synergy') return FX_ICONS.web;
  return FX_ICONS.orb;
}
const SKILL_BRANCH_ICON = { forge:FX_ICONS.forge, arch:FX_ICONS.arch, alch:FX_ICONS.alch, void:FX_ICONS.void, cosmic:FX_ICONS.cosmic };

/* A few extra glyphs for achievements/quests (no gradient ids → safe to repeat). */
const GLYPH = {
  lock: `<svg viewBox="0 0 40 40" class="fxico"><rect x="11" y="18" width="18" height="14" rx="2.5" fill="none" stroke="#6b6b95" stroke-width="2"/><path d="M14,18 V14 a6,6 0 0 1 12,0 V18" fill="none" stroke="#6b6b95" stroke-width="2"/><circle cx="20" cy="25" r="2.2" fill="#6b6b95"/></svg>`,
  wave: `<svg viewBox="0 0 40 40" class="fxico"><path d="M5,24 Q11,16 17,24 T29,24 T41,24" fill="none" stroke="#67e8f9" stroke-width="2.4" stroke-linecap="round"><animate attributeName="d" values="M5,24 Q11,16 17,24 T29,24 T41,24;M5,24 Q11,30 17,24 T29,24 T41,24;M5,24 Q11,16 17,24 T29,24 T41,24" dur="2.5s" repeatCount="indefinite"/></path><path d="M5,30 Q11,23 17,30 T29,30 T41,30" fill="none" stroke="#22d3ee" stroke-width="1.6" opacity="0.6" stroke-linecap="round"/></svg>`,
  burst: `<svg viewBox="0 0 40 40" class="fxico"><g stroke="#fca5a5" stroke-width="2.4" stroke-linecap="round"><line x1="20" y1="6" x2="20" y2="14"/><line x1="20" y1="26" x2="20" y2="34"/><line x1="6" y1="20" x2="14" y2="20"/><line x1="26" y1="20" x2="34" y2="20"/><line x1="10" y1="10" x2="15" y2="15"/><line x1="25" y1="25" x2="30" y2="30"/><line x1="30" y1="10" x2="25" y2="15"/><line x1="15" y1="25" x2="10" y2="30"/></g><circle cx="20" cy="20" r="4" fill="#ef4444"><animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite"/></circle></svg>`,
  grid: `<svg viewBox="0 0 40 40" class="fxico"><g fill="#a855f7"><rect x="8" y="8" width="9" height="9" rx="1.5"/><rect x="23" y="8" width="9" height="9" rx="1.5"/><rect x="8" y="23" width="9" height="9" rx="1.5"/><rect x="23" y="23" width="9" height="9" rx="1.5"><animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite"/></rect></g></svg>`,
  clock: `<svg viewBox="0 0 40 40" class="fxico"><circle cx="20" cy="20" r="13" fill="none" stroke="#fde68a" stroke-width="2.2"/><line x1="20" y1="20" x2="20" y2="12" stroke="#fef9c3" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="6s" repeatCount="indefinite"/></line><line x1="20" y1="20" x2="26" y2="20" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="36s" repeatCount="indefinite"/></line></svg>`,
};

const ACH_TYPE_ICON = {
  totalAether: FX_ICONS.orb, cps: GLYPH.wave, clicks: FX_ICONS.blade,
  rebirths: FX_ICONS.void, awakenings: FX_ICONS.void, transcendences: FX_ICONS.cosmic,
  skillsUnlocked: FX_ICONS.cosmic, crits: GLYPH.burst, upgradesBought: FX_ICONS.web,
  anyBuildingCount: GLYPH.grid, allBuildings: GLYPH.grid, timePlayed: GLYPH.clock,
};
function achIconHTML(a) {
  const t = a.trigger;
  if (t.type === 'building') { const b = BUILDINGS.find(x => x.id === t.id); if (b) return b.icon; }
  return ACH_TYPE_ICON[t.type] || FX_ICONS.orb;
}

const QUEST_CAT_ICON = {
  Clicking: FX_ICONS.blade, Building: GLYPH.grid, Upgrades: FX_ICONS.orb,
  Production: GLYPH.wave, Skills: FX_ICONS.cosmic, Special: GLYPH.burst,
};
function questIconHTML(t) { return QUEST_CAT_ICON[t.cat] || FX_ICONS.orb; }

/* Ability icons: an animated gem (active) or hex-ward (passive), coloured by rarity. */
const _RARITY_HEX = { common:['#cbd5e1','#64748b'], uncommon:['#6ee7b7','#10b981'],
  rare:['#93c5fd','#3b82f6'], epic:['#d8b4fe','#a855f7'], legendary:['#fde68a','#f59e0b'] };
function abilityIconHTML(ab) {
  const [c1, c2] = _RARITY_HEX[ab && ab.rarity] || _RARITY_HEX.common;
  const passive = ab && ab.type === 'passive';
  if (passive) {
    return `<svg viewBox="0 0 40 40" class="fxico"><polygon points="20,4 33,11.5 33,28.5 20,36 7,28.5 7,11.5" fill="${c2}" stroke="${c1}" stroke-width="1.6"/>
      <polygon points="20,4 33,11.5 20,20 7,11.5" fill="${c1}" opacity="0.55"/>
      <circle cx="20" cy="20" r="4" fill="#fff" opacity="0.65"><animate attributeName="opacity" values="0.65;0.2;0.65" dur="2.4s" repeatCount="indefinite"/></circle></svg>`;
  }
  return `<svg viewBox="0 0 40 40" class="fxico"><polygon points="20,3 33,15 20,37 7,15" fill="${c2}" stroke="${c1}" stroke-width="1.6"/>
    <polygon points="20,3 33,15 7,15" fill="${c1}" opacity="0.6"/>
    <polygon points="20,3 20,37 7,15" fill="#fff" opacity="0.12"/>
    <circle cx="20" cy="15" r="3" fill="#fff" opacity="0.8"><animate attributeName="opacity" values="0.8;0.25;0.8" dur="1.8s" repeatCount="indefinite"/></circle></svg>`;
}

/* ===== UPGRADES ===== */
function renderUpgrades() {
  const list = document.getElementById('upgrades-list');
  if (!list) return;
  const available = getAvailableUpgrades();
  if (available.length === 0) {
    list.innerHTML = '<div style="color:var(--textd);padding:20px;text-align:center;">No upgrades available yet.<br>Keep building!</div>';
    const badge = document.getElementById('upg-badge'); if(badge) badge.textContent='';
    return;
  }
  list.innerHTML = '';
  for (const u of available) {
    const canAfford = G.aether >= u.cost;
    const card = document.createElement('div');
    const typeCls = u.type==='click'?'click-type':u.type==='global'?'global-type':u.type==='synergy'?'synergy-type':'building-type';
    card.className = `upgrade-card ${typeCls} ${canAfford?'':'cant-afford'}`;
    card.innerHTML = `
      <div class="ug-ico">${upgradeIconHTML(u)}</div>
      <div class="ug-body">
        <div class="ug-name">${u.name}</div>
        <div class="ug-eff">${u.effect}</div>
      </div>
      <div class="ug-cost">${fmt(u.cost)} ◈</div>`;
    card.addEventListener('click', ()=>buyUpgrade(u.id));
    card.addEventListener('mouseenter', e=>showUpgradeTooltip(u, e));
    card.addEventListener('mouseleave', hideTooltip);
    card.addEventListener('mousemove', moveTooltip);
    list.appendChild(card);
  }
  const badge = document.getElementById('upg-badge');
  if (badge) badge.textContent = available.length || '';
}

function updateUpgradeAffordability() {
  const cards = document.querySelectorAll('.upgrade-card');
  const avail = getAvailableUpgrades();
  cards.forEach((card, i) => {
    if (i < avail.length) {
      if (G.aether >= avail[i].cost) card.classList.remove('cant-afford');
      else card.classList.add('cant-afford');
    }
  });
}

/* ===== SKILL TREE ===== */
function renderSkillTree() {
  const tree = document.getElementById('skill-tree');
  if (!tree) return;
  const sp = calcSkillPoints();
  document.getElementById('sp-val').textContent = sp;
  tree.innerHTML = '';

  const branchClass = { forge:'forge', arch:'arch', alch:'alch', void:'void', cosmic:'cosm' };
  for (const [key, branch] of Object.entries(SKILLS)) {
    const bkey = branchClass[key] || key.substring(0,4);
    const div = document.createElement('div');
    div.className = `skill-branch branch-${bkey}`;
    let nodesHTML = '';
    branch.nodes.forEach((node, idx) => {
      const owned = !!G.skills[node.id];
      const unlocked = isSkillUnlocked(key, idx);
      let cls = 'skill-node';
      if (owned) cls += ' maxed';
      else if (!unlocked) cls += ' locked';
      else cls += ' unlocked';
      // Shift each tier's icon hue so the 6 nodes in a branch read as distinct.
      const hue = idx * 48;
      nodesHTML += `<div class="${cls}" data-branch="${key}" data-idx="${idx}">
        <div class="sn-ico" style="filter:hue-rotate(${hue}deg)">${SKILL_BRANCH_ICON[key]||''}</div>
        <span class="sn-level">${owned?'✓':node.cost}</span>
      </div>`;
    });
    div.innerHTML = `<div class="sb-head"><span class="sb-head-ico">${SKILL_BRANCH_ICON[key]||''}</span> ${branch.name}</div><div class="sb-nodes">${nodesHTML}</div>`;
    div.querySelectorAll('.skill-node').forEach(el => {
      const idx = parseInt(el.dataset.idx);
      const bKey = el.dataset.branch;
      const node = SKILLS[bKey].nodes[idx];
      el.addEventListener('click', ()=>unlockSkill(bKey, idx));
      el.addEventListener('mouseenter', e=>showSkillTooltip(node, e));
      el.addEventListener('mouseleave', hideTooltip);
      el.addEventListener('mousemove', moveTooltip);
    });
    tree.appendChild(div);
  }
}

/* ===== ACHIEVEMENTS ===== */
function renderAchievements() {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;
  let earned = 0;
  grid.innerHTML = '';
  for (const a of ACHIEVEMENTS) {
    const isEarned = !!G.achievements[a.id];
    if (isEarned) earned++;
    const card = document.createElement('div');
    card.className = `ach-card ${isEarned?'earned':''}`;
    card.innerHTML = `<div class="ac-icon">${isEarned?achIconHTML(a):GLYPH.lock}</div>
      <div class="ac-name">${isEarned?a.name:'???'}</div>
      <div class="ac-desc">${isEarned?a.desc:''}</div>`;
    card.addEventListener('mouseenter', e=>showAchTooltip(a, isEarned, e));
    card.addEventListener('mouseleave', hideTooltip);
    card.addEventListener('mousemove', moveTooltip);
    grid.appendChild(card);
  }
  const total = ACHIEVEMENTS.length;
  document.getElementById('ach-fill').style.width = (earned/total*100)+'%';
  document.getElementById('ach-text').textContent = `${earned}/${total}`;
  const badge = document.getElementById('ach-badge'); if(badge) badge.textContent = earned||'';
}

/* ===== GOALS ===== */
function renderGoals() {
  const list = document.getElementById('goals-list');
  if (!list) return;
  list.innerHTML = '';
  const cps = calcCPS();
  for (const m of MILESTONES) {
    const done = G.milestones && G.milestones[m.id];
    let pct = done ? 100 : 0;
    if (!done) {
      if (m.id==='m1') pct=Math.min(100,cps/1000*100);
      else if (m.id==='m2') pct=Math.min(100,cps/100000*100);
      else if (m.id==='m3') pct=Math.min(100,cps/1e6*100);
      else if (m.id==='m4') pct=Math.min(100,cps/1e9*100);
      else if (m.id==='m10') pct=Math.min(100,G.totalAether/1e6*100);
      else if (m.id==='m11') pct=Math.min(100,(G._maxCombo||0)/5*100);
      else if (m.id==='m12') pct=Math.min(100,(G.spinsTotal||0)/5*100);
    }
    const div = document.createElement('div');
    div.className = `goal-item ${done?'done':''}`;
    div.innerHTML = `<div class="gi-name">${done?'✓ ':''} ${m.name}</div>
      <div class="gi-bar-wrap"><div class="gi-bar" style="width:${pct}%"></div></div>
      <div class="gi-pct">${m.desc}${done&&m.sp>0?' — +'+m.sp+' SP':''}</div>`;
    list.appendChild(div);
  }
}

/* ===== FLOATING NUMBERS ===== */
function spawnFloat(amount, isCrit, e) {
  const layer = document.getElementById('float-layer');
  if (!layer) return;
  const orb = document.getElementById('orb-click-target');
  const rect = orb.getBoundingClientRect();
  const x = rect.left + rect.width/2 + (Math.random()-.5)*70;
  const y = rect.top + rect.height/3 + (Math.random()-.5)*30;
  const el = document.createElement('div');
  el.className = 'float-num' + (isCrit?' crit':'');
  el.textContent = (isCrit ? '✨ CRIT! ' : '+') + fmt(amount);
  el.style.left = x+'px'; el.style.top = y+'px';
  layer.appendChild(el);
  setTimeout(()=>el.remove(), 1200);
}

const SPARK_COLORS = [
  '#c084fc','#a855f7','#e879f9','#7c3aed','#06b6d4','#e0d7ff','#fde68a',
  '#2dd4bf','#fb7185','#818cf8','#facc15','#a3e635','#38bdf8','#f9a8d4'
];

function spawnParticles(e) {
  const container = document.getElementById('click-sparks');
  if (!container) return;
  const colors = SPARK_COLORS;
  const burst = [];
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement('div');
    const angle = Math.random() * Math.PI * 2;
    const dist = 35 + Math.random()*55;
    const size = 3 + Math.random()*4;
    const color = colors[Math.floor(Math.random()*colors.length)];
    const dur = 0.35 + Math.random()*0.4;
    // Roughly 1 in 4 sparks renders as a 4-point star instead of a dot.
    const isStar = Math.random() < 0.25;
    spark.className = isStar ? 'spark star-spark' : 'spark';
    spark.style.cssText = `width:${size}px;height:${size}px;background:${color};
      left:calc(50% - ${size/2}px);top:calc(50% - ${size/2}px);
      --tx:${Math.cos(angle)*dist}px;--ty:${Math.sin(angle)*dist}px;
      --dur:${dur}s;box-shadow:0 0 ${isStar?10:6}px ${color};`;
    burst.push([spark, dur]);
  }
  // Expanding shockwave ring, tinted to a random burst colour.
  const ring = document.createElement('div');
  ring.className = 'click-shock';
  const rc = colors[Math.floor(Math.random()*colors.length)];
  ring.style.cssText = `--shock:${rc};`;
  burst.push([ring, 0.5]);
  for (const [el, dur] of burst) {
    container.appendChild(el);
    setTimeout(()=>el.remove(), dur*1000);
  }
}

/* ===== BUILDING BUY / UNLOCK EFFECTS ===== */

/* Fire a quick spark burst from the center of any on-screen element. */
function spawnElementSparks(el, color, n=8) {
  if (!el) return;
  const layer = document.getElementById('float-layer');
  if (!layer) return;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width/2, cy = r.top + r.height/2;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    const ang = Math.random()*Math.PI*2;
    const dist = 22 + Math.random()*38;
    const size = 3 + Math.random()*4;
    const col = color || SPARK_COLORS[Math.floor(Math.random()*SPARK_COLORS.length)];
    const dur = 0.4 + Math.random()*0.35;
    s.className = 'spark';
    s.style.cssText = `position:fixed;width:${size}px;height:${size}px;background:${col};
      left:${cx}px;top:${cy}px;--tx:${Math.cos(ang)*dist}px;--ty:${Math.sin(ang)*dist}px;
      --dur:${dur}s;box-shadow:0 0 6px ${col};z-index:1200;`;
    layer.appendChild(s);
    setTimeout(()=>s.remove(), dur*1000);
  }
}

/* Floating "+N" label above a building card on purchase. */
function spawnCardFloat(card, text, color) {
  const layer = document.getElementById('float-layer');
  if (!layer || !card) return;
  const r = card.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'float-num';
  el.textContent = text;
  el.style.cssText = `left:${r.right-46}px;top:${r.top+8}px;color:${color||'#fde68a'};`;
  layer.appendChild(el);
  setTimeout(()=>el.remove(), 1100);
}

/* Per-buy feedback (non-first purchase): spark burst on the icon + floating +N. */
function buildingBuyFeedback(b, n) {
  const card = document.getElementById('bcard-' + b.id);
  if (!card) return;
  const icon = card.querySelector('.b-icon');
  spawnElementSparks(icon, b.color, 7);
  spawnCardFloat(card, '+' + n, b.color);
}

/* Crossing a ×2 production milestone — celebrate with a notify + glow pulse. */
function buildingMilestoneCelebrate(b, threshold, mult) {
  const card = document.getElementById('bcard-' + b.id);
  if (card) {
    card.classList.add('buy-flash');
    setTimeout(()=>card.classList.remove('buy-flash'), 360);
    spawnElementSparks(card.querySelector('.b-icon'), b.color, 14);
  }
  notify('★ Milestone!', `${b.name} ×${threshold} — production ×2 (now ×${mult})`, 'milestone');
  logMsg(`${b.name} reached ${threshold} — production ×2!`);
}

/* First-ever acquisition: full "NEW STRUCTURE UNLOCKED" banner + sprite flies to Realm. */
function unlockBuilding(b) {
  const card = document.getElementById('bcard-' + b.id);
  if (card) {
    card.classList.add('just-unlocked');
    setTimeout(()=>card.classList.remove('just-unlocked'), 1200);
    spawnElementSparks(card.querySelector('.b-icon'), b.color, 16);
  }
  notify('⚡ New Structure!', `${b.name} unlocked — ${b.desc}`, 'milestone');
  logMsg(`Unlocked new structure: ${b.name}`);

  // Center banner
  const banner = document.createElement('div');
  banner.className = 'unlock-banner';
  banner.style.setProperty('--bc', b.color);
  banner.innerHTML = `
    <div class="ub-shimmer"></div>
    <div class="ub-icon">${b.icon}</div>
    <div class="ub-text">
      <div class="ub-kicker">⚡ NEW STRUCTURE UNLOCKED</div>
      <div class="ub-name">${b.name}</div>
    </div>`;
  document.body.appendChild(banner);
  setTimeout(()=>{ banner.classList.add('ub-out'); }, 2100);
  setTimeout(()=>banner.remove(), 2700);

  // Sprite flies from the card to the Realm tab
  flySpriteToRealm(b);
}

/* Animate a small building sprite from its card to the Realm tab button. */
function flySpriteToRealm(b) {
  const card = document.getElementById('bcard-' + b.id);
  const target = document.querySelector('.ltab[data-ltab="realm"]');
  const layer = document.getElementById('float-layer');
  if (!card || !target || !layer) return;
  const from = card.querySelector('.b-icon').getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const sprite = document.createElement('div');
  sprite.className = 'fly-sprite';
  sprite.innerHTML = b.icon;
  sprite.style.cssText = `left:${from.left+from.width/2-20}px;top:${from.top+from.height/2-20}px;
    --dx:${(to.left+to.width/2)-(from.left+from.width/2)}px;
    --dy:${(to.top+to.height/2)-(from.top+from.height/2)}px;`;
  layer.appendChild(sprite);
  setTimeout(()=>{ target.classList.add('tab-bump'); setTimeout(()=>target.classList.remove('tab-bump'),300); }, 620);
  setTimeout(()=>sprite.remove(), 750);
}

/* ===== EASTER EGGS ===== */
const EGG_RAINBOW = ['#ff3b3b','#ff9f1c','#ffe600','#3ddc52','#23c3ff','#7c5cff','#ff5ce0'];

/* A burst of rainbow sparks from the center of the screen + a fading flash. */
function rainbowStorm() {
  const layer = document.getElementById('float-layer');
  if (!layer) return;
  const cx = window.innerWidth/2, cy = window.innerHeight/2;
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('div');
    const ang = Math.random()*Math.PI*2;
    const dist = 80 + Math.random()*Math.max(window.innerWidth, window.innerHeight)*0.5;
    const size = 4 + Math.random()*7;
    const col = EGG_RAINBOW[i % EGG_RAINBOW.length];
    const dur = 0.7 + Math.random()*0.7;
    s.className = Math.random()<0.4 ? 'spark star-spark' : 'spark';
    s.style.cssText = `position:fixed;width:${size}px;height:${size}px;background:${col};
      left:${cx}px;top:${cy}px;--tx:${Math.cos(ang)*dist}px;--ty:${Math.sin(ang)*dist}px;
      --dur:${dur}s;box-shadow:0 0 10px ${col};z-index:2100;`;
    layer.appendChild(s);
    setTimeout(()=>s.remove(), dur*1000);
  }
  const flash = document.createElement('div');
  flash.className = 'egg-flash';
  document.body.appendChild(flash);
  setTimeout(()=>flash.remove(), 1200);
}

/* Konami reward: a 30s ×7 production surge (reuses the existing lucky mechanic). */
let _eggOverdriveReady = true;
function triggerAetherOverdrive() {
  if (!_eggOverdriveReady) { notify('😴 Overdrive recharging', 'The Konami spirits need a moment...', 'default'); return; }
  _eggOverdriveReady = false;
  setTimeout(()=>{ _eggOverdriveReady = true; }, 60000); // 1-min cooldown
  G.lucky.active = true;
  G.lucky.mult = 7;
  G.lucky.endTime = Date.now() + 30000;
  notify('🌈 SECRET: AETHER OVERDRIVE!', '×7 production for 30 seconds! The Konami spirits smile upon you.', 'gold');
  logMsg('✨ Easter egg: Aether Overdrive activated! (×7 for 30s)');
  rainbowStorm();
  document.body.classList.add('egg-rainbow');
  setTimeout(()=>document.body.classList.remove('egg-rainbow'), 5000);
  updateUI();
}

/* Secret friend code: type "cohen" → personalized shout-out + a generous Aether gift. */
let _cohenReady = true;
function triggerCohenEgg() {
  if (!_cohenReady) return;
  _cohenReady = false;
  setTimeout(()=>{ _cohenReady = true; }, 8000); // brief cooldown vs. accidental spam

  const bonus = Math.max(1000, calcCPS() * 600); // ~10 minutes of production, min 1K
  G.aether += bonus;
  G.totalAether += bonus;
  G.spinTokens = (G.spinTokens || 0) + 3;

  notify("👑 COHEN'S BLESSING!", `The legend himself appears — +${fmt(bonus)} Aether & +3 Spin Tokens!`, 'gold');
  logMsg(`✨ Secret friend code: COHEN! +${fmt(bonus)} Aether, +3 Spin Tokens`);
  rainbowStorm();

  const banner = document.createElement('div');
  banner.className = 'unlock-banner';
  banner.style.setProperty('--bc', '#ffd700');
  banner.innerHTML = `
    <div class="ub-shimmer"></div>
    <div class="ub-icon ub-emoji">👑</div>
    <div class="ub-text">
      <div class="ub-kicker">⭐ SECRET FRIEND CODE</div>
      <div class="ub-name">Hail, Cohen!</div>
    </div>`;
  document.body.appendChild(banner);
  setTimeout(()=>banner.classList.add('ub-out'), 2700);
  setTimeout(()=>banner.remove(), 3300);

  document.body.classList.add('egg-rainbow');
  setTimeout(()=>document.body.classList.remove('egg-rainbow'), 4500);
  updateTokenDisplay();
  updateUI();
}

/* Title secret: tap the logo 7 times → +7 Spin Tokens. */
let _titleTaps = 0, _titleTapAt = 0;
function tapTitleSecret() {
  const now = Date.now();
  if (now - _titleTapAt > 1500) _titleTaps = 0;
  _titleTapAt = now;
  _titleTaps++;
  if (_titleTaps >= 7) {
    _titleTaps = 0;
    G.spinTokens = (G.spinTokens || 0) + 7;
    notify('🎰 LUCKY SEVEN!', 'You found the secret — +7 Spin Tokens!', 'gold');
    logMsg('✨ Easter egg: Lucky Seven — +7 Spin Tokens!');
    rainbowStorm();
    updateTokenDisplay();
  }
}

/* Wire up the easter-egg listeners (called once from init). */
/* Secret words: type the word anywhere to trigger. */
const SECRET_WORDS = { 'cohen': triggerCohenEgg };
let _wordBuf = '';

const KONAMI_SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let _konamiPos = 0;
function initEasterEggs() {
  window.addEventListener('keydown', e => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    // Konami sequence
    if (key === KONAMI_SEQ[_konamiPos]) {
      if (key.startsWith('Arrow')) e.preventDefault(); // don't scroll the page mid-combo
      _konamiPos++;
      if (_konamiPos === KONAMI_SEQ.length) { _konamiPos = 0; triggerAetherOverdrive(); }
    } else {
      _konamiPos = (key === KONAMI_SEQ[0]) ? 1 : 0;
    }
    // Typed secret words
    if (/^[a-z]$/.test(key)) {
      _wordBuf = (_wordBuf + key).slice(-16);
      for (const word in SECRET_WORDS) {
        if (_wordBuf.endsWith(word)) { _wordBuf = ''; SECRET_WORDS[word](); break; }
      }
    }
  });
  const title = document.getElementById('game-title');
  if (title) { title.style.cursor = 'pointer'; title.addEventListener('click', tapTitleSecret); }
  // Hidden hint for the curious
  console.log('%c⚡ Aether Forge %c— psst... the old gamers know the code. ↑↑↓↓←→←→ B A',
    'color:#a855f7;font-weight:900;font-size:14px', 'color:#7070a8;font-style:italic');
}

/* ===== TOOLTIPS ===== */
let tooltipEl = null;
function showTooltip(html, e) {
  hideTooltip();
  tooltipEl = document.createElement('div');
  tooltipEl.className = 'tooltip';
  tooltipEl.innerHTML = html;
  document.body.appendChild(tooltipEl);
  moveTooltip(e);
}
function moveTooltip(e) {
  if (!tooltipEl) return;
  const tx = e.clientX+14, ty = e.clientY-10;
  const rect = tooltipEl.getBoundingClientRect();
  tooltipEl.style.left = Math.min(tx, window.innerWidth-rect.width-10)+'px';
  tooltipEl.style.top = Math.min(ty, window.innerHeight-rect.height-10)+'px';
}
function hideTooltip() { if (tooltipEl){tooltipEl.remove();tooltipEl=null;} }

function showBuildingTooltip(b, e) {
  const count = G.buildings[b.id]||0;
  const bCps = count>0 ? b.baseCps*count*calcBuildingMult(b.id)*calcGlobalMult() : 0;
  const per = b.baseCps*calcBuildingMult(b.id)*calcGlobalMult();
  const mileMult = calcBuildingMilestoneMult(b.id);
  const nextMile = nextBuildingMilestone(b.id);
  const mileLine = `<div class="tt-mile">${mileMult>1?`★ Milestone bonus: ×${mileMult}`:''}` +
    `${nextMile?`${mileMult>1?'<br>':''}Next: ×2 at ${nextMile} owned (${count}/${nextMile})`:`${mileMult>1?'<br>':''}All milestones earned!`}</div>`;
  showTooltip(`<div class="tt-title">${b.name}</div>
    <div class="tt-desc">${b.desc}<br><em style="color:var(--textdd)">${b.flavor}</em></div>
    ${count>0?`<div class="tt-bonus">Each: +${fmt(per)}/s<br>Total: +${fmt(bCps)}/s</div>`:''}
    ${mileLine}`,e);
}
function showUpgradeTooltip(u, e) {
  showTooltip(`<div class="tt-title">${u.name}</div>
    <div class="tt-desc">${u.desc}</div>
    <div class="tt-bonus">${u.effect}</div>
    <div class="tt-cost">Cost: ${fmt(u.cost)} ◈</div>`,e);
}
function showSkillTooltip(node, e) {
  showTooltip(`<div class="tt-title">${node.icon} ${node.name}</div>
    <div class="tt-desc">${node.desc}</div>
    <div class="tt-bonus">${node.effect}</div>
    <div class="tt-cost">Cost: ${node.cost} SP</div>`,e);
}
function showAchTooltip(a, earned, e) {
  showTooltip(`<div class="tt-title">${a.icon} ${earned?a.name:'???'}</div>
    <div class="tt-desc">${earned?a.desc:'Keep playing to unlock this.'}</div>
    ${a.reward?`<div class="tt-bonus">Reward: ${a.reward.sp} SP</div>`:''}`,e);
}

/* ===== NOTIFICATIONS ===== */
function notify(title, msg, type='default') {
  const notifs = document.getElementById('notifs');
  if (!notifs) return;
  const el = document.createElement('div');
  el.className = `notif ${['achievement','ach'].includes(type)?'ach':type==='quest'?'quest':type==='spin'?'spin':''}`;
  el.innerHTML = `<div class="notif-title">${title}</div>${msg}`;
  el.addEventListener('click', ()=>el.remove());
  notifs.appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity .4s'; el.style.opacity='0'; setTimeout(()=>el.remove(),400); }, 3500);
}

/* ===== TABS ===== */
function initTabs() {
  // Left
  document.querySelectorAll('.ltab').forEach(btn => btn.addEventListener('click', ()=>{
    document.querySelectorAll('.ltab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.ltab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('ltab-'+btn.dataset.ltab).classList.add('active');
    if (btn.dataset.ltab === 'realm') renderRealm();
  }));
  // Mid
  document.querySelectorAll('.ptab').forEach(btn => btn.addEventListener('click', ()=>{
    document.querySelectorAll('.ptab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.ptab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('ptab-'+btn.dataset.ptab).classList.add('active');
    if (btn.dataset.ptab === 'spin') renderSpinUI();
    if (btn.dataset.ptab === 'abilities') renderAbilitiesUI();
  }));
  // Right
  document.querySelectorAll('.rtab').forEach(btn => btn.addEventListener('click', ()=>{
    document.querySelectorAll('.rtab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.rtab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('rtab-'+btn.dataset.rtab).classList.add('active');
    if (btn.dataset.rtab === 'prestige') renderPrestige();
  }));
  // Prestige sub-tabs
  document.querySelectorAll('.prestab').forEach(btn => btn.addEventListener('click', ()=>{
    document.querySelectorAll('.prestab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.prestab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('prestab-'+btn.dataset.prestab).classList.add('active');
    if (btn.dataset.prestab === 'voidtree') renderVoidTree();
    if (btn.dataset.prestab === 'shops') renderShops();
    if (btn.dataset.prestab === 'rebirths') renderRebirths();
  }));
  // Bulk
  document.querySelectorAll('.bulk').forEach(btn => btn.addEventListener('click', ()=>{
    document.querySelectorAll('.bulk').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    G.settings.bulk = parseInt(btn.dataset.n);
    renderBuildings();
  }));
}

/* ===== MODAL ===== */
function showModal(title, body, buttons) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = body;
  const btns = document.getElementById('modal-btns');
  btns.innerHTML = '';
  for (const btn of buttons) {
    const el = document.createElement('button');
    el.className = 'mbtn '+(btn.cls||'mbtn-cancel');
    el.textContent = btn.label;
    el.addEventListener('click', ()=>{ document.getElementById('modal').classList.add('hidden'); btn.action&&btn.action(); });
    btns.appendChild(el);
  }
  document.getElementById('modal').classList.remove('hidden');
}
