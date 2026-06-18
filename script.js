const STORAGE_KEY = 'silly-linguine-skeleton-save';

/* ═══════════════════════════════════════
   RARITY CONFIG
   ═══════════════════════════════════════ */
const rarityConfig = {
  Common:    { weight: 0.40, refund: 8,   color: '#b8a88a', glow: '#d5c6a5', bg1: '#241530', bg2: '#1a1020', label: 'Dust' },
  Uncommon:  { weight: 0.28, refund: 20,  color: '#6ec97a', glow: '#7eca8d', bg1: '#162a1e', bg2: '#0e1c14', label: 'Murmur' },
  Rare:      { weight: 0.18, refund: 50,  color: '#7ea2ed', glow: '#83a7ff', bg1: '#182548', bg2: '#101a38', label: 'Eerie' },
  Epic:      { weight: 0.09, refund: 120, color: '#c084f0', glow: '#b374ea', bg1: '#29173a', bg2: '#1c0f2a', label: 'Specter' },
  Legendary: { weight: 0.05, refund: 300, color: '#f8d85c', glow: '#f0c84e', bg1: '#3a2a0b', bg2: '#2a1e06', label: 'Nightfall' }
};

/* ═══════════════════════════════════════
   CREATE TIERS
   ═══════════════════════════════════════ */
const createTiers = {
  basic:    { name: 'Basic Create',    emoji: 'Bone', cost: 1500,  multiCost: 12500, guaranteed: null,       rateBonus: {} },
  premium:  { name: 'Premium Create',  emoji: '🔮', cost: 5000,  multiCost: 42000, guaranteed: 'Uncommon', rateBonus: { Rare: 0.08, Epic: 0.04 } },
  epic:     { name: 'Epic Create',     emoji: '💀', cost: 25000, multiCost: 200000, guaranteed: 'Rare',     rateBonus: { Epic: 0.12, Legendary: 0.06 } },
  legendary:{ name: 'Legendary Create',emoji: '👑', cost: 100000,multiCost: 850000, guaranteed: 'Epic',     rateBonus: { Legendary: 0.20 } }
};

/* ═══════════════════════════════════════
   50 ICONIC MEME SKELETON VERSIONS
   ═══════════════════════════════════════ */
const charactersMetadata = [
  { id: 1, name: "Sans the Undertale Legend", rarity: "Legendary", description: "Wanna have a bad time? Equipped with a blue hoodie and a glowing blue eye of pure judgment.", clickBoost: 10, cpsBoost: 20 },
  { id: 2, name: "Doot Doot Trumpet Skull", rarity: "Epic", description: "🎺 DOOT DOOT! Spreads calcium and high-frequency auditory annoyance to all within range.", clickBoost: 5, cpsBoost: 12 },
  { id: 3, name: "Skeletor (Live Laugh Lurk)", rarity: "Legendary", description: "MYAH! Distributes terrible life advice, runs away cackling, and absolutely refuses to work.", clickBoost: 12, cpsBoost: 25 },
  { id: 4, name: "Waiting Skeleton Bench", rarity: "Uncommon", description: "Still waiting for OP to deliver. Legend says he's been sitting on this bench since 2012.", clickBoost: 1.5, cpsBoost: 3 },
  { id: 5, name: "Bad to the Bone Riff Master", rarity: "Epic", description: "*Guitar riff plays in the distance* Coolness personified in leather. Do not challenge his vibe.", clickBoost: 6, cpsBoost: 14 },
  { id: 6, name: "GigaChad Skull", rarity: "Legendary", description: "Average calcium enjoyer. Has a chin so sharp it can cut through solid diamond.", clickBoost: 15, cpsBoost: 30 },
  { id: 7, name: "Calcium Milk Chugger", rarity: "Common", description: "Chugs 4 gallons of milk daily. Bones so strong they repel bullets and bad vibes.", clickBoost: 0.5, cpsBoost: 1 },
  { id: 8, name: "Sleep Deprived Programmer", rarity: "Rare", description: "Coding this skeleton simulator at 3 AM. Keeps running on caffeine and pure hope.", clickBoost: 3, cpsBoost: 7 },
  { id: 9, name: "Stonks Skeleton", rarity: "Epic", description: "Invested all his coins in bone futures. Stonks only go UP! 📈", clickBoost: 6.5, cpsBoost: 13 },
  { id: 10, name: "Spin the Wheel Skeleton", rarity: "Rare", description: "Rattle the wheel of fortune! Will you win big or get rattled? High risk, high calcium.", clickBoost: 2.5, cpsBoost: 6 },
  { id: 11, name: "Spooky Scary Dancing Boy", rarity: "Uncommon", description: "Shivers down your spine! Can't stop dancing. Highly contagious rhythm.", clickBoost: 1.2, cpsBoost: 3.5 },
  { id: 12, name: "Among Us Sus Bone", rarity: "Rare", description: "Sus. Just a single bone sticking out of a red spacesuit. Who voted him out?", clickBoost: 2.8, cpsBoost: 6.5 },
  { id: 13, name: "Resting Beach Face", rarity: "Common", description: "Chilling on a beach towel. Doesn't realize he doesn't have skin to tan.", clickBoost: 0.4, cpsBoost: 0.8 },
  { id: 14, name: "He-Man's Nightmare", rarity: "Rare", description: "Dedicated to making He-Man's life a living hell. Extremely loud, extremely purple.", clickBoost: 3.1, cpsBoost: 7.2 },
  { id: 15, name: "My Reaction To That Info", rarity: "Common", description: "💀 My genuine reaction to that information. Completely unbothered, blank stare.", clickBoost: 0.3, cpsBoost: 0.6 },
  { id: 16, name: "No Brainer", rarity: "Common", description: "Literally has no brain. Makes decisions entirely based on coin click rates.", clickBoost: 0.2, cpsBoost: 0.5 },
  { id: 17, name: "Rattle Me Bones!", rarity: "Uncommon", description: "Spin the spinner! Pirate skeleton who lost his treasure in a bet.", clickBoost: 1.6, cpsBoost: 2.8 },
  { id: 18, name: "Goth GF Skeleton", rarity: "Rare", description: "It's not a phase, mom. Listens to skeleton emo bands and collects black eyeliner.", clickBoost: 3.5, cpsBoost: 8 },
  { id: 19, name: "Pumpkin Spice Latte Skelly", rarity: "Uncommon", description: "It's spooky season! Sipping a hot beverage, wearing a comfy scarf. Vibing.", clickBoost: 1.1, cpsBoost: 2.6 },
  { id: 20, name: "Karen Skeleton", rarity: "Rare", description: "Demanding to speak to the Skeleton Manager about the lack of meat on our bones.", clickBoost: 2.9, cpsBoost: 6.8 },
  { id: 21, name: "Minecraft Aimless Archer", rarity: "Common", description: "Has shot 500 arrows and missed every single one. Needs to calibrate his aimbot.", clickBoost: 0.4, cpsBoost: 0.9 },
  { id: 22, name: "Rich Monocle Skelly", rarity: "Epic", description: "Indulges in fine wines and gold plated bones. Pure high-society wealth.", clickBoost: 5.5, cpsBoost: 13.5 },
  { id: 23, name: "Noodle Legs Linguine", rarity: "Common", description: "Legs made of actual linguine pasta. Prone to snapping when walking fast.", clickBoost: 0.3, cpsBoost: 0.7 },
  { id: 24, name: "Gamer 3AM Skeleton", rarity: "Rare", description: "Just one more game! Red Bull running through his empty ribs. Toxic in chat.", clickBoost: 3.2, cpsBoost: 7.5 },
  { id: 25, name: "Doge Skelly (Much Calcium)", rarity: "Rare", description: "Much calcium. Very bone. So rattle. Many spooky. Wow.", clickBoost: 3, cpsBoost: 8 },
  { id: 26, name: "Pepe Skull", rarity: "Rare", description: "Feels bad man. A very rare sad frog-bone hybrid. Cries milk.", clickBoost: 3.3, cpsBoost: 8.2 },
  { id: 27, name: "This Is Fine (Burning)", rarity: "Epic", description: "Everything is completely fine. Sitting in a room engulfed in bright flames.", clickBoost: 7, cpsBoost: 15 },
  { id: 28, name: "Skelly Selfie Star", rarity: "Uncommon", description: "Strike a pose for the gram! #instaspooky", clickBoost: 1, cpsBoost: 2.4 },
  { id: 29, name: "Skelly Dabber", rarity: "Uncommon", description: "Hits a perfect dab every time you click. Absolute peak 2016 comedy.", clickBoost: 1.2, cpsBoost: 2.7 },
  { id: 30, name: "Default Dance King", rarity: "Rare", description: "Loves to default dance on his enemies. You can hear the music from here.", clickBoost: 3, cpsBoost: 7.1 },
  { id: 31, name: "Sans - Crimson Remix", rarity: "Epic", description: "A blood-red variant of the blue-hooded legend. Still wants to give you a bad time.", clickBoost: 6.5, cpsBoost: 14.5 },
  { id: 32, name: "Doot Doot - Azure Remix", rarity: "Rare", description: "A cerulean-shaded trumpet master. The doots echo deeper in this timeline.", clickBoost: 2.8, cpsBoost: 6.4 },
  { id: 33, name: "Skeletor - Abyss Remix", rarity: "Legendary", description: "A void-purple variant of the havoc-wreaking villain. MYAH, but in the dark dimension.", clickBoost: 11, cpsBoost: 24 },
  { id: 34, name: "GigaChad - Neon Remix", rarity: "Legendary", description: "A glowing neon-green variant of the ultimate alpha skull. Even sharper jawline in this universe.", clickBoost: 14, cpsBoost: 28 },
  { id: 35, name: "Riff Master - Solar Remix", rarity: "Epic", description: "A golden-hour variant of the leather-clad guitar god. The riffs hit different at sunset.", clickBoost: 6.2, cpsBoost: 14 },
  { id: 36, name: "Stonks - Gold Remix", rarity: "Legendary", description: "A gilded variant of the bone-market investor. The charts are even more bullish here.", clickBoost: 16, cpsBoost: 35 },
  { id: 37, name: "Waiting Skeleton - Midnight Remix", rarity: "Common", description: "A shadowy night variant of the eternal bench-warmer. Still waiting for OP to deliver.", clickBoost: 0.3, cpsBoost: 0.75 },
  { id: 38, name: "Programmer - Matrix Remix", rarity: "Rare", description: "A green-code variant of the 3 AM coder. The bugs are features in this dimension.", clickBoost: 3.8, cpsBoost: 8.5 },
  { id: 39, name: "Wheel Spinner - Royal Remix", rarity: "Rare", description: "A regal purple-gold variant of the casino skeleton. The house always rattles here.", clickBoost: 3.4, cpsBoost: 7.8 },
  { id: 40, name: "Milk Chugger - Frost Remix", rarity: "Epic", description: "An icy-blue variant of the calcium fiend. Bones so cold they never break.", clickBoost: 8, cpsBoost: 16 },
  { id: 41, name: "Dancing Boy - Prism Remix", rarity: "Uncommon", description: "A rainbow-tinted variant of the groove skeleton. The rhythm is contagious across dimensions.", clickBoost: 1.4, cpsBoost: 3.2 },
  { id: 42, name: "Sus Bone - Void Remix", rarity: "Rare", description: "A deep-space variant of the red-suited impostor. Even more suspicious in the dark.", clickBoost: 3.6, cpsBoost: 8.1 },
  { id: 43, name: "Beach Face - Tidal Remix", rarity: "Epic", description: "An ocean-blue variant of the sunbathing skeleton. The tide waits for no bone.", clickBoost: 5.8, cpsBoost: 12.8 },
  { id: 44, name: "He-Man's Nightmare - Shadow Remix", rarity: "Common", description: "A dark-matter variant of the purple chaos bringer. Twice as loud, half as visible.", clickBoost: 0.5, cpsBoost: 1.2 },
  { id: 45, name: "No Reaction - Ghost Remix", rarity: "Uncommon", description: "A translucent variant of the unbothered skeleton. Literally cannot be bothered by this dimension.", clickBoost: 1.6, cpsBoost: 3.8 },
  { id: 46, name: "No Brainer - Hollow Remix", rarity: "Epic", description: "An empty-skulled variant with even less brain. Somehow makes even better coin decisions.", clickBoost: 7.5, cpsBoost: 17.5 },
  { id: 47, name: "Rattle Me Bones! - Captain's Remix", rarity: "Epic", description: "A crimson-sky variant of the pirate spinner. Lost his treasure but found a whole new sea.", clickBoost: 6.8, cpsBoost: 15.5 },
  { id: 48, name: "Goth GF - Mystic Remix", rarity: "Uncommon", description: "A violet-aura variant of the emo queen. It's not a phase, it's a multiverse.", clickBoost: 1.8, cpsBoost: 4.2 },
  { id: 49, name: "Pumpkin Spice - Ember Remix", rarity: "Uncommon", description: "A warm-glow variant of the autumn sipper. Spooky season is eternal in this timeline.", clickBoost: 1.7, cpsBoost: 4.5 },
  { id: 50, name: "Karen - Manager's Remix", rarity: "Legendary", description: "An elite golden variant of the entitled skeleton. Demands to speak to the MULTIVERSE manager.", clickBoost: 18, cpsBoost: 38 }
];

/* ═══════════════════════════════════════
   STATE
   ═══════════════════════════════════════ */
const state = {
  coins: 0, clicks: 0, clickPower: 1, autoPower: 0,
  charge: 0, chargeRate: 1,
  creates: { basic: 0, premium: 0, epic: 0, legendary: 0 },
  inventory: {},          // { characterId: true }
  selectedSkinId: null,
  showOwnedOnly: false,
  upgradeCosts: { click: 250, auto: 400 },
  musicEnabled: true,
  currentTrack: 'lofi', // default track select
  totalPulls: 0, totalDuplicates: 0,
  
  // Game Menu & Settings options
  autosaveEnabled: true,
  volumeMusic: 0.22,
  volumeSFX: 0.50
};

let characters = [];
let pulling = false;

/* ═══════════════════════════════════════
   DOM REFS (GUARANTEED NO DUPLICATE KEYS)
   ═══════════════════════════════════════ */
const $ = id => document.getElementById(id);
const refs = {
  coinCount:         $('coinCount'),
  clickCount:        $('clickCount'),
  autoCount:         $('autoCount'),
  progressText:      $('progressText'),
  progressFill:      $('progressFill'),
  clickButton:       $('clickButton'),
  messageBanner:     $('messageBanner'),
  inventoryList:     $('inventoryList'),
  createCount:       $('createCount'),
  open1Button:       $('open1Button'),
  open10Button:      $('open10Button'),
  cardGrid:          $('cardGrid'),
  filterOwned:       $('filterOwned'),
  gachaOverlay:      $('gachaOverlay'),
  gachaResults:      $('gachaResults'),
  clickUpgradeCost:  $('clickUpgradeCost'),
  autoUpgradeCost:   $('autoUpgradeCost'),
  musicToggle:       $('musicToggle'),
  trackSelect:       $('trackSelect'),
  
  // Menu references
  settingsOverlay:   $('settingsOverlay'),
  settingsCloseBtn:  $('settingsCloseBtn'),
  settingsButton:    $('settingsButton'),
  menuMusicToggle:   $('menuMusicToggle'),
  volumeMusic:       $('volumeMusic'),
  volumeSFX:         $('volumeSFX'),
  autosaveToggle:    $('autosaveToggle'),
  manualSaveBtn:     $('manualSaveBtn'),
  resetGameBtn:      $('resetGameBtn'),
  saveToast:         $('saveToast'),
  celebrationOverlay: $('celebrationOverlay')
};

/* ═══════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════ */
function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

/* ═══════════════════════════════════════
   BUILD SKELETON COLLECTION (50 Custom Skeletons)
   ═══════════════════════════════════════ */
function buildCharacters() {
  characters = charactersMetadata.map(c => {
    return {
      id: c.id,
      name: c.name,
      rarity: c.rarity,
      description: `${c.rarity} • +${c.clickBoost} click • +${c.cpsBoost} CPS\n${c.description}`,
      clickBoost: c.clickBoost,
      cpsBoost: c.cpsBoost,
      isMeme: true,
      variantSeed: c.id
    };
  });
}

/* ═══════════════════════════════════════════════════════════
   COOL AI-GENERATED SKELETON ART REDIRECTOR
   Returns the path of the beautiful custom AI images based on tier!
   ═══════════════════════════════════════════════════════════ */
function createAvatarDataUrl(character) {
  return `skeleton_${character.id}.png?v=3`;
}

/* ═══════════════════════════
   CHARACTER LOOKUP
   ═══════════════════════════ */
function getCharacterById(id) { return characters.find(c => c.id === id); }

function weightedRandomCharacter(guaranteed, rateBonus) {
  let weights = {};
  for (const r of Object.keys(rarityConfig)) {
    weights[r] = rarityConfig[r].weight + (rateBonus[r] || 0);
  }

  if (guaranteed) {
    const order = ['Common','Uncommon','Rare','Epic','Legendary'];
    const gi = order.indexOf(guaranteed);
    for (let i = 0; i < gi; i++) weights[order[i]] = 0;
  }

  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (const rarity of Object.keys(rarityConfig)) {
    roll -= weights[rarity];
    if (roll <= 0) {
      const pool = characters.filter(c => c.rarity === rarity);
      if (pool.length === 0) continue;
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }
  return characters[0];
}

/* ═══════════════════════════
   SAVE / LOAD
   ═══════════════════════════ */
function saveState() {
  if (window.isResetting) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    const p = JSON.parse(saved);

    ['coins','clicks','clickPower','autoPower','charge','chargeRate'].forEach(k => {
      if (typeof p[k] === 'number' && Number.isFinite(p[k])) state[k] = p[k];
    });
    if (typeof p.upgradeCosts === 'object' && p.upgradeCosts) {
      state.upgradeCosts = Object.assign({}, state.upgradeCosts, p.upgradeCosts);
    }
    if (typeof p.inventory === 'object' && p.inventory) state.inventory = p.inventory;
    if (typeof p.selectedSkinId === 'number') state.selectedSkinId = p.selectedSkinId;
    if (typeof p.showOwnedOnly === 'boolean') state.showOwnedOnly = p.showOwnedOnly;
    if (typeof p.musicEnabled === 'boolean') state.musicEnabled = p.musicEnabled;
    if (typeof p.currentTrack === 'string') state.currentTrack = p.currentTrack;
    if (typeof p.totalPulls === 'number') state.totalPulls = p.totalPulls;
    if (typeof p.totalDuplicates === 'number') state.totalDuplicates = p.totalDuplicates;

    // Load Settings & Options
    if (typeof p.autosaveEnabled === 'boolean') state.autosaveEnabled = p.autosaveEnabled;
    if (typeof p.volumeMusic === 'number') state.volumeMusic = p.volumeMusic;
    if (typeof p.volumeSFX === 'number') state.volumeSFX = p.volumeSFX;

    if (refs.volumeMusic) refs.volumeMusic.value = state.volumeMusic;
    if (refs.volumeSFX) refs.volumeSFX.value = state.volumeSFX;
    if (refs.autosaveToggle) {
      refs.autosaveToggle.textContent = state.autosaveEnabled ? 'On' : 'Off';
      refs.autosaveToggle.classList.toggle('off', !state.autosaveEnabled);
    }
    if (refs.menuMusicToggle) {
      refs.menuMusicToggle.textContent = state.musicEnabled ? 'On' : 'Off';
      refs.menuMusicToggle.classList.toggle('off', !state.musicEnabled);
    }

    if (p.creates !== undefined && p.creates !== null) {
      if (typeof p.creates === 'number') {
        state.creates = { basic: Math.max(0, p.creates), premium: 0, epic: 0, legendary: 0 };
      } else if (typeof p.creates === 'object') {
        state.creates = {
          basic: Math.max(0, parseInt(p.creates.basic) || 0),
          premium: Math.max(0, parseInt(p.creates.premium) || 0),
          epic: Math.max(0, parseInt(p.creates.epic) || 0),
          legendary: Math.max(0, parseInt(p.creates.legendary) || 0)
        };
      }
    } else {
      state.creates = { basic: 0, premium: 0, epic: 0, legendary: 0 };
    }

    if (state.selectedSkinId && !state.inventory[state.selectedSkinId]) state.selectedSkinId = null;
    state.charge = Math.max(0, Math.min(100, state.charge));
    if (!Number.isFinite(state.coins) || state.coins < 0) state.coins = 0;

    if (refs.trackSelect) {
      refs.trackSelect.value = state.currentTrack || 'lofi';
    }

    updateStats();
  } catch (error) {
    console.warn('Save file load failed:', error);
  }
}

/* ═══════════════════════════
   UI UPDATES
   ═══════════════════════════ */
function getTotalCreates() {
  if (!state || !state.creates) return 0;
  const basic = Math.max(0, parseInt(state.creates.basic) || 0);
  const premium = Math.max(0, parseInt(state.creates.premium) || 0);
  const epic = Math.max(0, parseInt(state.creates.epic) || 0);
  const legendary = Math.max(0, parseInt(state.creates.legendary) || 0);
  return basic + premium + epic + legendary;
}

function updateStats() {
  if (refs.coinCount) refs.coinCount.textContent  = Math.floor(state.coins).toLocaleString();
  if (refs.clickCount) refs.clickCount.textContent = Math.floor(state.clicks).toLocaleString();
  if (refs.autoCount) refs.autoCount.textContent  = (state.autoPower + getSkinCpsBoost()).toFixed(1);

  if (refs.progressText) refs.progressText.textContent = `${Math.min(100, Math.max(0, state.charge)).toFixed(0)}%`;
  if (refs.progressFill) refs.progressFill.style.width = `${Math.min(100, Math.max(0, state.charge))}%`;

  const total = getTotalCreates();
  if (refs.createCount) refs.createCount.textContent = `${total} create${total === 1 ? '' : 's'}`;

  if (refs.open1Button)  refs.open1Button.disabled  = total <= 0 || pulling;
  if (refs.open10Button) refs.open10Button.disabled = total <= 0 || pulling;
  if (refs.musicToggle) refs.musicToggle.textContent = state.musicEnabled ? '🎵 Music: On' : '🔇 Music: Off';

  if (refs.clickUpgradeCost) refs.clickUpgradeCost.textContent = state.upgradeCosts.click;
  if (refs.autoUpgradeCost) refs.autoUpgradeCost.textContent  = state.upgradeCosts.auto;

  // Update shop button costs dynamically!
  const basicCost1  = document.querySelector('[data-buy="gacha1"] span');
  const basicCost10 = document.querySelector('[data-buy="gacha10"] span');
  const premCost1   = document.querySelector('[data-buy="premium1"] span');
  const premCost10  = document.querySelector('[data-buy="premium10"] span');
  
  if (basicCost1)  basicCost1.textContent  = createTiers.basic.cost.toLocaleString();
  if (basicCost10) basicCost10.textContent = createTiers.basic.multiCost.toLocaleString();
  if (premCost1)   premCost1.textContent   = createTiers.premium.cost.toLocaleString();
  if (premCost10)  premCost10.textContent  = createTiers.premium.multiCost.toLocaleString();
}

function showMessage(text) {
  if (refs.messageBanner) refs.messageBanner.textContent = text;
}

function spawnFloatingCoin(event, text) {
  const btn  = refs.clickButton;
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const x = (event.clientX || rect.left + rect.width / 2) - rect.left;
  const y = (event.clientY || rect.top + rect.height / 2) - rect.top;
  const el = document.createElement('span');
  el.className = 'floating-coin';
  el.textContent = text;
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  btn.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

/* ═══════════════════════════════════════
   PREMIUM MUSIC PLAYER (LOFI & PIANO & SYNTH)
   ═══════════════════════════════════════ */
let audioContext = null;
let masterGain = null;
let bgAudio = null;
let synthInterval = null;
const ambientNotes = [130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00];

function initAudio() {
  if (audioContext) return;
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioContext.createGain();
    masterGain.gain.value = state.volumeMusic * 0.15;
    masterGain.connect(audioContext.destination);
  } catch (err) {
    console.warn("Web Audio API not supported", err);
  }
}

function stopSynthPads() {
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
  if (window._ambientPads) {
    window._ambientPads.forEach(osc => {
      try { osc.stop(); } catch(e){}
    });
    window._ambientPads = null;
  }
}

function startSynthPads() {
  if (!audioContext) initAudio();
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }

  stopSynthPads();

  try {
    const pad1 = audioContext.createOscillator();
    const pad1Gain = audioContext.createGain();
    pad1.type = 'sine';
    pad1.frequency.value = 130.81; // C3
    pad1Gain.gain.value = 0.08 * state.volumeMusic;
    pad1.connect(pad1Gain);
    pad1Gain.connect(masterGain);
    pad1.start();

    const pad2 = audioContext.createOscillator();
    const pad2Gain = audioContext.createGain();
    pad2.type = 'sine';
    pad2.frequency.value = 196.00; // G3
    pad2Gain.gain.value = 0.06 * state.volumeMusic;
    pad2.connect(pad2Gain);
    pad2Gain.connect(masterGain);
    pad2.start();

    window._ambientPads = [pad1, pad2];

    let noteIndex = 0;
    synthInterval = setInterval(() => {
      if (!state.musicEnabled || !audioContext) return;
      noteIndex = (noteIndex + 1) % ambientNotes.length;
      const t = audioContext.currentTime;
      pad2.frequency.cancelScheduledValues(t);
      pad2.frequency.setTargetAtTime(ambientNotes[noteIndex], t, 2.5);
    }, 6000);
  } catch (e) {
    console.warn("Synth pad init failed", e);
  }
}

function playMusicTrack() {
  initAudio();

  if (state.currentTrack !== 'synth') {
    stopSynthPads();

    let url = '';
    if (state.currentTrack === 'lofi') {
      url = 'https://archive.org/download/royalty-free-music/A%20Warm%20Chill%20Hop%20%28Royalty%20Free%20Music%29.mp3';
    } else if (state.currentTrack === 'piano') {
      url = 'https://archive.org/download/royalty-free-music/Abstract%20Chill%20%28Piano%20Calm%20Background%29.mp3';
    }

    if (!bgAudio) {
      bgAudio = new Audio();
      bgAudio.loop = true;
    }

    if (bgAudio.src !== url) {
      bgAudio.src = url;
    }

    if (state.musicEnabled) {
      bgAudio.volume = state.volumeMusic;
      bgAudio.play().catch(err => {
        console.warn("Audio block/loading", err);
      });
    } else {
      bgAudio.pause();
    }
  } else {
    // Synth Pads
    if (bgAudio) {
      bgAudio.pause();
    }

    if (state.musicEnabled) {
      startSynthPads();
      if (masterGain) masterGain.gain.setTargetAtTime(state.volumeMusic * 0.15, audioContext.currentTime, 1);
    } else {
      stopSynthPads();
    }
  }
  updateStats();
}

function toggleMusic() {
  state.musicEnabled = !state.musicEnabled;
  if (!state.musicEnabled) {
    if (bgAudio) bgAudio.pause();
    stopSynthPads();
  } else {
    playMusicTrack();
  }
  updateStats();
  saveState();
}

/* ═══════════════════════════════════════
   FUNNY MEME SOUND GENERATORS (SFX VOLUME LINKED)
   ═══════════════════════════════════════ */
function playStandardRattle() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  for (let i = 0; i < 3; i++) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150 + Math.random() * 350, t + i * 0.04);
    gain.gain.setValueAtTime(0.06 * vol, t + i * 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.04 + 0.03);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(t + i * 0.04);
    osc.stop(t + i * 0.04 + 0.03);
  }
}

function playDootDoot() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  [0, 0.16].forEach(delay => {
    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(293.66, t + delay); // D note
    osc2.frequency.setValueAtTime(293.66 * 1.5, t + delay); // harmonic
    gain.gain.setValueAtTime(0.06 * vol, t + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.13);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioContext.destination);
    osc1.start(t + delay);
    osc1.stop(t + delay + 0.14);
    osc2.start(t + delay);
    osc2.stop(t + delay + 0.14);
  });
}

function playGuitarRiff() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  const notes = [146.83, 174.61, 196.00, 220.00]; // D, F, G, A power chords
  notes.forEach((freq, idx) => {
    const delay = idx * 0.09;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const dist = audioContext.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t + delay);
    dist.type = 'peaking';
    dist.frequency.value = 600;
    dist.gain.value = 8;
    gain.gain.setValueAtTime(0.05 * vol, t + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.14);
    osc.connect(dist);
    dist.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(t + delay);
    osc.stop(t + delay + 0.16);
  });
}

function playBassDrop() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(130, t);
  osc.frequency.exponentialRampToValueAtTime(45, t + 0.4);
  gain.gain.setValueAtTime(0.12 * vol, t);
  gain.gain.linearRampToValueAtTime(0.001, t + 0.4);
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(t);
  osc.stop(t + 0.4);
}

function playSansSound() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(140, t);
  osc.frequency.linearRampToValueAtTime(550, t + 0.09);
  osc.frequency.linearRampToValueAtTime(60, t + 0.22);
  gain.gain.setValueAtTime(0.035 * vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(t);
  osc.stop(t + 0.3);
}

function playChimeSound() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  const notes = [261.63, 329.63, 392.00, 523.25];
  notes.forEach((freq, idx) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t + idx * 0.05);
    gain.gain.setValueAtTime(0.05 * vol, t + idx * 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.35);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(t + idx * 0.05);
    osc.stop(t + idx * 0.05 + 0.4);
  });
}

function playEpicChimeSound() {
  if (!audioContext) initAudio();
  if (!audioContext) return;
  const t = audioContext.currentTime;
  const vol = state.volumeSFX;
  const notes = [329.63, 392.00, 493.88, 587.33, 783.99];
  notes.forEach((freq, idx) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t + idx * 0.05);
    gain.gain.setValueAtTime(0.06 * vol, t + idx * 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.5);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(t + idx * 0.05);
    osc.stop(t + idx * 0.05 + 0.55);
  });
}

/* Trigger sound depending on equipped skin */
function playEquippedMemeSound() {
  const skin = getEquippedSkin();
  if (!skin) {
    playStandardRattle();
    return;
  }
  const id = skin.id;
  if (id === 1) {
    playSansSound();
  } else if (id === 2 || id === 31) {
    playDootDoot();
  } else if (id === 3 || id === 5 || id === 42 || id === 43) {
    playGuitarRiff();
  } else if (id === 6 || id === 38 || id === 50) {
    playBassDrop();
  } else {
    playStandardRattle();
  }
}

/* ═══════════════════════════
   COIN HELPERS
   ═══════════════════════════ */
function addCoins(amount) { state.coins += amount; if (state.coins < 0) state.coins = 0; }
function spendCoins(amount) { if (state.coins >= amount) { state.coins -= amount; return true; } return false; }

/* ═══════════════════════════
   SKIN SYSTEM
   ═══════════════════════════ */
function getEquippedSkin() { return state.selectedSkinId ? getCharacterById(state.selectedSkinId) : null; }
function getSkinClickBoost() { const s = getEquippedSkin(); return s ? s.clickBoost : 0; }
function getSkinCpsBoost()   { const s = getEquippedSkin(); return s ? s.cpsBoost : 0; }

function getSpookyChargeMultiplier() {
  return 1.0;
}

function updateClickButtonVisual() {
  const selected = getEquippedSkin();
  if (!refs.clickButton) return;
  refs.clickButton.classList.toggle('has-skin', Boolean(selected));
  if (!selected) {
    refs.clickButton.innerHTML = `<span class="button-emote">💀</span><span>Tap the Skeleton</span><span class="button-emote">💀</span>`;
    return;
  }
    const tc  = state.clickPower + selected.clickBoost;
    refs.clickButton.innerHTML = `
    <div class="clicker-skin-preview"><img src="${createAvatarDataUrl(selected)}" alt="${selected.name}"/></div>
    <div class="clicker-button-copy">
      <span class="button-emote">🦴</span><span>Tap ${selected.name}</span><span class="button-emote">🦴</span>
    </div>
    <div class="clicker-skin-buff">${tc}/click • +${selected.cpsBoost} CPS</div>`;
}

function equipSkin(id) {
  const c = getCharacterById(id);
  if (!c || !state.inventory[id]) { showMessage('You don\'t own that skeleton.'); return; }
  state.selectedSkinId = id;
  showMessage(`Equipped ${c.name}. +${c.clickBoost}/click, +${c.cpsBoost} CPS`);
  updateClickButtonVisual();
  renderCards();
  saveState();
  playEquippedMemeSound();
}

/* ═══════════════════════════
   GACHA / PULL SYSTEM
   ═══════════════════════════ */
function doPull(tier) {
  const cfg = createTiers[tier];
  if (!cfg) return null;

  const result = weightedRandomCharacter(cfg.guaranteed, cfg.rateBonus);
  const isNew  = !state.inventory[result.id];

  state.totalPulls++;

  if (isNew) {
    state.inventory[result.id] = true;
    return { character: result, isNew: true, refund: 0 };
  } else {
    const refund = rarityConfig[result.rarity].refund;
    addCoins(refund);
    state.totalDuplicates++;
    return { character: result, isNew: false, refund };
  }
}

function openCreates(tier, count) {
  if (pulling) return;

  const available = Math.max(0, parseInt(state.creates[tier]) || 0);
  const toOpen = Math.min(count, available);
  if (toOpen <= 0) {
    showMessage(`No ${createTiers[tier].name}s available.`);
    return;
  }

  pulling = true;
  state.creates[tier] = Math.max(0, available - toOpen);
  updateStats();
  renderInventory();

  const results = [];
  let highestRarity = 'Common';
  for (let i = 0; i < toOpen; i++) {
    const res = doPull(tier);
    results.push(res);
    const rOrder = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    if (rOrder.indexOf(res.character.rarity) > rOrder.indexOf(highestRarity)) {
      highestRarity = res.character.rarity;
    }
  }

  if (highestRarity === 'Legendary' || highestRarity === 'Epic') {
    playEpicChimeSound();
  } else if (highestRarity === 'Rare') {
    playChimeSound();
  } else {
    playStandardRattle();
  }

  if (highestRarity !== 'Common') {
    triggerCelebration(highestRarity);
  }

  showGachaResults(results, tier);
}

function showGachaResults(results, tier) {
  if (!refs.gachaOverlay) return;
  refs.gachaOverlay.classList.remove('hidden');

  const tierCfg = createTiers[tier];
  let html = `<div class="gacha-results-inner">
    <h2 class="gacha-results-title">${tierCfg.emoji === 'Bone' ? '🦴' : tierCfg.emoji} ${tierCfg.name} — ${results.length} Pull${results.length > 1 ? 's' : ''}</h2>
    <div class="gacha-results-grid">`;

  results.forEach((r) => {
    html += `
      <div class="gacha-result-card rarity-${r.character.rarity.toLowerCase()} ${r.isNew ? 'is-new' : 'is-dupe'}">
        <img src="${createAvatarDataUrl(r.character)}" alt="${r.character.name}" draggable="false"/>
        <span class="gacha-rarity-tag" style="background:${getRarityStyle(r.character.rarity)}">${r.character.rarity}</span>
        <strong>${r.character.name}</strong>
        ${r.isNew ? '<span class="gacha-new-tag">✨ NEW</span>' : `<span class="gacha-dupe-tag">+${r.refund} coins</span>`}
      </div>`;
  });

  const newCount = results.filter(r => r.isNew).length;
  const dupeCount = results.length - newCount;
  const totalRefund = results.reduce((a, r) => a + r.refund, 0);

  html += `</div>
    <div class="gacha-results-summary">
      <span>✨ ${newCount} new</span>
      <span>🔄 ${dupeCount} dupes (+${totalRefund} coins)</span>
    </div>
    <button type="button" class="gacha-close-btn" id="gachaCloseBtn">Continue</button>
  </div>`;

  if (refs.gachaResults) refs.gachaResults.innerHTML = html;

  const closeBtn = $('gachaCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeGachaOverlay);
  }

  renderCards();
  updateStats();
  saveState();
}

function closeGachaOverlay() {
  if (refs.gachaOverlay) refs.gachaOverlay.classList.add('hidden');
  if (refs.gachaResults) refs.gachaResults.innerHTML = '';
  pulling = false;
  updateStats();
  renderInventory();
}

function getRarityStyle(rarity) {
  return {
    Common:    'linear-gradient(90deg, #a79c8c, #d7cfbc)',
    Uncommon:  'linear-gradient(90deg, #72a779, #c7e5c6)',
    Rare:      'linear-gradient(90deg, #6d93d8, #d7e7ff)',
    Epic:      'linear-gradient(90deg, #b678e2, #f4e5ff)',
    Legendary: 'linear-gradient(90deg, #f2c84d, #fff2ad)'
  }[rarity] || 'linear-gradient(90deg, #a79c8c, #d7cfbc)';
}

/* ═══════════════════════════
   RENDER — INVENTORY
   ═══════════════════════════ */
function renderInventory() {
  if (!refs.inventoryList) return;
  refs.inventoryList.innerHTML = '';

  const tiers = [
    { key: 'basic',     ...createTiers.basic },
    { key: 'premium',   ...createTiers.premium },
    { key: 'epic',      ...createTiers.epic },
    { key: 'legendary', ...createTiers.legendary }
  ];

  tiers.forEach(t => {
    const count = parseInt(state.creates[t.key]) || 0;
    const row = document.createElement('div');
    row.className = 'inventory-item create-tier' + (count <= 0 ? ' empty' : '') + ` tier-${t.key}`;
    row.innerHTML = `
      <div class="create-tier-info">
        <span class="create-tier-emoji">${t.emoji === 'Bone' ? '🦴' : t.emoji}</span>
        <div>
          <strong>${t.name}</strong>
          <span class="create-tier-desc">${t.guaranteed ? 'Guaranteed ' + t.guaranteed + '+' : 'Standard rates'}</span>
        </div>
      </div>
      <span class="create-tier-count">${count <= 0 ? '0' : 'x' + count}</span>`;
    refs.inventoryList.appendChild(row);
  });

  const statsRow = document.createElement('div');
  statsRow.className = 'inventory-item inventory-stats';
  statsRow.innerHTML = `
    <span>📊 Total pulls: ${state.totalPulls}</span>
    <span>🔄 Dupes: ${state.totalDuplicates}</span>`;
  refs.inventoryList.appendChild(statsRow);
}

/* ═══════════════════════════
   RENDER — CARD GRID
   ═══════════════════════════ */
function renderCards() {
  if (!refs.cardGrid) return;
  refs.cardGrid.innerHTML = '';
  const list = state.showOwnedOnly
    ? characters.filter(c => state.inventory[c.id])
    : characters;

  // Priority mapping for rarities (Highest tier to Lowest tier)
  const rarityPriority = {
    'Legendary': 1,
    'Epic': 2,
    'Rare': 3,
    'Uncommon': 4,
    'Common': 5
  };

  const sortedList = [...list].sort((a, b) => {
    const priorityA = rarityPriority[a.rarity] || 5;
    const priorityB = rarityPriority[b.rarity] || 5;
    if (priorityA !== priorityB) {
      return priorityA - priorityB; // Highest tier first
    }
    return a.id - b.id; // Sort by ID within the same tier
  });

  sortedList.forEach(c => {
    const card = document.createElement('div');
    card.className = 'character-card';
    const owned = !!state.inventory[c.id];
    if (owned) card.classList.add('owned');
    if (state.selectedSkinId === c.id) card.classList.add('selected-skin');
    card.classList.add('meme-card');

    const isSel = state.selectedSkinId === c.id;

    card.innerHTML = `
      <span class="id-badge">#${c.id}</span>
      <span class="rarity-badge" style="background:${getRarityStyle(c.rarity)}">${c.rarity} ☠️</span>
      <img src="${createAvatarDataUrl(c)}" alt="${c.name}" draggable="false"/>
      <h3>${c.name}</h3>
      <p class="card-buff">+${c.clickBoost} click • +${c.cpsBoost} CPS</p>
      <p class="card-desc">${c.description.split('\n')[1] || c.description}</p>
      ${isSel ? '<p class="skin-indicator">✦ Equipped</p>' : ''}
      <button class="skin-apply-button" data-skin-id="${c.id}" ${owned ? '' : 'disabled'}>
        ${isSel ? 'Equipped' : owned ? 'Equip' : '🔒 Locked'}
      </button>`;
    refs.cardGrid.appendChild(card);
  });
}

/* ═══════════════════════════
   SHOP
   ═══════════════════════════ */
function buyShopItem(type) {
  if (type === 'gacha1') {
    if (spendCoins(createTiers.basic.cost)) {
      state.creates.basic = (parseInt(state.creates.basic) || 0) + 1;
      showMessage(`Bought 1 ${createTiers.basic.name} for ${createTiers.basic.cost} coins.`);
      updateStats(); renderInventory(); saveState();
    } else showMessage(`Need ${createTiers.basic.cost} coins for a ${createTiers.basic.name}.`);
  } else if (type === 'gacha10') {
    if (spendCoins(createTiers.basic.multiCost)) {
      state.creates.basic = (parseInt(state.creates.basic) || 0) + 10;
      showMessage(`Bought 10 ${createTiers.basic.name}s for ${createTiers.basic.multiCost} coins.`);
      updateStats(); renderInventory(); saveState();
    } else showMessage(`Need ${createTiers.basic.multiCost} coins for 10 ${createTiers.basic.name}s.`);
  } else if (type === 'premium1') {
    if (spendCoins(createTiers.premium.cost)) {
      state.creates.premium = (parseInt(state.creates.premium) || 0) + 1;
      showMessage(`Bought 1 ${createTiers.premium.name}! Guaranteed Uncommon+.`);
      updateStats(); renderInventory(); saveState();
    } else showMessage(`Need ${createTiers.premium.cost} coins for a ${createTiers.premium.name}.`);
  } else if (type === 'premium10') {
    if (spendCoins(createTiers.premium.multiCost)) {
      state.creates.premium = (parseInt(state.creates.premium) || 0) + 10;
      showMessage(`Bought 10 ${createTiers.premium.name}s!`);
      updateStats(); renderInventory(); saveState();
    } else showMessage(`Need ${createTiers.premium.multiCost} coins for 10 ${createTiers.premium.name}s.`);
  } else if (type === 'click') {
    if (spendCoins(state.upgradeCosts.click)) {
      state.clickPower += 1;
      state.upgradeCosts.click = Math.round(state.upgradeCosts.click * 1.5);
      showMessage(`Click power → ${state.clickPower}/click`);
      updateStats(); saveState();
    } else showMessage('Not enough coins for click power.');
  } else if (type === 'auto') {
    if (spendCoins(state.upgradeCosts.auto)) {
      state.autoPower += 0.5;
      state.upgradeCosts.auto = Math.round(state.upgradeCosts.auto * 1.5);
      showMessage(`Auto Rattle → ${(state.autoPower + getSkinCpsBoost()).toFixed(1)}/sec`);
      updateStats(); saveState();
    } else showMessage('Not enough coins for auto rattles.');
  }
}

/* ═══════════════════════════
   CHARGE / TICK
   ═══════════════════════════ */
function awardCreateFromCharge() {
  if (state.charge < 100) return;
  state.charge = 0;

  const roll = Math.random();
  let tier = 'basic';
  if (roll < 0.05)      tier = 'legendary';
  else if (roll < 0.20) tier = 'epic';
  else if (roll < 0.50) tier = 'premium';

  state.creates[tier] = (parseInt(state.creates[tier]) || 0) + 1;
  const cfg = createTiers[tier];

  // Trigger matching chime sound and celebration effects
  if (tier === 'legendary' || tier === 'epic') {
    playEpicChimeSound();
    triggerCelebration('Legendary');
  } else if (tier === 'premium') {
    playChimeSound();
    triggerCelebration('Rare');
  } else {
    playStandardRattle();
  }

  // Update UI & Save
  renderInventory();
  updateStats();
  saveState();

  showMessage(`⚡ Spooky Charge full! Received: +1 ${cfg.emoji === 'Bone' ? '🦴' : cfg.emoji} ${cfg.name} 🎉`);
}

function tick() {
  const cps = state.autoPower + getSkinCpsBoost();
  if (cps > 0) addCoins(cps);
  const before = state.charge;
  const mult = getSpookyChargeMultiplier();
  state.charge = Math.min(100, state.charge + state.chargeRate * 0.04 * mult);
  updateStats();
  if (before < 100 && state.charge >= 100) awardCreateFromCharge();
}

/* ═══════════════════════════
   SAVE BANNER TRIGGER
   ═══════════════════════════ */
function triggerSaveToast() {
  if (!refs.saveToast) return;
  refs.saveToast.classList.remove('hidden');
  setTimeout(() => {
    refs.saveToast.classList.add('hidden');
  }, 1800);
}

/* ═══════════════════════════
   EVENTS
   ═══════════════════════════ */
function bindEvents() {
  // Gacha click outs
  if (refs.gachaOverlay) {
    refs.gachaOverlay.addEventListener('click', e => {
      if (e.target === refs.gachaOverlay) closeGachaOverlay();
    });
  }

  // Settings Menu Open/Close trigger bindings (fully guarded)
  if (refs.settingsButton) {
    refs.settingsButton.addEventListener('click', () => {
      if (refs.settingsOverlay) refs.settingsOverlay.classList.remove('hidden');
    });
  }
  if (refs.settingsCloseBtn) {
    refs.settingsCloseBtn.addEventListener('click', () => {
      if (refs.settingsOverlay) refs.settingsOverlay.classList.add('hidden');
    });
  }
  if (refs.settingsOverlay) {
    refs.settingsOverlay.addEventListener('click', (e) => {
      if (e.target === refs.settingsOverlay) {
        refs.settingsOverlay.classList.add('hidden');
      }
    });
  }

  // Settings toggles & sliders bindings (fully guarded)
  if (refs.menuMusicToggle) {
    refs.menuMusicToggle.addEventListener('click', () => {
      toggleMusic();
      const enabled = state.musicEnabled;
      refs.menuMusicToggle.textContent = enabled ? 'On' : 'Off';
      refs.menuMusicToggle.classList.toggle('off', !enabled);
    });
  }
  if (refs.volumeMusic) {
    refs.volumeMusic.addEventListener('input', (e) => {
      state.volumeMusic = parseFloat(e.target.value);
      if (bgAudio) {
        bgAudio.volume = state.volumeMusic;
      }
      if (masterGain) {
        masterGain.gain.setTargetAtTime(state.volumeMusic * 0.15, audioContext.currentTime, 0.05);
      }
      saveState();
    });
  }
  if (refs.volumeSFX) {
    refs.volumeSFX.addEventListener('input', (e) => {
      state.volumeSFX = parseFloat(e.target.value);
      saveState();
    });
  }
  if (refs.autosaveToggle) {
    refs.autosaveToggle.addEventListener('click', () => {
      state.autosaveEnabled = !state.autosaveEnabled;
      refs.autosaveToggle.textContent = state.autosaveEnabled ? 'On' : 'Off';
      refs.autosaveToggle.classList.toggle('off', !state.autosaveEnabled);
      saveState();
    });
  }
  if (refs.manualSaveBtn) {
    refs.manualSaveBtn.addEventListener('click', () => {
      saveState();
      triggerSaveToast();
    });
  }
  if (refs.resetGameBtn) {
    refs.resetGameBtn.addEventListener('click', () => {
      if (confirm("🚨 WARNING: This will permanently wipe all your coins, clicks, upgrades, and your entire collection of 50 meme skeletons. Are you absolutely sure?")) {
        window.isResetting = true;
        localStorage.removeItem(STORAGE_KEY);
        // Clear all state values in RAM as well to be absolutely sure
        state.coins = 0;
        state.clicks = 0;
        state.clickPower = 1;
        state.autoPower = 0;
        state.charge = 0;
        state.creates = { basic: 0, premium: 0, epic: 0, legendary: 0 };
        state.inventory = {};
        state.selectedSkinId = null;
        window.location.reload();
      }
    });
  }

  if (refs.cardGrid) {
    refs.cardGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-skin-id]');
      if (btn && !btn.disabled) {
        equipSkin(Number(btn.dataset.skinId));
        return;
      }
    });
  }

  if (refs.clickButton) {
    refs.clickButton.addEventListener('click', e => {
      if (state.musicEnabled) {
        playMusicTrack();
      }
      state.clicks += 1;
      const gain  = state.clickPower + getSkinClickBoost();
      const mult = getSpookyChargeMultiplier();
      const cGain = (0.5 + state.chargeRate * 0.05) * mult;
      addCoins(gain);
      state.charge = Math.min(100, state.charge + cGain);
      updateStats();
      showMessage(`+${Math.floor(gain)} coins — ${Math.floor(state.charge)}% charge`);
      if (state.charge >= 100) awardCreateFromCharge();
      spawnFloatingCoin(e, `+${Math.floor(gain)}`);
      playEquippedMemeSound();
    });
  }

  if (refs.open1Button) {
    refs.open1Button.addEventListener('click', () => {
      for (const t of ['legendary','epic','premium','basic']) {
        if ((parseInt(state.creates[t]) || 0) > 0) { openCreates(t, 1); return; }
      }
      showMessage('No creates available. Buy some or fill the Spooky Charge!');
    });
  }
  if (refs.open10Button) {
    refs.open10Button.addEventListener('click', () => {
      for (const t of ['legendary','epic','premium','basic']) {
        if ((parseInt(state.creates[t]) || 0) > 0) { openCreates(t, 10); return; }
      }
      showMessage('No creates available. Buy some or fill the Spooky Charge!');
    });
  }

  if (refs.musicToggle) {
    refs.musicToggle.addEventListener('click', () => {
      toggleMusic();
      if (refs.menuMusicToggle) {
        refs.menuMusicToggle.textContent = state.musicEnabled ? 'On' : 'Off';
        refs.menuMusicToggle.classList.toggle('off', !state.musicEnabled);
      }
    });
  }

  if (refs.trackSelect) {
    refs.trackSelect.addEventListener('change', (e) => {
      state.currentTrack = e.target.value;
      if (state.musicEnabled) {
        playMusicTrack();
      }
      saveState();
    });
  }

  document.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', () => buyShopItem(btn.dataset.buy));
  });

  if (refs.filterOwned) {
    refs.filterOwned.addEventListener('click', () => {
      state.showOwnedOnly = !state.showOwnedOnly;
      refs.filterOwned.textContent = state.showOwnedOnly ? 'Show All' : 'Owned Only';
      renderCards();
    });
  }
}

/* ═══════════════════════════
   CELEBRATION ENGINE
   ═══════════════════════════ */
function triggerCelebration(rarity) {
  const overlay = refs.celebrationOverlay;
  if (!overlay) return;

  overlay.classList.remove('hidden');
  overlay.innerHTML = '';

  // Trigger white flash for high rarities!
  if (rarity === 'Legendary' || rarity === 'Epic') {
    const flash = document.createElement('div');
    flash.className = 'celebration-flash';
    flash.style.background = rarity === 'Legendary' ? 'rgba(255, 235, 100, 0.4)' : 'rgba(189, 135, 239, 0.4)';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 600);
  }

  const count = {
    Uncommon: 20,
    Rare: 35,
    Epic: 55,
    Legendary: 80
  }[rarity] || 15;

  const colors = {
    Uncommon: ['#7eca8d', '#86e499', '#5ea56d', '#ffffff'],
    Rare:     ['#83a7ff', '#7ea2ed', '#597acc', '#ffffff'],
    Epic:     ['#b374ea', '#c084f0', '#9c5bce', '#ffccff'],
    Legendary:['#f0c84e', '#f8d85c', '#d6aa2a', '#fffa82', '#ff4444']
  }[rarity] || ['#fffa82', '#fff'];

  const emojis = ['✨', '🌟', '🦴', '💀', '🎉'];

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'celebration-particle';

    const left = Math.random() * 100;
    const delay = Math.random() * 0.4;
    const duration = 1.5 + Math.random() * 1.5;
    const size = 6 + Math.random() * 10;

    p.style.left = left + '%';
    p.style.top = '-20px';
    p.style.animationDelay = delay + 's';
    p.style.animationDuration = duration + 's';

    if (Math.random() < 0.35 && (rarity === 'Epic' || rarity === 'Legendary')) {
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.fontSize = (size + 6) + 'px';
      p.style.background = 'none';
      p.style.width = 'auto';
      p.style.height = 'auto';
    } else {
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.boxShadow = `0 0 10px ${p.style.backgroundColor}`;
    }

    overlay.appendChild(p);
  }

  setTimeout(() => {
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
  }, 3500);
}

/* ═══════════════════════════
   INIT
   ═══════════════════════════ */
async function preloadImages() {
  const loadingBar = document.getElementById('loadingBar');
  const loadingText = document.querySelector('.loading-text');
  const total = 50;
  let loaded = 0;

  const promises = [];
  for (let id = 1; id <= total; id++) {
    const img = new Image();
    const p = new Promise((resolve) => {
      img.onload = img.onerror = () => {
        loaded++;
        if (loadingBar) loadingBar.style.width = `${(loaded / total) * 100}%`;
        if (loadingText && loaded % 5 === 0) loadingText.textContent = `Summoning skeleton ${loaded}/${total}...`;
        resolve();
      };
    });
    img.src = `skeleton_${id}.png?v=3`;
    promises.push(p);
  }
  await Promise.all(promises);
}

async function init() {
  buildCharacters();
  loadState();
  bindEvents();

  await preloadImages();

  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) loadingScreen.classList.add('hidden');

  updateClickButtonVisual();
  renderInventory();
  renderCards();
  updateStats();

  const handleFirstGesture = () => {
    if (state.musicEnabled) {
      playMusicTrack();
    }
    window.removeEventListener('pointerdown', handleFirstGesture);
    window.removeEventListener('keydown', handleFirstGesture);
  };
  window.addEventListener('pointerdown', handleFirstGesture);
  window.addEventListener('keydown', handleFirstGesture);

  // Core Game Loop ticks
  setInterval(tick, 1000);

  // Autosave ticker (respects state option)
  setInterval(() => {
    if (state.autosaveEnabled) {
      saveState();
    }
  }, 5000);
}

init();