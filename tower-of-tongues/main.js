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