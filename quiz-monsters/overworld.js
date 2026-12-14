/********************************************************************
 * overworld.js
 * Module 1/5: Core Constants, Region & Unlock Checks, Tile Collision,
 * Portal Rendering, Legendary/Boss Respawn Logic & Completion Stars
 ********************************************************************/

const HUMAN_SKIN_PALETTE = [
  '#fde68a', '#fed7aa', '#f5cba7', '#e59866', '#ca8a5b', '#a16236', '#784212', '#5c3317'
];

const BABY_PRE_EVOLUTION_IDS = new Set([
  'pichu', 'cleffa', 'igglybuff', 'togepi', 'tyrogue', 'smoochum',
  'elekid', 'magby', 'azurill', 'wynaut', 'budew', 'chingling',
  'bonsly', 'mime_jr', 'happiny', 'munchlax', 'riolu', 'mantyke', 'toxel'
]);

const LEGENDARY_RESPAWN_CHANCE = 0.01; // 1% chance per map entry

const _mapThumbnailCache = {};
let _originalAreaNamesApplied = false;

function getPokemonCallText(nameOrId) {
  let raw = String(nameOrId || 'PIKACHU').trim();

  if (typeof MONSTER_SPECIES !== 'undefined') {
    const cleanId = raw.toLowerCase().replace(/^overworld_/, '');
    const sp = MONSTER_SPECIES.find(m =>
      m.id.toLowerCase() === cleanId ||
      m.name.toLowerCase() === cleanId ||
      cleanId.includes(m.name.toLowerCase()) ||
      cleanId.includes(m.id.toLowerCase())
    );
    if (sp && sp.name) raw = sp.name;
  }

  const clean = raw.replace(/[^a-zA-Z]/g, '').toUpperCase() || 'PIKA';
  const len = clean.length;
  const l1     = clean.charAt(0);
  const l3     = clean.charAt(Math.min(2, len - 1)).toLowerCase();
  const l4Last = clean.charAt(Math.max(0, len - 4)).toLowerCase();
  const l2Last = clean.charAt(Math.max(0, len - 2)).toLowerCase();
  return `${l1}${l3}-${l4Last}${l2Last}! ${l1}${l3}${l4Last}${l2Last}~`;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getNPCSkinColor(npc) {
  if (!npc) return '#fed7aa';
  if (npc.skinColor) return npc.skinColor;
  const upperName = (npc.name || '').toUpperCase();
  const upperTopic = (npc.topic || '').toUpperCase();
  const lowerId = (npc.id || '').toLowerCase();
  if (npc.isAlien || upperName.includes('ALIEN') || upperTopic.includes('ALIEN') || lowerId.includes('alien')) {
    return '#4ade80';
  }
  let hash = 0;
  for (let i = 0; i < lowerId.length; i++) {
    hash = (hash * 31 + lowerId.charCodeAt(i)) % 997;
  }
  return HUMAN_SKIN_PALETTE[hash % HUMAN_SKIN_PALETTE.length];
}

function isHatchOnlyBabyId(idStr) {
  if (!idStr) return false;
  return BABY_PRE_EVOLUTION_IDS.has(String(idStr).toLowerCase().replace(/^overworld_/, ''));
}

function getCanonicalLegendaryId(npcOrMon) {
  if (!npcOrMon) return '';
  return (npcOrMon.monsterId || npcOrMon.speciesId || npcOrMon.id || '')
    .toLowerCase()
    .replace(/^overworld_/, '');
}

function isParadoxOrUltraBeastId(rawId) {
  if (!rawId) return false;
  const clean = rawId.toLowerCase().replace(/^overworld_/, '');
  if (typeof ULTRA_BEAST_IDS !== 'undefined' && ULTRA_BEAST_IDS.has(clean)) return true;
  if (typeof PARADOX_MONSTER_IDS !== 'undefined' && PARADOX_MONSTER_IDS.has(clean)) return true;
  return false;
}

function isLegendarySpeciesId(idStr) {
  if (!idStr) return false;
  const clean = idStr.toLowerCase().replace(/^overworld_/, '');
  return LEGENDARY_MONSTER_IDS.has(clean) || isParadoxOrUltraBeastId(clean);
}

function isRespawningBossNPC(npc) {
  if (!npc) return false;
  const rawId = getCanonicalLegendaryId(npc);
  return Boolean(npc.isUltraBeast || npc.isParadox || isParadoxOrUltraBeastId(rawId));
}

function isStandardLegendaryNpc(npc) {
  if (!npc || (!npc.isMonster && !npc.monsterId)) return false;
  const monId = getCanonicalLegendaryId(npc);
  const isLeg = Boolean(npc.isLegendary || isLegendarySpeciesId(monId));
  return isLeg && !isRespawningBossNPC(npc);
}

function getRequiredDexForRegion(regionMode) {
  if (regionMode === 'HABITAT') return 0;
  const idx = REGION_PORTAL_TIERS.findIndex(r => r.id === regionMode);
  return idx !== -1 ? (50 + idx * 10) : 50;
}

function isRegionUnlocked(regionMode) {
  if (regionMode === 'HABITAT') return true;
  const count = (state && Array.isArray(state.dex)) ? state.dex.length : 0;
  return count >= getRequiredDexForRegion(regionMode);
}

function isDaycareDittoUnlocked() {
  return Boolean(state && Array.isArray(state.dex) && state.dex.length >= 40);
}

function isPortalUnlocked() {
  return isRegionUnlocked('EAST_ASIA');
}

function isSurfUnlocked() {
  return isRegionUnlocked('NORTH_AMERICA');
}

function getRegionOfMapId(mapId) {
  if (EAST_ASIA_MAP_IDS.has(mapId)) return 'EAST_ASIA';
  if (WEST_EUROPE_MAP_IDS.has(mapId)) return 'WEST_EUROPE';
  if (NORTH_AMERICA_MAP_IDS.has(mapId)) return 'NORTH_AMERICA';
  if (SOUTHERN_AFRICA_MAP_IDS.has(mapId)) return 'SOUTHERN_AFRICA';
  if (OCEANIA_MAP_IDS.has(mapId)) return 'OCEANIA';
  if (SOUTH_AMERICA_MAP_IDS.has(mapId)) return 'SOUTH_AMERICA';
  if (ANTARCTICA_MAP_IDS.has(mapId)) return 'ANTARCTICA';
  return 'HABITAT';
}

function getNextUnlockedPortalHub(currentMapId) {
  const hubs = ['VILLAGE'];
  if (isRegionUnlocked('EAST_ASIA')) hubs.push('HONG_KONG');
  if (isRegionUnlocked('WEST_EUROPE')) hubs.push('UK');
  if (isRegionUnlocked('NORTH_AMERICA')) hubs.push('CANADA');
  if (isRegionUnlocked('SOUTHERN_AFRICA')) hubs.push('SOUTH_AFRICA');
  if (isRegionUnlocked('OCEANIA')) hubs.push('AUSTRALIA');
  if (isRegionUnlocked('SOUTH_AMERICA')) hubs.push('ECUADOR');
  if (isRegionUnlocked('ANTARCTICA')) hubs.push('PARADISE_BAY');
  const idx = hubs.indexOf(currentMapId);
  if (idx === -1) return 'VILLAGE';
  return hubs[(idx + 1) % hubs.length];
}

function injectSandPatchesIntoDesertyMaps() {
  if (typeof WORLD_MAPS === 'undefined') return;
  const desertyIds = ['DESERT', 'BADLANDS', 'MONGOLIA', 'SPAIN', 'MEXICO', 'NAMIBIA', 'AUSTRALIA', 'CHILE'];
  desertyIds.forEach(mapKey => {
    const m = WORLD_MAPS[mapKey];
    if (!m || !Array.isArray(m.rows) || m._sandInjected) return;
    m._sandInjected = true;
    m.rows = m.rows.map((rowStr, rIdx) => {
      if (rIdx <= 1 || rIdx >= MAP_ROWS - 2) return rowStr;
      let out = '';
      for (let c = 0; c < rowStr.length; c++) {
        const ch = rowStr.charAt(c);
        if (ch === '.' && c >= 3 && c <= MAP_COLS - 4 && ((rIdx + c) % 4 === 0 || (rIdx >= 6 && rIdx <= 13 && (c === 5 || c === 22)))) {
          out += '~';
        } else {
          out += ch;
        }
      }
      return out;
    });
  });
}

function applyOriginalRegionAreaNames() {
  if (_originalAreaNamesApplied || typeof WORLD_MAPS === 'undefined') return;
  _originalAreaNamesApplied = true;
  Object.keys(OG_REGION_AREA_NAMES).forEach(areaKey => {
    if (WORLD_MAPS[areaKey]) {
      WORLD_MAPS[areaKey].name = OG_REGION_AREA_NAMES[areaKey];
    }
  });
  injectSandPatchesIntoDesertyMaps();
}

function getCurrentMap() {
  applyOriginalRegionAreaNames();
  return WORLD_MAPS[state.currentMapId] || WORLD_MAPS.VILLAGE;
}

function getTileAt(col, row) {
  const mapObj = getCurrentMap();
  if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return 'T';
  return mapObj.rows[row].charAt(col) || 'T';
}

function getFloorItemAt(col, row) {
  if (!Array.isArray(state.floorItems)) return null;
  return state.floorItems.find(it => it.x === col && it.y === row) || null;
}

function isNPCActiveOnMap(npc) {
  if (!npc) return false;
  if (npc.isDaycareDitto || npc.id === 'overworld_ditto_daycare') {
    return isDaycareDittoUnlocked();
  }

  const rawId = getCanonicalLegendaryId(npc);

  // Ultra Beasts and Paradox Pokemon ALWAYS respawn on map re-entry (even if already caught in Dex)
  if (isRespawningBossNPC(npc)) {
    if (Array.isArray(state.defeatedLegendariesInArea) && state.defeatedLegendariesInArea.includes(rawId)) {
      return false;
    }
    return true;
  }

  // Standard Legendaries hide once caught in Dex or defeated during the current visit,
  // unless they rolled the 1% respawn on map entry
  const isLeg = Boolean(npc.isLegendary || isLegendarySpeciesId(rawId));
  if (isLeg) {
    if (Array.isArray(state.defeatedLegendariesInArea) && state.defeatedLegendariesInArea.includes(rawId)) {
      return false;
    }
    if (
      Array.isArray(state.tempRespawnedLegendaries) &&
      (state.tempRespawnedLegendaries.includes(rawId) || state.tempRespawnedLegendaries.includes(npc.id))
    ) {
      return true;
    }
    if (state.dex && state.dex.some(p => p.id.toLowerCase() === rawId)) {
      return false;
    }
  }
  return true;
}

function rollLegendaryRespawnsForMap(mapId) {
  state.tempRespawnedLegendaries = [];
  const mapObj = WORLD_MAPS[mapId];
  if (!mapObj) return [];

  const allNpcs = [
    ...(Array.isArray(mapObj.npcs) ? mapObj.npcs : []),
    ...(Array.isArray(mapObj.pokeNpcs) ? mapObj.pokeNpcs : [])
  ];

  const respawnedNames = [];
  allNpcs.forEach(npc => {
    if (!isStandardLegendaryNpc(npc)) return;
    // Only roll if this legendary was already caught/defeated
    if (!isNPCActiveOnMap(npc) && Math.random() < LEGENDARY_RESPAWN_CHANCE) {
      const monId = getCanonicalLegendaryId(npc);
      if (monId && !state.tempRespawnedLegendaries.includes(monId)) {
        state.tempRespawnedLegendaries.push(monId);
        respawnedNames.push(npc.name || monId.toUpperCase());
      }
    }
  });
  return respawnedNames;
}

function clearAreaLegendaryStateOnTransit() {
  state.pendingLegendaryChallengeId = null;
  state.defeatedLegendariesInArea = [];
  state.tempRespawnedLegendaries = [];
}

// Moves every Ultra Beast & Paradox Pokemon in the current map to a fresh random walkable tile on entry
function randomizeRespawningBossLocationsForCurrentMap() {
  const mapObj = getCurrentMap();
  if (mapObj && typeof rollSpecialWeatherForCurrentMap === 'function') {
    rollSpecialWeatherForCurrentMap(mapObj);
  }
  if (!mapObj || !Array.isArray(mapObj.npcs)) return;

  const bossNpcs = mapObj.npcs.filter(npc => isRespawningBossNPC(npc));
  if (bossNpcs.length === 0) return;

  const validCoords = [];
  for (let r = 2; r < MAP_ROWS - 2; r++) {
    for (let c = 2; c < MAP_COLS - 2; c++) {
      if ((c === 13 || c === 14) && (r === 9 || r === 10)) continue;
      if (state.playerWorld && Math.abs(state.playerWorld.gridX - c) <= 1 && Math.abs(state.playerWorld.gridY - r) <= 1) continue;

      const tile = getTileAt(c, r);
      if (tile !== '.' && tile !== 'P' && tile !== 'G' && tile !== 'M' && tile !== '~') continue;

      const occupiedByStaticNpc = mapObj.npcs.some(n => !isRespawningBossNPC(n) && n.x === c && n.y === r);
      const occupiedByPokeNpc = Array.isArray(mapObj.pokeNpcs) && mapObj.pokeNpcs.some(p => p.x === c && p.y === r);
      if (!occupiedByStaticNpc && !occupiedByPokeNpc) {
        validCoords.push({ x: c, y: r });
      }
    }
  }

  bossNpcs.forEach(boss => {
    if (validCoords.length === 0) return;
    const randIdx = Math.floor(Math.random() * validCoords.length);
    const chosen = validCoords.splice(randIdx, 1)[0];
    boss.x = chosen.x;
    boss.y = chosen.y;
  });
}

function isTileBlocked(col, row) {
  if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return true;
  if (typeof isFightingDojoBlockedTile === 'function' && isFightingDojoBlockedTile(col, row)) return true;
  if (typeof isIvoryInstituteBlockedTile === 'function' && isIvoryInstituteBlockedTile(col, row)) return true;
  if (typeof isNonInteractiveMonumentBlockedTile === 'function' && isNonInteractiveMonumentBlockedTile(col, row)) return true;
  if (typeof isTaiwanStallBlockedTile === 'function' && isTaiwanStallBlockedTile(col, row)) return true;
  if (getFloorItemAt(col, row)) return true;

  const tile = getTileAt(col, row);
  if (tile === 'W' && isSurfUnlocked()) {
    // Surfing unlocked: Water tiles are walkable unless occupied by an NPC
  } else if (tile === '~' || tile === 'M') {
    // Sand (~) and Swamp Mud (M) are always walkable encounter terrains
  } else if (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS[tile] !== undefined) {
    if (!OBSTACLE_DEFS[tile].walkable) return true;
  } else if (typeof BLOCKED_TILE_FALLBACK_SET !== 'undefined' && BLOCKED_TILE_FALLBACK_SET.has(tile)) {
    return true;
  } else if (tile === 'e' || tile === '9' || tile === 'x' || tile === 'i' || tile === 'z') {
    return true;
  }

  const mapObj = getCurrentMap();
  if (mapObj.npcs && mapObj.npcs.some(npc => isNPCActiveOnMap(npc) && npc.x === col && npc.y === row)) return true;
  if (mapObj.pokeNpcs && mapObj.pokeNpcs.some(p => isNPCActiveOnMap(p) && p.x === col && p.y === row)) return true;

  return false;
}

let _portalPickerWasOnTile = false;

function getUnlockedPortalDestinations() {
  const hubs = [
    { mapId: 'VILLAGE',      label: 'Beige Village (Chroma Archipelago)', color: 'bg-amber-600' },
    { mapId: 'HONG_KONG',    label: 'Ivory Metro (East Asia)',            region: 'EAST_ASIA',       color: 'bg-rose-700' },
    { mapId: 'UK',           label: 'Royal Wharf (West Europe)',          region: 'WEST_EUROPE',     color: 'bg-emerald-700' },
    { mapId: 'CANADA',       label: 'Maple Boreal (North America)',       region: 'NORTH_AMERICA',   color: 'bg-sky-700' },
    { mapId: 'SOUTH_AFRICA', label: 'Terracotta Mesa (Southern Africa)',  region: 'SOUTHERN_AFRICA', color: 'bg-amber-700' },
    { mapId: 'AUSTRALIA',    label: 'Cinnabar Outback (Oceania)',         region: 'OCEANIA',         color: 'bg-cyan-700' },
    { mapId: 'ECUADOR',      label: 'Chartreuse Haven (South America)',   region: 'SOUTH_AMERICA',   color: 'bg-teal-700' },
    { mapId: 'PARADISE_BAY', label: 'Paradise Bay (Antarctica)',          region: 'ANTARCTICA',      color: 'bg-indigo-700' }
  ];
  return hubs.filter(h => !h.region || isRegionUnlocked(h.region));
}

window.openPortalDestinationModal = function() {
  let modal = document.getElementById('portalDestinationModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'portalDestinationModal';
    modal.className = 'fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 hidden items-center justify-center p-3';
    modal.innerHTML = `
      <div class="w-full max-w-md retro-box p-4 sm:p-5 flex flex-col gap-3 border-4 border-purple-500">
        <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2">
          <div>
            <h2 class="text-xs sm:text-sm font-bold text-purple-950">DIMENSIONAL PORTAL</h2>
            <p class="text-[8px] text-slate-600 mt-0.5">Choose your destination region or cancel to stay here:</p>
          </div>
          <button id="closePortalDestBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
        </div>
        <div id="portalDestList" class="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1"></div>
        <div class="pt-1 border-t border-slate-300 flex justify-end">
          <button id="cancelPortalDestBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[9px] font-bold px-4 py-2">CANCEL</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closePortalModal = () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
    };
    document.getElementById('closePortalDestBtn')?.addEventListener('click', closePortalModal);
    document.getElementById('cancelPortalDestBtn')?.addEventListener('click', closePortalModal);
  }

  const listEl = document.getElementById('portalDestList');
  if (listEl) {
    listEl.innerHTML = '';
    const destinations = getUnlockedPortalDestinations();
    destinations.forEach(dest => {
      const isHere = state.currentMapId === dest.mapId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.disabled = isHere;
      btn.className = `pixel-btn ${isHere ? 'bg-slate-400 text-slate-800 opacity-70 cursor-not-allowed' : dest.color + ' hover:brightness-110 text-white'} p-2.5 text-[9px] sm:text-[10px] font-bold flex items-center justify-between text-left`;
      btn.innerHTML = `<span>${dest.label}</span><span class="text-[8px]">${isHere ? '(HERE)' : 'WARP ▶'}</span>`;
      if (!isHere) {
        btn.addEventListener('click', () => {
          if (typeof sfx !== 'undefined') sfx.heal();
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
          const warpFn = () => {
            clearAreaLegendaryStateOnTransit();
            state.currentMapId = dest.mapId;
            if (typeof rollLegendaryRespawnsForMap === 'function') rollLegendaryRespawnsForMap(state.currentMapId);
            if (typeof placePlayerAndPartnerBelowPortal === 'function') placePlayerAndPartnerBelowPortal();
            else if (typeof teleportPlayerToGrid === 'function') teleportPlayerToGrid(13, 11);
            if (typeof sfx !== 'undefined') sfx.startBGM(state.currentMapId);
            if (typeof updateOverworldHUD === 'function') updateOverworldHUD();
            if (typeof saveGameProgress === 'function') saveGameProgress();
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(`Warped through the Dimensional Portal to ${dest.label}!`, 'DIMENSIONAL PORTAL', dest.label.toUpperCase());
            }
          };
          if (typeof runShutterTransition === 'function') {
            runShutterTransition(`WARPING TO ${dest.label.toUpperCase()}...`, warpFn);
          } else {
            warpFn();
          }
        });
      }
      listEl.appendChild(btn);
    });
  }

  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined') sfx.blip();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function isPortalTileOnCurrentMap(col, row) {
  if (!state) return false;
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY']);
  if (!portalHubs.has(state.currentMapId)) {
    _portalPickerWasOnTile = false;
    return false;
  }
  if (state.currentMapId === 'VILLAGE' && !isPortalUnlocked()) {
    _portalPickerWasOnTile = false;
    return false;
  }
  const onPortal = (col === 13 || col === 14) && (row === 9 || row === 10);
  if (onPortal && state.playerWorld && !state.playerWorld.isStepping && state.playerWorld.gridX === col && state.playerWorld.gridY === row) {
    if (!_portalPickerWasOnTile && !state.busy) {
      _portalPickerWasOnTile = true;
      window.openPortalDestinationModal();
    }
    return false; // Prevent old instant auto-warp so player can pick or cancel
  }
  if (!onPortal && state.playerWorld && state.playerWorld.gridX === col && state.playerWorld.gridY === row) {
    _portalPickerWasOnTile = false;
  }
  return onPortal;
}

function drawPortalOnCanvas(ctx, animTick) {
  if (!state) return;
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY']);
  const showPortal = portalHubs.has(state.currentMapId) && !(state.currentMapId === 'VILLAGE' && !isPortalUnlocked());

  if (showPortal) {
    const px = 13 * TILE_SIZE;
    const py = 9 * TILE_SIZE;
    const size = TILE_SIZE * 2;
    const pulse = Math.sin(animTick / 180) * 3;

    ctx.save();
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(px + 2, py + 2, size - 4, size - 4);

    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 3;
    ctx.strokeRect(px + 4, py + 4, size - 8, size - 8);

    ctx.fillStyle = '#7e22ce';
    ctx.fillRect(px + 8, py + 8, size - 16, size - 16);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(px + 14 - pulse, py + 14 - pulse, size - 28 + pulse * 2, size - 28 + pulse * 2);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(px + 24, py + 24, size - 48, size - 48);

    ctx.restore();
  }

  if (typeof drawSpecialWeatherOverlayOnCanvas === 'function') {
    drawSpecialWeatherOverlayOnCanvas(ctx, animTick);
  }
}

function getAreaCompletionStatus(mapObj) {
  if (!mapObj || !state || !Array.isArray(state.dex)) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }

  const caughtIds = new Set(state.dex.map(p => (p.id || '').toLowerCase()));
  const nonLegendaries = new Set();
  const legendaries = new Set();

  if (Array.isArray(mapObj.encounters)) {
    mapObj.encounters.forEach(id => {
      const clean = (id || '').toLowerCase();
      if (!clean || isHatchOnlyBabyId(clean)) return;
      if (isLegendarySpeciesId(clean)) legendaries.add(clean);
      else nonLegendaries.add(clean);
    });
  }
  if (Array.isArray(mapObj.waterEncounters)) {
    mapObj.waterEncounters.forEach(id => {
      const clean = (id || '').toLowerCase();
      if (!clean || isHatchOnlyBabyId(clean)) return;
      if (isLegendarySpeciesId(clean)) legendaries.add(clean);
      else nonLegendaries.add(clean);
    });
  }
  if (Array.isArray(mapObj.npcs)) {
    mapObj.npcs.forEach(npc => {
      if (npc.isMonster || npc.monsterId) {
        const monId = getCanonicalLegendaryId(npc);
        if (!monId || isHatchOnlyBabyId(monId)) return;
        const isLeg = Boolean(npc.isLegendary || npc.isUltraBeast || npc.isParadox || isLegendarySpeciesId(monId));
        if (isLeg) legendaries.add(monId);
        else nonLegendaries.add(monId);
      }
    });
  }
  if (Array.isArray(mapObj.pokeNpcs)) {
    mapObj.pokeNpcs.forEach(p => {
      const monId = getCanonicalLegendaryId(p);
      if (!monId || isHatchOnlyBabyId(monId)) return;
      const isLeg = Boolean(p.isLegendary || p.isUltraBeast || p.isParadox || isLegendarySpeciesId(monId));
      if (isLeg) legendaries.add(monId);
      else nonLegendaries.add(monId);
    });
  }

  const allIds = new Set([...nonLegendaries, ...legendaries]);
  if (allIds.size === 0) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }

  const caughtCount = [...allIds].filter(id => caughtIds.has(id)).length;
  const allCaught = caughtCount === allIds.size;
  const allNonLegCaught = nonLegendaries.size > 0 && [...nonLegendaries].every(id => caughtIds.has(id));

  if (allCaught) {
    return {
      tier: 'GOLD',
      html: ' <span class="text-amber-400 font-bold drop-shadow-[1px_1px_0_#000]" title="All Pokemon in this area caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  if (allNonLegCaught) {
    return {
      tier: 'SILVER',
      html: ' <span class="text-slate-300 font-bold drop-shadow-[1px_1px_0_#000]" title="All non-legendary Pokemon in this area caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  return {
    tier: 'NONE',
    html: '',
    caught: caughtCount,
    total: allIds.size
  };
}

window.getAreaCompletionStatus = getAreaCompletionStatus;

function getWorldCompletionStatus() {
  if (typeof WORLD_MAPS === 'undefined' || !state || !Array.isArray(state.dex)) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }

  const caughtIds = new Set(state.dex.map(p => (p.id || '').toLowerCase()));
  const nonLegendaries = new Set();
  const legendaries = new Set();

  Object.values(WORLD_MAPS).forEach(mapObj => {
    if (!mapObj) return;
    if (Array.isArray(mapObj.encounters)) {
      mapObj.encounters.forEach(id => {
        const clean = (id || '').toLowerCase();
        if (!clean || isHatchOnlyBabyId(clean)) return;
        if (isLegendarySpeciesId(clean)) legendaries.add(clean);
        else nonLegendaries.add(clean);
      });
    }
    if (Array.isArray(mapObj.waterEncounters)) {
      mapObj.waterEncounters.forEach(id => {
        const clean = (id || '').toLowerCase();
        if (!clean || isHatchOnlyBabyId(clean)) return;
        if (isLegendarySpeciesId(clean)) legendaries.add(clean);
        else nonLegendaries.add(clean);
      });
    }
    if (Array.isArray(mapObj.npcs)) {
      mapObj.npcs.forEach(npc => {
        if (npc.isMonster || npc.monsterId) {
          const monId = getCanonicalLegendaryId(npc);
          if (!monId || isHatchOnlyBabyId(monId)) return;
          const isLeg = Boolean(npc.isLegendary || npc.isUltraBeast || npc.isParadox || isLegendarySpeciesId(monId));
          if (isLeg) legendaries.add(monId);
          else nonLegendaries.add(monId);
        }
      });
    }
    if (Array.isArray(mapObj.pokeNpcs)) {
      mapObj.pokeNpcs.forEach(p => {
        const monId = getCanonicalLegendaryId(p);
        if (!monId || isHatchOnlyBabyId(monId)) return;
        const isLeg = Boolean(p.isLegendary || p.isUltraBeast || p.isParadox || isLegendarySpeciesId(monId));
        if (isLeg) legendaries.add(monId);
        else nonLegendaries.add(monId);
      });
    }
  });

  const allIds = new Set([...nonLegendaries, ...legendaries]);
  if (allIds.size === 0) return { tier: 'NONE', html: '', caught: 0, total: 0 };

  const caughtCount = [...allIds].filter(id => caughtIds.has(id)).length;
  const allCaught = caughtCount === allIds.size;
  const allNonLegCaught = nonLegendaries.size > 0 && [...nonLegendaries].every(id => caughtIds.has(id));

  if (allCaught) {
    return {
      tier: 'GOLD',
      html: ' <span class="text-amber-400 font-bold drop-shadow-[1px_1px_0_#000]" title="Whole world completed! All Pokemon caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  if (allNonLegCaught) {
    return {
      tier: 'SILVER',
      html: ' <span class="text-slate-300 font-bold drop-shadow-[1px_1px_0_#000]" title="All non-legendary Pokemon across the world caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  return { tier: 'NONE', html: '', caught: caughtCount, total: allIds.size };
}

window.getWorldCompletionStatus = getWorldCompletionStatus;

function isAreaPokedexComplete(mapObj) {
  return getAreaCompletionStatus(mapObj).tier === 'GOLD';
}

/********************************************************************
 * SPECIAL REGIONAL WEATHER SYSTEM (20% CHANCE PER MAP ENTRY)
 * - 8-Bit 16x16 Weather Logos (Zero Emojis)
 * - Overworld Canvas Weather Particle & Tint Animations
 * - Location Name + 8-Bit Weather Logo Banner (Fades Left after 5s)
 ********************************************************************/
const SPECIAL_WEATHER_CHANCE = 0.2; // 1/5 (20%) chance

const WEATHER_META = {
  NORMAL: {
    label: 'NORMAL',
    accent: '#94a3b8',
    palette: { s: '#7dd3fc', c: '#f8fafc', l: '#e2e8f0', y: '#fde047' },
    grid: [
      "................",
      ".........yy.....",
      "........yyyy....",
      "........yyyy....",
      ".....ccccyy.....",
      "...ccccccccc....",
      "..ccccccccccc...",
      ".ccccccccccccc..",
      ".cclllllllllcc..",
      "..lllllllllll...",
      "................",
      "...ssss..ssss...",
      "......ssss......",
      "................",
      "................",
      "................"
    ]
  },
  SUNNY: {
    label: 'SUNNY',
    accent: '#f59e0b',
    palette: { y: '#facc15', o: '#f97316', w: '#fef08a' },
    grid: [
      ".......yy.......",
      "..y....yy....y..",
      "...y........y...",
      ".....yyyyyy.....",
      "....yywwwwyy....",
      "...yywwwwwwyy...",
      ".y.ywwyyyywwy.y.",
      "yy.ywwyyyywwy.yy",
      "...ywwyyyywwy...",
      "....yywwwwyy....",
      ".....yyyyyy.....",
      "...o........o...",
      "..o....oo....o..",
      ".......oo.......",
      "................",
      "................"
    ]
  },
  SANDSTORM: {
    label: 'SANDSTORM',
    accent: '#d97706',
    palette: { s: '#fbbf24', d: '#b45309', l: '#fde68a' },
    grid: [
      "................",
      "....llllllll....",
      "..llssssssssll..",
      ".lssddddddddssl.",
      "..dd........dd..",
      "....ssssssss....",
      "..ssllllllllss..",
      ".sll........dds.",
      "....dddddddd....",
      "..ddssssssssdd..",
      ".dss........lld.",
      "....llllllll....",
      "......ssss......",
      "................",
      "................",
      "................"
    ]
  },
  RAINY: {
    label: 'RAINY',
    accent: '#0284c7',
    palette: { c: '#cbd5e1', g: '#64748b', b: '#38bdf8', d: '#0284c7' },
    grid: [
      "................",
      ".....cccccc.....",
      "...cccccccccc...",
      "..cccccccccccc..",
      "..ccggggggggcc..",
      "...gggggggggg...",
      "................",
      "...b....b....b..",
      "..bd...bd...bd..",
      "..d....d....d...",
      ".....b....b.....",
      "....bd...bd.....",
      "....d....d......",
      "..b....b....b...",
      ".bd...bd...bd...",
      "................"
    ]
  },
  SNOWY: {
    label: 'SNOWY',
    accent: '#38bdf8',
    palette: { w: '#ffffff', c: '#bae6fd', b: '#38bdf8' },
    grid: [
      ".......ww.......",
      "......cwwc......",
      "..w....ww....w..",
      "...w..cwwc..w...",
      "....w..ww..w....",
      "..c..wwwwww..c..",
      ".cwwwwbbbbwwwwc.",
      "wwwwwwbbbbwwwwww",
      ".cwwwwbbbbwwwwc.",
      "..c..wwwwww..c..",
      "....w..ww..w....",
      "...w..cwwc..w...",
      "..w....ww....w..",
      "......cwwc......",
      ".......ww.......",
      "................"
    ]
  },
  THUNDERSTORM_ELECTRIC: {
    label: 'THUNDERSTORM',
    accent: '#eab308',
    palette: { g: '#475569', d: '#1e293b', y: '#facc15', w: '#fef9c3' },
    grid: [
      ".....gggggg.....",
      "...gggggggggg...",
      "..ggddddddddgg..",
      "..dddddddddddd..",
      "......yyyy......",
      ".....yywwy......",
      "....yywwy.......",
      "...yyyyyyyyy....",
      ".......yywwy....",
      "......yywwy.....",
      ".....yywwy......",
      "....yywwy.......",
      "...yyyyy........",
      "..yyy...........",
      "................",
      "................"
    ]
  },
  CLEAR_SKY_GRASSY: {
    label: 'GRASSY TERRAIN',
    accent: '#22c55e',
    palette: { g: '#22c55e', d: '#15803d', l: '#86efac', y: '#fef08a' },
    grid: [
      ".........y......",
      "........yyy.....",
      ".........y......",
      "......gggggg....",
      "....ggllllgggg..",
      "...ggllggggddgg.",
      "..gglgggggdddg..",
      "..ggggggddddgg..",
      "..ggggdddddgg...",
      "...ggddddggg....",
      "...ddgggg.......",
      "..dd............",
      ".dd....y........",
      "......yyy.......",
      ".......y........",
      "................"
    ]
  },
  CLOUDY_PSYCHIC: {
    label: 'PSYCHIC TERRAIN',
    accent: '#ec4899',
    palette: { p: '#c084fc', m: '#ec4899', w: '#fdf4ff', d: '#7e22ce' },
    grid: [
      "................",
      ".....pppppp.....",
      "...ppmmmmmmpp...",
      "..pmmwwwwwwmmp..",
      ".pmwwppppppwwmp.",
      ".pmwppddddppwmp.",
      ".pmwpddwwddpwmp.",
      ".pmwpddwwddpwmp.",
      ".pmwppddddppwmp.",
      ".pmwwppppppwwmp.",
      "..pmmwwwwwwmmp..",
      "...ppmmmmmmpp...",
      ".....pppppp.....",
      "................",
      "................",
      "................"
    ]
  },
  FOGGY_MISTY: {
    label: 'MISTY TERRAIN',
    accent: '#a855f7',
    palette: { w: '#f8fafc', l: '#e9d5ff', p: '#c084fc', m: '#f472b6' },
    grid: [
      "................",
      "....wwwwwwww....",
      "..wwllllllllww..",
      "................",
      ".llllllllllllll.",
      "...pppppppppp...",
      "................",
      "....mmmmmmmm....",
      "..mmwwwwwwwwmm..",
      "................",
      ".pppppppppppppp.",
      "...llllllllll...",
      "................",
      ".....wwwwww.....",
      "................",
      "................"
    ]
  }
};

let _locationBannerHideTimer = null;
let _lastBannerMapId = null;

function getOverworldWeatherBiomeType(mapObj) {
  if (!mapObj) return 'NONE';
  if (typeof getMapBiomeType === 'function') {
    return getMapBiomeType(mapObj);
  }
  const mapId = String(mapObj.id || (typeof state !== 'undefined' ? state.currentMapId : '') || '').toUpperCase();
  const region = String(mapObj.region || '').toUpperCase();
  const gridStr = Array.isArray(mapObj.rows) ? mapObj.rows.join('') : '';
  const isAntarctica = region === 'ANTARCTICA' ||
    (typeof ANTARCTICA_MAP_IDS !== 'undefined' && ANTARCTICA_MAP_IDS.has(mapId));

  if (mapId === 'VILLAGE') return 'NONE';

  if (isAntarctica) {
    if (/EREBUS|VOLCANO/.test(mapId)) return 'SUNNY';
    if (/DRAKE/.test(mapId)) return 'RAINY';
    if (/WEDDELL/.test(mapId)) return 'FOGGY_MISTY';
    if (/VOSTOK/.test(mapId)) return 'CLOUDY_PSYCHIC';
    if (/MCMURDO|STATION|BASE/.test(mapId)) return 'THUNDERSTORM_ELECTRIC';
    return 'SNOWY';
  }

  // Check all explicit map IDs first so tile fallbacks (like water W or sand ~) never override them
  if (/VOLCANO|CALDERA|VANUATU|SAVANNA|SPAIN|MEXICO|CUBA|JAMAICA|DOMINICAN_REPUBLIC/.test(mapId)) return 'SUNNY';
  if (/DESERT|BADLANDS|NAMIBIA|AUSTRALIA|CHILE|MONGOLIA|SOUTH_AFRICA/.test(mapId)) return 'SANDSTORM';
  if (/COAST|ABYSS|OCEAN|REEF|PORTUGAL|BAHAMAS|MOZAMBIQUE|ZAMBIA|TUVALU|SAMOA|FIJI|TONGA|SOLOMON|ECUADOR|URUGUAY/.test(mapId)) return 'RAINY';
  if (/CLIFF|TUNDRA|TAIGA|CANADA|LESOTHO|NEW_ZEALAND|BOLIVIA|ARGENTINA/.test(mapId)) return 'SNOWY';
  if (/TOWN|ZONE|HONG_KONG|NORTH_KOREA|BELGIUM|GERMANY|USA|SOUTH_KOREA|MACAU/.test(mapId)) return 'THUNDERSTORM_ELECTRIC';
  if (/FOREST|PINES|JUNGLE|WOODS|SWAMP|IRELAND|NETHERLANDS|BOTSWANA|ESWATINI|PARAGUAY|TAIWAN|UK|FRANCE/.test(mapId)) return 'CLEAR_SKY_GRASSY';
  if (/CAVE|SHRUBLAND|DISTRICT|PERU|HAITI/.test(mapId)) return 'CLOUDY_PSYCHIC';
  if (/MOUNTAIN|LAKE|GEYSER|CHINA|ZIMBABWE|JAPAN/.test(mapId)) return 'FOGGY_MISTY';

  // Tile-based fallback only if no explicit map ID matched
  if (/[~]/.test(gridStr)) return 'SANDSTORM';
  if (/[W9]/.test(gridStr)) return 'RAINY';
  if (/I/.test(gridStr)) return 'SNOWY';
  if (/L/.test(gridStr)) return 'CLEAR_SKY_GRASSY';

  return 'NONE';
}

function rollSpecialWeatherForCurrentMap(mapObj) {
  if (typeof state === 'undefined') return null;
  if (!mapObj) {
    state.activeSpecialWeather = null;
    return null;
  }
  const biomeType = getOverworldWeatherBiomeType(mapObj);
  if (!biomeType || biomeType === 'NONE' || !WEATHER_META[biomeType]) {
    state.activeSpecialWeather = null;
  } else {
    state.activeSpecialWeather = (Math.random() < SPECIAL_WEATHER_CHANCE) ? biomeType : null;
  }
  showLocationBannerWithWeather(mapObj, state.activeSpecialWeather, true);
  return state.activeSpecialWeather;
}

function renderWeatherLogoCanvas(weatherKey, size = 18) {
  const key = (weatherKey && WEATHER_META[weatherKey]) ? weatherKey : 'NORMAL';
  const meta = WEATHER_META[key];
  if (!meta) return null;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  cvs.style.width = `${size}px`;
  cvs.style.height = `${size}px`;
  cvs.style.imageRendering = 'pixelated';
  cvs.style.display = 'inline-block';
  cvs.style.flexShrink = '0';

  const ctx = cvs.getContext('2d');
  const scale = size / 16;
  for (let r = 0; r < 16; r++) {
    const row = meta.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && meta.palette[ch]) {
        ctx.fillStyle = meta.palette[ch];
        ctx.fillRect(Math.floor(c * scale), Math.floor(r * scale), Math.ceil(scale), Math.ceil(scale));
      }
    }
  }
  return cvs;
}

function findExistingLocationLabelElement(areaName) {
  if (typeof document === 'undefined') return null;

  const knownIds = [
    'overworldAreaName',
    'overworldMapName',
    'overworldLocationName',
    'hudAreaName',
    'areaNameText',
    'mapNameText',
    'currentAreaName',
    'locationName'
  ];
  for (const id of knownIds) {
    const el = document.getElementById(id);
    if (el) return el;
  }

  if (!areaName) return null;
  const target = areaName.toLowerCase();
  const candidates = document.querySelectorAll('h1, h2, h3, span, div, p');
  for (const el of candidates) {
    if (el.id === 'overworldWeatherLogo' || el.closest('#worldMapModal') || el.closest('#overworldDexModal')) continue;
    const rawText = (el.textContent || '').replace(/\*/g, '').trim().toLowerCase();
    if (!rawText) continue;
    if (rawText === target || rawText === `${target} *` || (rawText.startsWith(target) && rawText.length <= target.length + 12)) {
      const childMatch = Array.from(el.children).some(ch => {
        const ct = (ch.textContent || '').replace(/\*/g, '').trim().toLowerCase();
        return ct === target || ct.startsWith(target);
      });
      if (!childMatch) return el;
    }
  }
  return null;
}

function getWholeLocationLabelContainer(labelEl) {
  if (!labelEl) return null;
  // Climb to the enclosing pill/badge/box container if it only wraps the location label
  let cur = labelEl;
  for (let i = 0; i < 2; i++) {
    const parent = cur.parentElement;
    if (!parent || parent === document.body || parent.id === 'overworldView') break;
    const tag = parent.tagName;
    if (tag === 'HEADER' || tag === 'MAIN' || tag === 'SECTION') break;
    // Stop if parent holds other HUD controls like buttons or inputs
    if (parent.querySelector('button, input, canvas:not(#overworldWeatherLogo)')) break;
    cur = parent;
  }
  return cur;
}

function showLocationBannerWithWeather(mapObj, weatherKey, forceResetTimer = false) {
  if (typeof document === 'undefined' || !mapObj) return;

  // Remove any previously injected extra banner if present
  const extraBanner = document.getElementById('overworldLocationBanner');
  if (extraBanner) extraBanner.remove();

  const areaName = (mapObj.name || mapObj.id || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const labelEl = findExistingLocationLabelElement(areaName);
  if (!labelEl) return;

  const wholeLabel = getWholeLocationLabelContainer(labelEl) || labelEl;

  // Remove any old weather logo before re-attaching
  const oldLogo = document.getElementById('overworldWeatherLogo');
  if (oldLogo) oldLogo.remove();

  // Always attach an 8-bit weather logo (special weather or NORMAL)
  const effectiveKey = (weatherKey && WEATHER_META[weatherKey]) ? weatherKey : 'NORMAL';
  const meta = WEATHER_META[effectiveKey];
  const logoCanvas = renderWeatherLogoCanvas(effectiveKey, 16);
  if (logoCanvas) {
    logoCanvas.id = 'overworldWeatherLogo';
    logoCanvas.title = meta ? meta.label : 'NORMAL';
    logoCanvas.style.marginLeft = '6px';
    logoCanvas.style.verticalAlign = 'middle';
    labelEl.appendChild(logoCanvas);
  }

  const mapKey = String(mapObj.id || areaName);
  const isNewMap = forceResetTimer || _lastBannerMapId !== mapKey;
  _lastBannerMapId = mapKey;

  if (isNewMap) {
    wholeLabel.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    wholeLabel.style.opacity = '1';
    wholeLabel.style.transform = 'translateX(0px)';
    wholeLabel.style.visibility = 'visible';

    if (_locationBannerHideTimer) {
      clearTimeout(_locationBannerHideTimer);
    }
    // Slide and fade the whole location label away to the left after 5 seconds
    _locationBannerHideTimer = setTimeout(() => {
      wholeLabel.style.opacity = '0';
      wholeLabel.style.transform = 'translateX(-120%)';
    }, 5000);
  }
}

// Keep the 8-bit weather logo attached after updateOverworldHUD() refreshes the existing location label
(function attachWeatherHudHook() {
  if (typeof window === 'undefined' || window._weatherHudHookInstalled) return;
  window._weatherHudHookInstalled = true;

  const install = () => {
    if (typeof window.updateOverworldHUD === 'function' && !window.updateOverworldHUD._weatherWrapped) {
      const origHud = window.updateOverworldHUD;
      const wrappedHud = function (...args) {
        const res = origHud.apply(this, args);
        if (typeof getCurrentMap === 'function' && typeof state !== 'undefined') {
          const mapObj = getCurrentMap();
          if (mapObj) {
            showLocationBannerWithWeather(mapObj, state.activeSpecialWeather || null, false);
          }
        }
        return res;
      };
      wrappedHud._weatherWrapped = true;
      window.updateOverworldHUD = wrappedHud;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
  window.addEventListener('load', install);
})();

function drawSpecialWeatherOverlayOnCanvas(ctx, animTick) {
  if (typeof state === 'undefined' || !state.activeSpecialWeather) return;
  const wType = state.activeSpecialWeather;
  const mapW = (typeof MAP_COLS !== 'undefined' && typeof TILE_SIZE !== 'undefined') ? (MAP_COLS * TILE_SIZE) : 896;
  const mapH = (typeof MAP_ROWS !== 'undefined' && typeof TILE_SIZE !== 'undefined') ? (MAP_ROWS * TILE_SIZE) : 640;

  ctx.save();
  // Reset any camera translation/zoom so the weather overlay covers 100% of the canvas edge-to-edge
  if (typeof ctx.setTransform === 'function' && ctx.canvas) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  const W = (ctx.canvas && ctx.canvas.width) ? ctx.canvas.width : mapW;
  const H = (ctx.canvas && ctx.canvas.height) ? ctx.canvas.height : mapH;

  if (wType === 'SUNNY') {
    const pulse = 0.12 + Math.sin(animTick / 450) * 0.04;
    ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) {
      const px = Math.floor(((i * 97 + animTick * 0.02) % W));
      const py = Math.floor(((i * 53 - animTick * 0.03) % H + H) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.75)' : 'rgba(251, 146, 60, 0.65)';
      ctx.fillRect(px, py, 3, 3);
    }
  } else if (wType === 'SANDSTORM') {
    ctx.fillStyle = 'rgba(180, 83, 9, 0.18)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 52; i++) {
      const speed = 0.28 + (i % 4) * 0.07;
      const px = Math.floor(((i * 67 + animTick * speed) % (W + 32)) - 16);
      const py = Math.floor(((i * 41 + Math.sin(animTick / 260 + i) * 14) % H + H) % H);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 230, 138, 0.7)' : 'rgba(217, 119, 6, 0.65)';
      ctx.fillRect(px, py, 6 + (i % 3) * 3, 2);
    }
  } else if (wType === 'RAINY') {
    ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.78)';
    for (let i = 0; i < 60; i++) {
      const px = Math.floor(((i * 59 - animTick * 0.12) % W + W) % W);
      const py = Math.floor(((i * 37 + animTick * 0.42) % H));
      ctx.fillRect(px, py, 2, 7);
    }
  } else if (wType === 'SNOWY') {
    ctx.fillStyle = 'rgba(186, 230, 253, 0.12)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 50; i++) {
      const drift = Math.sin(animTick / 420 + i) * 12;
      const px = Math.floor(((i * 71 + drift) % W + W) % W);
      const py = Math.floor(((i * 43 + animTick * 0.08) % H));
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(186, 230, 253, 0.85)';
      ctx.fillRect(px, py, 3, 3);
    }
  } else if (wType === 'THUNDERSTORM_ELECTRIC') {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.fillRect(0, 0, W, H);
    // Rain streaks
    ctx.fillStyle = 'rgba(147, 197, 253, 0.65)';
    for (let i = 0; i < 48; i++) {
      const px = Math.floor(((i * 61 - animTick * 0.18) % W + W) % W);
      const py = Math.floor(((i * 29 + animTick * 0.48) % H));
      ctx.fillRect(px, py, 2, 8);
    }
    // Electric terrain sparks
    for (let i = 0; i < 16; i++) {
      if (Math.floor(animTick / 120 + i) % 3 !== 0) continue;
      const px = Math.floor((i * 83 + animTick * 0.05) % W);
      const py = Math.floor((i * 57) % H);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(px, py, 4, 2);
      ctx.fillRect(px + 2, py + 2, 4, 2);
    }
    // Periodic brief lightning flash
    const flashPhase = animTick % 4200;
    if (flashPhase < 90 || (flashPhase > 150 && flashPhase < 210)) {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.32)';
      ctx.fillRect(0, 0, W, H);
    }
  } else if (wType === 'CLEAR_SKY_GRASSY') {
    ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 28; i++) {
      const sway = Math.sin(animTick / 360 + i) * 16;
      const px = Math.floor(((i * 79 + animTick * 0.05 + sway) % W + W) % W);
      const py = Math.floor(((i * 47 + animTick * 0.04) % H));
      ctx.fillStyle = i % 3 === 0 ? '#86efac' : (i % 3 === 1 ? '#22c55e' : '#fef08a');
      ctx.fillRect(px, py, 4, 2);
      ctx.fillRect(px + 1, py + 2, 2, 2);
    }
  } else if (wType === 'CLOUDY_PSYCHIC') {
    const pulse = 0.14 + Math.sin(animTick / 520) * 0.04;
    ctx.fillStyle = `rgba(192, 132, 252, ${pulse.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 24; i++) {
      const px = Math.floor(((i * 89 + Math.sin(animTick / 480 + i) * 18) % W + W) % W);
      const py = Math.floor(((i * 61 - animTick * 0.04) % H + H) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(236, 72, 153, 0.72)' : 'rgba(243, 232, 255, 0.75)';
      ctx.fillRect(px, py, 4, 4);
    }
  } else if (wType === 'FOGGY_MISTY') {
    ctx.fillStyle = 'rgba(233, 213, 255, 0.20)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) {
      const bandX = Math.floor(((animTick * 0.03 * (i % 2 === 0 ? 1 : -1) + i * 140) % (W + 180) + (W + 180)) % (W + 180) - 180);
      const bandY = Math.floor((i * (H / 6)) + 8);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(248, 250, 252, 0.22)' : 'rgba(216, 180, 254, 0.20)';
      ctx.fillRect(bandX, bandY, 180, 26);
    }
  }
  ctx.restore();
}