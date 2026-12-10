/********************************************************************
 * art.js
 * Eiffel Tower Entrance (FRANCE) -> Relaxing Art Atelier Studio
 * - Plays art.mp3 as looping BGM while inside
 * - Opens Sprite Studio with an Art Pokémon Companion side panel
 * - Periodically gives color theory & pixel art advice
 ********************************************************************/

const EIFFEL_ART_TIPS = [
  "Complementary colors (like blue & orange or red & green) sit opposite on the color wheel—use them to make your focal point pop with vibrant energy!",
  "Contrasting colors (high light-vs-dark value difference) create crisp visual hierarchy so silhouettes stay readable even at 16x16 pixels!",
  "Monochrome palettes with 3–4 shades of one hue create calm, atmospheric mood and effortless depth without visual clutter!",
  "Warm highlights (gold, cream) paired with cool shadows (indigo, slate) make pixel sprites feel three-dimensional and alive!",
  "Try the 60-30-10 rule: 60% primary body color, 30% secondary shade, and 10% bright accent color for eyes or trim!",
  "Analogous colors (neighbors on the wheel like teal, blue, and indigo) blend smoothly for serene, harmonious backgrounds!",
  "Desaturated backgrounds let saturated foreground sprites stand out—save your brightest colors for the character's face or emblem!",
  "Using a dark tinted hue (like deep navy or plum) instead of pure black for shading keeps your pixel art looking soft and painterly!"
];

const EIFFEL_ART_POKEMON_PRIORITY = [
  'smeargle', 'grafaiai', 'shroodle', 'gardevoir', 'jigglypuff',
  'sylveon', 'togetic', 'togekiss', 'primarina', 'milotic', 'bellossom', 'clefable'
];

let _eiffelArtAudio = null;
let _eiffelTipTimer = null;
let _eiffelAtelierActive = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
let _eiffelTipIndex = 0;
let _eiffelArtMonIndex = 0;

function getArtCompanionRoster() {
  const caught = (typeof state !== 'undefined' && Array.isArray(state.dex)) ? state.dex : [];
  const matches = [];
  const seen = new Set();

  // 1. Prioritize signature Art / Fairy Pokémon caught by the player
  EIFFEL_ART_POKEMON_PRIORITY.forEach(id => {
    const found = caught.find(m => (m.id || '').toLowerCase() === id);
    if (found && !seen.has(id)) {
      seen.add(id);
      matches.push(found);
    }
  });
  // 2. Include any other caught FAIRY-type Pokémon (Visual Arts type)
  caught.forEach(m => {
    const id = (m.id || '').toLowerCase();
    if ((m.type === 'FAIRY' || m.type === 'PSYCHIC') && !seen.has(id)) {
      seen.add(id);
      matches.push(m);
    }
  });
  // 3. Fallback to Smeargle & Jigglypuff as studio hosts if none caught yet
  if (matches.length === 0) {
    matches.push(
      { id: 'smeargle', name: 'SMEARGLE', type: 'NORMAL' },
      { id: 'jigglypuff', name: 'JIGGLYPUFF', type: 'FAIRY' }
    );
  }
  return matches;
}

function renderEiffelCompanionPanel() {
  const panel = document.getElementById('eiffelArtCompanionPanel');
  if (!panel) return;
  const roster = getArtCompanionRoster();
  const mon = roster[_eiffelArtMonIndex % roster.length];
  const tip = EIFFEL_ART_TIPS[_eiffelTipIndex % EIFFEL_ART_TIPS.length];

  const spriteEl = document.getElementById('eiffelArtMonSprite');
  const nameEl = document.getElementById('eiffelArtMonName');
  const tipEl = document.getElementById('eiffelArtTipText');

  if (spriteEl && typeof renderMonsterSVG === 'function') {
    spriteEl.innerHTML = renderMonsterSVG(mon, false);
  }
  if (nameEl) nameEl.textContent = `${mon.name || mon.id.toUpperCase()} • ATELIER MUSE`;
  if (tipEl) tipEl.textContent = tip;
}

function ensureEiffelCompanionPanelInStudio() {
  const studioModal = document.getElementById('spriteStudioModal');
  if (!studioModal) return null;

  // Ensure modal can lay out Studio + Side Panel cleanly
  let panel = document.getElementById('eiffelArtCompanionPanel');
  if (!panel) {
    panel = document.createElement('aside');
    panel.id = 'eiffelArtCompanionPanel';
    panel.className = 'hidden w-full lg:w-64 shrink-0 retro-box p-3 flex-col justify-between gap-2.5 border-4 border-amber-400 bg-amber-50/95 max-h-[85vh]';
    panel.innerHTML = `
      <div class="border-b-2 border-amber-300 pb-1.5 text-center">
        <div class="text-[8px] font-bold text-rose-700 tracking-wider">EIFFEL TOWER ART ATELIER</div>
        <div id="eiffelArtMonName" class="text-[9px] font-bold text-slate-900 mt-0.5 truncate">SMEARGLE • ATELIER MUSE</div>
      </div>

      <div class="flex flex-col items-center gap-2 my-auto">
        <div class="w-24 h-24 rounded-xl bg-slate-900 border-2 border-amber-400 flex items-center justify-center p-2 shadow-inner">
          <div id="eiffelArtMonSprite" class="w-20 h-20 anim-idle"></div>
        </div>
        <div class="w-full bg-white border-2 border-slate-800 rounded p-2.5 text-[8px] sm:text-[9px] text-slate-900 leading-relaxed min-h-[5.5rem] shadow-sm">
          <div class="text-[7px] text-indigo-700 font-bold mb-1">ART &amp; COLOR ADVICE:</div>
          <p id="eiffelArtTipText"></p>
        </div>
      </div>

      <div class="flex flex-col gap-1.5 pt-1 border-t border-amber-300">
        <button id="eiffelNextTipBtn" type="button" class="pixel-btn bg-indigo-600 hover:bg-indigo-500 text-white text-[8px] px-2 py-1.5 font-bold">
          NEXT ART TIP
        </button>
        <button id="eiffelSwapMuseBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[8px] px-2 py-1.5 font-bold">
          SWITCH ART POKEMON
        </button>
      </div>
    `;
    studioModal.classList.add('flex-col', 'lg:flex-row', 'gap-3');
    studioModal.appendChild(panel);

    document.getElementById('eiffelNextTipBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelTipIndex = (_eiffelTipIndex + 1) % EIFFEL_ART_TIPS.length;
      renderEiffelCompanionPanel();
    });
    document.getElementById('eiffelSwapMuseBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelArtMonIndex++;
      renderEiffelCompanionPanel();
    });
  }
  return panel;
}

window.openEiffelArtAtelier = function() {
  const studioModal = document.getElementById('spriteStudioModal');
  if (!studioModal) return;

  _eiffelAtelierActive = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }
  try {
    if (!_eiffelArtAudio) {
      _eiffelArtAudio = new Audio('audios/art.mp3');
      _eiffelArtAudio.loop = true;
      _eiffelArtAudio.volume = 0.55;
    }
    if (typeof sfx === 'undefined' || !sfx.bgmMuted) {
      _eiffelArtAudio.currentTime = 0;
      _eiffelArtAudio.play().catch(() => { try { _eiffelArtAudio.src = 'art.mp3'; _eiffelArtAudio.play().catch(() => {}); } catch (err) {} });
    }
  } catch (e) {}

  const panel = ensureEiffelCompanionPanelInStudio();
  if (panel) {
    panel.classList.remove('hidden');
    panel.classList.add('flex');
  }
  _eiffelTipIndex = Math.floor(Math.random() * EIFFEL_ART_TIPS.length);
  renderEiffelCompanionPanel();

  if (typeof populateStudioDropdown === 'function') populateStudioDropdown();
  if (typeof refreshStudioUI === 'function') refreshStudioUI();

  studioModal.classList.remove('hidden');
  studioModal.classList.add('flex');

  if (_eiffelTipTimer) clearInterval(_eiffelTipTimer);
  _eiffelTipTimer = setInterval(() => {
    if (!_eiffelAtelierActive) return;
    _eiffelTipIndex = (_eiffelTipIndex + 1) % EIFFEL_ART_TIPS.length;
    renderEiffelCompanionPanel();
  }, 14000);
};

window.closeEiffelArtAtelier = function() {
  if (!_eiffelAtelierActive) return;
  _eiffelAtelierActive = false;
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (_eiffelTipTimer) {
    clearInterval(_eiffelTipTimer);
    _eiffelTipTimer = null;
  }
  if (_eiffelArtAudio) {
    try { _eiffelArtAudio.pause(); } catch (e) {}
  }
  const panel = document.getElementById('eiffelArtCompanionPanel');
  if (panel) {
    panel.classList.add('hidden');
    panel.classList.remove('flex');
  }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM('OVERWORLD');
  }
};



function getEiffelMonument() {
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS && MONUMENT_DEFS.eiffel_tower) {
    return MONUMENT_DEFS.eiffel_tower;
  }
  return null;
}

function isEiffelMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return ['FRANCE', 'PARIS', 'EIFFEL'].some(k => mapId.includes(k));
}

function getEiffelPlacement() {
  const mon = getEiffelMonument();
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

function isEiffelBlockedTile(col, row) {
  if (!isEiffelMap()) return false;
  const p = getEiffelPlacement();
  if (!p) return false;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isEiffelEntranceTile(col, row) {
  if (!isEiffelMap()) return false;
  const p = getEiffelPlacement();
  if (!p) return false;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtEiffelEntrance() {
  if (!isEiffelMap() || !state.playerWorld) return false;
  const p = getEiffelPlacement();
  if (!p) return false;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isEiffelEntranceTile(pw.gridX, pw.gridY);
  const facingMon = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingMon;
}

let _eiffelWasOnMat = false;
function pollEiffelEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _eiffelWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isEiffelEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_eiffelWasOnMat && !state.busy) {
    _eiffelWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openEiffelArtAtelier();
  } else if (!onMat) {
    _eiffelWasOnMat = false;
  }
}

function drawEiffelAtelierOnCanvas(ctx, animTick) {
  if (!isEiffelMap()) return;
  const p = getEiffelPlacement();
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
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#ec4899';
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // Subtle base drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);

  // Draw the 64x64 pixel-art monument from MONUMENT_DEFS (live-editable in Studio!)
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }

  const alpha = (animTick % 2 === 0) ? 0.35 : 0.14;
  ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
  ctx.beginPath();
  ctx.arc(x + Math.round(w / 2), y + Math.round(h * (4 / 64)), 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  pollEiffelEntranceStep();
}

function installEiffelAtelierHooks() {
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._eiffelWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtEiffelEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openEiffelArtAtelier();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._eiffelWrapped = true;
  }
}

window.addEventListener('load', () => {
  const closeBtn = document.getElementById('closeSpriteStudioBtn');
  if (closeBtn && !closeBtn._eiffelBound) {
    closeBtn._eiffelBound = true;
    closeBtn.addEventListener('click', () => window.closeEiffelArtAtelier());
  }
  setTimeout(installEiffelAtelierHooks, 80);
});