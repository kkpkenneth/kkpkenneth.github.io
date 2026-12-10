/********************************************************************
 * dimsum.js
 * Taiwan Monument: Night Market Food Stall with Floating Sky Lanterns
 * Entrance Gimmick: Timed Dim Sum Cooking Game with Foodie Pokémon
 ********************************************************************/

const DIMSUM_FOODIE_POKEMON = [
  { id: 'snorlax', name: 'SNORLAX' },
  { id: 'munchlax', name: 'MUNCHLAX' },
  { id: 'lickitung', name: 'LICKITUNG' },
  { id: 'greedent', name: 'GREEDENT' },
  { id: 'morpeko', name: 'MORPEKO' },
  { id: 'slurpuff', name: 'SLURPUFF' },
  { id: 'alcremie', name: 'ALCREMIE' },
  { id: 'dachsbun', name: 'DACHSBUN' },
  { id: 'gulpin', name: 'GULPIN' }
];

const DIMSUM_INGREDIENTS = [
  { id: 'shrimp',   label: 'Shrimp',       color: '#fb7185' },
  { id: 'pork',     label: 'Roast Pork',   color: '#b45309' },
  { id: 'wrapper',  label: 'Wrapper',      color: '#fef3c7' },
  { id: 'dough',    label: 'Fluffy Dough', color: '#fde68a' },
  { id: 'broth',    label: 'Rich Broth',   color: '#d97706' },
  { id: 'egg',      label: 'Egg Custard',  color: '#facc15' },
  { id: 'radish',   label: 'White Radish', color: '#f8fafc' },
  { id: 'rice',     label: 'Rice Flour',   color: '#e2e8f0' },
  { id: 'tea',      label: 'Milk Tea',     color: '#c2410c' },
  { id: 'boba',     label: 'Tapioca Boba', color: '#1e293b' },
  { id: 'scallion', label: 'Scallion',     color: '#22c55e' },
  { id: 'beef',     label: 'Braised Beef', color: '#78350f' }
];

const DIMSUM_RECIPES = [
  { name: 'Har Gow (Shrimp Dumpling)', ingredients: ['shrimp', 'wrapper', 'rice'],         time: 18 },
  { name: 'Siu Mai (Pork & Shrimp)',   ingredients: ['pork', 'shrimp', 'wrapper'],         time: 18 },
  { name: 'Char Siu Bao (BBQ Bun)',    ingredients: ['pork', 'dough', 'scallion'],         time: 18 },
  { name: 'Xiao Long Bao (Soup Dumpling)', ingredients: ['pork', 'broth', 'wrapper'],      time: 18 },
  { name: 'Dan Tat (Egg Tart)',        ingredients: ['egg', 'dough'],                      time: 15 },
  { name: 'Lo Bak Go (Turnip Cake)',   ingredients: ['radish', 'rice', 'scallion'],        time: 18 },
  { name: 'Taiwanese Bubble Tea',      ingredients: ['tea', 'boba'],                       time: 15 },
  { name: 'Taiwanese Beef Noodles',    ingredients: ['beef', 'broth', 'scallion'],         time: 18 }
];

let _dimsumOpen = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
let _dimsumScore = 0;
let _dimsumStreak = 0;
let _dimsumDish = null;
let _dimsumFoodie = null;
let _dimsumSelected = [];
let _dimsumTimeLeft = 18.0;
let _dimsumTimerId = null;

function getFoodieCustomer() {
  const caught = (typeof state !== 'undefined' && Array.isArray(state.dex)) ? state.dex : [];
  const pool = [];
  DIMSUM_FOODIE_POKEMON.forEach(fp => {
    const owned = caught.find(m => (m.id || '').toLowerCase() === fp.id);
    if (owned) pool.push(owned);
  });
  const list = pool.length > 0 ? pool : DIMSUM_FOODIE_POKEMON;
  return list[Math.floor(Math.random() * list.length)];
}

function ensureDimsumModal() {
  let modal = document.getElementById('dimsumCookingModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'dimsumCookingModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-2xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-3 overflow-y-auto border-4 border-amber-500">
      <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-red-900">TAIWAN NIGHT MARKET — DIM SUM COOKING</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Pick the exact ingredients for each Foodie Pokémon's dish before time runs out!</p>
        </div>
        <button id="closeDimsumBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white px-3 py-2 rounded border-2 border-slate-950 text-[8px] sm:text-[9px] font-bold">
        <span id="dimsumScoreBadge" class="text-amber-300">SCORE: 0</span>
        <span id="dimsumStreakBadge" class="text-emerald-300">STREAK: 0</span>
        <span id="dimsumTimerBadge" class="text-rose-300">TIME: 18.0s</span>
      </div>

      <div class="w-full h-2.5 bg-slate-300 border-2 border-slate-900 rounded overflow-hidden">
        <div id="dimsumTimerBar" class="h-full bg-emerald-500 transition-all duration-100" style="width: 100%;"></div>
      </div>

      <div class="bg-amber-50 border-2 border-amber-400 rounded p-3 flex items-center gap-3">
        <div class="w-20 h-20 rounded-lg bg-slate-900 border-2 border-amber-500 p-1.5 shrink-0 flex items-center justify-center">
          <div id="dimsumFoodieSprite" class="w-16 h-16 anim-idle"></div>
        </div>
        <div class="flex-1 min-w-0">
          <div id="dimsumFoodieName" class="text-[9px] font-bold text-rose-700">SNORLAX ORDERS:</div>
          <div id="dimsumDishName" class="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">Har Gow (Shrimp Dumpling)</div>
          <div id="dimsumRecipeHint" class="text-[8px] text-slate-600 mt-1">Needs 3 ingredients — select them below and press SERVE DISH!</div>
        </div>
      </div>

      <div class="bg-slate-900 border-2 border-amber-500 rounded p-2 flex flex-col items-center gap-1.5">
        <div class="w-full flex items-center justify-between text-[8px] font-bold text-amber-300">
          <span>MIXING BOWL &amp; STEAMER</span>
          <span class="text-slate-400">DROP INGREDIENTS IN!</span>
        </div>
        <canvas id="dimsumBowlCanvas" width="320" height="104" class="w-full max-w-[360px] h-auto rounded border border-slate-700 bg-slate-950 block" style="image-rendering: pixelated;"></canvas>
        <div id="dimsumSelectedTray" class="flex flex-wrap gap-1.5 min-h-[1.6rem] items-center justify-center w-full"></div>
      </div>

      <div id="dimsumIngredientGrid" class="grid grid-cols-3 sm:grid-cols-4 gap-2"></div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-300">
        <span id="dimsumStatusMsg" class="text-[8px] sm:text-[9px] font-bold text-indigo-900">Select the right ingredients!</span>
        <div class="flex items-center gap-2">
          <button id="dimsumClearBtn" type="button" class="pixel-btn bg-slate-600 hover:bg-slate-500 text-white text-[8px] font-bold px-3 py-2">CLEAR</button>
          <button id="dimsumServeBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">SERVE DISH!</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeDimsumBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    window.closeDimsumCooking();
  });
  document.getElementById('dimsumClearBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _dimsumSelected = [];
    _dimsumDrops = [];
    renderDimsumTray();
  });
  document.getElementById('dimsumServeBtn')?.addEventListener('click', serveDimsumDish);

  return modal;
}


let _dimsumDrops = []; // [{ id, color, x, y, vy, targetY, settled }]
let _dimsumSteam = []; // [{ x, y, vy, life }]
let _dimsumBowlShake = 0;

function spawnDimsumDrop(ingId) {
  const ing = DIMSUM_INGREDIENTS.find(x => x.id === ingId) || { id: ingId, color: '#fde047' };
  const slotX = 115 + ((_dimsumDrops.length % 4) * 28) + (Math.random() * 6 - 3);
  _dimsumDrops.push({
    id: ing.id,
    color: ing.color,
    x: slotX,
    y: 6,
    vy: 1.2,
    targetY: 68 + (Math.random() * 6 - 3),
    settled: false
  });
}

function drawIngredientIconPx(ctx, id, cx, cy, color) {
  const x = Math.round(cx) - 8;
  const y = Math.round(cy) - 6;
  // Pure 8-bit fillRect pixel art (zero vector paths)
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x, y, 16, 12);
  if (id === 'shrimp') {
    ctx.fillStyle = '#fb7185'; ctx.fillRect(x + 2, y + 2, 10, 8);
    ctx.fillStyle = '#fda4af'; ctx.fillRect(x + 4, y + 4, 6, 4);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 12, y + 3, 2, 6);
  } else if (id === 'pork' || id === 'beef') {
    ctx.fillStyle = color; ctx.fillRect(x + 2, y + 2, 12, 8);
    ctx.fillStyle = '#fef3c7'; ctx.fillRect(x + 3, y + 3, 10, 2); ctx.fillRect(x + 4, y + 7, 8, 2);
  } else if (id === 'wrapper' || id === 'dough') {
    ctx.fillStyle = color; ctx.fillRect(x + 3, y + 2, 10, 8); ctx.fillRect(x + 2, y + 4, 12, 4);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 4, y + 3, 4, 2);
  } else if (id === 'scallion') {
    ctx.fillStyle = '#16a34a'; ctx.fillRect(x + 2, y + 4, 12, 4);
    ctx.fillStyle = '#86efac'; ctx.fillRect(x + 3, y + 5, 10, 2);
  } else if (id === 'boba') {
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x + 2, y + 2, 12, 8);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 3, y + 3, 3, 3); ctx.fillRect(x + 9, y + 3, 3, 3);
    ctx.fillRect(x + 6, y + 6, 3, 3);
  } else {
    ctx.fillStyle = color; ctx.fillRect(x + 2, y + 2, 12, 8);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 3, y + 3, 4, 2);
  }
}

function updateAndDrawDimsumBowl() {
  const cvs = document.getElementById('dimsumBowlCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // 8-bit kitchen backdrop & wood counter
  ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, 320, 78);
  ctx.fillStyle = '#78350f'; ctx.fillRect(0, 78, 320, 26);
  ctx.fillStyle = '#b45309'; ctx.fillRect(0, 78, 320, 4);

  const shakeX = _dimsumBowlShake > 0 ? ((_dimsumBowlShake % 2 === 0) ? 4 : -4) : 0;
  if (_dimsumBowlShake > 0) _dimsumBowlShake--;
  const bx = 92 + shakeX;

  // 8-bit Back Rim of Mixing Bowl (pure fillRect)
  ctx.fillStyle = '#0f172a'; ctx.fillRect(bx, 56, 136, 10);
  ctx.fillStyle = '#475569'; ctx.fillRect(bx + 4, 58, 128, 6);
  ctx.fillStyle = '#1e293b'; ctx.fillRect(bx + 10, 60, 116, 4);

  // Dropping & settled 8-bit ingredients
  _dimsumDrops.forEach(d => {
    if (!d.settled) {
      d.vy += 1.1;
      d.y += d.vy;
      if (d.y >= d.targetY) {
        d.y = d.targetY;
        d.settled = true;
        _dimsumBowlShake = 6;
        for (let i = 0; i < 4; i++) {
          _dimsumSteam.push({ x: d.x + (Math.random() * 14 - 7), y: d.y - 6, vy: -1.0, life: 16 });
        }
      }
    }
    drawIngredientIconPx(ctx, d.id, d.x, d.y, d.color);
  });

  // 8-bit Stepped Ceramic/Bamboo Mixing Bowl Front (pure fillRect)
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(bx, 64, 136, 10);
  ctx.fillRect(bx + 6, 74, 124, 10);
  ctx.fillRect(bx + 16, 84, 104, 8);
  ctx.fillRect(bx + 28, 92, 80, 6);

  ctx.fillStyle = '#d97706';
  ctx.fillRect(bx + 4, 66, 128, 8);
  ctx.fillRect(bx + 10, 74, 116, 10);
  ctx.fillRect(bx + 20, 84, 96, 8);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(bx + 32, 92, 72, 4);
  // Gold pixel trim band
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(bx + 8, 72, 120, 4);

  // 8-bit rising steam pixels
  _dimsumSteam = _dimsumSteam.filter(s => s.life > 0);
  _dimsumSteam.forEach(s => {
    s.y += s.vy;
    s.life--;
    ctx.fillStyle = s.life > 8 ? '#f8fafc' : '#94a3b8';
    ctx.fillRect(Math.round(s.x), Math.round(s.y), 4, 4);
  });
}

function renderDimsumTray() {
  const tray = document.getElementById('dimsumSelectedTray');
  if (!tray) return;
  if (_dimsumSelected.length === 0) {
    tray.innerHTML = '<span class="text-[8px] text-slate-500 italic">Empty steamer — click ingredients below...</span>';
    return;
  }
  tray.innerHTML = '';
  _dimsumSelected.forEach((ingId, idx) => {
    const ing = DIMSUM_INGREDIENTS.find(x => x.id === ingId);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'pixel-btn bg-white text-slate-900 text-[8px] px-2 py-1 font-bold flex items-center gap-1';
    chip.innerHTML = `<span class="inline-block w-2.5 h-2.5 rounded-full border border-slate-900" style="background:${ing ? ing.color : '#fff'}"></span>${ing ? ing.label : ingId} ✕`;
    chip.addEventListener('click', () => {
      _dimsumSelected.splice(idx, 1);
      renderDimsumTray();
    });
    tray.appendChild(chip);
  });
}

function renderDimsumIngredients() {
  const grid = document.getElementById('dimsumIngredientGrid');
  if (!grid) return;
  grid.innerHTML = '';
  DIMSUM_INGREDIENTS.forEach(ing => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pixel-btn bg-white hover:bg-amber-100 text-slate-900 p-2 text-[8px] font-bold flex items-center gap-1.5 text-left';
    btn.innerHTML = `
      <span class="inline-block w-3 h-3 rounded-sm border border-slate-900 shrink-0" style="background:${ing.color}"></span>
      <span class="truncate">${ing.label}</span>
    `;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      if (!_dimsumSelected.includes(ing.id) && _dimsumSelected.length < 4) {
        _dimsumSelected.push(ing.id);
        spawnDimsumDrop(ing.id);
        renderDimsumTray();
      }
    });
    grid.appendChild(btn);
  });
}

function startNextDimsumOrder() {
  _dimsumFoodie = getFoodieCustomer();
  _dimsumDish = DIMSUM_RECIPES[Math.floor(Math.random() * DIMSUM_RECIPES.length)];
  _dimsumSelected = [];
  _dimsumDrops = [];
  _dimsumTimeLeft = _dimsumDish.time;

  const spEl = document.getElementById('dimsumFoodieSprite');
  const nmEl = document.getElementById('dimsumFoodieName');
  const dsEl = document.getElementById('dimsumDishName');
  const htEl = document.getElementById('dimsumRecipeHint');
  if (spEl && typeof renderMonsterSVG === 'function') spEl.innerHTML = renderMonsterSVG(_dimsumFoodie, false);
  if (nmEl) nmEl.textContent = `${(_dimsumFoodie.name || _dimsumFoodie.id).toUpperCase()} ORDERS:`;
  if (dsEl) dsEl.textContent = _dimsumDish.name;
  if (htEl) htEl.textContent = `Needs ${_dimsumDish.ingredients.length} ingredients — pick them before the timer hits 0!`;

  renderDimsumTray();
  renderDimsumIngredients();
  updateDimsumHUD();
}

function updateDimsumHUD() {
  const sEl = document.getElementById('dimsumScoreBadge');
  const kEl = document.getElementById('dimsumStreakBadge');
  const tEl = document.getElementById('dimsumTimerBadge');
  const bEl = document.getElementById('dimsumTimerBar');
  if (sEl) sEl.textContent = `SCORE: ${_dimsumScore}`;
  if (kEl) kEl.textContent = `STREAK: ${_dimsumStreak}`;
  if (tEl) tEl.textContent = `TIME: ${Math.max(0, _dimsumTimeLeft).toFixed(1)}s`;
  if (bEl && _dimsumDish) {
    const pct = Math.max(0, (_dimsumTimeLeft / _dimsumDish.time) * 100);
    bEl.style.width = `${pct}%`;
    bEl.className = `h-full transition-all duration-100 ${pct > 50 ? 'bg-emerald-500' : (pct > 25 ? 'bg-amber-400' : 'bg-red-600')}`;
  }
}

function serveDimsumDish() {
  if (!_dimsumDish) return;
  const req = _dimsumDish.ingredients.slice().sort().join(',');
  const got = _dimsumSelected.slice().sort().join(',');
  const msgEl = document.getElementById('dimsumStatusMsg');

  if (req === got) {
    _dimsumStreak++;
    const bonus = Math.round(_dimsumTimeLeft * 10) + _dimsumStreak * 25;
    _dimsumScore += 100 + bonus;
    if (typeof sfx !== 'undefined') sfx.captureFanfare();
    if (msgEl) msgEl.textContent = `DELICIOUS! ${(_dimsumFoodie.name || _dimsumFoodie.id).toUpperCase()} loved the ${_dimsumDish.name}! (+${100 + bonus} pts)`;
    startNextDimsumOrder();
  } else {
    _dimsumStreak = 0;
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    const neededNames = _dimsumDish.ingredients.map(id => DIMSUM_INGREDIENTS.find(x => x.id === id)?.label || id).join(' + ');
    if (msgEl) msgEl.textContent = `Oops! ${_dimsumDish.name} needs: ${neededNames}. Try again!`;
    _dimsumSelected = [];
    _dimsumDrops = [];
    renderDimsumTray();
    updateDimsumHUD();
  }
}

window.openDimsumCooking = function() {
  const modal = ensureDimsumModal();
  _dimsumOpen = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  _dimsumScore = 0;
  _dimsumStreak = 0;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startNextDimsumOrder();

  if (_dimsumTimerId) clearInterval(_dimsumTimerId);
  _dimsumTimerId = setInterval(() => {
    if (!_dimsumOpen) return;
    _dimsumTimeLeft = Math.max(0, _dimsumTimeLeft - 0.1);
    updateDimsumHUD();
    updateAndDrawDimsumBowl();
    if (_dimsumTimeLeft <= 0) {
      _dimsumStreak = 0;
      if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
      const msgEl = document.getElementById('dimsumStatusMsg');
      const ansNames = _dimsumDish ? _dimsumDish.ingredients.map(id => DIMSUM_INGREDIENTS.find(x => x.id === id)?.label || id).join(' + ') : '';
      if (msgEl) msgEl.textContent = `TIME'S UP! ${_dimsumDish ? _dimsumDish.name : 'Dish'} needed: ${ansNames}!`;
      startNextDimsumOrder();
    }
  }, 100);
};

window.closeDimsumCooking = function() {
  _dimsumOpen = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (_dimsumTimerId) {
    clearInterval(_dimsumTimerId);
    _dimsumTimerId = null;
  }
  const modal = document.getElementById('dimsumCookingModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};



function getTaiwanStallMonument() {
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS && MONUMENT_DEFS.taiwan_food_stall) {
    return MONUMENT_DEFS.taiwan_food_stall;
  }
  return null;
}

function isTaiwanStallMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return mapId.includes('TAIWAN');
}

function getTaiwanStallPlacement() {
  const mon = getTaiwanStallMonument();
  if (!mon) return null;
  return {
    mon,
    x: mon.x,
    y: mon.y,
    w: mon.tilesW || 4,
    h: mon.tilesH || 4,
    doorX: mon.doorX,
    doorW: mon.doorW || 2,
    doorY: mon.doorY
  };
}

function isTaiwanStallBlockedTile(col, row) {
  if (!isTaiwanStallMap()) return false;
  const p = getTaiwanStallPlacement();
  if (!p) return false;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isTaiwanStallEntranceTile(col, row) {
  if (!isTaiwanStallMap()) return false;
  const p = getTaiwanStallPlacement();
  if (!p) return false;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtTaiwanStallEntrance() {
  if (!isTaiwanStallMap() || !state.playerWorld) return false;
  const p = getTaiwanStallPlacement();
  if (!p) return false;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isTaiwanStallEntranceTile(pw.gridX, pw.gridY);
  const facingMon = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingMon;
}

let _taiwanstallWasOnMat = false;
function pollTaiwanStallEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _taiwanstallWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isTaiwanStallEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_taiwanstallWasOnMat && !state.busy) {
    _taiwanstallWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openDimsumCooking();
  } else if (!onMat) {
    _taiwanstallWasOnMat = false;
  }
}

function drawTaiwanStallOnCanvas(ctx, animTick) {
  if (!isTaiwanStallMap()) return;
  const p = getTaiwanStallPlacement();
  if (!p) return;

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts;
  const h = p.h * ts;
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;

  ctx.save();

  // Pulsing twin-tile entrance mat (exact same style as Fighting Dojo & Ivory Institute)
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(251, 191, 36, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // Subtle base drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);

  // Draw the 64x64 pixel-art monument from MONUMENT_DEFS (live-editable in Studio!)
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }

  const glowAlpha = (animTick % 2 === 0) ? 0.28 : 0.14;
  ctx.fillStyle = `rgba(254, 240, 138, ${glowAlpha})`;
  [[11, 8, 8], [32, 6, 9], [52, 9, 8]].forEach(([gx, gy, r]) => {
    ctx.beginPath();
    ctx.arc(x + w * (gx / 64), y + h * (gy / 64), r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  pollTaiwanStallEntranceStep();
}

function installTaiwanDimsumHooks() {
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._taiwanstallWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtTaiwanStallEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openDimsumCooking();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._taiwanstallWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installTaiwanDimsumHooks, 120);
});