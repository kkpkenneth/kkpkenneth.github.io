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


function getBattleWeatherAttackMultiplier(atkType, weatherKey) {
  if (!weatherKey || !atkType) return 1.0;
  switch (weatherKey) {
    case 'SUNNY':
      if (atkType === 'FIRE') return 1.5;
      if (atkType === 'WATER') return 0.5;
      return 1.0;
    case 'RAINY':
      if (atkType === 'WATER') return 1.5;
      if (atkType === 'FIRE') return 0.5;
      return 1.0;
    case 'SNOWY':
      if (atkType === 'ICE') return 1.3;
      return 1.0;
    case 'SANDSTORM':
      if (atkType === 'ROCK' || atkType === 'GROUND' || atkType === 'STEEL') return 1.3;
      return 1.0;
    case 'THUNDERSTORM_ELECTRIC':
      if (atkType === 'ELECTRIC') return 1.3;
      return 1.0;
    case 'CLEAR_SKY_GRASSY':
      if (atkType === 'GRASS') return 1.3;
      return 1.0;
    case 'CLOUDY_PSYCHIC':
      if (atkType === 'PSYCHIC') return 1.3;
      return 1.0;
    case 'FOGGY_MISTY':
      if (atkType === 'FAIRY') return 1.3;
      if (atkType === 'DRAGON') return 0.5;
      return 1.0;
    default:
      return 1.0;
  }
}

function getBattleWeatherDefenseMultiplier(defType, weatherKey) {
  if (!weatherKey || !defType) return 1.0;
  if (weatherKey === 'SNOWY' && defType === 'ICE') return 0.75;
  if (weatherKey === 'SANDSTORM' && defType === 'ROCK') return 0.85;
  return 1.0;
}

function getActiveWeatherLabel(weatherKey) {
  if (!weatherKey) return '';
  if (typeof WEATHER_META !== 'undefined' && WEATHER_META[weatherKey] && WEATHER_META[weatherKey].label) {
    return WEATHER_META[weatherKey].label;
  }
  return String(weatherKey).replace(/_/g, ' ');
}

const BATTLE_WEATHER_TONES = {
  SUNNY: {
    overlay: 'linear-gradient(180deg, rgba(251, 191, 36, 0.28) 0%, rgba(249, 115, 22, 0.16) 100%)',
    filter: 'saturate(1.22) brightness(1.08) sepia(0.14)'
  },
  SANDSTORM: {
    overlay: 'linear-gradient(180deg, rgba(180, 83, 9, 0.34) 0%, rgba(217, 119, 6, 0.24) 100%)',
    filter: 'sepia(0.38) contrast(1.06) brightness(0.95)'
  },
  RAINY: {
    overlay: 'linear-gradient(180deg, rgba(15, 23, 42, 0.32) 0%, rgba(2, 132, 199, 0.24) 100%)',
    filter: 'saturate(0.85) brightness(0.88) hue-rotate(8deg)'
  },
  SNOWY: {
    overlay: 'linear-gradient(180deg, rgba(224, 242, 254, 0.30) 0%, rgba(125, 211, 252, 0.18) 100%)',
    filter: 'brightness(1.08) saturate(0.82) contrast(0.96)'
  },
  THUNDERSTORM_ELECTRIC: {
    overlay: 'linear-gradient(180deg, rgba(15, 23, 42, 0.48) 0%, rgba(30, 58, 138, 0.28) 100%)',
    filter: 'brightness(0.78) contrast(1.16) saturate(1.1)'
  },
  CLEAR_SKY_GRASSY: {
    overlay: 'linear-gradient(180deg, rgba(34, 197, 94, 0.18) 0%, rgba(16, 185, 129, 0.14) 100%)',
    filter: 'saturate(1.2) brightness(1.04)'
  },
  CLOUDY_PSYCHIC: {
    overlay: 'linear-gradient(180deg, rgba(168, 85, 247, 0.28) 0%, rgba(236, 72, 153, 0.20) 100%)',
    filter: 'saturate(1.15) hue-rotate(-10deg) brightness(0.96)'
  },
  FOGGY_MISTY: {
    overlay: 'linear-gradient(180deg, rgba(243, 232, 255, 0.34) 0%, rgba(192, 132, 252, 0.22) 100%)',
    filter: 'contrast(0.88) brightness(1.06) saturate(0.88)'
  }
};

let _battleWeatherRafId = null;

function getBattleArenaContainer() {
  const enemyWrap = document.getElementById('enemySpriteWrapper');
  const playerWrap = document.getElementById('playerSpriteWrapper');
  if (!enemyWrap) return null;

  let cur = enemyWrap.parentElement;
  while (cur && cur !== document.body) {
    if (!playerWrap || cur.contains(playerWrap)) {
      return cur;
    }
    cur = cur.parentElement;
  }
  return enemyWrap.parentElement;
}

function applyBattleWeatherTone(weatherKey) {
  const arena = getBattleArenaContainer();
  if (!arena) return;

  if (getComputedStyle(arena).position === 'static') {
    arena.style.position = 'relative';
  }

  let toneEl = document.getElementById('battleWeatherToneOverlay');
  const tone = weatherKey ? BATTLE_WEATHER_TONES[weatherKey] : null;

  if (!tone) {
    arena.style.filter = '';
    if (toneEl) toneEl.classList.add('hidden');
    return;
  }

  arena.style.transition = 'filter 0.45s ease';
  arena.style.filter = tone.filter;

  if (!toneEl) {
    toneEl = document.createElement('div');
    toneEl.id = 'battleWeatherToneOverlay';
    toneEl.style.position = 'absolute';
    toneEl.style.inset = '0';
    toneEl.style.pointerEvents = 'none';
    toneEl.style.zIndex = '5';
    toneEl.style.transition = 'background 0.45s ease, opacity 0.45s ease';
    arena.insertBefore(toneEl, arena.firstChild);
  } else if (toneEl.parentElement !== arena) {
    arena.insertBefore(toneEl, arena.firstChild);
  }

  toneEl.style.background = tone.overlay;
  toneEl.classList.remove('hidden');
}

function stopBattleWeatherAnimation() {
  if (_battleWeatherRafId !== null) {
    cancelAnimationFrame(_battleWeatherRafId);
    _battleWeatherRafId = null;
  }
  const cvs = document.getElementById('battleWeatherCanvas');
  if (cvs) {
    cvs.classList.add('hidden');
    const ctx = cvs.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, cvs.width, cvs.height);
  }
}

function startBattleWeatherAnimation() {
  const weatherKey = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
  if (!weatherKey || typeof drawSpecialWeatherOverlayOnCanvas !== 'function') {
    stopBattleWeatherAnimation();
    return;
  }

  const arena = getBattleArenaContainer();
  if (!arena) return;

  if (getComputedStyle(arena).position === 'static') {
    arena.style.position = 'relative';
  }

  let cvs = document.getElementById('battleWeatherCanvas');
  if (!cvs) {
    cvs = document.createElement('canvas');
    cvs.id = 'battleWeatherCanvas';
    cvs.style.position = 'absolute';
    cvs.style.inset = '0';
    cvs.style.width = '100%';
    cvs.style.height = '100%';
    cvs.style.pointerEvents = 'none';
    cvs.style.zIndex = '25';
    cvs.style.imageRendering = 'pixelated';
    arena.appendChild(cvs);
  } else if (cvs.parentElement !== arena) {
    arena.appendChild(cvs);
  }

  cvs.classList.remove('hidden');

  if (_battleWeatherRafId !== null) return;

  const renderLoop = (ts) => {
    const activeW = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
    const isHidden = !arena.offsetParent || arena.clientWidth === 0 || arena.clientHeight === 0;
    if (!activeW || isHidden) {
      stopBattleWeatherAnimation();
      return;
    }

    const targetW = Math.max(1, Math.floor(arena.clientWidth));
    const targetH = Math.max(1, Math.floor(arena.clientHeight));
    if (cvs.width !== targetW || cvs.height !== targetH) {
      cvs.width = targetW;
      cvs.height = targetH;
    }

    const ctx = cvs.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      drawSpecialWeatherOverlayOnCanvas(ctx, ts);
    }

    _battleWeatherRafId = requestAnimationFrame(renderLoop);
  };

  _battleWeatherRafId = requestAnimationFrame(renderLoop);
}

function syncBattleWeatherUI() {
  const weatherKey = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
  const hintBadge = document.getElementById('battleHintBadge');
  let weatherBadge = document.getElementById('battleWeatherBadge');

  applyBattleWeatherTone(weatherKey);

  if (!weatherKey) {
    if (weatherBadge) weatherBadge.classList.add('hidden');
    stopBattleWeatherAnimation();
    return;
  }

  if (!weatherBadge && hintBadge && hintBadge.parentElement) {
    weatherBadge = document.createElement('span');
    weatherBadge.id = 'battleWeatherBadge';
    weatherBadge.className = 'inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-900 border border-amber-400 text-[8px] sm:text-[9px] text-amber-200 font-bold ml-1.5';
    hintBadge.parentElement.appendChild(weatherBadge);
  }

  if (weatherBadge) {
    weatherBadge.classList.remove('hidden');
    const meta = (typeof WEATHER_META !== 'undefined' && WEATHER_META[weatherKey]) ? WEATHER_META[weatherKey] : null;
    if (meta && meta.accent) {
      weatherBadge.style.borderColor = meta.accent;
    }
    weatherBadge.innerHTML = '';
    const txt = document.createElement('span');
    txt.textContent = getActiveWeatherLabel(weatherKey);
    weatherBadge.appendChild(txt);
    if (typeof renderWeatherLogoCanvas === 'function') {
      const icon = renderWeatherLogoCanvas(weatherKey, 14);
      if (icon) weatherBadge.appendChild(icon);
    }
  }

  startBattleWeatherAnimation();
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

/********************************************************************
 * DEX SWITCHERS, LIVE SEARCH & 100% POKEDEX COMPLETION CELEBRATION
 ********************************************************************/

/********************************************************************
 * CUSTOM DEX PARTNER TOOLTIP (DISABLES DEFAULT BROWSER TOOLTIP)
 ********************************************************************/
function getOrCreateDexPartnerTooltip() {
  let tip = document.getElementById('dexPartnerTooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.id = 'dexPartnerTooltip';
    tip.className = 'hidden fixed z-[90] pointer-events-none bg-slate-950/95 text-amber-200 border-2 border-amber-400 rounded px-2.5 py-2 text-[8px] sm:text-[9px] font-bold shadow-2xl max-w-[260px] leading-relaxed';
    document.body.appendChild(tip);
  }
  return tip;
}

function hideDexPartnerTooltip() {
  const tip = document.getElementById('dexPartnerTooltip');
  if (tip) tip.classList.add('hidden');
}

function positionDexPartnerTooltip(tip, clientX, clientY) {
  const pad = 12;
  tip.style.left = `${clientX + pad}px`;
  tip.style.top = `${clientY + pad}px`;
  const rect = tip.getBoundingClientRect();
  let x = clientX + pad;
  let y = clientY + pad;
  if (x + rect.width > window.innerWidth - 8) x = Math.max(8, clientX - rect.width - pad);
  if (y + rect.height > window.innerHeight - 8) y = Math.max(8, clientY - rect.height - pad);
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

function attachCustomDexPartnerTooltip(cardEl, info) {
  if (!cardEl) return;
  // Disable any default browser tooltip on card and children
  cardEl.removeAttribute('title');
  cardEl.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));

  const showTip = (e) => {
    const tip = getOrCreateDexPartnerTooltip();
    const subject = (typeof ELEMENT_TYPES !== 'undefined' && ELEMENT_TYPES[info.type])
      ? ELEMENT_TYPES[info.type].subject
      : 'General';
    const statusLine = info.isCaught
      ? (info.isFainted
        ? '<div class="text-rose-400">FAINTED (0 HP) — Heal at Nurse or Chef</div>'
        : `<div class="text-emerald-300">HP: ${Math.max(0, info.hp)}/${info.maxHp} • ${info.evoText}${info.isCurrent ? ' • ACTIVE' : ''}</div>`)
      : `<div class="text-slate-300">Uncaught • Habitat: ${info.habitat}</div>`;

    tip.innerHTML = `
      <div class="text-amber-300">#${String(info.pokedexNo || '???').padStart(3, '0')} ${info.name}</div>
      <div class="text-sky-300">${info.type} • ${subject}</div>
      ${statusLine}
      ${info.isCaught && !info.isFainted && !info.isCurrent ? '<div class="text-slate-400 mt-0.5">Click to set as active Partner</div>' : ''}
    `;
    tip.classList.remove('hidden');
    positionDexPartnerTooltip(tip, e.clientX || 0, e.clientY || 0);
  };

  cardEl.addEventListener('mouseenter', showTip);
  cardEl.addEventListener('mousemove', (e) => {
    const tip = document.getElementById('dexPartnerTooltip');
    if (tip && !tip.classList.contains('hidden')) {
      positionDexPartnerTooltip(tip, e.clientX, e.clientY);
    }
  });
  cardEl.addEventListener('mouseleave', hideDexPartnerTooltip);
  cardEl.addEventListener('click', hideDexPartnerTooltip);
}

function renderBattleDexCards(filterQuery = '') {
  const container = document.getElementById('dexGridContainer');
  if (!container) return;
  container.innerHTML = '';

  deduplicateDexKeepNewest();

  const query = (filterQuery || '').trim().toLowerCase();

  state.dex.forEach((mon, idx) => {
    const liveSpecies = MONSTER_SPECIES.find(m => m.id === mon.id) || mon;
    const displayName = liveSpecies.name;
    const displayType = liveSpecies.type;

    if (
      query &&
      !displayName.toLowerCase().includes(query) &&
      !displayType.toLowerCase().includes(query) &&
      !String(liveSpecies.pokedexNo || '').includes(query)
    ) {
      return;
    }

    const isCurrent = idx === state.activeDexIndex;
    const isFainted = mon.hp <= 0;
    const tInfo = ELEMENT_TYPES[displayType] || { name: displayType, badgeClass: 'bg-slate-700' };

    const card = document.createElement('button');
    card.disabled = isFainted;
    card.className = `pixel-btn ${isCurrent ? 'bg-amber-100 border-amber-500' : (isFainted ? 'bg-red-100/80 border-red-500 opacity-65 cursor-not-allowed' : 'bg-white hover:bg-slate-100')} text-slate-900 p-2.5 flex items-center gap-2.5 text-left w-full`;
    card.innerHTML = `
      <div class="w-12 h-12 shrink-0 bg-slate-200 rounded p-1 border border-slate-400 ${isFainted ? 'grayscale' : ''}">
        ${renderMonsterSVG(mon)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[10px] font-bold truncate">${displayName}</span>
          ${isCurrent ? '<span class="text-[8px] bg-amber-400 text-slate-950 px-1 rounded">PARTNER</span>' : (isFainted ? '<span class="text-[8px] bg-red-600 text-white px-1 rounded">FAINTED</span>' : '')}
        </div>
        <div class="flex items-center gap-1 mt-1">
          <span class="text-[8px] px-1.5 py-0.5 rounded text-white ${tInfo.badgeClass}">${displayType}</span>
          <span class="text-[8px] ${isFainted ? 'text-red-700 font-bold' : 'text-slate-600'}">HP ${Math.max(0, mon.hp)}/${mon.maxHp} - ${getEvoStatusText(mon)}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      if (isFainted) {
        sfx.wrongBuzzer();
        return;
      }
      if (idx === state.activeDexIndex) {
        showCommandView();
        return;
      }
      clearPartyTransformations();
      sfx.pokemonCry(displayName);
      state.activeDexIndex = idx;
      if (typeof saveGameProgress === 'function') saveGameProgress();
      const playerWrapper = document.getElementById('playerSpriteWrapper');
      if (playerWrapper) playerWrapper.innerHTML = renderMonsterSVG(getActivePlayer());
      syncAllUI();
      showCommandView();
      const switchCall = (typeof getPokemonCallText === 'function') ? getPokemonCallText(displayName) : `${displayName}!`;
      setDialogue(`Partner switched to ${displayName}! "${switchCall}"`, 'PARTNER SWITCHED!');
    });
    attachCustomDexPartnerTooltip(card, {
      pokedexNo: liveSpecies.pokedexNo,
      name: displayName,
      type: displayType,
      hp: mon.hp,
      maxHp: mon.maxHp,
      evoText: typeof getEvoStatusText === 'function' ? getEvoStatusText(mon) : '',
      habitat: typeof getMonsterHabitatName === 'function' ? getMonsterHabitatName(mon.id, displayName) : 'Unknown',
      isCaught: true,
      isFainted,
      isCurrent
    });
    container.appendChild(card);
  });
}

function showDexSwitchView() {
  if (state.busy) return;
  sfx.blip();
  hideAllBottomViews();
  const view = document.getElementById('dexSwitchView');
  view.classList.remove('hidden');

  let searchInput = document.getElementById('battleDexSearchInput');
  if (!searchInput) {
    const backBtn = document.getElementById('backFromDexBtn');
    if (backBtn && backBtn.parentElement) {
      const wrap = document.createElement('div');
      wrap.className = 'flex items-center gap-2';
      wrap.innerHTML = `
        <input
          id="battleDexSearchInput"
          type="text"
          autocomplete="off"
          placeholder="Filter partner..."
          class="border-2 border-slate-800 rounded px-2 py-1 text-[8px] sm:text-[9px] bg-white text-slate-900 font-bold"
        />
      `;
      backBtn.parentElement.insertBefore(wrap, backBtn);
      wrap.appendChild(backBtn);
      searchInput = document.getElementById('battleDexSearchInput');
    }
  }

  if (searchInput && !searchInput.dataset.boundBattleSearch) {
    searchInput.dataset.boundBattleSearch = 'true';
    const onBattleFilter = () => renderBattleDexCards(searchInput.value);
    searchInput.addEventListener('input', onBattleFilter);
    searchInput.addEventListener('keyup', onBattleFilter);
  }
  renderBattleDexCards(searchInput ? searchInput.value : '');
}

let _habitatLookupCache = null;

function getMonsterHabitatName(monsterId, monsterName) {
  if (typeof WORLD_MAPS === 'undefined') return 'Unknown';
  if (!_habitatLookupCache) {
    _habitatLookupCache = new Map();
    for (const mapKey of Object.keys(WORLD_MAPS)) {
      const mapObj = WORLD_MAPS[mapKey];
      const cleanMapName = mapObj.name.replace(/\s*\([^)]*\)\s*/g, '').trim();
      if (Array.isArray(mapObj.encounters)) {
        mapObj.encounters.forEach(e => {
          const k = e.toLowerCase();
          if (!_habitatLookupCache.has(k)) _habitatLookupCache.set(k, cleanMapName);
        });
      }
      if (Array.isArray(mapObj.waterEncounters)) {
        mapObj.waterEncounters.forEach(e => {
          const k = e.toLowerCase();
          if (!_habitatLookupCache.has(k)) _habitatLookupCache.set(k, cleanMapName);
        });
      }
      if (Array.isArray(mapObj.npcs)) {
        mapObj.npcs.forEach(n => {
          const k = (n.monsterId || '').toLowerCase();
          if (k && !_habitatLookupCache.has(k)) _habitatLookupCache.set(k, cleanMapName);
        });
      }
    }
  }

  const cleanId = (monsterId || '').toLowerCase();
  const cleanName = (monsterName || '').toLowerCase();
  return _habitatLookupCache.get(cleanId) || _habitatLookupCache.get(cleanName) || 'Unknown';
}

function ensureOverworldDexSearchBarInDOM() {
  const list = document.getElementById('overworldDexList');
  if (!list || !list.parentElement) return null;

  let searchInput = document.getElementById('overworldDexSearchInput');
  if (!searchInput) {
    const searchWrap = document.createElement('div');
    searchWrap.className = 'flex items-center gap-2 mb-1';
    searchWrap.innerHTML = `
      <input
        id="overworldDexSearchInput"
        type="text"
        autocomplete="off"
        placeholder="Search by name, #no, type, habitat, or 'caught'..."
        class="w-full border-2 border-slate-800 rounded px-2.5 py-1.5 text-[9px] sm:text-[10px] bg-white text-slate-900 font-bold focus:outline-none focus:border-indigo-600"
      />
      <button id="clearOverworldDexSearchBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2.5 py-1.5 shrink-0">CLEAR</button>
    `;
    list.parentElement.insertBefore(searchWrap, list);
    searchInput = document.getElementById('overworldDexSearchInput');
  }

  const clearBtn = document.getElementById('clearOverworldDexSearchBtn');
  if (searchInput && !searchInput.dataset.boundSearch) {
    searchInput.dataset.boundSearch = 'true';
    const onFilter = () => renderOverworldDexCards(searchInput.value);
    searchInput.addEventListener('input', onFilter);
    searchInput.addEventListener('keyup', onFilter);
  }
  if (clearBtn && !clearBtn.dataset.boundClear) {
    clearBtn.dataset.boundClear = 'true';
    clearBtn.addEventListener('click', () => {
      sfx.blip();
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      renderOverworldDexCards('');
    });
  }
  return searchInput;
}

function renderOverworldDexCards(filterQuery = '', maxRenderLimit = 80) {
  const list = document.getElementById('overworldDexList');
  if (!list) return;
  list.innerHTML = '';

  deduplicateDexKeepNewest();

  const totalMonsters = MONSTER_SPECIES.length;
  const caughtCount = state.dex.length;
  const pct = Math.round((caughtCount / totalMonsters) * 100);
  const query = (filterQuery || '').trim().toLowerCase();

  const caughtByIdMap = new Map();
  state.dex.forEach((p, idx) => caughtByIdMap.set(p.id, { mon: p, idx }));

  let statusRight = `NEED ${Math.max(0, 20 - caughtCount)} FOR MAP`;
  if (caughtCount >= 110) statusRight = 'ALL 8 REGIONS OPEN!';
  else if (caughtCount >= 100) statusRight = `S. AMERICA OPEN (${110 - caughtCount} TO ANTARCTICA)`;
  else if (caughtCount >= 90) statusRight = `OCEANIA OPEN (${100 - caughtCount} TO S. AMERICA)`;
  else if (caughtCount >= 80) statusRight = `AFRICA OPEN (${90 - caughtCount} TO OCEANIA)`;
  else if (caughtCount >= 70) statusRight = `N. AMERICA + SURF OPEN (${80 - caughtCount} TO AFRICA)`;
  else if (caughtCount >= 60) statusRight = `EUROPE OPEN (${70 - caughtCount} TO N. AMERICA)`;
  else if (caughtCount >= 50) statusRight = `ASIA OPEN (${60 - caughtCount} TO EUROPE)`;
  else if (caughtCount >= 30) statusRight = `FLY OPEN (${50 - caughtCount} TO PORTAL)`;
  else if (caughtCount >= 20) statusRight = `MAP OPEN (${30 - caughtCount} TO FLY)`;

  const summaryBox = document.createElement('div');
  summaryBox.className = 'col-span-full bg-slate-900 text-amber-300 p-2.5 rounded border-2 border-amber-500 flex flex-wrap items-center justify-between gap-1 text-[8px] sm:text-[9px] font-bold mb-1';
  summaryBox.innerHTML = `
    <span>DEX: ${caughtCount}/${totalMonsters} (${pct}%)</span>
    <span class="text-emerald-400">${statusRight}</span>
  `;
  list.appendChild(summaryBox);

  const filteredSpecies = MONSTER_SPECIES.filter(species => {
    if (!query) return true;
    const isCaught = caughtByIdMap.has(species.id);
    const habitat = getMonsterHabitatName(species.id, species.name).toLowerCase();
    return (
      species.name.toLowerCase().includes(query) ||
      species.type.toLowerCase().includes(query) ||
      String(species.pokedexNo).includes(query) ||
      `#${species.pokedexNo}` === query ||
      habitat.includes(query) ||
      (query === 'caught' && isCaught) ||
      (query === 'missing' && !isCaught)
    );
  });

  if (filteredSpecies.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'col-span-full text-center text-[10px] text-slate-600 py-6 font-bold';
    emptyMsg.textContent = `No Pokemon matched "${filterQuery}".`;
    list.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();
  const visibleSlice = filteredSpecies.slice(0, maxRenderLimit);

  visibleSlice.forEach(species => {
    const entry = caughtByIdMap.get(species.id);
    const caughtMon = entry ? entry.mon : null;
    const dexIndex = entry ? entry.idx : -1;
    const isCurrent = dexIndex === state.activeDexIndex;
    const isFainted = Boolean(caughtMon && caughtMon.hp <= 0);
    const tInfo = ELEMENT_TYPES[species.type] || { name: species.type, badgeClass: 'bg-slate-700' };
    const habitatLocation = getMonsterHabitatName(species.id, species.name);

    const card = document.createElement('div');
    card.className = `pixel-btn ${
      caughtMon
        ? (isFainted ? 'bg-red-100/80 border-red-500 opacity-65 cursor-not-allowed' : (isCurrent ? 'bg-amber-100' : 'bg-white hover:bg-slate-50'))
        : 'bg-slate-200 opacity-65'
    } text-slate-900 p-2.5 flex items-center gap-3`;
    card.innerHTML = `
      <div class="w-12 h-12 shrink-0 bg-slate-800 rounded p-1 border border-slate-900 ${isFainted ? 'grayscale' : ''}">
        ${renderMonsterSVG(species)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[10px] font-bold truncate">#${species.pokedexNo} ${species.name}</span>
          <span class="text-[8px] px-1.5 py-0.5 rounded text-white ${tInfo.badgeClass}">${species.type}</span>
        </div>
        <div class="text-[8px] ${isFainted ? 'text-red-700 font-bold' : 'text-slate-600'} mt-1">
          ${caughtMon
            ? (isFainted
              ? `FAINTED (0/${caughtMon.maxHp} HP) - HEAL AT NURSE OR CHEF!`
              : `CAUGHT - HP ${Math.max(0, caughtMon.hp)}/${caughtMon.maxHp} - ${getEvoStatusText(caughtMon)} ${isCurrent ? '[ACTIVE]' : ''}`)
            : `HABITAT: ${habitatLocation}`}
        </div>
      </div>
    `;
    if (caughtMon) {
      card.addEventListener('click', () => {
        if (caughtMon.hp <= 0) {
          sfx.wrongBuzzer();
          if (typeof setOverworldDialogue === 'function') {
            setOverworldDialogue(
              `${species.name} has fainted (0 HP) and cannot be selected as your partner! Visit any Nurse Joy or Country Chef to heal your party first!`,
              'FAINTED PARTNER',
              'HEAL REQUIRED'
            );
          }
          return;
        }
        sfx.pokemonCry(species.name);
        state.activeDexIndex = dexIndex;
        if (typeof saveGameProgress === 'function') saveGameProgress();
        syncAllUI();
        const searchInput = document.getElementById('overworldDexSearchInput');
        renderOverworldDexCards(searchInput ? searchInput.value : '', maxRenderLimit);
      });
    }
    attachCustomDexPartnerTooltip(card, {
      pokedexNo: species.pokedexNo,
      name: species.name,
      type: species.type,
      hp: caughtMon ? caughtMon.hp : 0,
      maxHp: caughtMon ? caughtMon.maxHp : (species.baseHp || 100),
      evoText: caughtMon && typeof getEvoStatusText === 'function' ? getEvoStatusText(caughtMon) : '',
      habitat: habitatLocation,
      isCaught: Boolean(caughtMon),
      isFainted,
      isCurrent
    });
    fragment.appendChild(card);
  });

  if (filteredSpecies.length > maxRenderLimit) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.type = 'button';
    loadMoreBtn.className = 'col-span-full pixel-btn bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] py-2.5 font-bold';
    loadMoreBtn.textContent = `SHOW MORE POKEMON (${visibleSlice.length} OF ${filteredSpecies.length} SHOWN)`;
    loadMoreBtn.addEventListener('click', () => {
      sfx.blip();
      renderOverworldDexCards(filterQuery, maxRenderLimit + 120);
    });
    fragment.appendChild(loadMoreBtn);
  }

  list.appendChild(fragment);
}

function openOverworldDexModal() {
  sfx.blip();
  const searchInput = ensureOverworldDexSearchBarInDOM();
  renderOverworldDexCards(searchInput ? searchInput.value : '');

  const modal = document.getElementById('overworldDexModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function checkAllMonstersCaughtCelebration() {
  if (state.dex.length >= MONSTER_SPECIES.length && !state.celebrationShown) {
    state.celebrationShown = true;
    launchGrandCelebrationModal();
  }
}

function launchGrandCelebrationModal() {
  const modal = document.getElementById('congratsModal');
  const stage = document.getElementById('floatingPokemonStage');
  if (!modal || !stage) return;

  sfx.grandVictoryFanfare();
  stage.innerHTML = '';

  MONSTER_SPECIES.slice(0, 60).forEach((mon, idx) => {
    const floater = document.createElement('div');
    floater.className = 'absolute w-12 h-12 sm:w-16 sm:h-16 pointer-events-none float-celebrate';
    floater.style.left = `${(idx * 19) % 88 + 3}%`;
    floater.style.top = `${(idx * 23) % 80 + 6}%`;
    floater.style.animationDelay = `${(idx * 0.17).toFixed(2)}s`;
    floater.style.animationDuration = `${3.2 + (idx % 4) * 0.6}s`;
    floater.innerHTML = renderMonsterSVG(mon);
    stage.appendChild(floater);
  });

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}