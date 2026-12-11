/********************************************************************
 * windmill.js
 * Netherlands Windmill Entrance -> Tulip Tycoon & Flower Garden
 * - Improved Dutch Windmill graphics with smooth spinning 4-sail blades
 * - Pixel-art Tulip rendering on the Netherlands overworld
 * - 20 flower varieties (starts with 3 common tulips; 17 unlockable)
 * - Tycoon upgrade system (Guilders, Sail Speed, Polder Soil, Helpers)
 * - Includes runtime Linking Cord evolution patch for Karrablast & Shelmet
 ********************************************************************/

const WINDMILL_FLOWER_POKEMON = [
  { id: 'bellossom', name: 'BELLOSSOM' },
  { id: 'florges',   name: 'FLORGES' },
  { id: 'lilligant', name: 'LILLIGANT' },
  { id: 'sunflora',  name: 'SUNFLORA' },
  { id: 'roserade',  name: 'ROSERADE' },
  { id: 'comfey',    name: 'COMFEY' }
];

// 20 Flower Varieties — first 3 are the most common tulips (unlocked at start)
const WINDMILL_SEEDS = [
  { id: 'crimson_tulip',     label: 'Crimson Red Tulip',    petal: '#ef4444', shade: '#b91c1c', accent: '#fca5a5', cost: 0,    income: 1,  tier: 'Common' },
  { id: 'sunny_tulip',       label: 'Sunny Yellow Tulip',   petal: '#facc15', shade: '#ca8a04', accent: '#fef08a', cost: 0,    income: 1,  tier: 'Common' },
  { id: 'snow_tulip',        label: 'Snow White Tulip',     petal: '#f8fafc', shade: '#cbd5e1', accent: '#ffffff', cost: 0,    income: 1,  tier: 'Common' },
  { id: 'blush_tulip',       label: 'Blush Pink Tulip',     petal: '#f472b6', shade: '#db2777', accent: '#fbcfe8', cost: 25,   income: 2,  tier: 'Garden' },
  { id: 'tangerine_tulip',   label: 'Tangerine Tulip',      petal: '#f97316', shade: '#c2410c', accent: '#fdba74', cost: 45,   income: 3,  tier: 'Garden' },
  { id: 'violet_tulip',      label: 'Royal Violet Tulip',   petal: '#a855f7', shade: '#7e22ce', accent: '#e9d5ff', cost: 75,   income: 4,  tier: 'Garden' },
  { id: 'apricot_tulip',     label: 'Apricot Peach Tulip',  petal: '#fb923c', shade: '#ea580c', accent: '#fed7aa', cost: 110,  income: 5,  tier: 'Garden' },
  { id: 'sky_bluebell',      label: 'Sky Bluebell',         petal: '#38bdf8', shade: '#0284c7', accent: '#e0f2fe', cost: 160,  income: 7,  tier: 'Botanical' },
  { id: 'lavender_hyacinth', label: 'Lavender Hyacinth',    petal: '#c084fc', shade: '#9333ea', accent: '#f3e8ff', cost: 220,  income: 9,  tier: 'Botanical' },
  { id: 'golden_daffodil',   label: 'Golden Daffodil',      petal: '#fde047', shade: '#eab308', accent: '#f97316', cost: 300,  income: 11, tier: 'Botanical' },
  { id: 'coral_flamingo',    label: 'Coral Flamingo Tulip', petal: '#fb7185', shade: '#e11d48', accent: '#ffe4e6', cost: 400,  income: 14, tier: 'Boutique' },
  { id: 'burgundy_velvet',   label: 'Burgundy Velvet',      petal: '#9f1239', shade: '#4c0519', accent: '#fda4af', cost: 520,  income: 17, tier: 'Boutique' },
  { id: 'mint_ice_tulip',    label: 'Mint Ice Tulip',       petal: '#5eead4', shade: '#0d9488', accent: '#ccfbf1', cost: 680,  income: 20, tier: 'Boutique' },
  { id: 'rembrandt_striped', label: 'Rembrandt Striped',    petal: '#dc2626', shade: '#7f1d1d', accent: '#fef08a', cost: 880,  income: 24, tier: 'Heritage' },
  { id: 'midnight_black',    label: 'Queen of Night Tulip', petal: '#312e81', shade: '#0f172a', accent: '#818cf8', cost: 1150, income: 28, tier: 'Heritage' },
  { id: 'sakura_bloom',      label: 'Sakura Blossom',       petal: '#fbcfe8', shade: '#f472b6', accent: '#ffffff', cost: 1500, income: 33, tier: 'Exotic' },
  { id: 'dutch_iris',        label: 'Dutch Royal Iris',     petal: '#2563eb', shade: '#1e3a8a', accent: '#facc15', cost: 1950, income: 38, tier: 'Exotic' },
  { id: 'sunset_parrot',     label: 'Sunset Parrot Tulip',  petal: '#f43f5e', shade: '#be123c', accent: '#facc15', cost: 2500, income: 44, tier: 'Exotic' },
  { id: 'emerald_viridi',    label: 'Emerald Viridiflora',  petal: '#10b981', shade: '#047857', accent: '#a7f3d0', cost: 3200, income: 52, tier: 'Master' },
  { id: 'imperial_crown',    label: 'Imperial Crown Gold',  petal: '#eab308', shade: '#854d0e', accent: '#ffffff', cost: 4500, income: 65, tier: 'Master' }
];

// Legacy seed ID compatibility map
const LEGACY_SEED_MAP = {
  red_tulip: 'crimson_tulip',
  gold_tulip: 'sunny_tulip',
  violet_tulip: 'violet_tulip',
  pink_tulip: 'blush_tulip',
  bluebell: 'sky_bluebell',
  sunflower: 'golden_daffodil'
};

const NL_FLOWERS_STORAGE_KEY = 'quizMonsters_nlFlowers_v1';
const NL_TYCOON_STORAGE_KEY  = 'quizMonsters_nlTycoon_v2';

let _nlActiveSeed = 'crimson_tulip';
let _nlPlantedMap = {}; // { "col,row": seedId }
let _nlActiveTab  = 'GARDEN'; // 'GARDEN' | 'SHOP' | 'UPGRADES'

let _nlTycoon = {
  guilders: 0,
  totalEarned: 0,
  unlocked: ['crimson_tulip', 'sunny_tulip', 'snow_tulip'],
  sailLevel: 1,     // 1..5 -> spins windmill faster & +20% income/lvl
  soilLevel: 1,     // 1..5 -> +25% flower value/lvl
  helperCount: 1,   // 1..6 -> Flower Pokémon helpers (+15% each)
  lastTick: Date.now()
};

function loadNlFlowers() {
  try {
    const raw = localStorage.getItem(NL_FLOWERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) || {};
      _nlPlantedMap = {};
      Object.entries(parsed).forEach(([k, v]) => {
        _nlPlantedMap[k] = LEGACY_SEED_MAP[v] || v;
      });
    }
  } catch (e) {}
  try {
    const traw = localStorage.getItem(NL_TYCOON_STORAGE_KEY);
    if (traw) {
      const t = JSON.parse(traw);
      if (t && typeof t === 'object') {
        _nlTycoon = Object.assign(_nlTycoon, t);
        if (!Array.isArray(_nlTycoon.unlocked) || _nlTycoon.unlocked.length < 3) {
          _nlTycoon.unlocked = ['crimson_tulip', 'sunny_tulip', 'snow_tulip'];
        }
      }
    }
  } catch (e) {}
}
function saveNlFlowers() {
  try {
    localStorage.setItem(NL_FLOWERS_STORAGE_KEY, JSON.stringify(_nlPlantedMap));
    localStorage.setItem(NL_TYCOON_STORAGE_KEY, JSON.stringify(_nlTycoon));
  } catch (e) {}
}
loadNlFlowers();

function getNlIncomePerSecond() {
  let base = 0;
  Object.values(_nlPlantedMap).forEach(seedId => {
    const s = WINDMILL_SEEDS.find(x => x.id === seedId);
    if (s) base += s.income;
  });
  const sailMult   = 1 + (_nlTycoon.sailLevel - 1) * 0.20;
  const soilMult   = 1 + (_nlTycoon.soilLevel - 1) * 0.25;
  const helperMult = 1 + (_nlTycoon.helperCount - 1) * 0.15;
  return Math.round(base * sailMult * soilMult * helperMult * 10) / 10;
}

function tickNlTycoon() {
  const now = Date.now();
  const elapsedSec = Math.min(3600, Math.max(0, (now - (_nlTycoon.lastTick || now)) / 1000));
  if (elapsedSec >= 1) {
    const rate = getNlIncomePerSecond();
    if (rate > 0) {
      const earned = Math.floor(rate * elapsedSec);
      if (earned > 0) {
        _nlTycoon.guilders += earned;
        _nlTycoon.totalEarned += earned;
        _nlTycoon.lastTick = now;
        saveNlFlowers();
      }
    } else {
      _nlTycoon.lastTick = now;
    }
  }
}

// Mini SVG tulip icon for buttons
function makeTulipIconSVG(seed, size = 14) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" style="image-rendering:pixelated;flex-shrink:0">
    <rect x="5" y="7" width="2" height="5" fill="#16a34a"/>
    <rect x="3" y="8" width="2" height="2" fill="#22c55e"/>
    <rect x="7" y="8" width="2" height="2" fill="#22c55e"/>
    <rect x="2" y="2" width="2" height="5" fill="${seed.petal}"/>
    <rect x="5" y="1" width="2" height="6" fill="${seed.accent}"/>
    <rect x="8" y="2" width="2" height="5" fill="${seed.petal}"/>
    <rect x="3" y="5" width="6" height="3" fill="${seed.shade}"/>
  </svg>`;
}

function ensureWindmillModal() {
  let modal = document.getElementById('nlWindmillModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'nlWindmillModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-3xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-emerald-500">
      <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2 gap-2">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-emerald-950">NETHERLANDS WINDMILL — TULIP TYCOON</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Plant tulips on the polder map to earn Guilders (ƒ) & unlock all 20 rare flower varieties!</p>
        </div>
        <button id="closeNlWindmillBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
      </div>

      <!-- Tycoon HUD -->
      <div class="flex flex-wrap items-center justify-between gap-2 bg-emerald-950 text-emerald-100 border-2 border-emerald-400 rounded p-2">
        <div class="flex items-center gap-3">
          <div id="nlFlowerHelpers" class="flex items-center gap-1.5"></div>
          <div class="text-[8px] leading-snug">
            <div class="text-amber-300 font-bold text-[10px]" id="nlGuilderDisplay">0 ƒ</div>
            <div class="text-emerald-300" id="nlRateDisplay">0 ƒ / sec • 3/20 Unlocked</div>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <button id="nlHarvestBtn" type="button" class="pixel-btn bg-amber-400 hover:bg-amber-300 text-slate-950 text-[8px] px-2.5 py-1.5 font-bold">HARVEST +ƒ</button>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="flex gap-1.5 justify-center">
        <button id="nlTabGarden" type="button" class="pixel-btn text-[8px] px-3 py-1 font-bold">1. TULIP GARDEN</button>
        <button id="nlTabShop" type="button" class="pixel-btn text-[8px] px-3 py-1 font-bold">2. SEED SHOP (20)</button>
        <button id="nlTabUpgrades" type="button" class="pixel-btn text-[8px] px-3 py-1 font-bold">3. WINDMILL UPGRADES</button>
      </div>

      <!-- Tab 1: Garden Planter -->
      <div id="nlPanelGarden" class="flex flex-col gap-2">
        <div id="nlSeedBar" class="flex flex-wrap gap-1 justify-center max-h-24 overflow-y-auto p-1 bg-slate-100 rounded border border-slate-300"></div>
        <div class="bg-emerald-900/20 border-2 border-emerald-600 rounded p-2">
          <div class="text-[7px] font-bold text-emerald-950 mb-1 text-center">CLICK ANY GREEN OR TAN TILE TO PLANT / REMOVE TULIPS (LIVE ON NETHERLANDS MAP):</div>
          <div id="nlGardenGrid" class="grid gap-[1px] bg-slate-900 p-1 rounded border-2 border-slate-950 mx-auto w-full max-w-[560px]"></div>
        </div>
        <div class="flex items-center justify-between text-[8px] font-bold text-emerald-900">
          <span id="nlPlantedCount">FLOWERS BLOOMING: 0</span>
          <button id="nlClearFlowersBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2.5 py-1">CLEAR ALL</button>
        </div>
      </div>

      <!-- Tab 2: 20-Flower Seed Shop -->
      <div id="nlPanelShop" class="hidden grid-cols-1 sm:grid-cols-2 gap-2 max-h-[52vh] overflow-y-auto p-1"></div>

      <!-- Tab 3: Tycoon Upgrades -->
      <div id="nlPanelUpgrades" class="hidden flex-col gap-2"></div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeNlWindmillBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  });
  document.getElementById('nlClearFlowersBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _nlPlantedMap = {};
    saveNlFlowers();
    renderWindmillUI();
  });
  document.getElementById('nlHarvestBtn')?.addEventListener('click', () => {
    tickNlTycoon();
    const bonus = Math.max(5, Math.ceil(getNlIncomePerSecond() * 5));
    _nlTycoon.guilders += bonus;
    _nlTycoon.totalEarned += bonus;
    saveNlFlowers();
    if (typeof sfx !== 'undefined') sfx.captureFanfare ? sfx.captureFanfare() : sfx.blip();
    renderWindmillUI();
  });
  document.getElementById('nlTabGarden')?.addEventListener('click', () => { _nlActiveTab = 'GARDEN'; if (typeof sfx !== 'undefined') sfx.blip(); renderWindmillUI(); });
  document.getElementById('nlTabShop')?.addEventListener('click', () => { _nlActiveTab = 'SHOP'; if (typeof sfx !== 'undefined') sfx.blip(); renderWindmillUI(); });
  document.getElementById('nlTabUpgrades')?.addEventListener('click', () => { _nlActiveTab = 'UPGRADES'; if (typeof sfx !== 'undefined') sfx.blip(); renderWindmillUI(); });

  return modal;
}

function renderWindmillUI() {
  tickNlTycoon();

  // HUD
  const gEl = document.getElementById('nlGuilderDisplay');
  const rEl = document.getElementById('nlRateDisplay');
  const rate = getNlIncomePerSecond();
  if (gEl) gEl.textContent = `${_nlTycoon.guilders.toLocaleString()} ƒ Guilders`;
  if (rEl) rEl.textContent = `+${rate} ƒ/sec • ${_nlTycoon.unlocked.length}/${WINDMILL_SEEDS.length} Varieties`;

  const helpers = document.getElementById('nlFlowerHelpers');
  if (helpers && typeof renderMonsterSVG === 'function') {
    helpers.innerHTML = WINDMILL_FLOWER_POKEMON.slice(0, _nlTycoon.helperCount).map((m, i) =>
      `<div class="w-9 h-9 bg-slate-900 rounded-full p-0.5 border border-emerald-400 anim-idle" style="animation-delay:${i * 0.2}s">${renderMonsterSVG(m, false)}</div>`
    ).join('');
  }

  // Tabs active styling
  [['nlTabGarden', 'GARDEN'], ['nlTabShop', 'SHOP'], ['nlTabUpgrades', 'UPGRADES']].forEach(([id, tab]) => {
    const b = document.getElementById(id);
    if (!b) return;
    b.className = `pixel-btn text-[8px] px-3 py-1 font-bold ${_nlActiveTab === tab ? 'bg-emerald-600 text-white ring-2 ring-amber-300' : 'bg-white text-slate-900'}`;
  });

  const pGarden   = document.getElementById('nlPanelGarden');
  const pShop     = document.getElementById('nlPanelShop');
  const pUpgrades = document.getElementById('nlPanelUpgrades');
  if (pGarden)   { pGarden.classList.toggle('hidden', _nlActiveTab !== 'GARDEN'); pGarden.classList.toggle('flex', _nlActiveTab === 'GARDEN'); }
  if (pShop)     { pShop.classList.toggle('hidden', _nlActiveTab !== 'SHOP'); pShop.classList.toggle('grid', _nlActiveTab === 'SHOP'); }
  if (pUpgrades) { pUpgrades.classList.toggle('hidden', _nlActiveTab !== 'UPGRADES'); pUpgrades.classList.toggle('flex', _nlActiveTab === 'UPGRADES'); }

  // TAB 1: GARDEN
  if (_nlActiveTab === 'GARDEN') {
    const seedBar = document.getElementById('nlSeedBar');
    if (seedBar) {
      seedBar.innerHTML = '';
      WINDMILL_SEEDS.filter(s => _nlTycoon.unlocked.includes(s.id)).forEach(s => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const active = _nlActiveSeed === s.id;
        btn.className = `pixel-btn text-[7px] px-2 py-1 font-bold flex items-center gap-1 ${active ? 'bg-emerald-600 text-white ring-2 ring-amber-300' : 'bg-white text-slate-900'}`;
        btn.innerHTML = `${makeTulipIconSVG(s, 13)}<span>${s.label}</span><span class="opacity-75">(${s.income}ƒ)</span>`;
        btn.addEventListener('click', () => {
          if (typeof sfx !== 'undefined') sfx.blip();
          _nlActiveSeed = s.id;
          renderWindmillUI();
        });
        seedBar.appendChild(btn);
      });
    }

    const grid = document.getElementById('nlGardenGrid');
    if (grid) {
      grid.style.gridTemplateColumns = 'repeat(28, minmax(0, 1fr))';
      grid.innerHTML = '';

      const mapObj = (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS) ? WORLD_MAPS['NETHERLANDS'] : null;
      const rows = (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
      const numRows = rows.length || 20;
      const numCols = (rows[0] && rows[0].length) || 28;
      const frag = document.createDocumentFragment();

      for (let r = 0; r < numRows; r++) {
        const rowStr = rows[r] || '';
        for (let c = 0; c < numCols; c++) {
          const ch = rowStr.charAt(c) || '.';
          const isMon = isNetherlandsWindmillBlockedTile(c, r);
          const isDoor = isNetherlandsWindmillEntranceTile(c, r);
          const isWater = (ch === 'W' || ch === 'w');
          const isPath = (ch === 'P' || ch === 'E');
          const isGrass = (ch === '.' || ch === 'G' || ch === '~');
          const isBlockedTile = isMon || isDoor || isWater || (!isGrass && !isPath);

          let bg = '#4ade80';
          if (isMon) bg = '#78350f';
          else if (isDoor) bg = '#facc15';
          else if (isWater) bg = '#0284c7';
          else if (isPath) bg = '#d6b37c';
          else if (ch === 'G') bg = '#22c55e';
          else if (!isGrass) bg = '#334155';

          const key = `${c},${r}`;
          const itemId = _nlPlantedMap[key];
          const itemObj = WINDMILL_SEEDS.find(x => x.id === itemId);

          const cell = document.createElement('button');
          cell.type = 'button';
          cell.disabled = isBlockedTile;
          cell.style.backgroundColor = bg;
          cell.className = `aspect-square w-full flex items-center justify-center p-0 border-0 ${
            isBlockedTile ? 'opacity-75 cursor-not-allowed' : 'hover:brightness-125 cursor-pointer'
          }`;

          if (itemObj) {
            cell.innerHTML = `<span class="w-[75%] h-[75%] block rounded-t-full border border-slate-950" style="background:${itemObj.petal}"></span>`;
          }

          if (!isBlockedTile) {
            cell.addEventListener('click', () => {
              if (typeof sfx !== 'undefined') sfx.blip();
              if (_nlPlantedMap[key] === _nlActiveSeed) delete _nlPlantedMap[key];
              else _nlPlantedMap[key] = _nlActiveSeed;
              saveNlFlowers();
              renderWindmillUI();
            });
          }
          frag.appendChild(cell);
        }
      }
      grid.appendChild(frag);
    }

    const cntEl = document.getElementById('nlPlantedCount');
    if (cntEl) cntEl.textContent = `FLOWERS BLOOMING ON NETHERLANDS MAP: ${Object.keys(_nlPlantedMap).length}`;
  }

  // TAB 2: SEED SHOP (20 VARIETIES)
  if (_nlActiveTab === 'SHOP' && pShop) {
    pShop.innerHTML = '';
    WINDMILL_SEEDS.forEach((s, idx) => {
      const unlocked = _nlTycoon.unlocked.includes(s.id);
      const canAfford = _nlTycoon.guilders >= s.cost;
      const card = document.createElement('div');
      card.className = `flex items-center justify-between gap-2 p-2 rounded border-2 ${unlocked ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-300'}`;
      card.innerHTML = `
        <div class="flex items-center gap-2 min-w-0">
          ${makeTulipIconSVG(s, 22)}
          <div class="min-w-0">
            <div class="text-[8px] font-bold text-slate-900 truncate">${idx + 1}. ${s.label}</div>
            <div class="text-[7px] text-slate-600">${s.tier} • +${s.income} ƒ/sec per tile</div>
          </div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.type = 'button';
      if (unlocked) {
        btn.className = 'pixel-btn bg-emerald-600 text-white text-[7px] px-2 py-1 font-bold shrink-0';
        btn.textContent = 'SELECT';
        btn.addEventListener('click', () => {
          _nlActiveSeed = s.id;
          _nlActiveTab = 'GARDEN';
          if (typeof sfx !== 'undefined') sfx.blip();
          renderWindmillUI();
        });
      } else {
        btn.disabled = !canAfford;
        btn.className = `pixel-btn text-[7px] px-2 py-1 font-bold shrink-0 ${canAfford ? 'bg-amber-400 text-slate-950' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`;
        btn.textContent = `UNLOCK ${s.cost}ƒ`;
        btn.addEventListener('click', () => {
          if (_nlTycoon.guilders < s.cost) return;
          _nlTycoon.guilders -= s.cost;
          _nlTycoon.unlocked.push(s.id);
          _nlActiveSeed = s.id;
          saveNlFlowers();
          if (typeof sfx !== 'undefined') sfx.captureFanfare ? sfx.captureFanfare() : sfx.blip();
          renderWindmillUI();
        });
      }
      card.appendChild(btn);
      pShop.appendChild(card);
    });
  }

  // TAB 3: WINDMILL TYCOON UPGRADES
  if (_nlActiveTab === 'UPGRADES' && pUpgrades) {
    pUpgrades.innerHTML = '';
    const upgrades = [
      {
        title: 'WINDMILL SAIL SPEED',
        desc: 'Spins the Dutch Windmill blades faster on the overworld & boosts all flower income by +20% per level.',
        level: _nlTycoon.sailLevel,
        max: 5,
        cost: _nlTycoon.sailLevel * 120,
        onBuy: () => { _nlTycoon.sailLevel++; }
      },
      {
        title: 'RICH POLDER SOIL',
        desc: 'Enriches the tulip fields with mineral silt, boosting every bloom value by +25% per level.',
        level: _nlTycoon.soilLevel,
        max: 5,
        cost: _nlTycoon.soilLevel * 160,
        onBuy: () => { _nlTycoon.soilLevel++; }
      },
      {
        title: 'FLOWER POKÉMON HELPERS',
        desc: 'Invite more Flower Pokémon (Bellossom, Florges, Lilligant, Sunflora, Roserade, Comfey) for +15% income each.',
        level: _nlTycoon.helperCount,
        max: WINDMILL_FLOWER_POKEMON.length,
        cost: _nlTycoon.helperCount * 200,
        onBuy: () => { _nlTycoon.helperCount++; }
      }
    ];

    upgrades.forEach(u => {
      const maxed = u.level >= u.max;
      const canAfford = !maxed && _nlTycoon.guilders >= u.cost;
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between gap-3 bg-white border-2 border-emerald-400 rounded p-2.5';
      row.innerHTML = `
        <div>
          <div class="text-[9px] font-bold text-emerald-950">${u.title} <span class="text-amber-600">(LV ${u.level}/${u.max})</span></div>
          <div class="text-[7px] text-slate-600 mt-0.5">${u.desc}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.disabled = maxed || !canAfford;
      btn.className = `pixel-btn text-[8px] px-3 py-1.5 font-bold shrink-0 ${
        maxed ? 'bg-emerald-700 text-white' : (canAfford ? 'bg-amber-400 text-slate-950' : 'bg-slate-300 text-slate-500 cursor-not-allowed')
      }`;
      btn.textContent = maxed ? 'MAXED' : `UPGRADE ${u.cost}ƒ`;
      btn.addEventListener('click', () => {
        if (maxed || _nlTycoon.guilders < u.cost) return;
        _nlTycoon.guilders -= u.cost;
        u.onBuy();
        saveNlFlowers();
        if (typeof sfx !== 'undefined') sfx.captureFanfare ? sfx.captureFanfare() : sfx.blip();
        renderWindmillUI();
      });
      row.appendChild(btn);
      pUpgrades.appendChild(row);
    });
  }
}

window.openNetherlandsWindmill = function() {
  const modal = ensureWindmillModal();
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  renderWindmillUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function getNetherlandsWindmillMonument() {
  return (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS.netherlands_windmill : null;
}
function isNetherlandsWindmillMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return mapId.includes('NETHERLANDS') || mapId.includes('HOLLAND');
}
function getNetherlandsWindmillPlacement() {
  const mon = getNetherlandsWindmillMonument();
  if (!mon) return null;
  return { mon, x: mon.x, y: mon.y, w: mon.tilesW || 4, h: mon.tilesH || 4, doorX: mon.doorX, doorW: mon.doorW || 2, doorY: mon.doorY };
}
function isNetherlandsWindmillBlockedTile(col, row) {
  if (!isNetherlandsWindmillMap()) return false;
  const p = getNetherlandsWindmillPlacement();
  return p ? (col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h) : false;
}
function isNetherlandsWindmillEntranceTile(col, row) {
  if (!isNetherlandsWindmillMap()) return false;
  const p = getNetherlandsWindmillPlacement();
  return p ? (row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW) : false;
}

// Draw a crisp tulip blossom (cupped 3-tip petals, stem, two pointed leaves)
function drawPixelTulip(ctx, x, y, seed, sway) {
  // Stem
  ctx.fillStyle = '#15803d';
  ctx.fillRect(x + 4, y + 6, 2, 6);
  // Two tulip leaves
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(x + 2, y + 8, 2, 3);
  ctx.fillRect(x + 6, y + 8, 2, 3);
  ctx.fillRect(x + 1, y + 7, 1, 2);
  ctx.fillRect(x + 8, y + 7, 1, 2);
  // Tulip cup base (shaded)
  ctx.fillStyle = seed.shade || seed.petal;
  ctx.fillRect(x + 2 + sway, y + 4, 6, 3);
  // 3 pointed tulip petal tips
  ctx.fillStyle = seed.petal;
  ctx.fillRect(x + 1 + sway, y + 1, 2, 4);
  ctx.fillRect(x + 7 + sway, y + 1, 2, 4);
  ctx.fillStyle = seed.accent || '#ffffff';
  ctx.fillRect(x + 4 + sway, y, 2, 5);
}

// Draw upgraded Dutch Windmill with smooth spinning 4-sail blades
function drawSpinningDutchWindmill(ctx, x, y, w, h) {
  const cx = x + w * 0.5;
  const baseY = y + h;

  // Ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 3, w * 0.44, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stone base plinth
  ctx.fillStyle = '#64748b';
  ctx.fillRect(cx - w * 0.30, baseY - 14, w * 0.60, 12);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(cx - w * 0.28, baseY - 14, w * 0.56, 3);

  // Tapered red-brick / timber mill tower
  ctx.fillStyle = '#9a3412';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.27, baseY - 14);
  ctx.lineTo(cx + w * 0.27, baseY - 14);
  ctx.lineTo(cx + w * 0.17, y + h * 0.28);
  ctx.lineTo(cx - w * 0.17, y + h * 0.28);
  ctx.closePath();
  ctx.fill();

  // Left highlight & right shading on tower
  ctx.fillStyle = '#c2410c';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.25, baseY - 14);
  ctx.lineTo(cx - w * 0.05, baseY - 14);
  ctx.lineTo(cx - w * 0.03, y + h * 0.28);
  ctx.lineTo(cx - w * 0.16, y + h * 0.28);
  ctx.closePath();
  ctx.fill();

  // Wooden gallery balcony ring
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - w * 0.28, y + h * 0.54, w * 0.56, 5);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(cx - w * 0.26, y + h * 0.52, w * 0.52, 2);

  // Arched wooden door
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx - 7, baseY - 26, 14, 14);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 5, baseY - 24, 10, 12);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(cx + 2, baseY - 19, 2, 2);

  // Warm lit windows
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - 5, y + h * 0.40, 10, 8);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 1, y + h * 0.40, 2, 8);
  ctx.fillRect(cx - 5, y + h * 0.43, 10, 2);

  // Domed slate-blue Dutch cap
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.29, w * 0.19, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(cx - 3, y + h * 0.28, w * 0.14, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Smoothly spinning 4-sail blades!
  const hubX = cx;
  const hubY = y + h * 0.26;
  const bladeLen = w * 0.46;
  const speed = 0.00075 * (1 + (_nlTycoon.sailLevel - 1) * 0.38);
  const angle = (performance.now() * speed) % (Math.PI * 2);

  ctx.save();
  ctx.translate(hubX, hubY);
  ctx.rotate(angle);

  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    // Main wooden spar
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-2, 0, 4, bladeLen);
    // Cream Dutch canvas sail
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(2, 8, 12, bladeLen - 10);
    // Wooden lattice ribs across sail
    ctx.fillStyle = '#92400e';
    ctx.fillRect(13, 8, 2, bladeLen - 10);
    for (let r = 12; r < bladeLen - 2; r += 8) {
      ctx.fillRect(2, r, 12, 1.5);
    }
  }

  // Center iron hub
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

let _nlWasOnMat = false;
function drawNetherlandsWindmillOnCanvas(ctx, animTick) {
  if (!isNetherlandsWindmillMap()) return;
  const p = getNetherlandsWindmillPlacement();
  if (!p) return;

  tickNlTycoon();

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  ctx.save();

  // 1. Render all player-planted tulips live on the Netherlands overworld
  Object.entries(_nlPlantedMap).forEach(([key, seedId]) => {
    const [c, r] = key.split(',').map(Number);
    const seed = WINDMILL_SEEDS.find(s => s.id === seedId);
    if (!seed) return;
    const fx = c * ts;
    const fy = r * ts;
    const sway = Math.sin(performance.now() / 420 + c * 0.7 + r * 0.5) > 0 ? 1 : 0;
    drawPixelTulip(ctx, fx + 4, fy + 4, seed, sway);
    drawPixelTulip(ctx, fx + 17, fy + 14, seed, 1 - sway);
  });

  // 2. Pulsing entrance mat
  const dx = p.doorX * ts, dy = p.doorY * ts, dw = p.doorW * ts;
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#14532d'; ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(74, 222, 128, ${pulse.toFixed(2)})`; ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7'; ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // 3. Draw upgraded smooth-spinning Dutch Windmill
  const x = p.x * ts, y = p.y * ts, w = p.w * ts, h = p.h * ts;
  drawSpinningDutchWindmill(ctx, x, y, w, h);
  ctx.restore();

  // Step-on auto-open
  const pw = state.playerWorld;
  const onMat = pw && !pw.isStepping && isNetherlandsWindmillEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_nlWasOnMat && !state.busy) {
    _nlWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openNetherlandsWindmill();
  } else if (!onMat) {
    _nlWasOnMat = false;
  }
}

/********************************************************************
 * Runtime Linking Cord Evolution Patch (Karrablast & Shelmet)
 * Ensures Karrablast -> Escavalier and Shelmet -> Accelgor work with
 * Linking Cord even if evolution.js hasn't been edited yet.
 ********************************************************************/
(function patchKarrablastShelmetLinkingCord() {
  function applyPatch() {
    // Support common stone/item evolution map names used in evolution.js
    const candidates = [
      window.STONE_EVOLUTIONS,
      window.ITEM_EVOLUTIONS,
      window.EVOLUTION_ITEMS,
      window.LINKING_CORD_EVOLUTIONS
    ];
    candidates.forEach(tbl => {
      if (!tbl || typeof tbl !== 'object') return;
      if (tbl.linking_cord && typeof tbl.linking_cord === 'object') {
        tbl.linking_cord.karrablast = 'escavalier';
        tbl.linking_cord.shelmet = 'accelgor';
      } else if (tbl.karrablast === undefined && (tbl.machoke || tbl.haunter || tbl.kadabra)) {
        tbl.karrablast = 'escavalier';
        tbl.shelmet = 'accelgor';
      }
    });
    if (typeof window.EVOLUTION_MAP === 'object' && window.EVOLUTION_MAP) {
      if (!window.EVOLUTION_MAP.karrablast) window.EVOLUTION_MAP.karrablast = { to: 'escavalier', item: 'linking_cord' };
      if (!window.EVOLUTION_MAP.shelmet)    window.EVOLUTION_MAP.shelmet    = { to: 'accelgor',   item: 'linking_cord' };
    }
  }
  window.addEventListener('load', () => setTimeout(applyPatch, 100));
})();