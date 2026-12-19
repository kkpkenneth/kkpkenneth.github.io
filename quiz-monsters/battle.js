/********************************************************************
 * battle.js
 * Trivia Combat Engine, Auto-Switch on Faint, Fainted Partner Block,
 * Professor Oak Older-Duplicate Transfer (Zero Duplicate Species in Dex),
 * Regional Trivia Routing (Chroma Archipelago, East Asia, West Europe),
 * VISUAL_QUESTIONS 16x16 Clue Pop-up, 300->1 HP Linear Catch Rate
 * & EXP Bar Animation
 ********************************************************************/

const ELEMENT_TYPES = {
  NORMAL:   { id: 'NORMAL',   name: 'Normal',   subject: 'Common Sense',                 btnClass: 'bg-slate-500 hover:bg-slate-400 text-white', badgeClass: 'bg-slate-500' },
  FIRE:     { id: 'FIRE',     name: 'Fire',     subject: 'Languages',                    btnClass: 'bg-orange-600 hover:bg-orange-500 text-white', badgeClass: 'bg-orange-600' },
  ELECTRIC: { id: 'ELECTRIC', name: 'Electric', subject: 'Mathematics',                  btnClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold', badgeClass: 'bg-amber-500' },
  GRASS:    { id: 'GRASS',    name: 'Grass',    subject: 'Biology',                      btnClass: 'bg-emerald-600 hover:bg-emerald-500 text-white', badgeClass: 'bg-emerald-600' },
  POISON:   { id: 'POISON',   name: 'Poison',   subject: 'Chemistry',                    btnClass: 'bg-purple-700 hover:bg-purple-600 text-white', badgeClass: 'bg-purple-700' },
  ROCK:     { id: 'ROCK',     name: 'Rock',     subject: 'Physics',                      btnClass: 'bg-amber-800 hover:bg-amber-700 text-white', badgeClass: 'bg-amber-800' },
  GROUND:   { id: 'GROUND',   name: 'Ground',   subject: 'Earth & Space Science',        btnClass: 'bg-yellow-700 hover:bg-yellow-600 text-white', badgeClass: 'bg-yellow-700' },
  GHOST:    { id: 'GHOST',    name: 'Ghost',    subject: 'History',                      btnClass: 'bg-indigo-900 hover:bg-indigo-800 text-white', badgeClass: 'bg-indigo-900' },
  WATER:    { id: 'WATER',    name: 'Water',    subject: 'Geography',                    btnClass: 'bg-blue-600 hover:bg-blue-500 text-white', badgeClass: 'bg-blue-600' },
  ICE:      { id: 'ICE',      name: 'Ice',      subject: 'Civics & Law',                 btnClass: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold', badgeClass: 'bg-cyan-500' },
  DARK:     { id: 'DARK',     name: 'Dark',     subject: 'Economics & Business',         btnClass: 'bg-zinc-800 hover:bg-zinc-700 text-white', badgeClass: 'bg-zinc-800' },
  FIGHTING: { id: 'FIGHTING', name: 'Fighting', subject: 'Physical & Health Education',  btnClass: 'bg-red-700 hover:bg-red-600 text-white', badgeClass: 'bg-red-700' },
  FAIRY:    { id: 'FAIRY',    name: 'Fairy',    subject: 'Visual Arts',                  btnClass: 'bg-rose-400 hover:bg-rose-300 text-slate-950 font-bold', badgeClass: 'bg-rose-400' },
  BUG:      { id: 'BUG',      name: 'Bug',      subject: 'Music',                        btnClass: 'bg-lime-600 hover:bg-lime-500 text-slate-950 font-bold', badgeClass: 'bg-lime-600' },
  DRAGON:   { id: 'DRAGON',   name: 'Dragon',   subject: 'Drama & Dance',                btnClass: 'bg-blue-900 hover:bg-blue-800 text-white', badgeClass: 'bg-blue-900' },
  STEEL:    { id: 'STEEL',    name: 'Steel',    subject: 'Computer Science & Coding',    btnClass: 'bg-slate-400 hover:bg-slate-300 text-slate-950 font-bold', badgeClass: 'bg-slate-400' },
  FLYING:   { id: 'FLYING',   name: 'Flying',   subject: 'Applied Design & Trades',      btnClass: 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold', badgeClass: 'bg-sky-500' },
  PSYCHIC:  { id: 'PSYCHIC',  name: 'Psychic',  subject: 'Career & Life Education',      btnClass: 'bg-pink-600 hover:bg-pink-500 text-white', badgeClass: 'bg-pink-600' }
};

function getEffectiveness(atkType, defType) {
  const chart = {
    NORMAL: { ROCK: 0.5, STEEL: 0.5, GHOST: 0 },
    FIRE: { GRASS: 2, ICE: 2, BUG: 2, STEEL: 2, WATER: 0.5, FIRE: 0.5, ROCK: 0.5, DRAGON: 0.5 },
    WATER: { FIRE: 2, GROUND: 2, ROCK: 2, WATER: 0.5, GRASS: 0.5, DRAGON: 0.5 },
    GRASS: { WATER: 2, GROUND: 2, ROCK: 2, FIRE: 0.5, GRASS: 0.5, POISON: 0.5, FLYING: 0.5, BUG: 0.5, DRAGON: 0.5, STEEL: 0.5 },
    ELECTRIC: { WATER: 2, FLYING: 2, ELECTRIC: 0.5, GRASS: 0.5, DRAGON: 0.5, GROUND: 0 },
    ICE: { GRASS: 2, GROUND: 2, FLYING: 2, DRAGON: 2, FIRE: 0.5, WATER: 0.5, ICE: 0.5, STEEL: 0.5 },
    FIGHTING: { NORMAL: 2, ICE: 2, ROCK: 2, DARK: 2, STEEL: 2, POISON: 0.5, FLYING: 0.5, PSYCHIC: 0.5, BUG: 0.5, FAIRY: 0.5, GHOST: 0 },
    POISON: { GRASS: 2, FAIRY: 2, POISON: 0.5, GROUND: 0.5, ROCK: 0.5, GHOST: 0.5, STEEL: 0 },
    GROUND: { FIRE: 2, ELECTRIC: 2, POISON: 2, ROCK: 2, STEEL: 2, GRASS: 0.5, BUG: 0.5, FLYING: 0 },
    FLYING: { GRASS: 2, FIGHTING: 2, BUG: 2, ELECTRIC: 0.5, ROCK: 0.5, STEEL: 0.5 },
    PSYCHIC: { FIGHTING: 2, POISON: 2, PSYCHIC: 0.5, STEEL: 0.5, DARK: 0 },
    BUG: { GRASS: 2, PSYCHIC: 2, DARK: 2, FIRE: 0.5, FIGHTING: 0.5, POISON: 0.5, FLYING: 0.5, GHOST: 0.5, STEEL: 0.5, FAIRY: 0.5 },
    ROCK: { FIRE: 2, ICE: 2, FLYING: 2, BUG: 2, FIGHTING: 0.5, GROUND: 0.5, STEEL: 0.5 },
    GHOST: { PSYCHIC: 2, GHOST: 2, DARK: 0.5, NORMAL: 0 },
    DRAGON: { DRAGON: 2, STEEL: 0.5, FAIRY: 0 },
    DARK: { PSYCHIC: 2, GHOST: 2, FIGHTING: 0.5, DARK: 0.5, FAIRY: 0.5 },
    STEEL: { ICE: 2, ROCK: 2, FAIRY: 2, FIRE: 0.5, WATER: 0.5, ELECTRIC: 0.5, STEEL: 0.5 },
    FAIRY: { FIGHTING: 2, DRAGON: 2, DARK: 2, FIRE: 0.5, POISON: 0.5, STEEL: 0.5 }
  };
  if (chart[atkType] && chart[atkType][defType] !== undefined) {
    return chart[atkType][defType];
  }
  return 1.0;
}

function createMonsterInstance(template) {
  const liveSpecies = (typeof MONSTER_SPECIES !== 'undefined' ? MONSTER_SPECIES.find(m => m.id === template.id) : null) || template;
  const allTypes = Object.keys(ELEMENT_TYPES);
  const charSum = liveSpecies.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const consistentRandomType = allTypes[charSum % allTypes.length];

  return {
    ...structuredClone(liveSpecies),
    maxHp: liveSpecies.baseHp || template.baseHp || 100,
    hp: liveSpecies.baseHp || template.baseHp || 100,
    evoWins: template.evoWins || 0,
    consistentRandomType: consistentRandomType === liveSpecies.type ? allTypes[(charSum + 1) % allTypes.length] : consistentRandomType
  };
}

// Removes any older duplicate of the same species (sent to Professor Oak)
// while keeping the newest caught/evolved instance and preserving activeDexIndex
function deduplicateDexKeepNewest(preferredMon = null) {
  if (!state || !Array.isArray(state.dex) || state.dex.length <= 1) return false;
  const currentActiveMon = preferredMon || state.dex[state.activeDexIndex] || state.dex[0];

  const seenIds = new Set();
  const uniqueReversed = [];
  let hadDuplicate = false;

  for (let i = state.dex.length - 1; i >= 0; i--) {
    const mon = state.dex[i];
    if (!mon || !mon.id) continue;
    const key = mon.id.toLowerCase();
    if (seenIds.has(key)) {
      hadDuplicate = true;
      continue;
    }
    seenIds.add(key);
    uniqueReversed.push(mon);
  }

  if (hadDuplicate) {
    state.dex = uniqueReversed.reverse();
    if (currentActiveMon) {
      const newIdx = state.dex.findIndex(m => m.id.toLowerCase() === currentActiveMon.id.toLowerCase());
      state.activeDexIndex = newIdx !== -1 ? newIdx : 0;
    } else {
      state.activeDexIndex = Math.min(state.activeDexIndex, state.dex.length - 1);
    }
  }
  return hadDuplicate;
}

function clearPartyTransformations() {
  if (!state.dex) return;
  state.dex.forEach(m => {
    delete m.transformedSpeciesId;
    delete m.transformedType;
    delete m.transformedRandomType;
  });
}

function getActivePlayer() {
  if (!state.dex || state.dex.length === 0) {
    state.dex = [createMonsterInstance(MONSTER_SPECIES[0])];
    state.activeDexIndex = 0;
  }
  deduplicateDexKeepNewest();

  if (state.activeDexIndex >= state.dex.length) state.activeDexIndex = 0;

  if (state.dex[state.activeDexIndex].hp <= 0) {
    const healthyIdx = state.dex.findIndex(m => m.hp > 0);
    if (healthyIdx !== -1) {
      state.activeDexIndex = healthyIdx;
    }
  }

  const dexMon = state.dex[state.activeDexIndex];
  const liveSpecies = MONSTER_SPECIES.find(m => m.id === dexMon.id);
  if (liveSpecies) {
    dexMon.name = liveSpecies.name;
    dexMon.type = liveSpecies.type;
  }
  return dexMon;
}

function findNextHealthyPartnerIndex() {
  if (!state.dex || state.dex.length === 0) return -1;
  const healthyIndices = [];
  for (let i = 0; i < state.dex.length; i++) {
    if (i !== state.activeDexIndex && state.dex[i].hp > 0) {
      healthyIndices.push(i);
    }
  }
  if (healthyIndices.length === 0) return -1;
  return healthyIndices[Math.floor(Math.random() * healthyIndices.length)];
}

function handleActivePartnerFainted() {
  const faintedMon = getActivePlayer();
  faintedMon.hp = 0;
  delete faintedMon.transformedSpeciesId;
  delete faintedMon.transformedType;
  delete faintedMon.transformedRandomType;

  const nextIdx = findNextHealthyPartnerIndex();
  if (nextIdx !== -1) {
    state.activeDexIndex = nextIdx;
    const newPartner = getActivePlayer();
    const playerWrapper = document.getElementById('playerSpriteWrapper');
    if (playerWrapper) {
      playerWrapper.innerHTML = renderMonsterSVG(newPartner);
      triggerSpriteAnimation('player', 'anim-lunge-player');
    }
    sfx.pokemonCry(newPartner.name);
    if (typeof saveGameProgress === 'function') saveGameProgress();
    syncAllUI();

    const partnerCall = (typeof getPokemonCallText === 'function') ? getPokemonCallText(newPartner.name) : `${newPartner.name}!`;
    setDialogue(`${faintedMon.name} fainted! Go, ${newPartner.name}! "${partnerCall}"`, 'PARTNER SWITCHED!');
    setTimeout(() => {
      state.busy = false;
    }, 1000);
  } else {
    clearPartyTransformations();
    state.dex.forEach(m => { m.hp = m.maxHp; });
    syncAllUI();
    setDialogue(`${faintedMon.name} fainted! All your partners are exhausted! Returning to Nurse Joy...`, 'PARTY FAINTED');
    setTimeout(() => {
      state.currentMapId = 'VILLAGE';
      teleportPlayerToGrid(14, 6);
      returnToOverworldFromBattle('Nurse Joy restored all your Pokemon to full HP!');
    }, 1600);
  }
}

function calculateCatchProbability(enemy) {
  if (!enemy) return 0.25;
  const currentHp = Math.max(1, Math.min(300, enemy.hp));
  const rawProb = 0.01 + ((300 - currentHp) / 299) * 0.98;
  return Math.min(0.99, Math.max(0.01, Math.round(rawProb * 100) / 100));
}

function setupBattleEncounter(chosenSpecies) {
  clearPartyTransformations();

  let activePlayer = getActivePlayer();
  if (activePlayer.hp <= 0) {
    const healthyIdx = findNextHealthyPartnerIndex();
    if (healthyIdx !== -1) {
      state.activeDexIndex = healthyIdx;
      activePlayer = getActivePlayer();
    } else {
      activePlayer.hp = activePlayer.maxHp;
    }
  }

  state.enemy = createMonsterInstance(chosenSpecies);
  state.enemyCaughtInBattle = false;

  const enemyWrapper = document.getElementById('enemySpriteWrapper');
  const playerWrapper = document.getElementById('playerSpriteWrapper');

  if (enemyWrapper) {
    enemyWrapper.innerHTML = renderMonsterSVG(state.enemy);
    enemyWrapper.style.boxShadow = 'none';
    enemyWrapper.style.filter = 'none';
    enemyWrapper.style.transform = 'scale(1)';
    enemyWrapper.style.opacity = '1';
  }
  if (playerWrapper) {
    playerWrapper.innerHTML = renderMonsterSVG(activePlayer);
    playerWrapper.style.boxShadow = 'none';
    playerWrapper.style.filter = 'none';
    playerWrapper.style.transform = 'scale(1)';
    playerWrapper.style.opacity = '1';
  }

  setTimeout(() => sfx.pokemonCry(state.enemy.name), 350);

  showCommandView();
  const enemyCall = (typeof getPokemonCallText === 'function') ? getPokemonCallText(state.enemy.name) : `${state.enemy.name}!`;
  const wNote = state.activeSpecialWeather ? ` [${getActiveWeatherLabel(state.activeSpecialWeather)} IS IN EFFECT!]` : '';
  setDialogue(`Wild ${state.enemy.name} (${state.enemy.type}) appeared! "${enemyCall}"${wNote}`, 'WILD ENCOUNTER');
  syncAllUI();
}

function getHpColorClass(ratio) {
  if (ratio > 0.5) return 'bg-emerald-500';
  if (ratio > 0.22) return 'bg-amber-400';
  return 'bg-red-500 animate-pulse';
}

function syncAllUI() {
  const player = getActivePlayer();
  const enemy = state.enemy;
  const effectivePlayerType = player.transformedType || player.type;

  document.getElementById('playerName').textContent = player.name;
  document.getElementById('playerLevel').textContent = `Lv${player.level}`;
  const pTypeInfo = ELEMENT_TYPES[effectivePlayerType];
  const pBadge = document.getElementById('playerTypeBadge');
  pBadge.textContent = pTypeInfo ? pTypeInfo.name : effectivePlayerType;
  pBadge.className = `text-[7px] sm:text-[9px] px-1 sm:px-1.5 py-0.5 rounded text-white font-bold ${pTypeInfo ? pTypeInfo.badgeClass : 'bg-slate-700'}`;

  const pRatio = Math.max(0, player.hp / player.maxHp);
  const pBar = document.getElementById('playerHpBar');
  pBar.style.width = `${pRatio * 100}%`;
  pBar.className = `h-full transition-all duration-500 ease-out ${getHpColorClass(pRatio)}`;
  document.getElementById('playerHpNumbers').textContent = `${Math.max(0, player.hp)}/${player.maxHp}`;

  let evoContainer = document.getElementById('playerEvoBarWrap');
  const expReq = (typeof getExpEvolutionRequirement === 'function') ? getExpEvolutionRequirement(player.id) : null;

  if (!expReq) {
    if (evoContainer) {
      evoContainer.classList.add('hidden');
    }
  } else {
    if (!evoContainer) {
      const hpNumbersRow = document.getElementById('playerHpNumbers')?.parentElement;
      if (hpNumbersRow && hpNumbersRow.parentElement) {
        evoContainer = document.createElement('div');
        evoContainer.id = 'playerEvoBarWrap';
        evoContainer.className = 'w-full mt-1';
        hpNumbersRow.parentElement.appendChild(evoContainer);
      }
    }
    if (evoContainer) {
      evoContainer.classList.remove('hidden');
      if (!document.getElementById('playerEvoBar')) {
        evoContainer.innerHTML = `
          <div class="w-full bg-slate-900 p-0.5 rounded border border-slate-950 flex items-center gap-1">
            <span class="text-[6px] sm:text-[7px] text-purple-300 font-bold px-0.5">EVO</span>
            <div class="w-full h-1.5 bg-slate-700 rounded-sm overflow-hidden">
              <div id="playerEvoBar" class="h-full bg-purple-500 transition-all duration-500" style="width: 0%;"></div>
            </div>
            <span id="playerEvoText" class="text-[6px] sm:text-[7px] text-purple-200 px-0.5 shrink-0">0/3</span>
          </div>
        `;
      }
    }

    const evoBar = document.getElementById('playerEvoBar');
    const evoText = document.getElementById('playerEvoText');
    if (evoBar && evoText && !evoBar.classList.contains('anim-exp-gain')) {
      const wins = Math.min(expReq.winsNeeded, player.evoWins || 0);
      evoBar.style.width = `${(wins / expReq.winsNeeded) * 100}%`;
      evoText.textContent = `EXP ${wins}/${expReq.winsNeeded}`;
    }
  }

  const atkBonus = Math.min(6, state.streak);
  const atkMult = (1 + atkBonus * 0.15).toFixed(2);
  document.getElementById('playerAtkStage').textContent = `ATK: +${atkBonus}`;

  document.getElementById('streakCountText').textContent = `${state.streak} (${atkMult}x)`;
  document.getElementById('dexCountText').textContent = `${state.dex.length}/${MONSTER_SPECIES.length}`;
  document.getElementById('btnSwitchSub').textContent = `DEX (${state.dex.length}/${MONSTER_SPECIES.length})`;

  if (typeof syncWorldMapButtonState === 'function') {
    syncWorldMapButtonState();
  }
  syncBattleWeatherUI();

  if (enemy) {
    document.getElementById('enemyName').textContent = enemy.name;
    document.getElementById('enemyLevel').textContent = `Lv${enemy.level}`;
    const eTypeInfo = ELEMENT_TYPES[enemy.type];
    const eBadge = document.getElementById('enemyTypeBadge');
    eBadge.textContent = eTypeInfo ? eTypeInfo.name : enemy.type;
    eBadge.className = `text-[7px] sm:text-[9px] px-1 sm:px-1.5 py-0.5 rounded text-white font-bold ${eTypeInfo ? eTypeInfo.badgeClass : 'bg-slate-700'}`;

    const alreadyOwned = state.dex.some(p => p.id === enemy.id);
    document.getElementById('enemyCaughtIcon').classList.toggle('hidden', !alreadyOwned);

    const eRatio = Math.max(0, enemy.hp / enemy.maxHp);
    const eBar = document.getElementById('enemyHpBar');
    eBar.style.width = `${eRatio * 100}%`;
    eBar.className = `h-full transition-all duration-500 ease-out ${getHpColorClass(eRatio)}`;
    document.getElementById('enemyHpNumbers').textContent = `${Math.max(0, enemy.hp)}/${enemy.maxHp}`;

    const catchProb = Math.round(calculateCatchProbability(enemy) * 100);
    const oddsLabel = document.getElementById('enemyCaptureOddsText');
    oddsLabel.textContent = `CATCH: ${catchProb}%`;
    document.getElementById('btnBallSub').textContent = `${catchProb}% CATCH RATE`;

    if (catchProb >= 75) oddsLabel.className = 'text-emerald-700 font-bold';
    else if (catchProb >= 45) oddsLabel.className = 'text-amber-700 font-bold';
    else oddsLabel.className = 'text-slate-600';
  }
}

function setDialogue(text, badgeText = 'BATTLE LOG') {
  if (state.typewriterTimer) clearInterval(state.typewriterTimer);
  const el = document.getElementById('dialogueText');
  document.getElementById('battleHintBadge').textContent = badgeText;
  el.textContent = '';
  let idx = 0;
  state.typewriterTimer = setInterval(() => {
    el.textContent += text.charAt(idx);
    idx++;
    if (idx >= text.length) clearInterval(state.typewriterTimer);
  }, 14);
}

function spawnFloatingText(target, text, colorClass = 'text-amber-300') {
  const container = document.getElementById(target === 'enemy' ? 'enemyFloatContainer' : 'playerFloatContainer');
  const badge = document.createElement('div');
  badge.className = `floating-dmg text-xs sm:text-sm font-bold ${colorClass} whitespace-nowrap`;
  badge.textContent = text;
  container.innerHTML = '';
  container.appendChild(badge);
  setTimeout(() => { if (badge.parentNode) badge.remove(); }, 1150);
}

function triggerSpriteAnimation(target, animClass) {
  const wrapper = document.getElementById(target === 'enemy' ? 'enemySpriteWrapper' : 'playerSpriteWrapper');
  if (!wrapper) return;
  wrapper.classList.remove('anim-idle', 'anim-hit', 'anim-lunge-player', 'anim-lunge-enemy', 'anim-ball-throw', 'anim-ball-shake');
  void wrapper.offsetWidth;
  wrapper.classList.add(animClass);

  if (typeof wrapper.animate === 'function') {
    if (animClass === 'anim-lunge-player') {
      wrapper.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: 'translate(28px, -16px) scale(1.12)' },
        { transform: 'translate(0, 0) scale(1)' }
      ], { duration: 380, easing: 'ease-in-out' });
    } else if (animClass === 'anim-lunge-enemy') {
      wrapper.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: 'translate(-28px, 16px) scale(1.12)' },
        { transform: 'translate(0, 0) scale(1)' }
      ], { duration: 380, easing: 'ease-in-out' });
    }
  }

  setTimeout(() => {
    wrapper.classList.remove(animClass);
    wrapper.classList.add('anim-idle');
  }, 580);
}

function hideAllBottomViews() {
  if (typeof hideDexPartnerTooltip === 'function') hideDexPartnerTooltip();
  document.getElementById('commandView').classList.add('hidden');
  document.getElementById('moveSelectView').classList.add('hidden');
  document.getElementById('quizCombatView').classList.add('hidden');
  document.getElementById('dexSwitchView').classList.add('hidden');
}

function setEvolutionActionLock(isLocked, pokemonName = 'PARTNER') {
  const actionIds = ['btnFight', 'btnBall', 'btnSwitch', 'btnRun'];
  const firstBtn = document.getElementById('btnFight');
  const gridContainer = firstBtn ? firstBtn.parentElement : null;

  actionIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.disabled = isLocked;
    if (isLocked) el.classList.add('hidden');
    else el.classList.remove('hidden');
  });

  if (!gridContainer) return;

  let evolveBtn = document.getElementById('btnMergedEvolve');
  if (isLocked) {
    if (!evolveBtn) {
      evolveBtn = document.createElement('button');
      evolveBtn.id = 'btnMergedEvolve';
      evolveBtn.type = 'button';
      evolveBtn.className = 'col-span-2 pixel-btn bg-purple-600 hover:bg-purple-500 text-amber-300 p-4 flex flex-col items-center justify-center gap-1.5';
      evolveBtn.addEventListener('click', () => {
        handleEvolutionConfirmationStep();
      });
      gridContainer.appendChild(evolveBtn);
    }
    evolveBtn.disabled = false;
    evolveBtn.classList.remove('hidden');
    evolveBtn.innerHTML = `
      <span class="text-sm sm:text-base font-bold tracking-wider">EVOLVE ${pokemonName}!</span>
      <span class="text-[8px] sm:text-[9px] text-purple-100">TAP TO COMPLETE EVOLUTION</span>
    `;
  } else if (evolveBtn) {
    evolveBtn.disabled = true;
    evolveBtn.classList.add('hidden');
  }
}

function showCommandView() {
  hideAllBottomViews();
  document.getElementById('commandView').classList.remove('hidden');
  if (!state.waitingForEvolutionConfirmation) {
    setEvolutionActionLock(false);
  }
}

function showMoveSelectView() {
  if (state.busy) return;
  sfx.blip();
  hideAllBottomViews();
  document.getElementById('moveSelectView').classList.remove('hidden');
  renderMoveButtons();
}

function executeDittoTransform() {
  if (state.busy) return;
  const player = getActivePlayer();
  const enemy = state.enemy;
  if (!enemy) return;

  state.busy = true;
  if (typeof sfx.transformEffect === 'function') {
    sfx.transformEffect();
  } else {
    sfx.pokemonCry(enemy.name);
  }

  const playerWrapper = document.getElementById('playerSpriteWrapper');
  let blinks = 0;
  const maxBlinks = 6;

  const blinkTimer = setInterval(() => {
    if (playerWrapper) {
      playerWrapper.style.opacity = (blinks % 2 === 0) ? '0.1' : '1';
    }
    blinks++;
    if (blinks >= maxBlinks) {
      clearInterval(blinkTimer);
      if (playerWrapper) playerWrapper.style.opacity = '1';

      player.transformedSpeciesId = enemy.id;
      player.transformedType = enemy.type;
      player.transformedRandomType = enemy.consistentRandomType;

      if (playerWrapper) {
        playerWrapper.innerHTML = renderMonsterSVG(enemy.id);
      }
      sfx.pokemonCry(enemy.name);
      spawnFloatingText('player', 'TRANSFORMED!', 'text-purple-300');
      syncAllUI();
      renderMoveButtons();
      setDialogue(`${player.name} transformed into ${enemy.name} and copied its moveset completely!`, 'TRANSFORM');
      state.busy = false;
    }
  }, 85);
}

function renderMoveButtons() {
  const grid = document.getElementById('moveButtonsGrid');
  grid.innerHTML = '';
  const player = getActivePlayer();
  const enemy = state.enemy;

  const activeType = player.transformedType || player.type;
  const secondaryType = player.transformedRandomType || player.consistentRandomType || 'NORMAL';
  const primarySubject = ELEMENT_TYPES[activeType] ? ELEMENT_TYPES[activeType].subject : 'General';
  const isUntransformedDitto = player.id === 'ditto' && !player.transformedSpeciesId;

  const moveConfigs = [
    { title: 'NORMAL STRIKE', typeId: 'NORMAL', diff: 1, desc: 'Everyday Logic (Lv1 - Normal)', isVisual: false },
    { title: `${activeType} EASY STRIKE`, typeId: activeType, diff: 1, desc: `${primarySubject} (Lv1 - Easy STAB)`, isVisual: false },
    { title: `${activeType} MEDIUM STRIKE`, typeId: activeType, diff: 2, desc: `${primarySubject} (Lv2 - Medium STAB)`, isVisual: false },
    isUntransformedDitto
      ? { title: 'TRANSFORM', typeId: 'NORMAL', diff: 1, isTransform: true, desc: `Morph into ${enemy ? enemy.name : 'Enemy'} & copy moves`, isVisual: false }
      : { title: `${secondaryType} WILD STRIKE`, typeId: secondaryType, diff: 2, desc: 'Visual Identification Clue (Lv2 - Wild Move)', isVisual: true }
  ];

  moveConfigs.forEach(cfg => {
    const typeObj = ELEMENT_TYPES[cfg.typeId] || { name: cfg.typeId, btnClass: 'bg-slate-700 hover:bg-slate-600 text-white' };
    const mult = cfg.isTransform ? 1 : getEffectiveness(cfg.typeId, enemy.type);
    const hasStab = !cfg.isTransform && cfg.typeId === activeType && cfg.typeId !== 'NORMAL';

    let effLabel = cfg.isTransform ? 'MORPH' : '1x';
    let effBadgeClass = cfg.isTransform ? 'bg-purple-300 text-slate-950 font-bold animate-pulse' : 'bg-slate-900/40 text-white';
    if (!cfg.isTransform) {
      if (mult === 0) {
        effLabel = 'NO EFFECT (0x)';
        effBadgeClass = 'bg-slate-950 text-slate-400';
      } else if (mult > 1) {
        effLabel = 'SUPER (2x!)';
        effBadgeClass = 'bg-yellow-300 text-slate-950 animate-pulse';
      } else if (mult < 1) {
        effLabel = 'NOT VERY (0.5x)';
        effBadgeClass = 'bg-slate-800/70 text-slate-300';
      }
    }

    const btn = document.createElement('button');
    btn.className = `pixel-btn ${typeObj.btnClass} p-2.5 sm:p-3 flex flex-col justify-between text-left gap-1.5`;
    btn.innerHTML = `
      <div class="flex items-center justify-between w-full gap-1">
        <span class="text-xs sm:text-sm font-bold">${cfg.title}</span>
        ${cfg.isTransform ? '<span class="text-[8px] px-1.5 py-0.5 rounded bg-white/90 text-slate-950 font-bold">NORMAL</span>' : (hasStab ? '<span class="text-[8px] px-1.5 py-0.5 rounded bg-white/90 text-slate-950 font-bold">STAB</span>' : '')}
      </div>
      <div class="flex items-center justify-between w-full gap-1">
        <span class="text-[8px] sm:text-[9px] opacity-95">${cfg.desc}</span>
        <span class="text-[8px] px-1.5 py-0.5 rounded font-bold ${effBadgeClass}">${effLabel}</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      if (cfg.isTransform) {
        executeDittoTransform();
      } else {
        startElementalTriviaAttack(cfg.typeId, cfg.diff, cfg.isVisual);
      }
    });
    grid.appendChild(btn);
  });
}

function pickRandomQuestion(elementType = null, difficulty = null) {
  const mapId = (typeof state !== 'undefined' && state) ? state.currentMapId : null;
  const resolvedRegion = (typeof getRegionOfMapId === 'function' && mapId)
    ? getRegionOfMapId(mapId)
    : null;

  const inMapSet = (setName) => {
    try {
      const s = (typeof globalThis !== 'undefined' && globalThis[setName]) ||
        (typeof window !== 'undefined' && window[setName]);
      return Boolean(s && typeof s.has === 'function' && mapId && s.has(mapId));
    } catch (e) {
      return false;
    }
  };

  const getBank = (bankName) => {
  try {
    let arr;
    switch (bankName) {
      case 'OG_REGION_QUESTIONS': arr = typeof OG_REGION_QUESTIONS !== 'undefined' ? OG_REGION_QUESTIONS : undefined; break;
      case 'EAST_ASIA_QUESTIONS': arr = typeof EAST_ASIA_QUESTIONS !== 'undefined' ? EAST_ASIA_QUESTIONS : undefined; break;
      case 'ASIA_QUESTIONS': arr = typeof ASIA_QUESTIONS !== 'undefined' ? ASIA_QUESTIONS : undefined; break;
      case 'WEST_EUROPE_QUESTIONS': arr = typeof WEST_EUROPE_QUESTIONS !== 'undefined' ? WEST_EUROPE_QUESTIONS : undefined; break;
      case 'EUROPE_QUESTIONS': arr = typeof EUROPE_QUESTIONS !== 'undefined' ? EUROPE_QUESTIONS : undefined; break;
      case 'NORTH_AMERICA_QUESTIONS': arr = typeof NORTH_AMERICA_QUESTIONS !== 'undefined' ? NORTH_AMERICA_QUESTIONS : undefined; break;
      case 'SOUTH_AMERICA_QUESTIONS': arr = typeof SOUTH_AMERICA_QUESTIONS !== 'undefined' ? SOUTH_AMERICA_QUESTIONS : undefined; break;
      case 'AFRICA_QUESTIONS': arr = typeof AFRICA_QUESTIONS !== 'undefined' ? AFRICA_QUESTIONS : undefined; break;
      case 'SOUTHERN_AFRICA_QUESTIONS': arr = typeof SOUTHERN_AFRICA_QUESTIONS !== 'undefined' ? SOUTHERN_AFRICA_QUESTIONS : undefined; break;
      case 'OCEANIA_QUESTIONS': arr = typeof OCEANIA_QUESTIONS !== 'undefined' ? OCEANIA_QUESTIONS : undefined; break;
      case 'ANTARCTICA_QUESTIONS': arr = typeof ANTARCTICA_QUESTIONS !== 'undefined' ? ANTARCTICA_QUESTIONS : undefined; break;
      case 'WEST_ASIA_QUESTIONS': arr = typeof WEST_ASIA_QUESTIONS !== 'undefined' ? WEST_ASIA_QUESTIONS : undefined; break;
      case 'DEFAULT_QUESTIONS': arr = typeof DEFAULT_QUESTIONS !== 'undefined' ? DEFAULT_QUESTIONS : undefined; break;
      default:
        arr = (typeof globalThis !== 'undefined' && globalThis[bankName]) ||
          (typeof window !== 'undefined' && window[bankName]);
    }
    return (Array.isArray(arr) && arr.length > 0) ? arr : null;
  } catch (e) {
    return null;
  }
};

  const isEastAsia = resolvedRegion === 'EAST_ASIA' || resolvedRegion === 'ASIA' ||
    inMapSet('EAST_ASIA_MAP_IDS') || inMapSet('ASIA_MAP_IDS');
  const isWestEurope = resolvedRegion === 'WEST_EUROPE' || resolvedRegion === 'EUROPE' ||
    inMapSet('WEST_EUROPE_MAP_IDS') || inMapSet('EUROPE_MAP_IDS');
  const isNorthAmerica = resolvedRegion === 'NORTH_AMERICA' || inMapSet('NORTH_AMERICA_MAP_IDS');
  const isSouthAmerica = resolvedRegion === 'SOUTH_AMERICA' || inMapSet('SOUTH_AMERICA_MAP_IDS');
  const isSouthernAfrica = resolvedRegion === 'SOUTHERN_AFRICA' || resolvedRegion === 'AFRICA' ||
    inMapSet('SOUTHERN_AFRICA_MAP_IDS') || inMapSet('AFRICA_MAP_IDS');
  const isOceania = resolvedRegion === 'OCEANIA' || inMapSet('OCEANIA_MAP_IDS');
  const isAntarctica = resolvedRegion === 'ANTARCTICA' || inMapSet('ANTARCTICA_MAP_IDS');
  const isWestAsia = resolvedRegion === 'WEST_ASIA' || inMapSet('WEST_ASIA_MAP_IDS');

  let pool = null;
  if (isEastAsia) {
    pool = getBank('EAST_ASIA_QUESTIONS');
  } else if (isWestEurope) {
    pool = getBank('WEST_EUROPE_QUESTIONS');
  } else if (isNorthAmerica) {
    pool = getBank('NORTH_AMERICA_QUESTIONS');
  } else if (isSouthAmerica) {
    pool = getBank('SOUTH_AMERICA_QUESTIONS');
  } else if (isSouthernAfrica) {
    pool = getBank('AFRICA_QUESTIONS');
  } else if (isOceania) {
    pool = getBank('OCEANIA_QUESTIONS');
  } else if (isAntarctica) {
    pool = getBank('ANTARCTICA_QUESTIONS');
  } else if (isWestAsia) {
    pool = getBank('WEST_ASIA_QUESTIONS');
  }

  if (!pool) {
    pool = getBank('OG_REGION_QUESTIONS') ||
      ((typeof state !== 'undefined' && Array.isArray(state.questions) && state.questions.length > 0)
        ? state.questions
        : (getBank('DEFAULT_QUESTIONS') || []));
  }

  if (!Array.isArray(pool) || pool.length === 0) {
    return {
      chosen: { q: 'What is 2 + 2?', options: ['4', '5', '3', '6'], answer: 0, difficulty: 1, type: elementType || 'NORMAL' },
      indexedOptions: [
        { text: '4', isCorrect: true },
        { text: '5', isCorrect: false },
        { text: '3', isCorrect: false },
        { text: '6', isCorrect: false }
      ]
    };
  }

  if (elementType) {
    const filtered = pool.filter(q => q.type === elementType);
    if (filtered.length > 0) pool = filtered;
  }
  if (difficulty !== null && difficulty !== undefined) {
    const diffPool = pool.filter(q => q.difficulty === difficulty);
    if (diffPool.length > 0) pool = diffPool;
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const indexedOptions = chosen.options.map((text, idx) => ({
    text,
    isCorrect: idx === chosen.answer
  }));

  for (let i = indexedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
  }
  return { chosen, indexedOptions };
}
function getDifficultyMultiplier(diff) {
  if (diff === 3) return 1.75;
  if (diff === 2) return 1.35;
  return 1.0;
}

function startElementalTriviaAttack(elementType, difficulty = 2, isVisual = false) {
  sfx.blip();
  state.selectedAttackType = elementType;
  state.selectedDifficulty = difficulty;
  launchQuizQuestion(elementType, difficulty, 25.0, isVisual);
}

function pickVisualVocabularyQuestion(elementType = null) {
  const rawPool = (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS))
    ? VISUAL_QUESTIONS
    : [];

  const visualPool = rawPool.filter(q => q && q.pixelArt && Array.isArray(q.pixelArt.grid));
  if (visualPool.length === 0) {
    return pickRandomQuestion(elementType, 1);
  }

  let filtered = visualPool;
  if (elementType) {
    const typeMatch = visualPool.filter(q => q.type === elementType);
    if (typeMatch.length > 0) filtered = typeMatch;
  }

  const chosen = filtered[Math.floor(Math.random() * filtered.length)];
  const indexedOptions = chosen.options.map((text, idx) => ({
    text,
    isCorrect: idx === (chosen.answer || 0)
  }));

  for (let i = indexedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
  }
  return { chosen, indexedOptions };
}

function renderQuestionPixelArtCanvas(pixelArt, size = 64) {
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  cvs.style.width = `${size}px`;
  cvs.style.height = `${size}px`;
  cvs.style.display = 'block';
  cvs.style.imageRendering = 'pixelated';

  const ctx = cvs.getContext('2d');
  const scale = size / 16;
  for (let y = 0; y < 16; y++) {
    const row = (pixelArt.grid && pixelArt.grid[y]) || '';
    for (let x = 0; x < 16; x++) {
      const ch = row.charAt(x);
      if (ch && ch !== '.' && pixelArt.palette && pixelArt.palette[ch]) {
        ctx.fillStyle = pixelArt.palette[ch];
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }
  return cvs;
}

function launchQuizQuestion(elementType, difficulty, durationSeconds, isVisual = false) {
  hideAllBottomViews();
  document.getElementById('quizCombatView').classList.remove('hidden');

  const { chosen, indexedOptions } = isVisual
    ? pickVisualVocabularyQuestion(elementType)
    : pickRandomQuestion(elementType, difficulty);

  state.currentQuestion = chosen;
  state.shuffledOptions = indexedOptions;
  state.maxTime = durationSeconds;
  state.timeRemaining = durationSeconds;
  state.questionStartTime = performance.now();

  const tInfo = ELEMENT_TYPES[elementType] || { name: elementType, subject: 'General', badgeClass: 'bg-slate-700' };
  const contextBadge = document.getElementById('quizContextBadge');
  contextBadge.textContent = isVisual
    ? `${tInfo.name} - 16x16 VISUAL CLUE`
    : `${tInfo.name} - ${tInfo.subject.toUpperCase()}`;
  contextBadge.className = `text-[9px] sm:text-[10px] px-2 py-1 rounded text-white font-bold ${tInfo.badgeClass}`;

  const diff = chosen.difficulty || difficulty;
  const diffBadge = document.getElementById('quizDifficultyBadge');
  if (diff >= 2) {
    diffBadge.textContent = 'LV2 MEDIUM (1.35x DMG)';
    diffBadge.className = 'text-[9px] px-2 py-1 rounded bg-purple-200 text-purple-950 font-bold border border-purple-500';
  } else {
    diffBadge.textContent = 'LV1 EASY (1.0x DMG)';
    diffBadge.className = 'text-[9px] px-2 py-1 rounded bg-emerald-200 text-emerald-950 font-bold border border-emerald-500';
  }

  const mult = getEffectiveness(elementType, state.enemy.type);
  document.getElementById('quizMultiplierBadge').textContent = `${mult}x TYPE EFFECT`;

  const qTextEl = document.getElementById('quizQuestionText');
  const qBox = qTextEl ? qTextEl.parentElement : null;

  if (qBox) {
    qBox.className = 'bg-slate-100 border-2 border-slate-300 rounded p-2.5 sm:p-3 flex items-center justify-start gap-3';
    let popupEl = document.getElementById('quizPixelPopupWindow');
    if (chosen && chosen.pixelArt && Array.isArray(chosen.pixelArt.grid)) {
      if (!popupEl) {
        popupEl = document.createElement('div');
        popupEl.id = 'quizPixelPopupWindow';
        qBox.insertBefore(popupEl, qTextEl);
      }
      popupEl.className = 'retro-box-dark p-1.5 flex flex-col items-center shrink-0 shadow-lg border-2 border-amber-400';
      popupEl.innerHTML = '';
      const frame = document.createElement('div');
      frame.className = 'bg-slate-950 rounded border border-slate-700 p-0.5 flex items-center justify-center';
      frame.appendChild(renderQuestionPixelArtCanvas(chosen.pixelArt, 64));
      popupEl.appendChild(frame);
    } else if (popupEl) {
      popupEl.className = 'hidden';
      popupEl.innerHTML = '';
    }
  }
  if (qTextEl) {
    qTextEl.textContent = chosen.q;
  }

  const choicesGrid = document.getElementById('quizChoicesGrid');
  choicesGrid.innerHTML = '';

  const labels = ['A', 'B', 'C', 'D'];
  indexedOptions.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'pixel-btn bg-white hover:bg-indigo-50 text-slate-900 p-2 sm:p-2.5 text-left flex items-center gap-2';
    btn.innerHTML = `
      <span class="inline-block px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 text-[9px] font-bold shrink-0">${labels[i]}</span>
      <span class="text-[10px] sm:text-xs leading-tight">${opt.text}</span>
    `;
    btn.addEventListener('click', () => handleQuizAnswer(opt.isCorrect, btn));
    choicesGrid.appendChild(btn);
  });

  startQuizCountdown();
}

function startCaptureBallSequence() {
  if (state.busy) return;
  state.busy = true;
  showCommandView();

  const enemy = state.enemy;
  const catchProb = calculateCatchProbability(enemy);
  const pctText = Math.round(catchProb * 100);

  sfx.ballThrow();

  // Parabolic projectile throw from the left of the wild Pokémon landing on #enemySpriteWrapper
  if (typeof window.launchPokeballArcFromLeft === 'function') {
    window.launchPokeballArcFromLeft('POKE', 520);
  }

  setDialogue(`Threw a Capture Ball at ${enemy.name}! (HP Catch Rate: ${pctText}%)...`, 'THROWING BALL');

  setTimeout(() => {
    const enemyWrapper = document.getElementById('enemySpriteWrapper');
    if (!enemyWrapper) return;

    enemyWrapper.style.transition = 'transform 0.3s ease-in, opacity 0.3s ease-in';
    enemyWrapper.style.transform = 'scale(0.1)';
    enemyWrapper.style.opacity = '0';

    setTimeout(() => {
      enemyWrapper.classList.remove('anim-idle');
      enemyWrapper.style.transition = 'none';
      enemyWrapper.style.transform = 'scale(1)';
      enemyWrapper.style.opacity = '1';
      enemyWrapper.innerHTML = renderCaptureBallSVG(false);
      // Remove thrown ball on the next paint frame after the shaking ball is rendered for a 0-frame seamless swap
      requestAnimationFrame(() => {
        const landedBall = document.getElementById('customThrownPokeball');
        if (landedBall) landedBall.remove();
      });

      const isCaught = Math.random() < catchProb;
      const totalShakes = isCaught ? 3 : (Math.floor(Math.random() * 2) + 1);

      let currentShake = 0;
      const runNextShake = () => {
        currentShake++;
        if (currentShake <= totalShakes) {
          sfx.ballShake();
          triggerSpriteAnimation('enemy', 'anim-ball-shake');
          spawnFloatingText('enemy', `SHAKE ${currentShake}...`, 'text-amber-300');
          setTimeout(runNextShake, 750);
        } else if (isCaught) {
          state.enemyCaughtInBattle = true;
          sfx.captureFanfare();
          enemyWrapper.innerHTML = renderCaptureBallSVG(true);
          spawnFloatingText('enemy', 'GOTCHA!', 'text-emerald-300');

          const existingIdx = state.dex.findIndex(p => p.id === enemy.id);
          const alreadyInDex = existingIdx !== -1;
          const freshCapturedMon = createMonsterInstance(enemy);

          if (!alreadyInDex) {
            state.dex.push(freshCapturedMon);
            setDialogue(`GOTCHA! ${enemy.name} was caught and saved to your Dex! (${state.dex.length}/${MONSTER_SPECIES.length})`, 'CAPTURED!');
          } else {
            state.dex[existingIdx] = freshCapturedMon;
            deduplicateDexKeepNewest(freshCapturedMon);
            setDialogue(`GOTCHA! ${enemy.name} was caught! Your older ${enemy.name} was sent to Professor Oak's Lab!`, 'PROFESSOR OAK');
          }
          clearPartyTransformations();
          if (typeof saveGameProgress === 'function') saveGameProgress();
          syncAllUI();

          setTimeout(() => {
            returnToOverworldFromBattle(alreadyInDex
              ? `GOTCHA! Caught a fresh ${enemy.name} and transferred the older ${enemy.name} to Professor Oak!`
              : `GOTCHA! ${enemy.name} (${enemy.type}) registered & auto-saved in your Dex! (${state.dex.length}/${MONSTER_SPECIES.length})`);
          }, 2000);
        } else {
          sfx.wrongBuzzer();

          enemyWrapper.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out';
          enemyWrapper.style.transform = 'scale(1.2) translateY(-10px)';
          enemyWrapper.style.opacity = '0.4';

          setTimeout(() => {
            enemyWrapper.style.transition = 'none';
            enemyWrapper.style.transform = 'scale(1)';
            enemyWrapper.style.opacity = '1';
            enemyWrapper.innerHTML = renderMonsterSVG(enemy);
            triggerSpriteAnimation('enemy', 'anim-lunge-enemy');
          }, 180);

          const player = getActivePlayer();
          const playerType = player.transformedType || player.type;
          const typeAdvantageMult = getEffectiveness(enemy.type, playerType);
          const wEnemyAtkMult = getBattleWeatherAttackMultiplier(enemy.type, state.activeSpecialWeather);
          const wPlayerDefMult = getBattleWeatherDefenseMultiplier(playerType, state.activeSpecialWeather);
          const enemyDmg = Math.round((24 + enemy.level * 1.2) * typeAdvantageMult * wEnemyAtkMult * wPlayerDefMult);
          player.hp = Math.max(0, player.hp - enemyDmg);

          setTimeout(() => {
            if (typeAdvantageMult === 0) {
              spawnFloatingText('player', 'NO EFFECT!', 'text-slate-300');
            } else {
              triggerSpriteAnimation('player', 'anim-hit');
              spawnFloatingText('player', `-${enemyDmg} HP${typeAdvantageMult > 1 ? ' (CRIT/ADV!)' : ''}`, 'text-red-400');
            }
            syncAllUI();
          }, 340);

          if (typeAdvantageMult === 0) {
            setDialogue(
              `Argh! Wild ${enemy.name} broke free (${pctText}% odds) and counterattacked, but it doesn't affect ${player.name}!`,
              'NO EFFECT!'
            );
          } else {
            const superEffText = typeAdvantageMult > 1 ? "It's SUPER EFFECTIVE! " : (typeAdvantageMult < 1 ? "It's not very effective... " : "");
            setDialogue(
              `Argh! Wild ${enemy.name} broke free (${pctText}% odds) and counterattacked for ${enemyDmg} DMG! ${superEffText}`,
              typeAdvantageMult > 1 ? 'SUPER EFFECTIVE HIT!' : 'BROKE FREE!'
            );
          }
          setTimeout(() => {
            if (player.hp <= 0) {
              handleActivePartnerFainted();
            } else if (typeof applyBattleWeatherEndOfTurnEffects === 'function') {
              applyBattleWeatherEndOfTurnEffects(() => { state.busy = false; });
            } else {
              state.busy = false;
            }
          }, 950);
        }
      };
      setTimeout(runNextShake, 600);
    }, 300);
  }, 550);
}

function startQuizCountdown() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  const timerBar = document.getElementById('quizTimerBar');
  const timerText = document.getElementById('quizTimerText');
  const speedBadge = document.getElementById('speedBonusIndicator');

  state.timerInterval = setInterval(() => {
    const elapsed = (performance.now() - state.questionStartTime) / 1000;
    state.timeRemaining = Math.max(0, state.maxTime - elapsed);

    const timeRatio = state.timeRemaining / state.maxTime;
    const pct = timeRatio * 100;
    timerBar.style.width = `${pct}%`;
    timerText.textContent = `${state.timeRemaining.toFixed(1)}s`;

    const liveSpeedMult = (0.60 + 1.00 * timeRatio).toFixed(2);
    speedBadge.textContent = `SPEED: ${liveSpeedMult}x`;

    if (pct > 55) timerBar.className = 'h-full bg-emerald-500 transition-all duration-75';
    else if (pct > 25) timerBar.className = 'h-full bg-amber-400 transition-all duration-75';
    else timerBar.className = 'h-full bg-red-600 transition-all duration-75';

    if (state.timeRemaining <= 0) {
      clearInterval(state.timerInterval);
      handleQuizAnswer(false, null, true);
    }
  }, 60);
}

function handleQuizAnswer(isCorrect, clickedBtn, isTimeout = false) {
  if (state.busy) return;
  state.busy = true;
  if (state.timerInterval) clearInterval(state.timerInterval);

  const timeRatio = Math.max(0, state.timeRemaining / state.maxTime);
  const speedMult = 0.60 + 1.00 * timeRatio;

  const allButtons = document.querySelectorAll('#quizChoicesGrid button');
  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (state.shuffledOptions[idx].isCorrect) {
      btn.className = 'pixel-btn bg-emerald-500 text-white p-2 sm:p-2.5 text-left flex items-center gap-2';
    } else if (btn === clickedBtn && !isCorrect) {
      btn.className = 'pixel-btn bg-red-600 text-white p-2 sm:p-2.5 text-left flex items-center gap-2';
    }
  });

  setTimeout(() => resolveAttackOutcome(isCorrect, speedMult, isTimeout), 650);
}

function resolveAttackOutcome(isCorrect, speedMult, isTimeout) {
  showCommandView();
  const player = getActivePlayer();
  const enemy = state.enemy;
  const activeType = player.transformedType || player.type;

  if (isCorrect) {
    state.streak++;
    const basePower = 24;
    const diff = state.selectedDifficulty || state.currentQuestion?.difficulty || 2;
    const diffMult = getDifficultyMultiplier(diff);
    const typeMult = getEffectiveness(state.selectedAttackType, enemy.type);
    const stabMult = activeType === state.selectedAttackType && state.selectedAttackType !== 'NORMAL' ? 1.25 : 1.0;
    const streakMult = 1 + Math.min(6, state.streak - 1) * 0.12;

    const weatherAtkMult = getBattleWeatherAttackMultiplier(state.selectedAttackType, state.activeSpecialWeather);
    const weatherDefMult = getBattleWeatherDefenseMultiplier(enemy.type, state.activeSpecialWeather);
    const totalDmg = typeMult === 0
      ? 0
      : Math.max(8, Math.round(basePower * diffMult * speedMult * typeMult * stabMult * streakMult * weatherAtkMult * weatherDefMult));
    enemy.hp = Math.max(0, enemy.hp - totalDmg);

    triggerSpriteAnimation('player', 'anim-lunge-player');
    setTimeout(() => {
      if (typeMult === 0) {
        spawnFloatingText('enemy', 'NO EFFECT!', 'text-slate-300');
      } else {
        sfx.attackHit(typeMult > 1);
        triggerSpriteAnimation('enemy', 'anim-hit');
        spawnFloatingText('enemy', `-${totalDmg} HP (${speedMult.toFixed(2)}x SPD)`, typeMult > 1 ? 'text-amber-300' : 'text-white');
      }
      syncAllUI();
    }, 200);

    let msg = `${player.name} used ${state.selectedAttackType} STRIKE! `;
    if (typeMult === 0) {
      msg += `It doesn't affect the opposing ${enemy.name}!`;
      setDialogue(msg, 'NO EFFECT!');
    } else {
      if (typeMult > 1) msg += 'SUPER EFFECTIVE! ';
      else if (typeMult < 1) msg += "It's not very effective... ";
      if (weatherAtkMult > 1) msg += `Boosted by ${getActiveWeatherLabel(state.activeSpecialWeather)}! `;
      else if (weatherAtkMult < 1) msg += `Weakened by ${getActiveWeatherLabel(state.activeSpecialWeather)}... `;
      msg += `Dealt ${totalDmg} DMG!`;
      setDialogue(msg, 'DIRECT HIT!');
    }

    setTimeout(() => {
      if (enemy.hp <= 0) {
        clearPartyTransformations();
        const expReq = (typeof getExpEvolutionRequirement === 'function') ? getExpEvolutionRequirement(player.id) : null;
        let evoCheck = null;

        if (expReq) {
          const prevWins = player.evoWins || 0;
          player.evoWins = prevWins + 1;

          const evoWrap = document.getElementById('playerEvoBarWrap');
          const evoBar = document.getElementById('playerEvoBar');
          const evoText = document.getElementById('playerEvoText');
          if (evoWrap && !evoWrap.classList.contains('hidden') && evoBar && evoText) {
            const startPct = Math.min(100, (prevWins / expReq.winsNeeded) * 100);
            const targetPct = Math.min(100, (player.evoWins / expReq.winsNeeded) * 100);
            evoBar.style.width = `${startPct}%`;
            evoBar.classList.remove('anim-exp-gain');
            void evoBar.offsetWidth;
            evoBar.classList.add('anim-exp-gain');
            evoBar.style.width = `${targetPct}%`;
            evoText.textContent = `EXP ${Math.min(expReq.winsNeeded, player.evoWins)}/${expReq.winsNeeded}`;
            spawnFloatingText('player', '+1 EXP', 'text-purple-300');
            setTimeout(() => evoBar.classList.remove('anim-exp-gain'), 880);
          }

          evoCheck = (typeof checkAndTriggerEvolution === 'function') ? checkAndTriggerEvolution(player) : null;
        }

        if (evoCheck && evoCheck.ready) {
          state.pendingEvolutionTargetId = evoCheck.req.to;
          state.waitingForEvolutionConfirmation = true;
          state.busy = false;
          showCommandView();
          setEvolutionActionLock(true, player.name);
          setDialogue(`Huh? ${player.name} is evolving! Tap the EVOLVE button to transform!`, 'EVOLUTION READY!');
          return;
        }

        if (typeof saveGameProgress === 'function') saveGameProgress();
        sfx.captureFanfare();
        let victoryLog = `Wild ${enemy.name} fainted!`;
        if (expReq) {
          victoryLog = `Wild ${enemy.name} fainted! (${player.name} EXP EVO BAR: ${player.evoWins}/${expReq.winsNeeded})!`;
        }

        setDialogue(victoryLog, 'VICTORY!');
        setTimeout(() => {
          returnToOverworldFromBattle(victoryLog);
        }, 1900);
      } else if (typeof applyBattleWeatherEndOfTurnEffects === 'function') {
        applyBattleWeatherEndOfTurnEffects(() => { state.busy = false; });
      } else {
        state.busy = false;
      }
    }, 900);
  } else {
    state.streak = 0;
    sfx.wrongBuzzer();

    const playerType = player.transformedType || player.type;
    const typeAdvantageMult = getEffectiveness(enemy.type, playerType);
    const wEnemyAtkMult = getBattleWeatherAttackMultiplier(enemy.type, state.activeSpecialWeather);
          const wPlayerDefMult = getBattleWeatherDefenseMultiplier(playerType, state.activeSpecialWeather);
          const enemyDmg = Math.round((24 + enemy.level * 1.2) * typeAdvantageMult * wEnemyAtkMult * wPlayerDefMult);
    player.hp = Math.max(0, player.hp - enemyDmg);

    triggerSpriteAnimation('enemy', 'anim-lunge-enemy');

    setTimeout(() => {
      if (typeAdvantageMult === 0) {
        spawnFloatingText('player', 'NO EFFECT!', 'text-slate-300');
      } else {
        triggerSpriteAnimation('player', 'anim-hit');
        spawnFloatingText('player', `-${enemyDmg} HP${typeAdvantageMult > 1 ? ' (CRIT/ADV!)' : ''}`, 'text-red-400');
      }
      syncAllUI();
    }, 200);

    const reason = isTimeout ? 'TIME UP!' : 'INCORRECT!';
    if (typeAdvantageMult === 0) {
      setDialogue(
        `${reason} Combo streak reset! Wild ${enemy.name} counterattacked, but it doesn't affect ${player.name}!`,
        'NO EFFECT!'
      );
    } else {
      const superEffText = typeAdvantageMult > 1 ? "It's SUPER EFFECTIVE! " : (typeAdvantageMult < 1 ? "It's not very effective... " : "");
      setDialogue(
        `${reason} Combo streak reset! Wild ${enemy.name} counterattacked ${player.name} for ${enemyDmg} DMG! ${superEffText}`,
        typeAdvantageMult > 1 ? 'SUPER EFFECTIVE COUNTER!' : 'COUNTERATTACK!'
      );
    }

    setTimeout(() => {
      if (player.hp <= 0) {
        handleActivePartnerFainted();
      } else if (typeof applyBattleWeatherEndOfTurnEffects === 'function') {
        applyBattleWeatherEndOfTurnEffects(() => { state.busy = false; });
      } else {
        state.busy = false;
      }
    }, 1200);
  }
}

function handleEvolutionConfirmationStep() {
  if (!state.waitingForEvolutionConfirmation || !state.pendingEvolutionTargetId) return false;
  state.waitingForEvolutionConfirmation = false;
  state.busy = true;

  const evolveBtn = document.getElementById('btnMergedEvolve');
  if (evolveBtn) evolveBtn.disabled = true;

  const player = getActivePlayer();
  const targetId = state.pendingEvolutionTargetId;
  state.pendingEvolutionTargetId = null;

  const pWrap = document.getElementById('playerSpriteWrapper');
  if (pWrap) {
    pWrap.classList.add('anim-evolve-flash');
    setTimeout(() => pWrap.classList.remove('anim-evolve-flash'), 1200);
  }

  let evoMsg = evolveMonsterInstance(player, targetId);
  const transferredOld = deduplicateDexKeepNewest(player);
  if (transferredOld) {
    evoMsg += ` (Your older ${player.name} was sent to Professor Oak's Lab!)`;
  }

  if (pWrap) pWrap.innerHTML = renderMonsterSVG(getActivePlayer());
  syncAllUI();
  if (typeof saveGameProgress === 'function') saveGameProgress();

  setDialogue(evoMsg, 'EVOLUTION!');
  setTimeout(() => {
    setEvolutionActionLock(false);
    returnToOverworldFromBattle(evoMsg);
  }, 2200);
  return true;
}

// Dex modals, Battle Partner switcher, tooltips, habitats & 100% celebration live in dex-ui.js

(function ensureBattlePlayerFacingRightStyle() {
  if (typeof document === 'undefined' || document.getElementById('battlePlayerFaceRightStyle')) return;
  const st = document.createElement('style');
  st.id = 'battlePlayerFaceRightStyle';
  st.textContent = '#playerSpriteWrapper > * { transform: scaleX(-1); transform-origin: center; }';
  (document.head || document.documentElement).appendChild(st);
})();