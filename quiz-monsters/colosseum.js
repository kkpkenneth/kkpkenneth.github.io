/********************************************************************
 * colosseum.js
 * Mediterranean Region Gimmick (ITALY): 4x4 Colosseum Monument &
 * Overcooked-Style Cooking Showdown (Real Recipes, Pure Ingredient
 * Collection — No Chopping/Processing, Using Visual Food & Drink Sprites)
 ********************************************************************/

const COLOSSEUM_PLACEMENT = {
  mapId: 'ITALY',
  x: 12,
  y: 2,
  w: 4,
  h: 4,
  doorX: 13,
  doorW: 2,
  doorY: 6
};

const COLOSSEUM_RECIPES = [
  {
    level: 1,
    dish: 'Margherita Pizza',
    origin: 'Naples, Italy',
    timeLimit: 45,
    targetOrders: 2,
    ingredients: [
      { id: 398, name: 'Flour' },
      { id: 126, name: 'Tomato' },
      { id: 374, name: 'Mozzarella' },
      { id: 569, name: 'Basil' }
    ]
  },
  {
    level: 2,
    dish: 'Spaghetti al Pomodoro & Vino',
    origin: 'Rome, Italy',
    timeLimit: 45,
    targetOrders: 2,
    ingredients: [
      { id: 226, name: 'Spaghetti' },
      { id: 126, name: 'Tomato' },
      { id: 497, name: 'Olive Oil' },
      { id: 432, name: 'Red Wine' }
    ]
  },
  {
    level: 3,
    dish: 'Adriatic Seafood & Spritz',
    origin: 'Croatia & Amalfi',
    timeLimit: 42,
    targetOrders: 3,
    ingredients: [
      { id: 355, name: 'Shrimp' },
      { id: 357, name: 'Fish' },
      { id: 8, name: 'Lemon' },
      { id: 427, name: 'Sparkling Water' }
    ]
  },
  {
    level: 4,
    dish: 'Alpine Cheese & Bread Platter',
    origin: 'Switzerland & Austria',
    timeLimit: 40,
    targetOrders: 3,
    ingredients: [
      { id: 386, name: 'Bread' },
      { id: 359, name: 'Cheese' },
      { id: 361, name: 'Butter' },
      { id: 433, name: 'White Wine' }
    ]
  },
  {
    level: 5,
    dish: 'Mediterranean Mezze & Espresso',
    origin: 'Cyprus, Malta & Italy',
    timeLimit: 38,
    targetOrders: 3,
    ingredients: [
      { id: 45, name: 'Olive' },
      { id: 128, name: 'Zucchini' },
      { id: 130, name: 'Eggplant' },
      { id: 401, name: 'Coffee' }
    ]
  }
];

const COLOSSEUM_DISTRACTOR_POOL = [
  126, 374, 569, 497, 398, 226, 432, 433, 355, 357, 8, 427,
  386, 359, 361, 45, 128, 130, 401, 402, 408, 423, 448, 449,
  356, 358, 292, 294, 91, 92, 170, 185, 94, 205
];

function isColosseumMap() {
  return typeof state !== 'undefined' && state && String(state.currentMapId || '').toUpperCase() === 'ITALY';
}

function isColosseumBlockedTile(col, row) {
  if (!isColosseumMap()) return false;
  const p = COLOSSEUM_PLACEMENT;
  return col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h;
}

function isColosseumEntranceTile(col, row) {
  if (!isColosseumMap()) return false;
  const p = COLOSSEUM_PLACEMENT;
  return row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW;
}

let _colosseumWasOnMat = false;

function drawColosseumOnCanvas(ctx, animTick) {
  if (!isColosseumMap()) return;
  const p = COLOSSEUM_PLACEMENT;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts;
  const h = p.h * ts;

  ctx.save();

  // 1. Pulsing golden entrance mat at (13..14, 6)
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const pulse = Math.sin((animTick || performance.now()) / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(dx + Math.floor(dw / 2) - 6, dy + 12, 12, 8);

  // 2. 4x4 Roman Colosseum pixel-art monument (outline-free, flat travertine & terracotta)
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x + 8, y + h - 6, w - 16, 8);

  // Inner terracotta arena floor & upper wall silhouette
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x + 10, y + 26, w - 20, h - 34);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(x + 16, y + 32, w - 32, 24);

  // Iconic stepped/broken outer upper tier (higher on left, stepped down on right)
  ctx.fillStyle = '#e7e5e4';
  ctx.fillRect(x + 8, y + 10, Math.floor(w * 0.56), 24);
  ctx.fillStyle = '#d6d3d1';
  ctx.fillRect(x + 8 + Math.floor(w * 0.56), y + 20, Math.floor(w * 0.30), 14);

  // Main curved travertine facade (3 tiers)
  ctx.fillStyle = '#f5f5f4';
  ctx.fillRect(x + 6, y + 32, w - 12, 26);
  ctx.fillStyle = '#e7e5e4';
  ctx.fillRect(x + 4, y + 58, w - 8, 28);
  ctx.fillStyle = '#d6d3d1';
  ctx.fillRect(x + 2, y + 86, w - 4, 34);

  // Cornice bands between tiers
  ctx.fillStyle = '#a8a29e';
  ctx.fillRect(x + 6, y + 32, w - 12, 3);
  ctx.fillRect(x + 4, y + 58, w - 8, 3);
  ctx.fillRect(x + 2, y + 86, w - 4, 3);
  ctx.fillRect(x + 2, y + 116, w - 4, 4);

  // Arched colonnade windows across all 3 tiers
  const drawArchRow = (rowY, archH, count, startX, spanW) => {
    const step = spanW / count;
    ctx.fillStyle = '#44403c';
    for (let i = 0; i < count; i++) {
      const ax = Math.floor(startX + i * step + 3);
      const aw = Math.max(6, Math.floor(step - 6));
      ctx.fillRect(ax, rowY + 3, aw, archH - 3);
      ctx.fillRect(ax + 1, rowY, aw - 2, 4);
    }
  };
  drawArchRow(y + 15, 13, 4, x + 10, Math.floor(w * 0.52));
  drawArchRow(y + 39, 15, 6, x + 10, w - 20);
  drawArchRow(y + 65, 17, 7, x + 8, w - 16);
  drawArchRow(y + 93, 21, 7, x + 6, w - 12);

  // Central grand archway entrance
  ctx.fillStyle = '#292524';
  ctx.fillRect(x + Math.floor(w / 2) - 10, y + 96, 20, 24);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + Math.floor(w / 2) - 8, y + 92, 16, 4);

  ctx.restore();

  // Step-on auto-open trigger
  const pw = state && state.playerWorld;
  const onMat = pw && !pw.isStepping && isColosseumEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_colosseumWasOnMat && !state.busy) {
    _colosseumWasOnMat = true;
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') sfx.blip();
    openColosseumShowdown();
  } else if (!onMat) {
    _colosseumWasOnMat = false;
  }
}

/********************************************************************
 * WORLD SAUCE SHOWDOWN — 1P / 2P OVERCOOKED-STYLE ARENA
 * - Plays audios/food.mp3 immediately on entering (including Menu)
 * - Strictly NO emojis (16x16 pixel-art sprites for all ingredients,
 *   serving pot, P1 custom character, P2 Food Pokemon & roaming helpers)
 * - Compact sprite-only order HUD + Recipe Book study button
 ********************************************************************/
const COLOSSEUM_LEVEL_CONFIGS = [
  { sauces: 3,  target: 4 },
  { sauces: 6,  target: 6 },
  { sauces: 9,  target: 8 },
  { sauces: 12, target: 10 },
  { sauces: 15, target: 12 },
  { sauces: 18, target: 14 },
  { sauces: 21, target: 16 },
  { sauces: 24, target: 18 },
  { sauces: 27, target: 20 },
  { sauces: 30, target: 24 }
];

const COLOSSEUM_INGREDIENT_VISUAL_IDS = {
  "Tomato": 126, "Garlic": 170, "Onion": 92, "Basil": 569,
  "Olive Oil": 497, "Salt": 592, "Black Pepper": 590, "Chili": 581,
  "Parmesan": 359, "Butter": 361, "Heavy Cream": 360, "Eggs": 358,
  "Lemon": 8, "Lime": 54, "Soy Sauce": 492, "Vinegar": 494,
  "Sugar": 475, "Ginger": 587, "Cilantro": 572, "Parsley": 577,
  "Yogurt": 503, "Cucumber": 119, "Peanuts": 545, "Sesame": 278,
  "Coconut Milk": 544, "Avocado": 115, "Tomato Paste": 490, "Red Wine": 432,
  "Mustard": 108, "Cumin": 585, "Mint": 574, "Miso": 509
};

const COLOSSEUM_INGREDIENT_NAMES = Object.keys(COLOSSEUM_INGREDIENT_VISUAL_IDS);

const COLOSSEUM_WORLD_SAUCES_RAW = [
  { name: "Marinara (Italy)",           ind: { "Tomato": 3, "Garlic": 1, "Basil": 1, "Olive Oil": 1 } },
  { name: "Pesto Genovese (Italy)",     ind: { "Basil": 3, "Parmesan": 1, "Garlic": 1, "Olive Oil": 2 } },
  { name: "Aglio e Olio (Italy)",       ind: { "Garlic": 3, "Olive Oil": 2, "Chili": 1, "Salt": 1 } },
  { name: "Alfredo (Italy)",            ind: { "Butter": 2, "Heavy Cream": 2, "Parmesan": 2 } },
  { name: "Arrabbiata (Italy)",         ind: { "Tomato": 2, "Garlic": 2, "Chili": 2, "Olive Oil": 1 } },
  { name: "Bechamel (France)",          ind: { "Butter": 2, "Heavy Cream": 2, "Salt": 1, "Black Pepper": 1 } },
  { name: "Hollandaise (France)",       ind: { "Eggs": 2, "Butter": 3, "Lemon": 1, "Salt": 1 } },
  { name: "Dijon Vinaigrette (France)", ind: { "Olive Oil": 2, "Vinegar": 1, "Mustard": 2, "Salt": 1 } },
  { name: "Teriyaki (Japan)",           ind: { "Soy Sauce": 3, "Sugar": 2, "Ginger": 1, "Garlic": 1 } },
  { name: "Ponzu (Japan)",              ind: { "Soy Sauce": 2, "Lemon": 2, "Vinegar": 1, "Sugar": 1 } },
  { name: "Sesame Goma (Japan)",        ind: { "Sesame": 3, "Soy Sauce": 1, "Vinegar": 1, "Sugar": 1 } },
  { name: "Miso Glaze (Japan)",         ind: { "Miso": 3, "Sugar": 1, "Ginger": 1, "Sesame": 1 } },
  { name: "Salsa Roja (Mexico)",        ind: { "Tomato": 3, "Chili": 2, "Onion": 1, "Cilantro": 1 } },
  { name: "Guacamole (Mexico)",         ind: { "Avocado": 3, "Lime": 1, "Onion": 1, "Cilantro": 1 } },
  { name: "Chimichurri (Argentina)",    ind: { "Parsley": 3, "Garlic": 2, "Olive Oil": 2, "Vinegar": 1 } },
  { name: "Tzatziki (Greece)",          ind: { "Yogurt": 3, "Cucumber": 2, "Garlic": 1, "Lemon": 1 } },
  { name: "Romesco (Spain)",            ind: { "Tomato": 2, "Peanuts": 2, "Garlic": 1, "Olive Oil": 2 } },
  { name: "Aioli (Spain)",              ind: { "Garlic": 3, "Eggs": 1, "Olive Oil": 2, "Lemon": 1 } },
  { name: "Peanut Satay (Thailand)",    ind: { "Peanuts": 3, "Coconut Milk": 2, "Soy Sauce": 1, "Chili": 1 } },
  { name: "Green Curry (Thailand)",     ind: { "Coconut Milk": 3, "Chili": 2, "Basil": 1, "Lime": 1 } },
  { name: "Sweet & Sour (China)",       ind: { "Vinegar": 2, "Sugar": 2, "Tomato Paste": 2, "Ginger": 1 } },
  { name: "Sichuan Chili Oil (China)",  ind: { "Chili": 3, "Garlic": 2, "Sesame": 1, "Soy Sauce": 1 } },
  { name: "Makhani Butter (India)",     ind: { "Tomato": 2, "Butter": 2, "Heavy Cream": 2, "Cumin": 1 } },
  { name: "Mint Chutney (India)",       ind: { "Mint": 3, "Cilantro": 2, "Lemon": 1, "Chili": 1 } },
  { name: "Gochujang Glaze (Korea)",    ind: { "Chili": 2, "Soy Sauce": 2, "Sugar": 2, "Sesame": 1 } },
  { name: "Tahini Lemon (Lebanon)",     ind: { "Sesame": 3, "Lemon": 2, "Garlic": 1, "Salt": 1 } },
  { name: "Harissa (Tunisia)",          ind: { "Chili": 3, "Garlic": 2, "Cumin": 1, "Olive Oil": 1 } },
  { name: "Smoky BBQ (USA)",            ind: { "Tomato Paste": 3, "Sugar": 2, "Vinegar": 1, "Mustard": 1 } },
  { name: "Bordelaise (France)",        ind: { "Red Wine": 3, "Butter": 2, "Onion": 1, "Black Pepper": 1 } },
  { name: "Peri-Peri (Portugal)",       ind: { "Chili": 3, "Lemon": 2, "Garlic": 2, "Olive Oil": 1 } }
];

const COLOSSEUM_WORLD_SAUCES = COLOSSEUM_WORLD_SAUCES_RAW.map(r => {
  const items = [];
  Object.entries(r.ind).forEach(([ing, qty]) => {
    for (let i = 0; i < qty; i++) items.push(ing);
  });
  return { name: r.name, ind: r.ind, items };
});

// Dedicated 16x16 Pixel-Art Serving Pot Sprite (Roman Copper & Gold Cauldron)
const COLOSSEUM_SERVE_POT_SPRITE = {
  palette: {
    p: '#b45309', d: '#78350f', l: '#f59e0b', b: '#1e293b',
    s: '#facc15', t: '#fef08a', w: '#e2e8f0'
  },
  grid: [
    "....w.....w.....",
    "...w.......w....",
    "....w.....w.....",
    "..bbbbbbbbbbbb..",
    ".bllllllllllllb.",
    "bllsssttttttsslb",
    "bddddddddddddddb",
    "bppppppppppppppb",
    "bllppppppppppddb",
    "bllppppppppppddb",
    "bppppppppppppppb",
    ".bppppppppppppb.",
    ".bddddddddddddb.",
    "..bbbbbbbbbbbb..",
    "...bb......bb...",
    "................"
  ]
};

const _colosseumVisualCanvasCache = new Map();
const _colosseumVisualDataUrlCache = new Map();
let _colosseumServePotCanvas = null;

function getColosseumServePotCanvas() {
  if (_colosseumServePotCanvas) return _colosseumServePotCanvas;
  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const octx = off.getContext('2d');
  const { grid, palette } = COLOSSEUM_SERVE_POT_SPRITE;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const ch = grid[r].charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = palette[ch];
      if (!color) continue;
      octx.fillStyle = color;
      octx.fillRect(c, r, 1, 1);
    }
  }
  _colosseumServePotCanvas = off;
  return off;
}

function getColosseumIngredientVisual(name) {
  const vid = COLOSSEUM_INGREDIENT_VISUAL_IDS[name];
  if (!vid) return null;
  if (_colosseumVisualCanvasCache.has(vid)) return _colosseumVisualCanvasCache.get(vid);

  let entry = null;
  if (typeof FOOD_VISUAL_QUESTIONS !== 'undefined' && Array.isArray(FOOD_VISUAL_QUESTIONS)) {
    entry = FOOD_VISUAL_QUESTIONS.find(v => v && v.id === vid);
  }
  if (!entry && typeof DRINKS_VISUAL_QUESTIONS !== 'undefined' && Array.isArray(DRINKS_VISUAL_QUESTIONS)) {
    entry = DRINKS_VISUAL_QUESTIONS.find(v => v && v.id === vid);
  }
  if (!entry && typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) {
    entry = VISUAL_QUESTIONS.find(v => v && v.id === vid);
  }
  if (!entry || !entry.pixelArt || !entry.pixelArt.grid || !entry.pixelArt.palette) {
    _colosseumVisualCanvasCache.set(vid, null);
    return null;
  }

  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const octx = off.getContext('2d');
  const { grid, palette } = entry.pixelArt;
  for (let r = 0; r < grid.length; r++) {
    const rowStr = grid[r] || '';
    for (let c = 0; c < rowStr.length; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = palette[ch];
      if (!color) continue;
      octx.fillStyle = color;
      octx.fillRect(c, r, 1, 1);
    }
  }
  _colosseumVisualCanvasCache.set(vid, off);
  return off;
}

function getColosseumIngredientDataURL(name) {
  if (_colosseumVisualDataUrlCache.has(name)) return _colosseumVisualDataUrlCache.get(name);
  const cvs = getColosseumIngredientVisual(name);
  const url = cvs ? cvs.toDataURL() : '';
  _colosseumVisualDataUrlCache.set(name, url);
  return url;
}

function drawColosseumIngredientIcon(ctx, name, cx, cy, size) {
  const cvs = getColosseumIngredientVisual(name);
  if (cvs) {
    const prev = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cvs, Math.round(cx - size / 2), Math.round(cy - size / 2), size, size);
    ctx.imageSmoothingEnabled = prev;
    return true;
  }
  // Crisp pixel-box fallback (no emojis)
  const half = Math.round(size / 2);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(cx - half + 2, cy - half + 2, size - 4, size - 4);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(name || '?').slice(0, 3).toUpperCase(), cx, cy);
  return false;
}

function getColosseumPlayerFacingDir(p) {
  if (p.dirY < 0) return 'up';
  if (p.dirY > 0) return 'down';
  if (p.dirX < 0) return 'left';
  if (p.dirX > 0) return 'right';
  return 'down';
}

function drawColosseumCustomPlayer(ctx, p) {
  const dir = getColosseumPlayerFacingDir(p);
  const drawSize = 44;
  const dx = Math.round(p.x + p.w / 2 - drawSize / 2);
  const dy = Math.round(p.y + p.h / 2 - drawSize / 2);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.beginPath();
  ctx.ellipse(p.x + p.w / 2, p.y + p.h, 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (typeof drawCustomCharacterSprite === 'function' && window.state && state.playerLook) {
    drawCustomCharacterSprite(ctx, dx, dy, drawSize, dir, state.playerLook, false);
    return;
  }
  if (typeof drawPlayerSprite === 'function') {
    drawPlayerSprite(ctx, dx, dy, drawSize, dir, 0);
    return;
  }
  if (typeof drawTrainerSprite === 'function') {
    drawTrainerSprite(ctx, dx, dy, drawSize, dir);
    return;
  }

  ctx.fillStyle = p.color;
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.strokeRect(p.x, p.y, p.w, p.h);
}

const COLOSSEUM_FOOD_POKEMON_POOL = [
  'fidough', 'dachsbun', 'alcremie', 'milcery', 'smoliv', 'applin',
  'tatsugiri', 'swirlix', 'slurpuff', 'vanillite', 'cherubi',
  'bounsweet', 'nacli', 'sinistea', 'miltank', 'exeggcute', 'tropius'
];


function getCaughtFoodPokemon() {
  if (!window.state || !Array.isArray(window.state.dex)) return [];
  const poolSet = new Set(COLOSSEUM_FOOD_POKEMON_POOL);
  const seen = new Set();
  const out = [];
  window.state.dex.forEach(mon => {
    if (!mon || !mon.id) return;
    const key = String(mon.id).toLowerCase().replace(/^overworld_/, '');
    if (seen.has(key)) return;
    if (poolSet.has(key)) {
      seen.add(key);
      out.push(mon);
    }
  });
  return out;
}

function getColosseumFoodPokemonArt(id) {
  const clean = String(id || 'fidough').toLowerCase();
  if (typeof getMonsterPixelData === 'function') {
    const d = getMonsterPixelData(clean);
    if (d && d.grid && d.palette) return d;
  }
  if (window.state && state.customSprites && state.customSprites[clean]) {
    return state.customSprites[clean];
  }
  if (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[clean]) {
    return MONSTER_PIXELS[clean];
  }
  if (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[clean]) {
    return DEFAULT_MONSTER_PIXELS[clean];
  }
  return null;
}


const _colosseumFoodPokeDataUrlCache = new Map();
function getColosseumFoodPokemonDataURL(id) {
  const clean = String(id || 'fidough').toLowerCase();
  if (_colosseumFoodPokeDataUrlCache.has(clean)) return _colosseumFoodPokeDataUrlCache.get(clean);
  const art = getColosseumFoodPokemonArt(clean);
  if (!art || !art.grid || !art.palette) {
    _colosseumFoodPokeDataUrlCache.set(clean, '');
    return '';
  }
  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const octx = off.getContext('2d');
  for (let r = 0; r < art.grid.length; r++) {
    const rowStr = art.grid[r] || '';
    for (let c = 0; c < rowStr.length; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = art.palette[ch];
      if (!color) continue;
      octx.fillStyle = color;
      octx.fillRect(c, r, 1, 1);
    }
  }
  const url = off.toDataURL();
  _colosseumFoodPokeDataUrlCache.set(clean, url);
  return url;
}


function pickColosseumHelperIngredient() {
  const g = _colosseumGame;
  if (g && Array.isArray(g.activeOrders) && g.activeOrders.length > 0 && Math.random() < 0.55) {
    const ord = g.activeOrders[Math.floor(Math.random() * g.activeOrders.length)];
    if (ord && Array.isArray(ord.items) && ord.items.length > 0) {
      return ord.items[Math.floor(Math.random() * ord.items.length)];
    }
  }
  return COLOSSEUM_INGREDIENT_NAMES[Math.floor(Math.random() * COLOSSEUM_INGREDIENT_NAMES.length)];
}

function initColosseumFoodPokemon(count = 3, excludeIds = []) {
  const caughtIds = new Set(
    (window.state && Array.isArray(state.dex))
      ? state.dex.map(p => String(p.id || '').toLowerCase())
      : []
  );
  const caughtFood = COLOSSEUM_FOOD_POKEMON_POOL.filter(id => caughtIds.has(id));
  const ex = new Set((excludeIds || []).map(x => String(x || '').toLowerCase()));
  const filteredCaught = caughtFood.filter(id => !ex.has(id));
  const filteredAll = COLOSSEUM_FOOD_POKEMON_POOL.filter(id => !ex.has(id));
  const source = filteredCaught.length >= count ? filteredCaught : (filteredAll.length >= count ? filteredAll : COLOSSEUM_FOOD_POKEMON_POOL);
  const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, count);

  return shuffled.map((id, idx) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.55 + Math.random() * 0.35; // Gentle, slow roaming speed
    const displayName = id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    return {
      id,
      name: displayName,
      x: 160 + idx * 240 + Math.random() * 60,
      y: 140 + (idx % 2) * 200 + Math.random() * 60,
      w: 36,
      h: 36,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      speed,
      dirTimer: 90 + Math.floor(Math.random() * 120),
      cooldown: 0,
      carryingIngredient: pickColosseumHelperIngredient(),
      bobPhase: Math.random() * Math.PI * 2
    };
  });
}

function updateColosseumFoodPokemon() {
  const g = _colosseumGame;
  if (!g || !Array.isArray(g.foodPokemon)) return;
  const players = g.p2 ? [g.p1, g.p2] : [g.p1];

  g.foodPokemon.forEach(fp => {
    fp.bobPhase += 0.1;
    if (fp.cooldown > 0) {
      fp.cooldown--;
      if (fp.cooldown === 0) {
        fp.carryingIngredient = pickColosseumHelperIngredient();
      }
    } else if (!fp.carryingIngredient) {
      fp.carryingIngredient = pickColosseumHelperIngredient();
    }

    fp.dirTimer--;
    if (fp.dirTimer <= 0) {
      const angle = Math.random() * Math.PI * 2;
      fp.vx = Math.cos(angle) * fp.speed;
      fp.vy = Math.sin(angle) * fp.speed;
      fp.dirTimer = 100 + Math.floor(Math.random() * 140);
    }

    fp.x += fp.vx;
    fp.y += fp.vy;

    const minX = 68, maxX = 900 - 68 - fp.w;
    const minY = 68, maxY = 600 - 68 - fp.h;
    if (fp.x < minX) { fp.x = minX; fp.vx = Math.abs(fp.vx); }
    if (fp.x > maxX) { fp.x = maxX; fp.vx = -Math.abs(fp.vx); }
    if (fp.y < minY) { fp.y = minY; fp.vy = Math.abs(fp.vy); }
    if (fp.y > maxY) { fp.y = maxY; fp.vy = -Math.abs(fp.vy); }

    if (fp.cooldown > 0) return;

    for (let i = 0; i < players.length; i++) {
      const p = players[i];
      if (!p || p.holding.length >= p.maxHold) continue;
      const overlap =
        p.x < fp.x + fp.w &&
        p.x + p.w > fp.x &&
        p.y < fp.y + fp.h &&
        p.y + p.h > fp.y;
      if (overlap) {
        const ing = fp.carryingIngredient || pickColosseumHelperIngredient();
        p.holding.push(ing);
        fp.carryingIngredient = null;
        fp.cooldown = 180;
        fp.vx = -fp.vx;
        fp.vy = -fp.vy;
        g.floatingTexts.push({
          x: fp.x + fp.w / 2,
          y: fp.y - 10,
          text: `${fp.name}: +${ing}`,
          life: 65,
          maxLife: 65
        });
        if (typeof sfx !== 'undefined') {
          if (typeof sfx.pokemonCry === 'function') sfx.pokemonCry(fp.id);
          else if (typeof sfx.blip === 'function') sfx.blip();
        }
        break;
      }
    }
  });
}

let _colosseumAudio = null;
let _colosseumGame = null;
let _colosseumKeys = {};
let _colosseumKeyListenersBound = false;

const COLOSSEUM_BGM_CANDIDATES = ['audios/food.mp3', 'audio/food.mp3', 'food.mp3'];

function playColosseumFoodBGM(candidateIdx = 0) {
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
    if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
    if (_colosseumAudio && !_colosseumAudio.paused && candidateIdx === 0) return;
    if (_colosseumAudio) {
      _colosseumAudio.pause();
      _colosseumAudio.onerror = null;
    }
    if (candidateIdx >= COLOSSEUM_BGM_CANDIDATES.length) return;
    const src = COLOSSEUM_BGM_CANDIDATES[candidateIdx];
    const aud = new Audio(src);
    aud.loop = true;
    aud.volume = 0.32;
    let retried = false;
    const tryNext = () => {
      if (retried) return;
      retried = true;
      if (candidateIdx + 1 < COLOSSEUM_BGM_CANDIDATES.length) {
        playColosseumFoodBGM(candidateIdx + 1);
      }
    };
    aud.onerror = tryNext;
    _colosseumAudio = aud;
    const p = aud.play();
    if (p && typeof p.catch === 'function') {
      p.catch(tryNext);
    }
  } catch (e) {}
}

function stopColosseumFoodBGM() {
  try {
    if (_colosseumAudio) {
      _colosseumAudio.pause();
      _colosseumAudio.currentTime = 0;
    }
  } catch (e) {}
  if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function' && window.state) {
    sfx.startBGM(window.state.currentMapId);
  }
}

function getColosseumHighestLevel() {
  try {
    return Math.max(1, Math.min(10, parseInt(localStorage.getItem('colosseumSauceLevel') || '1', 10) || 1));
  } catch (e) {
    return 1;
  }
}

function saveColosseumHighestLevel(lvl) {
  try {
    localStorage.setItem('colosseumSauceLevel', String(Math.min(10, lvl)));
  } catch (e) {}
}

function bindColosseumKeyListeners() {
  if (_colosseumKeyListenersBound) return;
  _colosseumKeyListenersBound = true;
  window.addEventListener('keydown', (e) => {
    const modal = document.getElementById('colosseumShowdownModal');
    if (!modal || modal.classList.contains('hidden')) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      closeColosseumShowdown();
      return;
    }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }
    _colosseumKeys[k] = true;
  });
  window.addEventListener('keyup', (e) => {
    _colosseumKeys[e.key.toLowerCase()] = false;
  });
}

function openColosseumShowdown() {
  if (window.state) {
    window.state.busy = true;
    window.state.keysHeld = {};
  }
  _colosseumKeys = {};
  bindColosseumKeyListeners();

  let modal = document.getElementById('colosseumShowdownModal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'colosseumShowdownModal';
  modal.className = 'fixed inset-0 bg-slate-950/92 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-3';
  modal.innerHTML = `
    <div class="w-full max-w-4xl retro-box p-2.5 sm:p-3.5 max-h-[96vh] flex flex-col gap-2 overflow-y-auto border-4 border-amber-500 bg-slate-900 text-white">
      <div class="flex items-center justify-between border-b-2 border-amber-500/60 pb-1.5 gap-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-amber-300 truncate">COLOSSEUM WORLD SAUCE SHOWDOWN</h2>
          <p class="text-[8px] text-slate-300 mt-0.5">Pick ingredients from boxes, stack up to 9, drop in Serving Pots! Drop on floor to discard.</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="colosseumRecipesBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[8px] px-2.5 py-1 font-bold">RECIPES</button>
          <button id="colosseumMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[8px] px-2.5 py-1 font-bold">LEVELS</button>
          <button id="closeColosseumBtn" type="button" class="pixel-btn bg-red-600 hover:bg-red-500 text-white text-[10px] px-2.5 py-1 font-bold">X</button>
        </div>
      </div>

      <!-- MENU / LEVEL SELECT -->
      <div id="colosseumMenuView" class="flex flex-col gap-2">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/80 border border-amber-500/40 rounded p-2 text-[8px] sm:text-[9px]">
          <div class="text-amber-300">
            <strong>P1 (Food Pokemon):</strong> WASD + E (Pick) / R (Drop)
            <span class="mx-2 text-slate-500">|</span>
            <strong>P2 (Food Pokemon):</strong> Arrows + O (Pick) / P (Drop)
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            <button id="colPlayers1Btn" type="button" class="pixel-btn bg-amber-500 text-slate-950 text-[8px] px-2.5 py-1 font-bold">1 PLAYER</button>
            <button id="colPlayers2Btn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[8px] px-2.5 py-1 font-bold">2 PLAYERS</button>
            <button id="colModeNormBtn" type="button" class="pixel-btn bg-emerald-600 text-white text-[8px] px-2.5 py-1 font-bold">NORMAL</button>
            <button id="colModeHardBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[8px] px-2.5 py-1 font-bold">HARD</button>
          </div>
        </div>

        <!-- FOOD POKEMON CHARACTER SELECT (FIGHTING DOJO STYLE) -->
        <div class="flex flex-col gap-2">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white">
            <div id="colSelectSlotP1Btn" class="rounded border-2 border-sky-400 bg-sky-950/80 p-2 flex items-center gap-2 cursor-pointer">
              <div id="colP1PreviewSprite" class="w-14 h-14 bg-slate-900 border border-sky-500 rounded p-1 shrink-0 flex items-center justify-center"></div>
              <div class="min-w-0">
                <div class="text-[7px] text-sky-300 font-bold">PLAYER 1 (CLICK TO PICK)</div>
                <div id="colP1PreviewName" class="text-[10px] font-bold truncate">---</div>
                <div id="colP1PreviewStats" class="text-[7px] text-slate-300 mt-0.5">WASD • E PICK • R DROP</div>
              </div>
            </div>

            <div id="colSelectSlotP2Btn" class="hidden rounded border-2 border-slate-600 bg-slate-900/70 p-2 flex items-center gap-2 cursor-pointer">
              <div id="colP2PreviewSprite" class="w-14 h-14 bg-slate-900 border border-rose-500 rounded p-1 shrink-0 flex items-center justify-center"></div>
              <div class="min-w-0">
                <div class="text-[7px] text-rose-300 font-bold">PLAYER 2 (CLICK TO PICK)</div>
                <div id="colP2PreviewName" class="text-[10px] font-bold truncate">---</div>
                <div id="colP2PreviewStats" class="text-[7px] text-slate-300 mt-0.5">ARROWS • O PICK • P DROP</div>
              </div>
            </div>
          </div>

          <div id="colEmptyFoodNotice" class="hidden bg-amber-100 border-2 border-amber-500 text-amber-950 rounded p-2.5 text-center text-[8px] sm:text-[9px] font-bold leading-relaxed">
            No Food Pokemon caught yet! Catch Food Pokemon (like Fidough, Smoliv, Alcremie, Applin, Tatsugiri, Swirlix, Vanillite, Cherubi, or Miltank) to unlock chefs here!
          </div>

          <div>
            <div class="text-[8px] font-bold text-amber-200 mb-1">CAUGHT FOOD POKEMON CHEFS:</div>
            <div id="colosseumFoodPickerGrid" class="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-36 overflow-y-auto p-1.5 bg-slate-200 border-2 border-slate-400 rounded"></div>
          </div>
        </div>

        <div id="colosseumLevelGrid" class="grid grid-cols-2 sm:grid-cols-5 gap-2"></div>
      </div>

      <!-- RECIPE STUDY BOOK VIEW -->
      <div id="colosseumRecipesView" class="hidden flex-col gap-2">
        <div class="flex items-center justify-between bg-slate-950/80 border border-amber-500/40 rounded px-2.5 py-1.5">
          <span class="text-[9px] font-bold text-amber-300">WORLD SAUCE RECIPE BOOK (30 RECIPES)</span>
          <button id="colCloseRecipesBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[8px] px-2.5 py-1 font-bold">BACK</button>
        </div>
        <div id="colosseumRecipesGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[64vh] overflow-y-auto pr-1"></div>
      </div>

      <!-- LIVE ARENA VIEW -->
      <div id="colosseumArenaView" class="hidden flex-col gap-2">
        <div class="flex items-center justify-between gap-2 bg-slate-950 border border-amber-500/60 rounded px-2.5 py-1 text-[9px] font-bold h-12 overflow-hidden">
          <div class="text-amber-300 shrink-0">TIME: <span id="colTimeLeft">60</span>s</div>
          <div id="colActiveOrders" class="flex items-center justify-center gap-1.5 flex-1 min-w-0 overflow-hidden"></div>
          <div class="text-emerald-400 shrink-0">SERVED: <span id="colScore">0</span> / <span id="colTarget">4</span></div>
        </div>
        <div class="w-full rounded border-2 border-amber-500 overflow-hidden bg-slate-950">
          <canvas id="colosseumCanvas" width="900" height="600" class="w-full h-auto block"></canvas>
        </div>
      </div>

      <!-- SHIFT RESULT VIEW -->
      <div id="colosseumResultView" class="hidden flex-col items-center justify-center gap-3 py-6 text-center bg-slate-950/90 rounded border-2 border-amber-500">
        <h3 id="colResultTitle" class="text-base sm:text-lg font-bold text-amber-300">SHIFT FINISHED!</h3>
        <p id="colResultStats" class="text-[10px] sm:text-xs text-slate-200 max-w-md"></p>
        <div class="flex items-center gap-2">
          <button id="colRetryBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9px] font-bold px-4 py-2">TRY AGAIN</button>
          <button id="colNextBtn" type="button" class="hidden pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">NEXT LEVEL</button>
          <button id="colBackMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[9px] font-bold px-4 py-2">LEVELS</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  _colosseumGame = {
    twoPlayers: false,
    hardMode: false,
    p1PokemonId: 'fidough',
    p2PokemonId: 'alcremie',
    activePickSlot: 1,
    running: false,
    level: 1,
    score: 0,
    target: 4,
    timeLeft: 60,
    recipePool: [],
    activeOrders: [],
    stations: [],
    foodPokemon: [],
    floatingTexts: [],
    p1: null,
    p2: null,
    gameTimer: null,
    orderTimer: null,
    rafId: null
  };

  document.getElementById('closeColosseumBtn').onclick = closeColosseumShowdown;
  document.getElementById('colosseumMenuBtn').onclick = showColosseumMenu;
  document.getElementById('colosseumRecipesBtn').onclick = showColosseumRecipesBook;
  document.getElementById('colCloseRecipesBtn').onclick = showColosseumMenu;
  document.getElementById('colBackMenuBtn').onclick = showColosseumMenu;
  document.getElementById('colRetryBtn').onclick = () => startColosseumLevel(_colosseumGame.level);
  document.getElementById('colNextBtn').onclick = () => startColosseumLevel(Math.min(10, _colosseumGame.level + 1));

  document.getElementById('colSelectSlotP1Btn').onclick = () => { if (_colosseumGame) { _colosseumGame.activePickSlot = 1; renderColosseumFoodPicker(); } };
  document.getElementById('colSelectSlotP2Btn').onclick = () => { if (_colosseumGame) { _colosseumGame.activePickSlot = 2; renderColosseumFoodPicker(); } };
  document.getElementById('colPlayers1Btn').onclick = () => setColosseumPlayers(false);
  document.getElementById('colPlayers2Btn').onclick = () => setColosseumPlayers(true);
  document.getElementById('colModeNormBtn').onclick = () => setColosseumHardMode(false);
  document.getElementById('colModeHardBtn').onclick = () => setColosseumHardMode(true);

  // Start BGM immediately on entering the Colosseum (even on the menu page)
  playColosseumFoodBGM();
  showColosseumMenu();
}

function showColosseumRecipesBook() {
  stopColosseumLoop();
  document.getElementById('colosseumMenuView')?.classList.add('hidden');
  document.getElementById('colosseumArenaView')?.classList.add('hidden');
  document.getElementById('colosseumResultView')?.classList.add('hidden');
  const recView = document.getElementById('colosseumRecipesView');
  if (recView) {
    recView.classList.remove('hidden');
    recView.classList.add('flex');
  }
  const grid = document.getElementById('colosseumRecipesGrid');
  if (!grid) return;
  grid.innerHTML = '';

  COLOSSEUM_WORLD_SAUCES.forEach((sauce, idx) => {
    const card = document.createElement('div');
    card.className = 'bg-slate-950/90 border border-amber-500/40 rounded p-2 flex flex-col gap-1';
    const itemsHtml = Object.entries(sauce.ind).map(([ing, qty]) => {
      const url = getColosseumIngredientDataURL(ing);
      const imgTag = url
        ? `<img src="${url}" alt="${ing}" class="w-4 h-4 inline-block" style="image-rendering:pixelated;" />`
        : '';
      return `<span class="inline-flex items-center gap-1 bg-slate-800 border border-slate-600 rounded px-1.5 py-0.5 text-[7px] text-slate-100">${imgTag}<span>${ing} x${qty}</span></span>`;
    }).join('');
    card.innerHTML = `
      <div class="text-[8px] font-bold text-amber-300">${idx + 1}. ${sauce.name}</div>
      <div class="flex flex-wrap gap-1">${itemsHtml}</div>
    `;
    grid.appendChild(card);
  });
}


function renderColosseumFoodPicker() {
  const g = _colosseumGame;
  if (!g) return;
  const caught = getCaughtFoodPokemon();
  const p1Box = document.getElementById('colSelectSlotP1Btn');
  const p2Box = document.getElementById('colSelectSlotP2Btn');
  const p1Spr = document.getElementById('colP1PreviewSprite');
  const p2Spr = document.getElementById('colP2PreviewSprite');
  const p1Name = document.getElementById('colP1PreviewName');
  const p2Name = document.getElementById('colP2PreviewName');
  const emptyNotice = document.getElementById('colEmptyFoodNotice');
  const grid = document.getElementById('colosseumFoodPickerGrid');

  if (!g.twoPlayers && g.activePickSlot === 2) g.activePickSlot = 1;

  if (p1Box) {
    p1Box.className = `rounded border-2 p-2 flex items-center gap-2 cursor-pointer ${
      g.activePickSlot === 1 ? 'border-sky-400 bg-sky-950/80 ring-2 ring-sky-400' : 'border-slate-600 bg-slate-900/70'
    }`;
  }
  if (p2Box) {
    p2Box.className = `${g.twoPlayers ? 'flex' : 'hidden'} rounded border-2 p-2 items-center gap-2 cursor-pointer ${
      g.activePickSlot === 2 ? 'border-rose-400 bg-rose-950/80 ring-2 ring-rose-400' : 'border-slate-600 bg-slate-900/70'
    }`;
  }

  const renderSpr = (mon) => {
    if (typeof renderMonsterSVG === 'function') return renderMonsterSVG(mon);
    const url = getColosseumFoodPokemonDataURL(mon.id);
    return url ? `<img src="${url}" alt="${mon.id}" class="w-10 h-10" style="image-rendering:pixelated;" />` : '';
  };

  if (caught.length === 0) {
    if (emptyNotice) emptyNotice.classList.remove('hidden');
    if (grid) grid.innerHTML = '';
    if (p1Name) p1Name.textContent = 'LOCKED';
    if (p2Name) p2Name.textContent = 'LOCKED';
    if (p1Spr) p1Spr.innerHTML = '';
    if (p2Spr) p2Spr.innerHTML = '';
    return;
  }

  if (emptyNotice) emptyNotice.classList.add('hidden');

  if (!caught.some(m => String(m.id).toLowerCase() === String(g.p1PokemonId || '').toLowerCase())) {
    g.p1PokemonId = String(caught[0].id).toLowerCase();
  }
  if (!caught.some(m => String(m.id).toLowerCase() === String(g.p2PokemonId || '').toLowerCase())) {
    g.p2PokemonId = String((caught.length > 1 ? caught[1] : caught[0]).id).toLowerCase();
  }

  const m1 = caught.find(m => String(m.id).toLowerCase() === g.p1PokemonId) || caught[0];
  const m2 = caught.find(m => String(m.id).toLowerCase() === g.p2PokemonId) || caught[0];

  if (p1Spr) p1Spr.innerHTML = renderSpr(m1);
  if (p2Spr) p2Spr.innerHTML = renderSpr(m2);
  if (p1Name) p1Name.textContent = (m1.name || m1.id).toUpperCase();
  if (p2Name) p2Name.textContent = (m2.name || m2.id).toUpperCase();

  if (!grid) return;
  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  caught.forEach(mon => {
    const monId = String(mon.id).toLowerCase();
    const isP1 = monId === g.p1PokemonId;
    const isP2 = g.twoPlayers && monId === g.p2PokemonId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rounded border-2 p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer transition ${
      isP1 && isP2
        ? 'border-amber-400 bg-amber-100'
        : isP1
        ? 'border-sky-500 bg-sky-100'
        : isP2
        ? 'border-rose-500 bg-rose-100'
        : 'border-slate-400 bg-slate-100 hover:border-amber-500 hover:bg-amber-50'
    }`;

    const badge = isP1 && isP2 ? 'P1+P2' : (isP1 ? 'P1' : (isP2 ? 'P2' : ''));
    btn.innerHTML = `
      <div class="w-full flex justify-between items-center text-[6px] font-bold min-h-[10px]">
        <span class="text-slate-600">Lv${mon.level || 5}</span>
        ${badge ? `<span class="px-1 rounded bg-slate-900 text-amber-300">${badge}</span>` : ''}
      </div>
      <div class="w-11 h-11 bg-slate-900 border border-slate-700 rounded p-0.5 flex items-center justify-center">
        ${renderSpr(mon)}
      </div>
      <div class="text-[7px] font-bold text-slate-900 truncate w-full">${(mon.name || mon.id).toUpperCase()}</div>
    `;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      if (g.activePickSlot === 1) {
        g.p1PokemonId = monId;
        if (g.twoPlayers) g.activePickSlot = 2;
      } else {
        g.p2PokemonId = monId;
      }
      renderColosseumFoodPicker();
    });
    frag.appendChild(btn);
  });
  grid.appendChild(frag);
}

function setColosseumPlayers(isTwo) {
  if (!_colosseumGame) return;
  _colosseumGame.twoPlayers = isTwo;
  document.getElementById('colPlayers1Btn').className = `pixel-btn ${!isTwo ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-200'} text-[8px] px-2.5 py-1 font-bold`;
  document.getElementById('colPlayers2Btn').className = `pixel-btn ${isTwo ? 'bg-sky-500 text-slate-950' : 'bg-slate-700 text-slate-200'} text-[8px] px-2.5 py-1 font-bold`;
  renderColosseumFoodPicker();
}

function setColosseumHardMode(isHard) {
  if (!_colosseumGame) return;
  _colosseumGame.hardMode = isHard;
  document.getElementById('colModeNormBtn').className = `pixel-btn ${!isHard ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-200'} text-[8px] px-2.5 py-1 font-bold`;
  document.getElementById('colModeHardBtn').className = `pixel-btn ${isHard ? 'bg-rose-600 text-white' : 'bg-slate-700 text-slate-200'} text-[8px] px-2.5 py-1 font-bold`;
}

function stopColosseumLoop() {
  if (!_colosseumGame) return;
  _colosseumGame.running = false;
  if (_colosseumGame.gameTimer) { clearInterval(_colosseumGame.gameTimer); _colosseumGame.gameTimer = null; }
  if (_colosseumGame.orderTimer) { clearInterval(_colosseumGame.orderTimer); _colosseumGame.orderTimer = null; }
  if (_colosseumGame.rafId) { cancelAnimationFrame(_colosseumGame.rafId); _colosseumGame.rafId = null; }
}

function showColosseumMenu() {
  stopColosseumLoop();
  document.getElementById('colosseumMenuView')?.classList.remove('hidden');
  document.getElementById('colosseumRecipesView')?.classList.add('hidden');
  document.getElementById('colosseumArenaView')?.classList.add('hidden');
  document.getElementById('colosseumResultView')?.classList.add('hidden');

  renderColosseumFoodPicker();
  const grid = document.getElementById('colosseumLevelGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const highest = getColosseumHighestLevel();

  for (let i = 1; i <= 10; i++) {
    const conf = COLOSSEUM_LEVEL_CONFIGS[i - 1];
    const hasChef = getCaughtFoodPokemon().length > 0;
    const unlocked = hasChef && i <= highest;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = !unlocked;
    btn.className = `pixel-btn p-2.5 flex flex-col items-center justify-center gap-1 ${
      unlocked
        ? 'bg-slate-800 hover:bg-amber-900/60 border-amber-400 text-white'
        : 'bg-slate-950/70 border-slate-700 text-slate-500 cursor-not-allowed'
    }`;
    btn.innerHTML = unlocked
      ? `<span class="text-xs font-bold text-amber-300">LVL ${i}</span><span class="text-[8px]">${conf.sauces} World Sauces</span><span class="text-[7px] text-emerald-300">Target: ${conf.target}</span>`
      : `<span class="text-[8px] font-bold text-slate-500">LOCKED</span><span class="text-[8px]">LVL ${i}</span>`;
    if (unlocked) btn.onclick = () => startColosseumLevel(i);
    grid.appendChild(btn);
  }
}

function closeColosseumShowdown() {
  stopColosseumLoop();
  stopColosseumFoodBGM();
  const modal = document.getElementById('colosseumShowdownModal');
  if (modal) modal.remove();
  if (window.state) {
    window.state.busy = false;
    window.state.keysHeld = {};
  }
  _colosseumKeys = {};
}

function initColosseumStations() {
  const stations = [];
  const gridCols = 15, gridRows = 10;
  stations.push({ x: 7, y: 0, type: 'serve', pot: [] });
  stations.push({ x: 7, y: 9, type: 'serve', pot: [] });

  const perimeter = [];
  for (let x = 1; x < gridCols - 1; x++) {
    if (x !== 7) perimeter.push({ x, y: 0 });
    if (x !== 7) perimeter.push({ x, y: 9 });
  }
  for (let y = 1; y < gridRows - 1; y++) {
    perimeter.push({ x: 0, y });
    perimeter.push({ x: 14, y });
  }

  let idx = 0;
  COLOSSEUM_INGREDIENT_NAMES.forEach((name) => {
    if (idx < perimeter.length) {
      const pos = perimeter[idx++];
      stations.push({ x: pos.x, y: pos.y, type: 'ingredient', item: name });
    }
  });
  while (idx < perimeter.length) {
    const pos = perimeter[idx++];
    stations.push({ x: pos.x, y: pos.y, type: 'counter', item: null });
  }
  return stations;
}

function startColosseumLevel(levelNum) {
  const g = _colosseumGame;
  if (!g) return;
  stopColosseumLoop();

  const lvl = Math.max(1, Math.min(10, Number(levelNum) || 1));
  const conf = COLOSSEUM_LEVEL_CONFIGS[lvl - 1];
  g.level = lvl;
  g.target = conf.target;
  g.recipePool = COLOSSEUM_WORLD_SAUCES.slice(0, conf.sauces);
  g.score = 0;
  g.timeLeft = 60;
  g.floatingTexts = [];
  g.activeOrders = [];
  g.stations = initColosseumStations();
  const p1Species = g.p1PokemonId || 'fidough';
  const p2Species = g.p2PokemonId || 'alcremie';
  const fmtName = (id) => String(id).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  g.foodPokemon = initColosseumFoodPokemon(3, g.twoPlayers ? [p1Species, p2Species] : [p1Species]);

  g.p1 = {
    x: 300, y: 360, w: 36, h: 36, speed: 4.3, color: '#ef4444', name: 'P1 ' + fmtName(p1Species),
    isFoodPokemon: true, pokemonId: p1Species,
    dirX: 0, dirY: -1, holding: [], maxHold: 9,
    keys: { up: 'w', left: 'a', down: 's', right: 'd', pick: 'e', drop: 'r' },
    pickPressed: false, dropPressed: false
  };
  g.p2 = g.twoPlayers ? {
    x: 540, y: 360, w: 36, h: 36, speed: 4.3, color: '#3b82f6', name: 'P2 ' + fmtName(p2Species),
    isFoodPokemon: true, pokemonId: p2Species,
    dirX: 0, dirY: -1, holding: [], maxHold: 9,
    keys: { up: 'arrowup', left: 'arrowleft', down: 'arrowdown', right: 'arrowright', pick: 'o', drop: 'p' },
    pickPressed: false, dropPressed: false
  } : null;

  document.getElementById('colosseumMenuView')?.classList.add('hidden');
  document.getElementById('colosseumRecipesView')?.classList.add('hidden');
  document.getElementById('colosseumResultView')?.classList.add('hidden');
  document.getElementById('colosseumArenaView')?.classList.remove('hidden');
  document.getElementById('colosseumArenaView')?.classList.add('flex');

  document.getElementById('colScore').textContent = '0';
  document.getElementById('colTarget').textContent = String(g.target);
  document.getElementById('colTimeLeft').textContent = '60';

  addColosseumOrder();
  addColosseumOrder();
  playColosseumFoodBGM();

  g.running = true;
  g.gameTimer = setInterval(() => {
    if (!g.running) return;
    g.timeLeft--;
    const tEl = document.getElementById('colTimeLeft');
    if (tEl) tEl.textContent = String(Math.max(0, g.timeLeft));
    if (g.timeLeft <= 0) finishColosseumShift();
  }, 1000);

  g.orderTimer = setInterval(() => {
    if (g.running && g.activeOrders.length < 3) addColosseumOrder();
  }, 14000);

  const loop = () => {
    if (!g.running) return;
    updateColosseumPlayer(g.p1);
    if (g.p2) updateColosseumPlayer(g.p2);
    updateColosseumFoodPokemon();
    drawColosseumArena();
    g.rafId = requestAnimationFrame(loop);
  };
  g.rafId = requestAnimationFrame(loop);
}

function addColosseumOrder() {
  const g = _colosseumGame;
  if (!g || !g.recipePool.length) return;
  const rec = g.recipePool[Math.floor(Math.random() * g.recipePool.length)];
  g.activeOrders.push(rec);
  renderColosseumOrdersHUD();
}

function renderColosseumOrdersHUD() {
  const g = _colosseumGame;
  const box = document.getElementById('colActiveOrders');
  if (!g || !box) return;
  box.innerHTML = '';
  g.activeOrders.forEach(ord => {
    const badge = document.createElement('div');
    badge.className = 'bg-rose-800 border border-amber-400 rounded px-2 py-0.5 flex flex-col items-center justify-center shrink-0';
    const shortName = ord.name.replace(/\s*\([^)]*\)/, '');
    if (g.hardMode) {
      badge.innerHTML = `<div class="text-[8px] font-bold text-amber-200 whitespace-nowrap">${shortName}</div><div class="text-[6px] text-rose-200">MEMORY</div>`;
    } else {
      const counts = {};
      ord.items.forEach(i => { counts[i] = (counts[i] || 0) + 1; });
      const iconsHtml = Object.entries(counts).map(([k, v]) => {
        const url = getColosseumIngredientDataURL(k);
        const imgTag = url
          ? `<img src="${url}" alt="${k}" title="${k}" class="w-4 h-4 inline-block" style="image-rendering:pixelated;" />`
          : `<span class="text-[7px]">${k.slice(0, 2)}</span>`;
        return `<span class="inline-flex items-center gap-0.5">${imgTag}<span class="text-[7px] text-white">x${v}</span></span>`;
      }).join('');
      badge.innerHTML = `<div class="text-[7px] font-bold text-amber-200 whitespace-nowrap leading-none mb-0.5">${shortName}</div><div class="flex items-center gap-1">${iconsHtml}</div>`;
    }
    box.appendChild(badge);
  });
}

function getColosseumTargetedStation(p) {
  const tileSize = 60;
  const tx = p.x + p.w / 2 + p.dirX * 35;
  const ty = p.y + p.h / 2 + p.dirY * 35;
  const gx = Math.floor(tx / tileSize);
  const gy = Math.floor(ty / tileSize);
  return _colosseumGame.stations.find(s => s.x === gx && s.y === gy) || null;
}

function handleColosseumAction(p, action) {
  const st = getColosseumTargetedStation(p);
  if (action === 'pick') {
    if (!st) return;
    if (st.type === 'ingredient' && p.holding.length < p.maxHold) {
      p.holding.push(st.item);
      if (typeof sfx !== 'undefined') sfx.blip();
    } else if (st.type === 'counter' && st.item && p.holding.length < p.maxHold) {
      p.holding.push(st.item);
      st.item = null;
      if (typeof sfx !== 'undefined') sfx.blip();
    } else if (st.type === 'serve' && st.pot.length > 0 && p.holding.length < p.maxHold) {
      p.holding.push(st.pot.pop());
      if (typeof sfx !== 'undefined') sfx.blip();
    }
  } else if (action === 'drop') {
    if (st && st.type === 'serve' && p.holding.length > 0) {
      st.pot.push(p.holding.pop());
      if (typeof sfx !== 'undefined') sfx.npcChime();
      checkColosseumPot(st, p);
    } else if (st && st.type === 'counter' && !st.item && p.holding.length > 0) {
      st.item = p.holding.pop();
      if (typeof sfx !== 'undefined') sfx.blip();
    } else if (!st && p.holding.length > 0) {
      p.holding.pop();
      if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    }
  }
}

function checkColosseumPot(st, p) {
  const g = _colosseumGame;
  const potSorted = [...st.pot].sort();
  const matchIdx = g.activeOrders.findIndex(ord => {
    const ordSorted = [...ord.items].sort();
    return ordSorted.length === potSorted.length && ordSorted.every((v, i) => v === potSorted[i]);
  });
  if (matchIdx !== -1) {
    g.activeOrders.splice(matchIdx, 1);
    g.score++;
    g.timeLeft += 10;
    const sEl = document.getElementById('colScore');
    const tEl = document.getElementById('colTimeLeft');
    if (sEl) sEl.textContent = String(g.score);
    if (tEl) tEl.textContent = String(g.timeLeft);
    g.floatingTexts.push({ x: p.x + p.w / 2, y: p.y - 10, text: '+1 SERVED (+10s)', life: 55, maxLife: 55 });
    st.pot = [];
    if (typeof sfx !== 'undefined') sfx.heal();
    addColosseumOrder();
    renderColosseumOrdersHUD();
  }
}

function updateColosseumPlayer(p) {
  let dx = 0, dy = 0;
  if (_colosseumKeys[p.keys.left])  { dx = -1; p.dirX = -1; p.dirY = 0; }
  if (_colosseumKeys[p.keys.right]) { dx = 1;  p.dirX = 1;  p.dirY = 0; }
  if (_colosseumKeys[p.keys.up])    { dy = -1; p.dirX = 0;  p.dirY = -1; }
  if (_colosseumKeys[p.keys.down])  { dy = 1;  p.dirX = 0;  p.dirY = 1; }
  if (dx !== 0 && dy !== 0) { dx *= 0.7071; dy *= 0.7071; }

  p.x = Math.max(60, Math.min(900 - 60 - p.w, p.x + dx * p.speed));
  p.y = Math.max(60, Math.min(600 - 60 - p.h, p.y + dy * p.speed));

  if (_colosseumKeys[p.keys.pick]) {
    if (!p.pickPressed) { handleColosseumAction(p, 'pick'); p.pickPressed = true; }
  } else { p.pickPressed = false; }

  if (_colosseumKeys[p.keys.drop]) {
    if (!p.dropPressed) { handleColosseumAction(p, 'drop'); p.dropPressed = true; }
  } else { p.dropPressed = false; }
}

function drawColosseumArena() {
  const g = _colosseumGame;
  const cvs = document.getElementById('colosseumCanvas');
  if (!g || !cvs) return;
  const ctx = cvs.getContext('2d');
  const tileSize = 60, gridCols = 15, gridRows = 10;

  ctx.clearRect(0, 0, 900, 600);

  // Colosseum warm travertine floor tiles
  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#fef3c7' : '#fde68a';
      if (r === 0 || r === gridRows - 1 || c === 0 || c === gridCols - 1) ctx.fillStyle = '#92400e';
      ctx.fillRect(c * tileSize, r * tileSize, tileSize, tileSize);
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(c * tileSize, r * tileSize, tileSize, tileSize);
    }
  }

  // Stations
  const potCanvas = getColosseumServePotCanvas();
  g.stations.forEach(s => {
    const sx = s.x * tileSize, sy = s.y * tileSize;
    ctx.fillStyle = s.type === 'ingredient' ? '#b45309' : (s.type === 'serve' ? '#15803d' : '#64748b');
    ctx.fillRect(sx + 2, sy + 2, tileSize - 4, tileSize - 4);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 2, sy + 2, tileSize - 4, tileSize - 4);

    if (s.type === 'ingredient' && s.item) {
      drawColosseumIngredientIcon(ctx, s.item, sx + tileSize / 2, sy + tileSize / 2, 36);
    } else if (s.type === 'counter' && s.item) {
      drawColosseumIngredientIcon(ctx, s.item, sx + tileSize / 2, sy + tileSize / 2, 34);
    } else if (s.type === 'serve' && potCanvas) {
      const prev = ctx.imageSmoothingEnabled;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(potCanvas, sx + 10, sy + 10, 40, 40);
      ctx.imageSmoothingEnabled = prev;
    }

    if (s.type === 'serve' && s.pot.length > 0) {
      const drawLen = Math.min(s.pot.length, 6);
      const startX = sx + tileSize / 2 - ((drawLen - 1) * 9);
      const stackY = s.y === 0 ? sy + tileSize + 14 : sy - 14;
      for (let i = 0; i < drawLen; i++) {
        drawColosseumIngredientIcon(ctx, s.pot[i], startX + i * 18, stackY, 18);
      }
      if (s.pot.length > 6) {
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('+', startX + 6 * 18, stackY);
      }
    }
  });

  // Roaming Food Pokemon helpers (slowly wander; touch to receive a random ingredient!)
  if (Array.isArray(g.foodPokemon)) {
    g.foodPokemon.forEach(fp => {
      const bob = Math.sin(fp.bobPhase) * 3;
      const art = getColosseumFoodPokemonArt(fp.id);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(fp.x + fp.w / 2, fp.y + fp.h - 2, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      if (fp.cooldown > 0) ctx.globalAlpha = 0.6;
      if (art && art.grid && art.palette && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, art.grid, art.palette, fp.x, fp.y + bob, fp.w, fp.vx > 0);
      } else {
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(fp.x + 4, fp.y + 4 + bob, fp.w - 8, fp.h - 8);
      }
      ctx.restore();

      // Draw the carried ingredient 16x16 sprite right on top of the helper Pokemon's head
      if (fp.cooldown <= 0 && fp.carryingIngredient) {
        drawColosseumIngredientIcon(ctx, fp.carryingIngredient, fp.x + fp.w / 2, fp.y - 10 + bob, 18);
      }

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fp.name, fp.x + fp.w / 2, fp.y + fp.h + 10);
    });
  }

  // Players (P1 = Custom Trainer Character, P2 = Food Pokemon)
  const players = g.p2 ? [g.p1, g.p2] : [g.p1];
  players.forEach(p => {
    if (p.isFoodPokemon) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, p.y + p.h, 15, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      const art = getColosseumFoodPokemonArt(p.pokemonId || 'alcremie');
      if (art && art.grid && art.palette && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, art.grid, art.palette, p.x - 4, p.y - 4, 44, p.dirX > 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.w, p.h);
      }
    } else {
      drawColosseumCustomPlayer(ctx, p);
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.name, p.x + p.w / 2, p.y + p.h + 12);

    if (p.holding.length > 0) {
      p.holding.forEach((item, idx) => {
        const cIdx = idx % 3, rIdx = Math.floor(idx / 3);
        drawColosseumIngredientIcon(ctx, item, p.x + p.w / 2 + (cIdx - 1) * 16, p.y - 14 - rIdx * 16, 16);
      });
    }
  });

  // Tooltips for targeted stations
  const tooltips = new Map();
  players.forEach(p => {
    const st = getColosseumTargetedStation(p);
    if (!st) return;
    let txt = '';
    if (st.type === 'ingredient') txt = st.item;
    else if (st.type === 'counter' && st.item) txt = st.item;
    else if (st.type === 'serve') {
      if (st.pot.length === 0) txt = 'Serving Pot (Empty)';
      else {
        const c = {};
        st.pot.forEach(i => { c[i] = (c[i] || 0) + 1; });
        txt = Object.entries(c).map(([k, v]) => `${k} x${v}`).join(', ');
      }
    }
    if (txt) tooltips.set(st, txt);
  });

  tooltips.forEach((txt, st) => {
    ctx.font = 'bold 13px sans-serif';
    const w = ctx.measureText(txt).width + 16;
    const h = 24;
    let dx = st.x * tileSize + tileSize / 2 - w / 2;
    dx = Math.max(6, Math.min(900 - w - 6, dx));
    const dy = st.y === 0 ? st.y * tileSize + tileSize + 6 : st.y * tileSize - h - 6;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(dx, dy, w, h);
    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, dx + w / 2, dy + h / 2);
  });

  // Floating texts
  for (let i = g.floatingTexts.length - 1; i >= 0; i--) {
    const ft = g.floatingTexts[i];
    ctx.fillStyle = `rgba(21, 128, 61, ${ft.life / ft.maxLife})`;
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ft.text, ft.x, ft.y);
    ft.y -= 1;
    ft.life--;
    if (ft.life <= 0) g.floatingTexts.splice(i, 1);
  }
}

function finishColosseumShift() {
  const g = _colosseumGame;
  stopColosseumLoop();
  document.getElementById('colosseumArenaView')?.classList.add('hidden');
  const resView = document.getElementById('colosseumResultView');
  if (resView) {
    resView.classList.remove('hidden');
    resView.classList.add('flex');
  }
  const passed = g.score >= g.target;
  const titleEl = document.getElementById('colResultTitle');
  const statsEl = document.getElementById('colResultStats');
  const nextBtn = document.getElementById('colNextBtn');

  if (passed) {
    if (typeof sfx !== 'undefined') sfx.grandVictoryFanfare();
    titleEl.textContent = g.level === 10 ? 'WORLD SAUCE GRAND MASTER!' : `LEVEL ${g.level} PASSED!`;
    titleEl.className = 'text-base sm:text-lg font-bold text-emerald-400';
    statsEl.textContent = `You served ${g.score} / ${g.target} world sauces!`;
    if (g.level < 10) {
      if (g.level >= getColosseumHighestLevel()) saveColosseumHighestLevel(g.level + 1);
      nextBtn?.classList.remove('hidden');
    } else {
      nextBtn?.classList.add('hidden');
    }
  } else {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    titleEl.textContent = 'SHIFT FAILED!';
    titleEl.className = 'text-base sm:text-lg font-bold text-rose-400';
    statsEl.textContent = `You served ${g.score} / ${g.target} world sauces. Try again!`;
    nextBtn?.classList.add('hidden');
  }
}

window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._colosseumWrapped) {
      const orig = window.interactWithFacingNPC;
      window.interactWithFacingNPC = function(...args) {
        if (isColosseumMap() && window.state && state.playerWorld) {
          const pw = state.playerWorld;
          const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
          const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
          const fx = pw.gridX + dx, fy = pw.gridY + dy;
          if (isColosseumBlockedTile(fx, fy)) {
            if (typeof sfx !== 'undefined') sfx.npcChime();
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(
                'ROMAN COLOSSEUM: Step onto the golden entrance mat to play the 1P/2P World Sauce Showdown!',
                'COLOSSEUM ARENA',
                'ITALY MONUMENT • WORLD SAUCES'
              );
            }
            return;
          }
        }
        return orig.apply(this, args);
      };
      window.interactWithFacingNPC._colosseumWrapped = true;
    }
  }, 260);
});

window.COLOSSEUM_PLACEMENT = COLOSSEUM_PLACEMENT;
window.isColosseumBlockedTile = isColosseumBlockedTile;
window.isColosseumEntranceTile = isColosseumEntranceTile;
window.drawColosseumOnCanvas = drawColosseumOnCanvas;
window.openColosseumShowdown = openColosseumShowdown;
window.closeColosseumShowdown = closeColosseumShowdown;
window.startColosseumLevel = startColosseumLevel;
