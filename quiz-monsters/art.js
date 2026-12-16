/********************************************************************
 * art.js
 * Eiffel Tower Entrance (FRANCE) -> Relaxing Art Atelier Studio
 * - Plays art.mp3 as looping BGM while inside
 * - Opens Sprite Studio with an API Sprite Reference panel stacked
 *   above the Art Pokémon Companion side panel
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

// --- POKEAPI SPRITE REFERENCE STATE ---
const _eiffelApiSpriteCache = new Map();
let _eiffelApiFetchSeq = 0;
let _eiffelApiRefMode = 'pixel'; // 'pixel' | 'shiny' | 'art'
let _eiffelApiRefGridOn = false;
let _eiffelApiCurrentData = null;

function resolveLocalMonsterForApi(rawQuery) {
  const cleaned = String(rawQuery || '').trim().replace(/^#/, '');
  if (!cleaned) return null;
  const lower = cleaned.toLowerCase();

  if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
    const byId = MONSTER_SPECIES.find(m =>
      (m.id || '').toLowerCase() === lower ||
      (m.name || '').toLowerCase() === lower ||
      String(m.pokedexNo || '') === cleaned
    );
    if (byId) return byId;
  }
  return null;
}

function normalizePokeApiQuery(rawQuery) {
  const local = resolveLocalMonsterForApi(rawQuery);
  if (local && local.pokedexNo) {
    return {
      apiKey: String(local.pokedexNo),
      displayName: local.name || local.id.toUpperCase(),
      pokedexNo: local.pokedexNo
    };
  }
  const cleaned = String(rawQuery || '').trim().replace(/^#/, '').toLowerCase();
  if (!cleaned) return null;
  if (/^\d+$/.test(cleaned)) {
    return { apiKey: String(parseInt(cleaned, 10)), displayName: `#${cleaned}`, pokedexNo: parseInt(cleaned, 10) };
  }
  const slug = cleaned.replace(/[_\s]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return null;
  return { apiKey: slug, displayName: cleaned.toUpperCase(), pokedexNo: null };
}

function renderApiReferenceView() {
  const imgEl = document.getElementById('eiffelApiRefImg');
  const statusEl = document.getElementById('eiffelApiRefStatus');
  const labelEl = document.getElementById('eiffelApiRefLabel');
  const typesEl = document.getElementById('eiffelApiRefTypes');
  const gridOverlay = document.getElementById('eiffelApiRefGridOverlay');

  const pixelBtn = document.getElementById('eiffelApiModePixelBtn');
  const shinyBtn = document.getElementById('eiffelApiModeShinyBtn');
  const artBtn = document.getElementById('eiffelApiModeArtBtn');
  const gridBtn = document.getElementById('eiffelApiGridToggleBtn');

  const styleBtn = (btn, active, activeClass = 'bg-sky-600 text-white') => {
    if (!btn) return;
    btn.className = `pixel-btn text-[7px] px-1.5 py-1 font-bold flex-1 ${active ? activeClass : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`;
  };
  styleBtn(pixelBtn, _eiffelApiRefMode === 'pixel', 'bg-sky-600 text-white');
  styleBtn(shinyBtn, _eiffelApiRefMode === 'shiny', 'bg-amber-500 text-slate-950');
  styleBtn(artBtn, _eiffelApiRefMode === 'art', 'bg-pink-600 text-white');
  styleBtn(gridBtn, _eiffelApiRefGridOn, 'bg-emerald-600 text-white');

  if (gridOverlay) {
    gridOverlay.classList.toggle('hidden', !_eiffelApiRefGridOn);
  }

  if (!_eiffelApiCurrentData) return;

  const d = _eiffelApiCurrentData;
  let url = d.pixel;
  if (_eiffelApiRefMode === 'shiny') url = d.shiny || d.pixel || d.art;
  else if (_eiffelApiRefMode === 'art') url = d.art || d.pixel;
  else url = d.pixel || d.art;

  if (labelEl) {
    const dexStr = d.id ? `#${String(d.id).padStart(3, '0')} ` : '';
    labelEl.textContent = `${dexStr}${d.name}`;
  }
  if (typesEl) {
    typesEl.textContent = d.types && d.types.length ? d.types.join(' / ') : 'POKÉAPI';
  }

  if (imgEl && url) {
    imgEl.style.imageRendering = _eiffelApiRefMode === 'art' ? 'auto' : 'pixelated';
    imgEl.src = url;
    imgEl.alt = `${d.name} reference sprite`;
    imgEl.classList.remove('hidden');
    if (statusEl) statusEl.classList.add('hidden');
  } else if (statusEl) {
    if (imgEl) imgEl.classList.add('hidden');
    statusEl.textContent = 'NO SPRITE AVAILABLE';
    statusEl.classList.remove('hidden');
  }
}

async function fetchPokeApiSpriteReference(rawQuery) {
  const normalized = normalizePokeApiQuery(rawQuery);
  const imgEl = document.getElementById('eiffelApiRefImg');
  const statusEl = document.getElementById('eiffelApiRefStatus');
  const labelEl = document.getElementById('eiffelApiRefLabel');
  const typesEl = document.getElementById('eiffelApiRefTypes');

  if (!normalized) {
    if (statusEl) {
      statusEl.textContent = 'ENTER NAME OR #DEX';
      statusEl.classList.remove('hidden');
    }
    return;
  }

  const cacheKey = normalized.apiKey;
  if (_eiffelApiSpriteCache.has(cacheKey)) {
    _eiffelApiCurrentData = _eiffelApiSpriteCache.get(cacheKey);
    renderApiReferenceView();
    return;
  }

  const reqId = ++_eiffelApiFetchSeq;
  if (labelEl) labelEl.textContent = `LOADING ${normalized.displayName}...`;
  if (typesEl) typesEl.textContent = 'FETCHING POKÉAPI';
  if (imgEl) imgEl.classList.add('hidden');
  if (statusEl) {
    statusEl.textContent = 'LOADING...';
    statusEl.classList.remove('hidden');
  }

  try {
    const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(cacheKey)}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (reqId !== _eiffelApiFetchSeq) return;

    const sprites = data.sprites || {};
    const officialArt = sprites.other && sprites.other['official-artwork'] ? sprites.other['official-artwork'].front_default : null;
    const homeArt = sprites.other && sprites.other.home ? sprites.other.home.front_default : null;
    const formattedName = String(data.name || normalized.displayName).replace(/-/g, ' ').toUpperCase();
    const types = Array.isArray(data.types)
      ? data.types.map(t => (t.type && t.type.name ? t.type.name.toUpperCase() : '')).filter(Boolean)
      : [];

    const entry = {
      id: data.id || normalized.pokedexNo || null,
      name: formattedName,
      types,
      pixel: sprites.front_default || officialArt || homeArt || '',
      shiny: sprites.front_shiny || sprites.front_default || officialArt || '',
      art: officialArt || homeArt || sprites.front_default || ''
    };

    _eiffelApiSpriteCache.set(cacheKey, entry);
    if (entry.id) _eiffelApiSpriteCache.set(String(entry.id), entry);
    _eiffelApiCurrentData = entry;
    renderApiReferenceView();
  } catch (err) {
    if (reqId !== _eiffelApiFetchSeq) return;
    // Fallback to direct PokéAPI GitHub sprite URL when numeric Dex ID is known
    if (normalized.pokedexNo) {
      const id = normalized.pokedexNo;
      const fallbackEntry = {
        id,
        name: normalized.displayName,
        types: ['SPRITE CDN'],
        pixel: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        shiny: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${id}.png`,
        art: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
      };
      _eiffelApiSpriteCache.set(cacheKey, fallbackEntry);
      _eiffelApiCurrentData = fallbackEntry;
      renderApiReferenceView();
      return;
    }
    if (labelEl) labelEl.textContent = 'NOT FOUND';
    if (typesEl) typesEl.textContent = 'TRY NAME OR #1-1025';
    if (imgEl) imgEl.classList.add('hidden');
    if (statusEl) {
      statusEl.textContent = 'SPRITE NOT FOUND';
      statusEl.classList.remove('hidden');
    }
  }
}

function syncApiReferenceFromStudio(fallbackToMuse = false) {
  const selectEl = document.getElementById('studioMonsterSelect');
  const selectedVal = selectEl ? selectEl.value : '';
  const localMon = resolveLocalMonsterForApi(selectedVal);

  if (localMon) {
    const inputEl = document.getElementById('eiffelApiRefInput');
    if (inputEl) inputEl.value = localMon.name || localMon.id;
    fetchPokeApiSpriteReference(localMon.pokedexNo || localMon.id);
    return;
  }

  if (fallbackToMuse) {
    const roster = getArtCompanionRoster();
    const muse = roster[_eiffelArtMonIndex % roster.length];
    const query = (muse && (muse.pokedexNo || muse.id)) || 'smeargle';
    const inputEl = document.getElementById('eiffelApiRefInput');
    if (inputEl && muse) inputEl.value = muse.name || muse.id;
    fetchPokeApiSpriteReference(query);
  }
}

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
  // 2. Include any other caught FAIRY/PSYCHIC-type Pokémon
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
      { id: 'smeargle', name: 'SMEARGLE', type: 'NORMAL', pokedexNo: 235 },
      { id: 'jigglypuff', name: 'JIGGLYPUFF', type: 'FAIRY', pokedexNo: 39 }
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

  let sideColumn = document.getElementById('eiffelArtSideColumn');
  if (!sideColumn) {
    // Clean up any legacy standalone companion panel if present
    const legacyPanel = document.getElementById('eiffelArtCompanionPanel');
    if (legacyPanel) legacyPanel.remove();

    sideColumn = document.createElement('div');
    sideColumn.id = 'eiffelArtSideColumn';
    sideColumn.className = 'hidden w-full lg:w-64 shrink-0 flex-col gap-2.5 max-h-[85vh] overflow-y-auto pr-0.5';

    sideColumn.innerHTML = `
      <!-- TOP PANEL: POKÉAPI SPRITE REFERENCE FOR DRAWING -->
      <section id="eiffelApiRefPanel" class="w-full retro-box p-2.5 flex flex-col gap-2 border-4 border-sky-400 bg-sky-50/95 shrink-0">
        <div class="border-b-2 border-sky-300 pb-1 text-center">
          <div class="text-[8px] font-bold text-sky-800 tracking-wider">API SPRITE REFERENCE</div>
          <div id="eiffelApiRefLabel" class="text-[8px] font-bold text-slate-900 mt-0.5 truncate">#235 SMEARGLE</div>
          <div id="eiffelApiRefTypes" class="text-[7px] text-indigo-700 font-bold truncate">POKÉAPI</div>
        </div>

        <div class="flex items-center gap-1">
          <input
            id="eiffelApiRefInput"
            type="text"
            autocomplete="off"
            placeholder="Name or #1-1025..."
            class="flex-1 min-w-0 border-2 border-slate-700 rounded px-1.5 py-1 text-[8px] bg-white text-slate-900 font-bold focus:outline-none focus:border-sky-600"
          />
          <button id="eiffelApiRefFetchBtn" type="button" class="pixel-btn bg-sky-600 hover:bg-sky-500 text-white text-[7px] px-2 py-1 font-bold shrink-0">
            GO
          </button>
          <button id="eiffelApiRefSyncBtn" type="button" title="Sync with selected Studio Monster" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[7px] px-1.5 py-1 font-bold shrink-0">
            SYNC
          </button>
        </div>

        <div class="relative mx-auto w-24 h-24 rounded-xl bg-slate-800 border-2 border-sky-400 flex items-center justify-center p-1 shadow-inner overflow-hidden">
          <img id="eiffelApiRefImg" alt="API sprite reference" class="w-full h-full object-contain hidden" style="image-rendering: pixelated;" />
          <span id="eiffelApiRefStatus" class="text-[7px] text-sky-200 text-center font-bold px-1">LOADING...</span>
          <div
            id="eiffelApiRefGridOverlay"
            class="hidden absolute inset-0 pointer-events-none"
            style="background-image: linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px); background-size: 6.25% 6.25%;"
          ></div>
        </div>

        <div class="flex items-center gap-1">
          <button id="eiffelApiModePixelBtn" type="button" class="pixel-btn bg-sky-600 text-white text-[7px] px-1.5 py-1 font-bold flex-1">PIXEL</button>
          <button id="eiffelApiModeShinyBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[7px] px-1.5 py-1 font-bold flex-1">SHINY</button>
          <button id="eiffelApiModeArtBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[7px] px-1.5 py-1 font-bold flex-1">ART</button>
          <button id="eiffelApiGridToggleBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[7px] px-1.5 py-1 font-bold flex-1">GRID</button>
        </div>
      </section>

      <!-- BOTTOM PANEL: ART POKÉMON COMPANION -->
      <aside id="eiffelArtCompanionPanel" class="w-full retro-box p-3 flex flex-col justify-between gap-2 border-4 border-amber-400 bg-amber-50/95 shrink-0">
        <div class="border-b-2 border-amber-300 pb-1.5 text-center">
          <div class="text-[8px] font-bold text-rose-700 tracking-wider">EIFFEL TOWER ART ATELIER</div>
          <div id="eiffelArtMonName" class="text-[9px] font-bold text-slate-900 mt-0.5 truncate">SMEARGLE • ATELIER MUSE</div>
        </div>

        <div class="flex flex-col items-center gap-2">
          <div class="w-20 h-20 rounded-xl bg-slate-900 border-2 border-amber-400 flex items-center justify-center p-1.5 shadow-inner">
            <div id="eiffelArtMonSprite" class="w-16 h-16 anim-idle"></div>
          </div>
          <div class="w-full bg-white border-2 border-slate-800 rounded p-2 text-[8px] sm:text-[9px] text-slate-900 leading-relaxed min-h-[4.75rem] shadow-sm">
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
      </aside>
    `;

    studioModal.classList.add('flex-col', 'lg:flex-row', 'gap-3');
    studioModal.appendChild(sideColumn);

    // Wire API Reference panel controls
    const refInput = document.getElementById('eiffelApiRefInput');
    const triggerManualLookup = () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      const val = refInput ? refInput.value.trim() : '';
      if (val) fetchPokeApiSpriteReference(val);
      else syncApiReferenceFromStudio(true);
    };

    document.getElementById('eiffelApiRefFetchBtn')?.addEventListener('click', triggerManualLookup);
    refInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerManualLookup();
      }
    });
    document.getElementById('eiffelApiRefSyncBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      syncApiReferenceFromStudio(true);
    });
    document.getElementById('eiffelApiModePixelBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelApiRefMode = 'pixel';
      renderApiReferenceView();
    });
    document.getElementById('eiffelApiModeShinyBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelApiRefMode = 'shiny';
      renderApiReferenceView();
    });
    document.getElementById('eiffelApiModeArtBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelApiRefMode = 'art';
      renderApiReferenceView();
    });
    document.getElementById('eiffelApiGridToggleBtn')?.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _eiffelApiRefGridOn = !_eiffelApiRefGridOn;
      renderApiReferenceView();
    });

    // Auto-sync API Reference when the user picks a different Monster in Sprite Studio
    const studioSelect = document.getElementById('studioMonsterSelect');
    if (studioSelect && !studioSelect._eiffelApiBound) {
      studioSelect._eiffelApiBound = true;
      studioSelect.addEventListener('change', () => {
        if (_eiffelAtelierActive) syncApiReferenceFromStudio(false);
      });
    }
    const studioMonsterBtn = document.getElementById('studioModeMonsterBtn');
    if (studioMonsterBtn && !studioMonsterBtn._eiffelApiBound) {
      studioMonsterBtn._eiffelApiBound = true;
      studioMonsterBtn.addEventListener('click', () => {
        if (_eiffelAtelierActive) setTimeout(() => syncApiReferenceFromStudio(false), 40);
      });
    }

    // Wire Art Pokémon Companion controls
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
  return sideColumn;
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

  const sideColumn = ensureEiffelCompanionPanelInStudio();
  if (sideColumn) {
    sideColumn.classList.remove('hidden');
    sideColumn.classList.add('flex');
  }
  _eiffelTipIndex = Math.floor(Math.random() * EIFFEL_ART_TIPS.length);
  renderEiffelCompanionPanel();

  if (typeof populateStudioDropdown === 'function') populateStudioDropdown();
  if (typeof refreshStudioUI === 'function') refreshStudioUI();

  syncApiReferenceFromStudio(true);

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
  const sideColumn = document.getElementById('eiffelArtSideColumn');
  if (sideColumn) {
    sideColumn.classList.add('hidden');
    sideColumn.classList.remove('flex');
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