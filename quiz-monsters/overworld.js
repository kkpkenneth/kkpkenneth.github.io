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

function isPortalTileOnCurrentMap(col, row) {
  if (!state) return false;
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY']);
  if (!portalHubs.has(state.currentMapId)) return false;
  if (state.currentMapId === 'VILLAGE' && !isPortalUnlocked()) return false;
  return (col === 13 || col === 14) && (row === 9 || row === 10);
}

function drawPortalOnCanvas(ctx, animTick) {
  if (!state) return;
  const portalHubs = new Set(['VILLAGE', 'HONG_KONG', 'UK', 'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY']);
  if (!portalHubs.has(state.currentMapId)) return;
  if (state.currentMapId === 'VILLAGE' && !isPortalUnlocked()) return;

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