/********************************************************************
 * dex-ui.js
 * Unified Dex, Battle Partner Switcher, Habitat Lookup, Regional Tabs
 * (ALL -> PALDEA), Custom Floating Tooltips, Area Hint Roster Modal
 * & 100% Completion Celebration
 *
 * Load order: after battle.js and map-ui.js, right before game-boot.js
 ********************************************************************/

(function initDexUIModule() {
  'use strict';

  const DEX_REGIONS = [
    { id: 'ALL',    label: 'ALL',    min: 1,   max: 1025, color: 'bg-slate-700'   },
    { id: 'KANTO',  label: 'KANTO',  min: 1,   max: 151,  color: 'bg-red-700'     },
    { id: 'JOHTO',  label: 'JOHTO',  min: 152, max: 251,  color: 'bg-amber-700'   },
    { id: 'HOENN',  label: 'HOENN',  min: 252, max: 386,  color: 'bg-emerald-700' },
    { id: 'SINNOH', label: 'SINNOH', min: 387, max: 493,  color: 'bg-sky-700'     },
    { id: 'UNOVA',  label: 'UNOVA',  min: 494, max: 649,  color: 'bg-indigo-700'  },
    { id: 'KALOS',  label: 'KALOS',  min: 650, max: 721,  color: 'bg-purple-700'  },
    { id: 'ALOLA',  label: 'ALOLA',  min: 722, max: 809,  color: 'bg-orange-700'  },
    { id: 'GALAR',  label: 'GALAR',  min: 810, max: 898,  color: 'bg-rose-700'    },
    { id: 'HISUI',  label: 'HISUI',  min: 899, max: 905,  color: 'bg-teal-700'    },
    { id: 'PALDEA', label: 'PALDEA', min: 906, max: 1025, color: 'bg-fuchsia-700' }
  ];

  let _habitatCache = null;
  let _habitatCacheMapCount = 0;
  let _evolvedTargetIdSet = null;
  let _rosterFilterMode = 'ALL'; // 'ALL' | 'CAUGHT' | 'MISSING'

  // Prevent legacy map-ui.js wrapper hooks from double-wrapping Dex functions
  window._dexRegionTabHooksInstalled = true;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSpeciesDexNumber(sp, fallbackIdx = 0) {
    if (!sp) return 0;
    const raw = Number(sp.pokedexNo ?? sp.dexNo ?? sp.number ?? sp.num);
    if (Number.isFinite(raw) && raw > 0) return raw;
    return fallbackIdx + 1;
  }

  function formatRegionLabel(mapKey) {
    if (typeof getRegionOfMapId !== 'function') return '';
    const reg = getRegionOfMapId(mapKey);
    const labels = {
      HABITAT: 'Chroma',
      EAST_ASIA: 'East Asia',
      WEST_ASIA: 'West Asia',
      WEST_EUROPE: 'West Europe',
      NORTH_EUROPE: 'North Europe',
      NORTH_AMERICA: 'North America',
      SOUTHERN_AFRICA: 'Africa',
      OCEANIA: 'Oceania',
      SOUTH_AMERICA: 'South America',
      ANTARCTICA: 'Antarctica'
    };
    return labels[reg] || '';
  }

  function isEvolutionOnlySpeciesId(cleanId) {
    if (!cleanId) return false;
    if (typeof isEvolvedSpeciesId === 'function' && isEvolvedSpeciesId(cleanId)) {
      return true;
    }
    if (!_evolvedTargetIdSet) {
      _evolvedTargetIdSet = new Set();
      if (typeof EVOLUTION_CHAINS !== 'undefined' && EVOLUTION_CHAINS) {
        Object.values(EVOLUTION_CHAINS).forEach(chain => {
          const list = Array.isArray(chain) ? chain : [chain];
          list.forEach(c => {
            if (!c || !c.to) return;
            if (Array.isArray(c.to)) {
              c.to.forEach(t => { if (t) _evolvedTargetIdSet.add(String(t).toLowerCase()); });
            } else {
              _evolvedTargetIdSet.add(String(c.to).toLowerCase());
            }
          });
        });
      }
      if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES) && typeof getExpEvolutionRequirement === 'function') {
        MONSTER_SPECIES.forEach(pre => {
          if (!pre || !pre.id) return;
          const req = getExpEvolutionRequirement(pre.id);
          if (req && req.to) _evolvedTargetIdSet.add(String(req.to).toLowerCase());
        });
      }
    }
    return _evolvedTargetIdSet.has(cleanId);
  }

  /********************************************************************
   * HABITAT LOOKUP (WILD, SURF, OVERWORLD NPCs, EGGS & EVOLUTION ONLY)
   ********************************************************************/
  function getMonsterHabitatName(monsterId, monsterName) {
    if (typeof WORLD_MAPS === 'undefined') return 'Unknown';
    if (typeof applyOriginalRegionAreaNames === 'function') {
      applyOriginalRegionAreaNames();
    }
    const mapKeys = Object.keys(WORLD_MAPS);
    if (!_habitatCache || _habitatCacheMapCount !== mapKeys.length) {
      _habitatCache = new Map();
      _habitatCacheMapCount = mapKeys.length;

      const addHabitat = (rawKey, label) => {
        const k = String(rawKey || '').toLowerCase().replace(/^overworld_/, '').trim();
        if (!k || !label) return;
        if (!_habitatCache.has(k)) _habitatCache.set(k, []);
        const list = _habitatCache.get(k);
        if (!list.includes(label)) list.push(label);
      };

      for (const mapKey of mapKeys) {
        const mapObj = WORLD_MAPS[mapKey];
        if (!mapObj || !mapObj.name) continue;
        const cleanMapName = mapObj.name.replace(/\s*\([^)]*\)\s*/g, '').trim();
        const regionLbl = formatRegionLabel(mapKey);
        const fullLabel = regionLbl ? `${cleanMapName} (${regionLbl})` : cleanMapName;

        if (Array.isArray(mapObj.encounters)) {
          mapObj.encounters.forEach(e => addHabitat(e, fullLabel));
        }
        if (Array.isArray(mapObj.waterEncounters)) {
          mapObj.waterEncounters.forEach(e => addHabitat(e, `${cleanMapName} Surf (${regionLbl || 'Water'})`));
        }
        if (Array.isArray(mapObj.npcs)) {
          mapObj.npcs.forEach(n => {
            if (n && (n.monsterId || n.isMonster)) {
              addHabitat(n.monsterId || n.id, fullLabel);
            }
          });
        }
        if (Array.isArray(mapObj.pokeNpcs)) {
          mapObj.pokeNpcs.forEach(p => {
            if (p) addHabitat(p.monsterId || p.speciesId || p.id, fullLabel);
          });
        }
      }
    }

    const cleanId = String(monsterId || '').toLowerCase().replace(/^overworld_/, '').trim();
    const cleanName = String(monsterName || '').toLowerCase().trim();
    const hits = _habitatCache.get(cleanId) || _habitatCache.get(cleanName);
    if (Array.isArray(hits) && hits.length > 0) {
      if (hits.length <= 2) return hits.join(', ');
      return `${hits.slice(0, 2).join(', ')} +${hits.length - 2} more`;
    }

    if (typeof isHatchOnlyBabyId === 'function' && isHatchOnlyBabyId(cleanId)) {
      return 'Daycare Egg (Beige Village)';
    }

    if (isEvolutionOnlySpeciesId(cleanId)) {
      return 'Evolution Only';
    }

    return 'Unknown';
  }

  /********************************************************************
   * CUSTOM FLOATING DEX & PARTNER TOOLTIP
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
    cardEl.removeAttribute('title');
    cardEl.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));

    const showTip = (e) => {
      const tip = getOrCreateDexPartnerTooltip();
      const subject = (typeof ELEMENT_TYPES !== 'undefined' && ELEMENT_TYPES[info.type])
        ? ELEMENT_TYPES[info.type].subject
        : 'General';
      const habitatText = info.habitat || 'Unknown';
      const statusLine = info.isCaught
        ? (info.isFainted
          ? '<div class="text-rose-400">FAINTED (0 HP) — Heal at Nurse or Chef</div>'
          : `<div class="text-emerald-300">HP: ${Math.max(0, info.hp)}/${info.maxHp}${info.evoText ? ` • ${escapeHtml(info.evoText)}` : ''}${info.isCurrent ? ' • ACTIVE' : ''}</div>`)
        : '<div class="text-slate-400">Uncaught</div>';

      tip.innerHTML = `
        <div class="text-amber-300">#${String(info.pokedexNo || '???').padStart(3, '0')} ${escapeHtml(info.name)}</div>
        <div class="text-sky-300">${escapeHtml(info.type)} • ${escapeHtml(subject)}</div>
        <div class="text-lime-300">Habitat: ${escapeHtml(habitatText)}</div>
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

  /********************************************************************
   * REGIONAL DEX COMPLETION & VERTICAL SIDEBAR TABS (ALL -> PALDEA)
   ********************************************************************/
  function getPokemonRegionCompletionStatus(regionId) {
    if (typeof MONSTER_SPECIES === 'undefined' || !window.state || !Array.isArray(window.state.dex)) {
      return { tier: 'NONE', html: '', caught: 0, total: 0 };
    }
    const reg = DEX_REGIONS.find(r => r.id === regionId) || DEX_REGIONS[0];
    const caughtIds = new Set(window.state.dex.map(p => (p.id || '').toLowerCase()));
    const nonLegendaries = [];
    const legendaries = [];

    MONSTER_SPECIES.forEach((sp, idx) => {
      const no = getSpeciesDexNumber(sp, idx);
      if (no < reg.min || no > reg.max) return;
      const cleanId = (sp.id || '').toLowerCase();
      if (!cleanId) return;
      const isLeg = (typeof isLegendarySpeciesId === 'function') && isLegendarySpeciesId(cleanId);
      if (isLeg) legendaries.push(cleanId);
      else nonLegendaries.push(cleanId);
    });

    const allIds = nonLegendaries.concat(legendaries);
    if (allIds.length === 0) return { tier: 'NONE', html: '', caught: 0, total: 0 };

    const caughtCount = allIds.filter(id => caughtIds.has(id)).length;
    const allCaught = caughtCount === allIds.length;
    const allNonLegCaught = nonLegendaries.length > 0 && nonLegendaries.every(id => caughtIds.has(id));

    if (allCaught) {
      return {
        tier: 'GOLD',
        html: ` <span class="text-amber-300 font-bold drop-shadow-[1px_1px_0_#000]">*</span>`,
        caught: caughtCount,
        total: allIds.length
      };
    }
    if (allNonLegCaught) {
      return {
        tier: 'SILVER',
        html: ` <span class="text-slate-200 font-bold drop-shadow-[1px_1px_0_#000]">*</span>`,
        caught: caughtCount,
        total: allIds.length
      };
    }
    return { tier: 'NONE', html: '', caught: caughtCount, total: allIds.length };
  }

  function renderDexRegionTabsBar(listElId = 'overworldDexList', tabBarId = 'overworldDexRegionTabs') {
    if (listElId === 'dexGridContainer' || tabBarId === 'battleDexRegionTabs') {
      document.getElementById('battleDexRegionTabs')?.remove();
      document.getElementById('battleDexRegionTabsWindowShell')?.remove();
      return;
    }

    const listEl = document.getElementById(listElId);
    if (!listEl || !listEl.parentElement) return;

    if (window.state && !window.state.dexRegionFilter) {
      window.state.dexRegionFilter = 'ALL';
    }

    const modalBox = listEl.closest('.retro-box') || listEl.parentElement;
    const hostParent = modalBox.parentElement || document.body;
    const shellId = `${tabBarId}WindowShell`;
    let shellEl = document.getElementById(shellId);
    if (!shellEl) {
      shellEl = document.createElement('div');
      shellEl.id = shellId;
      shellEl.className = 'relative flex items-start justify-center max-w-full';
      hostParent.insertBefore(shellEl, modalBox);
      shellEl.appendChild(modalBox);
    }

    let tabBar = document.getElementById(tabBarId);
    if (!tabBar) {
      tabBar = document.createElement('div');
      tabBar.id = tabBarId;
      tabBar.className = 'flex flex-col gap-1 shrink-0 w-24 sm:w-28 ml-2 z-50';
      shellEl.appendChild(tabBar);
    } else if (tabBar.parentElement !== shellEl) {
      shellEl.appendChild(tabBar);
    }

    const activeId = (window.state && window.state.dexRegionFilter) ? window.state.dexRegionFilter : 'ALL';
    const activeComp = getPokemonRegionCompletionStatus(activeId);

    tabBar.innerHTML = `
      <div class="text-[7px] sm:text-[8px] font-bold text-slate-900 bg-slate-100 border-2 border-slate-950 rounded px-1.5 py-1 leading-tight shadow">
        <div data-dex-region-summary="1">${activeId}:<br>${activeComp.caught}/${activeComp.total}${activeComp.html}</div>
      </div>
      <div class="flex flex-col gap-1">
        ${DEX_REGIONS.map(reg => {
          const comp = getPokemonRegionCompletionStatus(reg.id);
          if (reg.id !== 'ALL' && comp.total === 0) return '';
          const isActive = activeId === reg.id;
          return `
            <button
              type="button"
              data-dex-region-id="${reg.id}"
              class="pixel-btn ${reg.color} text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold text-left flex items-center justify-between w-full transition-transform shadow ${
                isActive ? 'ring-2 ring-amber-300 translate-x-0.5' : 'opacity-85 hover:opacity-100'
              }"
              title="${reg.label} (#${String(reg.min).padStart(3, '0')}-#${String(reg.max).padStart(3, '0')}) — ${comp.caught}/${comp.total} caught"
            >
              <span>${reg.label}</span>
              <span>${comp.html}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    tabBar.querySelectorAll('button[data-dex-region-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        if (window.state) window.state.dexRegionFilter = btn.dataset.dexRegionId;
        const searchInput = document.getElementById('overworldDexSearchInput');
        renderOverworldDexCards(searchInput ? searchInput.value : '');
      });
    });
  }

  /********************************************************************
   * BATTLE PARTNER SWITCHER
   ********************************************************************/
  function renderBattleDexCards(filterQuery = '') {
    const container = document.getElementById('dexGridContainer');
    if (!container || !window.state) return;
    container.innerHTML = '';

    if (typeof deduplicateDexKeepNewest === 'function') deduplicateDexKeepNewest();

    const query = (filterQuery || '').trim().toLowerCase();

    window.state.dex.forEach((mon, idx) => {
      const liveSpecies = (typeof MONSTER_SPECIES !== 'undefined' ? MONSTER_SPECIES.find(m => m.id === mon.id) : null) || mon;
      const displayName = liveSpecies.name;
      const displayType = liveSpecies.type;
      const habitatName = getMonsterHabitatName(mon.id, displayName);

      if (
        query &&
        !displayName.toLowerCase().includes(query) &&
        !displayType.toLowerCase().includes(query) &&
        !String(liveSpecies.pokedexNo || '').includes(query) &&
        !habitatName.toLowerCase().includes(query)
      ) {
        return;
      }

      const isCurrent = idx === window.state.activeDexIndex;
      const isFainted = mon.hp <= 0;
      const tInfo = (typeof ELEMENT_TYPES !== 'undefined' && ELEMENT_TYPES[displayType])
        ? ELEMENT_TYPES[displayType]
        : { name: displayType, badgeClass: 'bg-slate-700' };
      const evoText = (typeof getEvoStatusText === 'function') ? getEvoStatusText(mon) : '';

      const card = document.createElement('button');
      card.disabled = isFainted;
      card.className = `pixel-btn ${
        isCurrent
          ? 'bg-amber-100 border-amber-500'
          : (isFainted ? 'bg-red-100/80 border-red-500 opacity-65 cursor-not-allowed' : 'bg-white hover:bg-slate-100')
      } text-slate-900 p-2.5 flex items-center gap-2.5 text-left w-full`;
      card.innerHTML = `
        <div class="w-12 h-12 shrink-0 bg-slate-200 rounded p-1 border border-slate-400 ${isFainted ? 'grayscale' : ''}">
          ${typeof renderMonsterSVG === 'function' ? renderMonsterSVG(mon) : ''}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[10px] font-bold truncate">${escapeHtml(displayName)}</span>
            ${isCurrent ? '<span class="text-[8px] bg-amber-400 text-slate-950 px-1 rounded">PARTNER</span>' : (isFainted ? '<span class="text-[8px] bg-red-600 text-white px-1 rounded">FAINTED</span>' : '')}
          </div>
          <div class="flex items-center gap-1 mt-1">
            <span class="text-[8px] px-1.5 py-0.5 rounded text-white ${tInfo.badgeClass}">${escapeHtml(displayType)}</span>
            <span class="text-[8px] ${isFainted ? 'text-red-700 font-bold' : 'text-slate-600'}">HP ${Math.max(0, mon.hp)}/${mon.maxHp}${evoText ? ` - ${escapeHtml(evoText)}` : ''}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (isFainted) {
          if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
          return;
        }
        if (idx === window.state.activeDexIndex) {
          if (typeof showCommandView === 'function') showCommandView();
          return;
        }
        if (typeof clearPartyTransformations === 'function') clearPartyTransformations();
        if (typeof sfx !== 'undefined') sfx.pokemonCry(displayName);
        window.state.activeDexIndex = idx;
        if (typeof saveGameProgress === 'function') saveGameProgress();
        const playerWrapper = document.getElementById('playerSpriteWrapper');
        if (playerWrapper && typeof getActivePlayer === 'function' && typeof renderMonsterSVG === 'function') {
          playerWrapper.innerHTML = renderMonsterSVG(getActivePlayer());
        }
        if (typeof syncAllUI === 'function') syncAllUI();
        if (typeof showCommandView === 'function') showCommandView();
        const switchCall = (typeof getPokemonCallText === 'function') ? getPokemonCallText(displayName) : `${displayName}!`;
        if (typeof setDialogue === 'function') {
          setDialogue(`Partner switched to ${displayName}! "${switchCall}"`, 'PARTNER SWITCHED!');
        }
      });

      attachCustomDexPartnerTooltip(card, {
        pokedexNo: liveSpecies.pokedexNo,
        name: displayName,
        type: displayType,
        hp: mon.hp,
        maxHp: mon.maxHp,
        evoText,
        habitat: habitatName,
        isCaught: true,
        isFainted,
        isCurrent
      });
      container.appendChild(card);
    });
  }

  function showDexSwitchView() {
    if (!window.state || window.state.busy) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    if (typeof hideAllBottomViews === 'function') hideAllBottomViews();
    const view = document.getElementById('dexSwitchView');
    if (view) view.classList.remove('hidden');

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

  /********************************************************************
   * OVERWORLD DEX / PARTNER MODAL
   ********************************************************************/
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
        if (typeof sfx !== 'undefined') sfx.blip();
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
    if (!list || typeof MONSTER_SPECIES === 'undefined' || !window.state) return;
    list.innerHTML = '';

    if (typeof deduplicateDexKeepNewest === 'function') deduplicateDexKeepNewest();

    const totalMonsters = MONSTER_SPECIES.length;
    const caughtCount = window.state.dex.length;
    const pct = Math.round((caughtCount / Math.max(1, totalMonsters)) * 100);
    const query = (filterQuery || '').trim().toLowerCase();

    const activeRegionId = window.state.dexRegionFilter || 'ALL';
    const activeReg = DEX_REGIONS.find(r => r.id === activeRegionId) || DEX_REGIONS[0];

    const caughtByIdMap = new Map();
    window.state.dex.forEach((p, idx) => caughtByIdMap.set(p.id, { mon: p, idx }));

    let statusRight = `NEED ${Math.max(0, 20 - caughtCount)} FOR MAP`;
    if (caughtCount >= 130) statusRight = 'ALL 10 REGIONS OPEN!';
    else if (caughtCount >= 120) statusRight = `WEST ASIA OPEN (${130 - caughtCount} TO N. EUROPE)`;
    else if (caughtCount >= 110) statusRight = `ANTARCTICA OPEN (${120 - caughtCount} TO WEST ASIA)`;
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

    const filteredSpecies = MONSTER_SPECIES.filter((species, idx) => {
      if (activeReg.id !== 'ALL') {
        const no = getSpeciesDexNumber(species, idx);
        if (no < activeReg.min || no > activeReg.max) return false;
      }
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
      emptyMsg.textContent = query
        ? `No ${activeReg.id === 'ALL' ? '' : activeReg.label + ' '}Pokemon matched "${filterQuery}".`
        : `No ${activeReg.label} Pokemon found.`;
      list.appendChild(emptyMsg);
      renderDexRegionTabsBar('overworldDexList', 'overworldDexRegionTabs');
      return;
    }

    const fragment = document.createDocumentFragment();
    const visibleSlice = filteredSpecies.slice(0, maxRenderLimit);

    visibleSlice.forEach(species => {
      const entry = caughtByIdMap.get(species.id);
      const caughtMon = entry ? entry.mon : null;
      const dexIndex = entry ? entry.idx : -1;
      const isCurrent = dexIndex === window.state.activeDexIndex;
      const isFainted = Boolean(caughtMon && caughtMon.hp <= 0);
      const tInfo = (typeof ELEMENT_TYPES !== 'undefined' && ELEMENT_TYPES[species.type])
        ? ELEMENT_TYPES[species.type]
        : { name: species.type, badgeClass: 'bg-slate-700' };
      const habitatLocation = getMonsterHabitatName(species.id, species.name);
      const evoText = (caughtMon && typeof getEvoStatusText === 'function') ? getEvoStatusText(caughtMon) : '';

      const card = document.createElement('div');
      card.dataset.pokedexNo = String(species.pokedexNo || '');
      card.dataset.speciesId = species.id || '';
      card.className = `pixel-btn ${
        caughtMon
          ? (isFainted ? 'bg-red-100/80 border-red-500 opacity-65 cursor-not-allowed' : (isCurrent ? 'bg-amber-100' : 'bg-white hover:bg-slate-50'))
          : 'bg-slate-200 opacity-65'
      } text-slate-900 p-2.5 flex items-center gap-3`;
      card.innerHTML = `
        <div class="w-12 h-12 shrink-0 bg-slate-800 rounded p-1 border border-slate-900 ${isFainted ? 'grayscale' : ''}">
          ${typeof renderMonsterSVG === 'function' ? renderMonsterSVG(species) : ''}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[10px] font-bold truncate">#${species.pokedexNo} ${escapeHtml(species.name)}</span>
            <span class="text-[8px] px-1.5 py-0.5 rounded text-white ${tInfo.badgeClass}">${escapeHtml(species.type)}</span>
          </div>
          <div class="text-[8px] ${isFainted ? 'text-red-700 font-bold' : 'text-slate-600'} mt-1">
            ${caughtMon
              ? (isFainted
                ? `FAINTED (0/${caughtMon.maxHp} HP) - HEAL AT NURSE OR CHEF!`
                : `CAUGHT - HP ${Math.max(0, caughtMon.hp)}/${caughtMon.maxHp}${evoText ? ` - ${escapeHtml(evoText)}` : ''} ${isCurrent ? '[ACTIVE]' : ''}`)
              : `HABITAT: ${escapeHtml(habitatLocation)}`}
          </div>
        </div>
      `;

      if (caughtMon) {
        card.addEventListener('click', () => {
          if (caughtMon.hp <= 0) {
            if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(
                `${species.name} has fainted (0 HP) and cannot be selected as your partner! Visit any Nurse Joy or Country Chef to heal your party first!`,
                'FAINTED PARTNER',
                'HEAL REQUIRED'
              );
            }
            return;
          }
          if (typeof sfx !== 'undefined') sfx.pokemonCry(species.name);
          window.state.activeDexIndex = dexIndex;
          if (typeof saveGameProgress === 'function') saveGameProgress();
          if (typeof syncAllUI === 'function') syncAllUI();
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
        evoText,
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
        if (typeof sfx !== 'undefined') sfx.blip();
        renderOverworldDexCards(filterQuery, maxRenderLimit + 120);
      });
      fragment.appendChild(loadMoreBtn);
    }

    list.appendChild(fragment);
    renderDexRegionTabsBar('overworldDexList', 'overworldDexRegionTabs');
  }

  function openOverworldDexModal() {
    if (typeof sfx !== 'undefined') sfx.blip();
    const searchInput = ensureOverworldDexSearchBarInDOM();
    renderOverworldDexCards(searchInput ? searchInput.value : '');

    const modal = document.getElementById('overworldDexModal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  }

  function closeOverworldDexModal() {
    if (typeof sfx !== 'undefined') sfx.blip();
    hideDexPartnerTooltip();
    const modal = document.getElementById('overworldDexModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  /********************************************************************
   * AREA HINT / VISUAL POKEMON ROSTER MODAL (ALL / CAUGHT / MISSING)
   ********************************************************************/
  function renderPokemonRosterModal() {
    const grid = document.getElementById('rosterSpriteGrid');
    const statsEl = document.getElementById('rosterStatsText');
    const titleEl = document.getElementById('rosterAreaTitle');
    if (!grid || typeof MONSTER_SPECIES === 'undefined' || !window.state) return;

    const mapObj = (typeof getCurrentMap === 'function')
      ? getCurrentMap()
      : (typeof WORLD_MAPS !== 'undefined' ? WORLD_MAPS[window.state.currentMapId] : null);

    const areaName = mapObj ? mapObj.name.replace(/\s*\([^)]*\)\s*/g, '').toUpperCase() : 'CURRENT AREA';
    if (titleEl) titleEl.textContent = `AREA HINT: ${areaName}`;

    const areaEntries = new Map();
    if (mapObj) {
      if (Array.isArray(mapObj.encounters)) {
        mapObj.encounters.forEach(id => {
          const key = (id || '').toLowerCase();
          if (key && !areaEntries.has(key)) areaEntries.set(key, 'WILD');
        });
      }
      if (Array.isArray(mapObj.waterEncounters)) {
        mapObj.waterEncounters.forEach(id => {
          const key = (id || '').toLowerCase();
          if (key && !areaEntries.has(key)) areaEntries.set(key, 'SURF');
        });
      }
      if (Array.isArray(mapObj.npcs)) {
        mapObj.npcs.forEach(npc => {
          if ((npc.isMonster || npc.monsterId) && (npc.isLegendary || npc.isUltraBeast || npc.isParadox)) {
            const key = (npc.monsterId || npc.id || '').toLowerCase().replace(/^overworld_/, '');
            if (key) areaEntries.set(key, 'OVERWORLD');
          }
        });
      }
    }

    const areaSpecies = [];
    areaEntries.forEach((sourceTag, key) => {
      const sp = (typeof findSpeciesObject === 'function')
        ? findSpeciesObject(key)
        : MONSTER_SPECIES.find(m => m && m.id && m.id.toLowerCase() === key);
      if (sp && sp.id.toLowerCase() === key) {
        areaSpecies.push({ sp, sourceTag });
      }
    });

    const caughtSet = new Set((window.state.dex || []).map(m => (m.id || '').toLowerCase()));
    const total = areaSpecies.length;
    const caughtCount = areaSpecies.filter(item => caughtSet.has(item.sp.id.toLowerCase())).length;

    if (statsEl) {
      statsEl.textContent = `CAUGHT: ${caughtCount}/${total} | MISSING: ${total - caughtCount}`;
    }

    const btnAll = document.getElementById('rosterFilterAllBtn');
    const btnCaught = document.getElementById('rosterFilterCaughtBtn');
    const btnMissing = document.getElementById('rosterFilterMissingBtn');
    if (btnAll) btnAll.className = `pixel-btn text-[8px] px-2.5 py-1 font-bold ${_rosterFilterMode === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-200'}`;
    if (btnCaught) btnCaught.className = `pixel-btn text-[8px] px-2.5 py-1 font-bold ${_rosterFilterMode === 'CAUGHT' ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-200'}`;
    if (btnMissing) btnMissing.className = `pixel-btn text-[8px] px-2.5 py-1 font-bold ${_rosterFilterMode === 'MISSING' ? 'bg-rose-600 text-white' : 'bg-slate-700 text-slate-200'}`;

    const searchVal = (document.getElementById('rosterSearchInput')?.value || '').trim().toLowerCase();
    const filtered = areaSpecies.filter(({ sp }) => {
      const isCaught = caughtSet.has(sp.id.toLowerCase());
      if (_rosterFilterMode === 'CAUGHT' && !isCaught) return false;
      if (_rosterFilterMode === 'MISSING' && isCaught) return false;
      if (searchVal && isCaught && !sp.name.toLowerCase().includes(searchVal)) return false;
      return true;
    });

    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="col-span-full text-center text-[10px] text-slate-600 py-6 font-bold">No Pokemon in this filter for this area.</div>';
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach(({ sp, sourceTag }) => {
      const isCaught = caughtSet.has(sp.id.toLowerCase());
      const badgeClass = (sourceTag === 'OVERWORLD' || sourceTag === 'LEGENDARY' || sourceTag === 'BOSS')
        ? 'bg-amber-400 text-slate-950'
        : (sourceTag === 'SURF' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-white');

      const card = document.createElement('div');
      card.className = `rounded border-2 p-2 flex flex-col items-center text-center gap-1 ${
        isCaught
          ? 'bg-emerald-50 border-emerald-600 text-slate-900'
          : 'bg-slate-200 border-slate-400 text-slate-500'
      }`;
      card.innerHTML = `
        <div class="w-full flex items-center justify-between text-[7px] font-bold">
          <span class="px-1 rounded ${badgeClass}">${sourceTag}</span>
        </div>
        <div class="w-14 h-14 rounded p-1 border ${isCaught ? 'bg-slate-900 border-emerald-700' : 'bg-slate-800 border-slate-600'} flex items-center justify-center">
          <div class="w-full h-full ${isCaught ? '' : 'grayscale opacity-35 brightness-50'}">
            ${typeof renderMonsterSVG === 'function' ? renderMonsterSVG(sp) : ''}
          </div>
        </div>
        <div class="text-[8px] font-bold truncate w-full">${isCaught ? escapeHtml(sp.name) : '???'}</div>
      `;
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function togglePokemonRosterModal() {
    const modal = document.getElementById('rosterModal');
    if (!modal) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    const isHidden = modal.classList.contains('hidden');
    if (isHidden) {
      renderPokemonRosterModal();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  /********************************************************************
   * 100% POKEDEX COMPLETION CELEBRATION
   ********************************************************************/
  function checkAllMonstersCaughtCelebration() {
    if (window.state && typeof MONSTER_SPECIES !== 'undefined' &&
        window.state.dex.length >= MONSTER_SPECIES.length && !window.state.celebrationShown) {
      window.state.celebrationShown = true;
      launchGrandCelebrationModal();
    }
  }

  function launchGrandCelebrationModal() {
    const modal = document.getElementById('congratsModal');
    const stage = document.getElementById('floatingPokemonStage');
    if (!modal || !stage || typeof MONSTER_SPECIES === 'undefined') return;

    if (typeof sfx !== 'undefined' && typeof sfx.grandVictoryFanfare === 'function') {
      sfx.grandVictoryFanfare();
    }
    stage.innerHTML = '';

    MONSTER_SPECIES.slice(0, 60).forEach((mon, idx) => {
      const floater = document.createElement('div');
      floater.className = 'absolute w-12 h-12 sm:w-16 sm:h-16 pointer-events-none float-celebrate';
      floater.style.left = `${(idx * 19) % 88 + 3}%`;
      floater.style.top = `${(idx * 23) % 80 + 6}%`;
      floater.style.animationDelay = `${(idx * 0.17).toFixed(2)}s`;
      floater.style.animationDuration = `${3.2 + (idx % 4) * 0.6}s`;
      floater.innerHTML = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(mon) : '';
      stage.appendChild(floater);
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  /********************************************************************
   * ONE-CALL BUTTON BINDING FOR GAME-BOOT.JS
   ********************************************************************/
  function initDexUIControls() {
    const bindOnce = (id, handler) => {
      const el = document.getElementById(id);
      if (el && !el.dataset.dexUiBound) {
        el.dataset.dexUiBound = 'true';
        el.addEventListener('click', handler);
      }
    };

    bindOnce('overworldDexBtn', openOverworldDexModal);
    bindOnce('closeOverworldDexBtn', closeOverworldDexModal);
    bindOnce('btnSwitch', showDexSwitchView);

    bindOnce('toggleRosterModalBtn', togglePokemonRosterModal);
    bindOnce('closeRosterModalBtn', togglePokemonRosterModal);
    bindOnce('rosterFilterAllBtn', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _rosterFilterMode = 'ALL';
      renderPokemonRosterModal();
    });
    bindOnce('rosterFilterCaughtBtn', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _rosterFilterMode = 'CAUGHT';
      renderPokemonRosterModal();
    });
    bindOnce('rosterFilterMissingBtn', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _rosterFilterMode = 'MISSING';
      renderPokemonRosterModal();
    });

    const rosterSearch = document.getElementById('rosterSearchInput');
    if (rosterSearch && !rosterSearch.dataset.dexUiBound) {
      rosterSearch.dataset.dexUiBound = 'true';
      rosterSearch.addEventListener('input', () => renderPokemonRosterModal());
    }
  }

  // Mark native region handling so any legacy map-ui.js wrapper skips double-wrapping
  openOverworldDexModal._regionWrapped = true;
  renderOverworldDexCards._regionWrapped = true;

  // Export clean global API
  window.getMonsterHabitatName = getMonsterHabitatName;
  window.getOrCreateDexPartnerTooltip = getOrCreateDexPartnerTooltip;
  window.hideDexPartnerTooltip = hideDexPartnerTooltip;
  window.positionDexPartnerTooltip = positionDexPartnerTooltip;
  window.attachCustomDexPartnerTooltip = attachCustomDexPartnerTooltip;
  window.getPokemonRegionCompletionStatus = getPokemonRegionCompletionStatus;
  window.renderDexRegionTabsBar = renderDexRegionTabsBar;
  window.renderBattleDexCards = renderBattleDexCards;
  window.showDexSwitchView = showDexSwitchView;
  window.ensureOverworldDexSearchBarInDOM = ensureOverworldDexSearchBarInDOM;
  window.renderOverworldDexCards = renderOverworldDexCards;
  window.openOverworldDexModal = openOverworldDexModal;
  window.closeOverworldDexModal = closeOverworldDexModal;
  window.renderPokemonRosterModal = renderPokemonRosterModal;
  window.togglePokemonRosterModal = togglePokemonRosterModal;
  window.checkAllMonstersCaughtCelebration = checkAllMonstersCaughtCelebration;
  window.launchGrandCelebrationModal = launchGrandCelebrationModal;
  window.initDexUIControls = initDexUIControls;
})();