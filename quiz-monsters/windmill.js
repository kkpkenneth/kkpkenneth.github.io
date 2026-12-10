/********************************************************************
 * windmill.js
 * Netherlands Windmill Entrance -> Flower Planting Gimmick
 * - Flower Pokémon assist you in planting tulips & blooms
 * - Planted flowers persist and bloom live on the NETHERLANDS map!
 ********************************************************************/

const WINDMILL_FLOWER_POKEMON = [
  { id: 'bellossom', name: 'BELLOSSOM' },
  { id: 'florges',   name: 'FLORGES' },
  { id: 'lilligant', name: 'LILLIGANT' },
  { id: 'sunflora',  name: 'SUNFLORA' },
  { id: 'roserade',  name: 'ROSERADE' },
  { id: 'comfey',    name: 'COMFEY' }
];

const WINDMILL_SEEDS = [
  { id: 'red_tulip',    label: 'Red Tulip',    petal: '#ef4444', center: '#fef08a' },
  { id: 'gold_tulip',   label: 'Gold Tulip',   petal: '#facc15', center: '#f97316' },
  { id: 'violet_tulip', label: 'Violet Tulip', petal: '#a855f7', center: '#fde047' },
  { id: 'pink_tulip',   label: 'Pink Tulip',   petal: '#f472b6', center: '#ffffff' },
  { id: 'bluebell',     label: 'Bluebell',     petal: '#38bdf8', center: '#e0f2fe' },
  { id: 'sunflower',    label: 'Sunflower',    petal: '#eab308', center: '#78350f' }
];

const NL_FLOWERS_STORAGE_KEY = 'quizMonsters_nlFlowers_v1';
let _nlActiveSeed = 'red_tulip';
let _nlPlantedMap = {}; // { "col,row": seedId }

function loadNlFlowers() {
  try {
    const raw = localStorage.getItem(NL_FLOWERS_STORAGE_KEY);
    if (raw) _nlPlantedMap = JSON.parse(raw) || {};
  } catch (e) {}
}
function saveNlFlowers() {
  try { localStorage.setItem(NL_FLOWERS_STORAGE_KEY, JSON.stringify(_nlPlantedMap)); } catch (e) {}
}
loadNlFlowers();

function ensureWindmillModal() {
  let modal = document.getElementById('nlWindmillModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'nlWindmillModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-2xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-3 overflow-y-auto border-4 border-emerald-500">
      <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-emerald-950">NETHERLANDS WINDMILL — TULIP GARDEN PLANTER</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Plant flowers on the polder map below — they will bloom live in the Netherlands overworld!</p>
        </div>
        <button id="closeNlWindmillBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
      </div>

      <div id="nlFlowerHelpers" class="flex items-center justify-center gap-3 bg-emerald-950 border-2 border-emerald-400 rounded p-2"></div>

      <div id="nlSeedBar" class="flex flex-wrap gap-1.5 justify-center"></div>

      <div class="bg-emerald-900/20 border-2 border-emerald-600 rounded p-2">
        <div class="text-[8px] font-bold text-emerald-950 mb-1 text-center">WHOLE NETHERLANDS MAP (GREEN = PLANTABLE • TAN = PATH • BLUE = WATER • DARK = OBSTACLE • BROWN = WINDMILL):</div>
        <div id="nlGardenGrid" class="grid grid-cols-8 gap-1 max-w-md mx-auto"></div>
      </div>

      <div class="flex items-center justify-between text-[8px] font-bold text-emerald-900">
        <span id="nlPlantedCount">FLOWERS PLANTED: 0</span>
        <button id="nlClearFlowersBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2.5 py-1">CLEAR ALL</button>
      </div>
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
  return modal;
}

function renderWindmillUI() {
  const helpers = document.getElementById('nlFlowerHelpers');
  if (helpers && typeof renderMonsterSVG === 'function') {
    helpers.innerHTML = WINDMILL_FLOWER_POKEMON.slice(0, 4).map((m, i) =>
      `<div class="w-11 h-11 bg-slate-900 rounded-full p-1 border border-emerald-400 anim-idle" style="animation-delay:${i * 0.25}s">${renderMonsterSVG(m, false)}</div>`
    ).join('') + `<div class="text-[8px] text-emerald-200 font-bold max-w-[160px] leading-snug">Flower Pokémon are watering your Netherlands tulip fields!</div>`;
  }

  const seedBar = document.getElementById('nlSeedBar');
  if (seedBar) {
    seedBar.innerHTML = '';
    WINDMILL_SEEDS.forEach(s => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = _nlActiveSeed === s.id;
      btn.className = `pixel-btn text-[8px] px-2 py-1 font-bold flex items-center gap-1 ${active ? 'bg-emerald-600 text-white ring-2 ring-amber-300' : 'bg-white text-slate-900'}`;
      btn.innerHTML = `<span class="inline-block w-3 h-3 rounded-full border border-slate-900" style="background:${s.petal}"></span>${s.label}`;
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        _nlActiveSeed = s.id;
        renderWindmillUI();
      });
      seedBar.appendChild(btn);
    });
  }


  // Whole 28x20 map editor with rough terrain layout hints per tile
  const grid = document.getElementById('nlGardenGrid');
  if (grid) {
    grid.className = 'grid gap-[1px] bg-slate-900 p-1 rounded border-2 border-slate-950 mx-auto w-full max-w-[560px]';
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

        let bg = '#4ade80'; // Walkable open grass/ground
        if (isMon) bg = '#78350f';
        else if (isDoor) bg = '#facc15';
        else if (isWater) bg = '#0284c7';
        else if (isPath) bg = '#d6b37c';
        else if (ch === 'G') bg = '#22c55e';
        else if (!isGrass) bg = '#334155'; // Tree/Rock/Building obstacle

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
          const dotColor = itemObj.petal || itemObj.color || '#ef4444';
          cell.innerHTML = `<span class="w-[75%] h-[75%] block border border-slate-950" style="background:${dotColor}"></span>`;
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

let _nlWasOnMat = false;
function drawNetherlandsWindmillOnCanvas(ctx, animTick) {
  if (!isNetherlandsWindmillMap()) return;
  const p = getNetherlandsWindmillPlacement();
  if (!p) return;

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  ctx.save();

  // 1. Render all player-planted flowers live on the Netherlands overworld!
  Object.entries(_nlPlantedMap).forEach(([key, seedId]) => {
    const [c, r] = key.split(',').map(Number);
    const seed = WINDMILL_SEEDS.find(s => s.id === seedId);
    if (!seed) return;
    const fx = c * ts;
    const fy = r * ts;
    const sway = (animTick + c) % 2 === 0 ? 0 : 1;
    // Two blooming tulips per tile
    [[6, 8], [18, 16]].forEach(([ox, oy]) => {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(fx + ox + 3, fy + oy + 6, 2, 6);
      ctx.fillStyle = seed.petal;
      ctx.fillRect(fx + ox + sway, fy + oy, 8, 7);
      ctx.fillStyle = seed.center;
      ctx.fillRect(fx + ox + 3 + sway, fy + oy + 2, 2, 3);
    });
  });

  // 2. Pulsing entrance mat
  const dx = p.doorX * ts, dy = p.doorY * ts, dw = p.doorW * ts;
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#14532d'; ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(74, 222, 128, ${pulse.toFixed(2)})`; ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7'; ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // 3. Draw 64x64 pixel-art Windmill monument
  const x = p.x * ts, y = p.y * ts, w = p.w * ts, h = p.h * ts;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }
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