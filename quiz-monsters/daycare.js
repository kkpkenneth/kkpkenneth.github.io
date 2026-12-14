/********************************************************************
 * daycare.js
 * Module 2/5: Localized Floor Items (Berries & Evolutionary Stones),
 * Daycare Ditto Breeding, Following Mystery Egg & 100-Step Overworld
 * Hatch Animation
 ********************************************************************/

const OVERWORLD_EGG_STEPS_TO_HATCH = 100;

const OVERWORLD_EGG_PALETTE = {
  p: '#fef3c7',
  d: '#d6c396',
  l: '#ffffff',
  s: '#22c55e',
  t: '#facc15',
  c: '#856642'
};

const OVERWORLD_EGG_GRID = [
  "................",
  "................",
  ".....llllpp.....",
  "....llppppsp....",
  "....lpppppss....",
  "...pppppppppp...",
  "...ppsspppppd...",
  "...ppsspppppd...",
  "...ppppppppsd...",
  "...pppppppssd...",
  "...ppddddppdd...",
  "....dddddddd....",
  "....dddddddd....",
  ".....dddddd.....",
  "................",
  "................"
];

const OVERWORLD_EGG_CRACK1_GRID = [
  "................",
  "................",
  ".....llllpp.....",
  "....llppppsp....",
  "....lpppppss....",
  "...pppppppppp...",
  "...ppsscppppd...",
  "...pcctccpppd...",
  "...pppcctcpsd...",
  "...pppppppssd...",
  "...ppddddppdd...",
  "....dddddddd....",
  "....dddddddd....",
  ".....dddddd.....",
  "................",
  "................"
];

const OVERWORLD_EGG_CRACK2_GRID = [
  "................",
  "................",
  ".....llllpp.....",
  "....llppppsp....",
  "....lpppppss....",
  "...ppccppccpp...",
  "...ctllttllcc...",
  "...ttlttttttl...",
  "...cttllllttc...",
  "...ppccccccdd...",
  "...ppddddppdd...",
  "....dddddddd....",
  "....dddddddd....",
  ".....dddddd.....",
  "................",
  "................"
];

function getMapBiomeType(mapObj) {
  if (!mapObj) return 'NONE';
  const mapId = String(mapObj.id || (typeof state !== 'undefined' ? state.currentMapId : '') || '').toUpperCase();
  const region = String(mapObj.region || '').toUpperCase();
  const gridStr = Array.isArray(mapObj.rows) ? mapObj.rows.join('') : '';
  const isAntarctica = region === 'ANTARCTICA' ||
    (typeof ANTARCTICA_MAP_IDS !== 'undefined' && ANTARCTICA_MAP_IDS.has(mapId));

  if (mapId === 'VILLAGE') return 'NONE';

  // Specific Antarctic area overrides
  if (isAntarctica) {
    if (/EREBUS|VOLCANO/.test(mapId)) return 'SUNNY';
    if (/DRAKE/.test(mapId)) return 'RAINY';
    if (/WEDDELL/.test(mapId)) return 'FOGGY_MISTY';
    if (/VOSTOK/.test(mapId)) return 'CLOUDY_PSYCHIC';
    if (/MCMURDO|STATION|BASE/.test(mapId)) return 'THUNDERSTORM_ELECTRIC';
    return 'SNOWY'; // PARADISE_BAY, ROSS, and all other Antarctic maps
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

function getLocalizedStoneIdsForMap(mapObj) {
  if (!mapObj || !Array.isArray(mapObj.rows)) return [];
  const biomeType = getMapBiomeType(mapObj);

  switch (biomeType) {
    case 'SUNNY':
      return ['fire_stone', 'magmarizer', 'auspicious_armor'];
    case 'SANDSTORM':
      return ['sun_stone', 'protector', 'razor_fang','dragon_scale'];
    case 'RAINY':
      return ['water_stone', 'deep_sea_tooth', 'deep_sea_scale', 'prism_scale', 'kings_rock', 'scroll_of_waters'];
    case 'SNOWY':
      return ['ice_stone', 'dawn_stone', 'razor_claw'];
    case 'THUNDERSTORM_ELECTRIC':
      return ['thunder_stone', 'metal_coat', 'electirizer', 'metal_alloy', 'gimmighoul_coin', 'linking_cord','leaders_crest'];
    case 'CLEAR_SKY_GRASSY':
      return ['leaf_stone', 'tart_apple', 'sweet_apple', 'syrupy_apple', 'strawberry_sweet', 'unremarkable_cup', 'peat_block'];
    case 'CLOUDY_PSYCHIC':
      return ['shiny_stone', 'whipped_dream', 'sachet','oval_stone', 'razor_fang', 'up_grade', 'dubious_disc'];
    case 'FOGGY_MISTY':
      return ['moon_stone', 'dusk_stone', 'reaper_cloth', 'black_augurite', 'cracked_pot', 'malicious_armor'];
    default:
      return [];
  }
}

function spawnFloorItemsForCurrentMap() {
  state.floorItems = [];
  const mapObj = getCurrentMap();
  if (!mapObj || typeof FLOOR_ITEM_TYPES === 'undefined') return;

  // Relocate any Ultra Beast or Paradox Pokemon in this map to a fresh random walkable spot first
  randomizeRespawningBossLocationsForCurrentMap();

  const numItems = 3 + Math.floor(Math.random() * 3);
  const preferredCoords = [];
  const fallbackCoords = [];
  const localStoneIds = getLocalizedStoneIdsForMap(mapObj);

  const isAdjacentToTerrainFeature = (x, y) => {
    const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
    return dirs.some(([dx, dy]) => {
      const t = getTileAt(x + dx, y + dy);
      return t !== '.' && t !== 'P' && t !== 'E';
    });
  };

  for (let r = 2; r < MAP_ROWS - 2; r++) {
    for (let c = 2; c < MAP_COLS - 2; c++) {
      if ((c === 13 || c === 14) && (r === 9 || r === 10)) continue;
      const tile = getTileAt(c, r);
      if ((tile === '.' || tile === 'G' || tile === 'F' || tile === 'M' || tile === '~') && !isTileBlocked(c, r)) {
        if (state.playerWorld && state.playerWorld.gridX === c && state.playerWorld.gridY === r) continue;
        if (tile === 'G' || tile === 'F' || tile === 'M' || tile === '~' || isAdjacentToTerrainFeature(c, r)) {
          preferredCoords.push({ x: c, y: r });
        } else {
          fallbackCoords.push({ x: c, y: r });
        }
      }
    }
  }

  const candidatePool = preferredCoords.length >= numItems
    ? preferredCoords
    : preferredCoords.concat(fallbackCoords);

  const stonePool = localStoneIds.length > 0
    ? FLOOR_ITEM_TYPES.filter(it => it.category === 'STONE' && localStoneIds.includes(it.id))
    : [];
  const berryPool = FLOOR_ITEM_TYPES.filter(it => it.category === 'BERRY');

  for (let i = 0; i < numItems && candidatePool.length > 0; i++) {
    const randIdx = Math.floor(Math.random() * candidatePool.length);
    const coord = candidatePool.splice(randIdx, 1)[0];
    const isStone = stonePool.length > 0 && berryPool.length > 0 ? (Math.random() < 0.48) : (stonePool.length > 0);
    const pool = isStone ? stonePool : (berryPool.length > 0 ? berryPool : stonePool);
    if (!pool || pool.length === 0) continue;
    const chosenItem = pool[Math.floor(Math.random() * pool.length)];

    state.floorItems.push({
      x: coord.x,
      y: coord.y,
      ...chosenItem
    });
  }
}

function interactWithFloorItem(item) {
  if (!item) return;
  const partner = typeof getActivePlayer === 'function' ? getActivePlayer() : null;
  if (!partner) return;

  if (item.category === 'BERRY') {
    state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
    sfx.heal();
    if (item.id === 'oran_berry') {
      partner.hp = Math.min(partner.maxHp, partner.hp + 50);
      setOverworldDialogue(`Collected ${item.name}! ${partner.name} recovered +50 HP! (${partner.hp}/${partner.maxHp})`, item.name, 'BERRY COLLECTED');
    } else if (item.id === 'sitrus_berry') {
      partner.hp = partner.maxHp;
      setOverworldDialogue(`Collected ${item.name}! ${partner.name}'s HP was fully restored!`, item.name, 'BERRY COLLECTED');
    }
  } else if (item.category === 'STONE') {
    const oldName = partner.name;
    const evolvedMsg = (typeof tryStoneEvolution === 'function') ? tryStoneEvolution(partner, item) : null;
    if (evolvedMsg) {
      if (typeof deduplicateDexKeepNewest === 'function') deduplicateDexKeepNewest();
      state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
      setOverworldDialogue(`Used ${item.name} with ${oldName}! ${evolvedMsg}`, 'STONE EVOLUTION!', item.name);
      const playerWrapper = document.getElementById('playerSpriteWrapper');
      if (playerWrapper && typeof renderMonsterSVG === 'function') {
        playerWrapper.innerHTML = renderMonsterSVG(getActivePlayer());
      }
      checkMilestoneUnlocks();
    } else {
      state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
      sfx.wrongBuzzer();
      setOverworldDialogue(`The ${item.name} shattered and nothing happened. (${partner.name} cannot evolve with ${item.name}!)`, 'STONE SHATTERED', item.name);
    }
  }

  syncAllUI();
  updateOverworldHUD();
  if (typeof saveGameProgress === 'function') saveGameProgress();
}

function getBabySpeciesForPartner(partnerMon) {
  if (!partnerMon || !partnerMon.id) return { ok: false, reason: 'NONE' };
  const cleanId = partnerMon.id.toLowerCase();

  if (cleanId === 'ditto') return { ok: false, reason: 'DITTO' };
  if (cleanId === 'manaphy' || cleanId === 'phione') {
    const phioneSp = MONSTER_SPECIES.find(m => m.id.toLowerCase() === 'phione');
    return phioneSp ? { ok: true, species: phioneSp } : { ok: false, reason: 'LEGENDARY' };
  }
  if (isLegendarySpeciesId(cleanId)) return { ok: false, reason: 'LEGENDARY' };

  // Walk backwards through EVOLUTION_CHAINS to reach the baby / base species
  let currentId = cleanId;
  if (typeof EVOLUTION_CHAINS !== 'undefined') {
    const visited = new Set([currentId]);
    for (let hop = 0; hop < 4; hop++) {
      let parentId = null;
      for (const [fromId, chain] of Object.entries(EVOLUTION_CHAINS)) {
        const list = Array.isArray(chain) ? chain : [chain];
        const matches = list.some(c => {
          if (Array.isArray(c.to)) return c.to.some(t => t.toLowerCase() === currentId);
          return c.to && c.to.toLowerCase() === currentId;
        });
        if (matches) {
          parentId = fromId.toLowerCase();
          break;
        }
      }
      if (!parentId || visited.has(parentId)) break;
      visited.add(parentId);
      currentId = parentId;
    }
  }

  const babySpecies = MONSTER_SPECIES.find(m => m.id.toLowerCase() === currentId) ||
    MONSTER_SPECIES.find(m => m.id.toLowerCase() === cleanId);
  return babySpecies ? { ok: true, species: babySpecies } : { ok: false, reason: 'NONE' };
}

function syncEggBehindPartner() {
  if (!state || !state.eggWorld || !state.eggWorld.active || !state.partnerWorld) return;
  const p = state.playerWorld;
  const pw = state.partnerWorld;
  const dx = pw.gridX - p.gridX;
  const dy = pw.gridY - p.gridY;

  const candidates = [
    { x: pw.gridX + dx, y: pw.gridY + dy },
    { x: pw.gridX - 1,  y: pw.gridY },
    { x: pw.gridX + 1,  y: pw.gridY },
    { x: pw.gridX,      y: pw.gridY - 1 },
    { x: pw.gridX,      y: pw.gridY + 1 }
  ];

  const valid = candidates.find(c =>
    !(c.x === p.gridX && c.y === p.gridY) &&
    !(c.x === pw.gridX && c.y === pw.gridY) &&
    !isTileBlocked(c.x, c.y) &&
    getTileAt(c.x, c.y) !== 'E' &&
    !isPortalTileOnCurrentMap(c.x, c.y)
  ) || { x: pw.gridX, y: pw.gridY };

  const ew = state.eggWorld;
  ew.gridX = valid.x;
  ew.gridY = valid.y;
  ew.startX = valid.x * TILE_SIZE;
  ew.startY = valid.y * TILE_SIZE;
  ew.targetX = valid.x * TILE_SIZE;
  ew.targetY = valid.y * TILE_SIZE;
  ew.pixelX = valid.x * TILE_SIZE;
  ew.pixelY = valid.y * TILE_SIZE;
  ew.hopOffsetY = 0;
}

function handleDaycareDittoInteraction(npc) {
  state.pendingLegendaryChallengeId = null;

  if (state.eggWorld && state.eggWorld.active) {
    const rem = Math.max(0, state.eggWorld.maxSteps - state.eggWorld.steps);
    sfx.pokemonCry('ditto');
    setOverworldDialogue(
      `DITTO: "Di-to! Dito~" (You already have a Mystery Egg following behind your partner! Walk ${rem} more step${rem === 1 ? '' : 's'} to hatch it: ${state.eggWorld.steps}/${state.eggWorld.maxSteps}.)`,
      npc.name,
      'EGG IN PROGRESS'
    );
    return;
  }

  const partner = (typeof getActivePlayer === 'function') ? getActivePlayer() : null;
  const res = getBabySpeciesForPartner(partner);

  if (!res.ok) {
    sfx.wrongBuzzer();
    if (res.reason === 'DITTO') {
      setOverworldDialogue(
        `DITTO: "Di-to?" (Two Dittos just transformed into identical pink blobs! Switch to another partner Pokemon to make an Egg.)`,
        npc.name,
        'CANNOT BREED'
      );
    } else {
      setOverworldDialogue(
        `DITTO: "Di-to..." (${partner ? partner.name : 'Your partner'} is a Legendary/Mythical Pokemon and cannot make an Egg with Ditto!)`,
        npc.name,
        'CANNOT BREED'
      );
    }
    return;
  }

  const baby = res.species;
  if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
  else sfx.heal();
  setTimeout(() => sfx.pokemonCry(partner.name || 'ditto'), 260);

  // Momentarily transform Daycare Ditto's overworld sprite into your active partner
  if (npc && partner && partner.id) {
    const origMonsterId = npc.monsterId || 'ditto';
    const origName = npc.name;
    npc.monsterId = partner.id.toLowerCase();
    npc.name = `DITTO (${partner.name})`;
    if (npc._transformRevertTimer) clearTimeout(npc._transformRevertTimer);
    npc._transformRevertTimer = setTimeout(() => {
      npc.monsterId = origMonsterId;
      npc.name = origName;
      npc._transformRevertTimer = null;
      if (typeof sfx !== 'undefined' && typeof sfx.pokemonCry === 'function') sfx.pokemonCry('ditto');
    }, 1800);
  }

  state.eggWorld = {
    active: true,
    speciesId: baby.id,
    speciesName: baby.name,
    steps: 0,
    maxSteps: OVERWORLD_EGG_STEPS_TO_HATCH,
    gridX: state.partnerWorld ? state.partnerWorld.gridX : state.playerWorld.gridX,
    gridY: state.partnerWorld ? state.partnerWorld.gridY : state.playerWorld.gridY,
    startX: 0, startY: 0, targetX: 0, targetY: 0, pixelX: 0, pixelY: 0, hopOffsetY: 0
  };
  syncEggBehindPartner();
  updateOverworldHUD();
  if (typeof saveGameProgress === 'function') saveGameProgress();

  setOverworldDialogue(
    `DITTO transformed and made a Mystery Egg with ${partner.name}! The Egg is now following behind ${partner.name} — walk ${OVERWORLD_EGG_STEPS_TO_HATCH} steps to hatch it!`,
    npc.name,
    'EGG RECEIVED!'
  );
}

function startOverworldEggHatchAnimation() {
  if (!state.eggWorld || !state.eggWorld.active || state.eggHatchAnim) return;
  const ew = state.eggWorld;

  state.busy = true;
  state.keysHeld = {};
  state.eggHatchAnim = {
    startTime: performance.now(),
    x: ew.pixelX,
    y: ew.pixelY,
    speciesId: ew.speciesId,
    speciesName: ew.speciesName,
    flags: {}
  };

  setOverworldDialogue('Oh? The Mystery Egg behind your partner is shaking!', 'MYSTERY EGG', 'MYSTERY EGG');
}

function finishEggHatchRegistration(anim) {
  const babySpecies = MONSTER_SPECIES.find(m => m.id.toLowerCase() === anim.speciesId.toLowerCase());
  if (!babySpecies) return;

  const existingIdx = state.dex.findIndex(p => p.id.toLowerCase() === babySpecies.id.toLowerCase());
  const alreadyInDex = existingIdx !== -1;
  const freshBaby = (typeof createMonsterInstance === 'function')
    ? createMonsterInstance(babySpecies)
    : { ...babySpecies, hp: babySpecies.baseHp || 100, maxHp: babySpecies.baseHp || 100, evoWins: 0 };

  if (!alreadyInDex) {
    state.dex.push(freshBaby);
  } else {
    state.dex[existingIdx] = freshBaby;
    if (typeof deduplicateDexKeepNewest === 'function') deduplicateDexKeepNewest(freshBaby);
  }

  setTimeout(() => sfx.pokemonCry(babySpecies.name), 480);

  const babyCall = getPokemonCallText(babySpecies.name);
  const dexMsg = alreadyInDex
    ? `Your older ${babySpecies.name} was sent to Professor Oak's Lab!`
    : `Registered in your Dex! (${state.dex.length}/${MONSTER_SPECIES.length})`;

  setOverworldDialogue(
    `${babySpecies.name} emerged from the Mystery Egg! "${babyCall}" ${dexMsg}`,
    babySpecies.name,
    'NEW BABY POKEMON'
  );

  if (typeof syncAllUI === 'function') syncAllUI();
  updateOverworldHUD();
  if (typeof saveGameProgress === 'function') saveGameProgress();
}

function drawFollowingEggOnCanvas(ctx, animTick) {
  // 1. Active overworld hatch animation
  if (state && state.eggHatchAnim) {
    const anim = state.eggHatchAnim;
    const elapsed = performance.now() - anim.startTime;
    const cx = anim.x + TILE_SIZE / 2;
    const cy = anim.y + TILE_SIZE / 2;

    ctx.save();
    if (elapsed < 1950) {
      if (elapsed > 100 && !anim.flags.s1) { anim.flags.s1 = true; sfx.ballShake(); }
      if (elapsed > 600 && !anim.flags.s2) { anim.flags.s2 = true; sfx.ballShake(); }
      if (elapsed > 1050 && !anim.flags.s3) { anim.flags.s3 = true; sfx.ballShake(); }
      if (elapsed > 1500 && !anim.flags.s4) {
        anim.flags.s4 = true;
        if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
      }

      const speed = elapsed < 950 ? 42 : 24;
      const amp = elapsed < 950 ? 3.0 : 4.5;
      const wobbleX = Math.sin(elapsed / speed) * amp;
      const hopY = -Math.abs(Math.sin(elapsed / (speed * 2))) * (elapsed >= 950 ? 5.5 : 3.0);

      if (elapsed > 650) {
        const glowProgress = Math.min(1, (elapsed - 650) / 1300);
        const radius = 14 + glowProgress * 22 + Math.sin(elapsed / 60) * 3;
        ctx.fillStyle = `rgba(250, 204, 21, ${(0.20 + glowProgress * 0.48).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(anim.x + 8, anim.y + 25, 16, 3);

      // Starts directly on the already-cracked egg frame, then splits wider before bursting
      const eggGrid = elapsed < 950
        ? OVERWORLD_EGG_CRACK1_GRID
        : OVERWORLD_EGG_CRACK2_GRID;
      if (typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, eggGrid, OVERWORLD_EGG_PALETTE, anim.x + wobbleX, anim.y + hopY, TILE_SIZE, false);
      }
    } else if (elapsed < 2350) {
      const t = (elapsed - 1950) / 400;
      const flashR = 16 + t * 34;
      ctx.fillStyle = `rgba(255, 255, 255, ${(1 - t * 0.75).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, flashR, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + 0.3;
        const dist = 6 + t * 28;
        const px = cx + Math.cos(angle) * dist - 2;
        const py = cy + Math.sin(angle) * dist - 2;
        ctx.fillStyle = i % 2 === 0 ? '#fef3c7' : '#facc15';
        ctx.fillRect(px, py, 4, 4);
      }
    } else if (elapsed < 3700) {
      if (!anim.flags.hatched) {
        anim.flags.hatched = true;
        finishEggHatchRegistration(anim);
      }

      const t = (elapsed - 2350) / 1350;
      const bounce = Math.abs(Math.sin(t * Math.PI * 4)) * 7;

      ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy, 20 + Math.sin(elapsed / 90) * 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.fillRect(anim.x + 6, anim.y + 25, 20, 4);

      const monArt =
        (typeof getMonsterPixelData === 'function' && getMonsterPixelData(anim.speciesId)) ||
        (state.customSprites && state.customSprites[anim.speciesId]) ||
        (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[anim.speciesId]);

      if (monArt && monArt.grid && monArt.palette && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, monArt.grid, monArt.palette, anim.x, anim.y - bounce, TILE_SIZE, false);
      }

      for (let i = 0; i < 6; i++) {
        const angle = (elapsed / 260) + (i / 6) * Math.PI * 2;
        const sx = cx + Math.cos(angle) * 20;
        const sy = cy + Math.sin(angle) * 14 - 4;
        ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#ffffff';
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      }

    } else if (elapsed < 6500) {
      // Straight-line drop from above, capture shake, and fade-out at the end
      const localMs = elapsed - 3700;
      const monArt =
        (typeof getMonsterPixelData === 'function' && getMonsterPixelData(anim.speciesId)) ||
        (state.customSprites && state.customSprites[anim.speciesId]) ||
        (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[anim.speciesId]);

      const drawPokeballSprite = (bx, by, radius, tiltAngle, locked, alpha = 1) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.translate(bx, by);
        ctx.rotate(tiltAngle);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.fillRect(-radius + 1, radius - 1, radius * 2 - 2, 3);

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, 0, radius, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-radius, -1.5, radius * 2, 3);

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = locked ? '#fde047' : '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(2.5, radius * 0.32), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      };

      const landY = cy + 6;
      const startDropY = cy - 68;

      if (localMs < 450) {
        if (!anim.flags.ballDrop) {
          anim.flags.ballDrop = true;
          if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') sfx.blip();
        }
        const t = localMs / 450;
        if (monArt && monArt.grid && monArt.palette && typeof drawBitmap16 === 'function') {
          drawBitmap16(ctx, monArt.grid, monArt.palette, anim.x, anim.y, TILE_SIZE, false);
        }
        const dropY = startDropY + (landY - startDropY) * t;
        drawPokeballSprite(cx, dropY, 8, 0, false, 1);
      } else if (localMs < 850) {
        if (!anim.flags.ballCapture) {
          anim.flags.ballCapture = true;
          if (typeof sfx !== 'undefined' && typeof sfx.transformEffect === 'function') sfx.transformEffect();
        }
        const t = (localMs - 450) / 400;
        const scale = Math.max(0.05, 1 - t);
        const sz = Math.max(2, Math.round(TILE_SIZE * scale));
        if (monArt && monArt.grid && monArt.palette && typeof drawBitmap16 === 'function') {
          drawBitmap16(ctx, monArt.grid, monArt.palette, cx - sz / 2, cy - sz / 2, sz, false);
        }
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.6 * (1 - t)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 16 * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
        drawPokeballSprite(cx, landY, 9, 0, false, 1);
      } else if (localMs < 1900) {
        const shakeIdx = Math.floor((localMs - 850) / 350);
        if (shakeIdx === 0 && !anim.flags.shake1) {
          anim.flags.shake1 = true;
          if (typeof sfx !== 'undefined' && typeof sfx.ballShake === 'function') sfx.ballShake();
        } else if (shakeIdx === 1 && !anim.flags.shake2) {
          anim.flags.shake2 = true;
          if (typeof sfx !== 'undefined' && typeof sfx.ballShake === 'function') sfx.ballShake();
        } else if (shakeIdx === 2 && !anim.flags.shake3) {
          anim.flags.shake3 = true;
          if (typeof sfx !== 'undefined' && typeof sfx.ballShake === 'function') sfx.ballShake();
        }
        const shakePhase = (localMs - 850) / 350;
        const tilt = Math.sin(shakePhase * Math.PI * 2) * 0.35;
        drawPokeballSprite(cx, landY, 9, tilt, false, 1);
      } else if (localMs < 2350) {
        if (!anim.flags.caughtLock) {
          anim.flags.caughtLock = true;
          if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();
        }
        drawPokeballSprite(cx, landY, 9, 0, true, 1);
        const starT = Math.min(1, (localMs - 1900) / 450);
        [[-14, -12], [0, -18], [14, -12]].forEach(([dx, dy]) => {
          ctx.fillStyle = '#fde047';
          ctx.fillRect(Math.round(cx + dx * starT - 2), Math.round(cy + dy * starT - 2), 4, 4);
        });
      } else {
        const fadeT = Math.min(1, (localMs - 2350) / 450);
        const fadeAlpha = 1 - fadeT;
        drawPokeballSprite(cx, landY, 9, 0, true, fadeAlpha);
      }

    } else {
      state.eggHatchAnim = null;
      state.eggWorld = null;
      state.busy = false;
      updateOverworldHUD();
      checkMilestoneUnlocks();
      if (typeof checkAllMonstersCaughtCelebration === 'function') {
        checkAllMonstersCaughtCelebration();
      }
    }
    ctx.restore();
    return;
  }

  // 2. Normal following Egg behind the partner
  if (!state || !state.eggWorld || !state.eggWorld.active) return;
  const ew = state.eggWorld;
  const isOverlapped = Boolean(
    (state.playerWorld && ew.gridX === state.playerWorld.gridX && ew.gridY === state.playerWorld.gridY) ||
    (state.partnerWorld && ew.gridX === state.partnerWorld.gridX && ew.gridY === state.partnerWorld.gridY)
  );
  const idleBob = isOverlapped ? 0 : (Math.floor(animTick / 320) % 2 === 0 ? 0 : -1.5);
  const wobbleX = (!isOverlapped && ew.steps >= 80) ? Math.sin(animTick / 90) * 1.5 : 0;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.fillRect(ew.pixelX + 8, ew.pixelY + 25, 16, 3);

  const grid = ew.steps >= 80 ? OVERWORLD_EGG_CRACK1_GRID : OVERWORLD_EGG_GRID;
  if (typeof drawBitmap16 === 'function') {
    drawBitmap16(ctx, grid, OVERWORLD_EGG_PALETTE, ew.pixelX + wobbleX, ew.pixelY + (ew.hopOffsetY || 0) + idleBob, TILE_SIZE, false);
  }
}

function drawAnimatedWaterfallsOnCanvas(ctx, animTick) {
  if (typeof getCurrentMap !== 'function' || typeof drawBitmap16 !== 'function') return;
  const mapObj = getCurrentMap();
  if (!mapObj || !Array.isArray(mapObj.rows)) return;

  const wfDef = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS['9']) ? OBSTACLE_DEFS['9'] : null;
  if (!wfDef || !wfDef.palette) return;

  const frameGrid = (typeof getAnimatedWaterfallGrid === 'function')
    ? getAnimatedWaterfallGrid(animTick)
    : wfDef.grid;
  const frameIdx = Math.floor(animTick / 150) % 4;
  const scrollY = Math.floor((animTick / 45) % 8);

  for (let r = 0; r < mapObj.rows.length; r++) {
    const rowStr = mapObj.rows[r] || '';
    if (!rowStr.includes('9')) continue;
    for (let c = 0; c < rowStr.length; c++) {
      if (rowStr.charAt(c) !== '9') continue;

      const dx = c * TILE_SIZE;
      const dy = r * TILE_SIZE;
      const aboveCh = r > 0 ? (mapObj.rows[r - 1] || '').charAt(c) : '';
      const belowCh = r + 1 < mapObj.rows.length ? (mapObj.rows[r + 1] || '').charAt(c) : '';
      const leftCh  = c > 0 ? rowStr.charAt(c - 1) : '';
      const rightCh = c + 1 < rowStr.length ? rowStr.charAt(c + 1) : '';

      // Base water fill matches W (#0284c7) so waterfall merges seamlessly into adjacent water
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dx, dy, TILE_SIZE, TILE_SIZE);

      // Draw animated 16x16 cascading waterfall frame
      drawBitmap16(ctx, frameGrid, wfDef.palette, dx, dy, TILE_SIZE, false);

      // Continuous downward-scrolling white/cyan cascade rush streaks
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      for (let sy = scrollY; sy < TILE_SIZE - 6; sy += 8) {
        ctx.fillRect(dx + 8,  dy + 4 + sy, 2, 4);
        ctx.fillRect(dx + 22, dy + 4 + sy, 2, 4);
      }
      ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
      for (let sy = (scrollY + 4) % 8; sy < TILE_SIZE - 6; sy += 8) {
        ctx.fillRect(dx + 15, dy + 4 + sy, 2, 5);
      }

      // If stacked directly below another '9', blend out the top lip so streams flow continuously
      if (aboveCh === '9') {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(dx + 4, dy, TILE_SIZE - 8, 4);
        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect(dx + 8 + ((frameIdx % 2) * 2), dy, 6, 4);
      }

      // If flowing into a W water block below, draw animated misty plunge ripples across the seam
      if (belowCh === 'W') {
        const rippleShift = (frameIdx % 2 === 0) ? 0 : 2;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(dx + 4 + rippleShift, dy + TILE_SIZE - 4, 9, 2);
        ctx.fillRect(dx + 17 - rippleShift, dy + TILE_SIZE - 3, 9, 2);
        ctx.fillStyle = 'rgba(125, 211, 252, 0.7)';
        ctx.fillRect(dx + 6 - rippleShift, dy + TILE_SIZE, 20, 2);
      }

      // Soften left/right edge ripples when merged beside W water tiles
      if (leftCh === 'W') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.fillRect(dx - 2, dy + 6 + (frameIdx * 4), 4, 4);
      }
      if (rightCh === 'W') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.fillRect(dx + TILE_SIZE - 2, dy + 4 + (((frameIdx + 2) % 4) * 4), 4, 4);
      }
    }
  }
}

function drawAnimatedCampfiresOnCanvas(ctx, animTick) {
  if (typeof getCurrentMap !== 'function' || typeof drawBitmap16 !== 'function') return;
  const mapObj = getCurrentMap();
  if (!mapObj || !Array.isArray(mapObj.rows)) return;

  const cfDef = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS['*']) ? OBSTACLE_DEFS['*'] : null;
  if (!cfDef || !cfDef.palette) return;

  const frameGrid = (typeof getAnimatedCampfireGrid === 'function')
    ? getAnimatedCampfireGrid(animTick)
    : cfDef.grid;
  const th = mapObj.theme || {};
  const pulse = Math.sin(animTick / 130);

  for (let r = 0; r < mapObj.rows.length; r++) {
    const rowStr = mapObj.rows[r] || '';
    if (!rowStr.includes('*')) continue;
    for (let c = 0; c < rowStr.length; c++) {
      if (rowStr.charAt(c) !== '*') continue;

      const dx = c * TILE_SIZE;
      const dy = r * TILE_SIZE;
      const cx = dx + TILE_SIZE / 2;
      const cy = dy + TILE_SIZE / 2 + 2;

      // Clear underlying static frame with the map's exact checkerboard ground color (zero ghosting)
      ctx.fillStyle = (c + r) % 2 === 0 ? (th.groundA || '#475569') : (th.groundB || '#334155');
      ctx.fillRect(dx, dy, TILE_SIZE, TILE_SIZE);

      // Warm flickering firelight glow on the ground
      ctx.save();
      ctx.fillStyle = `rgba(251, 146, 60, ${(0.20 + pulse * 0.06).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + pulse * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw animated 4-frame outline-free campfire
      drawBitmap16(ctx, frameGrid, cfDef.palette, dx, dy, TILE_SIZE, false);

      // Rising pixel embers drifting upward from the flame
      for (let i = 0; i < 2; i++) {
        const phase = ((animTick / 900) + i * 0.5 + (c + r) * 0.17) % 1;
        const ex = cx + Math.sin(phase * Math.PI * 3 + i * 2) * 5 - 1;
        const ey = dy + 12 - phase * 14;
        ctx.fillStyle = phase < 0.55 ? '#fef08a' : '#f97316';
        ctx.fillRect(Math.round(ex), Math.round(ey), 2, 2);
      }
    }
  }
}

function drawFloorItemsOnCanvas(ctx, animTick) {
  drawAnimatedWaterfallsOnCanvas(ctx, animTick);
  drawAnimatedCampfiresOnCanvas(ctx, animTick);
  drawPortalOnCanvas(ctx, animTick);
  drawFollowingEggOnCanvas(ctx, animTick);

  if (!Array.isArray(state.floorItems) || state.floorItems.length === 0) return;
  const bob = Math.floor(animTick / 350) % 2 === 0 ? 0 : -2;

  state.floorItems.forEach(item => {
    const dx = item.x * TILE_SIZE;
    const dy = item.y * TILE_SIZE + bob;
    const tileKey = item.tileKey || (item.category === 'STONE' ? 'STONE' : 'BERRY');
    const obsDef = (typeof OBSTACLE_DEFS !== 'undefined') ? OBSTACLE_DEFS[tileKey] : null;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.fillRect(dx + 11, item.y * TILE_SIZE + 22, 10, 3);

    if (obsDef && typeof drawBitmap16 === 'function') {
      const itemPalette = {
        ...obsDef.palette,
        t: item.color || obsDef.palette.t,
        s: item.highlight || obsDef.palette.s
      };
      drawBitmap16(ctx, obsDef.grid, itemPalette, dx, dy, TILE_SIZE, false);
    } else {
      ctx.fillStyle = item.color || '#3b82f6';
      ctx.fillRect(dx + 12, dy + 12, 8, 8);
    }
  });
}