/* =========================================================================
   NPC DIALOGUE, RUNE INSPECTION & LEATHER-BOUND JOURNAL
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
   JOURNAL: 2-PAGE CODEX, FREEFORM 3D WORLD RUNES & DRAGGABLE 3D EQUIPMENT
   ========================================================================= */
let isValidatingPage = false;
let worldRuneTopZ = 10;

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

function build3DDominoCubeHTML(word, mag, dur, delay) {
  const faceContent = `
    <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
    <span class="font-rune text-2xl font-bold leading-tight text-[#f6d57a]">${word.glyph}</span>
  `;
  return `
    <div class="domino-3d-cube" style="--rune-color:${mag.color}; --float-dur:${dur}s; --float-delay:${delay}s;">
      <div class="domino-3d-face domino-3d-front">${faceContent}</div>
      <div class="domino-3d-face domino-3d-back">${faceContent}</div>
      <div class="domino-3d-face domino-3d-left"></div>
      <div class="domino-3d-face domino-3d-right"></div>
      <div class="domino-3d-face domino-3d-top"></div>
      <div class="domino-3d-face domino-3d-bottom"></div>
    </div>
  `;
}

window.switchJournalMode = function(mode) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.journalMode = mode;
  renderJournal();
};

function ensureEquipSlots() {
  while (state.equippedRunes.length < 5) state.equippedRunes.push(null);
  if (state.equippedRunes.length > 5) state.equippedRunes = state.equippedRunes.slice(0, 5);
}

window.toggleEquipRune = function(wordId) {
  ensureEquipSlots();
  const idx = state.equippedRunes.indexOf(wordId);
  if (idx !== -1) {
    state.equippedRunes[idx] = null;
    SoundFX.click();
  } else {
    const emptyIdx = state.equippedRunes.findIndex(id => !id);
    if (emptyIdx === -1) {
      SoundFX.error();
      showToast('All 5 equipment slots are full! Drag or tap an equipped rune to remove it.');
      return;
    }
    state.equippedRunes[emptyIdx] = wordId;
    SoundFX.equip();
  }
  saveState();
  renderJournal();
  updateHUD();
};

window.onEquipDragStart = function(e, wordId, fromSlot) {
  e.dataTransfer.setData('text/plain', JSON.stringify({ wordId, fromSlot }));
  e.dataTransfer.effectAllowed = 'move';
};

window.onEquipSlotDragOver = function(e) {
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
};

window.onEquipSlotDragLeave = function(e) {
  e.currentTarget.classList.remove('drag-over');
};

window.onEquipSlotDrop = function(e, targetSlot) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch { return; }
  if (!data.wordId) return;

  ensureEquipSlots();
  if (data.fromSlot === targetSlot) return;

  const existing = state.equippedRunes[targetSlot];
  const prevIdx = state.equippedRunes.indexOf(data.wordId);
  if (prevIdx !== -1) state.equippedRunes[prevIdx] = null;

  if (data.fromSlot !== null && data.fromSlot !== undefined && existing && existing !== data.wordId) {
    state.equippedRunes[data.fromSlot] = existing;
  }

  state.equippedRunes[targetSlot] = data.wordId;
  SoundFX.equip();
  saveState();
  renderJournal();
  updateHUD();
};

window.onEquipPoolDragOver = function(e) {
  e.preventDefault();
};

window.onEquipPoolDrop = function(e) {
  e.preventDefault();
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch { return; }
  if (data.fromSlot === null || data.fromSlot === undefined) return;

  ensureEquipSlots();
  state.equippedRunes[data.fromSlot] = null;
  SoundFX.click();
  saveState();
  renderJournal();
  updateHUD();
};

window.onRuneDragStart = function(e, wordId) {
  if (isValidatingPage) return;
  e.dataTransfer.setData('text/plain', JSON.stringify({ wordId, fromSlot: null }));
  e.dataTransfer.effectAllowed = 'move';
};

window.onSlotDragStart = function(e, slotIdx, wordId) {
  if (isValidatingPage) return;
  e.dataTransfer.setData('text/plain', JSON.stringify({ wordId, fromSlot: slotIdx }));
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
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch { data = { wordId: raw, fromSlot: null }; }
  if (!data.wordId) return;
  placeRuneInSlot(slotIdx, data.wordId, data.fromSlot);
};

window.onTrayDragOver = function(e) {
  if (isValidatingPage) return;
  e.preventDefault();
};

window.onTrayDrop = function(e) {
  e.preventDefault();
  if (isValidatingPage) return;
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch { return; }
  if (data.fromSlot === null || data.fromSlot === undefined) return;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx)) return;
  if (ls.slots[partIdx]) {
    delete ls.slots[partIdx][data.fromSlot];
    SoundFX.click();
    saveState();
    renderJournal();
  }
};

function placeRuneInSlot(slotIdx, wordId, fromSlot = null) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  if (fromSlot === slotIdx) return;

  const existingInTarget = ls.slots[partIdx][slotIdx];

  Object.keys(ls.slots[partIdx]).forEach(k => {
    if (ls.slots[partIdx][k] === wordId) delete ls.slots[partIdx][k];
  });

  if (fromSlot !== null && fromSlot !== undefined && existingInTarget && existingInTarget !== wordId) {
    ls.slots[partIdx][fromSlot] = existingInTarget;
  }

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
  const collected = getAllCollectedWords();
  document.getElementById('world-runes-count').textContent = `${collected.length} Collected`;
  const board = document.getElementById('journal-world-runes-grid');
  board.className = 'world-runes-board';

  if (collected.length === 0) {
    board.innerHTML = `<div class="w-full h-full flex items-center justify-center"><span class="text-xs text-[#7a6855] italic">Explore the Tower and click floating 3D domino runes to fill your Codex.</span></div>`;
    return;
  }

  let dirtyPositions = false;
  board.innerHTML = collected.map(({ word, validated }, idx) => {
    const mag = getWordMagic(word);
    if (!state.worldRunePositions[word.id]) {
      const col = idx % 8;
      const row = Math.floor(idx / 8);
      state.worldRunePositions[word.id] = {
        x: Math.min(86, 4 + col * 11.5),
        y: Math.min(76, 6 + row * 24)
      };
      dirtyPositions = true;
    }
    const pos = state.worldRunePositions[word.id];
    const dur = (4.2 + (idx % 4) * 0.55).toFixed(2);
    const delay = (-((idx * 0.7) % 4)).toFixed(2);
    const tooltip = validated ? `${word.meaning} (${word.roman}) — Drag to move` : 'Drag to move • Tap to hear';
    return `
      <div class="domino-3d-wrap"
        data-word-id="${word.id}"
        data-glyph="${word.glyph}"
        title="${escapeHTML(tooltip)}"
        style="left:${pos.x}%; top:${pos.y}%; z-index:${idx + 1};">
        ${build3DDominoCubeHTML(word, mag, dur, delay)}
      </div>
    `;
  }).join('');

  if (dirtyPositions) saveState();

  board.querySelectorAll('.domino-3d-wrap').forEach(el => {
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      const boardRect = board.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const offsetX = e.clientX - elRect.left;
      const offsetY = e.clientY - elRect.top;
      const startX = e.clientX;
      const startY = e.clientY;
      let moved = false;

      el.classList.add('is-dragging');
      el.style.zIndex = ++worldRuneTopZ;
      el.setPointerCapture?.(e.pointerId);

      function onMove(ev) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4) moved = true;
        if (!moved) return;
        const maxLeft = Math.max(1, boardRect.width - elRect.width);
        const maxTop = Math.max(1, boardRect.height - elRect.height);
        const clampedLeft = Math.max(0, Math.min(maxLeft, ev.clientX - boardRect.left - offsetX));
        const clampedTop = Math.max(0, Math.min(maxTop, ev.clientY - boardRect.top - offsetY));
        const pctX = (clampedLeft / boardRect.width) * 100;
        const pctY = (clampedTop / boardRect.height) * 100;
        el.style.left = `${pctX.toFixed(2)}%`;
        el.style.top = `${pctY.toFixed(2)}%`;
      }

      function onUp(ev) {
        el.classList.remove('is-dragging');
        el.releasePointerCapture?.(ev.pointerId);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);

        const wordId = el.dataset.wordId;
        if (moved) {
          state.worldRunePositions[wordId] = {
            x: parseFloat(el.style.left),
            y: parseFloat(el.style.top)
          };
          SoundFX.slot();
          saveState();
        } else {
          SoundFX.click();
          speakChinese(el.dataset.glyph);
        }
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  });
}

function renderJournalEquipment() {
  ensureEquipSlots();
  const collected = getAllCollectedWords();
  const byId = new Map(collected.map(item => [item.word.id, item]));

  const slotsEl = document.getElementById('journal-equip-slots');
  slotsEl.innerHTML = [0, 1, 2, 3, 4].map(slotIdx => {
    const wId = state.equippedRunes[slotIdx];
    const entry = wId ? byId.get(wId) : null;
    if (!entry) {
      return `
        <div class="equip-slot text-center"
          ondragover="onEquipSlotDragOver(event)"
          ondragleave="onEquipSlotDragLeave(event)"
          ondrop="onEquipSlotDrop(event, ${slotIdx})">
          <span class="text-[10px] font-display font-bold text-[#8f7f6d] pointer-events-none">SLOT ${slotIdx + 1}</span>
        </div>
      `;
    }
    const { word, validated } = entry;
    const mag = getWordMagic(word);
    const tooltip = validated ? `${word.meaning} (${word.roman}) — Drag to swap or remove` : 'Drag to swap or remove';
    return `
      <div class="equip-slot filled"
        ondragover="onEquipSlotDragOver(event)"
        ondragleave="onEquipSlotDragLeave(event)"
        ondrop="onEquipSlotDrop(event, ${slotIdx})">
        <div class="domino-3d-inline"
          draggable="true"
          title="${escapeHTML(tooltip)}"
          ondragstart="onEquipDragStart(event, '${word.id}', ${slotIdx})"
          onclick="toggleEquipRune('${word.id}')">
          ${build3DDominoCubeHTML(word, mag, '4.4', `-${(slotIdx * 0.65).toFixed(2)}`)}
        </div>
      </div>
    `;
  }).join('');

  const poolEl = document.getElementById('journal-equip-pool');
  poolEl.ondragover = onEquipPoolDragOver;
  poolEl.ondrop = onEquipPoolDrop;

  const available = collected.filter(c => !state.equippedRunes.includes(c.word.id));
  if (available.length === 0) {
    poolEl.innerHTML = `<span class="text-xs text-[#7a6855] italic">Collect more runes across the Tower to equip them here.</span>`;
    return;
  }

  poolEl.innerHTML = available.map(({ word, validated }, idx) => {
    const mag = getWordMagic(word);
    const dur = (4.0 + (idx % 4) * 0.5).toFixed(2);
    const delay = (-((idx * 0.6) % 4)).toFixed(2);
    const tooltip = validated ? `${word.meaning} (${word.roman}) — Drag or tap to equip` : 'Drag or tap to equip';
    return `
      <div class="domino-3d-inline"
        draggable="true"
        title="${escapeHTML(tooltip)}"
        ondragstart="onEquipDragStart(event, '${word.id}', null)"
        onclick="toggleEquipRune('${word.id}')">
        ${build3DDominoCubeHTML(word, mag, dur, delay)}
      </div>
    `;
  }).join('');
}

function renderJournal() {
  const mode = state.journalMode || 'codex';
  const tabCodex = document.getElementById('tab-journal-codex');
  const tabRunes = document.getElementById('tab-journal-runes');
  const tabEquip = document.getElementById('tab-journal-equip');
  const equipCount = state.equippedRunes.filter(Boolean).length;
  tabEquip.textContent = `Equipment (${equipCount}/5)`;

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
    document.getElementById('journal-tier-sub').textContent = 'Drag runes anywhere on the open book — they stay where you drop them.';
    renderJournalWorldRunes();
    return;
  }
  if (mode === 'equip') {
    document.getElementById('journal-tier-sub').textContent = 'Equip 5 runes of the same radical to activate its magic & unlock hidden barriers.';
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
          ${(!isSealed && assignedWord) ? `draggable="true" ondragstart="onSlotDragStart(event, ${slotIdx}, '${assignedWord.id}')"` : ''}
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