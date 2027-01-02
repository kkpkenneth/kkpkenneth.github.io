/* =========================================================================
   STATE, PERSISTENCE, MAGIC HELPERS & UTILITIES
   ========================================================================= */
const STORAGE_KEY = 'tower_of_hanzi_3d_complete_v2';

function createEmptyLevelState() {
  return {
    discovered: [],
    notes: {},
    solvedMachines: [],
    validatedParts: [],
    slots: {}
  };
}

const state = {
  levelIdx: 0,
  journalPartIdx: 0,
  journalMode: 'codex',
  selectedTrayWordId: null,
  activeNpcId: null,
  nearbyTarget: null,
  disabledMagics: {},
  gold: 0,
  ownedPets: [],
  equippedPet: null,
  ownedOutfits: ['jade'],
  equippedOutfit: 'jade',
  equippedRunes: [],
  seenIntroPopup: false,
  seenRadicalPopup: false,
  levels: {}
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.levelIdx = Math.min(Math.max(parsed.levelIdx || 0, 0), LEVELS.length - 1);
      state.levels = parsed.levels || {};
      state.disabledMagics = parsed.disabledMagics || {};
      state.gold = typeof parsed.gold === 'number' ? parsed.gold : 0;
      state.ownedPets = Array.isArray(parsed.ownedPets) ? parsed.ownedPets : [];
      state.equippedPet = parsed.equippedPet || null;
      state.ownedOutfits = Array.isArray(parsed.ownedOutfits) && parsed.ownedOutfits.length ? parsed.ownedOutfits : ['jade'];
      state.equippedOutfit = parsed.equippedOutfit || 'jade';
      state.equippedRunes = Array.isArray(parsed.equippedRunes) ? parsed.equippedRunes.slice(0, 5) : [];
      state.seenIntroPopup = Boolean(parsed.seenIntroPopup);
      state.seenRadicalPopup = Boolean(parsed.seenRadicalPopup);
    }
  } catch (e) {}
  LEVELS.forEach(lv => {
    if (!state.levels[lv.num]) state.levels[lv.num] = createEmptyLevelState();
  });
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      levelIdx: state.levelIdx,
      levels: state.levels,
      disabledMagics: state.disabledMagics,
      gold: state.gold,
      ownedPets: state.ownedPets,
      equippedPet: state.equippedPet,
      ownedOutfits: state.ownedOutfits,
      equippedOutfit: state.equippedOutfit,
      equippedRunes: state.equippedRunes,
      seenIntroPopup: state.seenIntroPopup,
      seenRadicalPopup: state.seenRadicalPopup
    }));
  } catch (e) {}
}

function getLevel() { return LEVELS[state.levelIdx] || LEVELS[0]; }
function getLevelState(num = getLevel().num) {
  if (!state.levels[num]) state.levels[num] = createEmptyLevelState();
  return state.levels[num];
}
function getAllLevelWords(lv = getLevel()) { return lv.parts.flatMap(p => p.words); }
function isWordValidated(lv, wordId) {
  const ls = getLevelState(lv.num);
  const partIdx = lv.parts.findIndex(p => p.words.some(w => w.id === wordId));
  return partIdx !== -1 && ls.validatedParts.includes(partIdx);
}

function getUnlockedMagics() {
  const unlocked = new Set();
  LEVELS.forEach(lv => {
    const ls = state.levels[lv.num];
    if (!ls) return;
    const allW = getAllLevelWords(lv);
    ls.discovered.forEach(wId => {
      const w = allW.find(x => x.id === wId);
      if (w) {
        const mag = getWordMagic(w);
        if (mag.id) unlocked.add(mag.id);
      }
    });
  });
  return unlocked;
}

function hasActiveMagic(magicId) {
  return getUnlockedMagics().has(magicId) && !state.disabledMagics[magicId];
}

function addGold(amount) {
  state.gold += amount;
  saveState();
  updateGoldHUD();
}

function updateGoldHUD() {
  const hudGold = document.getElementById('hud-gold');
  if (hudGold) hudGold.textContent = state.gold;
  const shopBal = document.getElementById('shop-gold-balance');
  if (shopBal) shopBal.textContent = state.gold;
}

window.toggleMagicPower = function(magicId) {
  const m = RADICAL_MAGICS[magicId];
  if (!m) return;
  if (!getUnlockedMagics().has(magicId)) {
    SoundFX.error();
    return;
  }
  SoundFX.click();
  state.disabledMagics[magicId] = !state.disabledMagics[magicId];
  saveState();
  renderMagicBar();
  updatePlayerAura();
  updateSpiritVisibility();
  if (magicId === 'spirit' && state.disabledMagics.spirit && getLevel().spiritLevel) {
    closeDialogue();
  }
};

function renderMagicBar() {
  const bar = document.getElementById('magic-hud-bar');
  if (!bar) return;
  const unlocked = getUnlockedMagics();
  bar.innerHTML = Object.values(RADICAL_MAGICS).map(m => {
    const isUnl = unlocked.has(m.id);
    const isAct = isUnl && !state.disabledMagics[m.id];
    return `
      <button onclick="toggleMagicPower('${m.id}')" title="${m.char}"
        style="--magic-glow:${m.glow}; border-color:${isAct ? m.color : '#473a2f'}; background-color:${isAct ? m.color + '33' : '#241d18'};"
        class="magic-pill ${isUnl ? 'unlocked' : 'opacity-40'} ${isAct ? 'active-magic' : ''} w-9 h-9 rounded-xl border-2 flex items-center justify-center shrink-0">
        <span class="font-rune text-base font-bold" style="color:${isAct ? '#f6d57a' : '#a89882'}">${m.char}</span>
      </button>
    `;
  }).join('');
}

let toastTimer = null;
function showToast(msg) {
  const box = document.getElementById('toast-box');
  document.getElementById('toast-message').textContent = msg;
  box.classList.remove('opacity-0', '-translate-y-2');
  box.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add('opacity-0', '-translate-y-2');
    box.classList.remove('opacity-100', 'translate-y-0');
  }, 2800);
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}