/* ===== ENTRY POINT ===== */
function init() {
  // Load save first so all G state is restored
  const loaded = loadGame();

  // Ensure root void node
  if (!G.prestige.voidTree) G.prestige.voidTree = {};
  G.prestige.voidTree['vt0'] = true;

  // Init quests (after load, so saved quests are respected)
  initQuests();

  // Bulk button state
  document.querySelectorAll('.bulk').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.n) === G.settings.bulk) btn.classList.add('active');
  });

  // Orb click
  document.getElementById('orb-click-target').addEventListener('click', handleOrbClick);

  // Hidden easter eggs (Konami code + title secret)
  initEasterEggs();

  // Header buttons
  document.getElementById('btn-save').addEventListener('click', saveGame);
  document.getElementById('btn-fullscreen').addEventListener('click', toggleFullscreen);
  document.getElementById('btn-export').addEventListener('click', exportSave);
  document.getElementById('btn-import').addEventListener('click', importSave);
  document.getElementById('btn-wipe').addEventListener('click', wipeSave);

  // Collapsible side panels (state persists in G.settings)
  setupPanelToggle('toggle-left', 'left-panel', 'leftCollapsed');
  setupPanelToggle('toggle-right', 'right-panel', 'rightCollapsed');

  // Keep the fullscreen button label in sync (incl. Esc / F11 exits)
  document.addEventListener('fullscreenchange', updateFullscreenBtn);
  // Press F to toggle fullscreen (ignored while typing)
  document.addEventListener('keydown', e => {
    if (e.key !== 'f' && e.key !== 'F') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    toggleFullscreen();
  });

  // Modal close on overlay
  document.getElementById('modal').addEventListener('click', e => {
    if (e.target === document.getElementById('modal'))
      document.getElementById('modal').classList.add('hidden');
  });

  // Init canvas
  initOrbCanvas();

  // Init tabs
  initTabs();

  // Initial renders
  renderBuildings();
  renderRealm();
  renderUpgrades();
  renderSkillTree();
  renderAchievements();
  renderGoals();
  renderPrestige();
  renderRebirths();
  renderQuests();
  renderSpinUI();
  renderAbilitiesUI();
  renderActiveAbilities();
  updateStatsGrid();
  updateTokenDisplay();

  if (loaded) {
    notify('💾 Loaded', 'Your save was loaded successfully!');
    // Restore combo display
    updateComboUI();
  } else {
    notify('⚡ Welcome to Aether Forge!', 'Click the glowing orb to begin forging Aether!');
    logMsg('New game started. Click the Aether Orb!');
  }

  // Game loop: 20 ticks/sec
  setInterval(gameTick, 50);

  // Slower updates: every second
  setInterval(() => {
    checkUpgradesAvailable();
    renderGoals();
    checkQuestProgress();
    renderActiveAbilities();

    // Update spin UI if visible
    const spinTab = document.getElementById('ptab-spin');
    if (spinTab && spinTab.classList.contains('active')) renderSpinUI();

    // Update prestige if visible
    const pTab = document.getElementById('rtab-prestige');
    if (pTab && pTab.classList.contains('active')) {
      const rebirthPanel = document.getElementById('prestab-rebirths');
      if (rebirthPanel && rebirthPanel.classList.contains('active')) renderRebirths();
    }

    // Update buildings for max mode
    if (G.settings.bulk === 0) {
      for (const b of BUILDINGS) {
        const card = document.getElementById('bcard-' + b.id);
        if (!card) continue;
        const n = maxAffordable(b.id) || 1;
        const cost = buildingCost(b.id, G.buildings[b.id]||0, n);
        const costEl = card.querySelector('.b-cost');
        if (costEl) costEl.textContent = `Max ×${n} ${fmt(cost)} ◈`;
      }
    }
  }, 1000);
}

/* ===== COLLAPSIBLE SIDE PANELS ===== */
function setupPanelToggle(btnId, panelId, settingKey) {
  const btn = document.getElementById(btnId);
  const panel = document.getElementById(panelId);
  if (!btn || !panel) return;

  const apply = (collapsed) => {
    panel.classList.toggle('collapsed', collapsed);
    btn.title = collapsed ? 'Expand panel' : 'Collapse panel';
  };

  // Restore saved state on load.
  apply(!!(G.settings && G.settings[settingKey]));

  btn.addEventListener('click', () => {
    const collapsed = !panel.classList.contains('collapsed');
    G.settings[settingKey] = collapsed;
    apply(collapsed);
    // The left panel hosts the orb canvas — re-fit it after the width tween.
    if (panelId === 'left-panel' && typeof resizeCanvas === 'function') {
      setTimeout(resizeCanvas, 300);
    }
    if (typeof scheduleSave === 'function') scheduleSave();
  });
}

/* ===== FULLSCREEN ===== */
function toggleFullscreen() {
  const el = document.documentElement;
  if (!document.fullscreenElement) {
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (req) req.call(el).catch(() => {});
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exit) exit.call(document).catch(() => {});
  }
}

function updateFullscreenBtn() {
  const btn = document.getElementById('btn-fullscreen');
  if (!btn) return;
  // Icon is static now; reflect state via a highlight class + tooltip instead of
  // swapping textContent (which would wipe the inline SVG).
  const fs = !!document.fullscreenElement;
  btn.classList.toggle('active', fs);
  btn.title = fs ? 'Exit fullscreen (F)' : 'Toggle fullscreen (F)';
}

window.addEventListener('DOMContentLoaded', init);
