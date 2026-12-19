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

const MUSEUM_BGM_SOURCES = [
  'audios/museum.mp3',
  'audio/museum.mp3',
  'museum.mp3'
];

let _museumChapters = [];
let _museumActiveChapterIdx = 0;
let _museumMode = 'BOOK'; // 'BOOK' | 'REVISION'
let _museumRevQueue = [];
let _museumRevIdx = 0;
let _museumRevScore = 0;
let _museumAudio = null;
let _museumModalOpen = false;

function stopMuseumBgm() {
  if (_museumAudio) {
    try {
      _museumAudio.pause();
      _museumAudio.currentTime = 0;
    } catch (e) {}
    _museumAudio = null;
  }
}

function playMuseumBgm() {
  if (!_museumModalOpen) return;
  if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
  stopMuseumBgm();

  const trySource = (idx) => {
    if (!_museumModalOpen) return;
    if (idx >= MUSEUM_BGM_SOURCES.length) return;
    try {
      const audio = new Audio(MUSEUM_BGM_SOURCES[idx]);
      audio.loop = true;
      audio.volume = 0.5;
      _museumAudio = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (_museumAudio === audio && _museumModalOpen) trySource(idx + 1);
        });
      }
    } catch (e) {
      trySource(idx + 1);
    }
  };
  trySource(0);
}

let _museumCuratorIdx = 0;
let _museumWikiRequestToken = 0;
let _museumWikiViewMode = 'SUMMARY'; // 'SUMMARY' | 'IFRAME'
let _museumCurrentWikiData = null;
let _museumSelectedCardEl = null;
const _museumWikiCache = new Map();

function getMuseumActiveCurator() {
  return MUSEUM_BRAINY_POKEMON[_museumCuratorIdx % MUSEUM_BRAINY_POKEMON.length];
}

function getMuseumWikiContextHint(item, chapter) {
  const chKey = String(chapter?.key || '').toLowerCase();
  const sub = String(item?.subcategory || '').toLowerCase();
  if (chKey === 'flags') return 'flag';
  if (chKey === 'colors') return 'color';
  if (chKey === 'body') return 'anatomy';
  if (chKey === 'animals') return 'animal';
  if (chKey === 'brands') return 'company brand';
  if (chKey === 'clothing') return 'clothing garment';
  if (chKey === 'symbols') return 'symbol sign';
  if (chKey === 'nature') return 'weather nature';
  if (chKey === 'science') return 'science';
  if (chKey === 'landmarks_objects') return 'landmark object';
  if (chKey === 'food' || sub) {
    if (sub.includes('fruit')) return 'fruit';
    if (sub.includes('vegetable')) return 'vegetable';
    if (sub.includes('grain') || sub.includes('cereal')) return 'grain pasta food';
    if (sub.includes('meat') || sub.includes('poultry')) return 'meat food';
    if (sub.includes('seafood')) return 'seafood';
    if (sub.includes('dairy') || sub.includes('egg')) return 'dairy food';
    if (sub.includes('bakery') || sub.includes('bread')) return 'bread pastry';
    if (sub.includes('beverage')) return 'drink beverage';
    if (sub.includes('frozen') || sub.includes('snack')) return 'dessert snack';
    if (sub.includes('spice') || sub.includes('condiment') || sub.includes('pantry')) return 'spice condiment';
    if (sub.includes('international')) return 'dish cuisine';
    return 'food';
  }
  return '';
}

function isWikiSummaryMismatchForChapter(summary, chapter) {
  if (!summary) return true;
  if (summary.type === 'disambiguation') return true;
  const chKey = String(chapter?.key || '').toLowerCase();
  const text = `${summary.title || ''} ${summary.description || ''} ${summary.extract || ''}`.toLowerCase();
  if (chKey === 'food') {
    if (/\b(country in|sovereign state|republic of|american technology company|calendar day|day of the month|programming language|band formed|album by|film directed)\b/.test(text) &&
        !/\b(fruit|vegetable|food|dish|cuisine|edible|spice|herb|pastry|bread|cheese|meat|drink|beverage|sauce|soup|noodle|pasta|berry|nut|seed|grain|cultivar|plant|bird|fish)\b/.test(text)) {
      return true;
    }
  } else if (chKey === 'colors') {
    if (!/\b(color|colour|hue|shade|tint|pigment|wavelength|spectrum|rgb)\b/.test(text)) return true;
  } else if (chKey === 'flags') {
    if (!/\b(flag|banner|ensign|tricolor|tricolour)\b/.test(text)) return true;
  } else if (chKey === 'brands') {
    if (!/\b(company|corporation|brand|manufacturer|multinational|conglomerate|enterprise|automaker|retailer|software|logo|founded)\b/.test(text)) return true;
  }
  return false;
}

async function fetchWikiSummaryByTitle(title) {
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) return null;
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanTitle.replace(/\s+/g, '_'))}`;
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || !data.title) return null;
  return {
    title: data.title,
    description: data.description || '',
    extract: data.extract || '',
    type: data.type || 'standard',
    thumbnail: data.thumbnail?.source || null,
    pageUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(data.title.replace(/\s+/g, '_'))}`,
    mobileUrl: data.content_urls?.mobile?.page || `https://en.m.wikipedia.org/wiki/${encodeURIComponent(data.title.replace(/\s+/g, '_'))}`
  };
}

async function searchWikiTitles(query, limit = 5) {
  const q = String(query || '').trim();
  if (!q) return [];
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=${limit}&format=json&origin=*`;
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) return [];
  const data = await res.json();
  const hits = data?.query?.search;
  if (!Array.isArray(hits)) return [];
  return hits.map(h => h.title).filter(Boolean);
}

async function fetchWikiLongExtract(title) {
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) return '';
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exchars=1800&redirects=1&titles=${encodeURIComponent(cleanTitle)}&format=json&origin=*`;
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) return '';
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return '';
  const firstPage = Object.values(pages)[0];
  return (firstPage && firstPage.extract) ? String(firstPage.extract).trim() : '';
}

async function resolveMuseumWikiEntry(item, chapter, forcedTitle = null) {
  const fullName = (item.options && item.options[item.answer || 0]) || 'Unknown';
  const chKey = String(chapter?.key || chapter?.title || '').toLowerCase();
  const cacheKey = forcedTitle ? `TITLE::${forcedTitle}` : `${chKey}::${fullName}`;
  if (_museumWikiCache.has(cacheKey)) {
    return _museumWikiCache.get(cacheKey);
  }

  let summary = null;
  let alternates = [];
  const hint = getMuseumWikiContextHint(item, chapter);

  if (forcedTitle) {
    summary = await fetchWikiSummaryByTitle(forcedTitle);
    alternates = await searchWikiTitles(forcedTitle, 4);
  } else {
    const baseClean = fullName.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    const parenMatch = fullName.match(/\(([^)]+)\)/);
    const parenTerm = parenMatch ? parenMatch[1].trim() : '';

    // Special smart title candidates
    const directCandidates = [];
    if (chKey === 'flags' && !/^flag of\b/i.test(baseClean)) {
      directCandidates.push(`Flag of ${baseClean}`);
    }
    if (fullName.toLowerCase() === 'pink lettuce') {
      directCandidates.push('Radicchio');
    }
    if (parenTerm) directCandidates.push(parenTerm);
    directCandidates.push(baseClean);

    for (const cand of directCandidates) {
      const hit = await fetchWikiSummaryByTitle(cand);
      if (hit && !isWikiSummaryMismatchForChapter(hit, chapter)) {
        summary = hit;
        break;
      }
    }

    // Context-aware MediaWiki search for alternates & disambiguation fallback
    const searchQ = hint ? `${baseClean} ${hint}` : baseClean;
    const searchHits = await searchWikiTitles(searchQ, 5);
    const plainHits = (searchHits.length < 3) ? await searchWikiTitles(baseClean, 4) : [];
    const mergedHits = Array.from(new Set([...searchHits, ...plainHits]));
    alternates = mergedHits;

    if (!summary) {
      for (const titleCand of mergedHits.slice(0, 3)) {
        const hit = await fetchWikiSummaryByTitle(titleCand);
        if (hit && hit.type !== 'disambiguation') {
          summary = hit;
          break;
        }
      }
    }

    // Last resort: accept first direct hit even if disambiguation/generic
    if (!summary) {
      for (const cand of directCandidates) {
        const hit = await fetchWikiSummaryByTitle(cand);
        if (hit) { summary = hit; break; }
      }
    }
  }

  const result = {
    itemName: fullName,
    item,
    chapter,
    summary,
    longExtract: null,
    alternates: alternates.filter(t => !summary || t.toLowerCase() !== summary.title.toLowerCase()).slice(0, 3)
  };
  _museumWikiCache.set(cacheKey, result);
  return result;
}

function renderPsychicCuratorHeader(statusText = 'READY', isLoading = false) {
  const avatarEl = document.getElementById('museumPsychicCuratorAvatar');
  const nameEl = document.getElementById('museumPsychicCuratorName');
  const statusEl = document.getElementById('museumPsychicStatusBadge');
  const curator = getMuseumActiveCurator();

  if (avatarEl && typeof renderMonsterSVG === 'function') {
    avatarEl.innerHTML = renderMonsterSVG(curator, false);
    avatarEl.classList.toggle('animate-pulse', Boolean(isLoading));
    avatarEl.style.boxShadow = isLoading
      ? '0 0 18px 4px rgba(232, 121, 249, 0.85)'
      : '0 0 10px 1px rgba(192, 132, 252, 0.45)';
  }
  if (nameEl) {
    nameEl.textContent = `${curator.name} • PSYCHIC WIKI`;
  }
  if (statusEl) {
    statusEl.textContent = statusText;
    statusEl.className = `text-[7px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
      isLoading
        ? 'bg-fuchsia-500 text-white animate-pulse'
        : (statusText === 'LINKED'
          ? 'bg-emerald-500 text-slate-950'
          : (statusText === 'OFFLINE' ? 'bg-amber-400 text-slate-950' : 'bg-purple-700 text-purple-100'))
    }`;
  }
}

function renderMuseumWikiPanel(data) {
  _museumCurrentWikiData = data;
  const bodyEl = document.getElementById('museumWikiBody');
  const toolbarEl = document.getElementById('museumWikiToolbar');
  const openExtEl = document.getElementById('museumWikiOpenExt');
  const sumBtn = document.getElementById('museumWikiModeSumBtn');
  const webBtn = document.getElementById('museumWikiModeWebBtn');
  if (!bodyEl) return;

  if (!data) {
    if (toolbarEl) toolbarEl.classList.add('hidden');
    const curator = getMuseumActiveCurator();
    renderPsychicCuratorHeader('READY', false);
    bodyEl.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center gap-2 py-8 px-2 text-purple-100">
        <div class="text-[10px] font-bold text-fuchsia-300">TELEPATHIC WIKIPEDIA LINK</div>
        <p class="text-[8px] sm:text-[9px] text-purple-200 leading-relaxed">
          Click any specimen card in the Encyclopedia and <strong>${escapeMuseumHtml(curator.name)}</strong> will psychically project its live Wikipedia article right here!
        </p>
        <p class="text-[7px] text-purple-400 mt-1">Tip: Click ${escapeMuseumHtml(curator.name)} above to swap Psychic curators.</p>
      </div>
    `;
    return;
  }

  const { itemName, item, chapter, summary, alternates } = data;
  if (toolbarEl) {
    toolbarEl.classList.remove('hidden');
    toolbarEl.classList.add('flex');
  }
  if (sumBtn && webBtn) {
    sumBtn.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${
      _museumWikiViewMode === 'SUMMARY' ? 'bg-fuchsia-600 text-white ring-1 ring-fuchsia-300' : 'bg-slate-800 text-purple-200 hover:bg-slate-700'
    }`;
    webBtn.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${
      _museumWikiViewMode === 'IFRAME' ? 'bg-fuchsia-600 text-white ring-1 ring-fuchsia-300' : 'bg-slate-800 text-purple-200 hover:bg-slate-700'
    }`;
  }

  const fallbackSearchUrl = `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(itemName)}`;
  if (openExtEl) {
    openExtEl.href = summary?.pageUrl || fallbackSearchUrl;
  }

  if (!summary) {
    renderPsychicCuratorHeader('OFFLINE', false);
    bodyEl.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'flex flex-col gap-2 text-purple-100';
    box.innerHTML = `
      <div class="flex items-center gap-2 bg-slate-900/90 border border-purple-500/60 rounded p-2">
        <div id="museumWikiLocalArt" class="w-11 h-11 rounded bg-slate-700 border border-amber-400 flex items-center justify-center shrink-0"></div>
        <div class="min-w-0">
          <div class="text-[10px] font-bold text-amber-300 truncate">${escapeMuseumHtml(itemName)}</div>
          <div class="text-[7px] text-purple-300">${escapeMuseumHtml(item.subcategory || chapter?.title || '')}</div>
        </div>
      </div>
      <div class="text-[8px] text-amber-200 bg-slate-900/70 border border-amber-500/40 rounded p-2 leading-relaxed">
        Could not reach Wikipedia right now (offline or no exact article found). Showing local Museum notes:
      </div>
      <p class="text-[8px] sm:text-[9px] text-slate-200 leading-relaxed bg-slate-900/80 rounded p-2 border border-slate-700">
        ${escapeMuseumHtml(item.desc || item.q || 'Museum specimen.')}
      </p>
      <a href="${escapeMuseumHtml(fallbackSearchUrl)}" target="_blank" rel="noopener noreferrer" class="pixel-btn bg-indigo-600 hover:bg-indigo-500 text-white text-[8px] font-bold text-center py-1.5">
        SEARCH WIKIPEDIA ↗
      </a>
    `;
    bodyEl.appendChild(box);
    const localArt = box.querySelector('#museumWikiLocalArt');
    if (localArt && typeof renderQuestionPixelArtCanvas === 'function' && item.pixelArt) {
      localArt.appendChild(renderQuestionPixelArtCanvas(item.pixelArt, 38));
    }
    return;
  }

  renderPsychicCuratorHeader('LINKED', false);

  if (_museumWikiViewMode === 'IFRAME') {
    bodyEl.innerHTML = `
      <div class="flex flex-col gap-1.5 h-full">
        <div class="text-[7px] text-purple-300 flex items-center justify-between gap-1">
          <span class="truncate font-bold text-fuchsia-200">en.m.wikipedia.org: ${escapeMuseumHtml(summary.title)}</span>
        </div>
        <iframe
          src="${escapeMuseumHtml(summary.mobileUrl)}"
          title="Wikipedia: ${escapeMuseumHtml(summary.title)}"
          class="w-full h-[360px] lg:h-[440px] rounded border-2 border-fuchsia-400/70 bg-white"
          loading="lazy"
          referrerpolicy="no-referrer"
        ></iframe>
      </div>
    `;
    return;
  }

  // Default SUMMARY view (fast, crisp, CORS-native, zero iframe issues)
  bodyEl.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'flex flex-col gap-2 text-purple-50';

  const headerRow = document.createElement('div');
  headerRow.className = 'flex items-center gap-2 bg-slate-900/90 border border-fuchsia-400/60 rounded p-2';
  const artSlot = document.createElement('div');
  artSlot.className = 'w-12 h-12 rounded bg-slate-700 border border-amber-400 flex items-center justify-center shrink-0 p-0.5';
  if (typeof renderQuestionPixelArtCanvas === 'function' && item.pixelArt) {
    artSlot.appendChild(renderQuestionPixelArtCanvas(item.pixelArt, 40));
  }
  headerRow.appendChild(artSlot);

  if (summary.thumbnail) {
    const img = document.createElement('img');
    img.src = summary.thumbnail;
    img.alt = summary.title;
    img.className = 'w-12 h-12 rounded object-cover border border-fuchsia-300 shrink-0 bg-slate-800';
    img.onerror = () => { img.remove(); };
    headerRow.appendChild(img);
  }

  const titleBox = document.createElement('div');
  titleBox.className = 'min-w-0 flex-1';
  titleBox.innerHTML = `
    <div class="text-[9px] sm:text-[10px] font-bold text-amber-300 leading-tight break-words">${escapeMuseumHtml(summary.title)}</div>
    ${summary.description ? `<div class="text-[7px] text-fuchsia-200 mt-0.5 leading-snug">${escapeMuseumHtml(summary.description)}</div>` : ''}
  `;
  headerRow.appendChild(titleBox);
  wrap.appendChild(headerRow);

  const extractBox = document.createElement('div');
  extractBox.className = 'bg-slate-900/85 border border-purple-500/40 rounded p-2 text-[8px] sm:text-[9px] text-slate-100 leading-relaxed whitespace-pre-line';
  extractBox.textContent = data.longExtract || summary.extract || 'No summary text available.';
  wrap.appendChild(extractBox);

  // "Read More" button to load expanded plain-text article extract
  if (!data.longExtract) {
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'pixel-btn bg-purple-700 hover:bg-purple-600 text-white text-[7px] sm:text-[8px] font-bold py-1 px-2';
    moreBtn.textContent = 'READ FULL INTRO ▼';
    moreBtn.addEventListener('click', async () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      moreBtn.disabled = true;
      moreBtn.textContent = 'CHANNELING MORE...';
      renderPsychicCuratorHeader('CHANNELING...', true);
      try {
        const fullTxt = await fetchWikiLongExtract(summary.title);
        if (fullTxt && fullTxt.length > (summary.extract || '').length) {
          data.longExtract = fullTxt;
        } else {
          data.longExtract = summary.extract || 'End of article preview.';
        }
      } catch (e) {
        data.longExtract = summary.extract || '';
      }
      if (_museumCurrentWikiData === data) {
        renderMuseumWikiPanel(data);
      }
    });
    wrap.appendChild(moreBtn);
  }

  // Local Museum Card Note
  if (item.desc) {
    const note = document.createElement('div');
    note.className = 'bg-amber-950/50 border border-amber-500/40 rounded p-1.5 text-[7px] text-amber-200 leading-snug';
    note.innerHTML = `<span class="font-bold text-amber-300">MUSEUM NOTE:</span> ${escapeMuseumHtml(item.desc)}`;
    wrap.appendChild(note);
  }

  // Alternate Wikipedia matches for disambiguation
  if (Array.isArray(alternates) && alternates.length > 0) {
    const altWrap = document.createElement('div');
    altWrap.className = 'flex flex-col gap-1 pt-1 border-t border-purple-700/60';
    altWrap.innerHTML = '<div class="text-[7px] font-bold text-purple-300">RELATED WIKI PAGES:</div>';
    const chips = document.createElement('div');
    chips.className = 'flex flex-wrap gap-1';
    alternates.forEach(altTitle => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'pixel-btn bg-slate-800 hover:bg-purple-800 text-fuchsia-200 text-[7px] px-1.5 py-0.5 font-bold';
      chip.textContent = altTitle;
      chip.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        loadMuseumItemWiki(item, chapter, null, altTitle);
      });
      chips.appendChild(chip);
    });
    altWrap.appendChild(chips);
    wrap.appendChild(altWrap);
  }

  bodyEl.appendChild(wrap);
}

async function loadMuseumItemWiki(item, chapter, cardEl = null, forcedTitle = null) {
  if (!item) return;
  const fullName = forcedTitle || ((item.options && item.options[item.answer || 0]) || 'Unknown');

  if (cardEl) {
    if (_museumSelectedCardEl && _museumSelectedCardEl !== cardEl) {
      _museumSelectedCardEl.classList.remove('ring-2', 'ring-fuchsia-500', 'bg-fuchsia-100');
    }
    _museumSelectedCardEl = cardEl;
    cardEl.classList.add('ring-2', 'ring-fuchsia-500', 'bg-fuchsia-100');
  }

  const reqToken = ++_museumWikiRequestToken;
  const curator = getMuseumActiveCurator();
  renderPsychicCuratorHeader('CHANNELING...', true);

  const bodyEl = document.getElementById('museumWikiBody');
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center gap-2.5 py-8 px-2">
        <div class="w-10 h-10 rounded-full border-4 border-fuchsia-400 border-t-transparent animate-spin"></div>
        <div class="text-[9px] font-bold text-fuchsia-300">${escapeMuseumHtml(curator.name)} IS CHANNELING...</div>
        <div class="text-[8px] text-purple-200">Loading Wikipedia for <strong>${escapeMuseumHtml(fullName)}</strong></div>
      </div>
    `;
  }

  try {
    const resolved = await resolveMuseumWikiEntry(item, chapter, forcedTitle);
    if (reqToken !== _museumWikiRequestToken || !_museumModalOpen) return;
    renderMuseumWikiPanel(resolved);
  } catch (e) {
    if (reqToken !== _museumWikiRequestToken || !_museumModalOpen) return;
    renderMuseumWikiPanel({
      itemName: (item.options && item.options[item.answer || 0]) || 'Unknown',
      item,
      chapter,
      summary: null,
      longExtract: null,
      alternates: []
    });
  }
}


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
  { key: 'food',              title: 'Food' },
  { key: 'drinks',            title: 'Drinks' },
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
    <div class="w-full max-w-[1380px] flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-2.5 relative max-h-[94vh]">
      <!-- Psychic Pokémon Wikipedia Side Panel (Left) -->
      <aside id="museumWikiSidePanel" class="w-full lg:w-72 xl:w-80 shrink-0 max-h-[34vh] lg:max-h-[90vh] flex flex-col bg-slate-950/95 border-4 border-fuchsia-500 rounded-lg p-2.5 gap-2 shadow-2xl overflow-hidden">
        <div class="flex items-center gap-2 border-b-2 border-purple-700/80 pb-2 shrink-0">
          <button id="museumPsychicCuratorAvatar" type="button" title="Click to switch Psychic Pokémon curator!" class="w-14 h-14 rounded-full bg-purple-950 border-2 border-fuchsia-400 p-1 anim-idle shrink-0 cursor-pointer hover:scale-105 transition-transform"></button>
          <div class="min-w-0 flex-1">
            <div id="museumPsychicCuratorName" class="text-[8px] sm:text-[9px] font-bold text-fuchsia-300 truncate">ALAKAZAM • PSYCHIC WIKI</div>
            <div class="flex items-center gap-1.5 mt-1">
              <span id="museumPsychicStatusBadge" class="text-[7px] px-1.5 py-0.5 rounded font-bold bg-purple-700 text-purple-100">READY</span>
              <span class="text-[6px] text-purple-400 truncate">Click sprite to swap</span>
            </div>
          </div>
        </div>
        <div id="museumWikiToolbar" class="hidden items-center justify-between gap-1 shrink-0">
          <div class="flex items-center gap-1">
            <button id="museumWikiModeSumBtn" type="button" class="pixel-btn bg-fuchsia-600 text-white text-[7px] px-2 py-1 font-bold">SUMMARY</button>
            <button id="museumWikiModeWebBtn" type="button" class="pixel-btn bg-slate-800 text-purple-200 text-[7px] px-2 py-1 font-bold">LIVE PAGE</button>
          </div>
          <a id="museumWikiOpenExt" href="https://en.wikipedia.org/" target="_blank" rel="noopener noreferrer" class="pixel-btn bg-sky-600 hover:bg-sky-500 text-white text-[7px] px-2 py-1 font-bold">OPEN ↗</a>
        </div>
        <div id="museumWikiBody" class="flex-1 overflow-y-auto pr-0.5"></div>
      </aside>

      <!-- Giant Open Encyclopedia Book -->
      <div class="flex-1 min-w-0 max-w-4xl retro-box p-3 sm:p-4 max-h-[54vh] lg:max-h-[90vh] flex flex-col gap-2.5 overflow-hidden border-4 border-amber-700 bg-amber-50">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-300 pb-2 shrink-0">
          <div>
            <h2 class="text-xs sm:text-sm font-bold text-amber-950">NATURAL HISTORY MUSEUM — GIANT VISUAL ENCYCLOPEDIA</h2>
            <p class="text-[8px] text-amber-800 mt-0.5">Click any 16x16 specimen to channel its Wikipedia page, or test yourself with Chapter Revision!</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button id="museumModeBookBtn" type="button" class="pixel-btn bg-amber-600 text-white text-[8px] px-2.5 py-1 font-bold">ENCYCLOPEDIA</button>
            <button id="museumModeRevBtn" type="button" class="pixel-btn bg-indigo-600 text-white text-[8px] px-2.5 py-1 font-bold">CHAPTER REVISION</button>
            <button id="closeUKMuseumBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
          </div>
        </div>

        <!-- Book Page View -->
        <div id="museumBookView" class="flex-1 overflow-y-auto bg-amber-100/60 border-2 border-amber-400 rounded p-2.5 min-h-[200px]">
          <div class="flex items-center justify-between border-b border-amber-300 pb-1.5 mb-2">
            <span id="museumChapterTitle" class="text-[10px] font-bold text-amber-950">CHAPTER 1</span>
            <span id="museumChapterCount" class="text-[8px] font-bold text-amber-800">0 ITEMS</span>
          </div>
          <div id="museumGraphicGrid" class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2"></div>
        </div>

        <!-- Chapter Revision Quiz View -->
        <div id="museumRevisionView" class="hidden flex-1 overflow-y-auto bg-white border-2 border-indigo-400 rounded p-3 flex-col gap-3 min-h-[200px]">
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
      <aside id="museumChapterTabs" style="display:flex;" class="flex-row lg:flex-col gap-1 shrink-0 w-full lg:w-36 xl:w-40 max-h-[82vh] overflow-x-auto lg:overflow-y-auto pr-1 z-50 bg-slate-900/95 border-2 border-amber-400 rounded p-1.5 shadow-2xl"></aside>

      <!-- Floating Brainy Pokémon (Right, wide screens) -->
      <div id="museumBrainyRight" class="hidden 2xl:flex flex-col gap-6 shrink-0 items-center"></div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeUKMuseumBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    window.closeUKNaturalMuseum();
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
  document.getElementById('museumPsychicCuratorAvatar')?.addEventListener('click', () => {
    _museumCuratorIdx = (_museumCuratorIdx + 1) % MUSEUM_BRAINY_POKEMON.length;
    const cur = getMuseumActiveCurator();
    if (typeof sfx !== 'undefined') {
      if (typeof sfx.pokemonCry === 'function') sfx.pokemonCry(cur.id);
      else sfx.blip();
    }
    const statusText = document.getElementById('museumPsychicStatusBadge')?.textContent || 'READY';
    renderPsychicCuratorHeader(statusText, statusText === 'CHANNELING...');
    if (!_museumCurrentWikiData) renderMuseumWikiPanel(null);
  });
  document.getElementById('museumWikiModeSumBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _museumWikiViewMode = 'SUMMARY';
    if (_museumCurrentWikiData) renderMuseumWikiPanel(_museumCurrentWikiData);
  });
  document.getElementById('museumWikiModeWebBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _museumWikiViewMode = 'IFRAME';
    if (_museumCurrentWikiData) renderMuseumWikiPanel(_museumCurrentWikiData);
  });

  return modal;
}

function renderBrainyPokemonFloaters() {
  renderPsychicCuratorHeader('READY', false);
  const rightEl = document.getElementById('museumBrainyRight');
  if (!rightEl || typeof renderMonsterSVG !== 'function') return;
  rightEl.innerHTML = '';
  MUSEUM_BRAINY_POKEMON.slice(0, 4).forEach((mon, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'w-16 h-16 bg-slate-900/80 border-2 border-amber-400 rounded-full p-1.5 anim-idle shadow-xl';
    wrap.style.animationDelay = `${(idx * 0.35).toFixed(2)}s`;
    wrap.innerHTML = renderMonsterSVG(mon, false);
    rightEl.appendChild(wrap);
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
    card.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      hideMuseumTooltip();
      loadMuseumItemWiki(item, ch, card);
    });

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

window.closeUKNaturalMuseum = function() {
  _museumModalOpen = false;
  _museumWikiRequestToken++;
  stopMuseumBgm();
  hideMuseumTooltip();
  const modal = document.getElementById('ukMuseumModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM(window.state ? window.state.currentMapId : 'OVERWORLD');
  }
};

window.openUKNaturalMuseum = function() {
  if (typeof ensureNonInteractiveMonumentsRegistered === 'function') ensureNonInteractiveMonumentsRegistered();
  buildMuseumChapters();
  const modal = ensureUKMuseumModal();
  const tabsEl = document.getElementById('museumChapterTabs');
  if (tabsEl) tabsEl.style.display = 'flex';
  _museumMode = 'BOOK';
  _museumModalOpen = true;
  _museumWikiViewMode = 'SUMMARY';
  _museumSelectedCardEl = null;
  renderBrainyPokemonFloaters();
  renderMuseumWikiPanel(null);
  renderMuseumView();
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  playMuseumBgm();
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

function bindMuseumBgmToggleListener() {
  const bgmBtn = document.getElementById('menuBgmToggleBtn');
  if (bgmBtn && !bgmBtn._museumBgmBound) {
    bgmBtn._museumBgmBound = true;
    bgmBtn.addEventListener('click', () => {
      if (!_museumModalOpen) return;
      setTimeout(() => {
        if (!_museumModalOpen) return;
        if (typeof sfx !== 'undefined' && sfx.bgmMuted) {
          stopMuseumBgm();
        } else {
          if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
          playMuseumBgm();
        }
      }, 20);
    });
  }
}

window.addEventListener('load', () => {
  setTimeout(() => {
    installUKMuseumHooks();
    bindMuseumBgmToggleListener();
  }, 140);
});