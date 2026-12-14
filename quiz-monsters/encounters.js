/********************************************************************
 * encounters.js
 * Module 5/5: Wild & Water Encounters (Hatch-Only Baby Exclusion,
 * Deep-Sea Freshwater Exclusion), Battle Entry/Exit & Transitions
 ********************************************************************/

function isEvolvedSpeciesId(speciesId) {
  if (typeof EVOLUTION_CHAINS === 'undefined' || !speciesId) return false;
  const clean = speciesId.toLowerCase();
  return Object.entries(EVOLUTION_CHAINS).some(([fromId, chain]) => {
    if (BABY_PRE_EVOLUTION_IDS.has(fromId.toLowerCase())) return false;
    const list = Array.isArray(chain) ? chain : [chain];
    return list.some(c => {
      if (Array.isArray(c.to)) return c.to.some(t => t.toLowerCase() === clean);
      return c.to && c.to.toLowerCase() === clean;
    });
  });
}

function pickWildEncounterSpeciesForCurrentTile() {
  const mapObj = getCurrentMap();
  const p = state.playerWorld;
  const standingTile = getTileAt(p.gridX, p.gridY);
  const isDeepSeaMap = DEEP_SEA_MAP_IDS.has(state.currentMapId);

  if (standingTile === 'W') {
    let waterList = (Array.isArray(mapObj.waterEncounters) && mapObj.waterEncounters.length > 0)
      ? mapObj.waterEncounters
      : (mapObj.encounters || []);

    let waterCandidates = waterList
      .map(id => MONSTER_SPECIES.find(m => m.id === id))
      .filter(m => m && !isLegendarySpeciesId(m.id) && !isHatchOnlyBabyId(m.id));

    if (!Array.isArray(mapObj.waterEncounters) || mapObj.waterEncounters.length === 0) {
      waterCandidates = waterCandidates.filter(m => m.type === 'WATER' || m.type === 'FLYING');
    }

    if (isDeepSeaMap) {
      waterCandidates = waterCandidates.filter(m => !FRESHWATER_ONLY_FISH_IDS.has(m.id));
    }

    if (waterCandidates.length > 0) {
      return waterCandidates[Math.floor(Math.random() * waterCandidates.length)];
    }
  }

  let candidateSpecies = (mapObj.encounters || [])
    .map(id => MONSTER_SPECIES.find(m => m.id === id))
    .filter(m => m && !isEvolvedSpeciesId(m.id) && !isLegendarySpeciesId(m.id) && !isHatchOnlyBabyId(m.id));

  if (isDeepSeaMap) {
    candidateSpecies = candidateSpecies.filter(m => !FRESHWATER_ONLY_FISH_IDS.has(m.id));
  }

  if (candidateSpecies.length === 0) {
    return MONSTER_SPECIES[0];
  }
  return candidateSpecies[Math.floor(Math.random() * candidateSpecies.length)];
}

function triggerWildBattleFromOverworld(forcedSpecies = null, isLegendaryEncounter = false) {
  if (state.busy || state.screen !== 'OVERWORLD') return;
  state.busy = true;
  state.keysHeld = {};
  state.pendingLegendaryChallengeId = null;

  let chosenSpecies = forcedSpecies;
  if (!chosenSpecies) {
    chosenSpecies = pickWildEncounterSpeciesForCurrentTile();
  }

  const cleanId = (chosenSpecies.id || '').toLowerCase();
  const isUB = ULTRA_BEAST_IDS.has(cleanId);
  const isParadox = (typeof PARADOX_MONSTER_IDS !== 'undefined') && PARADOX_MONSTER_IDS.has(cleanId);
  const isLeg = Boolean(isLegendaryEncounter || isUB || isParadox || isLegendarySpeciesId(cleanId));
  state.inLegendaryBattle = isLeg;

  sfx.stopBGM();
  sfx.encounterSiren();

  const overlay = document.getElementById('screenTransitionOverlay');
  const flash = document.getElementById('transitionFlash');
  const shutterTop = document.getElementById('shutterTop');
  const shutterBottom = document.getElementById('shutterBottom');
  const banner = document.getElementById('transitionCenterBanner');

  overlay.classList.remove('hidden');
  flash.classList.add('strobe-active');
  banner.querySelector('div').textContent = isUB
    ? `ULTRA BEAST ${chosenSpecies.name} APPEARED!`
    : (isParadox
      ? `PARADOX ${chosenSpecies.name} APPEARED!`
      : (isLeg ? `LEGENDARY ${chosenSpecies.name} BATTLE!` : `WILD ${chosenSpecies.name} APPEARED!`));

  setTimeout(() => {
    shutterTop.classList.remove('-translate-y-full');
    shutterBottom.classList.remove('translate-y-full');
    banner.classList.remove('opacity-0');
  }, 320);

  setTimeout(() => {
    state.screen = 'BATTLE';
    document.getElementById('overworldView').classList.add('hidden');
    document.getElementById('overworldView').classList.remove('flex');
    document.getElementById('battleMasterContainer').classList.remove('hidden');

    setupBattleEncounter(chosenSpecies);

    const reg = getRegionOfMapId(state.currentMapId);
    const regionalBattleTrack = isLeg
      ? 'LEGENDARY_BATTLE'
      : (reg === 'HABITAT' ? 'BATTLE' : `BATTLE_${reg}`);
    sfx.startBGM(sfx.tracks && sfx.tracks[regionalBattleTrack] ? regionalBattleTrack : 'BATTLE');

    shutterTop.classList.add('-translate-y-full');
    shutterBottom.classList.add('translate-y-full');
    banner.classList.add('opacity-0');
    flash.classList.remove('strobe-active');
  }, 880);

  setTimeout(() => {
    overlay.classList.add('hidden');
    state.busy = false;
  }, 1220);
}

function returnToOverworldFromBattle(statusMessage = null) {
  state.busy = true;
  if (state.timerInterval) clearInterval(state.timerInterval);

  if (state.enemy) {
    const legId = state.enemy.id.toLowerCase();
    const isRespawning = isParadoxOrUltraBeastId(legId);
    const isLeg = isLegendarySpeciesId(legId);
    const wasRespawned = Array.isArray(state.tempRespawnedLegendaries) &&
      (state.tempRespawnedLegendaries.includes(legId) || state.tempRespawnedLegendaries.includes(`overworld_${legId}`));
    const caughtNow = (typeof state.enemyCaughtInBattle === 'boolean')
      ? state.enemyCaughtInBattle
      : (!wasRespawned && state.dex.some(p => p.id.toLowerCase() === legId));
    const battleResolved = Boolean(state.enemy.hp <= 0 || caughtNow);

    // Hide defeated/caught Ultra Beast, Paradox, or Legendary for the remainder of the current map visit
    if ((isRespawning || isLeg) && battleResolved) {
      if (!Array.isArray(state.defeatedLegendariesInArea)) {
        state.defeatedLegendariesInArea = [];
      }
      if (!state.defeatedLegendariesInArea.includes(legId)) {
        state.defeatedLegendariesInArea.push(legId);
      }
      if (Array.isArray(state.tempRespawnedLegendaries)) {
        state.tempRespawnedLegendaries = state.tempRespawnedLegendaries.filter(
          id => id.toLowerCase() !== legId && id.toLowerCase() !== `overworld_${legId}`
        );
      }
    }
  }
  state.enemyCaughtInBattle = false;
  state.inLegendaryBattle = false;

  runShutterTransition('RETURNING TO AREA...', () => {
    state.screen = 'OVERWORLD';
    document.getElementById('battleMasterContainer').classList.add('hidden');
    const ow = document.getElementById('overworldView');
    ow.classList.remove('hidden');
    ow.classList.add('flex');
    if (typeof syncCanvasAspect === 'function') syncCanvasAspect();

    sfx.startBGM(state.currentMapId);
    syncAllUI();
    updateOverworldHUD();
    if (statusMessage) {
      setOverworldDialogue(statusMessage, 'BATTLE RESULT', 'EXPLORATION');
    }
    state.busy = false;

    checkMilestoneUnlocks();
    if (typeof checkAllMonstersCaughtCelebration === 'function') {
      checkAllMonstersCaughtCelebration();
    }
  });
}

let _shutterTransitionSeq = 0;

function runShutterTransition(bannerLabel, midCallback) {
  const overlay = document.getElementById('screenTransitionOverlay');
  const shutterTop = document.getElementById('shutterTop');
  const shutterBottom = document.getElementById('shutterBottom');
  const banner = document.getElementById('transitionCenterBanner');

  const seq = ++_shutterTransitionSeq;
  let closedDone = false;

  overlay.classList.add('hidden');
  banner.querySelector('div').textContent = bannerLabel;

  const rafId = requestAnimationFrame(() => {
    // Ignore stale rAF if the user swiped away and the timeouts already finished
    if (closedDone || seq !== _shutterTransitionSeq) return;
    overlay.classList.remove('hidden');
    shutterTop.classList.remove('-translate-y-full');
    shutterBottom.classList.remove('translate-y-full');
    banner.classList.remove('opacity-0');
  });

  setTimeout(() => {
    if (seq !== _shutterTransitionSeq) return;
    closedDone = true;
    cancelAnimationFrame(rafId);
    if (midCallback) midCallback();
    shutterTop.classList.add('-translate-y-full');
    shutterBottom.classList.add('translate-y-full');
    banner.classList.add('opacity-0');
  }, 360);

  setTimeout(() => {
    if (seq !== _shutterTransitionSeq) return;
    closedDone = true;
    cancelAnimationFrame(rafId);
    overlay.classList.add('hidden');
  }, 700);
}

const _canonicalInteractWithFacingNPC = interactWithFacingNPC;
try {
  window.interactWithFacingNPC = interactWithFacingNPC;
} catch (e) {}