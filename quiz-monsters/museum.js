/********************************************************************
 * museum.js
 * UK Monument: Natural History Museum with Big Ben behind & on the side
 * Entrance Gimmick: Giant Visual Encyclopedia Book
 * - Organizes all VISUAL_QUESTIONS graphics into themed Chapters
 * - Custom retro tooltip for full names, IDs, subcategories & descriptions
 * - Brainy Pokémon floating around the giant book
 * - Interactive Revision Quiz mode for every chapter
 ********************************************************************/

const MUSEUM_BRAINY_POKEMON = [
  { id: 'alakazam', name: 'ALAKAZAM' },
  { id: 'metagross', name: 'METAGROSS' },
  { id: 'slowking', name: 'SLOWKING' },
  { id: 'uxie', name: 'UXIE' },
  { id: 'oranguru', name: 'ORANGURU' },
  { id: 'espeon', name: 'ESPEON' }
];

let _museumChapters = [];
let _museumActiveChapterIdx = 0;
let _museumMode = 'BOOK'; // 'BOOK' | 'REVISION'
let _museumRevQueue = [];
let _museumRevIdx = 0;
let _museumRevScore = 0;

function categorizeVisualQuestion(vq) {
  const q = String(vq.q || '').toLowerCase();
  const ans = String((vq.options && vq.options[vq.answer || 0]) || '').toLowerCase();
  if (q.includes('traditional outfit') || q.includes('uniform is shown')) return 'Outfits & Uniforms';
  if (q.includes('animal or organism')) return 'Animals & Taxonomy';
  if (q.includes('flag')) return 'World Flags';
  if (q.includes('color')) return 'Colors & Shades';
  if (q.includes('body part') || q.includes('organ') || q.includes('gesture')) return 'Body & Biology';
  if (q.includes('animal') || q.includes('bird') || q.includes('insect') || q.includes('creature') || q.includes('amphibian') || q.includes('reptile') || q.includes('mammal') || q.includes('fish')) return 'Animals & Wildlife';
  if (q.includes('flower') || q.includes('blossom')) return 'Flowers & Flora';
  if (q.includes('ba gua') || q.includes('trigram')) return 'Ba Gua Trigrams';
  if (q.includes('constellation') || q.includes('star pattern')) return 'Constellations';
  if (q.includes('spice')) return 'Spices';
  if (q.includes('sauce') || q.includes('condiment') || q.includes('paste')) return 'Sauces & Condiments';
  if (q.includes('road sign') || q.includes('warning sign')) return 'Road Signs';
  if (q.includes('weather') || q.includes('storm') || q.includes('precipitation') || q.includes('sky condition')) return 'Weather & Nature';
  if (q.includes('brand logo')) return 'Global Brands';
  if (q.includes('punctuation')) return 'Punctuation';
  if (q.includes('shape') || q.includes('clock') || q.includes('die') || q.includes('math') || q.includes('symbol') || q.includes('arrow') || q.includes('icon')) return 'Shapes, Math & Icons';
  if (q.includes('fruit') || q.includes('vegetable') || q.includes('food') || q.includes('dish') || q.includes('drink') || q.includes('dessert')) return 'Food & Dishes';
  if (['apple','banana','watermelon','pizza','hamburger','sushi','ice cream','fried egg','carrot','strawberry','grapes','pineapple','chili pepper','cheese','rice ball','donut','noodle bowl','chicken leg','croissant','takoyaki','cherries','lemon','broccoli','corn','mushroom','bread','pretzel','taco','hot dog','french fries','steak','shrimp','crab','fish','cupcake','cookie','candy','lollipop','chocolate','pancakes','waffle','sandwich','dumpling','coffee','milk','orange juice','bubble tea','cake','popcorn','avocado'].includes(ans)) return 'Food & Dishes';
  return 'Landmarks, Science & Culture';
}

const MUSEUM_CHAPTER_DEFS = [
  { key: 'food',              title: 'Food & Drinks' },
  { key: 'colors',            title: 'Colors & Shades' },
  { key: 'body',              title: 'Human Body' },
  { key: 'flags',             title: 'World Flags' },
  { key: 'animals',           title: 'Animals' },
  { key: 'symbols',           title: 'Symbols & Signs' },
  { key: 'nature',            title: 'Nature & Weather' },
  { key: 'science',           title: 'Science & Space' },
  { key: 'landmarks_objects', title: 'Landmarks & Objects' },
  { key: 'clothing',          title: 'Clothing & Outfits' },
  { key: 'brands',            title: 'Brand Logos' }
];

function buildMuseumChapters() {
  const cats = (typeof VISUAL_CATEGORIES !== 'undefined' && VISUAL_CATEGORIES) ? VISUAL_CATEGORIES : null;
  if (cats && Object.keys(cats).length > 0) {
    const chapters = [];
    const usedKeys = new Set();
    MUSEUM_CHAPTER_DEFS.forEach(def => {
      const list = cats[def.key];
      if (Array.isArray(list) && list.length > 0) {
        const items = list.filter(vq => vq && vq.pixelArt && Array.isArray(vq.pixelArt.grid));
        if (items.length > 0) {
          chapters.push({ key: def.key, title: def.title, items });
          usedKeys.add(def.key);
        }
      }
    });
    // Append any extra categories registered in VISUAL_CATEGORIES dynamically
    Object.keys(cats).forEach(k => {
      if (usedKeys.has(k)) return;
      const list = cats[k];
      if (Array.isArray(list) && list.length > 0) {
        const items = list.filter(vq => vq && vq.pixelArt && Array.isArray(vq.pixelArt.grid));
        if (items.length > 0) {
          const pretty = k.replace(/[_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          chapters.push({ key: k, title: pretty, items });
        }
      }
    });
    _museumChapters = chapters;
    if (_museumActiveChapterIdx >= _museumChapters.length) _museumActiveChapterIdx = 0;
    return;
  }

  // Fallback if VISUAL_CATEGORIES is unavailable
  const pool = (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) ? VISUAL_QUESTIONS : [];
  const map = new Map();
  pool.forEach(vq => {
    if (!vq || !vq.pixelArt || !Array.isArray(vq.pixelArt.grid)) return;
    const chName = categorizeVisualQuestion(vq);
    if (!map.has(chName)) map.set(chName, []);
    map.get(chName).push(vq);
  });
  _museumChapters = Array.from(map.entries()).map(([title, items]) => ({ title, items }));
  if (_museumActiveChapterIdx >= _museumChapters.length) _museumActiveChapterIdx = 0;
}

function escapeMuseumHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getOrCreateMuseumTooltip() {
  let tip = document.getElementById('museumVisualTooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.id = 'museumVisualTooltip';
    tip.className = 'hidden fixed z-[95] pointer-events-none bg-slate-950/95 text-amber-200 border-2 border-amber-400 rounded px-2.5 py-2 text-[8px] sm:text-[9px] font-bold shadow-2xl max-w-[260px] leading-snug';
    document.body.appendChild(tip);
  }
  return tip;
}

function positionMuseumTooltip(tip, e) {
  const pad = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rect = tip.getBoundingClientRect();
  let left = e.clientX + pad;
  let top = e.clientY + pad;
  if (left + rect.width > vw - 8) left = Math.max(8, e.clientX - rect.width - pad);
  if (top + rect.height > vh - 8) top = Math.max(8, e.clientY - rect.height - pad);
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideMuseumTooltip() {
  const tip = document.getElementById('museumVisualTooltip');
  if (tip) tip.classList.add('hidden');
}

function ensureUKMuseumModal() {
  let modal = document.getElementById('ukMuseumModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'ukMuseumModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-5xl flex items-center justify-center gap-3 relative">
      <!-- Floating Brainy Pokémon (Left) -->
      <div id="museumBrainyLeft" class="hidden xl:flex flex-col gap-6 shrink-0 items-center"></div>

      <!-- Giant Open Encyclopedia Book -->
      <div class="w-full max-w-4xl retro-box p-3 sm:p-4 max-h-[90vh] flex flex-col gap-2.5 overflow-hidden border-4 border-amber-700 bg-amber-50">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-300 pb-2 shrink-0">
          <div>
            <h2 class="text-xs sm:text-sm font-bold text-amber-950">NATURAL HISTORY MUSEUM — GIANT VISUAL ENCYCLOPEDIA</h2>
            <p class="text-[8px] text-amber-800 mt-0.5">Browse every 16x16 visual graphic by chapter or test yourself with Chapter Revision!</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button id="museumModeBookBtn" type="button" class="pixel-btn bg-amber-600 text-white text-[8px] px-2.5 py-1 font-bold">ENCYCLOPEDIA</button>
            <button id="museumModeRevBtn" type="button" class="pixel-btn bg-indigo-600 text-white text-[8px] px-2.5 py-1 font-bold">CHAPTER REVISION</button>
            <button id="closeUKMuseumBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
          </div>
        </div>



        <!-- Book Page View -->
        <div id="museumBookView" class="flex-1 overflow-y-auto bg-amber-100/60 border-2 border-amber-400 rounded p-2.5 min-h-[260px]">
          <div class="flex items-center justify-between border-b border-amber-300 pb-1.5 mb-2">
            <span id="museumChapterTitle" class="text-[10px] font-bold text-amber-950">CHAPTER 1</span>
            <span id="museumChapterCount" class="text-[8px] font-bold text-amber-800">0 ITEMS</span>
          </div>
          <div id="museumGraphicGrid" class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2"></div>
        </div>

        <!-- Chapter Revision Quiz View -->
        <div id="museumRevisionView" class="hidden flex-1 overflow-y-auto bg-white border-2 border-indigo-400 rounded p-3 flex-col gap-3 min-h-[260px]">
          <div class="flex items-center justify-between text-[9px] font-bold text-indigo-900 border-b border-indigo-200 pb-1.5">
            <span id="museumRevProgress">QUESTION 1 / 10</span>
            <span id="museumRevScore" class="text-emerald-700">SCORE: 0</span>
          </div>
          <div class="flex flex-col sm:flex-row items-center gap-4 bg-slate-100 border-2 border-slate-300 rounded p-3">
            <div id="museumRevArtBox" class="w-20 h-20 rounded bg-slate-700 border-2 border-amber-400 flex items-center justify-center shrink-0 p-1"></div>
            <p id="museumRevPrompt" class="text-xs sm:text-sm font-bold text-slate-900"></p>
          </div>
          <div id="museumRevChoices" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
          <div class="flex items-center justify-between pt-1">
            <span id="museumRevFeedback" class="text-[9px] font-bold text-indigo-900"></span>
            <button id="museumRevNextBtn" type="button" class="hidden pixel-btn bg-emerald-600 text-white text-[9px] font-bold px-4 py-1.5">NEXT ▶</button>
          </div>
        </div>
      </div>

      <!-- Vertical Chapter Sidebar (like Dex Region Tabs) -->
      <aside id="museumChapterTabs" style="display:flex;" class="flex-col gap-1 shrink-0 w-32 sm:w-40 max-h-[82vh] overflow-y-auto pr-1 z-50 bg-slate-900/95 border-2 border-amber-400 rounded p-1.5 shadow-2xl"></aside>

      <!-- Floating Brainy Pokémon (Right) -->
      <div id="museumBrainyRight" class="hidden xl:flex flex-col gap-6 shrink-0 items-center"></div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeUKMuseumBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    hideMuseumTooltip();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  });
  document.getElementById('museumModeBookBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _museumMode = 'BOOK';
    renderMuseumView();
  });
  document.getElementById('museumModeRevBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _museumMode = 'REVISION';
    startChapterRevision();
  });
  document.getElementById('museumRevNextBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _museumRevIdx++;
    renderRevisionQuestion();
  });

  return modal;
}

function renderBrainyPokemonFloaters() {
  const leftEl = document.getElementById('museumBrainyLeft');
  const rightEl = document.getElementById('museumBrainyRight');
  if (!leftEl || !rightEl || typeof renderMonsterSVG !== 'function') return;
  leftEl.innerHTML = '';
  rightEl.innerHTML = '';
  MUSEUM_BRAINY_POKEMON.forEach((mon, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'w-16 h-16 bg-slate-900/80 border-2 border-amber-400 rounded-full p-1.5 anim-idle shadow-xl';
    wrap.style.animationDelay = `${(idx * 0.35).toFixed(2)}s`;
    wrap.innerHTML = renderMonsterSVG(mon, false);
    (idx % 2 === 0 ? leftEl : rightEl).appendChild(wrap);
  });
}

function renderMuseumChapterTabs() {
  const tabs = document.getElementById('museumChapterTabs');
  if (!tabs) return;
  tabs.innerHTML = '';
  _museumChapters.forEach((ch, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const active = idx === _museumActiveChapterIdx;
    btn.className = `pixel-btn text-[7px] sm:text-[8px] px-2 py-1.5 font-bold text-left w-full flex items-center justify-between gap-1 transition-transform shadow ${
      active ? 'bg-amber-600 text-white ring-2 ring-amber-300 translate-x-0.5' : 'bg-slate-800 hover:bg-slate-700 text-amber-100'
    }`;
    btn.innerHTML = `<span class="truncate">${idx + 1}. ${ch.title}</span><span class="text-[6px] opacity-80 shrink-0">${ch.items.length}</span>`;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _museumActiveChapterIdx = idx;
      if (_museumMode === 'REVISION') startChapterRevision();
      else renderMuseumView();
    });
    tabs.appendChild(btn);
  });
}

function renderMuseumView() {
  renderMuseumChapterTabs();
  const bookView = document.getElementById('museumBookView');
  const revView = document.getElementById('museumRevisionView');
  if (bookView) bookView.classList.toggle('hidden', _museumMode !== 'BOOK');
  if (revView) {
    revView.classList.toggle('hidden', _museumMode !== 'REVISION');
    revView.classList.toggle('flex', _museumMode === 'REVISION');
  }

  if (_museumMode !== 'BOOK') return;
  const ch = _museumChapters[_museumActiveChapterIdx];
  if (!ch) return;

  const titleEl = document.getElementById('museumChapterTitle');
  const countEl = document.getElementById('museumChapterCount');
  const grid = document.getElementById('museumGraphicGrid');
  if (titleEl) titleEl.textContent = `CHAPTER ${_museumActiveChapterIdx + 1}: ${ch.title.toUpperCase()}`;
  if (countEl) countEl.textContent = `${ch.items.length} SPECIMENS`;
  if (!grid) return;

  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  ch.items.forEach(item => {
    const fullName = (item.options && item.options[item.answer || 0]) || 'Unknown';
    const card = document.createElement('div');
    card.className = 'bg-white border-2 border-amber-700 rounded p-1.5 flex flex-col items-center gap-1 hover:bg-amber-100 cursor-pointer';
    const artHolder = document.createElement('div');
    artHolder.className = 'w-12 h-12 rounded bg-slate-700 border border-slate-900 flex items-center justify-center p-0.5';
    if (typeof renderQuestionPixelArtCanvas === 'function') {
      artHolder.appendChild(renderQuestionPixelArtCanvas(item.pixelArt, 44));
    }
    const lbl = document.createElement('div');
    lbl.className = 'text-[7px] font-bold text-slate-900 truncate w-full text-center';
    lbl.textContent = fullName;

    card.appendChild(artHolder);
    card.appendChild(lbl);

    // Custom tooltip with ID, full name, chapter, subcategory, type & description
    card.addEventListener('mouseenter', (e) => {
      const tip = getOrCreateMuseumTooltip();
      const idBadge = item.id != null
        ? `<span class="text-slate-400 mr-1">#${escapeMuseumHtml(String(item.id).padStart(4, '0'))}</span>`
        : '';
      const subBadge = item.subcategory
        ? `<span class="text-emerald-300">${escapeMuseumHtml(item.subcategory)}</span> • `
        : '';
      const descHtml = item.desc
        ? `<div class="text-slate-200 font-normal mt-1 pt-1 border-t border-slate-700/80">${escapeMuseumHtml(item.desc)}</div>`
        : '';
      tip.innerHTML =
        `<div class="text-amber-300">${idBadge}${escapeMuseumHtml(fullName)}</div>` +
        `<div class="text-sky-300 mt-0.5">${subBadge}${escapeMuseumHtml(ch.title)} • ${escapeMuseumHtml(item.type || 'NORMAL')}</div>` +
        descHtml;
      tip.classList.remove('hidden');
      positionMuseumTooltip(tip, e);
    });
    card.addEventListener('mousemove', (e) => {
      const tip = document.getElementById('museumVisualTooltip');
      if (tip && !tip.classList.contains('hidden')) {
        positionMuseumTooltip(tip, e);
      }
    });
    card.addEventListener('mouseleave', hideMuseumTooltip);

    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

function startChapterRevision() {
  const ch = _museumChapters[_museumActiveChapterIdx];
  if (!ch || ch.items.length === 0) return;
  _museumRevQueue = ch.items.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(10, ch.items.length));
  _museumRevIdx = 0;
  _museumRevScore = 0;
  renderMuseumView();
  renderRevisionQuestion();
}

function renderRevisionQuestion() {
  const progEl = document.getElementById('museumRevProgress');
  const scoreEl = document.getElementById('museumRevScore');
  const artBox = document.getElementById('museumRevArtBox');
  const promptEl = document.getElementById('museumRevPrompt');
  const choicesEl = document.getElementById('museumRevChoices');
  const fbEl = document.getElementById('museumRevFeedback');
  const nextBtn = document.getElementById('museumRevNextBtn');

  if (scoreEl) scoreEl.textContent = `SCORE: ${_museumRevScore} / ${_museumRevQueue.length}`;
  if (nextBtn) nextBtn.classList.add('hidden');
  if (fbEl) fbEl.textContent = '';

  if (_museumRevIdx >= _museumRevQueue.length) {
    if (progEl) progEl.textContent = 'CHAPTER REVISION COMPLETE!';
    if (artBox) artBox.innerHTML = '<span class="text-amber-300 text-lg font-bold">★</span>';
    if (promptEl) promptEl.textContent = `You scored ${_museumRevScore} out of ${_museumRevQueue.length} on ${_museumChapters[_museumActiveChapterIdx].title}!`;
    if (choicesEl) {
      choicesEl.innerHTML = '';
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'col-span-full pixel-btn bg-indigo-600 text-white text-[9px] font-bold py-2.5';
      retryBtn.textContent = 'PRACTICE THIS CHAPTER AGAIN';
      retryBtn.addEventListener('click', startChapterRevision);
      choicesEl.appendChild(retryBtn);
    }
    return;
  }

  const item = _museumRevQueue[_museumRevIdx];
  if (progEl) progEl.textContent = `QUESTION ${_museumRevIdx + 1} / ${_museumRevQueue.length}`;
  if (artBox) {
    artBox.innerHTML = '';
    if (typeof renderQuestionPixelArtCanvas === 'function') {
      artBox.appendChild(renderQuestionPixelArtCanvas(item.pixelArt, 64));
    }
  }
  if (promptEl) promptEl.textContent = item.q || 'What is this?';

  const opts = item.options.map((text, i) => ({ text, isCorrect: i === (item.answer || 0) }))
    .sort(() => Math.random() - 0.5);

  if (choicesEl) {
    choicesEl.innerHTML = '';
    opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pixel-btn bg-white hover:bg-indigo-50 text-slate-900 p-2 text-[9px] font-bold text-left';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        choicesEl.querySelectorAll('button').forEach(b => { b.disabled = true; });
        if (opt.isCorrect) {
          _museumRevScore++;
          btn.className = 'pixel-btn bg-emerald-500 text-white p-2 text-[9px] font-bold text-left';
          if (typeof sfx !== 'undefined') sfx.captureFanfare();
          if (fbEl) fbEl.textContent = 'CORRECT!';
        } else {
          btn.className = 'pixel-btn bg-red-600 text-white p-2 text-[9px] font-bold text-left';
          if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
          const ans = item.options[item.answer || 0];
          if (fbEl) fbEl.textContent = `Answer: ${ans}`;
        }
        if (scoreEl) scoreEl.textContent = `SCORE: ${_museumRevScore} / ${_museumRevQueue.length}`;
        if (nextBtn) nextBtn.classList.remove('hidden');
      });
      choicesEl.appendChild(btn);
    });
  }
}

window.openUKNaturalMuseum = function() {
  if (typeof ensureNonInteractiveMonumentsRegistered === 'function') ensureNonInteractiveMonumentsRegistered();
  buildMuseumChapters();
  const modal = ensureUKMuseumModal();
  const tabsEl = document.getElementById('museumChapterTabs');
  if (tabsEl) tabsEl.style.display = 'flex';
  _museumMode = 'BOOK';
  renderBrainyPokemonFloaters();
  renderMuseumView();
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};



function getUKMuseumMonument() {
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS && MONUMENT_DEFS.natural_museum) {
    return MONUMENT_DEFS.natural_museum;
  }
  return null;
}

function isUKMuseumMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return ['UK', 'LONDON', 'BRITAIN', 'ENGLAND'].some(k => mapId.includes(k));
}

function getUKMuseumPlacement() {
  const mon = getUKMuseumMonument();
  if (!mon) return null;
  return {
    mon,
    x: mon.x,
    y: mon.y,
    w: mon.tilesW || 4,
    h: mon.tilesH || 4,
    doorX: mon.doorX,
    doorW: mon.doorW || 2,
    doorY: mon.doorY
  };
}

function isUKMuseumBlockedTile(col, row) {
  if (!isUKMuseumMap()) return false;
  const p = getUKMuseumPlacement();
  if (!p) return false;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isUKMuseumEntranceTile(col, row) {
  if (!isUKMuseumMap()) return false;
  const p = getUKMuseumPlacement();
  if (!p) return false;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtUKMuseumEntrance() {
  if (!isUKMuseumMap() || !state.playerWorld) return false;
  const p = getUKMuseumPlacement();
  if (!p) return false;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isUKMuseumEntranceTile(pw.gridX, pw.gridY);
  const facingMon = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingMon;
}

let _ukmuseumWasOnMat = false;
function pollUKMuseumEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _ukmuseumWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isUKMuseumEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_ukmuseumWasOnMat && !state.busy) {
    _ukmuseumWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openUKNaturalMuseum();
  } else if (!onMat) {
    _ukmuseumWasOnMat = false;
  }
}

function drawUKMuseumOnCanvas(ctx, animTick) {
  if (!isUKMuseumMap()) return;
  const p = getUKMuseumPlacement();
  if (!p) return;

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts;
  const h = p.h * ts;
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;

  ctx.save();

  // Pulsing twin-tile entrance mat (exact same style as Fighting Dojo & Ivory Institute)
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // Subtle base drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);

  // Draw the 64x64 pixel-art monument from MONUMENT_DEFS (live-editable in Studio!)
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }

  const clockAlpha = (animTick % 2 === 0) ? 0.26 : 0.12;
  ctx.fillStyle = `rgba(250, 204, 21, ${clockAlpha})`;
  ctx.beginPath();
  ctx.arc(x + Math.round(w * (54 / 64)), y + Math.round(h * (22 / 64)), 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  pollUKMuseumEntranceStep();
}

function installUKMuseumHooks() {
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._ukmuseumWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtUKMuseumEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openUKNaturalMuseum();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._ukmuseumWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installUKMuseumHooks, 140);
});