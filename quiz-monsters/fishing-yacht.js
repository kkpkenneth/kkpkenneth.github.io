/********************************************************************
 * fishing-yacht.js
 * Celadon Atoll 4x4 Ocean Fishing Yacht Monument & Multilingual
 * Movable-Yacht Fishing Game
 * - 4x4 Overworld Fishing Yacht moored in Celadon Atoll's ocean ('W')
 *   — requires SURF to swim out and board!
 * - Movable Fishing Yacht on surface (Left/Right Arrow or A/D or HUD)
 * - Slow-swimming Water-type Pokémon stratified by level/depth:
 *   lower levels closer to surface, higher levels deeper, BIGGER & HEAVIER!
 * - Hold [SPACE] to reel hook DOWN, release [SPACE] to reel hook UP
 * - Edible Water Pokémon ADD points; Non-Edible Water Pokémon DEDUCT points
 * - Reeling up a hooked fish requires Arrow Keys matching prompts in
 *   English, Chinese, Japanese, French, Spanish, Arabic, Italian, Korean & Hindi
 * - BGM: audio/sea.mp3 (Looping)
 ********************************************************************/

const FISHING_YACHT_DEFAULT_PLACEMENT = {
  x: 19,
  y: 2,
  w: 4,
  h: 4,
  doorX: 20,
  doorW: 2,
  doorY: 6
};

const FISHING_BEST_SCORE_KEY = 'qm_celadon_fishing_best_v1';
const FISH_CANVAS_W = 560;
const FISH_CANVAS_H = 400;
const FISH_SURFACE_Y = 86;
const FISH_MIN_HOOK_Y = 96;
const FISH_MAX_HOOK_Y = 382;
const FISH_BOAT_MIN_X = 68;
const FISH_BOAT_MAX_X = FISH_CANVAS_W - 68;
const FISH_BOAT_SPEED = 165;
const FISH_UNIFORM_SIZE = 32; // Uniform 2x crisp pixel size for all Water Pokémon

const FISHING_BGM_SOURCES = [
  'audio/sea.mp3',
  'audios/sea.mp3',
  'sea.mp3'
];

// 9 Languages for the Reel-Up Arrow Key Challenge (with phonetic keys for all non-Latin scripts)
const FISHING_DIRECTION_LANGS = [
  {
    lang: 'ENGLISH', dir: 'ltr',
    words: { up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT' }
  },
  {
    lang: 'CHINESE', dir: 'ltr',
    words: { up: '上', down: '下', left: '左', right: '右' },
    phonetic: { up: 'shàng', down: 'xià', left: 'zuǒ', right: 'yòu' }
  },
  {
    lang: 'JAPANESE', dir: 'ltr',
    words: { up: 'うえ', down: 'した', left: 'ひだり', right: 'みぎ' },
    phonetic: { up: 'ue', down: 'shita', left: 'hidari', right: 'migi' }
  },
  {
    lang: 'FRENCH', dir: 'ltr',
    words: { up: 'HAUT', down: 'BAS', left: 'GAUCHE', right: 'DROITE' }
  },
  {
    lang: 'SPANISH', dir: 'ltr',
    words: { up: 'ARRIBA', down: 'ABAJO', left: 'IZQUIERDA', right: 'DERECHA' }
  },
  {
    lang: 'ARABIC', dir: 'rtl',
    words: { up: 'أعلى', down: 'أسفل', left: 'يسار', right: 'يمين' },
    phonetic: { up: "a'lā", down: 'asfal', left: 'yasār', right: 'yamīn' }
  },
  {
    lang: 'ITALIAN', dir: 'ltr',
    words: { up: 'SU', down: 'GIÙ', left: 'SINISTRA', right: 'DESTRA' }
  },
  {
    lang: 'KOREAN', dir: 'ltr',
    words: { up: '위', down: '아래', left: '왼쪽', right: '오른쪽' },
    phonetic: { up: 'wi', down: 'arae', left: 'oenjjok', right: 'oreunjjok' }
  },
  {
    lang: 'HINDI', dir: 'ltr',
    words: { up: 'ऊपर', down: 'नीचे', left: 'बाएँ', right: 'दाएँ' },
    phonetic: { up: 'ūpar', down: 'nīche', left: 'bāen', right: 'dāen' }
  }
];

// Edible Fish, Shellfish, Crustaceans & Cephalopods (+Points)
const FISHING_EDIBLE_WATER_IDS = new Set([
  'magikarp', 'gyarados', 'goldeen', 'seaking', 'shellder', 'cloyster',
  'krabby', 'kingler', 'remoraid', 'octillery', 'carvanha', 'sharpedo',
  'barboach', 'whiscash', 'corphish', 'crawdaunt', 'feebas', 'milotic',
  'clamperl', 'huntail', 'gorebyss', 'relicanth', 'luvdisc',
  'finneon', 'lumineon', 'basculin', 'basculegion', 'alomomola',
  'clauncher', 'clawitzer', 'wishiwashi', 'arrokuda', 'barraskewda',
  'veluza', 'tatsugiri', 'dondozo', 'wiglett', 'wugtrio', 'chewtle',
  'drednaw', 'wailmer', 'wailord', 'mantine', 'mantyke'
]);

// Explicitly Non-Edible Water Pokémon (Toxic, Jellyfish, Spiky, Rock, Fossil, Ghost, Mammals, Birds, Starters, Legendaries)
const FISHING_NON_EDIBLE_WATER_IDS = new Set([
  'tentacool', 'tentacruel', 'qwilfish', 'overqwil', 'mareanie', 'toxapex',
  'skrelp', 'dragalge', 'pyukumuku', 'pincurchin', 'bruxish', 'frillish', 'jellicent',
  'staryu', 'starmie', 'corsola', 'cursola', 'binacle', 'barbaracle',
  'chinchou', 'lanturn', 'omanyte', 'omastar', 'kabuto', 'kabutops',
  'tirtouga', 'carracosta', 'wooper', 'quagsire', 'palpitoad', 'seismitoad', 'tympole',
  'wimpod', 'golisopod', 'dhelmise', 'wingull', 'pelipper', 'psyduck', 'golduck',
  'slowpoke', 'slowbro', 'slowking', 'poliwag', 'poliwhirl', 'poliwrath', 'politoed',
  'seel', 'dewgong', 'lapras', 'vaporeon', 'piplup', 'prinplup', 'empoleon',
  'spheal', 'sealeo', 'walrein', 'buizel', 'floatzel', 'ducklett', 'swanna',
  'dewpider', 'araquanid', 'surskit', 'lotad', 'lombre', 'ludicolo',
  'marill', 'azumarill', 'azurill', 'mudkip', 'marshtomp', 'swampert',
  'squirtle', 'wartortle', 'blastoise', 'totodile', 'croconaw', 'feraligatr',
  'oshawott', 'dewott', 'samurott', 'froakie', 'frogadier', 'greninja',
  'popplio', 'brionne', 'primarina', 'sobble', 'drizzile', 'inteleon',
  'quaxly', 'quaxwell', 'quaquaval', 'horsea', 'seadra', 'kingdra',
  'kyogre', 'manaphy', 'phione', 'suicune', 'palkia', 'keldeo', 'volcanion',
  'tapu_fini', 'urshifu', 'walking_wake', 'iron_bundle', 'palafin', 'finizen',
  'cramorant', 'eiscue', 'bibarel', 'shellos', 'gastrodon', 'panpour', 'simipour'
]);

const FISHING_FALLBACK_WATER_SPECIES = [
  { id: 'magikarp',   name: 'MAGIKARP',   level: 7,  edible: true  },
  { id: 'goldeen',    name: 'GOLDEEN',    level: 10, edible: true  },
  { id: 'tentacool',  name: 'TENTACOOL',  level: 11, edible: false },
  { id: 'krabby',     name: 'KRABBY',     level: 13, edible: true  },
  { id: 'shellder',   name: 'SHELLDER',   level: 14, edible: true  },
  { id: 'staryu',     name: 'STARYU',     level: 16, edible: false },
  { id: 'finneon',    name: 'FINNEON',    level: 18, edible: true  },
  { id: 'barboach',   name: 'BARBOACH',   level: 20, edible: true  },
  { id: 'qwilfish',   name: 'QWILFISH',   level: 22, edible: false },
  { id: 'mareanie',   name: 'MAREANIE',   level: 24, edible: false },
  { id: 'clauncher',  name: 'CLAUNCHER',  level: 26, edible: true  },
  { id: 'frillish',   name: 'FRILLISH',   level: 30, edible: false },
  { id: 'octillery',  name: 'OCTILLERY',  level: 34, edible: true  },
  { id: 'pyukumuku',  name: 'PYUKUMUKU',  level: 35, edible: false },
  { id: 'veluza',     name: 'VELUZA',     level: 40, edible: true  },
  { id: 'toxapex',    name: 'TOXAPEX',    level: 42, edible: false },
  { id: 'relicanth',  name: 'RELICANTH',  level: 48, edible: true  },
  { id: 'dondozo',    name: 'DONDOZO',    level: 54, edible: true  }
];

let _fishModalOpen = false;
let _fishWasOnMat = false;
let _fishRafId = null;
let _fishLastTs = 0;
let _fishAudio = null;
let _fishSpaceHeld = false;
let _fishMoveLeftHeld = false;
let _fishMoveRightHeld = false;
let _fishCachedMapId = null;
let _fishPlacement = { ...FISHING_YACHT_DEFAULT_PLACEMENT };
let _fishOceanInitialized = false;

const _fishSpriteCache = new Map();
let _fishState = null;

function getFishingBestScore() {
  try {
    return Math.max(0, parseInt(localStorage.getItem(FISHING_BEST_SCORE_KEY) || '0', 10) || 0);
  } catch (e) {
    return 0;
  }
}

function saveFishingBestScore(score) {
  if (score > getFishingBestScore()) {
    try { localStorage.setItem(FISHING_BEST_SCORE_KEY, String(score)); } catch (e) {}
  }
}

function getCeladonAtollMapId() {
  if (_fishCachedMapId) return _fishCachedMapId;
  if (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS) {
    for (const [k, m] of Object.entries(WORLD_MAPS)) {
      if (m && typeof m.name === 'string' && m.name.toLowerCase().includes('celadon atoll')) {
        _fishCachedMapId = k.toUpperCase();
        return _fishCachedMapId;
      }
    }
  }
  return 'TUVALU';
}

function canPlayerSurfToYacht() {
  return (typeof isSurfUnlocked === 'function') ? Boolean(isSurfUnlocked()) : true;
}

function setMapTileChar(mapObj, col, row, ch) {
  if (!mapObj || !Array.isArray(mapObj.rows)) return;
  if (row < 0 || row >= mapObj.rows.length) return;
  const rowStr = mapObj.rows[row];
  if (!rowStr || col < 0 || col >= rowStr.length) return;
  // Never overwrite border exit tiles ('E')
  if (rowStr.charAt(col) === 'E') return;
  mapObj.rows[row] = rowStr.slice(0, col) + ch + rowStr.slice(col + 1);
}

function ensureCeladonOceanYachtPlacement() {
  if (_fishOceanInitialized) return;
  const targetMapId = getCeladonAtollMapId();

  // 1. Suppress any legacy non-interactive monument on Celadon Atoll
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) {
    Object.keys(MONUMENT_DEFS).forEach(k => {
      const m = MONUMENT_DEFS[k];
      if (m && String(m.mapId || '').toUpperCase() === targetMapId) {
        m.mapId = '__REPLACED_BY_FISHING_YACHT__';
      }
    });
  }
  if (typeof NON_INTERACTIVE_MONUMENTS !== 'undefined' && Array.isArray(NON_INTERACTIVE_MONUMENTS)) {
    for (let i = NON_INTERACTIVE_MONUMENTS.length - 1; i >= 0; i--) {
      if (String(NON_INTERACTIVE_MONUMENTS[i]?.mapId || '').toUpperCase() === targetMapId) {
        NON_INTERACTIVE_MONUMENTS.splice(i, 1);
      }
    }
  }

  // 2. Scan Celadon Atoll's rows for the richest open-ocean ('W') 4x4 berth!
  const mapObj = (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS) ? WORLD_MAPS[targetMapId] : null;
  if (!mapObj || !Array.isArray(mapObj.rows) || mapObj.rows.length < 10) {
    _fishOceanInitialized = true;
    return;
  }

  const rows = mapObj.rows;
  const numRows = rows.length;
  const numCols = rows[0].length;
  const blockedNpcs = new Set();
  const addNpcCoords = (arr) => {
    if (!Array.isArray(arr)) return;
    arr.forEach(n => {
      if (n && typeof n.x === 'number' && typeof n.y === 'number') {
        blockedNpcs.add(`${n.x},${n.y}`);
      }
    });
  };
  addNpcCoords(mapObj.npcs);
  addNpcCoords(mapObj.pokeNpcs);
  blockedNpcs.add('13,12'); // Default Fly arrival tile

  let bestScore = -1e9;
  let bestCandidate = null;

  for (let y = 1; y <= numRows - 5; y++) {
    for (let x = 1; x <= numCols - 5; x++) {
      // Check both South boarding mat (y+4) and North boarding mat (y-1)
      const doorOptions = [];
      if (y + 4 <= numRows - 2) doorOptions.push(y + 4);
      if (y - 1 >= 1) doorOptions.push(y - 1);

      // Verify 4x4 footprint has no 'E' exits and no NPCs
      let validFootprint = true;
      let hullWaterCount = 0;
      for (let r = y; r < y + 4 && validFootprint; r++) {
        for (let c = x; c < x + 4; c++) {
          const ch = rows[r].charAt(c);
          if (ch === 'E' || blockedNpcs.has(`${c},${r}`)) {
            validFootprint = false;
            break;
          }
          if (ch === 'W') hullWaterCount++;
        }
      }
      if (!validFootprint) continue;

      for (const doorY of doorOptions) {
        const d1 = rows[doorY].charAt(x + 1);
        const d2 = rows[doorY].charAt(x + 2);
        if (d1 === 'E' || d2 === 'E' || blockedNpcs.has(`${x + 1},${doorY}`) || blockedNpcs.has(`${x + 2},${doorY}`)) {
          continue;
        }

        let score = hullWaterCount * 12;
        if (d1 === 'W') score += 35;
        if (d2 === 'W') score += 35;

        // Score surrounding ocean tiles around the boarding mat so it sits cleanly in the sea
        const approachY = doorY > y ? doorY + 1 : doorY - 1;
        const ring = [
          [x, doorY], [x + 3, doorY],
          [x + 1, approachY], [x + 2, approachY],
          [x, approachY], [x + 3, approachY]
        ];
        ring.forEach(([rc, rr]) => {
          if (rr >= 0 && rr < numRows && rc >= 0 && rc < numCols) {
            if (rows[rr].charAt(rc) === 'W') score += 10;
          }
        });

        // Slight tie-breaker for South boarding mat (classic look) & scenic ocean corners
        if (doorY > y) score += 4;
        if (x >= 16 || x <= 6 || y <= 4 || y >= numRows - 8) score += 5;

        if (score > bestScore) {
          bestScore = score;
          bestCandidate = { x, y, w: 4, h: 4, doorX: x + 1, doorW: 2, doorY };
        }
      }
    }
  }

  if (bestCandidate) {
    _fishPlacement = bestCandidate;
  }

  // 3. Guarantee the 4x4 yacht berth AND its 2-tile boarding mat sit strictly on 'W' ocean tiles
  //    so players MUST have SURF unlocked to swim out and board!
  const p = _fishPlacement;
  for (let r = p.y; r < p.y + p.h; r++) {
    for (let c = p.x; c < p.x + p.w; c++) {
      setMapTileChar(mapObj, c, r, 'W');
    }
  }
  setMapTileChar(mapObj, p.doorX, p.doorY, 'W');
  setMapTileChar(mapObj, p.doorX + 1, p.doorY, 'W');

  // Ensure a 1-tile ocean water collar around the boarding mat (never blocking NPCs or exits)
  const collarY = p.doorY > p.y ? p.doorY + 1 : p.doorY - 1;
  [[p.doorX - 1, p.doorY], [p.doorX + 2, p.doorY], [p.doorX, collarY], [p.doorX + 1, collarY]].forEach(([cc, rr]) => {
    if (rr >= 1 && rr < numRows - 1 && cc >= 1 && cc < numCols - 1 && !blockedNpcs.has(`${cc},${rr}`)) {
      setMapTileChar(mapObj, cc, rr, 'W');
    }
  });

  // Invalidate cached map thumbnail so Celadon Atoll's Grand Map thumbnail reflects the ocean berth
  if (typeof _mapThumbnailCache !== 'undefined' && _mapThumbnailCache[targetMapId]) {
    delete _mapThumbnailCache[targetMapId];
  }
  _fishOceanInitialized = true;
}

function isCeladonAtollMap() {
  if (typeof state === 'undefined' || !state) return false;
  const curId = String(state.currentMapId || '').toUpperCase();
  if (!curId) return false;
  if (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[curId] && typeof WORLD_MAPS[curId].name === 'string') {
    if (WORLD_MAPS[curId].name.toLowerCase().includes('celadon atoll')) return true;
  }
  return curId === getCeladonAtollMapId();
}

function isFishingYachtBlockedTile(col, row) {
  if (!isCeladonAtollMap()) return false;
  ensureCeladonOceanYachtPlacement();
  const p = _fishPlacement;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isFishingYachtEntranceTile(col, row) {
  if (!isCeladonAtollMap()) return false;
  ensureCeladonOceanYachtPlacement();
  const p = _fishPlacement;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtFishingYachtEntrance() {
  if (!isCeladonAtollMap() || !state.playerWorld) return false;
  ensureCeladonOceanYachtPlacement();
  const p = _fishPlacement;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isFishingYachtEntranceTile(pw.gridX, pw.gridY);
  const facingYacht = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingYacht;
}

function pollFishingYachtEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _fishWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isFishingYachtEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_fishWasOnMat && !state.busy && !_fishModalOpen) {
    _fishWasOnMat = true;
    window.openFishingYachtModal();
  } else if (!onMat) {
    _fishWasOnMat = false;
  }
}

/********************************************************************
 * OVERWORLD 4x4 OCEAN FISHING YACHT MONUMENT RENDERING
 ********************************************************************/
function drawFishingYachtMonumentOnCanvas(ctx) {
  if (!isCeladonAtollMap()) return;
  ensureCeladonOceanYachtPlacement();

  const p = _fishPlacement;
  const nowMs = performance.now();
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts; // 128
  const h = p.h * ts; // 128
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const bob = Math.round(Math.sin(nowMs / 380) * 2.2);

  ctx.save();

  // 1. Floating Ocean Boarding Buoy Mat in the Sea (requires Surf to reach!)
  const pulse = Math.sin(nowMs / 240) * 0.25 + 0.75;
  ctx.fillStyle = `rgba(224, 242, 254, ${(pulse * 0.65).toFixed(2)})`;
  ctx.fillRect(dx + 2, dy + 4, dw - 4, ts - 8);
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(dx + 5, dy + 6, dw - 10, ts - 12);
  // Twin floating orange/white maritime boarding buoys + wooden swim ladder rungs
  ctx.fillStyle = '#f97316';
  ctx.fillRect(dx + 6, dy + 7, 8, ts - 14);
  ctx.fillRect(dx + dw - 14, dy + 7, 8, ts - 14);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + 18, dy + 10, dw - 36, 4);
  ctx.fillRect(dx + 18, dy + 18, dw - 36, 4);

  // 2. Natural Ocean Foam & Shimmer Rings Directly Around the Yacht Hull
  const wakeShift = Math.floor(nowMs / 240) % 14;
  ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
  ctx.fillRect(x + 8 + wakeShift, y + h - 22, 18, 3);
  ctx.fillRect(x + w - 34 - wakeShift, y + h - 18, 18, 3);
  ctx.fillRect(x + 20, y + h - 10, w - 40, 3);

  // 3. Sleek 4x4 Pixel Fishing Yacht Hull Floating Directly in the Ocean!
  const hy = y + 66 + bob;
  // Deep ocean keel reflection shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 14, hy + 27, 98, 9);
  // White ocean splash foam along waterline
  ctx.fillStyle = 'rgba(240, 249, 255, 0.85)';
  ctx.fillRect(x + 12, hy + 25, 102, 4);
  // Crimson anti-fouling waterline
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + 16, hy + 22, 94, 5);
  // Bright white sportfisher yacht hull with pointed bow
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 12, hy + 4, 90, 18);
  ctx.fillRect(x + 102, hy + 4, 10, 14);
  ctx.fillRect(x + 112, hy + 4, 6, 8);
  // Navy racing stripe & gold accent trim
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(x + 12, hy + 12, 100, 5);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + 12, hy + 17, 96, 2);
  // Teak aft fishing deck
  ctx.fillStyle = '#d97706';
  ctx.fillRect(x + 14, hy, 28, 4);

  // 4. Mid-deck Cabin & Flybridge Tower
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x + 42, hy - 16, 52, 20);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 48, hy - 12, 16, 8);
  ctx.fillRect(x + 68, hy - 12, 20, 8);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 50, hy - 10, 12, 4);
  ctx.fillRect(x + 70, hy - 10, 16, 4);

  // Upper Flybridge canopy + Radar Arch
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 52, hy - 30, 34, 14);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(x + 48, hy - 34, 42, 5);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + 65, hy - 44, 4, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 61, hy - 46, 12, 3);

  // Fluttering ocean burgee flag on mast
  const flagWave = Math.floor(nowMs / 240) % 2;
  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(x + 69, hy - 44 + flagWave, 14, 5);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(x + 75, hy - 43 + flagWave, 6, 3);

  // 5. Twin Angled Fishing Outrigger Rods off the stern with lines dipping into the sea
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 28, hy);
  ctx.lineTo(x + 10, hy - 26);
  ctx.moveTo(x + 36, hy);
  ctx.lineTo(x + 20, hy - 30);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 10, hy - 26);
  ctx.lineTo(x + 10, hy + 26);
  ctx.moveTo(x + 20, hy - 30);
  ctx.lineTo(x + 20, hy + 26);
  ctx.stroke();

  ctx.restore();
  pollFishingYachtEntranceStep();
}

/********************************************************************
 * WATER POKÉMON SPRITE CACHE, SIZE/WEIGHT SCALING & CLASSIFICATION
 ********************************************************************/
function getFishingSpriteCanvas(monId) {
  const cleanId = String(monId || 'magikarp').toLowerCase();
  if (_fishSpriteCache.has(cleanId)) return _fishSpriteCache.get(cleanId);

  let art = null;
  if (typeof getMonsterPixelData === 'function') art = getMonsterPixelData(cleanId);
  if (!art && typeof state !== 'undefined' && state?.customSprites?.[cleanId]) art = state.customSprites[cleanId];
  if (!art && typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[cleanId]) art = MONSTER_PIXELS[cleanId];
  if (!art && typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[cleanId]) art = DEFAULT_MONSTER_PIXELS[cleanId];
  if (!art || !art.grid || !art.palette) return null;

  const cvs = document.createElement('canvas');
  cvs.width = 16;
  cvs.height = 16;
  const ctx = cvs.getContext('2d');
  for (let r = 0; r < 16; r++) {
    const row = art.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && art.palette[ch]) {
        ctx.fillStyle = art.palette[ch];
        ctx.fillRect(c, r, 1, 1);
      }
    }
  }
  _fishSpriteCache.set(cleanId, cvs);
  return cvs;
}

function classifyWaterPokemonEdible(speciesId) {
  const clean = String(speciesId || '').toLowerCase();
  if (FISHING_EDIBLE_WATER_IDS.has(clean)) return true;
  if (FISHING_NON_EDIBLE_WATER_IDS.has(clean)) return false;
  let h = 0;
  for (let i = 0; i < clean.length; i++) h = (h * 31 + clean.charCodeAt(i)) % 97;
  return (h % 2 === 0);
}

let _fishingWaterCatalog = null;
function getFishingWaterCatalog() {
  if (_fishingWaterCatalog) return _fishingWaterCatalog;
  const list = [];
  if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
    MONSTER_SPECIES.forEach(sp => {
      if (!sp || String(sp.type || '').toUpperCase() !== 'WATER') return;
      const id = String(sp.id || '').toLowerCase();
      if (!id) return;
      const lvl = Math.max(5, Math.min(75, Number(sp.level) || 12));
      list.push({
        id,
        name: String(sp.name || id).toUpperCase(),
        level: lvl,
        edible: classifyWaterPokemonEdible(id)
      });
    });
  }
  if (list.length < 8) {
    _fishingWaterCatalog = FISHING_FALLBACK_WATER_SPECIES.slice();
  } else {
    _fishingWaterCatalog = list;
  }
  return _fishingWaterCatalog;
}

function pickDepthForFishLevel(level) {
  // Lower level -> closer to surface (114..185); Higher level -> deeper (265..364)
  const norm = Math.max(0, Math.min(1, (level - 6) / 48));
  const baseY = 118 + norm * 238;
  const jitter = (Math.random() - 0.5) * 24;
  return Math.max(114, Math.min(364, Math.round(baseY + jitter)));
}

function computeFishSizeAndWeight(level) {
  // All fishing Pokémon render at the same uniform size (32x32), while higher levels remain heavier!
  const norm = Math.max(0, Math.min(1, (level - 5) / 50));
  const size = FISH_UNIFORM_SIZE;
  const heaviness = norm;
  const weightKg = Math.max(1.5, +(2.0 + Math.pow(heaviness, 2.05) * 215 + Math.random() * 6).toFixed(1));
  const weightTier = heaviness >= 0.72
    ? 'GIANT'
    : (heaviness >= 0.45 ? 'HEAVY' : (heaviness >= 0.22 ? 'MEDIUM' : 'LIGHT'));
  return { size, heaviness, weightKg, weightTier };
}

/********************************************************************
 * AUDIO MANAGEMENT (audio/sea.mp3)
 ********************************************************************/
function stopFishingBgm() {
  if (_fishAudio) {
    try {
      _fishAudio.pause();
      _fishAudio.currentTime = 0;
    } catch (e) {}
  }
}

function playFishingBgm() {
  if (!_fishModalOpen) return;
  if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
  stopFishingBgm();

  const trySrc = (idx) => {
    if (!_fishModalOpen) return;
    if (idx >= FISHING_BGM_SOURCES.length) {
      if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
        sfx.startBGM(getCeladonAtollMapId());
      }
      return;
    }
    try {
      const a = new Audio(FISHING_BGM_SOURCES[idx]);
      a.loop = true;
      a.volume = 0.5;
      _fishAudio = a;
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (_fishAudio === a && _fishModalOpen) trySrc(idx + 1);
        });
      }
    } catch (e) {
      trySrc(idx + 1);
    }
  };
  trySrc(0);
}

/********************************************************************
 * FISHING GAME STATE & SIMULATION (MOVABLE YACHT + HEAVY BIG FISH)
 ********************************************************************/
function spawnSwimmingFish(initialAcrossScreen = false, forceEdible = null, tierBand = null) {
  const catalog = getFishingWaterCatalog();
  let pool = catalog;

  if (forceEdible !== null) {
    const byEdible = pool.filter(f => f.edible === forceEdible);
    if (byEdible.length > 0) pool = byEdible;
  }

  if (tierBand === 'SHALLOW') {
    const sub = pool.filter(f => f.level <= 16);
    if (sub.length > 0) pool = sub;
  } else if (tierBand === 'MID') {
    const sub = pool.filter(f => f.level > 16 && f.level <= 32);
    if (sub.length > 0) pool = sub;
  } else if (tierBand === 'DEEP') {
    const sub = pool.filter(f => f.level > 32);
    if (sub.length > 0) pool = sub;
  }

  const sp = pool[Math.floor(Math.random() * pool.length)] || FISHING_FALLBACK_WATER_SPECIES[0];
  const dir = Math.random() < 0.5 ? 1 : -1;
  const { size, heaviness, weightKg, weightTier } = computeFishSizeAndWeight(sp.level);

  const startX = initialAcrossScreen
    ? (46 + Math.random() * (FISH_CANVAS_W - 92))
    : (dir === 1 ? -size : FISH_CANVAS_W + size);
  const y = pickDepthForFishLevel(sp.level);

  // Slower, serene ocean swimming (bigger heavier deep fish glide even more slowly!)
  const speed = Math.max(8, (15.5 - heaviness * 5.5) + Math.random() * 8.5);

  return {
    uid: (_fishState ? _fishState.nextUid++ : Math.floor(Math.random() * 99999)),
    id: sp.id,
    name: sp.name,
    level: sp.level,
    edible: sp.edible,
    x: startX,
    y,
    baseY: y,
    dir,
    speed,
    bobPhase: Math.random() * Math.PI * 2,
    size,
    heaviness,
    weightKg,
    weightTier
  };
}

function getBoatRodTipX(boatX, facingDir) {
  return boatX + (facingDir >= 0 ? 44 : -44);
}

function createFreshFishingState() {
  const startBoatX = FISH_CANVAS_W / 2;
  _fishState = {
    score: 0,
    best: getFishingBestScore(),
    caughtEdible: 0,
    caughtNonEdible: 0,
    escapedCount: 0,
    boatX: startBoatX,
    boatDir: 1, // 1 = facing right, -1 = facing left
    boatVelX: 0,
    hookX: getBoatRodTipX(startBoatX, 1),
    hookY: FISH_MIN_HOOK_Y,
    mode: 'FISHING', // 'FISHING' | 'REELING'
    hookedFish: null,
    reelTotalSteps: 0,
    reelDoneSteps: 0,
    reelStartY: FISH_MIN_HOOK_Y,
    reelTimer: 0,
    reelMaxTimer: 7,
    currentPrompt: null,
    promptFlash: '',
    promptFlashTimer: 0,
    fishes: [],
    bubbles: Array.from({ length: 24 }, (_, i) => ({
      x: (i * 47 + 19) % FISH_CANVAS_W,
      y: FISH_SURFACE_Y + 20 + ((i * 61) % (FISH_CANVAS_H - FISH_SURFACE_Y - 24)),
      r: (i % 3) + 1.5,
      spd: 11 + (i % 5) * 4
    })),
    wakeFoam: [],
    floatingTexts: [],
    recentLog: [],
    nextUid: 1
  };

  const initialPlan = [
    ['SHALLOW', true], ['SHALLOW', true], ['SHALLOW', false], ['SHALLOW', true],
    ['MID', true],     ['MID', false],    ['MID', true],      ['MID', false],
    ['DEEP', true],    ['DEEP', true],    ['DEEP', false],    ['DEEP', true]
  ];
  initialPlan.forEach(([band, edible]) => {
    _fishState.fishes.push(spawnSwimmingFish(true, edible, band));
  });

  return _fishState;
}

function generateNextMultilingualPrompt(prevDir = null) {
  const dirs = ['up', 'down', 'left', 'right'];
  let chosenDir = dirs[Math.floor(Math.random() * dirs.length)];
  if (prevDir && Math.random() < 0.65) {
    const others = dirs.filter(d => d !== prevDir);
    chosenDir = others[Math.floor(Math.random() * others.length)];
  }
  const langObj = FISHING_DIRECTION_LANGS[Math.floor(Math.random() * FISHING_DIRECTION_LANGS.length)];
  return {
    dir: chosenDir,
    lang: langObj.lang,
    rtl: langObj.dir === 'rtl',
    word: langObj.words[chosenDir],
    phonetic: langObj.phonetic ? langObj.phonetic[chosenDir] : ''
  };
}

function startFishReelChallenge(fish) {
  if (!_fishState || !fish) return;
  _fishSpaceHeld = false;
  _fishMoveLeftHeld = false;
  _fishMoveRightHeld = false;
  _fishState.mode = 'REELING';
  _fishState.hookedFish = fish;
  _fishState.reelStartY = Math.max(FISH_MIN_HOOK_Y + 24, fish.y);
  _fishState.hookY = Math.max(FISH_MIN_HOOK_Y + 24, fish.y);

  // Bigger & heavier high-level fish need more arrow-key hauls and pull downward harder!
  const steps = Math.max(3, Math.min(9, Math.round(3 + fish.heaviness * 5.5)));
  _fishState.reelTotalSteps = steps;
  _fishState.reelDoneSteps = 0;
  _fishState.reelMaxTimer = Math.max(6.0, 8.2 - fish.heaviness * 1.4);
  _fishState.reelTimer = _fishState.reelMaxTimer;
  _fishState.currentPrompt = generateNextMultilingualPrompt(null);
  _fishState.promptFlash = '';
  _fishState.promptFlashTimer = 0;

  _fishState.fishes = _fishState.fishes.filter(f => f.uid !== fish.uid);

  if (typeof sfx !== 'undefined') sfx.npcChime();
  _fishState.floatingTexts.push({
    x: _fishState.hookX,
    y: _fishState.hookY - 18,
    text: `BITE! ${fish.name} (${fish.weightKg}kg)`,
    color: '#fde047',
    life: 1.25
  });
  updateFishingHudUI();
}

function completeFishCatch(fish) {
  if (!_fishState || !fish) return;
  const depthBonus = Math.round(((_fishState.reelStartY - FISH_MIN_HOOK_Y) / (FISH_MAX_HOOK_Y - FISH_MIN_HOOK_Y)) * 45);
  const weightBonus = Math.round(fish.heaviness * 65);
  const pts = Math.max(15, 20 + Math.round(fish.level * 1.8) + depthBonus + weightBonus);

  if (fish.edible) {
    _fishState.score += pts;
    _fishState.caughtEdible++;
    if (_fishState.score > _fishState.best) {
      _fishState.best = _fishState.score;
      saveFishingBestScore(_fishState.best);
    }
    if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();
    _fishState.floatingTexts.push({
      x: _fishState.boatX,
      y: FISH_SURFACE_Y - 18,
      text: `EDIBLE! ${fish.name} (${fish.weightKg}kg) +${pts}`,
      color: '#4ade80',
      life: 1.9
    });
    _fishState.recentLog.unshift({
      text: `+${pts} PTS • ${fish.name} Lv${fish.level} (${fish.weightKg}kg) — EDIBLE!`,
      good: true
    });
  } else {
    const penalty = Math.max(15, 15 + Math.round(fish.level * 1.2 + fish.heaviness * 25));
    _fishState.score -= penalty;
    _fishState.caughtNonEdible++;
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _fishState.floatingTexts.push({
      x: _fishState.boatX,
      y: FISH_SURFACE_Y - 18,
      text: `NON-EDIBLE! ${fish.name} -${penalty}`,
      color: '#f87171',
      life: 1.9
    });
    _fishState.recentLog.unshift({
      text: `-${penalty} PTS • ${fish.name} Lv${fish.level} (${fish.weightKg}kg) — NON-EDIBLE!`,
      good: false
    });
  }

  if (_fishState.recentLog.length > 6) _fishState.recentLog.pop();

  _fishState.mode = 'FISHING';
  _fishState.hookedFish = null;
  _fishState.currentPrompt = null;
  _fishState.hookY = FISH_MIN_HOOK_Y;
  const band = Math.random() < 0.34 ? 'SHALLOW' : (Math.random() < 0.68 ? 'MID' : 'DEEP');
  _fishState.fishes.push(spawnSwimmingFish(false, Math.random() < 0.62, band));
  updateFishingHudUI();
}

function handleFishEscape() {
  if (!_fishState || !_fishState.hookedFish) return;
  const fish = _fishState.hookedFish;
  _fishState.escapedCount++;
  if (typeof sfx !== 'undefined') sfx.blip();
  _fishState.floatingTexts.push({
    x: _fishState.hookX,
    y: Math.max(115, _fishState.hookY - 14),
    text: `${fish.name} SNAPPED FREE!`,
    color: '#fbbf24',
    life: 1.35
  });
  _fishState.recentLog.unshift({
    text: `ESCAPED • ${fish.name} Lv${fish.level} (${fish.weightKg}kg) broke loose!`,
    neutral: true
  });
  if (_fishState.recentLog.length > 6) _fishState.recentLog.pop();

  _fishState.mode = 'FISHING';
  _fishState.hookedFish = null;
  _fishState.currentPrompt = null;
  _fishState.hookY = FISH_MIN_HOOK_Y;
  const band = Math.random() < 0.34 ? 'SHALLOW' : (Math.random() < 0.68 ? 'MID' : 'DEEP');
  _fishState.fishes.push(spawnSwimmingFish(false, Math.random() < 0.62, band));
  updateFishingHudUI();
}

function handleFishingDirectionInput(dirKey) {
  if (!_fishModalOpen || !_fishState || _fishState.mode !== 'REELING' || !_fishState.currentPrompt) return;
  const expected = _fishState.currentPrompt.dir;
  const fish = _fishState.hookedFish;
  const heaviness = fish ? fish.heaviness : 0.3;

  if (dirKey === expected) {
    _fishState.reelDoneSteps++;
    _fishState.promptFlash = 'GOOD';
    _fishState.promptFlashTimer = 0.25;
    // Heavy fish still grant enough time to read the foreign word, but resist being hauled up!
    _fishState.reelTimer = Math.min(_fishState.reelMaxTimer, _fishState.reelTimer + (1.75 - heaviness * 0.25));

    // Haul upward: lighter fish zip up fast, heavy giants lift in heavier, shorter hauls!
    const totalClimb = Math.max(30, _fishState.reelStartY - FISH_MIN_HOOK_Y);
    const hoist = (totalClimb / Math.max(1, _fishState.reelTotalSteps)) * (1.25 - heaviness * 0.25);
    _fishState.hookY = Math.max(FISH_MIN_HOOK_Y, _fishState.hookY - hoist);

    if (typeof sfx !== 'undefined') sfx.blip();

    if (_fishState.reelDoneSteps >= _fishState.reelTotalSteps) {
      _fishState.hookY = FISH_MIN_HOOK_Y;
      completeFishCatch(fish);
    } else {
      _fishState.currentPrompt = generateNextMultilingualPrompt(expected);
      updateFishingHudUI();
    }
  } else {
    _fishState.promptFlash = 'BAD';
    _fishState.promptFlashTimer = 0.28;
    _fishState.reelTimer = Math.max(0, _fishState.reelTimer - (1.25 + heaviness * 0.45));
    // Heavy fish yank the hook noticeably deeper on a wrong arrow key!
    _fishState.hookY = Math.min(FISH_MAX_HOOK_Y, _fishState.hookY + 12 + heaviness * 22);
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    if (_fishState.reelTimer <= 0) {
      handleFishEscape();
    } else {
      updateFishingHudUI();
    }
  }
}

function stepFishingSimulation(rawDt) {
  if (!_fishState) return;
  const dt = Math.min(0.05, rawDt);

  // 1. Bubbles & Yacht Wake Foam
  _fishState.bubbles.forEach(b => {
    b.y -= b.spd * dt;
    if (b.y < FISH_SURFACE_Y + 6) {
      b.y = FISH_CANVAS_H - 6;
      b.x = Math.random() * FISH_CANVAS_W;
    }
  });
  _fishState.wakeFoam.forEach(wf => { wf.life -= dt; wf.r += 10 * dt; });
  _fishState.wakeFoam = _fishState.wakeFoam.filter(wf => wf.life > 0);

  // 2. Free-swimming Water Pokémon (slow, serene glides)
  const nowSec = performance.now() / 1000;
  _fishState.fishes.forEach(f => {
    f.x += f.dir * f.speed * dt;
    f.y = f.baseY + Math.sin(nowSec * 1.45 + f.bobPhase) * 4.5;
  });

  _fishState.fishes = _fishState.fishes.filter(f => f.x > -72 && f.x < FISH_CANVAS_W + 72);
  while (_fishState.fishes.length < 12) {
    const shallowCount = _fishState.fishes.filter(f => f.level <= 16).length;
    const deepCount = _fishState.fishes.filter(f => f.level > 32).length;
    const band = shallowCount < 4 ? 'SHALLOW' : (deepCount < 4 ? 'DEEP' : 'MID');
    const edibleCount = _fishState.fishes.filter(f => f.edible).length;
    const wantEdible = edibleCount < 7;
    _fishState.fishes.push(spawnSwimmingFish(false, wantEdible, band));
  }

  // 3. Movable Yacht + Hook motion & Bite Detection
  if (_fishState.mode === 'FISHING') {
    let moveDir = 0;
    if (_fishMoveLeftHeld) moveDir -= 1;
    if (_fishMoveRightHeld) moveDir += 1;

    if (moveDir !== 0) {
      _fishState.boatDir = moveDir;
      _fishState.boatVelX = moveDir * FISH_BOAT_SPEED;
      _fishState.boatX = Math.max(FISH_BOAT_MIN_X, Math.min(FISH_BOAT_MAX_X, _fishState.boatX + _fishState.boatVelX * dt));
      if (Math.random() < 0.45) {
        _fishState.wakeFoam.push({
          x: _fishState.boatX - moveDir * 44,
          y: FISH_SURFACE_Y + 1,
          r: 3,
          life: 0.45,
          maxLife: 0.45
        });
      }
    } else {
      _fishState.boatVelX *= 0.82;
    }

    // Hook trails smoothly beneath the movable yacht's rod tip!
    const targetHookX = getBoatRodTipX(_fishState.boatX, _fishState.boatDir);
    _fishState.hookX += (targetHookX - _fishState.hookX) * Math.min(1, dt * 8.5);

    if (_fishSpaceHeld) {
      _fishState.hookY = Math.min(FISH_MAX_HOOK_Y, _fishState.hookY + 145 * dt);
    } else {
      _fishState.hookY = Math.max(FISH_MIN_HOOK_Y, _fishState.hookY - 165 * dt);
    }

    if (_fishState.hookY > FISH_MIN_HOOK_Y + 8) {
      for (let i = 0; i < _fishState.fishes.length; i++) {
        const f = _fishState.fishes[i];
        const hitDist = f.size * 0.48 + 7;
        if (Math.hypot(f.x - _fishState.hookX, f.y - _fishState.hookY) <= hitDist) {
          startFishReelChallenge(f);
          break;
        }
      }
    }
  } else if (_fishState.mode === 'REELING') {
    _fishState.reelTimer = Math.max(0, _fishState.reelTimer - dt);
    // Heavy fish actively pull the line downward between player inputs!
    if (_fishState.hookedFish) {
      const heavyDrag = 5 + _fishState.hookedFish.heaviness * 22;
      _fishState.hookY = Math.min(FISH_MAX_HOOK_Y, _fishState.hookY + heavyDrag * dt);
    }
    if (_fishState.promptFlashTimer > 0) {
      _fishState.promptFlashTimer = Math.max(0, _fishState.promptFlashTimer - dt);
      if (_fishState.promptFlashTimer === 0) _fishState.promptFlash = '';
    }
    const timerBar = document.getElementById('fishReelTimerBar');
    if (timerBar) {
      const pct = Math.max(0, Math.min(100, (_fishState.reelTimer / Math.max(0.1, _fishState.reelMaxTimer)) * 100));
      timerBar.style.width = `${pct.toFixed(1)}%`;
      timerBar.className = `h-full transition-all duration-75 ${pct > 45 ? 'bg-emerald-400' : (pct > 22 ? 'bg-amber-400' : 'bg-rose-500')}`;
    }
    if (_fishState.reelTimer <= 0) {
      handleFishEscape();
    }
  }

  // 4. Floating texts
  _fishState.floatingTexts.forEach(ft => { ft.y -= 20 * dt; ft.life -= dt; });
  _fishState.floatingTexts = _fishState.floatingTexts.filter(ft => ft.life > 0);
}

function drawFishingSceneCanvas(ctx, nowMs) {
  if (!_fishState) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Tropical Celadon Atoll Sky (0..86)
  const sky = ctx.createLinearGradient(0, 0, 0, FISH_SURFACE_Y);
  sky.addColorStop(0, '#0284c7');
  sky.addColorStop(0.65, '#38bdf8');
  sky.addColorStop(1, '#bae6fd');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FISH_CANVAS_W, FISH_SURFACE_Y);

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(496, 30, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
  ctx.beginPath();
  ctx.arc(496, 30, 26, 0, Math.PI * 2);
  ctx.fill();

  const cShift = (nowMs / 95) % (FISH_CANVAS_W + 90);
  [[70, 22], [230, 16], [390, 28]].forEach(([cx, cy]) => {
    const px = ((cx + cShift) % (FISH_CANVAS_W + 80)) - 40;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(px, cy, 38, 9);
    ctx.fillRect(px + 8, cy - 5, 20, 6);
  });

  ctx.fillStyle = '#0d9488';
  ctx.beginPath();
  ctx.ellipse(68, FISH_SURFACE_Y, 54, 10, 0, Math.PI, 0);
  ctx.ellipse(478, FISH_SURFACE_Y, 64, 12, 0, Math.PI, 0);
  ctx.fill();

  // 2. Underwater Depth Gradient (86..400)
  const sea = ctx.createLinearGradient(0, FISH_SURFACE_Y, 0, FISH_CANVAS_H);
  sea.addColorStop(0, '#06b6d4');
  sea.addColorStop(0.28, '#0284c7');
  sea.addColorStop(0.65, '#1d4ed8');
  sea.addColorStop(1, '#0f172a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, FISH_SURFACE_Y, FISH_CANVAS_W, FISH_CANVAS_H - FISH_SURFACE_Y);

  ctx.fillStyle = 'rgba(186, 230, 253, 0.08)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(70 + i * 130, FISH_SURFACE_Y);
    ctx.lineTo(125 + i * 130, FISH_SURFACE_Y);
    ctx.lineTo(75 + i * 130, 250);
    ctx.lineTo(20 + i * 130, 250);
    ctx.closePath();
    ctx.fill();
  }

  // Depth zone guides
  ctx.font = 'bold 7px "Press Start 2P", monospace';
  ctx.textAlign = 'left';
  [
    { y: 185, label: '30m REEF (MID LV • MEDIUM)' },
    { y: 278, label: '70m DEEP (HIGH LV • HEAVY)' }
  ].forEach(z => {
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.16)';
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, z.y);
    ctx.lineTo(FISH_CANVAS_W, z.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
    ctx.fillText(z.label, 8, z.y - 4);
  });
  ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
  ctx.fillText('10m SHALLOWS (LOW LV • LIGHT)', 8, 102);

  // Swaying seabed kelp
  for (let k = 0; k < 10; k++) {
    const kx = 24 + k * 56;
    const sway = Math.sin(nowMs / 520 + k) * 5;
    ctx.strokeStyle = k % 2 === 0 ? '#065f46' : '#047857';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(kx, FISH_CANVAS_H);
    ctx.quadraticCurveTo(kx + sway, FISH_CANVAS_H - 18, kx - sway * 0.6, FISH_CANVAS_H - 34);
    ctx.stroke();
  }

  // Rising bubbles
  ctx.fillStyle = 'rgba(224, 242, 254, 0.35)';
  _fishState.bubbles.forEach(b => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Yacht wake foam splashes
  _fishState.wakeFoam.forEach(wf => {
    const a = Math.max(0, wf.life / wf.maxLife) * 0.7;
    ctx.fillStyle = `rgba(240, 249, 255, ${a.toFixed(2)})`;
    ctx.fillRect(Math.round(wf.x - wf.r), Math.round(wf.y), Math.round(wf.r * 2), 3);
  });

  // 3. Movable Fishing Yacht Floating on Surface (tracks _fishState.boatX & boatDir!)
  const heavyStrainBob = (_fishState.mode === 'REELING' && _fishState.hookedFish)
    ? Math.sin(nowMs / 75) * (1.5 + _fishState.hookedFish.heaviness * 3.0)
    : Math.sin(nowMs / 360) * 2.2;
  const by = FISH_SURFACE_Y - 18 + heavyStrainBob;
  const rodTipX = getBoatRodTipX(_fishState.boatX, _fishState.boatDir);
  const rodBend = (_fishState.mode === 'REELING' && _fishState.hookedFish)
    ? (6 + _fishState.hookedFish.heaviness * 12)
    : 0;
  const rodTipY = by - 16 + rodBend;

  ctx.save();
  ctx.translate(Math.round(_fishState.boatX), Math.round(by));
  if (_fishState.boatDir < 0) ctx.scale(-1, 1);

  // Yacht drawn centered around local x = 0 (stern on +x side where angler casts at +44)
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-46, 16, 88, 4);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-52, 4, 96, 13);
  ctx.fillRect(-60, 4, 10, 8);
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(-54, 10, 96, 4);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(-50, 14, 90, 2);
  // Cabin + Flybridge
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(-34, -12, 50, 16);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(-28, -8, 17, 7);
  ctx.fillRect(-7, -8, 18, 7);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-20, -22, 30, 10);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-24, -24, 38, 4);
  // Angler on stern (+22..+30) holding rod extending to (+44, -16 + rodBend)
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(22, -10, 8, 6);
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(23, -4, 6, 5);
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(22, 1, 8, 6);

  // Curved fishing rod (bends harder when fighting a heavy giant fish!)
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.quadraticCurveTo(38, -18, 44, -16 + rodBend);
  ctx.stroke();

  ctx.restore();

  // Animated wave crest across surface
  ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
  const surfShift = (nowMs / 44) % 28;
  for (let wx = -28; wx < FISH_CANVAS_W + 28; wx += 28) {
    ctx.fillRect(Math.round(wx + surfShift), FISH_SURFACE_Y - 2, 16, 3);
  }

  // 4. Fishing Line, Bobber & Hook
  ctx.strokeStyle = _fishState.mode === 'REELING' ? '#fde047' : 'rgba(248, 250, 252, 0.9)';
  ctx.lineWidth = _fishState.mode === 'REELING' ? 2.2 : 1.5;
  ctx.beginPath();
  ctx.moveTo(rodTipX, rodTipY);
  if (_fishState.mode === 'REELING') {
    const wiggle = Math.sin(nowMs / 45) * (3 + (_fishState.hookedFish ? _fishState.hookedFish.heaviness * 4 : 2));
    ctx.quadraticCurveTo((rodTipX + _fishState.hookX) / 2 + wiggle, (rodTipY + _fishState.hookY) / 2, _fishState.hookX, _fishState.hookY);
  } else {
    ctx.quadraticCurveTo(rodTipX, (rodTipY + _fishState.hookY) * 0.52, _fishState.hookX, _fishState.hookY);
  }
  ctx.stroke();

  const bobberX = (rodTipX + _fishState.hookX) / 2;
  const bobberY = FISH_SURFACE_Y + Math.sin(nowMs / 210) * 1.5;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(bobberX, bobberY, 4.5, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(bobberX, bobberY, 4.5, 0, Math.PI);
  ctx.fill();

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(_fishState.hookX + 3, _fishState.hookY + 2, 5, 0, Math.PI * 1.15);
  ctx.stroke();
  ctx.fillStyle = '#fb7185';
  ctx.fillRect(_fishState.hookX - 2, _fishState.hookY - 3, 5, 5);

  // 5. Swimming Water Pokémon (Higher Levels = Bigger & Heavier!)
  ctx.textAlign = 'center';
  ctx.font = 'bold 6px "Press Start 2P", monospace';
  _fishState.fishes.forEach(f => {
    const spr = getFishingSpriteCanvas(f.id);
    ctx.save();
    ctx.translate(Math.round(f.x), Math.round(f.y));
    if (f.dir > 0) ctx.scale(-1, 1);
    if (spr) {
      ctx.drawImage(spr, -f.size / 2, -f.size / 2, f.size, f.size);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-f.size / 2, -f.size / 3, f.size, f.size * 0.66);
    }
    ctx.restore();

    const tagText = `Lv${f.level}`;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.fillRect(Math.round(f.x) - 16, Math.round(f.y + f.size / 2) + 1, 32, 9);
    ctx.fillStyle = f.heaviness >= 0.72 ? '#f59e0b' : (f.heaviness >= 0.45 ? '#fde047' : (f.level >= 18 ? '#7dd3fc' : '#e2e8f0'));
    ctx.fillText(tagText, Math.round(f.x), Math.round(f.y + f.size / 2) + 8);
  });

  // 6. Hooked Fish thrashing on the line while reeling up!
  if (_fishState.mode === 'REELING' && _fishState.hookedFish) {
    const hf = _fishState.hookedFish;
    const spr = getFishingSpriteCanvas(hf.id);
    const thrashMag = 4 + hf.heaviness * 5;
    const thrashX = Math.sin(nowMs / 55) * thrashMag;
    const thrashAngle = Math.sin(nowMs / 65) * (0.2 + hf.heaviness * 0.14);
    ctx.save();
    ctx.translate(Math.round(_fishState.hookX + thrashX), Math.round(_fishState.hookY + hf.size * 0.35));
    ctx.rotate(thrashAngle);
    if (spr) {
      ctx.drawImage(spr, -hf.size / 2, -hf.size / 2, hf.size, hf.size);
    }
    ctx.restore();
  }

  // 7. Floating feedback texts
  ctx.font = 'bold 9px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  _fishState.floatingTexts.forEach(ft => {
    ctx.fillStyle = '#020617';
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  });

  ctx.restore();
}

/********************************************************************
 * MODAL DOM, MULTILINGUAL REEL OVERLAY & CONTROLS
 ********************************************************************/
function updateFishingHudUI() {
  if (!_fishState) return;
  const scoreEl = document.getElementById('fishScoreText');
  const bestEl = document.getElementById('fishBestText');
  const statsEl = document.getElementById('fishStatsText');
  const logEl = document.getElementById('fishRecentLog');
  const overlay = document.getElementById('fishReelOverlay');
  const promptBox = document.getElementById('fishPromptCard');

  if (scoreEl) {
    scoreEl.textContent = `${_fishState.score} PTS`;
    scoreEl.className = _fishState.score >= 0 ? 'text-emerald-300 font-bold' : 'text-rose-400 font-bold';
  }
  if (bestEl) bestEl.textContent = `BEST: ${_fishState.best}`;
  if (statsEl) statsEl.textContent = `EDIBLE: ${_fishState.caughtEdible} • NON-EDIBLE: ${_fishState.caughtNonEdible}`;

  if (logEl) {
    if (_fishState.recentLog.length === 0) {
      logEl.innerHTML = `<div class="text-[7px] text-slate-400">Move Yacht with ◀/▶ (or A/D) • Hold [SPACE] to sink hook • Deep fish are heavier!</div>`;
    } else {
      logEl.innerHTML = _fishState.recentLog.slice(0, 3).map(item => `
        <div class="text-[7px] font-bold truncate ${item.neutral ? 'text-amber-300' : (item.good ? 'text-emerald-300' : 'text-rose-300')}">${item.text}</div>
      `).join('');
    }
  }

  if (overlay) {
    if (_fishState.mode === 'REELING' && _fishState.hookedFish && _fishState.currentPrompt) {
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');

      const hf = _fishState.hookedFish;
      const pr = _fishState.currentPrompt;
      const hookedTitle = document.getElementById('fishHookedName');
      const langBadge = document.getElementById('fishPromptLang');
      const wordEl = document.getElementById('fishPromptWord');
      const phoneticEl = document.getElementById('fishPromptPhonetic');
      const stepEl = document.getElementById('fishReelStepText');
      const progBar = document.getElementById('fishReelProgressBar');

      if (hookedTitle) hookedTitle.textContent = `HOOKED: ${hf.name} Lv${hf.level} • ${hf.weightKg}kg (${hf.weightTier})`;
      if (langBadge) langBadge.textContent = pr.lang;
      if (wordEl) {
        wordEl.textContent = pr.word;
        wordEl.dir = pr.rtl ? 'rtl' : 'ltr';
      }
      if (phoneticEl) {
        if (pr.phonetic) {
          phoneticEl.textContent = `/${pr.phonetic}/`;
          phoneticEl.classList.remove('hidden');
        } else {
          phoneticEl.textContent = '';
          phoneticEl.classList.add('hidden');
        }
      }
      if (stepEl) stepEl.textContent = `REEL ${_fishState.reelDoneSteps}/${_fishState.reelTotalSteps}`;
      if (progBar) {
        const pct = Math.round((_fishState.reelDoneSteps / Math.max(1, _fishState.reelTotalSteps)) * 100);
        progBar.style.width = `${pct}%`;
      }
      if (promptBox) {
        promptBox.className = `w-full max-w-xs rounded-lg border-4 p-3 flex flex-col items-center gap-2 shadow-2xl transition-colors ${
          _fishState.promptFlash === 'GOOD'
            ? 'bg-emerald-950/95 border-emerald-400'
            : (_fishState.promptFlash === 'BAD'
              ? 'bg-rose-950/95 border-rose-500'
              : 'bg-slate-950/92 border-amber-400')
        }`;
      }
    } else {
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }
  }
}

function ensureFishingYachtModalInDOM() {
  let modal = document.getElementById('fishingYachtModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'fishingYachtModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-3xl retro-box p-3 sm:p-4 max-h-[94vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-cyan-400">
      <!-- HEADER -->
      <div class="flex flex-nowrap items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-cyan-950 truncate">CELADON ATOLL — FISHING YACHT CHALLENGE</h2>
          <p class="text-[8px] text-slate-600 mt-0.5 truncate">◀/▶ Sail Yacht • Hold SPACE to Sink • Release to Reel • High Lv = Deeper &amp; Heavier!</p>
        </div>
        <button id="closeFishingYachtBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1 shrink-0">X</button>
      </div>

      <!-- TOP HUD -->
      <div class="flex flex-nowrap items-center justify-between gap-2 bg-slate-900 text-white px-2.5 py-2 rounded border-2 border-slate-950 text-[7px] sm:text-[8px] font-bold overflow-x-auto">
        <div class="flex flex-nowrap items-center gap-3">
          <span class="whitespace-nowrap">SCORE: <strong id="fishScoreText" class="text-emerald-300">0 PTS</strong></span>
          <span id="fishBestText" class="text-amber-300 whitespace-nowrap">BEST: 0</span>
          <span id="fishStatsText" class="text-sky-300 whitespace-nowrap">EDIBLE: 0 • NON-EDIBLE: 0</span>
        </div>
        <button id="fishResetBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0">RESET</button>
      </div>

      <!-- OCEAN CANVAS + MULTILINGUAL REEL CHALLENGE OVERLAY -->
      <div class="relative w-full rounded border-4 border-slate-950 overflow-hidden bg-slate-950 select-none">
        <canvas id="fishingGameCanvas" width="560" height="400" class="w-full h-auto block" style="image-rendering: pixelated;"></canvas>

        <!-- MULTILINGUAL ARROW-KEY REEL PROMPT OVERLAY -->
        <div id="fishReelOverlay" class="hidden absolute inset-0 bg-slate-950/35 items-center justify-center p-3 pointer-events-none">
          <div id="fishPromptCard" class="w-full max-w-xs rounded-lg border-4 border-amber-400 bg-slate-950/92 p-3 flex flex-col items-center gap-2 shadow-2xl">
            <div id="fishHookedName" class="text-[8px] sm:text-[9px] font-bold text-amber-300 text-center">HOOKED!</div>
            <div class="flex items-center justify-between w-full text-[7px] font-bold">
              <span id="fishPromptLang" class="px-2 py-0.5 rounded bg-indigo-600 text-white">ENGLISH</span>
              <span id="fishReelStepText" class="text-emerald-300">REEL 0/4</span>
            </div>

            <!-- HUGE CLEAN UNICODE DIRECTION WORD + PHONETIC KEY FOR NON-LATIN SCRIPTS -->
            <div class="w-full py-2.5 px-2 rounded bg-slate-900 border-2 border-cyan-400 text-center shadow-inner flex flex-col items-center gap-0.5">
              <div
                id="fishPromptWord"
                class="text-white font-extrabold tracking-wide"
                style="font-family: system-ui, -apple-system, 'Segoe UI', 'Noto Sans', 'Noto Sans CJK SC', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans Arabic', 'Noto Sans Devanagari', sans-serif; font-size: 2rem; line-height: 1.2;"
              >UP</div>
              <div
                id="fishPromptPhonetic"
                class="hidden text-amber-300 font-semibold tracking-wider"
                style="font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; font-size: 0.9rem; line-height: 1.1;"
              ></div>
            </div>

            <div class="text-[7px] text-sky-200 font-bold text-center">PRESS THE MATCHING ARROW KEY!</div>

            <!-- REEL PROGRESS BAR -->
            <div class="w-full h-2 bg-slate-800 rounded overflow-hidden border border-slate-700">
              <div id="fishReelProgressBar" class="h-full bg-cyan-400 transition-all duration-100" style="width: 0%;"></div>
            </div>
            <!-- LINE TENSION TIMER BAR -->
            <div class="w-full h-2 bg-slate-800 rounded overflow-hidden border border-slate-700">
              <div id="fishReelTimerBar" class="h-full bg-emerald-400 transition-all duration-75" style="width: 100%;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- BOTTOM CONTROLS (SPACE HOLD + SAIL/ARROW BUTTONS + CATCH LOG) -->
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-slate-900 text-white border-2 border-slate-950 rounded p-2">
        <div class="sm:col-span-4 flex flex-col gap-1">
          <button
            id="fishSpaceHoldBtn"
            type="button"
            class="pixel-btn bg-cyan-600 hover:bg-cyan-500 active:bg-amber-500 text-white text-[8px] py-2.5 px-3 font-bold select-none touch-none"
          >HOLD [SPACE]: SINK HOOK</button>
          <div class="text-[6px] text-slate-300 text-center">◀/▶ Sail Yacht • Release SPACE = Reel Up</div>
        </div>

        <div class="sm:col-span-4 flex items-center justify-center gap-1">
          <button type="button" data-fish-dir="left"  class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[10px] w-9 h-8 font-bold select-none touch-none">◀</button>
          <div class="flex flex-col gap-1">
            <button type="button" data-fish-dir="up"   class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[10px] w-9 h-7 font-bold select-none touch-none">▲</button>
            <button type="button" data-fish-dir="down" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[10px] w-9 h-7 font-bold select-none touch-none">▼</button>
          </div>
          <button type="button" data-fish-dir="right" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[10px] w-9 h-8 font-bold select-none touch-none">▶</button>
        </div>

        <div id="fishRecentLog" class="sm:col-span-4 bg-slate-950 border border-slate-700 rounded p-1.5 min-h-[44px] flex flex-col justify-center gap-0.5"></div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('closeFishingYachtBtn')?.addEventListener('click', () => window.closeFishingYachtModal());
  document.getElementById('fishResetBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    createFreshFishingState();
    updateFishingHudUI();
  });

  // On-screen hold button for Space (mouse + touch)
  const holdBtn = document.getElementById('fishSpaceHoldBtn');
  if (holdBtn) {
    const startHold = (e) => { e.preventDefault(); _fishSpaceHeld = true; };
    holdBtn.addEventListener('mousedown', startHold);
    holdBtn.addEventListener('touchstart', startHold, { passive: false });
  }

  const releaseAllHolds = () => {
    _fishSpaceHeld = false;
    _fishMoveLeftHeld = false;
    _fishMoveRightHeld = false;
  };
  window.addEventListener('mouseup', releaseAllHolds);
  window.addEventListener('touchend', releaseAllHolds);

  // On-screen Arrow Key buttons:
  // - In FISHING mode, holding ◀ / ▶ sails the yacht left/right!
  // - In REELING mode, tapping any arrow button answers the 9-language prompt!
  modal.querySelectorAll('button[data-fish-dir]').forEach(btn => {
    const dir = btn.dataset.fishDir;
    const onDown = (e) => {
      e.preventDefault();
      if (_fishState && _fishState.mode === 'REELING') {
        handleFishingDirectionInput(dir);
      } else {
        if (dir === 'left') _fishMoveLeftHeld = true;
        if (dir === 'right') _fishMoveRightHeld = true;
      }
    };
    btn.addEventListener('mousedown', onDown);
    btn.addEventListener('touchstart', onDown, { passive: false });
  });

  // Keyboard controls:
  // - Space: sink hook / release to reel up
  // - Left/Right (or A/D) in FISHING mode: sail yacht horizontally across the ocean
  // - Arrow Keys (or WASD) in REELING mode: answer the 9-language reel prompt
  window.addEventListener('keydown', (e) => {
    if (!_fishModalOpen) return;
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      if (_fishState && _fishState.mode === 'FISHING') {
        _fishSpaceHeld = true;
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      window.closeFishingYachtModal();
      return;
    }
    const keyMap = {
      ArrowUp: 'up',       KeyW: 'up',
      ArrowDown: 'down',   KeyS: 'down',
      ArrowLeft: 'left',   KeyA: 'left',
      ArrowRight: 'right', KeyD: 'right'
    };
    const mapped = keyMap[e.key] || keyMap[e.code];
    if (!mapped || !_fishState) return;

    e.preventDefault();
    e.stopPropagation();
    if (_fishState.mode === 'REELING') {
      if (!e.repeat) handleFishingDirectionInput(mapped);
    } else {
      if (mapped === 'left') _fishMoveLeftHeld = true;
      if (mapped === 'right') _fishMoveRightHeld = true;
    }
  }, true);

  window.addEventListener('keyup', (e) => {
    if (!_fishModalOpen) return;
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      _fishSpaceHeld = false;
    }
    if (e.key === 'ArrowLeft' || e.code === 'KeyA') _fishMoveLeftHeld = false;
    if (e.key === 'ArrowRight' || e.code === 'KeyD') _fishMoveRightHeld = false;
  }, true);

  return modal;
}

function startFishingRenderLoop() {
  if (_fishRafId !== null) return;
  _fishLastTs = performance.now();
  const loop = (ts) => {
    if (!_fishModalOpen) {
      _fishRafId = null;
      return;
    }
    const dt = (ts - _fishLastTs) / 1000;
    _fishLastTs = ts;
    stepFishingSimulation(dt);
    const cvs = document.getElementById('fishingGameCanvas');
    if (cvs) drawFishingSceneCanvas(cvs.getContext('2d'), ts);
    _fishRafId = requestAnimationFrame(loop);
  };
  _fishRafId = requestAnimationFrame(loop);
}

window.openFishingYachtModal = function() {
  if (_fishModalOpen) return;

  // Enforce SURF requirement — the yacht is moored out in the ocean!
  if (!canPlayerSurfToYacht()) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    if (typeof setOverworldDialogue === 'function') {
      setOverworldDialogue(
        'The Fishing Yacht is moored out in the open ocean! Unlock SURF (70 Dex) to swim out and board it!',
        'OCEAN FISHING YACHT',
        'SURF REQUIRED'
      );
    }
    return;
  }

  const modal = ensureFishingYachtModalInDOM();
  if (!_fishState) createFreshFishingState();
  _fishModalOpen = true;
  _fishWasOnMat = true;
  _fishSpaceHeld = false;
  _fishMoveLeftHeld = false;
  _fishMoveRightHeld = false;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  playFishingBgm();

  updateFishingHudUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startFishingRenderLoop();
};

window.closeFishingYachtModal = function() {
  if (!_fishModalOpen) return;
  _fishModalOpen = false;
  _fishWasOnMat = true; // Stay true until player surfs OFF the mat — 1-click close!
  _fishSpaceHeld = false;
  _fishMoveLeftHeld = false;
  _fishMoveRightHeld = false;
  if (_fishRafId !== null) {
    cancelAnimationFrame(_fishRafId);
    _fishRafId = null;
  }
  stopFishingBgm();
  const modal = document.getElementById('fishingYachtModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM(state ? state.currentMapId : 'OVERWORLD');
  }
};

function installFishingYachtHooks() {
  ensureCeladonOceanYachtPlacement();
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._fishYachtWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtFishingYachtEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openFishingYachtModal();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._fishYachtWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installFishingYachtHooks, 95);
});