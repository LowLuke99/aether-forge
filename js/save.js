/* ===== SAVE / LOAD ===== */
const SAVE_KEY = 'aetherForge_save_v2';
const SAVE_KEY_BACKUP = 'aetherForge_save_v2_backup';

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

// Set true while a wipe is in progress so no autosave / unload handler can
// re-persist state after we've cleared it (which would resurrect the save).
let _wiping = false;

function saveGame(opts) {
  if (_wiping) return false;
  try {
    const encoded = _b64encode(JSON.stringify(getSaveObj()));
    // Keep the previous good save as a backup before overwriting the primary,
    // so a corrupt/interrupted write can never wipe all progress.
    const prev = localStorage.getItem(SAVE_KEY);
    if (prev) localStorage.setItem(SAVE_KEY_BACKUP, prev);
    localStorage.setItem(SAVE_KEY, encoded);

    // Skip the UI flourish for silent/background saves (e.g. on tab close).
    if (!opts || !opts.silent) {
      const btn = document.getElementById('btn-save');
      if (btn) {
        // Class-based so we don't overwrite the button's inline SVG icon.
        btn.classList.add('saved');
        setTimeout(() => btn.classList.remove('saved'), 1500);
      }
    }
    return true;
  } catch (e) {
    console.error('Save failed:', e);
    return false;
  }
}

/* Parse a stored save string into a validated object, or null if unusable. */
function _parseSave(raw) {
  if (!raw) return null;
  try {
    const data = JSON.parse(_b64decode(raw));
    if (!data || !data.v) return null;
    return data;
  } catch (e) {
    return null;
  }
}

/* Save after a meaningful action (buying buildings/upgrades, prestige, etc.).
   Fires immediately the first time, then at most once per second with a trailing
   save — so a single click persists right away, but holding/spamming buys won't
   hammer localStorage. This is the fix for "bought something, refreshed, lost it":
   purchases no longer wait for the 20s autosave or the unload handler. */
let _lastActionSave = 0, _saveTrailTimer = null;
function scheduleSave() {
  const now = Date.now();
  const since = now - _lastActionSave;
  if (since >= 1000) {
    _lastActionSave = now;
    saveGame({ silent: true });
  } else if (!_saveTrailTimer) {
    _saveTrailTimer = setTimeout(() => {
      _saveTrailTimer = null;
      _lastActionSave = Date.now();
      saveGame({ silent: true });
    }, 1000 - since);
  }
}

function loadGame() {
  try {
    // Prefer the primary save; fall back to the backup if it's missing or corrupt.
    let data = _parseSave(localStorage.getItem(SAVE_KEY));
    if (!data) {
      data = _parseSave(localStorage.getItem(SAVE_KEY_BACKUP));
      if (data) console.warn('Primary save unreadable — restored from backup.');
    }
    if (!data) return false;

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
    G.settings = Object.assign({ bulk: 1, leftCollapsed: false, rightCollapsed: false }, data.settings || {});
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

/* Remove EVERY persisted key (primary + backup) so a reload starts truly fresh.
   Removing only SAVE_KEY left the backup behind, which loadGame() restored — so
   wiping appeared to do nothing. */
function clearAllSaveData() {
  try {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem(SAVE_KEY_BACKUP);
  } catch (e) { console.error('Wipe failed:', e); }
}

/* Full-screen green "reset" flourish, then run `done()` once it finishes. */
function playWipeAnimation(done) {
  const ov = document.createElement('div');
  ov.id = 'wipe-overlay';
  ov.innerHTML =
    '<div class="wipe-scan"></div>' +
    '<div class="wipe-ring"></div>' +
    '<div class="wipe-text">⚡ RESETTING THE AETHER…</div>' +
    '<div class="wipe-flash"></div>';
  document.body.appendChild(ov);
  setTimeout(done, 1400);
}

function wipeSave() {
  showModal('⚠ Wipe Save',
    'This will <strong>permanently delete</strong> all progress and cannot be undone.',
    [
      { label: 'Cancel', cls: 'mbtn-cancel' },
      { label: 'Delete Everything', cls: 'mbtn-danger', action: () => {
        // Block all saves (trailing buy-save timer + unload handlers) for the
        // rest of this page's life, then play the animation and clear storage.
        _wiping = true;
        playWipeAnimation(() => {
          clearAllSaveData();
          location.reload();
        });
      }}
    ]
  );
}

// Auto-save every 20 seconds (was 60s — shorter window of progress at risk).
setInterval(() => saveGame({ silent: true }), 20000);

// Save when the tab is hidden or the page is closing/reloading. This is the key
// fix for "lose progress when a new version goes up": reloading to get a new
// build now persists first. visibilitychange (hidden) is the most reliable
// hook on mobile/desktop; pagehide covers reload/close as a backstop.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveGame({ silent: true });
});
window.addEventListener('pagehide', () => saveGame({ silent: true }));
// beforeunload is the most reliable "page is going away" hook on desktop
// refresh/close — a final backstop so the last action always persists.
window.addEventListener('beforeunload', () => saveGame({ silent: true }));
