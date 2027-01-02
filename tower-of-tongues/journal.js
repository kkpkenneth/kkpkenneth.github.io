/* =========================================================================
   NPC DIALOGUE, RUNE INSPECTION & LEATHER-BOUND JOURNAL (NO SEAL, SPARKLES)
   ========================================================================= */
let typewriterTimer = null;

function stopTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
}

function startTypewriter(el, fullText) {
  stopTypewriter();
  if (!el) return;
  el.textContent = '';
  let idx = 0;
  typewriterTimer = setInterval(() => {
    if (idx >= fullText.length) {
      stopTypewriter();
      return;
    }
    const ch = fullText[idx];
    el.textContent += ch;
    if (ch !== ' ' && idx % 3 === 0) {
      SoundFX.mumble();
    }
    idx++;
  }, 28);
}

function interactWithNPC(npc) {
  if (!npc.mesh.visible) return;
  const def = npc.def;

  state.activeNpcId = def.id;
  npc.mesh.userData.gestureTimer = 2.6;

  SoundFX.click();
  renderActiveDialogue(true);
}

function renderActiveDialogue(animateText = false) {
  if (!state.activeNpcId) return;
  const npc = npcs.find(n => n.def.id === state.activeNpcId);
  if (!npc || !npc.mesh.visible) return;
  const def = npc.def;

  document.getElementById('bubble-speaker').textContent = def.name;
  const bubbleGlyphs = document.getElementById('bubble-glyphs');
  bubbleGlyphs.innerHTML = '';
  bubbleGlyphs.classList.add('hidden');
  updateSpeechBubblePosition(npc);

  document.getElementById('dlg-speaker').textContent = def.name;
  const gestureEl = document.getElementById('dlg-gesture-text');
  if (animateText) {
    startTypewriter(gestureEl, def.gestureCaption);
  } else {
    stopTypewriter();
    gestureEl.textContent = def.gestureCaption;
  }
  const dlgGlyphs = document.getElementById('dlg-glyphs');
  dlgGlyphs.innerHTML = '';
  dlgGlyphs.classList.add('hidden');
  document.getElementById('dialogue-bar').classList.remove('hidden');
}

function closeDialogue() {
  stopTypewriter();
  state.activeNpcId = null;
  document.getElementById('dialogue-bar').classList.add('hidden');
  document.getElementById('speech-bubble-3d').classList.add('hidden');
}

function replayActiveNpcVoice() {
  if (!state.activeNpcId) return;
  const npc = npcs.find(n => n.def.id === state.activeNpcId);
  if (!npc) return;
  const allW = getAllLevelWords();
  speakChinese(npc.def.wordIds.map(id => allW.find(w => w.id === id)?.glyph || '').join(' '));
}

/* =========================================================================
   RUNE INSPECTION & PROVISIONAL NOTE MODAL
   ========================================================================= */
let activeNoteWordId = null;

window.openNoteModal = function(wordId) {
  SoundFX.click();
  activeNoteWordId = wordId;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const word = getAllLevelWords(lv).find(w => w.id === wordId);
  if (!word) return;
  const validated = isWordValidated(lv, wordId);
  const mag = getWordMagic(word);

  document.getElementById('note-modal-glyph').textContent = word.glyph;
  const magicEl = document.getElementById('note-modal-magic');
  magicEl.style.borderColor = mag.color;
  magicEl.style.color = mag.color;
  magicEl.style.backgroundColor = mag.color + '1a';
  magicEl.textContent = mag.glyphRadical;

  const phoneticBox = document.getElementById('note-phonetic-box');
  phoneticBox.classList.add('hidden');
  phoneticBox.textContent = `Pinyin: ${word.roman}`;

  const inputSec = document.getElementById('note-input-section');
  const valSec = document.getElementById('note-validated-section');
  const statusEl = document.getElementById('note-modal-status');

  if (validated) {
    inputSec.classList.add('hidden');
    valSec.classList.remove('hidden');
    statusEl.textContent = 'Confirmed in Codex';
    statusEl.className = 'text-xs font-bold text-[#2a7b76]';
    document.getElementById('note-validated-meaning').textContent = word.meaning;
    document.getElementById('note-validated-roman').textContent = `Pinyin: ${word.roman}`;
  } else {
    inputSec.classList.remove('hidden');
    valSec.classList.add('hidden');
    statusEl.textContent = 'Undeciphered Rune';
    statusEl.className = 'text-xs font-semibold text-[#b86b14]';
    const input = document.getElementById('note-input');
    input.value = ls.notes[wordId] || '';
    setTimeout(() => input.focus(), 50);
  }

  const modal = document.getElementById('note-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function closeNoteModal() {
  const modal = document.getElementById('note-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  activeNoteWordId = null;
}

/* =========================================================================
   JOURNAL: 2-PAGE SPINE-SAFE CODEX, FLOATING WORLD RUNES & 5-SLOT EQUIPMENT
   ========================================================================= */
let isValidatingPage = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function openJournal() {
  SoundFX.click();
  state.selectedTrayWordId = null;
  const lv = getLevel();
  if (state.journalPartIdx >= lv.parts.length) state.journalPartIdx = 0;
  document.getElementById('journal-feedback').textContent = '';
  const modal = document.getElementById('journal-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderJournal();
}

function closeJournal() {
  if (isValidatingPage) return;
  SoundFX.click();
  const modal = document.getElementById('journal-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function spawnJournalSparks() {
  const layer = document.getElementById('journal-spark-layer');
  if (!layer) return;
  layer.innerHTML = '';
  for (let i = 0; i < 32; i++) {
    const dot = document.createElement('div');
    dot.className = 'spark-dot';
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 120;
    dot.style.left = `${15 + Math.random() * 70}%`;
    dot.style.top = `${15 + Math.random() * 70}%`;
    dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    layer.appendChild(dot);
  }
  setTimeout(() => { layer.innerHTML = ''; }, 950);
}

function getAllCollectedWords() {
  const result = [];
  const seen = new Set();
  LEVELS.forEach(lv => {
    const ls = state.levels[lv.num];
    if (!ls) return;
    const allW = getAllLevelWords(lv);
    ls.discovered.forEach(wId => {
      if (seen.has(wId)) return;
      const w = allW.find(x => x.id === wId);
      if (w) {
        seen.add(wId);
        result.push({ word: w, level: lv, validated: isWordValidated(lv, wId) });
      }
    });
  });
  return result;
}

window.switchJournalMode = function(mode) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.journalMode = mode;
  renderJournal();
};

window.toggleEquipRune = function(wordId) {
  const idx = state.equippedRunes.indexOf(wordId);
  if (idx !== -1) {
    state.equippedRunes.splice(idx, 1);
    SoundFX.click();
  } else {
    if (state.equippedRunes.length >= 5) {
      SoundFX.error();
      showToast('All 5 equipment slots are full! Tap an equipped rune to unequip it first.');
      return;
    }
    state.equippedRunes.push(wordId);
    SoundFX.equip();
  }
  saveState();
  renderJournal();
};

window.onRuneDragStart = function(e, wordId) {
  if (isValidatingPage) return;
  e.dataTransfer.setData('text/plain', wordId);
  e.dataTransfer.effectAllowed = 'move';
};

window.onSlotDragOver = function(e) {
  if (isValidatingPage) return;
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
};

window.onSlotDragLeave = function(e) {
  e.currentTarget.classList.remove('drag-over');
};

window.onSlotDrop = function(e, slotIdx) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  if (isValidatingPage) return;
  const wordId = e.dataTransfer.getData('text/plain');
  if (!wordId) return;
  placeRuneInSlot(slotIdx, wordId);
};

function placeRuneInSlot(slotIdx, wordId) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  Object.keys(ls.slots[partIdx]).forEach(k => {
    if (ls.slots[partIdx][k] === wordId) delete ls.slots[partIdx][k];
  });

  ls.slots[partIdx][slotIdx] = wordId;
  state.selectedTrayWordId = null;
  SoundFX.slot();
  saveState();
  renderJournal();
  checkAutoValidateJournal();
}

function checkAutoValidateJournal() {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;

  const part = lv.parts[partIdx];
  const partSlots = ls.slots[partIdx] || {};
  if (Object.keys(partSlots).length < part.words.length) return;

  let wrong = 0;
  part.words.forEach((w, idx) => { if (partSlots[idx] !== w.id) wrong++; });

  const fb = document.getElementById('journal-feedback');
  if (wrong > 0) {
    SoundFX.error();
    fb.textContent = `${wrong} domino${wrong > 1 ? 'es' : ''} misplaced — drag or tap to swap.`;
    fb.className = 'text-xs sm:text-sm font-bold text-[#c85a3b]';
    const grid = document.getElementById('journal-cards-grid');
    grid.classList.remove('shake-error');
    void grid.offsetWidth;
    grid.classList.add('shake-error');
    return;
  }

  // Sequential chime -> shine -> fix, then sparkles + sparkly sound (no seal)
  isValidatingPage = true;
  fb.textContent = 'Resonating...';
  fb.className = 'text-xs sm:text-sm font-bold text-[#2a7b76]';

  part.words.forEach((w, idx) => {
    setTimeout(() => {
      SoundFX.chimeStep(idx);
      const slotEl = document.getElementById(`journal-slot-${idx}`);
      if (slotEl) {
        slotEl.classList.remove('filled');
        slotEl.classList.add('domino-sealed', 'domino-shine-anim');
        slotEl.title = `${w.meaning} (${w.roman})`;
        slotEl.innerHTML = `<span class="font-rune text-2xl font-bold text-[#1b1714]">${w.glyph}</span>`;
      }
    }, idx * 420);
  });

  setTimeout(() => {
    ls.validatedParts.push(partIdx);
    const goldReward = hasActiveMagic('gold') ? 100 : 50;
    addGold(goldReward);
    saveState();
    isValidatingPage = false;
    SoundFX.sparkle();
    spawnJournalSparks();
    fb.textContent = `Page Complete! +${goldReward} Gold!`;
    renderJournal();
    updateHUD();
    renderActiveDialogue();
    if (ls.validatedParts.length >= lv.parts.length) {
      SoundFX.gateOpen();
      showToast('All pages complete! The North Pagoda Gate opens — climb the stairs to ascend!');
    }
  }, part.words.length * 420 + 280);
}

function renderJournalWorldRunes() {
  const collected = shuffleArray(getAllCollectedWords());
  document.getElementById('world-runes-count').textContent = `${collected.length} Collected`;
  const grid = document.getElementById('journal-world-runes-grid');
  grid.classList.add('rune-spin-stage');

  if (collected.length === 0) {
    grid.innerHTML = `<span class="text-xs text-[#7a6855] italic">Explore the Tower and click floating 3D domino runes to fill your Codex.</span>`;
    return;
  }

  grid.innerHTML = collected.map(({ word, validated }) => {
    const mag = getWordMagic(word);
    const dur = (3.4 + Math.random() * 2.2).toFixed(2);
    const delay = (-(Math.random() * 4)).toFixed(2);
    const rx = Math.round((Math.random() - 0.5) * 14);
    const ry = Math.round((Math.random() - 0.5) * 14);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Undeciphered Rune';
    return `
      <button onclick="speakChinese('${word.glyph}'); SoundFX.click();"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:${dur}s; --float-delay:${delay}s; --rx:${rx}px; --ry:${ry}px; border-color:${mag.color};"
        class="floating-rune-chip domino-tile">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold leading-tight text-[#f6d57a]">${word.glyph}</span>
      </button>
    `;
  }).join('');
}

function renderJournalEquipment() {
  const collected = getAllCollectedWords();
  const byId = new Map(collected.map(item => [item.word.id, item]));

  const slotsEl = document.getElementById('journal-equip-slots');
  slotsEl.classList.add('rune-spin-stage');
  slotsEl.innerHTML = [0, 1, 2, 3, 4].map(slotIdx => {
    const wId = state.equippedRunes[slotIdx];
    const entry = wId ? byId.get(wId) : null;
    if (!entry) {
      return `
        <div class="equip-slot text-center">
          <span class="text-[10px] font-display font-bold text-[#8f7f6d]">SLOT ${slotIdx + 1}</span>
        </div>
      `;
    }
    const { word, validated } = entry;
    const mag = getWordMagic(word);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Equipped Rune';
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:4.2s; --float-delay:-${slotIdx * 0.6}s; border-color:${mag.color};"
        class="equip-slot filled floating-rune-chip domino-tile">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6d57a]">${word.glyph}</span>
      </button>
    `;
  }).join('');

  const poolEl = document.getElementById('journal-equip-pool');
  poolEl.classList.add('rune-spin-stage');
  const available = shuffleArray(collected.filter(c => !state.equippedRunes.includes(c.word.id)));
  if (available.length === 0) {
    poolEl.innerHTML = `<span class="text-xs text-[#7a6855] italic">Collect more runes across the Tower to equip them here.</span>`;
    return;
  }

  poolEl.innerHTML = available.map(({ word, validated }) => {
    const mag = getWordMagic(word);
    const dur = (3.4 + Math.random() * 2.2).toFixed(2);
    const delay = (-(Math.random() * 4)).toFixed(2);
    const rx = Math.round((Math.random() - 0.5) * 12);
    const ry = Math.round((Math.random() - 0.5) * 12);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Tap to Equip';
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:${dur}s; --float-delay:${delay}s; --rx:${rx}px; --ry:${ry}px; border-color:${mag.color};"
        class="floating-rune-chip domino-tile">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6efe2]">${word.glyph}</span>
      </button>
    `;
  }).join('');
}

function renderJournal() {
  const mode = state.journalMode || 'codex';
  const tabCodex = document.getElementById('tab-journal-codex');
  const tabRunes = document.getElementById('tab-journal-runes');
  const tabEquip = document.getElementById('tab-journal-equip');
  tabEquip.textContent = `Equipment (${state.equippedRunes.length}/5)`;

  [
    [tabCodex, mode === 'codex'],
    [tabRunes, mode === 'runes'],
    [tabEquip, mode === 'equip']
  ].forEach(([btn, active]) => {
    btn.className = `cel-btn px-2.5 py-1 rounded-lg text-[11px] font-bold ${
      active ? 'bg-[#f6d57a] text-[#1b1714]' : 'bg-[#2c2520] text-[#f6efe2]'
    }`;
  });

  document.getElementById('journal-view-codex').classList.toggle('hidden', mode !== 'codex');
  document.getElementById('journal-view-runes').classList.toggle('hidden', mode !== 'runes');
  document.getElementById('journal-view-runes').classList.toggle('flex', mode === 'runes');
  document.getElementById('journal-view-equip').classList.toggle('hidden', mode !== 'equip');
  document.getElementById('journal-view-equip').classList.toggle('flex', mode === 'equip');

  if (mode === 'runes') {
    document.getElementById('journal-tier-sub').textContent = 'Hover any spinning domino for its English translation — tap to hear it.';
    renderJournalWorldRunes();
    return;
  }
  if (mode === 'equip') {
    document.getElementById('journal-tier-sub').textContent = 'Choose up to 5 spinning domino runes from your collection to equip.';
    renderJournalEquipment();
    return;
  }

  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = Math.min(state.journalPartIdx, lv.parts.length - 1);
  const part = lv.parts[partIdx];
  const isSealed = ls.validatedParts.includes(partIdx);

  document.getElementById('journal-tier-sub').textContent = `Lv. ${lv.num} • ${lv.title}`;

  document.getElementById('journal-page-tabs').innerHTML = lv.parts.map((p, idx) => {
    const active = idx === partIdx;
    const sealed = ls.validatedParts.includes(idx);
    return `
      <button onclick="switchJournalPart(${idx})"
        class="cel-btn px-3 py-1 rounded-lg text-xs font-bold ${active ? 'bg-[#f6d57a] text-[#1b1714]' : 'bg-[#f6efe2] text-[#5c4328]'}">
        Page ${idx + 1} ${sealed ? '✓' : ''}
      </button>
    `;
  }).join('');

  const partSlots = ls.slots[partIdx] || {};
  const allWords = getAllLevelWords(lv);

  document.getElementById('journal-cards-grid').innerHTML = part.words.map((targetWord, slotIdx) => {
    const assignedWordId = isSealed ? targetWord.id : partSlots[slotIdx];
    const assignedWord = assignedWordId ? allWords.find(w => w.id === assignedWordId) : null;
    const slotTooltip = isSealed ? `${targetWord.meaning} (${targetWord.roman})` : targetWord.meaning;
    return `
      <div class="cel-card rounded-xl p-2 flex flex-col items-center justify-between text-center ${
        isSealed ? 'bg-[#f6d57a]/30 border-[#d49b27]' : 'bg-white'
      }">
        <div class="mb-1.5" title="${escapeHTML(targetWord.meaning)}">${renderConceptSVG(targetWord)}</div>
        <div id="journal-slot-${slotIdx}"
          title="${escapeHTML(slotTooltip)}"
          onclick="handleJournalCardClick(${slotIdx})"
          ondragover="onSlotDragOver(event)"
          ondragleave="onSlotDragLeave(event)"
          ondrop="onSlotDrop(event, ${slotIdx})"
          class="domino-slot ${isSealed ? 'domino-sealed' : assignedWord ? 'filled cursor-pointer' : 'cursor-pointer'}">
          ${assignedWord
            ? `<span class="font-rune text-2xl font-bold ${isSealed ? 'text-[#1b1714]' : 'text-[#f6d57a]'}">${assignedWord.glyph}</span>`
            : `<span class="text-[9px] text-[#8f7f6d] font-semibold text-center px-1">Drop<br/>Rune</span>`}
        </div>
      </div>
    `;
  }).join('');

  const slottedIds = new Set(Object.values(partSlots));
  const trayIds = ls.discovered.filter(id => !isWordValidated(lv, id) && !slottedIds.has(id));
  const tray = document.getElementById('journal-tray');
  if (trayIds.length === 0) {
    tray.innerHTML = `<span class="text-xs text-[#7a6855] italic">Click floating 3D domino runes in the courtyard to collect them.</span>`;
  } else {
    tray.innerHTML = trayIds.map(id => {
      const w = allWords.find(x => x.id === id);
      if (!w) return '';
      const note = ls.notes[id];
      const sel = state.selectedTrayWordId === id;
      const mag = getWordMagic(w);
      const tooltip = note ? `Note: ${note}` : 'Drag or tap to place';
      return `
        <button draggable="true"
          title="${escapeHTML(tooltip)}"
          ondragstart="onRuneDragStart(event, '${id}')"
          onclick="selectTrayWord('${id}')"
          class="domino-tile ${sel ? 'selected-rune' : ''}">
          <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
          <span class="font-rune text-2xl font-bold leading-tight">${w.glyph}</span>
        </button>
      `;
    }).join('');
  }
}

window.switchJournalPart = function(idx) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.journalPartIdx = idx;
  state.selectedTrayWordId = null;
  document.getElementById('journal-feedback').textContent = '';
  renderJournal();
};

window.selectTrayWord = function(wordId) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.selectedTrayWordId = state.selectedTrayWordId === wordId ? null : wordId;
  renderJournal();
};

window.handleJournalCardClick = function(slotIdx) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  if (state.selectedTrayWordId) {
    placeRuneInSlot(slotIdx, state.selectedTrayWordId);
  } else if (ls.slots[partIdx][slotIdx]) {
    delete ls.slots[partIdx][slotIdx];
    SoundFX.click();
    saveState();
    renderJournal();
  }
};