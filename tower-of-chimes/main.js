/* =========================================================================
   TOWER BAZAAR, 29-TIER MAP, FADE TRANSITIONS, LORE POP-UPS, SETTINGS & BOOT
   ========================================================================= */
function openShopModal() {
  SoundFX.click();
  renderShopModal();
  const modal = document.getElementById('shop-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeShopModal() {
  const modal = document.getElementById('shop-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function getShopPrice(basePrice) {
  return hasActiveMagic('person') ? Math.round(basePrice * 0.8) : basePrice;
}

function renderShopModal() {
  document.getElementById('shop-gold-balance').textContent = state.gold;

  document.getElementById('shop-pets-grid').innerHTML = SHOP_PETS.map(pet => {
    const owned = state.ownedPets.includes(pet.id);
    const equipped = state.equippedPet === pet.id;
    const price = getShopPrice(pet.price);
    return `
      <div class="cel-card rounded-xl p-3 flex items-center justify-between gap-2 ${equipped ? 'bg-[#f6d57a]/40 border-[#d49b27]' : 'bg-white'}">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-rune font-bold text-xl text-[#1b1714]" style="background-color:${pet.swatch}">
            ${pet.glyph}
          </div>
          <div>
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714]">${pet.name}</div>
            <div class="text-[11px] font-semibold text-[#7a6855]">${owned ? (equipped ? 'Following you' : 'Owned') : `${price} Gold`}</div>
          </div>
        </div>
        <button onclick="buyOrEquipPet('${pet.id}')"
          class="cel-btn px-3 py-1.5 rounded-lg text-xs font-bold ${
            equipped ? 'bg-[#2a7b76] text-[#f6efe2]' : owned ? 'bg-[#e8dcc6] text-[#1b1714]' : 'bg-[#e6b32e] text-[#1b1714]'
          }">
          ${equipped ? 'Unequip' : owned ? 'Summon' : 'Buy'}
        </button>
      </div>
    `;
  }).join('');

  document.getElementById('shop-outfits-grid').innerHTML = SHOP_OUTFITS.map(outfit => {
    const owned = state.ownedOutfits.includes(outfit.id);
    const equipped = state.equippedOutfit === outfit.id;
    const price = getShopPrice(outfit.price);
    return `
      <div class="cel-card rounded-xl p-3 flex items-center justify-between gap-2 ${equipped ? 'bg-[#f6d57a]/40 border-[#d49b27]' : 'bg-white'}">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-lg border-2 border-[#1b1714]" style="background-color:${outfit.swatch}"></div>
          <div>
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714]">${outfit.name}</div>
            <div class="text-[11px] font-semibold text-[#7a6855]">${owned ? (equipped ? 'Wearing' : 'Owned') : `${price} Gold`}</div>
          </div>
        </div>
        <button onclick="buyOrEquipOutfit('${outfit.id}')" ${equipped ? 'disabled' : ''}
          class="cel-btn px-3 py-1.5 rounded-lg text-xs font-bold ${
            equipped ? 'bg-[#2a7b76] text-[#f6efe2]' : owned ? 'bg-[#e8dcc6] text-[#1b1714]' : 'bg-[#e6b32e] text-[#1b1714]'
          }">
          ${equipped ? 'Equipped' : owned ? 'Wear' : 'Buy'}
        </button>
      </div>
    `;
  }).join('');
}

window.buyOrEquipPet = function(petId) {
  const pet = SHOP_PETS.find(p => p.id === petId);
  if (!pet) return;
  if (state.ownedPets.includes(petId)) {
    SoundFX.click();
    state.equippedPet = state.equippedPet === petId ? null : petId;
  } else {
    const price = getShopPrice(pet.price);
    if (state.gold < price) {
      SoundFX.error();
      showToast(`Need ${price} Gold to adopt ${pet.name}.`);
      return;
    }
    state.gold -= price;
    state.ownedPets.push(petId);
    state.equippedPet = petId;
    SoundFX.validate();
    showToast(`${pet.name} now walks behind you!`);
  }
  saveState();
  syncPlayerPet();
  updateGoldHUD();
  renderShopModal();
};

window.buyOrEquipOutfit = function(outfitId) {
  const outfit = SHOP_OUTFITS.find(o => o.id === outfitId);
  if (!outfit) return;
  if (state.ownedOutfits.includes(outfitId)) {
    SoundFX.click();
    state.equippedOutfit = outfitId;
  } else {
    const price = getShopPrice(outfit.price);
    if (state.gold < price) {
      SoundFX.error();
      showToast(`Need ${price} Gold for ${outfit.name}.`);
      return;
    }
    state.gold -= price;
    state.ownedOutfits.push(outfitId);
    state.equippedOutfit = outfitId;
    SoundFX.validate();
    showToast(`Equipped ${outfit.name}!`);
  }
  saveState();
  applyPlayerOutfit();
  updateGoldHUD();
  renderShopModal();
};

function isLevelUnlocked(idx) {
  if (idx <= 0) return true;
  const prevLv = LEVELS[idx - 1];
  if (!prevLv) return false;
  const prevLs = getLevelState(prevLv.num);
  return prevLs.validatedParts.length >= prevLv.parts.length;
}

function transitionToLevel(idx) {
  if (isTransitioning) return;
  const nextLv = LEVELS[idx];
  if (!nextLv) return;

  isTransitioning = true;
  playerTargetPos = null;
  closeDialogue();
  closeMapModal();

  const overlay = document.getElementById('fade-overlay');
  const numEl = document.getElementById('fade-tier-num');
  const titleEl = document.getElementById('fade-tier-title');
  if (numEl) numEl.textContent = `TIER ${nextLv.num}`;
  if (titleEl) titleEl.textContent = nextLv.title;

  if (overlay) {
    overlay.classList.remove('opacity-0');
    overlay.classList.add('opacity-100');
  }

  setTimeout(() => {
    state.levelIdx = idx;
    state.journalPartIdx = 0;
    saveState();
    buildFloor3D(getLevel());
    updateHUD();

    setTimeout(() => {
      if (overlay) {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
      }
      isTransitioning = false;
      checkLevelPopups();
    }, 550);
  }, 550);
}

function openMapModal() {
  SoundFX.click();
  const list = document.getElementById('tower-map-list');
  list.innerHTML = LEVELS.map((lv, idx) => {
    const ls = getLevelState(lv.num);
    const sealedCount = ls.validatedParts.length;
    const totalParts = lv.parts.length;
    const active = idx === state.levelIdx;
    const unlocked = isLevelUnlocked(idx);
    const hexColor = '#' + lv.palette.wall.toString(16).padStart(6, '0');
    return `
      <button onclick="selectLevel(${idx})"
        class="cel-btn text-left p-3 rounded-xl flex items-center justify-between gap-2.5 ${
          !unlocked
            ? 'bg-[#e8dcc6]/70 opacity-60'
            : active
              ? 'bg-[#f6d57a]/50 border-[#d49b27]'
              : 'bg-white hover:bg-[#f8f2e4]'
        }">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-display font-bold text-sm text-[#f6efe2] shrink-0" style="background-color:${unlocked ? hexColor : '#5c534a'}">
            ${unlocked
              ? lv.num
              : `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`}
          </div>
          <div class="min-w-0">
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714] truncate">${lv.title}</div>
            <div class="text-xs text-[#5c4d3e] truncate">${unlocked ? `${totalParts} Page${totalParts > 1 ? 's' : ''}` : `Complete Lv. ${lv.num - 1} to unlock`}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-[11px] font-bold ${!unlocked ? 'text-[#7a6855]' : sealedCount === totalParts ? 'text-[#2a7b76]' : 'text-[#b86b14]'}">
            ${!unlocked ? 'Locked' : `${sealedCount}/${totalParts} Complete`}
          </div>
        </div>
      </button>
    `;
  }).join('');

  const modal = document.getElementById('map-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeMapModal() {
  const modal = document.getElementById('map-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function openSettingsModal() {
  SoundFX.click();
  const modal = document.getElementById('settings-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSettingsModal() {
  const modal = document.getElementById('settings-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function showLorePopup({ kicker, title, glyphs, body, buttonText }) {
  document.getElementById('lore-kicker').textContent = kicker;
  document.getElementById('lore-title').textContent = title;
  document.getElementById('lore-glyphs').innerHTML = glyphs.map(g =>
    `<div class="domino-tile" style="cursor:default; pointer-events:none;">
       <span class="font-rune text-2xl font-bold text-[#f6d57a]">${g}</span>
     </div>`
  ).join('');
  document.getElementById('lore-body').textContent = body;
  document.getElementById('btn-lore-continue').textContent = buttonText || 'CONTINUE';

  const modal = document.getElementById('lore-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLorePopup() {
  SoundFX.click();
  const modal = document.getElementById('lore-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function checkLevelPopups() {
  const lv = getLevel();
  if (lv.num === 1 && !state.seenIntroPopup) {
    state.seenIntroPopup = true;
    saveState();
    showLorePopup({
      kicker: 'SCROLL I • HOW HANZI WORK',
      title: 'Pictures Turned Into Words',
      glyphs: ['一', '二', '三'],
      body: 'Chinese characters began as pictographs and ideographs—stylized drawings of objects and ideas. Over thousands of years, some shapes became more abstract and take a little detective work to recognize, while others like 一, 二, and 三 are immediately intuitive. Listen to the riddles, collect the floating runes, and match them in your Journal.',
      buttonText: 'ENTER THE TOWER'
    });
  } else if (lv.num === 6 && !state.seenRadicalPopup) {
    state.seenRadicalPopup = true;
    saveState();
    showLorePopup({
      kicker: 'SCROLL II • RADICALS (部首)',
      title: 'The Building Blocks of Meaning',
      glyphs: ['人', '亻', '休'],
      body: 'You have reached the first Radical tier. A radical is a reusable root component built into a character to hint at its meaning. When 人 (person) moves to the left side of a character, it slims into 亻—for example, 亻 leaning against 木 (tree) forms 休 (rest). Watch for radicals as you climb higher!',
      buttonText: 'GOT IT'
    });
  }
}

function resetWholeGame() {
  const ok = window.confirm('Reset the whole game? All 29 tiers, Gold, pets, robes, and collected runes will be cleared.');
  if (!ok) return;

  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}

  state.levelIdx = 0;
  state.journalPartIdx = 0;
  state.journalMode = 'codex';
  state.selectedTrayWordId = null;
  state.activeNpcId = null;
  state.disabledMagics = {};
  state.gold = 0;
  state.ownedPets = [];
  state.equippedPet = null;
  state.ownedOutfits = ['jade'];
  state.equippedOutfit = 'jade';
  state.equippedRunes = [];
  state.worldRunePositions = {};
  state.seenIntroPopup = false;
  state.seenRadicalPopup = false;
  state.levels = {};
  LEVELS.forEach(lv => { state.levels[lv.num] = createEmptyLevelState(); });

  saveState();
  applyPlayerOutfit();
  syncPlayerPet();
  closeSettingsModal();
  closeJournal();
  closeMapModal();
  closeShopModal();
  buildFloor3D(getLevel());
  updateHUD();
  SoundFX.click();
  showToast('Whole game reset! Starting fresh at Lv. 1.');
  checkLevelPopups();
}

window.selectLevel = function(idx) {
  if (!isLevelUnlocked(idx)) {
    SoundFX.error();
    showToast(`Complete all pages in Lv. ${LEVELS[idx - 1].num} to unlock Lv. ${LEVELS[idx].num}!`);
    return;
  }
  SoundFX.click();
  transitionToLevel(idx);
};

function updateHUD() {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  document.getElementById('hud-floor-label').textContent = `Lv. ${lv.num} • ${lv.title}`;
  document.getElementById('hud-progress').textContent = `${ls.validatedParts.length} / ${lv.parts.length}`;

  const badge = document.getElementById('journal-badge');
  const hasReadyPage = lv.parts.some((p, pi) =>
    !ls.validatedParts.includes(pi) && p.words.every(w => ls.discovered.includes(w.id))
  );
  badge.classList.toggle('hidden', !hasReadyPage);
  updateGoldHUD();
  renderMagicBar();
  updatePlayerAura();
  updateSpiritVisibility();
}

function bindUIEvents() {
  document.getElementById('btn-open-map').addEventListener('click', openMapModal);
  document.getElementById('btn-close-map').addEventListener('click', closeMapModal);
  document.getElementById('btn-open-shop').addEventListener('click', openShopModal);
  document.getElementById('btn-close-shop').addEventListener('click', closeShopModal);
  document.getElementById('btn-open-journal').addEventListener('click', openJournal);
  document.getElementById('btn-close-journal').addEventListener('click', closeJournal);
  document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-close-settings').addEventListener('click', closeSettingsModal);
  document.getElementById('btn-reset-all').addEventListener('click', resetWholeGame);
  document.getElementById('btn-close-lore').addEventListener('click', closeLorePopup);
  document.getElementById('btn-lore-continue').addEventListener('click', closeLorePopup);

  document.getElementById('btn-toggle-audio').addEventListener('click', () => {
    const muted = SoundFX.toggleMute();
    document.getElementById('icon-audio-on').classList.toggle('hidden', muted);
    document.getElementById('icon-audio-off').classList.toggle('hidden', !muted);
    if (!muted) SoundFX.click();
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.getElementById('btn-interact').addEventListener('click', triggerNearbyInteraction);
  document.getElementById('btn-dlg-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
  document.getElementById('btn-bubble-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
  document.getElementById('btn-dlg-speak').addEventListener('click', replayActiveNpcVoice);
  document.getElementById('btn-bubble-speak').addEventListener('click', replayActiveNpcVoice);
  document.getElementById('btn-dlg-open-journal').addEventListener('click', () => {
    closeDialogue();
    openJournal();
  });

  document.getElementById('btn-close-note').addEventListener('click', closeNoteModal);
  document.getElementById('btn-note-speak').addEventListener('click', () => {
    const word = getAllLevelWords().find(w => w.id === activeNoteWordId);
    if (word) speakChinese(word.glyph);
  });
  document.getElementById('btn-note-phonetic').addEventListener('click', () => {
    SoundFX.click();
    document.getElementById('note-phonetic-box').classList.toggle('hidden');
  });
  document.getElementById('btn-save-note').addEventListener('click', () => {
    if (!activeNoteWordId) return;
    const val = document.getElementById('note-input').value.trim();
    const ls = getLevelState();
    if (val) ls.notes[activeNoteWordId] = val;
    else delete ls.notes[activeNoteWordId];
    SoundFX.slot();
    saveState();
    closeNoteModal();
    renderActiveDialogue();
  });
  document.getElementById('btn-clear-note').addEventListener('click', () => {
    if (!activeNoteWordId) return;
    delete getLevelState().notes[activeNoteWordId];
    SoundFX.click();
    saveState();
    closeNoteModal();
    renderActiveDialogue();
  });
  document.getElementById('note-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btn-save-note').click();
  });

  document.getElementById('btn-reset-floor').addEventListener('click', () => {
    const lv = getLevel();
    state.levels[lv.num] = createEmptyLevelState();
    saveState();
    closeMapModal();
    buildFloor3D(lv);
    updateHUD();
    showToast(`Reset progress for Lv. ${lv.num}: ${lv.title}.`);
  });
}

window.onload = function() {
  loadState();
  initThree();
  bindUIEvents();
  updateHUD();
  animate();
  checkLevelPopups();
};

/* =========================================================================
   3D MODEL CATALOGUE — English UI, spinning preview, prev/next arrows
   ========================================================================= */
const MODEL_CATALOGUE = {
  'People': [
    { zh: '法師', pinyin: 'fǎshī', en: 'Mage', kind: 'mage' },
    { zh: '戰士', pinyin: 'zhànshì', en: 'Warrior', kind: 'warrior' },
    { zh: '弓箭手', pinyin: 'gōngjiànshǒu', en: 'Archer', kind: 'archer' },
    { zh: '祭司', pinyin: 'jìsī', en: 'Priest', kind: 'priest' }
  ],
  'Pets': [
    { zh: '貓', pinyin: 'māo', en: 'Cat', kind: 'pet', petId: 'cat' },
    { zh: '狗', pinyin: 'gǒu', en: 'Dog', kind: 'pet', petId: 'dog' },
    { zh: '龜', pinyin: 'guī', en: 'Turtle', kind: 'pet', petId: 'turtle' },
    { zh: '狐狸', pinyin: 'húli', en: 'Fox', kind: 'pet', petId: 'fox' },
    { zh: '鴨子', pinyin: 'yāzi', en: 'Duck', kind: 'pet', petId: 'duck' },
    { zh: '兔子', pinyin: 'tùzi', en: 'Rabbit', kind: 'pet', petId: 'rabbit' },
    { zh: '青蛙', pinyin: 'qīngwā', en: 'Frog', kind: 'pet', petId: 'frog' },
    { zh: '熊貓', pinyin: 'xióngmāo', en: 'Panda', kind: 'pet', petId: 'panda' }
  ],
  'Buildings': [
    { zh: '大門', pinyin: 'dàmén', en: 'Gate', kind: 'shape', shape: 'gate' },
    { zh: '樓梯', pinyin: 'lóutī', en: 'Stairs', kind: 'shape', shape: 'stairs' },
    { zh: '拱門', pinyin: 'gǒngmén', en: 'Archway', kind: 'shape', shape: 'arch' },
    { zh: '牆', pinyin: 'qiáng', en: 'Wall', kind: 'shape', shape: 'wall' },
    { zh: '石板路', pinyin: 'shíbǎn lù', en: 'Stone path', kind: 'shape', shape: 'path' },
    { zh: '封印', pinyin: 'fēngyìn', en: 'Seal', kind: 'shape', shape: 'seal' },
    { zh: '寶塔', pinyin: 'bǎotǎ', en: 'Pagoda', kind: 'shape', shape: 'pagoda' }
  ],
  'Decorations': [
    { zh: '紅燈籠', pinyin: 'hóng dēnglong', en: 'Red lantern', kind: 'shape', shape: 'lantern' },
    { zh: '石燈籠', pinyin: 'shí dēnglong', en: 'Stone lantern', kind: 'shape', shape: 'stoneLantern' },
    { zh: '竹子', pinyin: 'zhúzi', en: 'Bamboo', kind: 'shape', shape: 'bamboo' },
    { zh: '石頭', pinyin: 'shítou', en: 'Rock', kind: 'shape', shape: 'rock' },
    { zh: '旗子', pinyin: 'qízi', en: 'Banner', kind: 'shape', shape: 'banner' },
    { zh: '石獅子', pinyin: 'shí shīzi', en: 'Stone lion', kind: 'shape', shape: 'lion' },
    { zh: '香爐', pinyin: 'xiānglú', en: 'Incense burner', kind: 'shape', shape: 'incense' },
    { zh: '鼓', pinyin: 'gǔ', en: 'Drum', kind: 'shape', shape: 'drum' },
    { zh: '桌子', pinyin: 'zhuōzi', en: 'Table', kind: 'shape', shape: 'table' },
    { zh: '凳子', pinyin: 'dèngzi', en: 'Stool', kind: 'shape', shape: 'stool' },
    { zh: '花瓶', pinyin: 'huāpíng', en: 'Vase', kind: 'shape', shape: 'vase' },
    { zh: '長椅', pinyin: 'chángyǐ', en: 'Bench', kind: 'shape', shape: 'bench' }
  ],
  'Nature & special': [
    { zh: '樹', pinyin: 'shù', en: 'Tree', kind: 'shape', shape: 'tree' },
    { zh: '火盆', pinyin: 'huǒpén', en: 'Fire bowl', kind: 'shape', shape: 'firebowl' },
    { zh: '火焰', pinyin: 'huǒyàn', en: 'Flame', kind: 'shape', shape: 'flame' },
    { zh: '指南針', pinyin: 'zhǐnánzhēn', en: 'Compass', kind: 'shape', shape: 'compass' },
    { zh: '寶物', pinyin: 'bǎowù', en: 'Treasure', kind: 'shape', shape: 'treasure' },
    { zh: '符文石', pinyin: 'fúwén shí', en: 'Rune stone', kind: 'shape', shape: 'rune' }
  ],
  'Zodiac statues': [
    { zh: '鼠', pinyin: 'shǔ', en: 'Rat', kind: 'zodiac', color: 0x64748b },
    { zh: '牛', pinyin: 'niú', en: 'Ox', kind: 'zodiac', color: 0x78716c },
    { zh: '虎', pinyin: 'hǔ', en: 'Tiger', kind: 'zodiac', color: 0xea580c },
    { zh: '兔', pinyin: 'tù', en: 'Rabbit', kind: 'zodiac', color: 0xf472b6 },
    { zh: '龍', pinyin: 'lóng', en: 'Dragon', kind: 'zodiac', color: 0x16a34a },
    { zh: '蛇', pinyin: 'shé', en: 'Snake', kind: 'zodiac', color: 0x65a30d },
    { zh: '馬', pinyin: 'mǎ', en: 'Horse', kind: 'zodiac', color: 0xb45309 },
    { zh: '羊', pinyin: 'yáng', en: 'Goat', kind: 'zodiac', color: 0xeab308 },
    { zh: '猴', pinyin: 'hóu', en: 'Monkey', kind: 'zodiac', color: 0xa16207 },
    { zh: '雞', pinyin: 'jī', en: 'Rooster', kind: 'zodiac', color: 0xdc2626 },
    { zh: '狗', pinyin: 'gǒu', en: 'Dog', kind: 'zodiac', color: 0x78716c },
    { zh: '豬', pinyin: 'zhū', en: 'Pig', kind: 'zodiac', color: 0xdb2777 }
  ]
};

(function setupCatalogue() {
  const shopBtn = document.getElementById('btn-open-shop');
  if (!shopBtn) return;

  const ALL_MODELS = [];
  Object.entries(MODEL_CATALOGUE).forEach(([group, items]) => {
    items.forEach(item => ALL_MODELS.push({ ...item, group }));
  });

  let currentIdx = 0;
  let previewScene = null;
  let previewCamera = null;
  let previewRenderer = null;
  let previewRoot = null;
  let previewAnimId = 0;
  let spinAngle = 0;

  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 z-40 hidden items-center justify-center bg-black/75 p-2 sm:p-4';
  modal.innerHTML = `
    <div class="cel-card rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden paper-bg">
      <div class="bg-[#231d19] text-[#f6efe2] px-4 py-3 border-b-2 border-[#1b1714] flex items-center justify-between shrink-0">
        <div>
          <h2 class="font-display font-bold text-lg tracking-wider text-[#f6d57a]">Model Catalogue</h2>
          <p class="text-[11px] text-[#c7b8a3]">Click a model to spin it · Use arrows for previous / next</p>
        </div>
        <button data-close class="cel-btn bg-[#f6efe2] text-[#1b1714] w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm">✕</button>
      </div>
      <div class="relative bg-[#1b1714] flex items-center justify-center" style="min-height:260px;">
        <button data-prev class="absolute left-2 z-10 cel-btn bg-[#f6efe2]/90 text-[#1b1714] w-10 h-10 rounded-full font-bold text-xl shadow-lg hover:bg-[#f6d57a]">‹</button>
        <canvas id="catalogue-canvas" class="block w-full" style="height:260px; max-height:40vh;"></canvas>
        <button data-next class="absolute right-2 z-10 cel-btn bg-[#f6efe2]/90 text-[#1b1714] w-10 h-10 rounded-full font-bold text-xl shadow-lg hover:bg-[#f6d57a]">›</button>
        <div class="absolute bottom-2 left-0 right-0 flex flex-col items-center pointer-events-none">
          <div id="cat-glyph" class="font-rune text-3xl font-bold text-[#f6d57a] drop-shadow"></div>
          <div id="cat-en" class="font-display text-sm font-bold text-[#f6efe2]"></div>
          <div id="cat-pinyin" class="text-[11px] text-[#b5a48e]"></div>
        </div>
        <button data-speak class="absolute top-2 right-12 cel-btn bg-[#2a7b76] text-[#f6efe2] px-2.5 py-1 rounded-lg text-xs font-bold">Listen</button>
      </div>
      <div class="flex-1 overflow-y-auto p-3 sm:p-4">
        ${Object.entries(MODEL_CATALOGUE).map(([group, items]) => `
          <h3 class="font-display font-bold text-xs uppercase tracking-wider text-[#5c4328] mt-2 mb-1.5 first:mt-0">${group}</h3>
          <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5 mb-3">
            ${items.map(item => {
              const idx = ALL_MODELS.findIndex(m => m.zh === item.zh && m.en === item.en);
              return `<button data-idx="${idx}" class="cat-card cel-btn rounded-xl bg-white p-2 text-center hover:bg-[#f6d57a]/40">
                <div class="font-rune text-xl font-bold leading-none">${item.zh}</div>
                <div class="text-[10px] font-bold text-[#1b1714] truncate mt-0.5">${item.en}</div>
              </button>`;
            }).join('')}
          </div>`).join('')}
      </div>
    </div>`;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#catalogue-canvas');
  const glyphEl = modal.querySelector('#cat-glyph');
  const enEl = modal.querySelector('#cat-en');
  const pinyinEl = modal.querySelector('#cat-pinyin');

  function flat(c) {
    return new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.8, metalness: 0.05 });
  }

  function makePetMesh(petId) {
    const pet = SHOP_PETS.find(p => p.id === petId);
    if (!pet) return null;
    const g = new THREE.Group();
    if (pet.id === 'turtle') {
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 6), flat(pet.body));
      shell.scale.set(1.0, 0.65, 1.25);
      shell.position.y = 0.34;
      g.add(shell);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), flat(pet.accent));
      head.position.set(0, 0.32, 0.56);
      g.add(head);
      [[-0.36, 0.12, 0.32], [0.36, 0.12, 0.32], [-0.36, 0.12, -0.32], [0.36, 0.12, -0.32]].forEach(([lx, ly, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.24), flat(pet.accent));
        leg.position.set(lx, ly, lz);
        g.add(leg);
      });
    } else if (['duck', 'rabbit', 'panda', 'frog'].includes(pet.id)) {
      const part = (geo, color, x, y, z) => {
        const m = new THREE.Mesh(geo, flat(color));
        m.position.set(x, y, z);
        g.add(m);
        return m;
      };
      const ball = (r, color, x, y, z) => part(new THREE.SphereGeometry(r, 10, 8), color, x, y, z);
      if (pet.id === 'duck') {
        part(new THREE.SphereGeometry(0.34, 10, 8), pet.body, 0, 0.42, -0.04).scale.set(1, 0.85, 1.3);
        part(new THREE.SphereGeometry(0.22, 10, 8), pet.body, 0, 0.82, 0.26);
        part(new THREE.BoxGeometry(0.22, 0.08, 0.22), pet.accent, 0, 0.78, 0.52);
        part(new THREE.ConeGeometry(0.14, 0.3, 5), pet.body, 0, 0.56, -0.5).rotation.x = -0.9;
      } else if (pet.id === 'rabbit') {
        ball(0.32, pet.body, 0, 0.36, -0.05).scale.set(1, 0.9, 1.15);
        ball(0.24, pet.body, 0, 0.72, 0.24);
        [-1, 1].forEach(side => {
          ball(0.08, pet.ears, side * 0.11, 1.14, 0.2).scale.set(0.9, 3, 0.6);
          ball(0.11, pet.accent, side * 0.17, 0.09, 0.18).scale.set(1, 0.7, 1.5);
        });
      } else if (pet.id === 'panda') {
        ball(0.38, pet.body, 0, 0.45, -0.05);
        ball(0.29, pet.body, 0, 0.9, 0.2);
        part(new THREE.CylinderGeometry(0.36, 0.37, 0.22, 10), pet.ears, 0, 0.56, -0.02);
        ball(0.06, pet.ears, 0, 0.84, 0.48);
        ball(0.11, pet.body, 0, 0.42, -0.45);
        [-1, 1].forEach(side => {
          ball(0.11, pet.ears, side * 0.22, 1.15, 0.18);
          ball(0.08, pet.ears, side * 0.12, 0.95, 0.44);
          ball(0.025, 0xffffff, side * 0.12, 0.96, 0.52);
          ball(0.14, pet.ears, side * 0.28, 0.15, 0.14);
          ball(0.14, pet.ears, side * 0.28, 0.15, -0.24);
        });
      } else {
        ball(0.36, pet.body, 0, 0.32, 0).scale.set(1.1, 0.75, 1.1);
        ball(0.24, pet.accent, 0, 0.24, 0.16).scale.y = 0.6;
        [-1, 1].forEach(side => {
          ball(0.13, pet.body, side * 0.18, 0.62, 0.18);
          ball(0.17, pet.ears, side * 0.36, 0.16, -0.16).scale.set(0.8, 0.7, 1.4);
        });
      }
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.38, 0.72), flat(pet.body));
      body.position.y = 0.34;
      g.add(body);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.38), flat(pet.body));
      head.position.set(0, 0.58, 0.34);
      g.add(head);
      [-0.12, 0.12].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 4), flat(pet.ears));
        ear.position.set(ex, 0.82, 0.34);
        g.add(ear);
      });
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 5), flat(pet.accent));
      tail.position.set(0, 0.5, -0.44);
      tail.rotation.x = -0.7;
      g.add(tail);
    }
    return g;
  }

  function makeShapeMesh(shape) {
    const g = new THREE.Group();
    const wood = flat(0x5c3b2e);
    const stone = flat(0x9a938a);
    const red = flat(0xc0392b);
    const gold = flat(0xd49b27);
    const green = flat(0x3a8c52);
    if (shape === 'gate') {
      g.add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 0.5), wood));
      g.children[0].position.y = 2.4;
      [-1.4, 1.4].forEach(x => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.4, 0.35), wood);
        post.position.set(x, 1.2, 0);
        g.add(post);
      });
    } else if (shape === 'stairs') {
      for (let i = 0; i < 5; i++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(2.2 - i * 0.15, 0.28, 0.55), stone);
        step.position.set(0, 0.14 + i * 0.28, -i * 0.4);
        g.add(step);
      }
    } else if (shape === 'arch') {
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.2, 0.4), stone);
      left.position.set(-1.1, 1.1, 0);
      const right = left.clone();
      right.position.x = 1.1;
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 0.4), stone);
      top.position.y = 2.3;
      g.add(left, right, top);
    } else if (shape === 'wall') {
      g.add(new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.8, 0.35), stone));
      g.children[0].position.y = 0.9;
    } else if (shape === 'path') {
      for (let i = 0; i < 4; i++) {
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), stone);
        tile.position.set((i % 2) * 1.0 - 0.5, 0.06, Math.floor(i / 2) * 1.0 - 0.5);
        g.add(tile);
      }
    } else if (shape === 'seal') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.18, 16), gold);
      disc.position.y = 0.1;
      g.add(disc);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 8, 24), red);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.22;
      g.add(ring);
    } else if (shape === 'pagoda') {
      for (let i = 0; i < 3; i++) {
        const tier = new THREE.Mesh(new THREE.BoxGeometry(1.6 - i * 0.35, 0.55, 1.6 - i * 0.35), wood);
        tier.position.y = 0.3 + i * 0.7;
        g.add(tier);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.2 - i * 0.25, 0.35, 4), red);
        roof.position.y = 0.65 + i * 0.7;
        roof.rotation.y = Math.PI / 4;
        g.add(roof);
      }
    } else if (shape === 'lantern') {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 6), wood);
      post.position.y = 0.8;
      g.add(post);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), red);
      bulb.position.y = 1.7;
      g.add(bulb);
    } else if (shape === 'stoneLantern') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.25, 8), stone);
      base.position.y = 0.12;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.9, 8), stone);
      pillar.position.y = 0.7;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.3, 4), stone);
      roof.position.y = 1.3;
      roof.rotation.y = Math.PI / 4;
      g.add(base, pillar, roof);
    } else if (shape === 'bamboo') {
      for (let i = 0; i < 3; i++) {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.8 + i * 0.2, 6), green);
        stalk.position.set((i - 1) * 0.25, 0.9 + i * 0.1, (i - 1) * 0.1);
        g.add(stalk);
      }
    } else if (shape === 'rock') {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 0), stone);
      rock.position.y = 0.45;
      rock.scale.set(1.2, 0.8, 1);
      g.add(rock);
    } else if (shape === 'banner') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), wood);
      pole.position.y = 1.1;
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.04), red);
      flag.position.set(0.45, 1.7, 0);
      g.add(pole, flag);
    } else if (shape === 'lion') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 1.0), stone);
      body.position.y = 0.55;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.5), stone);
      head.position.set(0, 0.95, 0.45);
      g.add(body, head);
    } else if (shape === 'incense') {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.35, 10), stone);
      bowl.position.y = 0.2;
      g.add(bowl);
      for (let i = 0; i < 3; i++) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 4), wood);
        stick.position.set((i - 1) * 0.12, 0.7, 0);
        g.add(stick);
      }
    } else if (shape === 'drum') {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.5, 16), red);
      drum.position.y = 0.35;
      g.add(drum);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 16), flat(0xf5e6c8));
      top.position.y = 0.62;
      g.add(top);
    } else if (shape === 'table') {
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.9), wood);
      top.position.y = 0.7;
      g.add(top);
      [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.1), wood);
        leg.position.set(x, 0.35, z);
        g.add(leg);
      });
    } else if (shape === 'stool') {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.1, 12), wood);
      seat.position.y = 0.45;
      g.add(seat);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.45, 8), wood);
      leg.position.y = 0.22;
      g.add(leg);
    } else if (shape === 'vase') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.9, 12), flat(0x2a7b76));
      body.position.y = 0.5;
      g.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.25, 10), flat(0x2a7b76));
      neck.position.y = 1.05;
      g.add(neck);
    } else if (shape === 'bench') {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.5), wood);
      seat.position.y = 0.45;
      g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.1), wood);
      back.position.set(0, 0.75, -0.2);
      g.add(back);
      [-0.65, 0.65].forEach(x => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.4), wood);
        leg.position.set(x, 0.22, 0);
        g.add(leg);
      });
    } else if (shape === 'tree') {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 1.2, 8), wood);
      trunk.position.y = 0.6;
      g.add(trunk);
      const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.85, 10, 8), green);
      canopy.position.y = 1.6;
      canopy.scale.set(1, 0.8, 1);
      g.add(canopy);
    } else if (shape === 'firebowl') {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.35, 0.4, 12), stone);
      bowl.position.y = 0.25;
      g.add(bowl);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.6, 6), flat(0xe85d35));
      flame.position.y = 0.75;
      g.add(flame);
    } else if (shape === 'flame') {
      const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.0, 6), flat(0xe85d35));
      f1.position.y = 0.5;
      const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.7, 5), gold);
      f2.position.y = 0.7;
      g.add(f1, f2);
    } else if (shape === 'compass') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.12, 24), wood);
      disc.position.y = 0.1;
      g.add(disc);
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.9, 4), red);
      needle.rotation.z = Math.PI / 2;
      needle.position.y = 0.2;
      g.add(needle);
    } else if (shape === 'treasure') {
      const chest = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.55, 0.7), wood);
      chest.position.y = 0.35;
      g.add(chest);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.75), gold);
      lid.position.y = 0.65;
      g.add(lid);
    } else if (shape === 'rune') {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.2), stone);
      slab.position.y = 0.55;
      g.add(slab);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.05), gold);
      glow.position.set(0, 0.7, 0.13);
      g.add(glow);
    } else {
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), stone));
      g.children[0].position.y = 0.4;
    }
    return g;
  }

  function makeZodiacMesh(zIdx, color) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.65, 0.22, 10), flat(0x5c534a));
    base.position.y = 0.11;
    g.add(base);
    if (typeof buildZodiacStatueMesh === 'function') {
      const animal = buildZodiacStatueMesh(zIdx, color);
      animal.position.y = 0.22;
      g.add(animal);
    }
    return g;
  }

  function makeMageMesh() {
    const g = new THREE.Group();
    const cloak = 0x6d28d9;
    const hood = 0x4c1d95;
    const skin = 0xf5c29b;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.42), flat(cloak));
    torso.position.y = 1.05;
    g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), flat(skin));
    head.position.y = 1.72;
    g.add(head);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 10), flat(cloak));
    hat.position.y = 2.3;
    g.add(hat);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 12), flat(hood));
    brim.position.y = 1.98;
    g.add(brim);
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.06), flat(hood));
    cape.position.set(0, 0.92, -0.26);
    cape.rotation.x = 0.14;
    g.add(cape);
    return g;
  }

  function buildPreviewMesh(item) {
    if (item.kind === 'mage') return makeMageMesh();
    if (item.kind === 'warrior' || item.kind === 'archer' || item.kind === 'priest') {
      if (typeof buildNPCMesh === 'function') {
        const npc = buildNPCMesh(item.kind);
        if (npc.userData.ring) npc.remove(npc.userData.ring);
        if (npc.userData.exclaim) npc.remove(npc.userData.exclaim);
        return npc;
      }
      return makeMageMesh();
    }
    if (item.kind === 'pet') return makePetMesh(item.petId) || makeShapeMesh('rock');
    if (item.kind === 'zodiac') {
      const zIdx = MODEL_CATALOGUE['Zodiac statues'].findIndex(z => z.zh === item.zh);
      return makeZodiacMesh(zIdx >= 0 ? zIdx : 0, item.color || 0x78716c);
    }
    if (item.kind === 'shape') return makeShapeMesh(item.shape || 'rock');
    return makeShapeMesh('rock');
  }

  function clearPreviewRoot() {
    if (!previewRoot) return;
    while (previewRoot.children.length) {
      const c = previewRoot.children[0];
      previewRoot.remove(c);
      c.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }

  function showModel(idx) {
    if (idx < 0) idx = ALL_MODELS.length - 1;
    if (idx >= ALL_MODELS.length) idx = 0;
    currentIdx = idx;
    const item = ALL_MODELS[idx];
    glyphEl.textContent = item.zh;
    enEl.textContent = item.en;
    pinyinEl.textContent = item.pinyin;
    modal.querySelectorAll('.cat-card').forEach(btn => {
      const i = parseInt(btn.dataset.idx, 10);
      btn.classList.toggle('bg-[#f6d57a]/50', i === idx);
      btn.classList.toggle('border-[#d49b27]', i === idx);
    });
    if (!previewScene) return;
    clearPreviewRoot();
    const mesh = buildPreviewMesh(item);
    if (mesh) {
      const box = new THREE.Box3().setFromObject(mesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.5);
      const sc = 2.15 / maxDim;
      mesh.scale.setScalar(sc);
      mesh.position.set(-center.x * sc, -box.min.y * sc, -center.z * sc);
      previewRoot.add(mesh);
    }
    spinAngle = 0;
  }

  function initPreview() {
    if (previewRenderer) return;
    previewScene = new THREE.Scene();
    previewScene.background = new THREE.Color(0x1b1714);
    previewCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    previewCamera.position.set(0, 1.4, 5.2);
    previewCamera.lookAt(0, 0.6, 0);
    previewRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const w = canvas.clientWidth || 400;
    const h = canvas.clientHeight || 260;
    previewRenderer.setSize(w, h, false);
    previewCamera.aspect = w / h;
    previewCamera.updateProjectionMatrix();
    previewScene.add(new THREE.HemisphereLight(0xfff5e4, 0x3a2f24, 0.9));
    const dir = new THREE.DirectionalLight(0xfff1d6, 0.85);
    dir.position.set(3, 6, 4);
    previewScene.add(dir);
    previewRoot = new THREE.Group();
    previewScene.add(previewRoot);
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 32),
      new THREE.MeshBasicMaterial({ color: 0x2a241e, transparent: true, opacity: 0.55 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    previewScene.add(ground);
  }

  function animatePreview() {
    if (!previewRenderer || modal.classList.contains('hidden')) {
      previewAnimId = 0;
      return;
    }
    spinAngle += 0.012;
    if (previewRoot) previewRoot.rotation.y = spinAngle;
    previewRenderer.render(previewScene, previewCamera);
    previewAnimId = requestAnimationFrame(animatePreview);
  }

  function openCatalogue() {
    SoundFX.click();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    initPreview();
    const w = canvas.clientWidth || 400;
    const h = canvas.clientHeight || 260;
    previewRenderer.setSize(w, h, false);
    previewCamera.aspect = w / h;
    previewCamera.updateProjectionMatrix();
    showModel(currentIdx);
    if (!previewAnimId) animatePreview();
  }

  function closeCatalogue() {
    SoundFX.click();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (previewAnimId) {
      cancelAnimationFrame(previewAnimId);
      previewAnimId = 0;
    }
  }

  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) {
      closeCatalogue();
      return;
    }
    const card = e.target.closest('[data-idx]');
    if (card) {
      SoundFX.click();
      showModel(parseInt(card.dataset.idx, 10));
      return;
    }
    if (e.target.closest('[data-prev]')) {
      SoundFX.click();
      showModel(currentIdx - 1);
      return;
    }
    if (e.target.closest('[data-next]')) {
      SoundFX.click();
      showModel(currentIdx + 1);
      return;
    }
    if (e.target.closest('[data-speak]')) {
      const item = ALL_MODELS[currentIdx];
      if (item) speakChinese(item.zh);
    }
  });

  const btn = document.createElement('button');
  btn.className = 'cel-btn bg-[#f6efe2] text-[#1b1714] px-3 py-2 rounded-xl font-display font-bold tracking-wide text-xs sm:text-sm';
  btn.title = 'Model Catalogue';
  btn.textContent = 'Catalogue';
  btn.addEventListener('click', openCatalogue);
  shopBtn.before(btn);
})();