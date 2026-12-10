/********************************************************************
 * meerkat-farm.js
 * Aqua Delta (BOTSWANA) Meerkat Triplet Monument -> Crop Farming Gimmick
 * - Farming Pokémon assist you in growing crops
 * - Planted crops persist and grow live on the BOTSWANA overworld map!
 ********************************************************************/

const MEERKAT_FARM_POKEMON = [
  { id: 'miltank',   name: 'MILTANK' },
  { id: 'mudsdale',  name: 'MUDSDALE' },
  { id: 'gogoat',    name: 'GOGOAT' },
  { id: 'wooloo',    name: 'WOOLOO' },
  { id: 'smoliv',    name: 'SMOLIV' },
  { id: 'diggersby', name: 'DIGGERSBY' }
];

const MEERKAT_CROPS = [
  { id: 'wheat',      label: 'Golden Wheat', color: '#facc15', leaf: '#65a30d' },
  { id: 'corn',       label: 'Sweet Corn',   color: '#fde047', leaf: '#16a34a' },
  { id: 'watermelon', label: 'Watermelon',   color: '#15803d', leaf: '#ef4444' },
  { id: 'carrot',     label: 'Carrot',       color: '#f97316', leaf: '#22c55e' },
  { id: 'berry',      label: 'Oran Berry',   color: '#38bdf8', leaf: '#15803d' },
  { id: 'pumpkin',    label: 'Pumpkin',      color: '#ea580c', leaf: '#166534' }
];

const BW_FARM_STORAGE_KEY = 'quizMonsters_bwFarm_v1';
let _bwActiveCrop = 'wheat';
let _bwFarmMap = {}; // { "col,row": cropId }

function loadBwFarm() {
  try {
    const raw = localStorage.getItem(BW_FARM_STORAGE_KEY);
    if (raw) _bwFarmMap = JSON.parse(raw) || {};
  } catch (e) {}
}
function saveBwFarm() {
  try { localStorage.setItem(BW_FARM_STORAGE_KEY, JSON.stringify(_bwFarmMap)); } catch (e) {}
}
loadBwFarm();

function ensureMeerkatFarmModal() {
  let modal = document.getElementById('bwMeerkatFarmModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'bwMeerkatFarmModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-2xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-3 overflow-y-auto border-4 border-amber-500">
      <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-amber-950">AQUA DELTA — MEERKAT TRIPLET FARM</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Plant crops with your Farming Pokémon — your farm plots appear live in Aqua Delta!</p>
        </div>
        <button id="closeBwFarmBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
      </div>

      <div id="bwFarmHelpers" class="flex items-center justify-center gap-3 bg-amber-950 border-2 border-amber-400 rounded p-2"></div>

      <div id="bwCropBar" class="flex flex-wrap gap-1.5 justify-center"></div>

      <div class="bg-amber-900/20 border-2 border-amber-700 rounded p-2">
        <div class="text-[8px] font-bold text-amber-950 mb-1 text-center">WHOLE AQUA DELTA MAP (GREEN = FARMABLE • TAN = PATH • BLUE = WATER • DARK = OBSTACLE • BROWN = MEERKATS):</div>
        <div id="bwFarmGrid" class="grid grid-cols-8 gap-1 max-w-md mx-auto"></div>
      </div>

      <div class="flex items-center justify-between text-[8px] font-bold text-amber-900">
        <span id="bwPlantedCount">CROPS GROWING IN AQUA DELTA: 0</span>
        <button id="bwClearFarmBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2.5 py-1">HARVEST ALL</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeBwFarmBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  });
  document.getElementById('bwClearFarmBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.captureFanfare();
    _bwFarmMap = {};
    saveBwFarm();
    renderMeerkatFarmUI();
  });
  return modal;
}

function renderMeerkatFarmUI() {
  const helpers = document.getElementById('bwFarmHelpers');
  if (helpers && typeof renderMonsterSVG === 'function') {
    helpers.innerHTML = MEERKAT_FARM_POKEMON.slice(0, 4).map((m, i) =>
      `<div class="w-11 h-11 bg-slate-900 rounded-full p-1 border border-amber-400 anim-idle" style="animation-delay:${i * 0.25}s">${renderMonsterSVG(m, false)}</div>`
    ).join('') + `<div class="text-[8px] text-amber-200 font-bold max-w-[160px] leading-snug">Farming Pokémon &amp; Meerkats are tending your Aqua Delta crops!</div>`;
  }

  const cropBar = document.getElementById('bwCropBar');
  if (cropBar) {
    cropBar.innerHTML = '';
    MEERKAT_CROPS.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = _bwActiveCrop === c.id;
      btn.className = `pixel-btn text-[8px] px-2 py-1 font-bold flex items-center gap-1 ${active ? 'bg-amber-600 text-white ring-2 ring-amber-300' : 'bg-white text-slate-900'}`;
      btn.innerHTML = `<span class="inline-block w-3 h-3 rounded-sm border border-slate-900" style="background:${c.color}"></span>${c.label}`;
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        _bwActiveCrop = c.id;
        renderMeerkatFarmUI();
      });
      cropBar.appendChild(btn);
    });
  }


  // Whole 28x20 map editor with rough terrain layout hints per tile
  const grid = document.getElementById('bwFarmGrid');
  if (grid) {
    grid.className = 'grid gap-[1px] bg-slate-900 p-1 rounded border-2 border-slate-950 mx-auto w-full max-w-[560px]';
    grid.style.gridTemplateColumns = 'repeat(28, minmax(0, 1fr))';
    grid.innerHTML = '';

    const mapObj = (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS) ? WORLD_MAPS['BOTSWANA'] : null;
    const rows = (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
    const numRows = rows.length || 20;
    const numCols = (rows[0] && rows[0].length) || 28;
    const frag = document.createDocumentFragment();

    for (let r = 0; r < numRows; r++) {
      const rowStr = rows[r] || '';
      for (let c = 0; c < numCols; c++) {
        const ch = rowStr.charAt(c) || '.';
        const isMon = isBotswanaMeerkatBlockedTile(c, r);
        const isDoor = isBotswanaMeerkatEntranceTile(c, r);
        const isWater = (ch === 'W' || ch === 'w');
        const isPath = (ch === 'P' || ch === 'E');
        const isGrass = (ch === '.' || ch === 'G' || ch === '~');
        const isBlockedTile = isMon || isDoor || isWater || (!isGrass && !isPath);

        let bg = '#4ade80'; // Walkable open grass/ground
        if (isMon) bg = '#78350f';
        else if (isDoor) bg = '#facc15';
        else if (isWater) bg = '#0284c7';
        else if (isPath) bg = '#d6b37c';
        else if (ch === 'G') bg = '#22c55e';
        else if (!isGrass) bg = '#334155'; // Tree/Rock/Building obstacle

        const key = `${c},${r}`;
        const itemId = _bwFarmMap[key];
        const itemObj = MEERKAT_CROPS.find(x => x.id === itemId);

        const cell = document.createElement('button');
        cell.type = 'button';
        cell.disabled = isBlockedTile;
        cell.style.backgroundColor = bg;
        cell.className = `aspect-square w-full flex items-center justify-center p-0 border-0 ${
          isBlockedTile ? 'opacity-75 cursor-not-allowed' : 'hover:brightness-125 cursor-pointer'
        }`;

        if (itemObj) {
          const dotColor = itemObj.petal || itemObj.color || '#facc15';
          cell.innerHTML = `<span class="w-[75%] h-[75%] block border border-slate-950" style="background:${dotColor}"></span>`;
        }

        if (!isBlockedTile) {
          cell.addEventListener('click', () => {
            if (typeof sfx !== 'undefined') sfx.blip();
            if (_bwFarmMap[key] === _bwActiveCrop) delete _bwFarmMap[key];
            else _bwFarmMap[key] = _bwActiveCrop;
            saveBwFarm();
            renderMeerkatFarmUI();
          });
        }
        frag.appendChild(cell);
      }
    }
    grid.appendChild(frag);
  }

  const cntEl = document.getElementById('bwPlantedCount');
  if (cntEl) cntEl.textContent = `CROPS GROWING IN AQUA DELTA: ${Object.keys(_bwFarmMap).length}`;
}

window.openBotswanaMeerkatFarm = function() {
  const modal = ensureMeerkatFarmModal();
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  renderMeerkatFarmUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function getBotswanaMeerkatMonument() {
  return (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS.botswana_meerkats : null;
}
function isBotswanaMeerkatMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return mapId.includes('BOTSWANA') || mapId.includes('AQUA_DELTA');
}
function getBotswanaMeerkatPlacement() {
  const mon = getBotswanaMeerkatMonument();
  if (!mon) return null;
  return { mon, x: mon.x, y: mon.y, w: mon.tilesW || 4, h: mon.tilesH || 4, doorX: mon.doorX, doorW: mon.doorW || 2, doorY: mon.doorY };
}
function isBotswanaMeerkatBlockedTile(col, row) {
  if (!isBotswanaMeerkatMap()) return false;
  const p = getBotswanaMeerkatPlacement();
  return p ? (col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h) : false;
}
function isBotswanaMeerkatEntranceTile(col, row) {
  if (!isBotswanaMeerkatMap()) return false;
  const p = getBotswanaMeerkatPlacement();
  return p ? (row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW) : false;
}

let _bwWasOnMat = false;
function drawBotswanaMeerkatOnCanvas(ctx, animTick) {
  if (!isBotswanaMeerkatMap()) return;
  const p = getBotswanaMeerkatPlacement();
  if (!p) return;

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  ctx.save();

  // 1. Render all player-planted crops live on the Botswana (Aqua Delta) overworld!
  Object.entries(_bwFarmMap).forEach(([key, cropId]) => {
    const [c, r] = key.split(',').map(Number);
    const crop = MEERKAT_CROPS.find(x => x.id === cropId);
    if (!crop) return;
    const fx = c * ts, fy = r * ts;
    // Tilled rich soil plot
    ctx.fillStyle = '#78350f';
    ctx.fillRect(fx + 2, fy + 4, ts - 4, ts - 6);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(fx + 4, fy + 10, ts - 8, 2);
    ctx.fillRect(fx + 4, fy + 20, ts - 8, 2);
    // Growing crop sprites
    [[6, 6], [18, 6], [6, 16], [18, 16]].forEach(([ox, oy]) => {
      ctx.fillStyle = crop.leaf;
      ctx.fillRect(fx + ox, fy + oy, 7, 4);
      ctx.fillStyle = crop.color;
      ctx.fillRect(fx + ox + 1, fy + oy + 3, 5, 5);
    });
  });

  // 2. Pulsing entrance mat
  const dx = p.doorX * ts, dy = p.doorY * ts, dw = p.doorW * ts;
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#78350f'; ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`; ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7'; ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#16a34a'; ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // 3. Draw 64x64 pixel-art Meerkat Triplets monument
  const x = p.x * ts, y = p.y * ts, w = p.w * ts, h = p.h * ts;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }
  ctx.restore();

  // Step-on auto-open
  const pw = state.playerWorld;
  const onMat = pw && !pw.isStepping && isBotswanaMeerkatEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_bwWasOnMat && !state.busy) {
    _bwWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openBotswanaMeerkatFarm();
  } else if (!onMat) {
    _bwWasOnMat = false;
  }
}