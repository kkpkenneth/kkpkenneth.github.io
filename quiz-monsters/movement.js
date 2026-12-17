/********************************************************************
 * movement.js
 * Module 4/5: Player/Partner/Egg Positioning, Facing & NPC/Item/Egg
 * Interaction, HUD & Dialogue, Step Loop & 60 FPS Overworld Loop
 ********************************************************************/

function teleportPlayerToGrid(gx, gy) {
  const p = state.playerWorld;
  const px = gx * TILE_SIZE;
  const py = gy * TILE_SIZE;
  p.gridX = gx;
  p.gridY = gy;
  p.startX = px;
  p.startY = py;
  p.targetX = px;
  p.targetY = py;
  p.pixelX = px;
  p.pixelY = py;
  p.hopOffsetY = 0;
  p.isStepping = false;

  // Stack Partner directly on the trainer's arrival tile so the group spreads out as you walk forward
  if (!state.partnerWorld) {
    state.partnerWorld = {
      gridX: gx, gridY: gy, startX: px, startY: py,
      targetX: px, targetY: py, pixelX: px,
      pixelY: py, hopOffsetY: 0, dir: p.dir || 'down'
    };
  } else {
    state.partnerWorld.gridX = gx;
    state.partnerWorld.gridY = gy;
    state.partnerWorld.startX = px;
    state.partnerWorld.startY = py;
    state.partnerWorld.targetX = px;
    state.partnerWorld.targetY = py;
    state.partnerWorld.pixelX = px;
    state.partnerWorld.pixelY = py;
    state.partnerWorld.hopOffsetY = 0;
    state.partnerWorld.dir = p.dir || state.partnerWorld.dir || 'down';
  }

  // Stack active Mystery Egg on the same arrival tile so it trails behind Partner once you move
  if (state.eggWorld && state.eggWorld.active) {
    const ew = state.eggWorld;
    ew.gridX = gx;
    ew.gridY = gy;
    ew.startX = px;
    ew.startY = py;
    ew.targetX = px;
    ew.targetY = py;
    ew.pixelX = px;
    ew.pixelY = py;
    ew.hopOffsetY = 0;
  }

  spawnFloorItemsForCurrentMap();
}

function placePlayerAndPartnerBelowPortal() {
  const playerX = 14;
  const playerY = 11;
  teleportPlayerToGrid(playerX, playerY);

  const p = state.playerWorld;
  const downDir = (p && typeof p.dir === 'string' && p.dir.length > 0 && p.dir === p.dir.toUpperCase())
    ? 'DOWN'
    : 'down';

  if (p) {
    p.dir = downDir;
    p.isStepping = false;
  }

  const pw = state.partnerWorld;
  if (pw) {
    const partnerX = playerX - 1; // (13, 11) — directly to the left of the player
    const partnerY = playerY;
    pw.gridX = partnerX;
    pw.gridY = partnerY;
    pw.pixelX = partnerX * TILE_SIZE;
    pw.pixelY = partnerY * TILE_SIZE;
    pw.startX = pw.pixelX;
    pw.startY = pw.pixelY;
    pw.targetX = pw.pixelX;
    pw.targetY = pw.pixelY;
    pw.dir = downDir;
    pw.isStepping = false;
  }

  syncEggBehindPartner();
}

function getFacingTileCoords() {
  const p = state.playerWorld;
  let tx = p.gridX;
  let ty = p.gridY;
  if (p.dir === 'up') ty--;
  else if (p.dir === 'down') ty++;
  else if (p.dir === 'left') tx--;
  else if (p.dir === 'right') tx++;
  return { tx, ty };
}

function getFacingNPC() {
  const { tx, ty } = getFacingTileCoords();
  const npcs = getCurrentMap().npcs || [];
  return npcs.find(npc => isNPCActiveOnMap(npc) && npc.x === tx && npc.y === ty) || null;
}

function getFacingPokeNPC() {
  const { tx, ty } = getFacingTileCoords();
  const pokeNpcs = getCurrentMap().pokeNpcs || [];
  return pokeNpcs.find(p => isNPCActiveOnMap(p) && p.x === tx && p.y === ty) || null;
}

function handleTwoStepLegendaryInteraction(npcObj, rawMonId) {
  const targetSpecies = MONSTER_SPECIES.find(
    m => m.id.toLowerCase() === rawMonId || m.name.toLowerCase() === (npcObj.name || '').toLowerCase()
  );

  if (state.pendingLegendaryChallengeId === rawMonId && targetSpecies) {
    state.pendingLegendaryChallengeId = null;
    triggerWildBattleFromOverworld(targetSpecies, true);
    return;
  }

  const displayName = targetSpecies ? targetSpecies.name : (npcObj.name || rawMonId);
  const callStr = getPokemonCallText(displayName);
  sfx.pokemonCry(displayName);
  state.pendingLegendaryChallengeId = rawMonId;

  let loreNote = '';
  if (npcObj.fact) {
    const parenIdx = npcObj.fact.indexOf('(');
    loreNote = parenIdx !== -1 ? ' ' + npcObj.fact.slice(parenIdx) : ` (${npcObj.fact})`;
  }

  setOverworldDialogue(
    `${displayName}: "${callStr}"${loreNote} [Press SPACE or A - TALK again to challenge ${npcObj.name}!]`,
    npcObj.name,
    'PRESS SPACE / TALK TO BATTLE'
  );
  updateOverworldHUD();
}

function interactWithFacingNPC() {
  if (state.screen !== 'OVERWORLD') return;
  if (state.pendingWalkEvo) {
    triggerPendingWalkEvolution();
    return;
  }
  if (state.busy || state.walkEvoAnim || state.playerWorld.isStepping) return;

  const { tx, ty } = getFacingTileCoords();
  const pCur = state.playerWorld;

  if (
    typeof openFightingDojoModal === 'function' &&
    (
      (typeof isFacingFightingDojo === 'function' && isFacingFightingDojo(tx, ty)) ||
      (typeof isFightingDojoEntranceTile === 'function' && isFightingDojoEntranceTile(pCur.gridX, pCur.gridY))
    )
  ) {
    state.pendingLegendaryChallengeId = null;
    openFightingDojoModal();
    return;
  }

  if (
    typeof openIvoryInstituteModal === 'function' &&
    (
      (typeof isFacingIvoryInstitute === 'function' && isFacingIvoryInstitute(tx, ty)) ||
      (typeof isIvoryInstituteEntranceTile === 'function' && isIvoryInstituteEntranceTile(pCur.gridX, pCur.gridY))
    )
  ) {
    state.pendingLegendaryChallengeId = null;
    openIvoryInstituteModal();
    return;
  }

  if (
    typeof openChristmasTreeModal === 'function' &&
    typeof isPlayerAtChristmasTreeEntrance === 'function' &&
    isPlayerAtChristmasTreeEntrance()
  ) {
    state.pendingLegendaryChallengeId = null;
    openChristmasTreeModal();
    return;
  }

  const facingItem = getFloorItemAt(tx, ty);
  if (facingItem) {
    state.pendingLegendaryChallengeId = null;
    interactWithFloorItem(facingItem);
    return;
  }

  const pokeNpc = getFacingPokeNPC();
  if (pokeNpc) {
    const rawPokeId = getCanonicalLegendaryId(pokeNpc);
    const isLeg = Boolean(pokeNpc.isLegendary || pokeNpc.isUltraBeast || pokeNpc.isParadox || isLegendarySpeciesId(rawPokeId));
    if (isLeg) {
      handleTwoStepLegendaryInteraction(pokeNpc, rawPokeId);
      return;
    }
    state.pendingLegendaryChallengeId = null;
    const species = MONSTER_SPECIES.find(m => m.id.toLowerCase() === rawPokeId);
    const displayName = species ? species.name : pokeNpc.name;
    const callStr = getPokemonCallText(displayName);
    sfx.pokemonCry(displayName);
    setOverworldDialogue(`${displayName}: "${callStr}"`, displayName, 'POKEMON CALL');
    return;
  }

  const npc = getFacingNPC();
  if (npc) {
    if (npc.isDaycareDitto || npc.id === 'overworld_ditto_daycare') {
      handleDaycareDittoInteraction(npc);
      return;
    }

    const rawMonId = getCanonicalLegendaryId(npc);
    const isLeg = Boolean(npc.isLegendary || npc.isUltraBeast || npc.isParadox || isLegendarySpeciesId(rawMonId));
    const upperName = (npc.name || '').toUpperCase();
    const upperTopic = (npc.topic || '').toUpperCase();

    const isChef = upperName.includes('CHEF') || upperTopic.includes('CHEF') || (npc.id || '').startsWith('chef_');
    if (npc.healsParty || upperName.includes('NURSE') || isChef) {
      state.pendingLegendaryChallengeId = null;
      if (typeof sfx.playHealWithBgmPause === 'function') sfx.playHealWithBgmPause();
      else sfx.heal();
      state.dex.forEach(m => { m.hp = m.maxHp; });
      syncAllUI();
      if (typeof saveGameProgress === 'function') saveGameProgress();
      const healSuffix = isChef ? ' [Chef served a fresh meal and restored your entire Party to full HP!]' : '';
      setOverworldDialogue((npc.fact || '') + healSuffix, npc.name, npc.topic);
      return;
    }

    if (isLeg) {
      handleTwoStepLegendaryInteraction(npc, rawMonId);
      return;
    }

    state.pendingLegendaryChallengeId = null;
    if (npc.isMonster || npc.monsterId) {
      const species = MONSTER_SPECIES.find(m => m.id.toLowerCase() === rawMonId);
      const displayName = species ? species.name : (npc.name || rawMonId);
      const callStr = getPokemonCallText(displayName);
      sfx.pokemonCry(displayName);

      let loreNote = '';
      if (npc.fact) {
        const parenIdx = npc.fact.indexOf('(');
        loreNote = parenIdx !== -1 ? ' ' + npc.fact.slice(parenIdx) : ` (${npc.fact})`;
      }
      setOverworldDialogue(`${displayName}: "${callStr}"${loreNote}`, npc.name, 'POKEMON CALL');
    } else {
      sfx.npcChime();
      setOverworldDialogue(npc.fact, npc.name, npc.topic);
    }
    return;
  }

  state.pendingLegendaryChallengeId = null;

  if (state.partnerWorld && state.partnerWorld.gridX === tx && state.partnerWorld.gridY === ty) {
    const partner = getActivePlayer();
    const callStr = getPokemonCallText(partner.name);
    sfx.pokemonCry(partner.name);
    const evoNote = ` [${getEvoStatusText(partner)}]`;
    setOverworldDialogue(`${partner.name}: "${callStr}" (Your active partner is happily following you!${evoNote})`, partner.name, 'ACTIVE PARTNER');
    return;
  }

  if (state.eggWorld && state.eggWorld.active && state.eggWorld.gridX === tx && state.eggWorld.gridY === ty) {
    const ew = state.eggWorld;
    sfx.ballShake();
    const statusText = ew.steps >= 80
      ? 'Sounds can be heard coming from inside! It will hatch very soon!'
      : (ew.steps >= 40
        ? 'It moves occasionally! It seems close to hatching...'
        : 'The Mystery Egg is warm and cozy.');
    setOverworldDialogue(`${statusText} (${ew.steps}/${ew.maxSteps} steps)`, 'MYSTERY EGG', 'EGG STATUS');
    return;
  }

  const tile = getTileAt(tx, ty);
  const obsDef = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS[tile]) ? OBSTACLE_DEFS[tile] : null;
  sfx.blip();

  const factEntry = (typeof getObstacleFact === 'function')
    ? getObstacleFact(tile)
    : (typeof OBSTACLE_FACTS_MAP !== 'undefined' ? OBSTACLE_FACTS_MAP[tile] : null);

  if (factEntry) {
    const [text, defaultTitle, topic] = factEntry;
    setOverworldDialogue(text, obsDef?.name || defaultTitle, topic);
  } else if (tile === 'H' || tile === 'D') {
    setOverworldDialogue("Professor's words echoed: \"Walking into someone's house without permission is known as trespassing and it is illegal!\"", "LOCKED HOUSE", "LAW & CIVICS");
  } else {
    setOverworldDialogue("Face any Specialist, Chef, Alien, Overworld Pokemon, Obstacle, or Floor Item (Berries & Stones) and press SPACE or A!", "FIELD JOURNAL", "TIP");
  }
}

function setOverworldDialogue(text, speaker = 'FIELD JOURNAL', badge = 'KNOWLEDGE FACT') {
  if (state.overworldTypewriterTimer) clearInterval(state.overworldTypewriterTimer);
  const speakerEl = document.getElementById('overworldSpeaker');
  const topicEl = document.getElementById('overworldTopicBadge');
  const el = document.getElementById('overworldDialogueText');

  if (speakerEl) speakerEl.textContent = speaker;
  if (topicEl) topicEl.textContent = badge;
  if (!el) return;

  el.textContent = '';
  let idx = 0;
  state.overworldTypewriterTimer = setInterval(() => {
    el.textContent += text.charAt(idx);
    idx++;
    if (idx >= text.length) {
      clearInterval(state.overworldTypewriterTimer);
    }
  }, 11);
}

function updateOverworldHUD() {
  const { gridX, gridY } = state.playerWorld;
  const mapObj = getCurrentMap();
  const tile = getTileAt(gridX, gridY);

  const coordsText = document.getElementById('overworldCoordsText');
  const zoneName = document.getElementById('zoneNameBadge');
  const zoneSub = document.getElementById('zoneSubBadge');
  const promptEl = document.getElementById('npcPromptBanner');

  const areaComp = getAreaCompletionStatus(mapObj);
  const starHtml = areaComp.html;

  if (coordsText) {
    const itemsLeft = Array.isArray(state.floorItems) ? state.floorItems.length : 0;
    const eggHud = (state.eggWorld && state.eggWorld.active)
      ? ` - EGG: ${state.eggWorld.steps}/${state.eggWorld.maxSteps}`
      : '';
    const activePartner = (typeof getActivePlayer === 'function') ? getActivePlayer() : null;
    const walkReq = (activePartner && typeof getWalkEvolutionRequirement === 'function')
      ? getWalkEvolutionRequirement(activePartner.id)
      : null;
    const walkHud = walkReq
      ? ` - WALK EVO: ${activePartner.evoSteps || 0}/${walkReq.stepsNeeded}`
      : '';
    const isWildTile = (tile === 'G' || tile === 'M' || tile === '~');
    const terrainLabel = tile === 'W' ? 'SURFING' : (isWildTile ? 'WILD HABITAT' : 'SAFE PATH');
    coordsText.innerHTML = `AREA: ${mapObj.name}${starHtml} - POS: (${gridX}, ${gridY}) - ITEMS: ${itemsLeft}${eggHud}${walkHud} - ${terrainLabel}`;
  }
  if (zoneName) {
    zoneName.innerHTML = `${mapObj.name}${starHtml}`;
  }
  if (zoneSub) zoneSub.textContent = mapObj.subtitle;

  syncWorldMapButtonState();

  const { tx, ty } = getFacingTileCoords();
  const facingNpc = getFacingNPC();
  const facingPoke = getFacingPokeNPC();
  const facingItem = getFloorItemAt(tx, ty);
  const facingTile = getTileAt(tx, ty);
  const facingObs = (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS[facingTile] && !['.', 'P', 'E', 'G'].includes(facingTile))
    ? OBSTACLE_DEFS[facingTile]
    : null;

  if (promptEl) {
    if (
      (typeof isFacingFightingDojo === 'function' && isFacingFightingDojo(tx, ty)) ||
      (typeof isFightingDojoEntranceTile === 'function' && isFightingDojoEntranceTile(gridX, gridY))
    ) {
      promptEl.textContent = 'PRESS [SPACE] OR [A] TO ENTER FIGHTING DOJO';
      promptEl.classList.remove('hidden');
    } else if (
      (typeof isFacingIvoryInstitute === 'function' && isFacingIvoryInstitute(tx, ty)) ||
      (typeof isIvoryInstituteEntranceTile === 'function' && isIvoryInstituteEntranceTile(gridX, gridY))
    ) {
      promptEl.textContent = 'PRESS [SPACE] OR [A] TO ENTER IVORY INSTITUTE';
      promptEl.classList.remove('hidden');
    } else if (
      typeof isPlayerAtChristmasTreeEntrance === 'function' && isPlayerAtChristmasTreeEntrance()
    ) {
      promptEl.textContent = 'PRESS [SPACE] OR [A] TO DECORATE CHRISTMAS TREE';
      promptEl.classList.remove('hidden');
    } else if (
      typeof isPlayerAtFishingYachtEntrance === 'function' && isPlayerAtFishingYachtEntrance()
    ) {
      promptEl.textContent = (typeof isSurfUnlocked === 'function' && !isSurfUnlocked())
        ? 'OCEAN FISHING YACHT (REQUIRES SURF TO BOARD)'
        : 'PRESS [SPACE] OR [A] TO BOARD FISHING YACHT';
      promptEl.classList.remove('hidden');
    } else if (isPortalTileOnCurrentMap(tx, ty)) {
      promptEl.textContent = 'STEP ONTO 2x2 PORTAL TO WARP TO NEXT UNLOCKED REGION';
      promptEl.classList.remove('hidden');
    } else if (facingItem) {
      promptEl.textContent = `PRESS [SPACE] OR [A] TO COLLECT / INTERACT WITH ${facingItem.name}`;
      promptEl.classList.remove('hidden');
    } else if (facingPoke) {
      const rawPokeId = getCanonicalLegendaryId(facingPoke);
      const isLeg = Boolean(facingPoke.isLegendary || facingPoke.isUltraBeast || facingPoke.isParadox || isLegendarySpeciesId(rawPokeId));
      promptEl.textContent = isLeg && state.pendingLegendaryChallengeId === rawPokeId
        ? `PRESS [SPACE] OR [A] AGAIN TO BATTLE ${facingPoke.name}!`
        : `PRESS [SPACE] OR [A] TO GREET ${facingPoke.name}`;
      promptEl.classList.remove('hidden');
    } else if (facingNpc && (facingNpc.isDaycareDitto || facingNpc.id === 'overworld_ditto_daycare')) {
      promptEl.textContent = (state.eggWorld && state.eggWorld.active)
        ? `PRESS [SPACE] OR [A] TO CHECK EGG WITH ${facingNpc.name}`
        : `PRESS [SPACE] OR [A] TO MAKE AN EGG WITH ${facingNpc.name}`;
      promptEl.classList.remove('hidden');
    } else if (facingNpc) {
      const monId = getCanonicalLegendaryId(facingNpc);
      const isLeg = Boolean(facingNpc.isLegendary || facingNpc.isUltraBeast || facingNpc.isParadox || isLegendarySpeciesId(monId));
      if (isLeg) {
        promptEl.textContent = state.pendingLegendaryChallengeId === monId
          ? `PRESS [SPACE] OR [A] AGAIN TO START BATTLE!`
          : `PRESS [SPACE] OR [A] TO SPEAK TO ${facingNpc.name}`;
      } else {
        promptEl.textContent = `PRESS [SPACE] OR [A] TO TALK TO ${facingNpc.name}`;
      }
      promptEl.classList.remove('hidden');
    } else if (facingObs && !(facingTile === 'W' && isSurfUnlocked())) {
      promptEl.textContent = `PRESS [SPACE] OR [A] TO INSPECT ${facingObs.name}`;
      promptEl.classList.remove('hidden');
    } else {
      promptEl.classList.add('hidden');
    }
  }
}

function initiateOneBlockStep(dir) {
  const now = performance.now();
  const p = state.playerWorld;
  if (state.busy || state.walkEvoAnim || state.screen !== 'OVERWORLD' || p.isStepping) return;
  if (now - p.lastStepEndTime < p.stepPauseMs) return;

  const prevX = p.gridX;
  const prevY = p.gridY;

  state.pendingLegendaryChallengeId = null;

  p.dir = dir;
  updateOverworldHUD();

  let nextX = p.gridX;
  let nextY = p.gridY;
  if (dir === 'up') nextY--;
  else if (dir === 'down') nextY++;
  else if (dir === 'left') nextX--;
  else if (dir === 'right') nextX++;

  if (isTileBlocked(nextX, nextY)) {
    return;
  }

  p.startX = p.gridX * TILE_SIZE;
  p.startY = p.gridY * TILE_SIZE;
  p.gridX = nextX;
  p.gridY = nextY;
  p.targetX = nextX * TILE_SIZE;
  p.targetY = nextY * TILE_SIZE;
  p.stepStartTime = now;
  p.isStepping = true;
  p.stepFrame = (p.stepFrame + 1) % 2;

  if (state.partnerWorld && (p.gridX !== prevX || p.gridY !== prevY)) {
    const pw = state.partnerWorld;
    const prevPartnerX = pw.gridX;
    const prevPartnerY = pw.gridY;
    pw.startX = pw.pixelX;
    pw.startY = pw.pixelY;
    pw.gridX = prevX;
    pw.gridY = prevY;
    pw.targetX = prevX * TILE_SIZE;
    pw.targetY = prevY * TILE_SIZE;
    pw.dir = dir;

    if (state.eggWorld && state.eggWorld.active && !state.eggHatchAnim) {
      const ew = state.eggWorld;
      ew.startX = ew.pixelX;
      ew.startY = ew.pixelY;
      ew.gridX = prevPartnerX;
      ew.gridY = prevPartnerY;
      ew.targetX = prevPartnerX * TILE_SIZE;
      ew.targetY = prevPartnerY * TILE_SIZE;
    }
  }
}

function onSingleBlockStepLanded() {
  const p = state.playerWorld;
  const tile = getTileAt(p.gridX, p.gridY);
  updateOverworldHUD();

  if (typeof isFightingDojoEntranceTile === 'function' && isFightingDojoEntranceTile(p.gridX, p.gridY)) {
    if (typeof openFightingDojoModal === 'function') {
      openFightingDojoModal();
      return;
    }
  }

  if (typeof isIvoryInstituteEntranceTile === 'function' && isIvoryInstituteEntranceTile(p.gridX, p.gridY)) {
    if (typeof openIvoryInstituteModal === 'function') {
      openIvoryInstituteModal();
      return;
    }
  }

  if (typeof isChristmasTreeEntranceTile === 'function' && isChristmasTreeEntranceTile(p.gridX, p.gridY)) {
    if (typeof openChristmasTreeModal === 'function') {
      openChristmasTreeModal();
      return;
    }
  }

  if (typeof isBurjKhalifaEntranceTile === 'function' && isBurjKhalifaEntranceTile(p.gridX, p.gridY)) {
    if (typeof openBurjTowerDefenseModal === 'function') {
      openBurjTowerDefenseModal();
      return;
    }
  }

  if (typeof isFishingYachtEntranceTile === 'function' && isFishingYachtEntranceTile(p.gridX, p.gridY)) {
    if (typeof openFishingYachtModal === 'function') {
      openFishingYachtModal();
      return;
    }
  }

  if (isPortalTileOnCurrentMap(p.gridX, p.gridY)) {
    const destMapKey = getNextUnlockedPortalHub(state.currentMapId);
    if (WORLD_MAPS[destMapKey]) {
      if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
      else sfx.heal();
      state.busy = true;
      state.keysHeld = {};
      const destObj = WORLD_MAPS[destMapKey];
      runShutterTransition(`WARPING TO ${destObj.name}...`, () => {
        clearAreaLegendaryStateOnTransit();
        state.currentMapId = destMapKey;
        const respawnedLegendaries = rollLegendaryRespawnsForMap(state.currentMapId);
        placePlayerAndPartnerBelowPortal();
        sfx.startBGM(state.currentMapId);
        updateOverworldHUD();
        if (typeof saveGameProgress === 'function') saveGameProgress();
        const portalMsg = respawnedLegendaries.length > 0
          ? `A rare aura shimmers! ${respawnedLegendaries.join(', ')} respawned in ${destObj.name}!`
          : `Warped through the 2x2 Dimensional Portal to ${destObj.name}!`;
        setOverworldDialogue(
          portalMsg,
          respawnedLegendaries.length > 0 ? 'RARE RESPAWN (1%)' : destObj.name,
          respawnedLegendaries.length > 0 ? destObj.name : 'REGION PORTAL'
        );
        state.busy = false;
      });
      return;
    }
  }

  if (tile === 'E') {
    const exits = getCurrentMap().exits;
    let exitCfg = null;
    if (p.gridY === 0 && exits.north) exitCfg = exits.north;
    else if (p.gridY === MAP_ROWS - 1 && exits.south) exitCfg = exits.south;
    else if (p.gridX === 0 && exits.west) exitCfg = exits.west;
    else if (p.gridX === MAP_COLS - 1 && exits.east) exitCfg = exits.east;

    if (exitCfg && WORLD_MAPS[exitCfg.targetMap]) {
      sfx.blip();
      state.busy = true;
      state.keysHeld = {};
      const targetMapObj = WORLD_MAPS[exitCfg.targetMap];
      runShutterTransition(`ENTERING ${targetMapObj.name}...`, () => {
        clearAreaLegendaryStateOnTransit();
        state.currentMapId = exitCfg.targetMap;
        const respawnedLegendaries = rollLegendaryRespawnsForMap(state.currentMapId);
        teleportPlayerToGrid(exitCfg.spawnX, exitCfg.spawnY);
        sfx.startBGM(state.currentMapId);
        updateOverworldHUD();
        if (typeof saveGameProgress === 'function') saveGameProgress();
        const transitMsg = respawnedLegendaries.length > 0
          ? `A rare aura shimmers! ${respawnedLegendaries.join(', ')} respawned in ${targetMapObj.name}!`
          : `Entered ${targetMapObj.name}! Localized Berries, Evolutionary Stones, Ultra Beasts, and Paradox Pokemon have refreshed!`;
        setOverworldDialogue(
          transitMsg,
          respawnedLegendaries.length > 0 ? 'RARE RESPAWN (1%)' : targetMapObj.name,
          respawnedLegendaries.length > 0 ? targetMapObj.name : 'AREA TRANSIT'
        );
        state.busy = false;
      });
      return;
    }
  }

  if (state.eggWorld && state.eggWorld.active && !state.eggHatchAnim) {
    state.eggWorld.steps = (state.eggWorld.steps || 0) + 1;
    updateOverworldHUD();
    if (state.eggWorld.steps >= (state.eggWorld.maxSteps || OVERWORLD_EGG_STEPS_TO_HATCH)) {
      startOverworldEggHatchAnimation();
      return;
    }
  }

  if (typeof recordWalkStepAndCheckEvolution === 'function' && typeof getActivePlayer === 'function') {
    const activePartner = getActivePlayer();
    const walkEvo = recordWalkStepAndCheckEvolution(activePartner, 1);
    if (walkEvo) {
      updateOverworldHUD();
      if (walkEvo.ready) {
        startOverworldWalkEvolutionAnimation(activePartner, walkEvo.req.to);
        return;
      }
    }
  }

  if (tile === 'G' || tile === 'M' || tile === '~') {
    sfx.stepGrass();
    p.stepsSinceBattle++;
    if (Math.random() < 0.26 || p.stepsSinceBattle >= 5) {
      p.stepsSinceBattle = 0;
      triggerWildBattleFromOverworld();
    }
  } else if (tile === 'W' && isSurfUnlocked()) {
    sfx.stepGrass();
    p.stepsSinceBattle++;
    if (Math.random() < 0.22 || p.stepsSinceBattle >= 6) {
      p.stepsSinceBattle = 0;
      triggerWildBattleFromOverworld();
    }
  }
}

function overworldRenderLoop(now) {
  if (state.screen === 'OVERWORLD') {
    const p = state.playerWorld;

    if (p.isStepping) {
      const elapsed = now - p.stepStartTime;
      const rawT = Math.min(1, Math.max(0, elapsed / p.stepDurationMs));
      const easedT = easeInOutCubic(rawT);

      p.pixelX = p.startX + (p.targetX - p.startX) * easedT;
      p.pixelY = p.startY + (p.targetY - p.startY) * easedT;
      p.hopOffsetY = -Math.sin(rawT * Math.PI) * 2.5;

      if (state.eggWorld && state.eggWorld.active && !state.eggHatchAnim) {
        const ew = state.eggWorld;
        const eggMoving = (ew.startX !== ew.targetX || ew.startY !== ew.targetY);
        ew.pixelX = ew.startX + (ew.targetX - ew.startX) * easedT;
        ew.pixelY = ew.startY + (ew.targetY - ew.startY) * easedT;
        ew.hopOffsetY = eggMoving ? -Math.sin(rawT * Math.PI) * 3.0 : 0;
      }

      if (rawT >= 1) {
        p.pixelX = p.targetX;
        p.pixelY = p.targetY;
        p.hopOffsetY = 0;
        if (state.eggWorld && state.eggWorld.active && !state.eggHatchAnim) {
          state.eggWorld.pixelX = state.eggWorld.targetX;
          state.eggWorld.pixelY = state.eggWorld.targetY;
          state.eggWorld.hopOffsetY = 0;
        }
        p.isStepping = false;
        p.lastStepEndTime = now;
        onSingleBlockStepLanded();
      }
    } else if (!state.busy && !state.walkEvoAnim) {
      if (state.keysHeld['ArrowUp'] || state.keysHeld['KeyW'] || state.keysHeld['up']) initiateOneBlockStep('up');
      else if (state.keysHeld['ArrowDown'] || state.keysHeld['KeyS'] || state.keysHeld['down']) initiateOneBlockStep('down');
      else if (state.keysHeld['ArrowLeft'] || state.keysHeld['KeyA'] || state.keysHeld['left']) initiateOneBlockStep('left');
      else if (state.keysHeld['ArrowRight'] || state.keysHeld['KeyD'] || state.keysHeld['right']) initiateOneBlockStep('right');
    }

    updateRoamingOverworldPokemon(now);
    drawOverworldCanvas();
  }
  requestAnimationFrame(overworldRenderLoop);
}

function enterOverworldFromTitle() {
  if (state.busy) return;
  sfx.init();
  sfx.blip();
  applyOriginalRegionAreaNames();
  clearAreaLegendaryStateOnTransit();
  rollLegendaryRespawnsForMap(state.currentMapId);
  syncEggBehindPartner();
  spawnFloorItemsForCurrentMap();

  runShutterTransition('ENTERING OVERWORLD...', () => {
    state.screen = 'OVERWORLD';
    document.getElementById('titleScreenView').classList.add('hidden');
    document.getElementById('battleMasterContainer').classList.add('hidden');
    const ow = document.getElementById('overworldView');
    ow.classList.remove('hidden');
    ow.classList.add('flex');
    if (typeof syncCanvasAspect === 'function') syncCanvasAspect();
    sfx.startBGM(state.currentMapId);
    updateOverworldHUD();
  });
}

function updateRoamingOverworldPokemon(now) {
  if (typeof getCurrentMap !== 'function' || state.screen !== 'OVERWORLD' || state.busy || state.walkEvoAnim) return;
  const mapObj = getCurrentMap();
  if (!mapObj) return;

  const list = [
    ...(Array.isArray(mapObj.npcs) ? mapObj.npcs : []),
    ...(Array.isArray(mapObj.pokeNpcs) ? mapObj.pokeNpcs : [])
  ];

  const p = state.playerWorld;
  const pw = state.partnerWorld;
  const ew = state.eggWorld;

  list.forEach(npc => {
    if (!npc || (!npc.isMonster && !npc.monsterId)) return;
    if (npc.isDaycareDitto || npc.id === 'overworld_ditto_daycare') return;
    const rawMonId = (typeof getCanonicalLegendaryId === 'function')
      ? getCanonicalLegendaryId(npc)
      : String(npc.monsterId || npc.speciesId || npc.id || '').toLowerCase().replace(/^overworld_/, '');
    const isCatchableBoss = Boolean(
      npc.isLegendary ||
      npc.isUltraBeast ||
      npc.isParadox ||
      (typeof isLegendarySpeciesId === 'function' && isLegendarySpeciesId(rawMonId))
    );
    if (isCatchableBoss) return;
    if (npc.canRoam === false) return;
    if (typeof isNPCActiveOnMap === 'function' && !isNPCActiveOnMap(npc)) return;

    if (npc.homeX === undefined) npc.homeX = npc.x;
    if (npc.homeY === undefined) npc.homeY = npc.y;
    if (npc.pixelX === undefined) npc.pixelX = npc.x * TILE_SIZE;
    if (npc.pixelY === undefined) npc.pixelY = npc.y * TILE_SIZE;

    if (npc._roamStepping) {
      const elapsed = now - npc._roamStart;
      const rawT = Math.min(1, Math.max(0, elapsed / 320));
      const easedT = typeof easeInOutCubic === 'function' ? easeInOutCubic(rawT) : rawT;
      npc.pixelX = npc._roamFromX + (npc._roamToX - npc._roamFromX) * easedT;
      npc.pixelY = npc._roamFromY + (npc._roamToY - npc._roamFromY) * easedT;
      if (rawT >= 1) {
        npc.pixelX = npc._roamToX;
        npc.pixelY = npc._roamToY;
        npc._roamStepping = false;
        npc._nextRoamAt = now + 2200 + Math.random() * 2400;
      }
      return;
    }

    if (!npc._nextRoamAt) {
      npc._nextRoamAt = now + 1500 + Math.random() * 2500;
      return;
    }
    if (now < npc._nextRoamAt) return;

    const dirs = [
      { dx: 0, dy: -1, d: 'up' },
      { dx: 0, dy: 1,  d: 'down' },
      { dx: -1, dy: 0, d: 'left' },
      { dx: 1, dy: 0,  d: 'right' }
    ];
    for (let i = dirs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
    }

    let moved = false;
    for (const step of dirs) {
      const nx = npc.x + step.dx;
      const ny = npc.y + step.dy;
      if (Math.abs(nx - npc.homeX) > 2 || Math.abs(ny - npc.homeY) > 2) continue;
      if (nx <= 1 || nx >= MAP_COLS - 2 || ny <= 1 || ny >= MAP_ROWS - 2) continue;
      if (p && p.gridX === nx && p.gridY === ny) continue;
      if (pw && pw.gridX === nx && pw.gridY === ny) continue;
      if (ew && ew.active && ew.gridX === nx && ew.gridY === ny) continue;
      const tile = getTileAt(nx, ny);
      if (tile !== '.' && tile !== 'P' && tile !== 'G' && tile !== '~') continue;
      if (isPortalTileOnCurrentMap(nx, ny)) continue;
      if (isTileBlocked(nx, ny)) continue;

      npc._roamFromX = npc.x * TILE_SIZE;
      npc._roamFromY = npc.y * TILE_SIZE;
      npc.x = nx;
      npc.y = ny;
      npc._roamToX = nx * TILE_SIZE;
      npc._roamToY = ny * TILE_SIZE;
      npc.roamDir = step.d;
      npc._roamStart = now;
      npc._roamStepping = true;
      moved = true;
      break;
    }
    if (!moved) {
      npc._nextRoamAt = now + 1800 + Math.random() * 1800;
    }
  });
}

function startOverworldWalkEvolutionAnimation(playerMon, targetSpeciesId) {
  if (!playerMon || !targetSpeciesId) return;

  // Pause overworld movement and wait for SPACE / A button
  state.walkEvoAnim = true;
  state.keysHeld = {};
  if (state.playerWorld) state.playerWorld.isStepping = false;

  state.pendingWalkEvo = {
    mon: playerMon,
    oldId: playerMon.id,
    oldName: playerMon.name,
    targetSpeciesId: targetSpeciesId
  };

  if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') {
    sfx.blip();
  }

  const promptEl = document.getElementById('npcPromptBanner');
  if (promptEl) {
    promptEl.textContent = 'PRESS [SPACE] OR [A] TO EVOLVE!';
    promptEl.classList.remove('hidden');
  }

  setOverworldDialogue(
    `Look! ${playerMon.name} is evolving! [Press SPACE or A to continue]`,
    'EVOLUTION!',
    'PRESS SPACE'
  );
}

function triggerPendingWalkEvolution() {
  const pending = state.pendingWalkEvo;
  if (!pending) return;
  state.pendingWalkEvo = null;

  const { mon: playerMon, oldId, oldName, targetSpeciesId } = pending;
  state.busy = true;
  state.walkEvoAnim = true;
  state.keysHeld = {};

  const promptEl = document.getElementById('npcPromptBanner');
  if (promptEl) promptEl.classList.add('hidden');

  if (typeof sfx !== 'undefined') {
    if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
    else if (typeof sfx.blip === 'function') sfx.blip();
  }

  setOverworldDialogue(
    `${oldName} is evolving...`,
    'EVOLUTION!',
    'WALK EVOLUTION'
  );

  // Overworld partner animation: accelerating sprite swap + hop bounce directly on the map
  const totalDurationMs = 1600;
  const startTime = performance.now();
  let stepCount = 0;

  function runOverworldEvoFrame() {
    state.busy = true;
    state.keysHeld = {};
    const elapsed = performance.now() - startTime;

    if (elapsed < totalDurationMs) {
      stepCount++;
      const progress = elapsed / totalDurationMs;
      const showNew = (stepCount % 2 === 0);
      playerMon.id = showNew ? targetSpeciesId : oldId;
      if (state.partnerWorld) {
        state.partnerWorld.hopOffsetY = (stepCount % 2 === 0) ? -6 : 0;
      }
      const nextDelay = Math.max(60, Math.round(220 - progress * 160));
      setTimeout(runOverworldEvoFrame, nextDelay);
      return;
    }

    // Restore oldId briefly so evolveMonsterInstance performs the full clean evolution
    playerMon.id = oldId;
    if (state.partnerWorld) state.partnerWorld.hopOffsetY = 0;

    const evoMsg = evolveMonsterInstance(playerMon, targetSpeciesId);
    if (typeof syncAllUI === 'function') syncAllUI();
    updateOverworldHUD();
    if (typeof saveGameProgress === 'function') saveGameProgress();

    if (typeof sfx !== 'undefined' && typeof sfx.pokemonCry === 'function') {
      setTimeout(() => sfx.pokemonCry(playerMon.name), 200);
    }

    setOverworldDialogue(evoMsg, 'EVOLUTION!', playerMon.name);

    // Brief celebration pause before resuming overworld movement
    setTimeout(() => {
      state.walkEvoAnim = false;
      state.busy = false;
    }, 900);
  }

  runOverworldEvoFrame();
}