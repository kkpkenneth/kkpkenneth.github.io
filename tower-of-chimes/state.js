/* =========================================================================
   STATE, PERSISTENCE, SINGLE ACTIVE MAGIC SLOT & UTILITIES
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

let gatePendingLevel = null; // gate stays shut until the journal closes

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
  worldRunePositions: {},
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
      state.worldRunePositions = parsed.worldRunePositions || {};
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
      worldRunePositions: state.worldRunePositions,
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

function getEquippedSetMagic() {
  const filled = (state.equippedRunes || []).filter(Boolean);
  if (filled.length < 5) return null;

  const allWords = LEVELS.flatMap(lv => getAllLevelWords(lv));
  let sharedMagic = null;
  for (const wId of filled) {
    const w = allWords.find(x => x.id === wId);
    if (!w) return null;
    const mag = getWordMagic(w);
    if (!mag || !mag.id) return null;
    if (sharedMagic === null) sharedMagic = mag.id;
    else if (sharedMagic !== mag.id) return null;
  }
  return sharedMagic;
}

function hasActiveMagic(magicId) {
  return getEquippedSetMagic() === magicId && !state.disabledMagics[magicId];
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
  if (getEquippedSetMagic() !== magicId) {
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

let lastSetMagic; // undefined until the first HUD render

function renderMagicBar() {
  const bar = document.getElementById('magic-hud-bar');
  if (!bar) return;

  const activeId = getEquippedSetMagic();

  // A newly completed set switches its magic on and announces it (not on page load)
  if (lastSetMagic !== undefined && activeId && activeId !== lastSetMagic) {
    state.disabledMagics[activeId] = false;
    saveState();
    setTimeout(() => SoundFX.validate(), 200);
    showToast(`${RADICAL_MAGICS[activeId].char} magic activated!`);
  }
  lastSetMagic = activeId;

  if (!activeId || !RADICAL_MAGICS[activeId]) {
    bar.innerHTML = `
      <button onclick="openJournal(); switchJournalMode('equip');"
        title="Equip 5 runes of the same radical in Equipment to activate magic"
        class="w-11 h-11 rounded-xl border-2 border-dashed border-[#5c4d3e] bg-[#1b1714]/60 flex items-center justify-center shrink-0 hover:border-[#d49b27] transition-colors">
        <span class="text-xs font-display text-[#7a6855]">—</span>
      </button>
    `;
    return;
  }

  const m = RADICAL_MAGICS[activeId];
  const isAct = !state.disabledMagics[m.id];
  bar.innerHTML = `
    <button onclick="toggleMagicPower('${m.id}')" title="Active Magic: ${m.char} (Click to toggle)"
      style="--magic-glow:${m.glow}; border-color:${isAct ? m.color : '#473a2f'}; background-color:${isAct ? m.color + '33' : '#241d18'};"
      class="magic-pill unlocked ${isAct ? 'active-magic' : 'opacity-50'} w-11 h-11 rounded-xl border-2 flex items-center justify-center shrink-0">
      <span class="font-rune text-xl font-bold" style="color:${isAct ? '#f6d57a' : '#a89882'}">${m.char}</span>
    </button>
  `;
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