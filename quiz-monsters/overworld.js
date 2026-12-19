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
  const tier = REGION_PORTAL_TIERS.find(r => r.id === regionMode);
  return tier ? tier.requiredDex : 50;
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
  return Boolean(state && Array.isArray(state.dex) && state.dex.length >= 80);
}

function getRegionOfMapId(mapId) {
  if (EAST_ASIA_MAP_IDS.has(mapId)) return 'EAST_ASIA';
  if (WEST_EUROPE_MAP_IDS.has(mapId)) return 'WEST_EUROPE';
  if (NORTH_AMERICA_MAP_IDS.has(mapId)) return 'NORTH_AMERICA';
  if (SOUTHERN_AFRICA_MAP_IDS.has(mapId)) return 'SOUTHERN_AFRICA';
  if (OCEANIA_MAP_IDS.has(mapId)) return 'OCEANIA';
  if (SOUTH_AMERICA_MAP_IDS.has(mapId)) return 'SOUTH_AMERICA';
  if (ANTARCTICA_MAP_IDS.has(mapId)) return 'ANTARCTICA';
  if (typeof WEST_ASIA_MAP_IDS !== 'undefined' && WEST_ASIA_MAP_IDS.has(mapId)) return 'WEST_ASIA';
  if (typeof NORTH_EUROPE_MAP_IDS !== 'undefined' && NORTH_EUROPE_MAP_IDS.has(mapId)) return 'NORTH_EUROPE';
  if (typeof MEDITERRANEAN_MAP_IDS !== 'undefined' && MEDITERRANEAN_MAP_IDS.has(mapId)) return 'MEDITERRANEAN';
  if (typeof SOUTH_ASIA_MAP_IDS !== 'undefined' && SOUTH_ASIA_MAP_IDS.has(mapId)) return 'SOUTH_ASIA';
  return 'HABITAT';
}

function getNextUnlockedPortalHub(currentMapId) {
  if (typeof registerMediterraneanRegion === 'function') registerMediterraneanRegion();
  const hubs = ['VILLAGE'];
  if (isRegionUnlocked('EAST_ASIA')) hubs.push('HONG_KONG');
  if (isRegionUnlocked('WEST_EUROPE')) hubs.push('UK');
  if (isRegionUnlocked('NORTH_AMERICA')) hubs.push('CANADA');
  if (isRegionUnlocked('SOUTHERN_AFRICA')) hubs.push('SOUTH_AFRICA');
  if (isRegionUnlocked('OCEANIA')) hubs.push('AUSTRALIA');
  if (isRegionUnlocked('SOUTH_AMERICA')) hubs.push('ECUADOR');
  if (isRegionUnlocked('ANTARCTICA')) hubs.push('PARADISE_BAY');
  if (isRegionUnlocked('WEST_ASIA')) hubs.push('UAE');
  if (isRegionUnlocked('NORTH_EUROPE')) hubs.push('DENMARK');
  if (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS.ITALY) hubs.push('ITALY');
  if (isRegionUnlocked('SOUTH_ASIA') && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS.INDIA) hubs.push('INDIA');
  const idx = hubs.indexOf(currentMapId);
  if (idx === -1) return 'VILLAGE';
  return hubs[(idx + 1) % hubs.length];
}

function injectSandPatchesIntoDesertyMaps() {
  if (typeof WORLD_MAPS === 'undefined') return;
  const desertyIds = ['DESERT', 'BADLANDS', 'MONGOLIA', 'SPAIN', 'MEXICO', 'NAMIBIA', 'AUSTRALIA', 'CHILE', 'JORDAN', 'SAUDI_ARABIA', 'QATAR', 'KUWAIT', 'UAE'];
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

function checkColosseumTrigger(col, row) {
  if (!window.state || state.currentMapId !== 'ITALY' || state.busy) return;
  if (getTileAt(col, row) === 'C' && typeof window.openColosseumShowdown === 'function') {
    state.busy = true;
    window.openColosseumShowdown();
  }
}
function getTileAt(col, row) {
  const mapObj = getCurrentMap();
  if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return 'T';
  return mapObj.rows[row].charAt(col) || 'T';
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

function getTileElevation(tile) {
  if (tile === '▀') return 1;
  if (tile === '≡' || tile === '║') return 'STAIR';
  return 0;
}

function isElevationTransitionBlocked(fromCol, fromRow, toCol, toRow) {
  const fromTile = getTileAt(fromCol, fromRow);
  const toTile = getTileAt(toCol, toRow);
  const fromE = getTileElevation(fromTile);
  const toE = getTileElevation(toTile);
  const dx = toCol - fromCol;
  const dy = toRow - fromRow;

  // Cannot step directly between Ground (0) and Elevated Terrace (1) without stairs
  if ((fromE === 0 && toE === 1) || (fromE === 1 && toE === 0)) return true;

  // Enforce directional stair railings:
  // Vertical stairs ('≡') connect North/South; Horizontal stairs ('║') connect East/West
  if (toTile === '≡' && fromTile !== '≡' && dx !== 0) return true;
  if (toTile === '║' && fromTile !== '║' && dy !== 0) return true;
  if (fromTile === '≡' && toTile !== '≡' && dx !== 0) return true;
  if (fromTile === '║' && toTile !== '║' && dy !== 0) return true;

  return false;
}

function drawElevatedTerraceShadows(ctx) {
  const mapObj = getCurrentMap();
  if (!mapObj || !Array.isArray(mapObj.rows)) return;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  for (let r = 0; r < MAP_ROWS; r++) {
    const rowStr = mapObj.rows[r] || '';
    for (let c = 0; c < MAP_COLS; c++) {
      if (rowStr.charAt(c) !== '▀') continue;
      const below = (r + 1 < MAP_ROWS) ? (mapObj.rows[r + 1] || '').charAt(c) : '';
      if (below !== '▀' && below !== '≡') {
        ctx.fillRect(c * ts, (r + 1) * ts, ts, 6);
      }
      const right = (c + 1 < MAP_COLS) ? rowStr.charAt(c + 1) : '';
      if (right !== '▀' && right !== '║') {
        ctx.fillRect((c + 1) * ts, r * ts + 2, 4, ts - 2);
      }
    }
  }
  ctx.restore();
}

function isTileBlocked(col, row) {
  if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return true;
  if (typeof isFightingDojoBlockedTile === 'function' && isFightingDojoBlockedTile(col, row)) return true;
  if (typeof isIvoryInstituteBlockedTile === 'function' && isIvoryInstituteBlockedTile(col, row)) return true;
  if (typeof isNonInteractiveMonumentBlockedTile === 'function' && isNonInteractiveMonumentBlockedTile(col, row)) return true;
  if (typeof isTaiwanStallBlockedTile === 'function' && isTaiwanStallBlockedTile(col, row)) return true;
  if (typeof isChristmasTreeBlockedTile === 'function' && isChristmasTreeBlockedTile(col, row)) return true;
  if (typeof isBurjKhalifaBlockedTile === 'function' && isBurjKhalifaBlockedTile(col, row)) return true;
  if (typeof isFishingYachtBlockedTile === 'function' && isFishingYachtBlockedTile(col, row)) return true;
  if (typeof isColosseumBlockedTile === 'function' && isColosseumBlockedTile(col, row)) return true;
  if (typeof isTajMahalBlockedTile === 'function' && isTajMahalBlockedTile(col, row)) return true;
  if (getFloorItemAt(col, row)) return true;

  if (typeof state !== 'undefined' && state && state.playerWorld) {
    const pw = state.playerWorld;
    if (Math.abs(col - pw.gridX) + Math.abs(row - pw.gridY) === 1) {
      if (isElevationTransitionBlocked(pw.gridX, pw.gridY, col, row)) return true;
    }
  }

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
    { mapId: 'VILLAGE',      label: 'Beige Village (Chroma Archipelago)', color: 'bg-violet-700' },
    { mapId: 'HONG_KONG',    label: 'Ivory Metro (East Asia)',            region: 'EAST_ASIA',       color: 'bg-rose-700' },
    { mapId: 'UAE',          label: 'Champagne Spire (West Asia)',        region: 'WEST_ASIA',       color: 'bg-orange-600' },
    { mapId: 'UK',           label: 'Royal Wharf (West Europe)',          region: 'WEST_EUROPE',     color: 'bg-emerald-700' },
    { mapId: 'DENMARK',      label: 'Coral Pier (North Europe)',          region: 'NORTH_EUROPE',    color: 'bg-blue-700' },
    { mapId: 'CANADA',       label: 'Maple Boreal (North America)',       region: 'NORTH_AMERICA',   color: 'bg-red-700' },
    { mapId: 'SOUTH_AFRICA', label: 'Terracotta Mesa (Southern Africa)',  region: 'SOUTHERN_AFRICA', color: 'bg-amber-600' },
    { mapId: 'AUSTRALIA',    label: 'Cinnabar Outback (Oceania)',         region: 'OCEANIA',         color: 'bg-cyan-700' },
    { mapId: 'ECUADOR',      label: 'Chartreuse Haven (South America)',   region: 'SOUTH_AMERICA',   color: 'bg-lime-700' },
    { mapId: 'PARADISE_BAY', label: 'Paradise Bay (Antarctica)',          region: 'ANTARCTICA',      color: 'bg-slate-700 text-sky-200' },
    { mapId: 'ITALY',        label: 'Roman Forum (Mediterranean)',        region: 'MEDITERRANEAN',   color: 'bg-teal-700' },
    { mapId: 'INDIA',        label: 'Saffron Palace (South Asia)',        region: 'SOUTH_ASIA',      color: 'bg-amber-700' }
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
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY', 'UAE', 'DENMARK', 'ITALY', 'INDIA']);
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
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY', 'UAE', 'DENMARK', 'ITALY', 'INDIA']);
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

  drawElevatedTerraceShadows(ctx);

  if (typeof drawColosseumOnCanvas === 'function') {
    drawColosseumOnCanvas(ctx, animTick);
  }

  if (typeof drawTajMahalOnCanvas === 'function') {
    drawTajMahalOnCanvas(ctx, animTick);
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