/* ===== SAVE / LOAD ===== */
const SAVE_KEY = 'aetherForge_save_v2';

/* UTF-8-safe base64. Plain btoa() throws on emoji / non-Latin1 chars (quests,
   abilities, and spin history all contain emoji), which silently broke saving. */
function _b64encode(str) {
  return btoa(unescape(encodeURIComponent(str)));
}
function _b64decode(b64) {
  try { return decodeURIComponent(escape(atob(b64))); }
  catch (e) { return atob(b64); } // fallback for any legacy ASCII-only save
}

function getSaveObj() {
  return {
    v: 2,
    aether: G.aether,
    totalAether: G.totalAether,
    voidShards: G.voidShards,
    totalVoidShards: G.totalVoidShards,
    soulCrystals: G.soulCrystals,
    totalSoulCrystals: G.totalSoulCrystals,
    spinTokens: G.spinTokens,
    spinsTotal: G.spinsTotal,
    buildings: G.buildings,
    upgrades: G.upgrades,
    skills: G.skills,
    achievements: G.achievements,
    prestige: G.prestige,
    stats: G.stats,
    milestones: G.milestones || {},
    _totalSP: G._totalSP || 0,
    _lifetimeAether: G._lifetimeAether || 0,
    _lifetimeVoidShards: G._lifetimeVoidShards || 0,
    _maxCombo: G._maxCombo || 0,
    livingBonus: G.livingBonus || {},
    settings: G.settings,
    abilityInventory: G.abilityInventory || {},
    abilityPassives: G.abilityPassives || {},
    activeAbilities: G.activeAbilities || [null, null, null],
    spinHistory: G.spinHistory || [],
    quests: G.quests,
    combo: G.combo || { count: 0, lastClick: 0 },
    lucky: G.lucky || {},
    saveTime: Date.now()
  };
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, _b64encode(JSON.stringify(getSaveObj())));
    const btn = document.getElementById('btn-save');
    if (btn) {
      btn.textContent = '✓';
      setTimeout(() => { btn.textContent = '💾'; }, 1500);
    }
  } catch (e) {
    console.error('Save failed:', e);
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(_b64decode(raw));
    if (!data || !data.v) return false;

    G.aether = data.aether || 0;
    G.totalAether = data.totalAether || 0;
    G.voidShards = data.voidShards || 0;
    G.totalVoidShards = data.totalVoidShards || 0;
    G.soulCrystals = data.soulCrystals || 0;
    G.totalSoulCrystals = data.totalSoulCrystals || 0;
    G.spinTokens = data.spinTokens || 0;
    G.spinsTotal = data.spinsTotal || 0;
    G.buildings = data.buildings || {};
    G.upgrades = data.upgrades || {};
    G.skills = data.skills || {};
    G.achievements = data.achievements || {};

    const savedPrestige = data.prestige || {};
    G.prestige = Object.assign({
      rebirths: 0, awakenings: 0, transcendences: 0,
      voidShopBought: {}, soulShopBought: {}, voidTree: {}
    }, savedPrestige);
    if (!G.prestige.voidTree) G.prestige.voidTree = {};
    G.prestige.voidTree['vt0'] = true;

    G.stats = Object.assign({
      clicks: 0, crits: 0, manualAether: 0, timePlayed: 0,
      upgradesBought: 0, skillsUnlocked: 0, runStartTime: Date.now()
    }, data.stats || {});

    G.milestones = data.milestones || {};
    G._totalSP = data._totalSP || 0;
    G._lifetimeAether = data._lifetimeAether || 0;
    G._lifetimeVoidShards = data._lifetimeVoidShards || 0;
    G._maxCombo = data._maxCombo || 0;
    G.livingBonus = data.livingBonus || {};
    G.settings = Object.assign({ bulk: 1 }, data.settings || {});
    G.abilityInventory = data.abilityInventory || {};
    G.abilityPassives = data.abilityPassives || {};
    G.activeAbilities = Array.isArray(data.activeAbilities) ? data.activeAbilities : [null, null, null];
    G.spinHistory = data.spinHistory || [];
    G.quests = data.quests || null;
    G.combo = data.combo || { count: 0, lastClick: 0 };
    G.lucky = data.lucky || {};

    // Offline production
    if (data.saveTime) {
      const elapsed = (Date.now() - data.saveTime) / 1000;
      if (elapsed > 5 && elapsed < 86400) {
        const cps = calcCPS();
        const offlineMult = hasSkill('c3') ? 0.5 : 0.25;
        const earned = Math.floor(cps * elapsed * offlineMult);
        if (earned > 0) {
          G.aether += earned;
          G.totalAether += earned;
          G._lifetimeAether = (G._lifetimeAether || 0) + earned;
          notify('⏱️ Offline Bonus',
            `Away ${fmtTime(elapsed)} — earned ${fmt(earned)} Aether (${Math.round(offlineMult*100)}% rate)`);
        }
      }
    }

    return true;
  } catch (e) {
    console.error('Load failed:', e);
    return false;
  }
}

function exportSave() {
  saveGame();
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  const ta = document.createElement('textarea');
  ta.value = raw;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  notify('📤 Exported!', 'Save data copied to clipboard.');
}

function importSave() {
  const code = prompt('Paste your save data:');
  if (!code) return;
  try {
    JSON.parse(_b64decode(code.trim()));
    localStorage.setItem(SAVE_KEY, code.trim());
    location.reload();
  } catch (e) {
    notify('❌ Import Failed', 'Invalid save data.');
  }
}

function wipeSave() {
  showModal('⚠ Wipe Save',
    'This will <strong>permanently delete</strong> all progress and cannot be undone.',
    [
      { label: 'Cancel', cls: 'mbtn-cancel' },
      { label: 'Delete Everything', cls: 'mbtn-danger', action: () => {
        localStorage.removeItem(SAVE_KEY);
        location.reload();
      }}
    ]
  );
}

// Auto-save every 60 seconds
setInterval(saveGame, 60000);
