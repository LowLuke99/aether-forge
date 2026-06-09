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
  document.getElementById('btn-export').addEventListener('click', exportSave);
  document.getElementById('btn-import').addEventListener('click', importSave);
  document.getElementById('btn-wipe').addEventListener('click', wipeSave);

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

window.addEventListener('DOMContentLoaded', init);
