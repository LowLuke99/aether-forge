/* ===== BUILDINGS ===== */
const BUILDINGS = [
  {
    id: 'aetherCrystal', name: 'Aether Crystal',
    desc: 'A small crystal that slowly radiates pure aetheric energy.',
    flavor: '"Every journey begins with a single spark."',
    baseCost: 15, baseCps: 0.15, color: '#a855f7',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="cg1" cx="40%" cy="30%"><stop offset="0%" stop-color="#e9d5ff"/><stop offset="100%" stop-color="#6d28d9"/></radialGradient></defs>
      <polygon points="25,4 38,16 35,38 15,38 12,16" fill="url(#cg1)" stroke="#a855f7" stroke-width="1.5"/>
      <polygon points="25,10 34,19 32,34 18,34 16,19" fill="#7c3aed" opacity="0.5"/>
      <line x1="12" y1="16" x2="38" y2="16" stroke="#c084fc" stroke-width="0.8" opacity="0.6"/>
      <line x1="25" y1="4" x2="25" y2="38" stroke="#c084fc" stroke-width="0.8" opacity="0.4"/>
      <circle cx="25" cy="22" r="3" fill="#e9d5ff" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'manaVent', name: 'Mana Vent',
    desc: 'A natural fissure leaking raw mana from deep ley lines.',
    flavor: '"The earth itself breathes magic."',
    baseCost: 100, baseCps: 0.6, color: '#7c3aed',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="vg1" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#a855f7" stop-opacity="0"/></linearGradient></defs>
      <ellipse cx="25" cy="42" rx="14" ry="4" fill="#2e1065" stroke="#7c3aed" stroke-width="1.5"/>
      <path d="M19,42 Q16,28 20,12 Q25,5 30,12 Q34,28 31,42" fill="url(#vg1)" opacity="0.8"/>
      <path d="M21,42 Q20,30 23,15 Q25,8 27,15 Q30,30 29,42" fill="#a855f7" opacity="0.4"/>
      <circle cx="22" cy="20" r="2" fill="#c084fc" opacity="0.7"><animate attributeName="cy" values="20;10;20" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.7;0;0.7" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="28" cy="25" r="1.5" fill="#e9d5ff" opacity="0.6"><animate attributeName="cy" values="25;12;25" dur="2.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.6;0;0.6" dur="2.5s" repeatCount="indefinite"/></circle>
    </svg>`
  },
  {
    id: 'crystalGarden', name: 'Crystal Garden',
    desc: 'Clusters of resonant crystals that amplify ambient aetheric fields.',
    flavor: '"Beauty and power, grown together."',
    baseCost: 1100, baseCps: 5, color: '#06b6d4',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="cgd" cx="40%" cy="30%"><stop offset="0%" stop-color="#67e8f9"/><stop offset="100%" stop-color="#0e7490"/></radialGradient></defs>
      <line x1="8" y1="42" x2="42" y2="42" stroke="#164e63" stroke-width="2"/>
      <polygon points="12,42 9,30 15,22 21,30 18,42" fill="url(#cgd)" stroke="#06b6d4" stroke-width="1"/>
      <polygon points="25,42 22,26 25,16 28,26 31,42" fill="#0ea5e9" stroke="#38bdf8" stroke-width="1" opacity="0.9"/>
      <polygon points="36,42 32,34 35,27 38,34 41,42" fill="url(#cgd)" stroke="#06b6d4" stroke-width="1"/>
      <circle cx="15" cy="26" r="1.5" fill="white" opacity="0.6"/>
      <circle cx="25" cy="18" r="2" fill="white" opacity="0.7"/>
    </svg>`
  },
  {
    id: 'runicForge', name: 'Runic Forge',
    desc: 'An ancient forge inscribed with runes that convert raw matter into pure aether.',
    flavor: '"The old magic lives in the metal."',
    baseCost: 12000, baseCps: 48, color: '#f97316',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="fg1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#9a3412"/><stop offset="100%" stop-color="#431407"/></linearGradient></defs>
      <rect x="8" y="28" width="34" height="16" rx="2" fill="url(#fg1)" stroke="#c2410c" stroke-width="1.5"/>
      <rect x="14" y="20" width="22" height="12" rx="2" fill="#7c2d12" stroke="#ea580c" stroke-width="1"/>
      <rect x="18" y="34" width="14" height="6" rx="1" fill="#1c1917"/>
      <circle cx="25" cy="37" r="3" fill="#ff4500" opacity="0.8"><animate attributeName="r" values="3;4;3" dur="1s" repeatCount="indefinite"/></circle>
      <text x="25" y="28" text-anchor="middle" font-size="7" fill="#fbbf24" font-weight="bold">ᚠᚢᚦ</text>
      <path d="M20,20 L18,14 L22,16 L25,10 L28,16 L32,14 L30,20" fill="#fb923c" opacity="0.7"><animate attributeName="opacity" values="0.7;0.3;0.7" dur="0.8s" repeatCount="indefinite"/></path>
    </svg>`
  },
  {
    id: 'arcaneSpire', name: 'Arcane Spire',
    desc: 'A towering spire that draws raw arcane energy from the ley currents overhead.',
    flavor: '"Reach for the stars. The aether will follow."',
    baseCost: 130000, baseCps: 500, color: '#8b5cf6',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="spg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#2e1065"/></linearGradient></defs>
      <polygon points="25,5 30,45 20,45" fill="url(#spg)" stroke="#a855f7" stroke-width="1.5"/>
      <polygon points="25,5 28,20 22,20" fill="#c084fc" opacity="0.4"/>
      <rect x="17" y="38" width="16" height="7" rx="1" fill="#1e1b4b" stroke="#4f46e5" stroke-width="1"/>
      <line x1="25" y1="5" x2="12" y2="32" stroke="#818cf8" stroke-width="0.8" opacity="0.4"/>
      <line x1="25" y1="5" x2="38" y2="32" stroke="#818cf8" stroke-width="0.8" opacity="0.4"/>
      <polygon points="25,2 27,8 25,6 23,8" fill="#fde68a"/>
      <circle cx="25" cy="5" r="3" fill="#fcd34d" opacity="0.9"><animate attributeName="opacity" values="0.9;0.4;0.9" dur="1.5s" repeatCount="indefinite"/></circle>
    </svg>`
  },
  {
    id: 'voidSiphon', name: 'Void Siphon',
    desc: 'A device that punctures the boundary between realms, drawing void energy inward.',
    flavor: '"Between worlds, infinite power waits."',
    baseCost: 1400000, baseCps: 5000, color: '#6d28d9',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="vsg" cx="50%" cy="50%"><stop offset="0%" stop-color="#1a0040"/><stop offset="60%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/></radialGradient></defs>
      <circle cx="25" cy="25" r="20" fill="url(#vsg)"/>
      <circle cx="25" cy="25" r="20" fill="none" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="25" cy="25" r="15" fill="none" stroke="#6d28d9" stroke-width="1.5" opacity="0.7"/>
      <circle cx="25" cy="25" r="10" fill="none" stroke="#5b21b6" stroke-width="1" opacity="0.5"/>
      <circle cx="25" cy="25" r="5" fill="#2e1065"/>
      <circle cx="25" cy="25" r="5" fill="none" stroke="#a855f7" stroke-width="1"><animate attributeName="r" values="5;18;5" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite"/></circle>
    </svg>`
  },
  {
    id: 'dragonHearth', name: "Dragon's Hearth",
    desc: "The eternal flame of an ancient dragon's soul — an inexhaustible aetheric furnace.",
    flavor: '"Even in death, the dragon burns forever."',
    baseCost: 20000000, baseCps: 50000, color: '#ef4444',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="drg" cx="50%" cy="80%"><stop offset="0%" stop-color="#fef08a"/><stop offset="40%" stop-color="#f97316"/><stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.3"/></radialGradient></defs>
      <path d="M10,46 Q14,30 20,24 Q16,28 18,20 Q22,26 24,18 Q25,10 25,6 Q28,14 26,22 Q30,16 29,24 Q34,18 32,26 Q36,30 40,46 Z" fill="url(#drg)"/>
      <path d="M18,46 Q20,34 22,30 Q21,34 23,28 Q25,22 25,16 Q27,22 27,28 Q29,34 30,30 Q32,36 32,46 Z" fill="#fef9c3" opacity="0.7"/>
      <ellipse cx="25" cy="46" rx="16" ry="3" fill="#450a0a" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'stellarNexus', name: 'Stellar Nexus',
    desc: 'A conduit linking your forge to the vast energy of nearby stars.',
    flavor: '"The universe is one grand aetheric machine."',
    baseCost: 330000000, baseCps: 500000, color: '#f59e0b',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="sng" cx="50%" cy="50%"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#78350f" stop-opacity="0.3"/></radialGradient></defs>
      <circle cx="25" cy="25" r="8" fill="url(#sng)"><animate attributeName="r" values="8;10;8" dur="1.5s" repeatCount="indefinite"/></circle>
      <g stroke="#fbbf24" stroke-width="1.5" opacity="0.8">
        <line x1="25" y1="5" x2="25" y2="13"/>
        <line x1="25" y1="37" x2="25" y2="45"/>
        <line x1="5" y1="25" x2="13" y2="25"/>
        <line x1="37" y1="25" x2="45" y2="25"/>
        <line x1="11" y1="11" x2="17" y2="17"/>
        <line x1="33" y1="33" x2="39" y2="39"/>
        <line x1="39" y1="11" x2="33" y2="17"/>
        <line x1="11" y1="39" x2="17" y2="33"/>
      </g>
      <circle cx="25" cy="5" r="2" fill="#fef08a" opacity="0.7"/>
      <circle cx="5" cy="25" r="2" fill="#fef08a" opacity="0.6"/>
      <circle cx="45" cy="25" r="2" fill="#fef08a" opacity="0.7"/>
      <circle cx="11" cy="11" r="2" fill="#fef08a" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'dimensionalRift', name: 'Dimensional Rift',
    desc: 'A stable tear in spacetime that harvests energy from parallel realities.',
    flavor: '"Every reality contributes its share."',
    baseCost: 5100000000, baseCps: 5000000, color: '#ec4899',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="drfg" cx="50%" cy="50%"><stop offset="0%" stop-color="#fdf4ff"/><stop offset="40%" stop-color="#d946ef"/><stop offset="100%" stop-color="#500724" stop-opacity="0.1"/></radialGradient></defs>
      <ellipse cx="25" cy="25" rx="22" ry="10" fill="none" stroke="#a21caf" stroke-width="2"/>
      <ellipse cx="25" cy="25" rx="22" ry="10" fill="url(#drfg)" opacity="0.3"/>
      <ellipse cx="25" cy="25" rx="14" ry="6" fill="none" stroke="#d946ef" stroke-width="1.5"/>
      <ellipse cx="25" cy="25" rx="14" ry="6" fill="#4a044e" opacity="0.6"/>
      <ellipse cx="25" cy="25" rx="6" ry="3" fill="#fdf4ff" opacity="0.8"/>
      <line x1="3" y1="25" x2="47" y2="25" stroke="#e879f9" stroke-width="0.5" opacity="0.5" stroke-dasharray="3,3"/>
    </svg>`
  },
  {
    id: 'realityCore', name: 'Reality Core',
    desc: 'A fragment of the fabric of reality itself — the ultimate aetheric generator.',
    flavor: '"At the center of all things, pure energy."',
    baseCost: 75000000000, baseCps: 50000000, color: '#10b981',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="rcg" cx="50%" cy="50%"><stop offset="0%" stop-color="#d1fae5"/><stop offset="40%" stop-color="#059669"/><stop offset="100%" stop-color="#064e3b" stop-opacity="0.2"/></radialGradient></defs>
      <circle cx="25" cy="25" r="20" fill="none" stroke="#065f46" stroke-width="1.5"/>
      <circle cx="25" cy="25" r="15" fill="none" stroke="#059669" stroke-width="1.5" opacity="0.8"/>
      <circle cx="25" cy="25" r="10" fill="none" stroke="#10b981" stroke-width="1.5" opacity="0.7"/>
      <circle cx="25" cy="25" r="5" fill="url(#rcg)"/>
      <line x1="5" y1="25" x2="45" y2="25" stroke="#34d399" stroke-width="0.8" opacity="0.5"/>
      <line x1="25" y1="5" x2="25" y2="45" stroke="#34d399" stroke-width="0.8" opacity="0.5"/>
      <circle cx="25" cy="5" r="2.5" fill="#6ee7b7"/>
      <circle cx="25" cy="45" r="2.5" fill="#6ee7b7"/>
      <circle cx="5" cy="25" r="2.5" fill="#6ee7b7"/>
      <circle cx="45" cy="25" r="2.5" fill="#6ee7b7"/>
      <circle cx="25" cy="25" r="3" fill="#ecfdf5"><animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite"/></circle>
    </svg>`
  },
  {
    id: 'chronoSpindle', name: 'Chrono Spindle',
    desc: 'A spinning loom of frozen time that lets aether accumulate across stilled moments.',
    flavor: '"What is a second, to one who owns them all?"',
    baseCost: 1.1e12, baseCps: 5e8, color: '#14b8a6',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="csg" cx="50%" cy="50%"><stop offset="0%" stop-color="#ccfbf1"/><stop offset="55%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#0f766e" stop-opacity="0.2"/></radialGradient></defs>
      <circle cx="25" cy="25" r="19" fill="none" stroke="#0f766e" stroke-width="2"/>
      <circle cx="25" cy="25" r="19" fill="none" stroke="#2dd4bf" stroke-width="1" opacity="0.5"/>
      <g stroke="#5eead4" stroke-width="1" opacity="0.6"><line x1="25" y1="8" x2="25" y2="12"/><line x1="25" y1="38" x2="25" y2="42"/><line x1="8" y1="25" x2="12" y2="25"/><line x1="38" y1="25" x2="42" y2="25"/></g>
      <circle cx="25" cy="25" r="7" fill="url(#csg)"/>
      <g><line x1="25" y1="25" x2="25" y2="13" stroke="#ccfbf1" stroke-width="1.6" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="3s" repeatCount="indefinite"/></g>
      <g><line x1="25" y1="25" x2="34" y2="25" stroke="#2dd4bf" stroke-width="1.4" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="8s" repeatCount="indefinite"/></g>
      <circle cx="25" cy="25" r="2" fill="#f0fdfa"/>
    </svg>`
  },
  {
    id: 'astralWeave', name: 'Astral Weave',
    desc: 'A living tapestry of fate-threads, each strand braiding raw possibility into aether.',
    flavor: '"Pull one thread and the whole cosmos shivers."',
    baseCost: 1.6e13, baseCps: 5e9, color: '#f43f5e',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="awg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#be123c"/></linearGradient></defs>
      <path d="M8,12 Q25,2 42,12" fill="none" stroke="url(#awg)" stroke-width="2"/>
      <path d="M8,25 Q25,15 42,25" fill="none" stroke="#fb7185" stroke-width="1.6" opacity="0.85"/>
      <path d="M8,38 Q25,28 42,38" fill="none" stroke="url(#awg)" stroke-width="2"/>
      <path d="M14,6 Q24,25 14,44" fill="none" stroke="#f43f5e" stroke-width="1.3" opacity="0.7"/>
      <path d="M36,6 Q26,25 36,44" fill="none" stroke="#f43f5e" stroke-width="1.3" opacity="0.7"/>
      <circle cx="25" cy="25" r="3" fill="#fff1f2"><animate attributeName="r" values="3;4.5;3" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="14" cy="12" r="1.6" fill="#fecdd3"/><circle cx="36" cy="38" r="1.6" fill="#fecdd3"/>
      <circle cx="36" cy="12" r="1.4" fill="#fda4af"/><circle cx="14" cy="38" r="1.4" fill="#fda4af"/>
    </svg>`
  },
  {
    id: 'quantumSingularity', name: 'Quantum Singularity',
    desc: 'A contained point of infinite density that bleeds boundless aether through its event horizon.',
    flavor: '"Everything that falls in, comes back as power."',
    baseCost: 2.4e14, baseCps: 5e10, color: '#6366f1',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="qsg" cx="50%" cy="50%"><stop offset="0%" stop-color="#0b0820"/><stop offset="45%" stop-color="#312e81"/><stop offset="100%" stop-color="#6366f1" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="25" cy="25" rx="22" ry="9" fill="none" stroke="#818cf8" stroke-width="1.5" opacity="0.7"><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="6s" repeatCount="indefinite"/></ellipse>
      <ellipse cx="25" cy="25" rx="22" ry="9" fill="none" stroke="#a5b4fc" stroke-width="1" opacity="0.5"><animateTransform attributeName="transform" type="rotate" from="60 25 25" to="420 25 25" dur="9s" repeatCount="indefinite"/></ellipse>
      <circle cx="25" cy="25" r="14" fill="url(#qsg)"/>
      <circle cx="25" cy="25" r="6" fill="#050314"/>
      <circle cx="25" cy="25" r="6" fill="none" stroke="#818cf8" stroke-width="1.2"><animate attributeName="r" values="6;13;6" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2.2s" repeatCount="indefinite"/></circle>
      <circle cx="25" cy="18" r="1.4" fill="#c7d2fe"/>
    </svg>`
  },
  {
    id: 'empyreanThrone', name: 'Empyrean Throne',
    desc: 'The seat of a vanished god, radiating divine authority that commands aether to manifest.',
    flavor: '"Sit, and the universe forges itself to please you."',
    baseCost: 3.6e15, baseCps: 5e11, color: '#eab308',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="etg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/></linearGradient></defs>
      <g stroke="#fde68a" stroke-width="1" opacity="0.55"><line x1="25" y1="2" x2="25" y2="10"/><line x1="11" y1="6" x2="15" y2="12"/><line x1="39" y1="6" x2="35" y2="12"/></g>
      <path d="M14,16 L14,10 L18,15 L22,8 L25,15 L28,8 L32,15 L36,10 L36,16 Z" fill="url(#etg)" stroke="#ca8a04" stroke-width="1"/>
      <rect x="14" y="16" width="22" height="20" rx="2" fill="url(#etg)" stroke="#ca8a04" stroke-width="1.2"/>
      <rect x="18" y="20" width="14" height="13" rx="1" fill="#a16207" opacity="0.6"/>
      <rect x="11" y="36" width="28" height="6" rx="1" fill="#854d0e" stroke="#ca8a04" stroke-width="1"/>
      <circle cx="25" cy="26" r="3.5" fill="#fffbeb"><animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite"/></circle>
      <circle cx="18" cy="13" r="1.5" fill="#fef08a"/><circle cx="32" cy="13" r="1.5" fill="#fef08a"/>
    </svg>`
  },
  {
    id: 'genesisEngine', name: 'Genesis Engine',
    desc: 'The primordial machine that births new universes — and skims the aether off each one.',
    flavor: '"In the beginning, there was a button. You pressed it."',
    baseCost: 5.4e16, baseCps: 5e12, color: '#84cc16',
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="geg" cx="50%" cy="50%"><stop offset="0%" stop-color="#f7fee7"/><stop offset="40%" stop-color="#84cc16"/><stop offset="100%" stop-color="#365314" stop-opacity="0.2"/></radialGradient>
      <linearGradient id="geo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#bef264"/><stop offset="100%" stop-color="#4d7c0f"/></linearGradient></defs>
      <g><polygon points="25,5 30,15 41,16 33,24 35,35 25,30 15,35 17,24 9,16 20,15" fill="none" stroke="url(#geo)" stroke-width="1.4" opacity="0.6"/><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="14s" repeatCount="indefinite"/></g>
      <circle cx="25" cy="24" r="13" fill="none" stroke="#a3e635" stroke-width="1" opacity="0.5"/>
      <circle cx="25" cy="24" r="8" fill="url(#geg)"><animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite"/></circle>
      <circle cx="25" cy="24" r="3" fill="#f7fee7"><animate attributeName="opacity" values="1;0.4;1" dur="1.3s" repeatCount="indefinite"/></circle>
      <circle cx="25" cy="24" r="3" fill="none" stroke="#ecfccb" stroke-width="1"><animate attributeName="r" values="3;14;3" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.9;0;0.9" dur="2.6s" repeatCount="indefinite"/></circle>
    </svg>`
  }
];

/* ===== UPGRADES ===== */
/* type: 'building' (targets one building), 'click', 'global'
   trigger: { type: 'building', id, count } | { type: 'aether', amount } | { type: 'clicks', count } */
const UPGRADES = [
  /* --- CLICK UPGRADES --- */
  { id:'cu1', name:'Honed Edge', type:'click', icon:'⚔️',
    desc:'Your strikes cut deeper into the aetheric substrate.',
    effect:'Click power ×2', mult:2, target:'click',
    cost:100, trigger:{ type:'clicks', count:10 } },
  { id:'cu2', name:'Imbued Strikes', type:'click', icon:'✨',
    desc:'Infuse every click with raw mana.',
    effect:'Click power ×2', mult:2, target:'click',
    cost:500, trigger:{ type:'clicks', count:100 } },
  { id:'cu3', name:'Resonant Palm', type:'click', icon:'🌀',
    desc:'Each strike resonates across the aetheric field.',
    effect:'Click power ×3', mult:3, target:'click',
    cost:5000, trigger:{ type:'clicks', count:1000 } },
  { id:'cu4', name:'Void Fist', type:'click', icon:'🖤',
    desc:'Tap into the void with each strike.',
    effect:'Click power ×4', mult:4, target:'click',
    cost:50000, trigger:{ type:'clicks', count:10000 } },
  { id:'cu5', name:'Quantum Strike', type:'click', icon:'⚡',
    desc:'Strikes exist across multiple realities simultaneously.',
    effect:'Click power ×5', mult:5, target:'click',
    cost:500000, trigger:{ type:'clicks', count:100000 } },
  { id:'cu6', name:'Reality Crack', type:'click', icon:'💥',
    desc:'Each click fractures reality slightly, releasing bound energy.',
    effect:'Click power = 1% of CPS (if higher)', mult:1, target:'click_cps',
    cost:5000000, trigger:{ type:'aether', amount:1e6 } },
  { id:'cu7', name:'Stellar Touch', type:'click', icon:'🌟',
    desc:'Channel star-forge power into every click.',
    effect:'Click power ×10', mult:10, target:'click',
    cost:1e8, trigger:{ type:'clicks', count:1000000 } },

  /* --- GLOBAL UPGRADES --- */
  { id:'gu1', name:'Aetheric Resonance', type:'global', icon:'🔮',
    desc:'All aetheric structures vibrate in harmony.',
    effect:'All production ×1.1', mult:1.1, target:'global',
    cost:10000, trigger:{ type:'aether', amount:10000 } },
  { id:'gu2', name:'Harmonic Convergence', type:'global', icon:'🌐',
    desc:'The ley lines converge, amplifying all production.',
    effect:'All production ×1.15', mult:1.15, target:'global',
    cost:500000, trigger:{ type:'aether', amount:1e6 } },
  { id:'gu3', name:'Crystal Synergy', type:'global', icon:'💎',
    desc:'All crystals and structures resonate as one.',
    effect:'All production ×1.2', mult:1.2, target:'global',
    cost:5e7, trigger:{ type:'aether', amount:1e8 } },
  { id:'gu4', name:'Void Resonance', type:'global', icon:'🕳️',
    desc:'Tap void energy to boost all structures.',
    effect:'All production ×1.25', mult:1.25, target:'global',
    cost:5e9, trigger:{ type:'aether', amount:1e10 } },
  { id:'gu5', name:'Cosmic Harmony', type:'global', icon:'🌌',
    desc:'The cosmos aligns perfectly with your forge.',
    effect:'All production ×1.5', mult:1.5, target:'global',
    cost:5e12, trigger:{ type:'aether', amount:1e13 } },
  { id:'gu6', name:'Infinite Resonance', type:'global', icon:'∞',
    desc:'Beyond cosmic — infinite resonance achieved.',
    effect:'All production ×2', mult:2, target:'global',
    cost:5e17, trigger:{ type:'aether', amount:1e18 } },

  /* --- AETHER CRYSTAL UPGRADES --- */
  { id:'ac1', name:'Polished Facets', type:'building', icon:'💠',
    desc:'Better-cut crystals radiate more energy per surface.',
    effect:'Aether Crystals ×2', mult:2, target:'aetherCrystal',
    cost:100, trigger:{ type:'building', id:'aetherCrystal', count:1 } },
  { id:'ac2', name:'Crystal Lattice', type:'building', icon:'🔷',
    desc:'Arrange crystals in energy-amplifying lattices.',
    effect:'Aether Crystals ×2', mult:2, target:'aetherCrystal',
    cost:500, trigger:{ type:'building', id:'aetherCrystal', count:10 } },
  { id:'ac3', name:'Resonant Array', type:'building', icon:'🔶',
    desc:'Arrays of crystals amplify each other\'s output.',
    effect:'Aether Crystals ×2', mult:2, target:'aetherCrystal',
    cost:5000, trigger:{ type:'building', id:'aetherCrystal', count:25 } },
  { id:'ac4', name:'Quantum Crystallography', type:'building', icon:'✨',
    desc:'Use quantum principles to unlock hidden crystal potential.',
    effect:'Aether Crystals ×2', mult:2, target:'aetherCrystal',
    cost:50000, trigger:{ type:'building', id:'aetherCrystal', count:50 } },
  { id:'ac5', name:'Void-Infused Crystal', type:'building', icon:'🌑',
    desc:'Infuse crystals with void energy for massive output.',
    effect:'Aether Crystals ×4', mult:4, target:'aetherCrystal',
    cost:500000, trigger:{ type:'building', id:'aetherCrystal', count:100 } },

  /* --- MANA VENT UPGRADES --- */
  { id:'mv1', name:'Vent Widening', type:'building', icon:'🌊',
    desc:'Widen the vents to allow greater mana flow.',
    effect:'Mana Vents ×2', mult:2, target:'manaVent',
    cost:500, trigger:{ type:'building', id:'manaVent', count:1 } },
  { id:'mv2', name:'Flow Channels', type:'building', icon:'🌀',
    desc:'Carved channels direct mana flow more efficiently.',
    effect:'Mana Vents ×2', mult:2, target:'manaVent',
    cost:3000, trigger:{ type:'building', id:'manaVent', count:10 } },
  { id:'mv3', name:'Ley Line Tap', type:'building', icon:'⚡',
    desc:'Tap directly into ley lines for massive mana throughput.',
    effect:'Mana Vents ×2', mult:2, target:'manaVent',
    cost:25000, trigger:{ type:'building', id:'manaVent', count:25 } },
  { id:'mv4', name:'Deep Bore', type:'building', icon:'🔥',
    desc:'Drill deeper into the earth to reach richer mana veins.',
    effect:'Mana Vents ×2', mult:2, target:'manaVent',
    cost:250000, trigger:{ type:'building', id:'manaVent', count:50 } },
  { id:'mv5', name:'Primordial Tap', type:'building', icon:'🌍',
    desc:'Tap into the planet\'s primordial mana core.',
    effect:'Mana Vents ×4', mult:4, target:'manaVent',
    cost:2500000, trigger:{ type:'building', id:'manaVent', count:100 } },

  /* --- CRYSTAL GARDEN UPGRADES --- */
  { id:'cg1', name:'Selective Cultivation', type:'building', icon:'🌱',
    desc:'Cultivate only the highest-yield crystal species.',
    effect:'Crystal Gardens ×2', mult:2, target:'crystalGarden',
    cost:5500, trigger:{ type:'building', id:'crystalGarden', count:1 } },
  { id:'cg2', name:'Aether Fertilizer', type:'building', icon:'💧',
    desc:'Special aether-infused compound accelerates crystal growth.',
    effect:'Crystal Gardens ×2', mult:2, target:'crystalGarden',
    cost:30000, trigger:{ type:'building', id:'crystalGarden', count:10 } },
  { id:'cg3', name:'Synchronized Growth', type:'building', icon:'🌿',
    desc:'Crystals grow in perfect synchronized resonance.',
    effect:'Crystal Gardens ×2', mult:2, target:'crystalGarden',
    cost:250000, trigger:{ type:'building', id:'crystalGarden', count:25 } },
  { id:'cg4', name:'Fractal Propagation', type:'building', icon:'🔮',
    desc:'Fractal growth patterns create infinite crystal surfaces.',
    effect:'Crystal Gardens ×2', mult:2, target:'crystalGarden',
    cost:2500000, trigger:{ type:'building', id:'crystalGarden', count:50 } },
  { id:'cg5', name:'Living Crystal', type:'building', icon:'💎',
    desc:'Crystals become self-aware and optimize their own growth.',
    effect:'Crystal Gardens ×4', mult:4, target:'crystalGarden',
    cost:25000000, trigger:{ type:'building', id:'crystalGarden', count:100 } },

  /* --- RUNIC FORGE UPGRADES --- */
  { id:'rf1', name:'Rune Sharpening', type:'building', icon:'🗡️',
    desc:'Sharper runes channel energy more precisely.',
    effect:'Runic Forges ×2', mult:2, target:'runicForge',
    cost:60000, trigger:{ type:'building', id:'runicForge', count:1 } },
  { id:'rf2', name:'Alloy Refinement', type:'building', icon:'⚒️',
    desc:'Refined alloys hold rune energy more efficiently.',
    effect:'Runic Forges ×2', mult:2, target:'runicForge',
    cost:350000, trigger:{ type:'building', id:'runicForge', count:10 } },
  { id:'rf3', name:'Elder Runes', type:'building', icon:'📜',
    desc:'Ancient rune scripts from the first forgemasters.',
    effect:'Runic Forges ×2', mult:2, target:'runicForge',
    cost:3000000, trigger:{ type:'building', id:'runicForge', count:25 } },
  { id:'rf4', name:'Void-Tempered Steel', type:'building', icon:'🌑',
    desc:'Forge blades in void fire for incredible potency.',
    effect:'Runic Forges ×2', mult:2, target:'runicForge',
    cost:30000000, trigger:{ type:'building', id:'runicForge', count:50 } },
  { id:'rf5', name:"Dragon's Anvil", type:'building', icon:'🐉',
    desc:"Use dragon bones as an anvil to forge with unmatched power.",
    effect:'Runic Forges ×4', mult:4, target:'runicForge',
    cost:300000000, trigger:{ type:'building', id:'runicForge', count:100 } },

  /* --- ARCANE SPIRE UPGRADES --- */
  { id:'as1', name:'Spire Polish', type:'building', icon:'🗼',
    desc:'Polished spire surfaces catch more arcane currents.',
    effect:'Arcane Spires ×2', mult:2, target:'arcaneSpire',
    cost:650000, trigger:{ type:'building', id:'arcaneSpire', count:1 } },
  { id:'as2', name:'Arcane Antenna', type:'building', icon:'📡',
    desc:'Metallic antennas array atop each spire for greater capture.',
    effect:'Arcane Spires ×2', mult:2, target:'arcaneSpire',
    cost:4000000, trigger:{ type:'building', id:'arcaneSpire', count:10 } },
  { id:'as3', name:'Mana Capacitor', type:'building', icon:'🔋',
    desc:'Giant mana capacitors store and release energy in surges.',
    effect:'Arcane Spires ×2', mult:2, target:'arcaneSpire',
    cost:35000000, trigger:{ type:'building', id:'arcaneSpire', count:25 } },
  { id:'as4', name:'Celestial Alignment', type:'building', icon:'🌙',
    desc:'Align spires to celestial bodies for cosmic power.',
    effect:'Arcane Spires ×2', mult:2, target:'arcaneSpire',
    cost:350000000, trigger:{ type:'building', id:'arcaneSpire', count:50 } },
  { id:'as5', name:'Ley Line Fortress', type:'building', icon:'🏰',
    desc:'Build spires at ley line intersections for maximum pull.',
    effect:'Arcane Spires ×4', mult:4, target:'arcaneSpire',
    cost:3500000000, trigger:{ type:'building', id:'arcaneSpire', count:100 } },

  /* --- VOID SIPHON UPGRADES --- */
  { id:'vs1', name:'Siphon Calibration', type:'building', icon:'🎛️',
    desc:'Precise calibration maximizes void energy extraction.',
    effect:'Void Siphons ×2', mult:2, target:'voidSiphon',
    cost:7e6, trigger:{ type:'building', id:'voidSiphon', count:1 } },
  { id:'vs2', name:'Void Lens', type:'building', icon:'🔭',
    desc:'Focus void energy through a crystalline lens.',
    effect:'Void Siphons ×2', mult:2, target:'voidSiphon',
    cost:4e7, trigger:{ type:'building', id:'voidSiphon', count:10 } },
  { id:'vs3', name:'Null Space Tap', type:'building', icon:'🕳️',
    desc:'Tap directly into null space for infinite void reserves.',
    effect:'Void Siphons ×2', mult:2, target:'voidSiphon',
    cost:3.5e8, trigger:{ type:'building', id:'voidSiphon', count:25 } },
  { id:'vs4', name:'Dimensional Anchor', type:'building', icon:'⚓',
    desc:'Anchors stabilize the void rift for greater throughput.',
    effect:'Void Siphons ×2', mult:2, target:'voidSiphon',
    cost:3.5e9, trigger:{ type:'building', id:'voidSiphon', count:50 } },
  { id:'vs5', name:'Infinite Void', type:'building', icon:'♾️',
    desc:'Access the infinite void for boundless energy.',
    effect:'Void Siphons ×4', mult:4, target:'voidSiphon',
    cost:3.5e10, trigger:{ type:'building', id:'voidSiphon', count:100 } },

  /* --- DRAGON HEARTH UPGRADES --- */
  { id:'dh1', name:'Dragon Bone Grate', type:'building', icon:'🦴',
    desc:'Dragon bones act as a perfect fuel grate.',
    effect:"Dragon's Hearths ×2", mult:2, target:'dragonHearth',
    cost:1e8, trigger:{ type:'building', id:'dragonHearth', count:1 } },
  { id:'dh2', name:'Soul Flame', type:'building', icon:'👻',
    desc:"The dragon's soul intensifies the flame eternally.",
    effect:"Dragon's Hearths ×2", mult:2, target:'dragonHearth',
    cost:6e8, trigger:{ type:'building', id:'dragonHearth', count:10 } },
  { id:'dh3', name:'Infernal Core', type:'building', icon:'🔴',
    desc:'Tap into the infernal core of the dragon flame.',
    effect:"Dragon's Hearths ×2", mult:2, target:'dragonHearth',
    cost:5e9, trigger:{ type:'building', id:'dragonHearth', count:25 } },
  { id:'dh4', name:"Wyrm's Legacy", type:'building', icon:'🐲',
    desc:"Harness the legacy of all dragons, past and present.",
    effect:"Dragon's Hearths ×2", mult:2, target:'dragonHearth',
    cost:5e10, trigger:{ type:'building', id:'dragonHearth', count:50 } },
  { id:'dh5', name:'Eternal Flame', type:'building', icon:'🔥',
    desc:'The flame that burns without fuel, forever.',
    effect:"Dragon's Hearths ×4", mult:4, target:'dragonHearth',
    cost:5e11, trigger:{ type:'building', id:'dragonHearth', count:100 } },

  /* --- STELLAR NEXUS UPGRADES --- */
  { id:'sn1', name:'Spectral Tuning', type:'building', icon:'🎵',
    desc:'Tune the nexus to specific stellar frequencies.',
    effect:'Stellar Nexuses ×2', mult:2, target:'stellarNexus',
    cost:1.65e9, trigger:{ type:'building', id:'stellarNexus', count:1 } },
  { id:'sn2', name:'Binary Coupling', type:'building', icon:'⭐',
    desc:'Couple two nexuses to double-stars for paired output.',
    effect:'Stellar Nexuses ×2', mult:2, target:'stellarNexus',
    cost:1e10, trigger:{ type:'building', id:'stellarNexus', count:10 } },
  { id:'sn3', name:'Galactic Node', type:'building', icon:'🌠',
    desc:'Connect to galactic-scale energy nodes.',
    effect:'Stellar Nexuses ×2', mult:2, target:'stellarNexus',
    cost:9e10, trigger:{ type:'building', id:'stellarNexus', count:25 } },
  { id:'sn4', name:'Quasar Link', type:'building', icon:'💫',
    desc:'Link directly to a distant quasar.',
    effect:'Stellar Nexuses ×2', mult:2, target:'stellarNexus',
    cost:9e11, trigger:{ type:'building', id:'stellarNexus', count:50 } },
  { id:'sn5', name:'Universal Beacon', type:'building', icon:'🌌',
    desc:'Become a universal beacon attracting all cosmic energy.',
    effect:'Stellar Nexuses ×4', mult:4, target:'stellarNexus',
    cost:9e12, trigger:{ type:'building', id:'stellarNexus', count:100 } },

  /* --- DIMENSIONAL RIFT UPGRADES --- */
  { id:'dr1', name:'Rift Stabilizer', type:'building', icon:'🔩',
    desc:'Stabilize the rift to prevent energy bleed.',
    effect:'Dimensional Rifts ×2', mult:2, target:'dimensionalRift',
    cost:2.55e10, trigger:{ type:'building', id:'dimensionalRift', count:1 } },
  { id:'dr2', name:'Parallel Harvest', type:'building', icon:'🔀',
    desc:'Harvest energy from multiple parallel realities at once.',
    effect:'Dimensional Rifts ×2', mult:2, target:'dimensionalRift',
    cost:1.5e11, trigger:{ type:'building', id:'dimensionalRift', count:10 } },
  { id:'dr3', name:'Reality Compression', type:'building', icon:'📦',
    desc:'Compress harvested realities for denser energy yield.',
    effect:'Dimensional Rifts ×2', mult:2, target:'dimensionalRift',
    cost:1.3e12, trigger:{ type:'building', id:'dimensionalRift', count:25 } },
  { id:'dr4', name:'Infinite Branching', type:'building', icon:'🌳',
    desc:'Tap into infinitely branching timelines simultaneously.',
    effect:'Dimensional Rifts ×2', mult:2, target:'dimensionalRift',
    cost:1.3e13, trigger:{ type:'building', id:'dimensionalRift', count:50 } },
  { id:'dr5', name:'Omniverse Tap', type:'building', icon:'🌀',
    desc:'Access every possible universe at once.',
    effect:'Dimensional Rifts ×4', mult:4, target:'dimensionalRift',
    cost:1.3e14, trigger:{ type:'building', id:'dimensionalRift', count:100 } },

  /* --- REALITY CORE UPGRADES --- */
  { id:'rc1', name:'Core Resonance', type:'building', icon:'⚛️',
    desc:'Tune the core to resonate with fundamental constants.',
    effect:'Reality Cores ×2', mult:2, target:'realityCore',
    cost:3.75e11, trigger:{ type:'building', id:'realityCore', count:1 } },
  { id:'rc2', name:'Quantum Unification', type:'building', icon:'🔬',
    desc:'Unify quantum fields for exponential output.',
    effect:'Reality Cores ×2', mult:2, target:'realityCore',
    cost:2.25e12, trigger:{ type:'building', id:'realityCore', count:10 } },
  { id:'rc3', name:'Planck Harvesting', type:'building', icon:'📐',
    desc:'Harvest energy at the Planck scale — the smallest possible.',
    effect:'Reality Cores ×2', mult:2, target:'realityCore',
    cost:2e13, trigger:{ type:'building', id:'realityCore', count:25 } },
  { id:'rc4', name:'Grand Unification', type:'building', icon:'🌟',
    desc:'Achieve grand unification of all energy forces.',
    effect:'Reality Cores ×2', mult:2, target:'realityCore',
    cost:2e14, trigger:{ type:'building', id:'realityCore', count:50 } },
  { id:'rc5', name:'Omega Point', type:'building', icon:'Ω',
    desc:'Reach the Omega Point — the end of all entropy.',
    effect:'Reality Cores ×4', mult:4, target:'realityCore',
    cost:2e15, trigger:{ type:'building', id:'realityCore', count:100 } },

  /* --- CHRONO SPINDLE UPGRADES --- */
  { id:'cs1', name:'Frozen Second', type:'building', icon:'⏳',
    desc:'Hold a single moment still and harvest it endlessly.',
    effect:'Chrono Spindles ×2', mult:2, target:'chronoSpindle',
    cost:5.5e12, trigger:{ type:'building', id:'chronoSpindle', count:1 } },
  { id:'cs2', name:'Looped Hour', type:'building', icon:'🔁',
    desc:'Wind an hour into an infinite loop of production.',
    effect:'Chrono Spindles ×2', mult:2, target:'chronoSpindle',
    cost:3.3e13, trigger:{ type:'building', id:'chronoSpindle', count:10 } },
  { id:'cs3', name:'Temporal Eddy', type:'building', icon:'🌀',
    desc:'Spin time into eddies that pool aether in their wake.',
    effect:'Chrono Spindles ×2', mult:2, target:'chronoSpindle',
    cost:3e14, trigger:{ type:'building', id:'chronoSpindle', count:25 } },
  { id:'cs4', name:'Causality Bypass', type:'building', icon:'⏩',
    desc:'Skip the cause and keep only the effect.',
    effect:'Chrono Spindles ×2', mult:2, target:'chronoSpindle',
    cost:3e15, trigger:{ type:'building', id:'chronoSpindle', count:50 } },
  { id:'cs5', name:'Eternal Now', type:'building', icon:'♾️',
    desc:'Collapse all of time into a single eternal instant.',
    effect:'Chrono Spindles ×4', mult:4, target:'chronoSpindle',
    cost:3e16, trigger:{ type:'building', id:'chronoSpindle', count:100 } },

  /* --- ASTRAL WEAVE UPGRADES --- */
  { id:'aw1', name:'Taut Threads', type:'building', icon:'🧵',
    desc:'Tighten the fate-strands so none of the aether slips through.',
    effect:'Astral Weaves ×2', mult:2, target:'astralWeave',
    cost:8e13, trigger:{ type:'building', id:'astralWeave', count:1 } },
  { id:'aw2', name:'Golden Loom', type:'building', icon:'🪡',
    desc:'Re-thread the loom with strands of pure possibility.',
    effect:'Astral Weaves ×2', mult:2, target:'astralWeave',
    cost:4.8e14, trigger:{ type:'building', id:'astralWeave', count:10 } },
  { id:'aw3', name:'Knot of Fortune', type:'building', icon:'🎀',
    desc:'Tie fortune into the weave for compounding luck.',
    effect:'Astral Weaves ×2', mult:2, target:'astralWeave',
    cost:4.3e15, trigger:{ type:'building', id:'astralWeave', count:25 } },
  { id:'aw4', name:'Tapestry of Worlds', type:'building', icon:'🗺️',
    desc:'Weave entire worlds into a single boundless cloth.',
    effect:'Astral Weaves ×2', mult:2, target:'astralWeave',
    cost:4.3e16, trigger:{ type:'building', id:'astralWeave', count:50 } },
  { id:'aw5', name:'Loom of Destiny', type:'building', icon:'🌹',
    desc:'Command destiny itself to spin in your favour.',
    effect:'Astral Weaves ×4', mult:4, target:'astralWeave',
    cost:4.3e17, trigger:{ type:'building', id:'astralWeave', count:100 } },

  /* --- QUANTUM SINGULARITY UPGRADES --- */
  { id:'qs1', name:'Hawking Bleed', type:'building', icon:'🕳️',
    desc:'Tune the horizon to bleed energy faster than it falls in.',
    effect:'Quantum Singularities ×2', mult:2, target:'quantumSingularity',
    cost:1.2e15, trigger:{ type:'building', id:'quantumSingularity', count:1 } },
  { id:'qs2', name:'Accretion Mastery', type:'building', icon:'💠',
    desc:'Shape the accretion disk into a perfect aether furnace.',
    effect:'Quantum Singularities ×2', mult:2, target:'quantumSingularity',
    cost:7.2e15, trigger:{ type:'building', id:'quantumSingularity', count:10 } },
  { id:'qs3', name:'Spaghettified Yield', type:'building', icon:'🍝',
    desc:'Stretch infalling matter into pure streams of power.',
    effect:'Quantum Singularities ×2', mult:2, target:'quantumSingularity',
    cost:6.5e16, trigger:{ type:'building', id:'quantumSingularity', count:25 } },
  { id:'qs4', name:'Entangled Cores', type:'building', icon:'🔗',
    desc:'Entangle every singularity so each amplifies the rest.',
    effect:'Quantum Singularities ×2', mult:2, target:'quantumSingularity',
    cost:6.5e17, trigger:{ type:'building', id:'quantumSingularity', count:50 } },
  { id:'qs5', name:'White Hole Inversion', type:'building', icon:'⚪',
    desc:'Invert a singularity into an endless fountain of aether.',
    effect:'Quantum Singularities ×4', mult:4, target:'quantumSingularity',
    cost:6.5e18, trigger:{ type:'building', id:'quantumSingularity', count:100 } },

  /* --- EMPYREAN THRONE UPGRADES --- */
  { id:'et1', name:'Divine Mandate', type:'building', icon:'👑',
    desc:'Issue a decree that aether shall flow more freely.',
    effect:'Empyrean Thrones ×2', mult:2, target:'empyreanThrone',
    cost:1.8e16, trigger:{ type:'building', id:'empyreanThrone', count:1 } },
  { id:'et2', name:'Gilded Reign', type:'building', icon:'🏛️',
    desc:'Plate the throne in starlight to magnify its authority.',
    effect:'Empyrean Thrones ×2', mult:2, target:'empyreanThrone',
    cost:1.08e17, trigger:{ type:'building', id:'empyreanThrone', count:10 } },
  { id:'et3', name:'Choir of Seraphs', type:'building', icon:'🎺',
    desc:'A choir sings the throne\'s power into greater being.',
    effect:'Empyrean Thrones ×2', mult:2, target:'empyreanThrone',
    cost:9.7e17, trigger:{ type:'building', id:'empyreanThrone', count:25 } },
  { id:'et4', name:'Crown of Eternity', type:'building', icon:'💛',
    desc:'Forge an undying crown that rules across all ages.',
    effect:'Empyrean Thrones ×2', mult:2, target:'empyreanThrone',
    cost:9.7e18, trigger:{ type:'building', id:'empyreanThrone', count:50 } },
  { id:'et5', name:'Ascended Dominion', type:'building', icon:'🌅',
    desc:'Ascend to dominion over creation itself.',
    effect:'Empyrean Thrones ×4', mult:4, target:'empyreanThrone',
    cost:9.7e19, trigger:{ type:'building', id:'empyreanThrone', count:100 } },

  /* --- GENESIS ENGINE UPGRADES --- */
  { id:'ge1', name:'First Spark', type:'building', icon:'🌱',
    desc:'Ignite the spark that begins a thousand new worlds.',
    effect:'Genesis Engines ×2', mult:2, target:'genesisEngine',
    cost:2.7e17, trigger:{ type:'building', id:'genesisEngine', count:1 } },
  { id:'ge2', name:'Primordial Soup', type:'building', icon:'🧬',
    desc:'Brew the raw ingredients of reality for richer yield.',
    effect:'Genesis Engines ×2', mult:2, target:'genesisEngine',
    cost:1.6e18, trigger:{ type:'building', id:'genesisEngine', count:10 } },
  { id:'ge3', name:'Cosmic Inflation', type:'building', icon:'🎈',
    desc:'Inflate each new universe to siphon exponentially more aether.',
    effect:'Genesis Engines ×2', mult:2, target:'genesisEngine',
    cost:1.5e19, trigger:{ type:'building', id:'genesisEngine', count:25 } },
  { id:'ge4', name:'Multiverse Foundry', type:'building', icon:'🏭',
    desc:'Run the engine as a foundry stamping out endless cosmoses.',
    effect:'Genesis Engines ×2', mult:2, target:'genesisEngine',
    cost:1.5e20, trigger:{ type:'building', id:'genesisEngine', count:50 } },
  { id:'ge5', name:'Let There Be', type:'building', icon:'☀️',
    desc:'Speak creation into being with a single boundless word.',
    effect:'Genesis Engines ×4', mult:4, target:'genesisEngine',
    cost:1.5e21, trigger:{ type:'building', id:'genesisEngine', count:100 } },

  /* --- HIGH-TIER GLOBAL UPGRADES --- */
  { id:'gu7', name:'Temporal Convergence', type:'global', icon:'⏱️',
    desc:'All eras of your forge produce at once.',
    effect:'All production ×2.5', mult:2.5, target:'global',
    cost:5e20, trigger:{ type:'aether', amount:1e21 } },
  { id:'gu8', name:'Genesis Resonance', type:'global', icon:'🌅',
    desc:'Every structure echoes the moment of creation.',
    effect:'All production ×3', mult:3, target:'global',
    cost:5e23, trigger:{ type:'aether', amount:1e24 } },

  /* --- HIGH-TIER CLICK UPGRADES --- */
  { id:'cu8', name:'Chrono Strike', type:'click', icon:'⏳',
    desc:'Each strike lands across a thousand stilled moments.',
    effect:'Click power ×15', mult:15, target:'click',
    cost:1e12, trigger:{ type:'aether', amount:1e12 } },
  { id:'cu9', name:'Genesis Touch', type:'click', icon:'🌟',
    desc:'Your touch ignites whole universes of energy.',
    effect:'Click power ×25', mult:25, target:'click',
    cost:1e17, trigger:{ type:'aether', amount:1e17 } },

  /* --- SYNERGY UPGRADES (scale with how many distinct buildings you own) --- */
  { id:'syn1', name:'Convergent Realm', type:'synergy', icon:'🕸️',
    desc:'A diverse forge resonates as a single living system.',
    effect:'+2% all production per distinct building owned', per:0.02, target:'synergy',
    cost:1e9, trigger:{ type:'aether', amount:1e9 } },
  { id:'syn2', name:'Unified Field', type:'synergy', icon:'🧩',
    desc:'Bind every structure type into one unified aetheric field.',
    effect:'+4% all production per distinct building owned', per:0.04, target:'synergy',
    cost:1e15, trigger:{ type:'aether', amount:1e15 } },
  { id:'syn3', name:'Grand Design', type:'synergy', icon:'🛐',
    desc:'The whole realm becomes greater than the sum of its parts.',
    effect:'+8% all production per distinct building owned', per:0.08, target:'synergy',
    cost:1e22, trigger:{ type:'aether', amount:1e22 } }
];

/* ===== SKILLS ===== */
/* Each branch has 6 tiers, each tier is one skill node */
const SKILLS = {
  forge: {
    name: 'Forgemaster', icon: '🔨', color: '#ef4444',
    desc: 'Master the art of clicking — every strike counts.',
    nodes: [
      { id:'f1', name:'Arcane Touch', icon:'👆', cost:1,
        desc:'Your finger resonates with aetheric energy.', effect:'+20% click power.' },
      { id:'f2', name:'Focused Strike', icon:'🎯', cost:2,
        desc:'Strike with precision for greater yield.', effect:'+40% click power.' },
      { id:'f3', name:'Critical Aether', icon:'💥', cost:3,
        desc:'Rare critical strikes erupt with void energy.',
        effect:'5% chance to deal 5× click damage.' },
      { id:'f4', name:'Rapid Cadence', icon:'⚡', cost:5,
        desc:'Blinding speed multiplies your total output.', effect:'+80% click power.' },
      { id:'f5', name:'Master Striker', icon:'👊', cost:8,
        desc:'Critical chance doubled, critical power tripled.',
        effect:'Crit chance 10%, crit mult 8×.' },
      { id:'f6', name:'Forge Transcendence', icon:'🌟', cost:15,
        desc:'Clicks generate a fraction of passive production.',
        effect:'Click power = max(base, 2% of CPS).' }
    ]
  },
  arch: {
    name: 'Architect', icon: '🏗️', color: '#10b981',
    desc: 'Build smarter, produce more.',
    nodes: [
      { id:'a1', name:'Foundation Mastery', icon:'🧱', cost:1,
        desc:'Better foundations reduce structural costs.', effect:'Buildings −5% cost.' },
      { id:'a2', name:'Blueprint Study', icon:'📐', cost:2,
        desc:'Study ancient blueprints for deeper efficiency.', effect:'Buildings −10% cost.' },
      { id:'a3', name:'Resonant Structures', icon:'🔊', cost:3,
        desc:'Buildings tuned to the aetheric field produce more.',
        effect:'+10% CPS from all buildings.' },
      { id:'a4', name:'Mass Production', icon:'🏭', cost:5,
        desc:'Each 10 buildings of a type adds a global bonus.',
        effect:'+0.5% global CPS per 10 of any building.' },
      { id:'a5', name:'Living Architecture', icon:'🌿', cost:8,
        desc:'Buildings slowly adapt and self-upgrade over time.',
        effect:'Buildings gain +1% CPS every 60s, stacking.' },
      { id:'a6', name:'Grand Architect', icon:'🏰', cost:15,
        desc:'Mastery of all structural arts.',
        effect:'Buildings −20% cost, +25% CPS.' }
    ]
  },
  alch: {
    name: 'Alchemist', icon: '⚗️', color: '#06b6d4',
    desc: 'Transmute, refine, and amplify all aetheric output.',
    nodes: [
      { id:'al1', name:'Aether Mastery', icon:'🔮', cost:1,
        desc:'Refine aether extraction for higher purity.', effect:'+5% global CPS.' },
      { id:'al2', name:'Crystal Synthesis', icon:'💎', cost:2,
        desc:'Every 1K/s in CPS adds 0.1 to click power.', effect:'Click +0.1 per 1K CPS.' },
      { id:'al3', name:'Elemental Fusion', icon:'🌊', cost:3,
        desc:'Fuse elemental energies for a multiplicative boost.',
        effect:'+15% global CPS.' },
      { id:'al4', name:'Grand Synthesis', icon:'🧪', cost:5,
        desc:'All production processes become more efficient.',
        effect:'+25% global CPS.' },
      { id:'al5', name:"Philosopher's Stone", icon:'🏺', cost:8,
        desc:'Rare moments of perfect synthesis.',
        effect:'5% chance each tick to double production for 5s.' },
      { id:'al6', name:'Grand Alchemist', icon:'✨', cost:15,
        desc:'The pinnacle of alchemical mastery.',
        effect:'+40% global CPS, +50% click power.' }
    ]
  },
  void: {
    name: 'Void Walker', icon: '🌑', color: '#7c3aed',
    desc: 'Embrace the void to master rebirth and prestige.',
    nodes: [
      { id:'v1', name:'Void Initiate', icon:'👁️', cost:1,
        desc:'First steps into the void reveal its potential.',
        effect:'+10% void shard gain on rebirth.' },
      { id:'v2', name:'Shard Mastery', icon:'🔷', cost:2,
        desc:'Greater mastery extracts more shards from rebirths.',
        effect:'+25% void shard gain.' },
      { id:'v3', name:'Void Memory', icon:'🧠', cost:3,
        desc:'The void preserves a fraction of your knowledge.',
        effect:'Keep 1 level in each skill after rebirth.' },
      { id:'v4', name:'Soul Tether', icon:'🔗', cost:5,
        desc:'Your soul anchors to progress across rebirths.',
        effect:'Keep 50% of skill points through rebirth.' },
      { id:'v5', name:'Void Sovereign', icon:'👑', cost:8,
        desc:'Sovereignty over the void multiplies all shard gains.',
        effect:'+50% void shard gain, start with 100 aether.' },
      { id:'v6', name:'Eternal Echo', icon:'♾️', cost:15,
        desc:'Your echo resonates eternally through all rebirths.',
        effect:'Keep ALL skills and skill points through rebirths.' }
    ]
  },
  cosmic: {
    name: 'Cosmic Sage', icon: '🌌', color: '#f59e0b',
    desc: 'Unlock the deepest mysteries of the universe.',
    nodes: [
      { id:'c1', name:'Cosmic Awareness', icon:'👀', cost:1,
        desc:'Awareness of cosmic forces unlocks subtle bonuses.',
        effect:'+5% to all prestige bonuses.' },
      { id:'c2', name:'Stellar Harmony', icon:'⭐', cost:2,
        desc:'Your production scales with time spent in this run.',
        effect:'+0.1% CPS per minute played (this run), max 50%.' },
      { id:'c3', name:'Dimensional Pocket', icon:'🌀', cost:3,
        desc:'The cosmos keeps producing even while you are away.',
        effect:'50% offline production rate.' },
      { id:'c4', name:'Reality Ripple', icon:'🌊', cost:5,
        desc:'Your actions ripple through reality, triggering rare events.',
        effect:'Double the frequency of lucky production events.' },
      { id:'c5', name:'Cosmic Mastery', icon:'🔭', cost:8,
        desc:'Full mastery of cosmic forces.',
        effect:'+15% all production, unlock Cosmic tier in Prestige.' },
      { id:'c6', name:'Infinite Potential', icon:'∞', cost:15,
        desc:'Your potential becomes truly infinite.',
        effect:'+10% applied to ALL active multipliers stacked.' }
    ]
  }
};

/* ===== ACHIEVEMENTS ===== */
const ACHIEVEMENTS = [
  /* Production milestones */
  { id:'p1', name:'First Spark', icon:'⚡', desc:'Generate 1 Aether total.',
    trigger:{ type:'totalAether', amount:1 } },
  { id:'p2', name:'Kindled Flame', icon:'🔥', desc:'Generate 1,000 Aether total.',
    trigger:{ type:'totalAether', amount:1000 }, reward:{ sp:1 } },
  { id:'p3', name:'Aether Apprentice', icon:'🌟', desc:'Generate 100K Aether total.',
    trigger:{ type:'totalAether', amount:1e5 }, reward:{ sp:1 } },
  { id:'p4', name:'Aether Adept', icon:'💫', desc:'Generate 10M Aether total.',
    trigger:{ type:'totalAether', amount:1e7 }, reward:{ sp:1 } },
  { id:'p5', name:'Aether Master', icon:'✨', desc:'Generate 1B Aether total.',
    trigger:{ type:'totalAether', amount:1e9 }, reward:{ sp:2 } },
  { id:'p6', name:'Aether Lord', icon:'🔮', desc:'Generate 100B Aether total.',
    trigger:{ type:'totalAether', amount:1e11 }, reward:{ sp:2 } },
  { id:'p7', name:'Aether Sovereign', icon:'👑', desc:'Generate 10T Aether total.',
    trigger:{ type:'totalAether', amount:1e13 }, reward:{ sp:3 } },
  { id:'p8', name:'Void-Touched', icon:'🌑', desc:'Generate 1 Qa Aether total.',
    trigger:{ type:'totalAether', amount:1e15 }, reward:{ sp:3 } },
  { id:'p9', name:'Cosmic Forger', icon:'🌌', desc:'Generate 100 Qa Aether total.',
    trigger:{ type:'totalAether', amount:1e17 }, reward:{ sp:5 } },
  { id:'p10', name:'Reality Weaver', icon:'🌀', desc:'Generate 10 Qi Aether total.',
    trigger:{ type:'totalAether', amount:1e19 }, reward:{ sp:5 } },

  /* CPS milestones */
  { id:'r1', name:'First Trickle', icon:'💧', desc:'Reach 1 Aether/s.',
    trigger:{ type:'cps', amount:1 } },
  { id:'r2', name:'Steady Flow', icon:'🌊', desc:'Reach 100 Aether/s.',
    trigger:{ type:'cps', amount:100 }, reward:{ sp:1 } },
  { id:'r3', name:'Rushing Torrent', icon:'⚡', desc:'Reach 10K Aether/s.',
    trigger:{ type:'cps', amount:10000 }, reward:{ sp:1 } },
  { id:'r4', name:'Arcane Deluge', icon:'🌪️', desc:'Reach 1M Aether/s.',
    trigger:{ type:'cps', amount:1e6 }, reward:{ sp:2 } },
  { id:'r5', name:'Cosmic Flood', icon:'🌌', desc:'Reach 1B Aether/s.',
    trigger:{ type:'cps', amount:1e9 }, reward:{ sp:3 } },

  /* Click milestones */
  { id:'cl1', name:'First Forge', icon:'🔨', desc:'Click 1 time.',
    trigger:{ type:'clicks', count:1 } },
  { id:'cl2', name:'Eager Forger', icon:'🤜', desc:'Click 100 times.',
    trigger:{ type:'clicks', count:100 } },
  { id:'cl3', name:'Dedicated Forger', icon:'💪', desc:'Click 1,000 times.',
    trigger:{ type:'clicks', count:1000 }, reward:{ sp:1 } },
  { id:'cl4', name:'Aether Smith', icon:'⚒️', desc:'Click 10,000 times.',
    trigger:{ type:'clicks', count:10000 }, reward:{ sp:1 } },
  { id:'cl5', name:'Master Clicker', icon:'🌟', desc:'Click 100,000 times.',
    trigger:{ type:'clicks', count:100000 }, reward:{ sp:2 } },
  { id:'cl6', name:'Click Ascendant', icon:'🚀', desc:'Click 1 million times.',
    trigger:{ type:'clicks', count:1e6 }, reward:{ sp:3 } },
  { id:'cl7', name:'Beyond Human', icon:'👾', desc:'Click 10 million times.',
    trigger:{ type:'clicks', count:1e7 }, reward:{ sp:5 } },

  /* Building: Aether Crystal */
  { id:'b_ac1', name:'Crystal Collector', icon:'💠', desc:'Own 1 Aether Crystal.',
    trigger:{ type:'building', id:'aetherCrystal', count:1 } },
  { id:'b_ac2', name:'Crystal Cache', icon:'🔷', desc:'Own 10 Aether Crystals.',
    trigger:{ type:'building', id:'aetherCrystal', count:10 }, reward:{ sp:1 } },
  { id:'b_ac3', name:'Crystal Hoard', icon:'💎', desc:'Own 25 Aether Crystals.',
    trigger:{ type:'building', id:'aetherCrystal', count:25 }, reward:{ sp:1 } },
  { id:'b_ac4', name:'Crystal Empire', icon:'✨', desc:'Own 50 Aether Crystals.',
    trigger:{ type:'building', id:'aetherCrystal', count:50 }, reward:{ sp:2 } },

  /* Building: Mana Vent */
  { id:'b_mv1', name:'Vent Opener', icon:'🌊', desc:'Own 1 Mana Vent.',
    trigger:{ type:'building', id:'manaVent', count:1 } },
  { id:'b_mv2', name:'Vent Network', icon:'🌀', desc:'Own 10 Mana Vents.',
    trigger:{ type:'building', id:'manaVent', count:10 }, reward:{ sp:1 } },
  { id:'b_mv3', name:'Vent Grid', icon:'⚡', desc:'Own 25 Mana Vents.',
    trigger:{ type:'building', id:'manaVent', count:25 }, reward:{ sp:1 } },
  { id:'b_mv4', name:'Vent Dominion', icon:'🌍', desc:'Own 50 Mana Vents.',
    trigger:{ type:'building', id:'manaVent', count:50 }, reward:{ sp:2 } },

  /* Building: Crystal Garden */
  { id:'b_cg1', name:'Gardener', icon:'🌱', desc:'Own 1 Crystal Garden.',
    trigger:{ type:'building', id:'crystalGarden', count:1 } },
  { id:'b_cg2', name:'Greenhouse', icon:'🌿', desc:'Own 10 Crystal Gardens.',
    trigger:{ type:'building', id:'crystalGarden', count:10 }, reward:{ sp:1 } },
  { id:'b_cg3', name:'Crystal Arboretum', icon:'🌳', desc:'Own 25 Crystal Gardens.',
    trigger:{ type:'building', id:'crystalGarden', count:25 }, reward:{ sp:1 } },
  { id:'b_cg4', name:'Endless Garden', icon:'🌺', desc:'Own 50 Crystal Gardens.',
    trigger:{ type:'building', id:'crystalGarden', count:50 }, reward:{ sp:2 } },

  /* Building: Runic Forge */
  { id:'b_rf1', name:'Novice Smith', icon:'🔧', desc:'Own 1 Runic Forge.',
    trigger:{ type:'building', id:'runicForge', count:1 } },
  { id:'b_rf2', name:'Rune Scholar', icon:'📜', desc:'Own 10 Runic Forges.',
    trigger:{ type:'building', id:'runicForge', count:10 }, reward:{ sp:1 } },
  { id:'b_rf3', name:'Rune Master', icon:'🗡️', desc:'Own 25 Runic Forges.',
    trigger:{ type:'building', id:'runicForge', count:25 }, reward:{ sp:1 } },
  { id:'b_rf4', name:'Forge Lord', icon:'⚔️', desc:'Own 50 Runic Forges.',
    trigger:{ type:'building', id:'runicForge', count:50 }, reward:{ sp:2 } },

  /* Building: Arcane Spire */
  { id:'b_as1', name:'Spire Builder', icon:'🗼', desc:'Own 1 Arcane Spire.',
    trigger:{ type:'building', id:'arcaneSpire', count:1 } },
  { id:'b_as2', name:'Tower District', icon:'🏙️', desc:'Own 10 Arcane Spires.',
    trigger:{ type:'building', id:'arcaneSpire', count:10 }, reward:{ sp:1 } },
  { id:'b_as3', name:'Spire Citadel', icon:'🏯', desc:'Own 25 Arcane Spires.',
    trigger:{ type:'building', id:'arcaneSpire', count:25 }, reward:{ sp:1 } },
  { id:'b_as4', name:'Spire Kingdom', icon:'🏰', desc:'Own 50 Arcane Spires.',
    trigger:{ type:'building', id:'arcaneSpire', count:50 }, reward:{ sp:2 } },

  /* Building: Void Siphon */
  { id:'b_vs1', name:'Void Tapper', icon:'🕳️', desc:'Own 1 Void Siphon.',
    trigger:{ type:'building', id:'voidSiphon', count:1 } },
  { id:'b_vs2', name:'Void Network', icon:'🌑', desc:'Own 10 Void Siphons.',
    trigger:{ type:'building', id:'voidSiphon', count:10 }, reward:{ sp:1 } },
  { id:'b_vs3', name:'Void Grid', icon:'🔲', desc:'Own 25 Void Siphons.',
    trigger:{ type:'building', id:'voidSiphon', count:25 }, reward:{ sp:1 } },
  { id:'b_vs4', name:'Void Empire', icon:'♾️', desc:'Own 50 Void Siphons.',
    trigger:{ type:'building', id:'voidSiphon', count:50 }, reward:{ sp:2 } },

  /* Building: Dragon Hearth */
  { id:'b_dh1', name:"Dragon Tamer", icon:'🐉', desc:"Own 1 Dragon's Hearth.",
    trigger:{ type:'building', id:'dragonHearth', count:1 } },
  { id:'b_dh2', name:'Dragon Den', icon:'🔥', desc:"Own 10 Dragon's Hearths.",
    trigger:{ type:'building', id:'dragonHearth', count:10 }, reward:{ sp:1 } },
  { id:'b_dh3', name:'Dragonholt', icon:'🏔️', desc:"Own 25 Dragon's Hearths.",
    trigger:{ type:'building', id:'dragonHearth', count:25 }, reward:{ sp:1 } },
  { id:'b_dh4', name:'Dragon Overlord', icon:'👑', desc:"Own 50 Dragon's Hearths.",
    trigger:{ type:'building', id:'dragonHearth', count:50 }, reward:{ sp:2 } },

  /* Building: Stellar Nexus */
  { id:'b_sn1', name:'Star Gazer', icon:'⭐', desc:'Own 1 Stellar Nexus.',
    trigger:{ type:'building', id:'stellarNexus', count:1 } },
  { id:'b_sn2', name:'Constellation', icon:'🌠', desc:'Own 10 Stellar Nexuses.',
    trigger:{ type:'building', id:'stellarNexus', count:10 }, reward:{ sp:1 } },
  { id:'b_sn3', name:'Galaxy Forge', icon:'🌌', desc:'Own 25 Stellar Nexuses.',
    trigger:{ type:'building', id:'stellarNexus', count:25 }, reward:{ sp:2 } },
  { id:'b_sn4', name:'Universe Harvester', icon:'🌀', desc:'Own 50 Stellar Nexuses.',
    trigger:{ type:'building', id:'stellarNexus', count:50 }, reward:{ sp:3 } },

  /* Building: Dimensional Rift */
  { id:'b_dr1', name:'Rift Opener', icon:'🌀', desc:'Own 1 Dimensional Rift.',
    trigger:{ type:'building', id:'dimensionalRift', count:1 } },
  { id:'b_dr2', name:'Multiverse Tap', icon:'🔀', desc:'Own 10 Dimensional Rifts.',
    trigger:{ type:'building', id:'dimensionalRift', count:10 }, reward:{ sp:2 } },
  { id:'b_dr3', name:'Omni Harvester', icon:'⚡', desc:'Own 25 Dimensional Rifts.',
    trigger:{ type:'building', id:'dimensionalRift', count:25 }, reward:{ sp:3 } },

  /* Building: Reality Core */
  { id:'b_rc1', name:'Reality Holder', icon:'⚛️', desc:'Own 1 Reality Core.',
    trigger:{ type:'building', id:'realityCore', count:1 } },
  { id:'b_rc2', name:'Reality Matrix', icon:'🔬', desc:'Own 10 Reality Cores.',
    trigger:{ type:'building', id:'realityCore', count:10 }, reward:{ sp:2 } },
  { id:'b_rc3', name:'God of Reality', icon:'🌟', desc:'Own 25 Reality Cores.',
    trigger:{ type:'building', id:'realityCore', count:25 }, reward:{ sp:5 } },

  /* Building: Chrono Spindle */
  { id:'b_cs1', name:'Timekeeper', icon:'⏳', desc:'Own 1 Chrono Spindle.',
    trigger:{ type:'building', id:'chronoSpindle', count:1 } },
  { id:'b_cs2', name:'Hourbinder', icon:'⏱️', desc:'Own 10 Chrono Spindles.',
    trigger:{ type:'building', id:'chronoSpindle', count:10 }, reward:{ sp:2 } },
  { id:'b_cs3', name:'Eternity Weaver', icon:'♾️', desc:'Own 50 Chrono Spindles.',
    trigger:{ type:'building', id:'chronoSpindle', count:50 }, reward:{ sp:3 } },

  /* Building: Astral Weave */
  { id:'b_aw1', name:'Fate Spinner', icon:'🧵', desc:'Own 1 Astral Weave.',
    trigger:{ type:'building', id:'astralWeave', count:1 } },
  { id:'b_aw2', name:'Loom Keeper', icon:'🪡', desc:'Own 10 Astral Weaves.',
    trigger:{ type:'building', id:'astralWeave', count:10 }, reward:{ sp:2 } },
  { id:'b_aw3', name:'Destiny Tailor', icon:'🌹', desc:'Own 50 Astral Weaves.',
    trigger:{ type:'building', id:'astralWeave', count:50 }, reward:{ sp:3 } },

  /* Building: Quantum Singularity */
  { id:'b_qs1', name:'Event Horizon', icon:'🕳️', desc:'Own 1 Quantum Singularity.',
    trigger:{ type:'building', id:'quantumSingularity', count:1 } },
  { id:'b_qs2', name:'Singularity Cluster', icon:'⚫', desc:'Own 10 Quantum Singularities.',
    trigger:{ type:'building', id:'quantumSingularity', count:10 }, reward:{ sp:3 } },
  { id:'b_qs3', name:'Black Hole Sovereign', icon:'🌀', desc:'Own 50 Quantum Singularities.',
    trigger:{ type:'building', id:'quantumSingularity', count:50 }, reward:{ sp:4 } },

  /* Building: Empyrean Throne */
  { id:'b_et1', name:'Throne Claimant', icon:'👑', desc:'Own 1 Empyrean Throne.',
    trigger:{ type:'building', id:'empyreanThrone', count:1 } },
  { id:'b_et2', name:'Divine Court', icon:'🏛️', desc:'Own 10 Empyrean Thrones.',
    trigger:{ type:'building', id:'empyreanThrone', count:10 }, reward:{ sp:3 } },
  { id:'b_et3', name:'God-Emperor', icon:'🌅', desc:'Own 50 Empyrean Thrones.',
    trigger:{ type:'building', id:'empyreanThrone', count:50 }, reward:{ sp:5 } },

  /* Building: Genesis Engine */
  { id:'b_ge1', name:'World-Smith', icon:'🌱', desc:'Own 1 Genesis Engine.',
    trigger:{ type:'building', id:'genesisEngine', count:1 } },
  { id:'b_ge2', name:'Universe Factory', icon:'🏭', desc:'Own 10 Genesis Engines.',
    trigger:{ type:'building', id:'genesisEngine', count:10 }, reward:{ sp:4 } },
  { id:'b_ge3', name:'The Creator', icon:'☀️', desc:'Own 50 Genesis Engines.',
    trigger:{ type:'building', id:'genesisEngine', count:50 }, reward:{ sp:6 } },

  /* Late-game production / mastery */
  { id:'p11', name:'Sextillionaire', icon:'🌌', desc:'Generate 1 Sx Aether total.',
    trigger:{ type:'totalAether', amount:1e21 }, reward:{ sp:6 } },
  { id:'p12', name:'Beyond Infinity', icon:'∞', desc:'Generate 1 Oc Aether total.',
    trigger:{ type:'totalAether', amount:1e27 }, reward:{ sp:8 } },
  { id:'r6', name:'Aether Singularity', icon:'🕳️', desc:'Reach 1T Aether/s.',
    trigger:{ type:'cps', amount:1e12 }, reward:{ sp:4 } },
  { id:'r7', name:'Reality Overflow', icon:'🌠', desc:'Reach 1Qa Aether/s.',
    trigger:{ type:'cps', amount:1e15 }, reward:{ sp:6 } },
  { id:'sp8', name:'Grand Architect', icon:'🏗️', desc:'Own at least 10 of every building.',
    trigger:{ type:'allBuildings', count:10 }, reward:{ sp:10 } },

  /* Prestige */
  { id:'pr1', name:'First Death', icon:'💀', desc:'Perform your first Rebirth.',
    trigger:{ type:'rebirths', count:1 }, reward:{ sp:3 } },
  { id:'pr2', name:'Seasoned Rebirther', icon:'🔄', desc:'Perform 5 Rebirths.',
    trigger:{ type:'rebirths', count:5 }, reward:{ sp:5 } },
  { id:'pr3', name:'Void Veteran', icon:'🌑', desc:'Perform 10 Rebirths.',
    trigger:{ type:'rebirths', count:10 }, reward:{ sp:8 } },
  { id:'pr4', name:'First Awakening', icon:'🌅', desc:'Perform your first Awakening.',
    trigger:{ type:'awakenings', count:1 }, reward:{ sp:10 } },
  { id:'pr5', name:'Soul Collector', icon:'💎', desc:'Perform 5 Awakenings.',
    trigger:{ type:'awakenings', count:5 }, reward:{ sp:15 } },
  { id:'pr6', name:'Transcended', icon:'✨', desc:'Achieve Transcendence.',
    trigger:{ type:'transcendences', count:1 }, reward:{ sp:20 } },

  /* Skill achievements */
  { id:'sk1', name:'Apprentice', icon:'📚', desc:'Unlock 5 skills.',
    trigger:{ type:'skillsUnlocked', count:5 }, reward:{ sp:2 } },
  { id:'sk2', name:'Scholar', icon:'🎓', desc:'Unlock 15 skills.',
    trigger:{ type:'skillsUnlocked', count:15 }, reward:{ sp:3 } },
  { id:'sk3', name:'Sage', icon:'🔮', desc:'Unlock all 30 skills.',
    trigger:{ type:'skillsUnlocked', count:30 }, reward:{ sp:10 } },

  /* Special */
  { id:'sp1', name:'Lucky Strike', icon:'⚡', desc:'Land a critical click.',
    trigger:{ type:'crits', count:1 } },
  { id:'sp2', name:'Upgrade Hoarder', icon:'📦', desc:'Purchase 30 upgrades.',
    trigger:{ type:'upgradesBought', count:30 }, reward:{ sp:3 } },
  { id:'sp3', name:'Complete Arsenal', icon:'🏆', desc:'Purchase all upgrades.',
    trigger:{ type:'upgradesBought', count:UPGRADES.length }, reward:{ sp:10 } },
  { id:'sp4', name:'Centurion', icon:'💯', desc:'Own 100 of any single building.',
    trigger:{ type:'anyBuildingCount', count:100 }, reward:{ sp:5 } },
  { id:'sp5', name:'Collector', icon:'🎒', desc:'Own at least 1 of every building.',
    trigger:{ type:'allBuildings', count:1 } },
  { id:'sp6', name:'Old Timer', icon:'⏰', desc:'Play for 1 hour total.',
    trigger:{ type:'timePlayed', seconds:3600 }, reward:{ sp:2 } },
  { id:'sp7', name:'Dedication', icon:'🏅', desc:'Play for 24 hours total.',
    trigger:{ type:'timePlayed', seconds:86400 }, reward:{ sp:5 } }
];

/* ===== PRESTIGE DATA ===== */
const VOID_SHOP = [
  { id:'vs_cps1', name:'Aether Infusion I', icon:'🔮', effect:'+10% global CPS',
    cost:1, type:'cps', value:0.10 },
  { id:'vs_cps2', name:'Aether Infusion II', icon:'🌟', effect:'+20% global CPS',
    cost:5, type:'cps', value:0.20 },
  { id:'vs_cps3', name:'Aether Infusion III', icon:'✨', effect:'+40% global CPS',
    cost:25, type:'cps', value:0.40 },
  { id:'vs_click1', name:'Void Strike I', icon:'⚡', effect:'+15% click power',
    cost:2, type:'click', value:0.15 },
  { id:'vs_click2', name:'Void Strike II', icon:'💥', effect:'+35% click power',
    cost:10, type:'click', value:0.35 },
  { id:'vs_discount1', name:'Bargain Architect I', icon:'🏗️', effect:'Buildings −8% cost',
    cost:3, type:'discount', value:0.08 },
  { id:'vs_discount2', name:'Bargain Architect II', icon:'🏰', effect:'Buildings −15% cost',
    cost:15, type:'discount', value:0.15 },
  { id:'vs_start1', name:'Head Start', icon:'🚀', effect:'Start each run with 10 Aether Crystals',
    cost:5, type:'start_crystals', value:10 },
  { id:'vs_start2', name:'Quick Start', icon:'⚡', effect:'Start each run with 5 of first 3 buildings',
    cost:20, type:'start_multi', value:5 },
  { id:'vs_sp1', name:'Void Knowledge', icon:'📚', effect:'Gain +1 Skill Point at each Rebirth',
    cost:20, type:'rebirth_sp', value:1 }
];

const SOUL_SHOP = [
  { id:'ss_cps1', name:'Soul Resonance I', icon:'💙', effect:'+25% global CPS',
    cost:1, type:'cps', value:0.25 },
  { id:'ss_cps2', name:'Soul Resonance II', icon:'💜', effect:'+50% global CPS',
    cost:5, type:'cps', value:0.50 },
  { id:'ss_click1', name:'Soul Strike', icon:'💗', effect:'+50% click power',
    cost:2, type:'click', value:0.50 },
  { id:'ss_discount1', name:'Soul Blueprint', icon:'📋', effect:'Buildings −20% cost',
    cost:3, type:'discount', value:0.20 },
  { id:'ss_multi1', name:'Awakened Potential', icon:'🌅', effect:'×1.5 all CPS',
    cost:10, type:'cps_mult', value:1.5 },
  { id:'ss_multi2', name:'Soul Dominance', icon:'👑', effect:'×2 all CPS',
    cost:30, type:'cps_mult', value:2.0 },
  { id:'ss_sp1', name:'Soul Wisdom', icon:'🧠', effect:'Gain +2 Skill Points at each Awakening',
    cost:20, type:'awakening_sp', value:2 }
];
