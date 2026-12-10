/********************************************************************
 * ghost.js
 * Chichen Itza Entrance (MEXICO) -> Ghost Busters "Find Wally" Game
 * - Plays ghost.mp3 as looping BGM while inside
 * - Crowded Mayan plaza filled with randomized non-Ghost Pokémon,
 *   randomized NPC people, and overworld obstacles
 * - Player clicks to find all hidden caught Ghost-type Pokémon!
 ********************************************************************/

let _chichenGhostAudio = null;
let _chichenOpen = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
let _chichenRound = 1;
let _chichenScore = 0;
let _chichenTargets = []; // [{ mon, x, y, size, found }]
let _chichenDecoys = [];  // [{ kind: 'poke'|'npc'|'obs', data, x, y, size }]
let _chichenFlashes = []; // [{ x, y, text, color, start }]
let _chichenStartTime = 0;
let _chichenTimerId = null;

function getCaughtGhostPokemon() {
  const dex = (typeof state !== 'undefined' && Array.isArray(state.dex)) ? state.dex : [];
  const ghosts = dex.filter(m => m && String(m.type || '').toUpperCase() === 'GHOST');
  if (ghosts.length > 0) return { list: ghosts, isFallback: false };

  // Fallback if the player hasn't caught any Ghost-type Pokémon yet
  const fallbackIds = ['gastly', 'haunter', 'gengar', 'misdreavus', 'shuppet', 'mimikyu'];
  const fallback = [];
  if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
    fallbackIds.forEach(id => {
      const sp = MONSTER_SPECIES.find(m => m.id === id);
      if (sp) fallback.push(sp);
    });
  }
  return {
    list: fallback.length > 0 ? fallback : [{ id: 'gastly', name: 'GASTLY', type: 'GHOST' }],
    isFallback: true
  };
}

function ensureChichenGhostsModal() {
  let modal = document.getElementById('chichenGhostsModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'chichenGhostsModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-3xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-purple-500">
      <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2 shrink-0">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-purple-950">CHICHEN ITZA — GHOST BUSTERS</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Spot &amp; click your hidden Ghost-type Pokémon in the crowded Mayan plaza!</p>
        </div>
        <button id="closeChichenGhostsBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1 shrink-0">X</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white px-3 py-2 rounded border-2 border-slate-950 text-[8px] sm:text-[9px] font-bold">
        <span id="chichenRoundBadge" class="text-amber-300">ROUND 1</span>
        <span id="chichenFoundBadge" class="text-emerald-300">FOUND: 0 / 0</span>
        <span id="chichenTimerBadge" class="text-sky-300">TIME: 0.0s</span>
        <span id="chichenScoreBadge" class="text-fuchsia-300">SCORE: 0</span>
      </div>

      <div id="chichenFallbackNote" class="hidden bg-purple-100 border border-purple-400 text-purple-900 rounded px-2.5 py-1 text-[8px] font-bold">
        No Ghost-type Pokémon caught yet — practicing with wild temple ghosts! Catch Ghost-types to hunt your own!
      </div>

      <div id="chichenTargetBar" class="flex flex-wrap items-center gap-1.5 bg-slate-200 border-2 border-slate-400 rounded p-1.5"></div>

      <div class="w-full rounded border-4 border-slate-950 overflow-hidden bg-slate-900 relative">
        <canvas id="chichenGhostsCanvas" width="640" height="360" class="w-full h-auto block cursor-crosshair" style="image-rendering: pixelated;"></canvas>
      </div>

      <div class="flex items-center justify-between gap-2 pt-1">
        <span id="chichenStatusMsg" class="text-[8px] sm:text-[9px] font-bold text-indigo-900">Click the hidden Ghost Pokémon!</span>
        <button id="chichenNextRoundBtn" type="button" class="hidden pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">
          NEXT ROUND ▶
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeChichenGhostsBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    window.closeChichenGhostBusters();
  });
  document.getElementById('chichenNextRoundBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _chichenRound++;
    startChichenRound();
  });
  document.getElementById('chichenGhostsCanvas')?.addEventListener('click', handleChichenCanvasClick);

  return modal;
}

function renderChichenTargetBar() {
  const bar = document.getElementById('chichenTargetBar');
  if (!bar) return;
  bar.innerHTML = '';
  _chichenTargets.forEach(t => {
    const chip = document.createElement('div');
    chip.className = `flex items-center gap-1.5 px-2 py-1 rounded border-2 text-[8px] font-bold ${
      t.found
        ? 'bg-emerald-100 border-emerald-600 text-emerald-900 line-through opacity-75'
        : 'bg-white border-purple-600 text-slate-900'
    }`;
    const svg = typeof renderMonsterSVG === 'function' ? renderMonsterSVG(t.mon, false) : '';
    chip.innerHTML = `
      <span class="w-6 h-6 inline-block bg-slate-900 rounded p-0.5 shrink-0">${svg}</span>
      <span>${t.mon.name || t.mon.id.toUpperCase()}</span>
      ${t.found ? '<span class="text-emerald-700">✓</span>' : ''}
    `;
    bar.appendChild(chip);
  });
}

function startChichenRound() {
  const W = 640, H = 360;
  const { list: ghostPool, isFallback } = getCaughtGhostPokemon();
  const noteEl = document.getElementById('chichenFallbackNote');
  if (noteEl) noteEl.classList.toggle('hidden', !isFallback);

  const nextBtn = document.getElementById('chichenNextRoundBtn');
  if (nextBtn) nextBtn.classList.add('hidden');

  // Pick 3..6 ghost targets from caught Ghost-type Pokémon
  const targetCount = Math.min(ghostPool.length, Math.min(6, 2 + _chichenRound));
  const shuffledGhosts = ghostPool.slice().sort(() => Math.random() - 0.5).slice(0, targetCount);

  _chichenTargets = shuffledGhosts.map(mon => ({
    mon,
    x: 28 + Math.random() * (W - 88),
    y: 36 + Math.random() * (H - 96),
    size: 32,
    found: false
  }));

  // Populate dense crowd of randomized non-Ghost Pokémon, NPC people, and obstacles
  _chichenDecoys = [];
  const crowdCount = 45 + _chichenRound * 14;
  const nonGhosts = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES))
    ? MONSTER_SPECIES.filter(m => String(m.type || '').toUpperCase() !== 'GHOST')
    : [];
  const obsKeys = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS)
    ? Object.keys(OBSTACLE_DEFS).filter(k => OBSTACLE_DEFS[k] && OBSTACLE_DEFS[k].grid && !['P','E','D','H','W'].includes(k))
    : [];
  const hairKeys = (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined') ? Object.keys(PLAYER_HAIRCUT_OVERLAYS) : ['cap'];
  const outfitKeys = (typeof PLAYER_OUTFIT_PIXELS !== 'undefined') ? Object.keys(PLAYER_OUTFIT_PIXELS) : ['classic'];
  const skinTones = ['#fed7aa', '#f5cba7', '#e59866', '#ca8a5b', '#a16236', '#784212'];
  const hairColors = ['#0f172a', '#451a03', '#78350f', '#d97706', '#dc2626', '#2563eb', '#9333ea'];

  for (let i = 0; i < crowdCount; i++) {
    const roll = Math.random();
    const x = 12 + Math.random() * (W - 56);
    const y = 16 + Math.random() * (H - 56);
    if (roll < 0.45 && nonGhosts.length > 0) {
      const sp = nonGhosts[Math.floor(Math.random() * nonGhosts.length)];
      _chichenDecoys.push({ kind: 'poke', data: sp, x, y, size: 32, flip: Math.random() < 0.5 });
    } else if (roll < 0.78) {
      _chichenDecoys.push({
        kind: 'npc',
        data: {
          haircut: hairKeys[Math.floor(Math.random() * hairKeys.length)],
          outfit: outfitKeys[Math.floor(Math.random() * outfitKeys.length)],
          skinColor: skinTones[Math.floor(Math.random() * skinTones.length)],
          hairColor: hairColors[Math.floor(Math.random() * hairColors.length)]
        },
        x, y, size: 32, flip: Math.random() < 0.5
      });
    } else if (obsKeys.length > 0) {
      const k = obsKeys[Math.floor(Math.random() * obsKeys.length)];
      _chichenDecoys.push({ kind: 'obs', data: OBSTACLE_DEFS[k], x, y, size: 32, flip: false });
    }
  }

  _chichenFlashes = [];
  _chichenStartTime = performance.now();
  buildChichenBackgroundCache();
  renderChichenTargetBar();
  updateChichenHUD();
  drawChichenScene();
}

function updateChichenHUD() {
  const found = _chichenTargets.filter(t => t.found).length;
  const total = _chichenTargets.length;
  const elapsed = ((performance.now() - _chichenStartTime) / 1000).toFixed(1);

  const rEl = document.getElementById('chichenRoundBadge');
  const fEl = document.getElementById('chichenFoundBadge');
  const tEl = document.getElementById('chichenTimerBadge');
  const sEl = document.getElementById('chichenScoreBadge');
  if (rEl) rEl.textContent = `ROUND ${_chichenRound}`;
  if (fEl) fEl.textContent = `FOUND: ${found} / ${total}`;
  if (tEl) tEl.textContent = `TIME: ${elapsed}s`;
  if (sEl) sEl.textContent = `SCORE: ${_chichenScore}`;
}

let _chichenBgCache = null;

function buildChichenBackgroundCache() {
  const W = 640, H = 360;
  if (!_chichenBgCache) {
    _chichenBgCache = document.createElement('canvas');
    _chichenBgCache.width = W;
    _chichenBgCache.height = H;
  }
  const ctx = _chichenBgCache.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const themes = [
    ['#1e293b', '#334155'],
    ['#14532d', '#166534'],
    ['#312e81', '#1e1b4b'],
    ['#451a03', '#78350f']
  ];
  const th = themes[(_chichenRound - 1) % themes.length];
  for (let y = 0; y < H; y += 32) {
    for (let x = 0; x < W; x += 32) {
      ctx.fillStyle = ((x / 32 + y / 32) % 2 === 0) ? th[0] : th[1];
      ctx.fillRect(x, y, 32, 32);
    }
  }

  // Sort decoys once by Y and bake them permanently into the round's offscreen canvas
  const sortedDecoys = _chichenDecoys.slice().sort((a, b) => a.y - b.y);
  sortedDecoys.forEach(item => {
    if (item.kind === 'obs' && item.data && item.data.grid && typeof drawBitmap16 === 'function') {
      drawBitmap16(ctx, item.data.grid, item.data.palette, item.x, item.y, item.size, false);
    } else if (item.kind === 'poke' && typeof getMonsterCanvasImage === 'function') {
      const img = getMonsterCanvasImage(item.data);
      if (img) ctx.drawImage(img, item.x, item.y, item.size, item.size);
    } else if (item.kind === 'npc' && typeof CHAR_BITMAPS !== 'undefined' && typeof buildTrainerPixelGrid === 'function' && typeof drawBitmap16 === 'function') {
      const d = item.data;
      const outPal = (typeof PLAYER_OUTFIT_PALETTES !== 'undefined' && PLAYER_OUTFIT_PALETTES[d.outfit])
        ? PLAYER_OUTFIT_PALETTES[d.outfit]
        : { r: '#dc2626', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a', c: '#06b6d4' };
      const pal = { r: outPal.r, w: outPal.w, s: d.skinColor, b: '#0f172a', j: outPal.j, y: outPal.y, p: outPal.p, c: outPal.c || '#06b6d4', k: d.hairColor };
      const merged = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, d.haircut, 'down', 'classic', false);
      const headOnly = merged.map((row, r) => (r < 8 ? row : '................'));
      drawBitmap16(ctx, headOnly, pal, item.x, item.y, item.size, item.flip);
      if (typeof drawOutfitOverlay16 === 'function') {
        drawOutfitOverlay16(ctx, d.outfit, 'down', item.x, item.y, item.size, item.flip, false);
      }
    }
  });
}

function drawChichenScene() {
  const cvs = document.getElementById('chichenGhostsCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Single fast blit of the pre-baked crowd & background (zero lag!)
  if (_chichenBgCache) {
    ctx.drawImage(_chichenBgCache, 0, 0);
  }

  // Draw only the 3-6 hidden Ghost targets
  _chichenTargets.forEach(t => {
    const img = typeof getMonsterCanvasImage === 'function' ? getMonsterCanvasImage(t.mon) : null;
    ctx.save();
    if (t.found) ctx.globalAlpha = 0.45;
    if (img) ctx.drawImage(img, t.x, t.y, t.size, t.size);
    ctx.restore();
    if (t.found) {
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 3;
      ctx.strokeRect(t.x - 2, t.y - 2, t.size + 4, t.size + 4);
    }
  });

  // Draw active 8-bit click feedback boxes
  const now = performance.now();
  _chichenFlashes = _chichenFlashes.filter(f => now - f.start < 650);
  _chichenFlashes.forEach(f => {
    const p = (now - f.start) / 650;
    const sz = Math.round(16 + p * 20);
    ctx.save();
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 3;
    ctx.strokeRect(Math.round(f.x - sz / 2), Math.round(f.y - sz / 2), sz, sz);
    ctx.fillStyle = f.color;
    ctx.font = 'bold 11px monospace';
    ctx.fillText(f.text, Math.round(f.x - 20), Math.round(f.y - 14 - p * 10));
    ctx.restore();
  });
}

function handleChichenCanvasClick(e) {
  const cvs = document.getElementById('chichenGhostsCanvas');
  if (!cvs) return;
  const rect = cvs.getBoundingClientRect();
  const cx = ((e.clientX - rect.left) / rect.width) * cvs.width;
  const cy = ((e.clientY - rect.top) / rect.height) * cvs.height;

  let hitTarget = null;
  for (let i = _chichenTargets.length - 1; i >= 0; i--) {
    const t = _chichenTargets[i];
    if (t.found) continue;
    if (cx >= t.x - 6 && cx <= t.x + t.size + 6 && cy >= t.y - 6 && cy <= t.y + t.size + 6) {
      hitTarget = t;
      break;
    }
  }

  const msgEl = document.getElementById('chichenStatusMsg');
  if (hitTarget) {
    hitTarget.found = true;
    _chichenScore += 100 * _chichenRound;
    if (typeof sfx !== 'undefined') sfx.captureFanfare();
    _chichenFlashes.push({ x: hitTarget.x + 16, y: hitTarget.y + 16, text: 'BUSTED!', color: '#4ade80', start: performance.now() });
    renderChichenTargetBar();
    updateChichenHUD();

    const allFound = _chichenTargets.every(t => t.found);
    if (allFound) {
      if (msgEl) msgEl.textContent = `ROUND ${_chichenRound} CLEAR! All Ghost Pokémon busted!`;
      document.getElementById('chichenNextRoundBtn')?.classList.remove('hidden');
    } else if (msgEl) {
      msgEl.textContent = `Busted ${hitTarget.mon.name || hitTarget.mon.id.toUpperCase()}! Keep hunting!`;
    }
  } else {
    if (typeof sfx !== 'undefined') sfx.blip();
    _chichenFlashes.push({ x: cx, y: cy, text: 'MISS', color: '#f87171', start: performance.now() });
    if (msgEl) msgEl.textContent = 'Not a Ghost Pokémon — look closer!';
  }
  drawChichenScene();
}

window.openChichenGhostBusters = function() {
  const modal = ensureChichenGhostsModal();
  _chichenOpen = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  _chichenRound = 1;
  _chichenScore = 0;

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }
  try {
    if (!_chichenGhostAudio) {
      _chichenGhostAudio = new Audio('audios/ghost.mp3');
      _chichenGhostAudio.loop = true;
      _chichenGhostAudio.volume = 0.55;
    }
    if (typeof sfx === 'undefined' || !sfx.bgmMuted) {
      _chichenGhostAudio.currentTime = 0;
      _chichenGhostAudio.play().catch(() => { try { _chichenGhostAudio.src = 'ghost.mp3'; _chichenGhostAudio.play().catch(() => {}); } catch (err) {} });
    }
  } catch (e) {}

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startChichenRound();

  if (_chichenTimerId) clearInterval(_chichenTimerId);
  _chichenTimerId = setInterval(() => {
    if (!_chichenOpen) return;
    updateChichenHUD();
    if (_chichenFlashes.length > 0) drawChichenScene();
  }, 100);
};

window.closeChichenGhostBusters = function() {
  _chichenOpen = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (_chichenTimerId) {
    clearInterval(_chichenTimerId);
    _chichenTimerId = null;
  }
  if (_chichenGhostAudio) {
    try { _chichenGhostAudio.pause(); } catch (e) {}
  }
  const modal = document.getElementById('chichenGhostsModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM('OVERWORLD');
  }
};



function getChichenMonument() {
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS && MONUMENT_DEFS.chichen_itza) {
    return MONUMENT_DEFS.chichen_itza;
  }
  return null;
}

function isChichenMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return ['MEXICO', 'YUCATAN', 'CHICHEN'].some(k => mapId.includes(k));
}

function getChichenPlacement() {
  const mon = getChichenMonument();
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

function isChichenBlockedTile(col, row) {
  if (!isChichenMap()) return false;
  const p = getChichenPlacement();
  if (!p) return false;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isChichenEntranceTile(col, row) {
  if (!isChichenMap()) return false;
  const p = getChichenPlacement();
  if (!p) return false;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtChichenEntrance() {
  if (!isChichenMap() || !state.playerWorld) return false;
  const p = getChichenPlacement();
  if (!p) return false;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isChichenEntranceTile(pw.gridX, pw.gridY);
  const facingMon = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingMon;
}

let _chichenWasOnMat = false;
function pollChichenEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _chichenWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isChichenEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_chichenWasOnMat && !state.busy) {
    _chichenWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openChichenGhostBusters();
  } else if (!onMat) {
    _chichenWasOnMat = false;
  }
}

function drawChichenGhostsOnCanvas(ctx, animTick) {
  if (!isChichenMap()) return;
  const p = getChichenPlacement();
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
  ctx.fillStyle = '#3b0764';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(168, 85, 247, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#f3e8ff';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // Subtle base drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);

  // Draw the 64x64 pixel-art monument from MONUMENT_DEFS (live-editable in Studio!)
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }

  ctx.restore();

  pollChichenEntranceStep();
}

function installChichenGhostsHooks() {
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._chichenWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtChichenEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openChichenGhostBusters();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._chichenWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installChichenGhostsHooks, 100);
});