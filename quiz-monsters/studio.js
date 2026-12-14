/********************************************************************
 * CORE MONSTER PIXEL INITIALIZATION & UNIVERSAL ART RESOLVER
 * Guarantees MONSTER_PIXELS, DEFAULT_MONSTER_PIXELS, and
 * renderMonsterSVG work seamlessly across Title, Battle, Dex & Studio.
 ********************************************************************/
function ensureMonsterPixelBankReady() {
  if (typeof DEFAULT_MONSTER_PIXELS === 'undefined') return;
  if (typeof window.MONSTER_PIXELS === 'undefined' || !window.MONSTER_PIXELS) {
    window.MONSTER_PIXELS = JSON.parse(JSON.stringify(DEFAULT_MONSTER_PIXELS));
  } else if (Object.keys(window.MONSTER_PIXELS).length === 0) {
    Object.assign(window.MONSTER_PIXELS, JSON.parse(JSON.stringify(DEFAULT_MONSTER_PIXELS)));
  }
}
ensureMonsterPixelBankReady();

function normalizeGridN(rows, size = 16) {
  const blank = '.'.repeat(size);
  const out = [];
  let src = rows;
  if (typeof src === 'string') {
    src = src.trim().split('\n');
  }
  for (let r = 0; r < size; r++) {
    let raw = '';
    if (Array.isArray(src) && src[r] !== undefined) {
      raw = Array.isArray(src[r]) ? src[r].join('') : String(src[r]);
    }
    raw = raw.replace(/ /g, '.');
    out.push((raw + blank).slice(0, size));
  }
  return out;
}

function normalizeGrid16(rows) {
  return normalizeGridN(rows, 16);
}

function lookupPaletteColor(palette, ch) {
  if (!palette || !ch || ch === '.' || ch === ' ') return null;
  return palette[ch] || palette[ch.toLowerCase()] || palette[ch.toUpperCase()] || null;
}

function findKeyCaseInsensitive(dict, rawKey) {
  if (!dict || typeof dict !== 'object' || !rawKey) return null;
  if (dict[rawKey]) return rawKey;
  const lower = String(rawKey).toLowerCase();
  if (dict[lower]) return lower;
  const clean = lower.replace(/^overworld_/, '');
  if (dict[clean]) return clean;
  const keys = Object.keys(dict);
  for (let i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === clean) return keys[i];
  }
  return null;
}

function resolveMonsterPixelArt(speciesOrId) {
  ensureMonsterPixelBankReady();
  if (!speciesOrId) return null;
  if (typeof speciesOrId === 'object' && Array.isArray(speciesOrId.grid) && speciesOrId.palette) {
    return speciesOrId;
  }

  const rawId = (typeof speciesOrId === 'string')
    ? speciesOrId
    : (speciesOrId.id || speciesOrId.speciesId || speciesOrId.monsterId || speciesOrId.name || '');
  if (!rawId) return null;

  if (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS) {
    const k = findKeyCaseInsensitive(MONSTER_PIXELS, rawId);
    if (k && MONSTER_PIXELS[k] && Array.isArray(MONSTER_PIXELS[k].grid)) {
      return MONSTER_PIXELS[k];
    }
  }
  if (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS) {
    const k = findKeyCaseInsensitive(DEFAULT_MONSTER_PIXELS, rawId);
    if (k && DEFAULT_MONSTER_PIXELS[k] && Array.isArray(DEFAULT_MONSTER_PIXELS[k].grid)) {
      return DEFAULT_MONSTER_PIXELS[k];
    }
  }
  return null;
}

function renderGridToSVG(grid, palette, flipX = false, size = 16) {
  const norm = normalizeGridN(grid, size);
  let rects = '';
  for (let r = 0; r < size; r++) {
    const row = norm[r] || '';
    for (let c = 0; c < size; c++) {
      const ch = row.charAt(c);
      const color = lookupPaletteColor(palette, ch);
      if (!color) continue;
      const x = (flipX === true) ? (size - 1 - c) : c;
      rects += `<rect x="${x}" y="${r}" width="1" height="1" fill="${color}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" class="w-full h-full">${rects}</svg>`;
}

function renderMonsterSVG(speciesOrId, flipX = false) {
  const art = resolveMonsterPixelArt(speciesOrId);
  if (!art || !art.grid || !art.palette) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="w-full h-full"><rect x="5" y="5" width="6" height="6" fill="#64748b"/></svg>`;
  }
  return renderGridToSVG(art.grid, art.palette, flipX === true, 16);
}

if (typeof window.createMonsterInstance !== 'function') {
  window.createMonsterInstance = function(speciesOrId) {
    let sp = speciesOrId;
    if (typeof speciesOrId === 'string' && typeof MONSTER_SPECIES !== 'undefined') {
      const clean = speciesOrId.toLowerCase().replace(/^overworld_/, '');
      sp = MONSTER_SPECIES.find(m => m.id.toLowerCase() === clean || (m.name && m.name.toLowerCase() === clean)) || MONSTER_SPECIES[0];
    }
    if (!sp) {
      return { id: 'pikachu', name: 'PIKACHU', type: 'ELECTRIC', level: 5, hp: 75, maxHp: 75, atkStage: 0, evoWins: 0 };
    }
    const lvl = Number(sp.level) || 5;
    const maxHp = Number(sp.maxHp || sp.hp) || (45 + lvl * 6);
    return {
      ...sp,
      level: lvl,
      maxHp,
      hp: maxHp,
      atkStage: 0,
      evoWins: 0
    };
  };
}

if (typeof window.syncAllUI !== 'function') {
  window.syncAllUI = function() {
    if (!window.state) return;
    const totalSpecies = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) ? MONSTER_SPECIES.length : 1025;
    const dexLen = Array.isArray(window.state.dex) ? window.state.dex.length : 0;

    const dexCountEl = document.getElementById('dexCountText');
    if (dexCountEl) dexCountEl.textContent = `${dexLen}/${totalSpecies}`;

    const streak = Number(window.state.streak) || 0;
    const mult = (1 + streak * 0.1).toFixed(1);
    const streakEl = document.getElementById('streakCountText');
    if (streakEl) streakEl.textContent = `${streak} (${mult}x)`;

    const switchSub = document.getElementById('btnSwitchSub');
    if (switchSub) switchSub.textContent = `DEX (${dexLen})`;

    const activePlayer = (typeof getActivePlayer === 'function')
      ? getActivePlayer()
      : (window.state.dex && window.state.dex[window.state.activeDexIndex || 0]);

    if (activePlayer) {
      const pName = document.getElementById('playerName');
      const pLvl = document.getElementById('playerLevel');
      const pBadge = document.getElementById('playerTypeBadge');
      const pAtk = document.getElementById('playerAtkStage');
      const pBar = document.getElementById('playerHpBar');
      const pNums = document.getElementById('playerHpNumbers');
      const pWrap = document.getElementById('playerSpriteWrapper');

      if (pName) pName.textContent = activePlayer.name || activePlayer.id.toUpperCase();
      if (pLvl) pLvl.textContent = `Lv${activePlayer.level || 5}`;
      if (pBadge) pBadge.textContent = activePlayer.type || 'NORMAL';
      if (pAtk) {
        const stg = activePlayer.atkStage || 0;
        pAtk.textContent = `ATK: ${stg >= 0 ? '+' + stg : stg}`;
      }
      const curHp = Math.max(0, activePlayer.hp ?? activePlayer.maxHp ?? 100);
      const maxHp = Math.max(1, activePlayer.maxHp ?? 100);
      if (pBar) pBar.style.width = `${Math.min(100, Math.round((curHp / maxHp) * 100))}%`;
      if (pNums) pNums.textContent = `${curHp}/${maxHp}`;
      if (pWrap) pWrap.innerHTML = renderMonsterSVG(activePlayer, false);
    }

    const enemy = window.state.enemy;
    if (enemy) {
      const eName = document.getElementById('enemyName');
      const eLvl = document.getElementById('enemyLevel');
      const eBadge = document.getElementById('enemyTypeBadge');
      const eBar = document.getElementById('enemyHpBar');
      const eNums = document.getElementById('enemyHpNumbers');
      const eWrap = document.getElementById('enemySpriteWrapper');
      const eCaught = document.getElementById('enemyCaughtIcon');

      if (eName) eName.textContent = enemy.name || enemy.id.toUpperCase();
      if (eLvl) eLvl.textContent = `Lv${enemy.level || 5}`;
      if (eBadge) eBadge.textContent = enemy.type || 'NORMAL';
      const eCur = Math.max(0, enemy.hp ?? enemy.maxHp ?? 100);
      const eMax = Math.max(1, enemy.maxHp ?? 100);
      if (eBar) eBar.style.width = `${Math.min(100, Math.round((eCur / eMax) * 100))}%`;
      if (eNums) eNums.textContent = `${eCur}/${eMax}`;
      if (eWrap) eWrap.innerHTML = renderMonsterSVG(enemy, false);
      if (eCaught && Array.isArray(window.state.dex)) {
        const already = window.state.dex.some(m => (m.id || '').toLowerCase() === (enemy.id || '').toLowerCase());
        eCaught.classList.toggle('hidden', !already);
      }
    }
  };
}

if (typeof window.runShutterTransition !== 'function') {
  window.runShutterTransition = function(bannerText, onMidCallback) {
    const overlay = document.getElementById('screenTransitionOverlay');
    const topEl = document.getElementById('shutterTop');
    const botEl = document.getElementById('shutterBottom');
    const bannerEl = document.getElementById('transitionCenterBanner');

    if (!overlay || !topEl || !botEl) {
      if (typeof onMidCallback === 'function') onMidCallback();
      return;
    }

    if (bannerEl) {
      const inner = bannerEl.querySelector('div');
      if (inner && bannerText) inner.textContent = bannerText;
    }

    overlay.classList.remove('hidden');
    void overlay.offsetWidth;
    topEl.classList.remove('-translate-y-full');
    botEl.classList.remove('translate-y-full');
    if (bannerEl) bannerEl.classList.remove('opacity-0');

    setTimeout(() => {
      if (typeof onMidCallback === 'function') onMidCallback();
      setTimeout(() => {
        topEl.classList.add('-translate-y-full');
        botEl.classList.add('translate-y-full');
        if (bannerEl) bannerEl.classList.add('opacity-0');
        setTimeout(() => {
          overlay.classList.add('hidden');
        }, 300);
      }, 220);
    }, 320);
  };
}

/********************************************************************
 * studio.js
 * Pixel Sprite, Obstacle, Quiz Clue, Hairstyle, Outfit & Monument Studio
 * - Uses crisp HTML5 <canvas> for both Editor and Preview
 * - Supports 16x16 sprites AND 48x48 (3x3 tile) Monuments
 * - Brush sizes (1x, 2x, 3x), Flood Fill, Mirror X, 3x3 tile guides
 ********************************************************************/

const STUDIO_QUICK_PRESETS = [
  '#0f172a', '#ffffff', '#ef4444', '#f97316', '#facc15', '#22c55e',
  '#14b8a6', '#38bdf8', '#2563eb', '#9333ea', '#ec4899', '#78350f',
  '#fed7aa', '#94a3b8', '#475569', '#1e293b'
];

const POKEMON_SLOT_NAMES = {
  p: 'Primary',
  d: 'Dark / Shade',
  l: 'Light / Trim',
  b: 'Outline / Black',
  s: 'Secondary',
  t: 'Tertiary / Accent'
};

const HAIRCUT_SLOT_NAMES = {
  k: 'Hair Color',
  s: 'Skin / Bangs',
  r: 'Cap / Red',
  w: 'Hat / White',
  y: 'Crown / Gold',
  b: 'Dark / Outline'
};

const MONUMENT_SLOT_NAMES = {
  p: 'Roof / Pillars',
  d: 'Deep Shade',
  l: 'Wall / Light',
  b: 'Outline / Door',
  s: 'Gold Trim',
  t: 'Stone Base'
};

let _defaultQuizSnapshots = null;

function getQuizQuestionDisplayName(item, idx) {
  if (!item || typeof item !== 'object') return `Clue #${idx + 1}`;
  if (Array.isArray(item.options)) {
    const ansIdx = (typeof item.answer === 'number') ? item.answer : ((typeof item.a === 'number') ? item.a : 0);
    if (item.options[ansIdx]) return String(item.options[ansIdx]);
  }
  return String(item.word || item.name || item.q || `Clue #${idx + 1}`);
}

function ensureStudioState() {
  if (!window.state) window.state = {};
  if (!window.state.studio) {
    window.state.studio = {
      selectedMonsterId: 'pikachu',
      activeBrush: 'p',
      toolMode: 'BRUSH',
      brushSize: 1,
      mirrorX: false,
      isPainting: false,
      editTarget: 'MONSTER',
      selectedObstacleId: 'T',
      selectedQuizPicIndex: 0,
      selectedHaircutId: 'misty',
      selectedOutfitId: 'kimono',
      selectedMonumentId: 'fighting_dojo',
      activeDir: 'down'
    };
  }
  const st = window.state.studio;
  if (!st.selectedHaircutId) st.selectedHaircutId = 'misty';
  if (!st.selectedOutfitId) st.selectedOutfitId = 'kimono';
  if (!st.selectedMonumentId) st.selectedMonumentId = 'fighting_dojo';
  if (!st.activeDir) st.activeDir = 'down';
  if (!st.brushSize) st.brushSize = 1;
  if (typeof st.searchQuery !== 'string') st.searchQuery = '';
  return st;
}

function syncOutfitPaletteLegacy(outfitId, art) {
  if (typeof PLAYER_OUTFIT_PALETTES === 'undefined' || !PLAYER_OUTFIT_PALETTES[outfitId] || !art || !art.palette) return;
  const target = PLAYER_OUTFIT_PALETTES[outfitId];
  if (art.label) target.label = art.label;
  if (art.palette.p) target.j = art.palette.p;
  if (art.palette.d) target.p = art.palette.d;
  if (art.palette.l) target.w = art.palette.l;
  if (art.palette.s) target.y = art.palette.s;
  if (art.palette.t) {
    target.c = art.palette.t;
    target.r = art.palette.t;
  }
}

function ensureAllMonumentsInStudioBank() {
  if (typeof NON_INTERACTIVE_MONUMENT_DEFS !== 'undefined' && NON_INTERACTIVE_MONUMENT_DEFS) {
    if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) {
      Object.keys(NON_INTERACTIVE_MONUMENT_DEFS).forEach(k => {
        if (!MONUMENT_DEFS[k]) {
          MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
        }
      });
    }
    if (typeof DEFAULT_MONUMENT_DEFS !== 'undefined' && DEFAULT_MONUMENT_DEFS) {
      Object.keys(NON_INTERACTIVE_MONUMENT_DEFS).forEach(k => {
        if (!DEFAULT_MONUMENT_DEFS[k]) {
          DEFAULT_MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
        }
      });
    }
  }
}

function getActiveStudioContext() {
  ensureMonsterPixelBankReady();
  const st = ensureStudioState();
  const mode = st.editTarget || 'MONSTER';

  // 1. MONSTER MODE (16x16)
  if (mode === 'MONSTER') {
    const id = st.selectedMonsterId || 'pikachu';
    const sp = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES))
      ? (MONSTER_SPECIES.find(m => m.id === id || m.id.toLowerCase() === String(id).toLowerCase()) || MONSTER_SPECIES[0])
      : null;
    const actualId = sp ? sp.id : id;

    let artKey = findKeyCaseInsensitive(window.MONSTER_PIXELS, actualId);
    if (!artKey && typeof DEFAULT_MONSTER_PIXELS !== 'undefined') {
      const defK = findKeyCaseInsensitive(DEFAULT_MONSTER_PIXELS, actualId);
      if (defK && DEFAULT_MONSTER_PIXELS[defK]) {
        window.MONSTER_PIXELS[actualId] = JSON.parse(JSON.stringify(DEFAULT_MONSTER_PIXELS[defK]));
        artKey = actualId;
      }
    }

    let art = artKey ? window.MONSTER_PIXELS[artKey] : null;
    if (!art || !Array.isArray(art.grid)) {
      art = {
        palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#38bdf8' },
        grid: normalizeGrid16([])
      };
      window.MONSTER_PIXELS[actualId] = art;
      artKey = actualId;
    }
    art.grid = normalizeGrid16(art.grid);

    return {
      mode,
      size: 16,
      id: artKey,
      name: sp ? sp.name : String(artKey).toUpperCase(),
      type: sp ? sp.type : 'ELECTRIC',
      grid: art.grid,
      palette: art.palette,
      slotNames: POKEMON_SLOT_NAMES,
      setGrid: (newGrid) => {
        art.grid = normalizeGrid16(newGrid);
        if (typeof _monsterOffscreenCanvasCache !== 'undefined') delete _monsterOffscreenCanvasCache[artKey];
        if (typeof fdState !== 'undefined' && fdState.spriteCache) delete fdState.spriteCache[artKey];
      },
      setName: (val) => { if (sp && val) sp.name = val; },
      setType: (val) => { if (sp && val) sp.type = val; }
    };
  }

  // 2. OBSTACLE MODE (16x16)
  if (mode === 'OBSTACLE') {
    const keys = (typeof OBSTACLE_DEFS !== 'undefined') ? Object.keys(OBSTACLE_DEFS) : ['T'];
    const key = keys.includes(st.selectedObstacleId) ? st.selectedObstacleId : keys[0];
    st.selectedObstacleId = key;
    const def = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS[key])
      ? OBSTACLE_DEFS[key]
      : { name: key, walkable: false, palette: { p: '#22c55e', l: '#86efac', d: '#15803d', t: '#78350f' }, grid: normalizeGrid16([]) };
    def.grid = normalizeGrid16(def.grid);
    return {
      mode,
      size: 16,
      id: key,
      name: def.name || key,
      walkable: Boolean(def.walkable),
      grid: def.grid,
      palette: def.palette || {},
      slotNames: {},
      setGrid: (newGrid) => { def.grid = normalizeGrid16(newGrid); },
      setName: (val) => { if (val) def.name = val; },
      setWalkable: (val) => { def.walkable = Boolean(val); }
    };
  }

  // 3. QUIZ CLUE MODE (16x16 from visuals.js -> VISUAL_QUESTIONS[i].pixelArt)
  if (mode === 'QUIZ') {
    const list = (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) ? VISUAL_QUESTIONS : [];
    if (!_defaultQuizSnapshots && list.length > 0) {
      _defaultQuizSnapshots = JSON.parse(JSON.stringify(list));
    }
    const idx = Math.max(0, Math.min(Math.max(0, list.length - 1), st.selectedQuizPicIndex || 0));
    st.selectedQuizPicIndex = idx;
    const item = list[idx] || {
      q: 'What is this?',
      options: ['Visual Clue'],
      answer: 0,
      pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#facc15', t: '#38bdf8' }, grid: normalizeGrid16([]) }
    };

    // visuals.js stores art on item.pixelArt
    if (!item.pixelArt || typeof item.pixelArt !== 'object') {
      item.pixelArt = {
        palette: item.palette || { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#facc15', t: '#38bdf8' },
        grid: normalizeGrid16(item.grid || [])
      };
    }
    item.pixelArt.grid = normalizeGrid16(item.pixelArt.grid);
    const labelText = getQuizQuestionDisplayName(item, idx);

    return {
      mode,
      size: 16,
      id: idx,
      name: labelText,
      grid: item.pixelArt.grid,
      palette: item.pixelArt.palette,
      slotNames: POKEMON_SLOT_NAMES,
      setGrid: (newGrid) => {
        item.pixelArt.grid = normalizeGrid16(newGrid);
      },
      setName: (val) => {
        if (!val) return;
        if (Array.isArray(item.options)) {
          const ansIdx = typeof item.answer === 'number' ? item.answer : 0;
          item.options[ansIdx] = val;
        } else {
          item.q = val;
        }
      }
    };
  }

  // 4. HAIRSTYLES MODE (16x16)
  if (mode === 'HAIRCUT') {
    const keys = (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined') ? Object.keys(PLAYER_HAIRCUT_OVERLAYS) : ['cap'];
    const id = keys.includes(st.selectedHaircutId) ? st.selectedHaircutId : keys[0];
    st.selectedHaircutId = id;
    const dir = ['down', 'up', 'left'].includes(st.activeDir) ? st.activeDir : 'down';
    st.activeDir = dir;

    const hc = (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined' && PLAYER_HAIRCUT_OVERLAYS[id])
      ? PLAYER_HAIRCUT_OVERLAYS[id]
      : { label: id, down: [], up: [], left: [] };
    hc[dir] = normalizeGrid16(hc[dir]);

    const app = (typeof getPlayerAppearance === 'function')
      ? getPlayerAppearance()
      : { hairColor: '#0f172a', skinColor: '#fed7aa' };

    const palette = {
      k: app.hairColor || '#0f172a',
      s: app.skinColor || '#fed7aa',
      r: '#dc2626',
      w: '#ffffff',
      y: '#facc15',
      b: '#0f172a'
    };

    return {
      mode,
      size: 16,
      id,
      dir,
      name: hc.label || id,
      grid: hc[dir],
      palette,
      slotNames: HAIRCUT_SLOT_NAMES,
      setGrid: (newGrid) => { hc[dir] = normalizeGrid16(newGrid); },
      setName: (val) => { if (val) hc.label = val; },
      onSwatchColorChange: (slotKey, hex) => {
        if (typeof getPlayerAppearance === 'function') {
          const cur = getPlayerAppearance();
          if (slotKey === 'k') cur.hairColor = hex;
          if (slotKey === 's') cur.skinColor = hex;
        }
      }
    };
  }

  // 5. OUTFITS MODE (16x16)
  if (mode === 'OUTFIT') {
    const keys = (typeof PLAYER_OUTFIT_PIXELS !== 'undefined') ? Object.keys(PLAYER_OUTFIT_PIXELS) : ['classic'];
    const id = keys.includes(st.selectedOutfitId) ? st.selectedOutfitId : keys[0];
    st.selectedOutfitId = id;
    const dir = ['down', 'up', 'left'].includes(st.activeDir) ? st.activeDir : 'down';
    st.activeDir = dir;

    const art = (typeof PLAYER_OUTFIT_PIXELS !== 'undefined' && PLAYER_OUTFIT_PIXELS[id])
      ? PLAYER_OUTFIT_PIXELS[id]
      : {
          label: id,
          palette: { p: '#2563eb', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#dc2626' },
          grid: normalizeGrid16([]),
          grids: { down: normalizeGrid16([]), up: normalizeGrid16([]), left: normalizeGrid16([]) }
        };

    if (!art.grids) {
      art.grids = {
        down: normalizeGrid16(art.grid),
        up: normalizeGrid16(art.grid),
        left: normalizeGrid16(art.grid)
      };
    }
    art.grids[dir] = normalizeGrid16(art.grids[dir]);
    if (dir === 'down') art.grid = art.grids.down;

    return {
      mode: 'OUTFIT',
      size: 16,
      id,
      dir,
      name: art.label || id,
      grid: art.grids[dir],
      palette: art.palette,
      slotNames: POKEMON_SLOT_NAMES,
      setGrid: (newGrid) => {
        const norm = normalizeGrid16(newGrid);
        art.grids[dir] = norm;
        if (dir === 'down') art.grid = norm;
      },
      setName: (val) => {
        if (val) {
          art.label = val;
          syncOutfitPaletteLegacy(id, art);
        }
      },
      onSwatchColorChange: () => {
        syncOutfitPaletteLegacy(id, art);
      }
    };
  }

  // 6. MONUMENTS MODE (4x4 tiles = 64x64 pixels)
  ensureAllMonumentsInStudioBank();
  const monDefs = (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS : {};
  const keys = Object.keys(monDefs);
  const id = keys.includes(st.selectedMonumentId) ? st.selectedMonumentId : (keys[0] || 'fighting_dojo');
  st.selectedMonumentId = id;
  const mon = monDefs[id] || {
    id,
    name: 'China Fighting Dojo',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    palette: { p: '#dc2626', d: '#7f1d1d', l: '#fef3c7', b: '#0f172a', s: '#facc15', t: '#94a3b8' },
    grid: normalizeGridN([], 64)
  };
  const sz = mon.size || (Array.isArray(mon.grid) && mon.grid.length > 0 ? mon.grid.length : 64);
  mon.grid = normalizeGridN(mon.grid, sz);

  return {
    mode: 'MONUMENT',
    size: sz,
    tilesW: mon.tilesW || 3,
    tilesH: mon.tilesH || 3,
    id,
    name: mon.name || id,
    grid: mon.grid,
    palette: mon.palette,
    slotNames: (mon.slotNames && typeof mon.slotNames === 'object') ? mon.slotNames : MONUMENT_SLOT_NAMES,
    setGrid: (newGrid) => {
      mon.grid = normalizeGridN(newGrid, sz);
        if (typeof invalidateMonumentCache === 'function') invalidateMonumentCache(id);
    },
    setName: (val) => {
      if (val) mon.name = val;
    }
  };
}

function drawGridOnCanvas2D(ctx, grid, palette, size, canvasPx) {
  const cell = canvasPx / size;
  for (let r = 0; r < size; r++) {
    const row = grid[r] || '';
    for (let c = 0; c < size; c++) {
      const ch = row.charAt(c);
      const color = lookupPaletteColor(palette, ch);
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(c * cell), Math.floor(r * cell), Math.ceil(cell), Math.ceil(cell));
    }
  }
}

function renderStudioLivePreview(ctxObj) {
  const previewEl = document.getElementById('studioLivePreview');
  if (!previewEl) return;

  previewEl.innerHTML = '';
  const prevPx = Math.max(48, ctxObj.size || 16);
  const cvs = document.createElement('canvas');
  cvs.width = prevPx;
  cvs.height = prevPx;
  cvs.className = 'w-full h-full block';
  cvs.style.imageRendering = 'pixelated';
  previewEl.appendChild(cvs);

  const c2d = cvs.getContext('2d');
  c2d.imageSmoothingEnabled = false;

  if (ctxObj.mode === 'HAIRCUT' || ctxObj.mode === 'OUTFIT') {
    c2d.fillStyle = '#94a3b8';
    c2d.fillRect(0, 0, 48, 48);

    const app = (typeof getPlayerAppearance === 'function')
      ? getPlayerAppearance()
      : { haircut: 'cap', hairColor: '#0f172a', skinColor: '#fed7aa', outfit: 'classic' };

    const activeHaircut = ctxObj.mode === 'HAIRCUT' ? ctxObj.id : (app.haircut || 'cap');
    const activeOutfit = ctxObj.mode === 'OUTFIT' ? ctxObj.id : (app.outfit || 'classic');
    const dirKey = ctxObj.dir || 'down';

    if (typeof CHAR_BITMAPS !== 'undefined' && typeof buildTrainerPixelGrid === 'function' && typeof drawBitmap16 === 'function') {
      const baseGrid = dirKey === 'up'
        ? CHAR_BITMAPS.TRAINER_UP
        : (dirKey === 'left' ? CHAR_BITMAPS.TRAINER_LEFT : CHAR_BITMAPS.TRAINER_DOWN);

      const outPal = (typeof PLAYER_OUTFIT_PALETTES !== 'undefined' && PLAYER_OUTFIT_PALETTES[activeOutfit])
        ? PLAYER_OUTFIT_PALETTES[activeOutfit]
        : { r: '#dc2626', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a', c: '#06b6d4' };

      const pal = {
        r: outPal.r, w: outPal.w, s: app.skinColor || '#fed7aa', b: '#0f172a',
        j: outPal.j, y: outPal.y, p: outPal.p, c: outPal.c || '#06b6d4', k: app.hairColor || '#0f172a'
      };

      const mergedHead = buildTrainerPixelGrid(baseGrid, activeHaircut, dirKey, 'classic', false);
      const headOnly = mergedHead.map((row, r) => (r < (dirKey === 'up' ? 7 : 8) ? row : '................'));
      drawBitmap16(c2d, headOnly, pal, 0, 0, 48, false);
      if (typeof drawOutfitOverlay16 === 'function') {
        drawOutfitOverlay16(c2d, activeOutfit, dirKey, 0, 0, 48, false, false);
      }
    }
    return;
  }

  // Monsters, Obstacles, Quiz Clues, and 48x48 / 64x64 Monuments render natively at crisp resolution!
  c2d.fillStyle = '#1e293b';
  c2d.fillRect(0, 0, prevPx, prevPx);
  drawGridOnCanvas2D(c2d, ctxObj.grid, ctxObj.palette, ctxObj.size || 16, prevPx);
}

function updateStudioCodeExport(ctxObj) {
  const ta = document.getElementById('studioCodeTextarea');
  if (!ta) return;

  const gridLines = ctxObj.grid.map(r => `    "${r}"`).join(',\n');
  const palStr = JSON.stringify(ctxObj.palette);

  if (ctxObj.mode === 'MONSTER') {
    const palEntries = Object.entries(ctxObj.palette || {}).map(([k, v]) => `${k}: '${v}'`).join(', ');
    const compactGrid = (ctxObj.grid || []).map(r => `"${r}"`).join(',');
    ta.value = `${ctxObj.id}: { palette: { ${palEntries} }, grid: [${compactGrid}] },`;
  } else if (ctxObj.mode === 'OBSTACLE') {
    const palEntries = Object.entries(ctxObj.palette || {}).map(([k, v]) => `${k}: '${v}'`).join(', ');
    const compactGrid = (ctxObj.grid || []).map(r => `"${r}"`).join(',');
    ta.value = `'${ctxObj.id}': { id: '${ctxObj.id}', name: ${JSON.stringify(ctxObj.name)}, walkable: ${Boolean(ctxObj.walkable)}, palette: { ${palEntries} }, grid: [${compactGrid}] },`;
  } else if (ctxObj.mode === 'QUIZ') {
    const palEntries = Object.entries(ctxObj.palette || {}).map(([k, v]) => `${k}: '${v}'`).join(', ');
    const compactGrid = (ctxObj.grid || []).map(r => `"${r}"`).join(',');
    ta.value = `VISUAL_QUESTIONS[${ctxObj.id}].pixelArt = { palette: { ${palEntries} }, grid: [${compactGrid}] };`;
  } else if (ctxObj.mode === 'HAIRCUT') {
    const hc = PLAYER_HAIRCUT_OVERLAYS[ctxObj.id] || {};
    const dRows = normalizeGrid16(hc.down).map(r => `    "${r}"`).join(',\n');
    const uRows = normalizeGrid16(hc.up).map(r => `    "${r}"`).join(',\n');
    const lRows = normalizeGrid16(hc.left).map(r => `    "${r}"`).join(',\n');
    ta.value = `PLAYER_HAIRCUT_OVERLAYS['${ctxObj.id}'] = {\n  label: ${JSON.stringify(ctxObj.name)},\n  down: [\n${dRows}\n  ],\n  up: [\n${uRows}\n  ],\n  left: [\n${lRows}\n  ]\n};`;
  } else if (ctxObj.mode === 'OUTFIT') {
    const art = PLAYER_OUTFIT_PIXELS[ctxObj.id] || {};
    const dRows = normalizeGrid16(art.grids?.down || art.grid).map(r => `      "${r}"`).join(',\n');
    const uRows = normalizeGrid16(art.grids?.up || art.grid).map(r => `      "${r}"`).join(',\n');
    const lRows = normalizeGrid16(art.grids?.left || art.grid).map(r => `      "${r}"`).join(',\n');
    ta.value = `PLAYER_OUTFIT_PIXELS['${ctxObj.id}'] = {\n  label: ${JSON.stringify(ctxObj.name)},\n  palette: ${palStr},\n  grid: [\n${dRows}\n  ],\n  grids: {\n    down: [\n${dRows}\n    ],\n    up: [\n${uRows}\n    ],\n    left: [\n${lRows}\n    ]\n  }\n};`;
  } else if (ctxObj.mode === 'MONUMENT') {
    ta.value = `MONUMENT_DEFS['${ctxObj.id}'] = {\n  name: ${JSON.stringify(ctxObj.name)},\n  tilesW: ${ctxObj.tilesW || 3},\n  tilesH: ${ctxObj.tilesH || 3},\n  size: ${ctxObj.size || 48},\n  palette: ${palStr},\n  grid: [\n${gridLines}\n  ]\n};`;
  }
}

function populateStudioDropdown() {
  const sel = document.getElementById('studioMonsterSelect');
  const lbl = document.getElementById('studioItemSelectLabel');
  if (!sel) return;

  const st = ensureStudioState();
  const mode = st.editTarget || 'MONSTER';
  const query = (st.searchQuery || '').trim().toLowerCase();
  sel.innerHTML = '';

  const optionsData = [];

  if (mode === 'MONSTER') {
    if (lbl) lbl.textContent = '1. SELECT MONSTER:';
    const list = (typeof MONSTER_SPECIES !== 'undefined') ? MONSTER_SPECIES : [];
    list.forEach((m, idx) => {
      const num = String(m.pokedexNo || m.dexNo || (idx + 1)).padStart(3, '0');
      optionsData.push({
        value: m.id,
        text: `#${num} ${m.name}`,
        search: `${num} ${m.name} ${m.id} ${m.type || ''}`.toLowerCase()
      });
    });
  } else if (mode === 'OBSTACLE') {
    if (lbl) lbl.textContent = '1. SELECT OBSTACLE:';
    const defs = (typeof OBSTACLE_DEFS !== 'undefined') ? OBSTACLE_DEFS : {};
    Object.entries(defs).forEach(([key, def]) => {
      optionsData.push({
        value: key,
        text: `[${key}] ${def.name || key}`,
        search: `${key} ${def.name || ''}`.toLowerCase()
      });
    });
  } else if (mode === 'QUIZ') {
    if (lbl) lbl.textContent = '1. SELECT QUIZ CLUE:';
    const list = (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) ? VISUAL_QUESTIONS : [];
    list.forEach((item, idx) => {
      const title = getQuizQuestionDisplayName(item, idx);
      optionsData.push({
        value: String(idx),
        text: `#${idx + 1} ${title.slice(0, 28)}`,
        search: `${idx + 1} ${title} ${item.subcategory || ''} ${item.q || ''}`.toLowerCase()
      });
    });
  } else if (mode === 'HAIRCUT') {
    if (lbl) lbl.textContent = '1. SELECT HAIRSTYLE:';
    const hcs = (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined') ? PLAYER_HAIRCUT_OVERLAYS : {};
    Object.entries(hcs).forEach(([key, val]) => {
      optionsData.push({
        value: key,
        text: val.label || key,
        search: `${key} ${val.label || ''}`.toLowerCase()
      });
    });
  } else if (mode === 'OUTFIT') {
    if (lbl) lbl.textContent = '1. SELECT OUTFIT:';
    const outs = (typeof PLAYER_OUTFIT_PIXELS !== 'undefined') ? PLAYER_OUTFIT_PIXELS : {};
    Object.entries(outs).forEach(([key, val]) => {
      optionsData.push({
        value: key,
        text: val.label || key,
        search: `${key} ${val.label || ''}`.toLowerCase()
      });
    });
  } else if (mode === 'MONUMENT') {
    ensureAllMonumentsInStudioBank();
    if (lbl) lbl.textContent = '1. SELECT MONUMENT:';
    const mons = (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS : {};
    Object.entries(mons).forEach(([key, val]) => {
      optionsData.push({
        value: key,
        text: `${val.name || key} (${val.tilesW || 3}x${val.tilesH || 3})`,
        search: `${key} ${val.name || ''}`.toLowerCase()
      });
    });
  }

  const filtered = query ? optionsData.filter(o => o.search.includes(query)) : optionsData;

  if (filtered.length === 0) {
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.textContent = `No matches for "${st.searchQuery.trim()}"`;
    emptyOpt.disabled = true;
    sel.appendChild(emptyOpt);
    return;
  }

  filtered.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.value;
    opt.textContent = o.text;
    sel.appendChild(opt);
  });

  const currentVal =
    mode === 'MONSTER' ? (st.selectedMonsterId || '') :
    mode === 'OBSTACLE' ? (st.selectedObstacleId || '') :
    mode === 'QUIZ' ? String(st.selectedQuizPicIndex || 0) :
    mode === 'HAIRCUT' ? (st.selectedHaircutId || '') :
    mode === 'OUTFIT' ? (st.selectedOutfitId || '') :
    (st.selectedMonumentId || '');

  const hasCurrent = filtered.some(o => o.value === currentVal);
  if (hasCurrent) {
    sel.value = currentVal;
  } else {
    const firstVal = filtered[0].value;
    sel.value = firstVal;
    if (mode === 'MONSTER') st.selectedMonsterId = firstVal;
    else if (mode === 'OBSTACLE') st.selectedObstacleId = firstVal;
    else if (mode === 'QUIZ') st.selectedQuizPicIndex = Number(firstVal) || 0;
    else if (mode === 'HAIRCUT') st.selectedHaircutId = firstVal;
    else if (mode === 'OUTFIT') st.selectedOutfitId = firstVal;
    else if (mode === 'MONUMENT') st.selectedMonumentId = firstVal;
  }
}

function renderStudioPaletteSwatches(ctxObj) {
  const listEl = document.getElementById('studioBrushList');
  const slotLbl = document.getElementById('studioSlotCountLabel');
  if (!listEl) return;

  const st = ensureStudioState();
  const keys = Object.keys(ctxObj.palette || {});
  if (slotLbl) slotLbl.textContent = `${ctxObj.size}x${ctxObj.size} • ${keys.join(',')}`;

  if (!keys.includes(st.activeBrush) && keys.length > 0) {
    st.activeBrush = keys[0];
  }

  listEl.innerHTML = '';
  keys.forEach(slotKey => {
    const hex = ctxObj.palette[slotKey] || '#ffffff';
    const isSelected = st.toolMode !== 'ERASER' && st.activeBrush === slotKey;
    const slotLabel = (ctxObj.slotNames && ctxObj.slotNames[slotKey]) ? ctxObj.slotNames[slotKey] : `Slot ${slotKey.toUpperCase()}`;

    const row = document.createElement('div');
    row.className = `flex items-center justify-between gap-1.5 px-2 py-1 rounded border-2 cursor-pointer ${
      isSelected ? 'border-amber-500 bg-amber-100' : 'border-slate-400 bg-white hover:border-indigo-400'
    }`;

    const leftBtn = document.createElement('button');
    leftBtn.type = 'button';
    leftBtn.className = 'flex items-center gap-1.5 text-left min-w-0 flex-1';
    leftBtn.innerHTML = `
      <span class="inline-block w-3.5 h-3.5 rounded border border-slate-950 shrink-0" style="background:${hex};"></span>
      <span class="text-[7px] font-bold text-slate-900 truncate">${slotKey}: ${slotLabel}</span>
    `;
    leftBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      st.activeBrush = slotKey;
      if (st.toolMode === 'ERASER') st.toolMode = 'BRUSH';
      refreshStudioUI();
    });

    const picker = document.createElement('input');
    picker.type = 'color';
    picker.value = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : '#ffffff';
    picker.className = 'w-5 h-5 border border-slate-700 rounded cursor-pointer bg-transparent shrink-0';
    picker.addEventListener('input', () => {
      ctxObj.palette[slotKey] = picker.value;
      if (typeof ctxObj.onSwatchColorChange === 'function') {
        ctxObj.onSwatchColorChange(slotKey, picker.value);
      }
      st.activeBrush = slotKey;
      if (st.toolMode === 'ERASER') st.toolMode = 'BRUSH';
      renderStudioPixelCanvas(ctxObj);
      renderStudioLivePreview(ctxObj);
      updateStudioCodeExport(ctxObj);
      const swatchSpan = leftBtn.querySelector('span');
      if (swatchSpan) swatchSpan.style.background = picker.value;
    });

    row.appendChild(leftBtn);
    row.appendChild(picker);
    listEl.appendChild(row);
  });
}

function applyStudioPaintAt(r, c, isRightClick) {
  const st = ensureStudioState();
  const ctxObj = getActiveStudioContext();
  const sz = ctxObj.size || 16;
  if (r < 0 || r >= sz || c < 0 || c >= sz) return;

  const grid = ctxObj.grid.slice();
  const effectiveTool = isRightClick ? 'ERASER' : st.toolMode;
  const targetCh = effectiveTool === 'ERASER' ? '.' : (st.activeBrush || Object.keys(ctxObj.palette)[0] || 'p');

  const setCell = (rr, cc, ch) => {
    if (rr < 0 || rr >= sz || cc < 0 || cc >= sz) return;
    const row = grid[rr];
    grid[rr] = row.slice(0, cc) + ch + row.slice(cc + 1);
  };

  if (effectiveTool === 'FILL') {
    const origCh = grid[r].charAt(c);
    if (origCh === targetCh) return;
    const stack = [[r, c]];
    const visited = new Uint8Array(sz * sz);
    while (stack.length > 0) {
      const [cr, cc] = stack.pop();
      if (cr < 0 || cr >= sz || cc < 0 || cc >= sz) continue;
      const idx = cr * sz + cc;
      if (visited[idx]) continue;
      if (grid[cr].charAt(cc) !== origCh) continue;
      visited[idx] = 1;
      setCell(cr, cc, targetCh);
      if (st.mirrorX) setCell(cr, sz - 1 - cc, targetCh);
      stack.push([cr - 1, cc], [cr + 1, cc], [cr, cc - 1], [cr, cc + 1]);
    }
  } else {
    const bSz = Math.max(1, Math.min(3, Number(st.brushSize) || 1));
    const half = Math.floor(bSz / 2);
    for (let dy = -half; dy < bSz - half; dy++) {
      for (let dx = -half; dx < bSz - half; dx++) {
        const rr = r + dy;
        const cc = c + dx;
        setCell(rr, cc, targetCh);
        if (st.mirrorX) setCell(rr, sz - 1 - cc, targetCh);
      }
    }
  }

  ctxObj.setGrid(grid);
  renderStudioPixelCanvas(ctxObj);
  renderStudioLivePreview(ctxObj);
  updateStudioCodeExport(ctxObj);
}

function renderStudioPixelCanvas(ctxObj) {
  const cvs = document.getElementById('studioPixelCanvas');
  if (!cvs) return;

  const sz = ctxObj.size || 16;
  const displayPx = sz >= 64 ? 320 : (sz > 16 ? 288 : 240); // 64x64->5px, 48x48->6px, 16x16->15px
  if (cvs.width !== displayPx || cvs.height !== displayPx) {
    cvs.width = displayPx;
    cvs.height = displayPx;
    cvs.style.width = `${displayPx}px`;
    cvs.style.height = `${displayPx}px`;
  }

  const ctx = cvs.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const cell = displayPx / sz;

  // Checkerboard background + pixels
  for (let r = 0; r < sz; r++) {
    const row = ctxObj.grid[r] || '';
    for (let c = 0; c < sz; c++) {
      const ch = row.charAt(c);
      const color = lookupPaletteColor(ctxObj.palette, ch);
      ctx.fillStyle = color || (((r + c) % 2 === 0) ? '#1e293b' : '#334155');
      ctx.fillRect(Math.floor(c * cell), Math.floor(r * cell), Math.ceil(cell), Math.ceil(cell));
    }
  }

  // Subtle pixel gridlines
  ctx.strokeStyle = sz > 16 ? 'rgba(15, 23, 42, 0.28)' : 'rgba(15, 23, 42, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 1; i < sz; i++) {
    const pos = Math.round(i * cell) + 0.5;
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, displayPx);
    ctx.moveTo(0, pos);
    ctx.lineTo(displayPx, pos);
  }
  ctx.stroke();

  // Prominent 3x3 tile boundary guides for 48x48 Monuments
  if (sz > 16) {
    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    for (let t = 16; t < sz; t += 16) {
      const pos = Math.round(t * cell) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, displayPx);
      ctx.moveTo(0, pos);
      ctx.lineTo(displayPx, pos);
      ctx.stroke();
    }
    ctx.restore();
  }

  const dimBadge = document.getElementById('studioCanvasDimBadge');
  if (dimBadge) {
    dimBadge.textContent = sz > 16
      ? `${sz}x${sz} (${ctxObj.tilesW || 3}x${ctxObj.tilesH || 3} TILES) • L-CLICK PAINT • R-CLICK ERASE`
      : '16x16 • L-CLICK: PAINT • R-CLICK: ERASE';
  }
}

function getStudioCanvasCellFromEvent(cvs, e, sz) {
  const rect = cvs.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const c = Math.floor((x / rect.width) * sz);
  const r = Math.floor((y / rect.height) * sz);
  return { r, c };
}

function refreshStudioUI() {
  const st = ensureStudioState();
  const mode = st.editTarget || 'MONSTER';
  const ctxObj = getActiveStudioContext();

  const modeBtns = [
    ['studioModeMonsterBtn', 'MONSTER', 'bg-pink-600'],
    ['studioModeObstacleBtn', 'OBSTACLE', 'bg-emerald-600'],
    ['studioModeQuizBtn', 'QUIZ', 'bg-indigo-600'],
    ['studioModeHaircutBtn', 'HAIRCUT', 'bg-amber-600'],
    ['studioModeOutfitBtn', 'OUTFIT', 'bg-sky-600'],
    ['studioModeMonumentBtn', 'MONUMENT', 'bg-red-700']
  ];
  modeBtns.forEach(([btnId, mKey, activeColor]) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const isAct = mode === mKey;
    btn.className = `pixel-btn text-[7px] sm:text-[8px] px-2 py-1 ${isAct ? `${activeColor} text-white font-bold` : 'bg-slate-700 text-slate-200'}`;
  });

  const nameInp = document.getElementById('studioMonsterNameInput');
  const typeWrap = document.getElementById('studioTypeSelectWrapper');
  const typeSel = document.getElementById('studioMonsterTypeSelect');
  const walkWrap = document.getElementById('studioObstacleWalkableWrapper');
  const walkChk = document.getElementById('studioObstacleWalkableCheckbox');
  const dirWrap = document.getElementById('studioDirSwitchWrapper');
  const monInfoWrap = document.getElementById('studioMonumentInfoWrapper');

  if (nameInp) nameInp.value = ctxObj.name || '';
  if (typeWrap) typeWrap.classList.toggle('hidden', mode !== 'MONSTER');
  if (typeSel && mode === 'MONSTER') typeSel.value = ctxObj.type || 'NORMAL';
  if (walkWrap) walkWrap.classList.toggle('hidden', mode !== 'OBSTACLE');
  if (walkChk && mode === 'OBSTACLE') walkChk.checked = Boolean(ctxObj.walkable);
  if (dirWrap) dirWrap.classList.toggle('hidden', mode !== 'HAIRCUT' && mode !== 'OUTFIT');
  if (monInfoWrap) {
    monInfoWrap.classList.toggle('hidden', mode !== 'MONUMENT');
    const infoBadge = monInfoWrap.querySelector('div');
    if (infoBadge && mode === 'MONUMENT') {
      infoBadge.textContent = `${ctxObj.tilesW || 4}x${ctxObj.tilesH || 4} TILES (${ctxObj.size || 64}x${ctxObj.size || 64} PX)`;
    }
  }

  ['down', 'up', 'left'].forEach(d => {
    const dBtn = document.getElementById(`studioDir${d.charAt(0).toUpperCase() + d.slice(1)}Btn`);
    if (!dBtn) return;
    const isAct = (st.activeDir || 'down') === d;
    dBtn.className = `pixel-btn text-[7px] px-1.5 py-1 ${isAct ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-700 text-slate-200'}`;
  });

  const toolMap = [
    ['toolBrushBtn', 'BRUSH'],
    ['toolFillBtn', 'FILL'],
    ['toolEraserBtn', 'ERASER']
  ];
  toolMap.forEach(([bId, tKey]) => {
    const b = document.getElementById(bId);
    if (!b) return;
    const isAct = st.toolMode === tKey;
    b.className = `pixel-btn text-[8px] px-2 py-1 ${isAct ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-700 text-slate-200'}`;
  });

  [1, 2, 3].forEach(szVal => {
    const b = document.getElementById(`toolSize${szVal}Btn`);
    if (!b) return;
    const isAct = (st.brushSize || 1) === szVal;
    b.className = `pixel-btn text-[7px] px-1.5 py-1 ${isAct ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-700 text-slate-200'}`;
  });

  const mirrorBtn = document.getElementById('toolMirrorBtn');
  if (mirrorBtn) {
    mirrorBtn.textContent = `MIRROR X: ${st.mirrorX ? 'ON' : 'OFF'}`;
    mirrorBtn.className = `pixel-btn text-[8px] px-2 py-1 ${st.mirrorX ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-200'}`;
  }

  renderStudioPaletteSwatches(ctxObj);
  renderStudioPixelCanvas(ctxObj);
  renderStudioLivePreview(ctxObj);
  updateStudioCodeExport(ctxObj);
}

function initSpriteStudio() {
  ensureMonsterPixelBankReady();
  ensureAllMonumentsInStudioBank();
  const st = ensureStudioState();
  const modal = document.getElementById('spriteStudioModal');
  const cvs = document.getElementById('studioPixelCanvas');

  if (cvs) {
    cvs.addEventListener('contextmenu', (e) => e.preventDefault());
    cvs.addEventListener('mousedown', (e) => {
      e.preventDefault();
      st.isPainting = true;
      const ctxObj = getActiveStudioContext();
      const { r, c } = getStudioCanvasCellFromEvent(cvs, e, ctxObj.size || 16);
      applyStudioPaintAt(r, c, e.button === 2);
    });
    cvs.addEventListener('mousemove', (e) => {
      if (!st.isPainting) return;
      const ctxObj = getActiveStudioContext();
      const { r, c } = getStudioCanvasCellFromEvent(cvs, e, ctxObj.size || 16);
      applyStudioPaintAt(r, c, (e.buttons & 2) === 2);
    });
  }

  window.addEventListener('mouseup', () => {
    if (st.isPainting) {
      st.isPainting = false;
      if (typeof saveGameProgress === 'function') saveGameProgress(false);
    }
  });

  const openBtn = document.getElementById('openSpriteStudioBtn');
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      populateStudioDropdown();
      refreshStudioUI();
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    });
  }

  const closeBtn = document.getElementById('closeSpriteStudioBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      if (typeof saveGameProgress === 'function') saveGameProgress(false);
      if (typeof syncAllUI === 'function') syncAllUI();
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  const switchMode = (newMode) => {
    if (typeof sfx !== 'undefined') sfx.blip();
    st.editTarget = newMode;
    st.toolMode = 'BRUSH';
    st.searchQuery = '';
    const searchInp = document.getElementById('studioSpriteSearchInput');
    if (searchInp) searchInp.value = '';
    if (newMode !== 'MONUMENT' && st.brushSize > 1) st.brushSize = 1;
    populateStudioDropdown();
    refreshStudioUI();
  };

  const searchInputEl = document.getElementById('studioSpriteSearchInput');
  if (searchInputEl) {
    searchInputEl.addEventListener('input', (e) => {
      st.searchQuery = e.target.value || '';
      populateStudioDropdown();
      refreshStudioUI();
    });
  }

  document.getElementById('studioModeMonsterBtn')?.addEventListener('click', () => switchMode('MONSTER'));
  document.getElementById('studioModeObstacleBtn')?.addEventListener('click', () => switchMode('OBSTACLE'));
  document.getElementById('studioModeQuizBtn')?.addEventListener('click', () => switchMode('QUIZ'));
  document.getElementById('studioModeHaircutBtn')?.addEventListener('click', () => switchMode('HAIRCUT'));
  document.getElementById('studioModeOutfitBtn')?.addEventListener('click', () => switchMode('OUTFIT'));
  document.getElementById('studioModeMonumentBtn')?.addEventListener('click', () => switchMode('MONUMENT'));

  ['down', 'up', 'left'].forEach(d => {
    const btn = document.getElementById(`studioDir${d.charAt(0).toUpperCase() + d.slice(1)}Btn`);
    btn?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      st.activeDir = d;
      refreshStudioUI();
    });
  });

  [1, 2, 3].forEach(szVal => {
    document.getElementById(`toolSize${szVal}Btn`)?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      st.brushSize = szVal;
      refreshStudioUI();
    });
  });

  document.getElementById('studioMonsterSelect')?.addEventListener('change', (e) => {
    if (typeof sfx !== 'undefined') sfx.blip();
    const val = e.target.value;
    if (st.editTarget === 'MONSTER') st.selectedMonsterId = val;
    else if (st.editTarget === 'OBSTACLE') st.selectedObstacleId = val;
    else if (st.editTarget === 'QUIZ') st.selectedQuizPicIndex = Number(val) || 0;
    else if (st.editTarget === 'HAIRCUT') st.selectedHaircutId = val;
    else if (st.editTarget === 'OUTFIT') st.selectedOutfitId = val;
    else if (st.editTarget === 'MONUMENT') st.selectedMonumentId = val;
    refreshStudioUI();
  });

  document.getElementById('studioMonsterNameInput')?.addEventListener('input', (e) => {
    const ctxObj = getActiveStudioContext();
    ctxObj.setName(e.target.value.trim());
    populateStudioDropdown();
    updateStudioCodeExport(ctxObj);
  });

  document.getElementById('studioMonsterTypeSelect')?.addEventListener('change', (e) => {
    const ctxObj = getActiveStudioContext();
    if (typeof ctxObj.setType === 'function') ctxObj.setType(e.target.value);
    updateStudioCodeExport(ctxObj);
  });

  document.getElementById('studioObstacleWalkableCheckbox')?.addEventListener('change', (e) => {
    const ctxObj = getActiveStudioContext();
    if (typeof ctxObj.setWalkable === 'function') ctxObj.setWalkable(e.target.checked);
    updateStudioCodeExport(ctxObj);
  });

  document.getElementById('toolBrushBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    st.toolMode = 'BRUSH';
    refreshStudioUI();
  });
  document.getElementById('toolFillBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    st.toolMode = 'FILL';
    refreshStudioUI();
  });
  document.getElementById('toolEraserBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    st.toolMode = 'ERASER';
    refreshStudioUI();
  });
  document.getElementById('toolMirrorBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    st.mirrorX = !st.mirrorX;
    refreshStudioUI();
  });
  document.getElementById('toolFlipBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    const ctxObj = getActiveStudioContext();
    const flipped = (ctxObj.grid || []).map(row => String(row).split('').reverse().join(''));
    ctxObj.setGrid(flipped);
    refreshStudioUI();
    if (typeof saveGameProgress === 'function') saveGameProgress(false);
  });

  document.getElementById('studioClearGridBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    const ctxObj = getActiveStudioContext();
    ctxObj.setGrid(normalizeGridN([], ctxObj.size || 16));
    refreshStudioUI();
  });

  document.getElementById('studioResetMonsterBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    const ctxObj = getActiveStudioContext();
    if (ctxObj.mode === 'MONSTER' && typeof DEFAULT_MONSTER_PIXELS !== 'undefined') {
      const defK = findKeyCaseInsensitive(DEFAULT_MONSTER_PIXELS, ctxObj.id);
      if (defK) {
        window.MONSTER_PIXELS[ctxObj.id] = JSON.parse(JSON.stringify(DEFAULT_MONSTER_PIXELS[defK]));
        if (typeof _monsterOffscreenCanvasCache !== 'undefined') delete _monsterOffscreenCanvasCache[ctxObj.id];
      }
    } else if (ctxObj.mode === 'OBSTACLE' && typeof DEFAULT_OBSTACLE_DEFS !== 'undefined' && DEFAULT_OBSTACLE_DEFS[ctxObj.id]) {
      OBSTACLE_DEFS[ctxObj.id] = JSON.parse(JSON.stringify(DEFAULT_OBSTACLE_DEFS[ctxObj.id]));
    } else if (ctxObj.mode === 'QUIZ' && _defaultQuizSnapshots && _defaultQuizSnapshots[ctxObj.id] && typeof VISUAL_QUESTIONS !== 'undefined') {
      VISUAL_QUESTIONS[ctxObj.id] = JSON.parse(JSON.stringify(_defaultQuizSnapshots[ctxObj.id]));
    } else if (ctxObj.mode === 'HAIRCUT' && typeof DEFAULT_PLAYER_HAIRCUT_OVERLAYS !== 'undefined' && DEFAULT_PLAYER_HAIRCUT_OVERLAYS[ctxObj.id]) {
      PLAYER_HAIRCUT_OVERLAYS[ctxObj.id] = JSON.parse(JSON.stringify(DEFAULT_PLAYER_HAIRCUT_OVERLAYS[ctxObj.id]));
    } else if (ctxObj.mode === 'OUTFIT' && typeof DEFAULT_PLAYER_OUTFIT_PIXELS !== 'undefined' && DEFAULT_PLAYER_OUTFIT_PIXELS[ctxObj.id]) {
      PLAYER_OUTFIT_PIXELS[ctxObj.id] = JSON.parse(JSON.stringify(DEFAULT_PLAYER_OUTFIT_PIXELS[ctxObj.id]));
      syncOutfitPaletteLegacy(ctxObj.id, PLAYER_OUTFIT_PIXELS[ctxObj.id]);
    } else if (ctxObj.mode === 'MONUMENT' && typeof DEFAULT_MONUMENT_DEFS !== 'undefined' && DEFAULT_MONUMENT_DEFS[ctxObj.id]) {
      MONUMENT_DEFS[ctxObj.id] = JSON.parse(JSON.stringify(DEFAULT_MONUMENT_DEFS[ctxObj.id]));
      if (typeof invalidateMonumentCache === 'function') invalidateMonumentCache(ctxObj.id);
    }
    populateStudioDropdown();
    refreshStudioUI();
    if (typeof saveGameProgress === 'function') saveGameProgress(false);
  });

  document.getElementById('studioCopyCodeBtn')?.addEventListener('click', () => {
    const ta = document.getElementById('studioCodeTextarea');
    const btn = document.getElementById('studioCopyCodeBtn');
    if (ta) {
      navigator.clipboard?.writeText(ta.value);
      if (typeof sfx !== 'undefined') sfx.captureFanfare();
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'COPIED!';
        setTimeout(() => { btn.textContent = orig; }, 1800);
      }
    }
  });

  const presetBar = document.getElementById('studioPresetBar');
  if (presetBar) {
    presetBar.innerHTML = '';
    STUDIO_QUICK_PRESETS.forEach(hex => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-4 h-4 rounded border border-slate-900 cursor-pointer hover:scale-110 transition';
      btn.style.backgroundColor = hex;
      btn.title = hex;
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        const ctxObj = getActiveStudioContext();
        const slotKey = st.activeBrush || Object.keys(ctxObj.palette)[0];
        if (slotKey && ctxObj.palette) {
          ctxObj.palette[slotKey] = hex;
          if (typeof ctxObj.onSwatchColorChange === 'function') {
            ctxObj.onSwatchColorChange(slotKey, hex);
          }
          if (st.toolMode === 'ERASER') st.toolMode = 'BRUSH';
          refreshStudioUI();
        }
      });
      presetBar.appendChild(btn);
    });
  }

  populateStudioDropdown();
  refreshStudioUI();
}

/********************************************************************
 * CUSTOM TRIVIA DECK EDITOR (`initQuestionEditor`)
 ********************************************************************/
function syncQuestionEditorUI() {
  const countEl = document.getElementById('totalQuestionsCount');
  const ta = document.getElementById('jsonBankTextarea');
  const list = (window.state && Array.isArray(window.state.questions)) ? window.state.questions : [];
  if (countEl) {
    countEl.textContent = `${list.length} Questions`;
  }
  if (ta) {
    ta.value = JSON.stringify(list, null, 2);
  }
}

function initQuestionEditor() {
  const modal = document.getElementById('editorModal');
  const openBtn = document.getElementById('openEditorBtn');
  const closeBtn = document.getElementById('closeEditorBtn');
  const form = document.getElementById('addQuestionForm');
  const statusMsg = document.getElementById('editorStatusMsg');
  const jsonTa = document.getElementById('jsonBankTextarea');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      if (statusMsg) statusMsg.textContent = '';
      syncQuestionEditorUI();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const qType = document.getElementById('qTypeSelect')?.value || 'NORMAL';
      const qDiff = Number(document.getElementById('qDiffSelect')?.value) || 2;
      const prompt = (document.getElementById('qPromptInput')?.value || '').trim();
      const opt0 = (document.getElementById('qOpt0')?.value || '').trim();
      const opt1 = (document.getElementById('qOpt1')?.value || '').trim();
      const opt2 = (document.getElementById('qOpt2')?.value || '').trim();
      const opt3 = (document.getElementById('qOpt3')?.value || '').trim();

      if (!prompt || !opt0 || !opt1 || !opt2 || !opt3) return;

      if (!window.state) window.state = {};
      if (!Array.isArray(window.state.questions)) window.state.questions = [];

      const newEntry = {
        type: qType,
        diff: qDiff,
        q: prompt,
        options: [opt0, opt1, opt2, opt3],
        answer: 0,
        a: 0
      };

      window.state.questions.unshift(newEntry);
      syncQuestionEditorUI();
      if (typeof saveGameProgress === 'function') saveGameProgress(false);
      if (typeof sfx !== 'undefined') sfx.captureFanfare();

      form.reset();
      const diffSel = document.getElementById('qDiffSelect');
      if (diffSel) diffSel.value = '2';

      if (statusMsg) {
        statusMsg.textContent = `ADDED ${qType} (Lv${qDiff}) QUESTION!`;
        setTimeout(() => { statusMsg.textContent = ''; }, 2500);
      }
    });
  }

  if (jsonTa) {
    jsonTa.addEventListener('change', () => {
      try {
        const parsed = JSON.parse(jsonTa.value);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(item => item && typeof item.q === 'string' && Array.isArray(item.options))) {
          window.state.questions = parsed;
          syncQuestionEditorUI();
          if (typeof saveGameProgress === 'function') saveGameProgress(false);
          if (typeof sfx !== 'undefined') sfx.blip();
          if (statusMsg) {
            statusMsg.textContent = 'UPDATED QUESTION BANK FROM JSON!';
            setTimeout(() => { statusMsg.textContent = ''; }, 2500);
          }
        }
      } catch (err) {
        if (statusMsg) {
          statusMsg.textContent = 'INVALID JSON FORMAT!';
          setTimeout(() => { statusMsg.textContent = ''; }, 2500);
        }
      }
    });
  }

  syncQuestionEditorUI();
}