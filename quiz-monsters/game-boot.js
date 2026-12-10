/********************************************************************
 * game-boot.js
 * Core Game State, Save/Load Engine, Area Hint Modal & Boot Loop
 ********************************************************************/

if (!window.SAVE_STORAGE_KEY) {
      window.SAVE_STORAGE_KEY = 'pokequiz_dx_v6_save';
    }
    const SAFE_TILE_SIZE = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;

    function safeClone(obj) {
      if (!obj) return [];
      try {
        return JSON.parse(JSON.stringify(obj));
      } catch (e) {
        return obj;
      }
    }

    if (!window.state) {
      window.state = {
        screen: 'TITLE',
        currentMapId: 'VILLAGE',
        questions: (typeof DEFAULT_QUESTIONS !== 'undefined') ? safeClone(DEFAULT_QUESTIONS) : [],
        dex: [],
        activeDexIndex: 0,
        enemy: null,
        streak: 0,
        selectedAttackType: 'ELECTRIC',
        currentQuestion: null,
        shuffledOptions: [],
        timerInterval: null,
        timeRemaining: 0,
        maxTime: 25.0,
        questionStartTime: 0,
        busy: false,
        typewriterTimer: null,
        overworldTypewriterTimer: null,
        pendingLegendaryChallengeId: null,
        defeatedLegendariesInArea: [],
        waitingForEvolutionConfirmation: false,
        pendingEvolutionTargetId: null,
        unlockedMilestones: {
          map20: false, fly30: false, portal50: false, portal60: false,
          portal70: false, portal80: false, portal90: false, portal100: false, portal110: false
        },

        playerWorld: {
          gridX: 13,
          gridY: 10,
          startX: 13 * SAFE_TILE_SIZE,
          startY: 10 * SAFE_TILE_SIZE,
          targetX: 13 * SAFE_TILE_SIZE,
          targetY: 10 * SAFE_TILE_SIZE,
          pixelX: 13 * SAFE_TILE_SIZE,
          pixelY: 10 * SAFE_TILE_SIZE,
          hopOffsetY: 0,
          dir: 'down',
          isStepping: false,
          stepStartTime: 0,
          stepDurationMs: 175,
          stepPauseMs: 45,
          lastStepEndTime: 0,
          stepFrame: 0,
          stepsSinceBattle: 0
        },

        partnerWorld: {
          gridX: 13,
          gridY: 9,
          startX: 13 * SAFE_TILE_SIZE,
          startY: 9 * SAFE_TILE_SIZE,
          targetX: 13 * SAFE_TILE_SIZE,
          targetY: 9 * SAFE_TILE_SIZE,
          pixelX: 13 * SAFE_TILE_SIZE,
          pixelY: 9 * SAFE_TILE_SIZE,
          hopOffsetY: 0,
          dir: 'down'
        },

        eggWorld: {
          gridX: 13,
          gridY: 8,
          startX: 13 * SAFE_TILE_SIZE,
          startY: 8 * SAFE_TILE_SIZE,
          targetX: 13 * SAFE_TILE_SIZE,
          targetY: 8 * SAFE_TILE_SIZE,
          pixelX: 13 * SAFE_TILE_SIZE,
          pixelY: 8 * SAFE_TILE_SIZE,
          hopOffsetY: 0,
          dir: 'down'
        },

        keysHeld: {},

        studio: {
          selectedMonsterId: 'pikachu',
          activeBrush: 'p',
          toolMode: 'BRUSH',
          mirrorX: false,
          isPainting: false,
          editTarget: 'MONSTER',
          selectedObstacleId: 'T',
          selectedQuizPicIndex: 0,
          selectedHaircutId: 'misty',
          selectedOutfitId: 'kimono',
          selectedMonumentId: 'fighting_dojo',
          brushSize: 1,
          activeDir: 'down'
        }
      };
    }

    // O(1) Species Lookup Maps
    let _speciesByIdMap = null;
    let _speciesByNameMap = null;

    function ensureSpeciesLookupMaps() {
      if (typeof MONSTER_SPECIES === 'undefined') return;
      if (_speciesByIdMap && _speciesByIdMap.size === MONSTER_SPECIES.length) return;
      _speciesByIdMap = new Map();
      _speciesByNameMap = new Map();
      for (let i = 0; i < MONSTER_SPECIES.length; i++) {
        const m = MONSTER_SPECIES[i];
        _speciesByIdMap.set(m.id.toLowerCase(), m);
        if (m.name) _speciesByNameMap.set(m.name.toLowerCase(), m);
      }
    }

    function findSpeciesObject(speciesOrId) {
      if (typeof MONSTER_SPECIES === 'undefined' || !speciesOrId) return null;
      removeNonVillagePokemonCenters();
      ensureSpeciesLookupMaps();
      if (typeof speciesOrId === 'string') {
        const clean = speciesOrId.toLowerCase().replace(/^overworld_/, '');
        return _speciesByIdMap.get(clean) || _speciesByNameMap.get(clean) || MONSTER_SPECIES[0];
      }
      return _speciesByIdMap.get((speciesOrId.id || '').toLowerCase()) || speciesOrId;
    }

    // Canonical 4-Letter Pokemon Call (1st, 3rd, 4th-last, and 2nd-last letters of species name)
    window.getPokemonCallText = function(nameOrId) {
      let raw = String(nameOrId || 'PIKACHU').trim();
      if (typeof MONSTER_SPECIES !== 'undefined') {
        const cleanId = raw.toLowerCase().replace(/^overworld_/, '');
        const sp = MONSTER_SPECIES.find(m =>
          m.id.toLowerCase() === cleanId ||
          m.name.toLowerCase() === cleanId ||
          cleanId.includes(m.name.toLowerCase()) ||
          cleanId.includes(m.id.toLowerCase())
        );
        if (sp && sp.name) raw = sp.name;
      }
      const clean = raw.replace(/[^a-zA-Z]/g, '').toUpperCase() || 'PIKA';
      const len = clean.length;
      const l1     = clean.charAt(0);
      const l3     = clean.charAt(Math.min(2, len - 1)).toLowerCase();
      const l4Last = clean.charAt(Math.max(0, len - 4)).toLowerCase();
      const l2Last = clean.charAt(Math.max(0, len - 2)).toLowerCase();
      return `${l1}${l3}-${l4Last}${l2Last}! ${l1}${l3}${l4Last}${l2Last}~`;
    };

    // Guaranteed Startup Registration for All Overworld Legendaries, Mythicals, Paradox & Ultra Beasts
    function ensureAllOverworldLegendariesRegistered() {
      if (typeof WORLD_MAPS === 'undefined') return;

      const paradoxSet = new Set([
        'great_tusk', 'scream_tail', 'brute_bonnet', 'flutter_mane',
        'slither_wing', 'sandy_shocks', 'roaring_moon', 'walking_wake',
        'gouging_fire', 'raging_bolt', 'iron_treads', 'iron_bundle',
        'iron_hands', 'iron_jugulis', 'iron_moth', 'iron_thorns',
        'iron_valiant', 'iron_leaves', 'iron_boulder', 'iron_crown'
      ]);
      const ubSet = new Set([
        'nihilego', 'buzzwole', 'pheromosa', 'xurkitree', 'celesteela',
        'kartana', 'guzzlord', 'poipole', 'naganadel', 'stakataka', 'blacephalon'
      ]);

      window.PARADOX_MONSTER_IDS = paradoxSet;
      if (typeof ULTRA_BEAST_IDS !== 'undefined') {
        ubSet.forEach(id => ULTRA_BEAST_IDS.add(id));
      }
      if (typeof LEGENDARY_MONSTER_IDS !== 'undefined') {
        paradoxSet.forEach(id => LEGENDARY_MONSTER_IDS.add(id));
        ubSet.forEach(id => LEGENDARY_MONSTER_IDS.add(id));
      }

      if (typeof REMAINING_OVERWORLD_LEGENDARIES_BY_MAP === 'undefined') return;

      Object.keys(REMAINING_OVERWORLD_LEGENDARIES_BY_MAP).forEach(mapKey => {
        const mapObj = WORLD_MAPS[mapKey];
        if (!mapObj) return;
        if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];

        REMAINING_OVERWORLD_LEGENDARIES_BY_MAP[mapKey].forEach(leg => {
          const cleanMonId = leg.monsterId.toLowerCase();
          const npcId = 'overworld_' + cleanMonId;
          const existing = mapObj.npcs.find(n => n.id === npcId || (n.monsterId && n.monsterId.toLowerCase() === cleanMonId));

          const isUB = ubSet.has(cleanMonId);
          const isParadox = paradoxSet.has(cleanMonId);

          if (existing) {
            existing.isMonster = true;
            existing.monsterId = cleanMonId;
            existing.isLegendary = true;
            existing.isUltraBeast = isUB;
            existing.isParadox = isParadox;
            return;
          }

          let tx = leg.x;
          let ty = leg.y;
          const rowStr = (mapObj.rows && mapObj.rows[ty]) ? mapObj.rows[ty] : '';
          const chAtSpot = rowStr.charAt(tx);
          const isSpotWalkable = (chAtSpot === 'P' || chAtSpot === '.' || chAtSpot === 'G' || chAtSpot === '~');

          if (!isSpotWalkable || mapObj.npcs.some(n => n.x === tx && n.y === ty)) {
            const offsets = [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1]];
            for (const [dx, dy] of offsets) {
              const nx = tx + dx, ny = ty + dy;
              if (ny <= 1 || ny >= MAP_ROWS - 2 || nx <= 1 || nx >= MAP_COLS - 2) continue;
              const rStr = mapObj.rows && mapObj.rows[ny] ? mapObj.rows[ny] : '';
              const ch = rStr.charAt(nx);
              if ((ch === 'P' || ch === '.' || ch === 'G' || ch === '~') && !mapObj.npcs.some(n => n.x === nx && n.y === ny)) {
                tx = nx;
                ty = ny;
                break;
              }
            }
          }

          mapObj.npcs.push({
            id: npcId,
            name: leg.name,
            topic: isUB
              ? 'ULTRA BEAST • RESPAWNS ON RE-ENTRY'
              : (isParadox ? 'PARADOX POKEMON • RESPAWNS ON RE-ENTRY' : 'LEGENDARY POKEMON • PRESS SPACE TO CHALLENGE'),
            x: tx,
            y: ty,
            isMonster: true,
            monsterId: cleanMonId,
            isLegendary: true,
            isUltraBeast: isUB,
            isParadox: isParadox,
            fact: `${leg.name}: ${leg.fact}`
          });
        });
      });
    }

    // Lazy 16x16 Offscreen Canvas Cache
    const _monsterOffscreenCanvasCache = {};

    function getMonsterCanvasImage(speciesOrId) {
      const species = findSpeciesObject(speciesOrId);
      if (!species) return null;

      const monId = species.id;
      const customArt = (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monId]) ? MONSTER_PIXELS[monId] : null;
      const art = customArt || (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' ? DEFAULT_MONSTER_PIXELS[monId] : null);
      if (!art || !art.grid || !art.palette) return null;

      if (!customArt && _monsterOffscreenCanvasCache[monId]) {
        return _monsterOffscreenCanvasCache[monId];
      }

      const offCvs = document.createElement('canvas');
      offCvs.width = 16;
      offCvs.height = 16;
      const offCtx = offCvs.getContext('2d');

      for (let y = 0; y < 16; y++) {
        const rowStr = art.grid[y];
        if (!rowStr) continue;
        for (let x = 0; x < 16; x++) {
          const ch = rowStr.charAt(x);
          if (ch !== '.' && art.palette[ch]) {
            offCtx.fillStyle = art.palette[ch];
            offCtx.fillRect(x, y, 1, 1);
          }
        }
      }

      if (!customArt) {
        _monsterOffscreenCanvasCache[monId] = offCvs;
      }
      return offCvs;
    }

    function setupAudioExtensions() {
      if (typeof sfx === 'undefined') return;

      sfx.playHealWithBgmPause = function() {
        const wasBgmPlaying = !this.bgmMuted;
        if (wasBgmPlaying) this.stopBGM();

        if (!this.sfxMuted) {
          if (typeof this.heal === 'function') {
            this.heal();
          }
        }

        setTimeout(() => {
          if (!this.bgmMuted && window.state.screen === 'OVERWORLD') {
            this.startBGM('OVERWORLD');
          }
        }, 1250);
      };
    }

    /********************************************************************
     * VISUAL POKEMON ROSTER MODAL (ALL / CAUGHT / MISSING)
     ********************************************************************/
    let _rosterFilterMode = 'ALL'; // 'ALL' | 'CAUGHT' | 'MISSING'

    function renderPokemonRosterModal() {
      const grid = document.getElementById('rosterSpriteGrid');
      const statsEl = document.getElementById('rosterStatsText');
      const titleEl = document.getElementById('rosterAreaTitle');
      if (!grid || typeof MONSTER_SPECIES === 'undefined') return;

      const mapObj = (typeof getCurrentMap === 'function')
        ? getCurrentMap()
        : (typeof WORLD_MAPS !== 'undefined' ? WORLD_MAPS[window.state.currentMapId] : null);

      const areaName = mapObj ? mapObj.name.replace(/\s*\([^)]*\)\s*/g, '').toUpperCase() : 'CURRENT AREA';
      if (titleEl) titleEl.textContent = `AREA HINT: ${areaName}`;

      // Collect unique Pokémon in the current area (wild encounters + surf water encounters + overworld NPCs)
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
        const sp = findSpeciesObject(key);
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

      const filtered = areaSpecies.filter(({ sp }) => {
        const isCaught = caughtSet.has(sp.id.toLowerCase());
        if (_rosterFilterMode === 'CAUGHT' && !isCaught) return false;
        if (_rosterFilterMode === 'MISSING' && isCaught) return false;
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
          <div class="text-[8px] font-bold truncate w-full">${isCaught ? sp.name : '???'}</div>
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
     * DELTA-ENCODED + BASE64 COMPRESSED SAVE / LOAD ENGINE (`QM9:...`)
     ********************************************************************/
    function utf8ToBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }

    function base64ToUtf8(b64) {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }

    function buildCompactSaveString() {
      const customQ = [];
      if (Array.isArray(window.state.questions) && typeof DEFAULT_QUESTIONS !== 'undefined') {
        const defaultSet = new Set(DEFAULT_QUESTIONS.map(q => q.q));
        window.state.questions.forEach(q => {
          if (!defaultSet.has(q.q)) customQ.push(q);
        });
      }

      const modifiedPixels = {};
      if (typeof MONSTER_PIXELS !== 'undefined' && typeof DEFAULT_MONSTER_PIXELS !== 'undefined') {
        Object.keys(MONSTER_PIXELS).forEach(k => {
          if (JSON.stringify(MONSTER_PIXELS[k]) !== JSON.stringify(DEFAULT_MONSTER_PIXELS[k])) {
            modifiedPixels[k] = MONSTER_PIXELS[k];
          }
        });
      }

      const modifiedObs = {};
      if (typeof OBSTACLE_DEFS !== 'undefined' && typeof DEFAULT_OBSTACLE_DEFS !== 'undefined') {
        Object.keys(OBSTACLE_DEFS).forEach(k => {
          if (JSON.stringify(OBSTACLE_DEFS[k]) !== JSON.stringify(DEFAULT_OBSTACLE_DEFS[k])) {
            modifiedObs[k] = OBSTACLE_DEFS[k];
          }
        });
      }

      const compactObj = {
        v: 10,
        m: window.state.currentMapId,
        x: window.state.playerWorld.gridX,
        y: window.state.playerWorld.gridY,
        a: window.state.activeDexIndex,
        s: window.state.streak,
        d: window.state.dex.map(mon => [
          mon.id,
          mon.hp !== undefined ? mon.hp : mon.maxHp,
          mon.evoWins || 0
        ])
      };

      if (window.state.eggWorld && window.state.eggWorld.active) {
        compactObj.e = [
          window.state.eggWorld.speciesId,
          window.state.eggWorld.speciesName,
          window.state.eggWorld.steps || 0,
          window.state.eggWorld.maxSteps || 100
        ];
      }

      if (window.state.playerAppearance) compactObj.c = window.state.playerAppearance;
      if (customQ.length > 0) compactObj.q = customQ;
      if (Object.keys(modifiedPixels).length > 0) compactObj.p = modifiedPixels;
      const modifiedHaircuts = {};
      if (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined' && typeof DEFAULT_PLAYER_HAIRCUT_OVERLAYS !== 'undefined') {
        Object.keys(PLAYER_HAIRCUT_OVERLAYS).forEach(k => {
          if (JSON.stringify(PLAYER_HAIRCUT_OVERLAYS[k]) !== JSON.stringify(DEFAULT_PLAYER_HAIRCUT_OVERLAYS[k])) {
            modifiedHaircuts[k] = PLAYER_HAIRCUT_OVERLAYS[k];
          }
        });
      }

      const modifiedOutfits = {};
      if (typeof PLAYER_OUTFIT_PIXELS !== 'undefined' && typeof DEFAULT_PLAYER_OUTFIT_PIXELS !== 'undefined') {
        Object.keys(PLAYER_OUTFIT_PIXELS).forEach(k => {
          if (JSON.stringify(PLAYER_OUTFIT_PIXELS[k]) !== JSON.stringify(DEFAULT_PLAYER_OUTFIT_PIXELS[k])) {
            modifiedOutfits[k] = PLAYER_OUTFIT_PIXELS[k];
          }
        });
      }

      const modifiedMonuments = {};
      if (typeof MONUMENT_DEFS !== 'undefined' && typeof DEFAULT_MONUMENT_DEFS !== 'undefined') {
        Object.keys(MONUMENT_DEFS).forEach(k => {
          if (JSON.stringify(MONUMENT_DEFS[k]) !== JSON.stringify(DEFAULT_MONUMENT_DEFS[k])) {
            modifiedMonuments[k] = MONUMENT_DEFS[k];
          }
        });
      }

      if (Object.keys(modifiedObs).length > 0) compactObj.o = modifiedObs;
      if (Object.keys(modifiedHaircuts).length > 0) compactObj.h = modifiedHaircuts;
      if (Object.keys(modifiedOutfits).length > 0) compactObj.u = modifiedOutfits;
      if (Object.keys(modifiedMonuments).length > 0) compactObj.mon = modifiedMonuments;
      if (window.state.aptitudeBestLevel > 0) compactObj.iq = window.state.aptitudeBestLevel;
      if (window.state.aptitudeCheerId) compactObj.iqc = window.state.aptitudeCheerId;

      return 'QM9:' + utf8ToBase64(JSON.stringify(compactObj));
    }

    function applyDecodedSaveObject(data) {
      if (!data) return false;

      const rawList = data.d || data.caughtPokemon || data.dexIds || data.dex;
      if (!Array.isArray(rawList) || rawList.length === 0) return false;

      const restoredDex = [];
      rawList.forEach(entry => {
        if (Array.isArray(entry)) {
          const [id, hp, evoWins] = entry;
          const sp = findSpeciesObject(id);
          if (sp) {
            const inst = createMonsterInstance(sp);
            inst.hp = typeof hp === 'number' ? hp : inst.maxHp;
            inst.evoWins = evoWins || 0;
            restoredDex.push(inst);
          }
        } else if (entry && typeof entry === 'object') {
          const sp = findSpeciesObject(entry.id);
          if (sp) {
            const inst = createMonsterInstance(sp);
            inst.hp = entry.hp !== undefined ? entry.hp : inst.maxHp;
            inst.evoWins = entry.evoWins || 0;
            restoredDex.push(inst);
          }
        }
      });

      if (restoredDex.length === 0) return false;

      window.state.dex = restoredDex;
      const activeIdx = data.a !== undefined ? data.a : (data.activeDexIndex || 0);
      window.state.activeDexIndex = Math.min(activeIdx, restoredDex.length - 1);

      const cnt = restoredDex.length;
      window.state.unlockedMilestones = data.unlockedMilestones || {
        map20: cnt >= 20,
        fly30: cnt >= 30,
        portal50: cnt >= 50,
        portal60: cnt >= 60,
        portal70: cnt >= 70,
        portal80: cnt >= 80,
        portal90: cnt >= 90,
        portal100: cnt >= 100,
        portal110: cnt >= 110
      };

      let mapId = data.m || data.currentMapId;
      if (mapId === 'CENTER') mapId = 'VILLAGE';
      if (mapId && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[mapId]) {
        window.state.currentMapId = mapId;
      }

      const gx = data.x !== undefined ? data.x : data.gridX;
      const gy = data.y !== undefined ? data.y : data.gridY;
      if (typeof gx === 'number' && typeof gy === 'number') {
        window.teleportPlayerToGrid(gx, gy);
      }

      const strk = data.s !== undefined ? data.s : data.streak;
      if (typeof strk === 'number') window.state.streak = strk;

      if (Array.isArray(data.q) && data.q.length > 0 && typeof DEFAULT_QUESTIONS !== 'undefined') {
        window.state.questions = [...data.q, ...safeClone(DEFAULT_QUESTIONS)];
      } else if (Array.isArray(data.questions) && data.questions.length > 0) {
        window.state.questions = data.questions;
      }

      const customPx = data.p || data.customPixels;
      if (customPx && typeof MONSTER_PIXELS !== 'undefined') {
        Object.assign(MONSTER_PIXELS, customPx);
      }

      const customOb = data.o || data.customObstacles;
      if (customOb && typeof OBSTACLE_DEFS !== 'undefined') {
        Object.assign(OBSTACLE_DEFS, customOb);
      }

      if (data.h && typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined') {
        Object.assign(PLAYER_HAIRCUT_OVERLAYS, data.h);
      }

      if (typeof ensureNonInteractiveMonumentsRegistered === 'function') {
        ensureNonInteractiveMonumentsRegistered();
      }
      if (data.mon && typeof MONUMENT_DEFS !== 'undefined') {
        Object.assign(MONUMENT_DEFS, data.mon);
      }
      if (typeof data.iq === 'number') window.state.aptitudeBestLevel = data.iq;
      if (typeof data.iqc === 'string') window.state.aptitudeCheerId = data.iqc;

      if (data.u && typeof PLAYER_OUTFIT_PIXELS !== 'undefined') {
        Object.assign(PLAYER_OUTFIT_PIXELS, data.u);
        if (typeof PLAYER_OUTFIT_PALETTES !== 'undefined') {
          Object.entries(data.u).forEach(([k, art]) => {
            if (PLAYER_OUTFIT_PALETTES[k] && art && art.palette) {
              PLAYER_OUTFIT_PALETTES[k].label = art.label || PLAYER_OUTFIT_PALETTES[k].label;
              PLAYER_OUTFIT_PALETTES[k].j = art.palette.p || PLAYER_OUTFIT_PALETTES[k].j;
              PLAYER_OUTFIT_PALETTES[k].p = art.palette.d || PLAYER_OUTFIT_PALETTES[k].p;
              PLAYER_OUTFIT_PALETTES[k].w = art.palette.l || PLAYER_OUTFIT_PALETTES[k].w;
              PLAYER_OUTFIT_PALETTES[k].y = art.palette.s || PLAYER_OUTFIT_PALETTES[k].y;
              PLAYER_OUTFIT_PALETTES[k].c = art.palette.t || PLAYER_OUTFIT_PALETTES[k].c;
              PLAYER_OUTFIT_PALETTES[k].r = art.palette.t || PLAYER_OUTFIT_PALETTES[k].r;
            }
          });
        }
      }

      if (Array.isArray(data.e) && data.e.length >= 3) {
        const [eId, eName, eSteps, eMax] = data.e;
        window.state.eggWorld = {
          active: true,
          speciesId: eId,
          speciesName: eName || String(eId || 'POKEMON').toUpperCase(),
          steps: Number(eSteps) || 0,
          maxSteps: Number(eMax) || 100,
          gridX: window.state.partnerWorld ? window.state.partnerWorld.gridX : window.state.playerWorld.gridX,
          gridY: window.state.partnerWorld ? window.state.partnerWorld.gridY : window.state.playerWorld.gridY,
          startX: 0, startY: 0, targetX: 0, targetY: 0, pixelX: 0, pixelY: 0, hopOffsetY: 0
        };
        if (typeof syncEggBehindPartner === 'function') syncEggBehindPartner();
      } else {
        window.state.eggWorld = { active: false };
      }

      if (data.c && typeof data.c === 'object') {
        window.state.playerAppearance = {
          haircut: data.c.haircut || 'cap',
          hairColor: data.c.hairColor || '#0f172a',
          skinColor: data.c.skinColor || '#fed7aa',
          outfit: data.c.outfit || 'classic'
        };
      }

      return true;
    }

    function parseAndApplySaveString(rawStr) {
      if (!rawStr || typeof rawStr !== 'string') return false;
      const trimmed = rawStr.trim();
      let parsed = null;
      if (trimmed.startsWith('QM9:')) {
        const jsonStr = base64ToUtf8(trimmed.slice(4));
        parsed = JSON.parse(jsonStr);
      } else {
        parsed = JSON.parse(trimmed);
      }
      return applyDecodedSaveObject(parsed);
    }

    function saveGameProgress(showPopup = false) {
      try {
        const compactCode = buildCompactSaveString();
        localStorage.setItem(window.SAVE_STORAGE_KEY, compactCode);

        if (showPopup === true) {
          if (typeof sfx !== 'undefined') sfx.npcChime();

          const badge = document.getElementById('saveToastBadge');
          if (badge) {
            badge.textContent = 'GAME SAVED!';
            badge.classList.remove('hidden');
            setTimeout(() => badge.classList.add('hidden'), 2000);
          }

          const saveModal = document.getElementById('saveCodeModal');
          const ta = document.getElementById('saveCodeTextarea');
          if (saveModal && ta) {
            ta.value = compactCode;
            saveModal.classList.remove('hidden');
            saveModal.classList.add('flex');
          }
        }
      } catch (err) {
        console.warn('Save error:', err);
      }
    }

    function loadSavedGameProgress() {
      try {
        const raw = localStorage.getItem(window.SAVE_STORAGE_KEY);
        if (!raw) return false;
        return parseAndApplySaveString(raw);
      } catch (err) {
        console.warn('Load error:', err);
      }
      return false;
    }

    function resetGameProgress() {
      if (!confirm('Reset all saved progress and return to Beige Village with Pikachu?')) return;
      localStorage.removeItem(window.SAVE_STORAGE_KEY);
      const pikachuSpecies = findSpeciesObject('pikachu') || MONSTER_SPECIES[0];
      window.state.dex = [createMonsterInstance(pikachuSpecies)];
      window.state.activeDexIndex = 0;
      window.state.streak = 0;
      window.state.currentMapId = 'VILLAGE';
      window.state.defeatedLegendariesInArea = [];
      window.state.unlockedMilestones = {
        map20: false, fly30: false, portal50: false, portal60: false,
        portal70: false, portal80: false, portal90: false, portal100: false, portal110: false
      };
      window.teleportPlayerToGrid(13, 10);
      syncAllUI();
      updateOverworldHUD();
      if (typeof sfx !== 'undefined') sfx.blip();
      const badge = document.getElementById('saveToastBadge');
      if (badge) {
        badge.textContent = 'RESET COMPLETE!';
        badge.classList.remove('hidden');
        setTimeout(() => badge.classList.add('hidden'), 2000);
      }
    }

    function syncCanvasAspect() {
      const canvas = document.getElementById('overworldCanvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const targetHeight = 320;
        const targetWidth = Math.round(targetHeight * (rect.width / rect.height));
        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }
      }
    }

    function refreshTitleScreenSprites() {
      if (typeof MONSTER_SPECIES === 'undefined' || !Array.isArray(MONSTER_SPECIES) || MONSTER_SPECIES.length === 0 || typeof renderMonsterSVG !== 'function') return;
      const fixedMascots = [
        { slotId: 'titleSprite0', monId: 'bulbasaur',  fallbackNum: '#001', fallbackName: 'Bulbasaur' },
        { slotId: 'titleSprite1', monId: 'charmander', fallbackNum: '#004', fallbackName: 'Charmander' },
        { slotId: 'titleSprite2', monId: 'squirtle',   fallbackNum: '#007', fallbackName: 'Squirtle' },
        { slotId: 'titleSprite9', monId: 'pikachu',    fallbackNum: '#025', fallbackName: 'Pikachu' }
      ];

      fixedMascots.forEach(({ slotId, monId, fallbackNum, fallbackName }) => {
        const el = document.getElementById(slotId);
        if (!el) return;
        const species = findSpeciesObject(monId) || { id: monId, name: fallbackName };
        el.innerHTML = renderMonsterSVG(species);
        const dexNo = Number(species.pokedexNo ?? species.dexNo ?? species.number ?? species.num);
        const numStr = dexNo ? `#${String(dexNo).padStart(3, '0')}` : fallbackNum;
        el.title = `${numStr} ${species.name || fallbackName}`;
      });
    }

    window.renderCaptureBallSVG = function(ballTypeOrMode) {
  const mode = String(ballTypeOrMode || 'POKE').toUpperCase();
  const topMain = mode.includes('GREAT')
    ? '#2563eb'
    : (mode.includes('ULTRA') ? '#1e293b' : (mode.includes('MASTER') ? '#7e22ce' : '#ef4444'));
  const topHi = mode.includes('GREAT')
    ? '#60a5fa'
    : (mode.includes('ULTRA') ? '#facc15' : (mode.includes('MASTER') ? '#c084fc' : '#fca5a5'));
  const topShade = mode.includes('GREAT')
    ? '#1d4ed8'
    : (mode.includes('ULTRA') ? '#0f172a' : (mode.includes('MASTER') ? '#581c87' : '#b91c1c'));
  const botMain = mode.includes('GREAT')
    ? '#f8fafc'
    : (mode.includes('ULTRA') ? '#f8fafc' : (mode.includes('MASTER') ? '#f8fafc' : '#f8fafc'));
  const botShade = '#cbd5e1';

  const pal = {
    r: topMain,
    h: topHi,
    d: topShade,
    w: botMain,
    s: botShade,
    b: '#0f172a',
    y: '#fde047'
  };

  // True 16x16 8-bit round Poké Ball silhouette (no black outer outline)
  const grid = [
    "................",
    ".....rrrrrr.....",
    "...rrhhrrrrrr...",
    "..rhhhrrrrrrrr..",
    "..rhrrrrrrrrdd..",
    ".rrrrrrrrrrrrdd.",
    ".rrrrrrrrrrrrdd.",
    ".bbbbbbyybbbbbb.",
    ".bbbbbbyybbbbbb.",
    ".wwwwwwbbwwwwss.",
    ".wwwwwwwwwwwwss.",
    "..wwwwwwwwwwss..",
    "..wwwwwwwwwwss..",
    "...wwwwwwwwss...",
    ".....ssssss.....",
    "................"
  ];

  let rects = '';
  for (let y = 0; y < 16; y++) {
    const row = grid[y];
    for (let x = 0; x < 16; x++) {
      const ch = row.charAt(x);
      if (ch !== '.' && pal[ch]) {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${pal[ch]}"/>`;
      }
    }
  }

  // Fixed 38x38px size so the Poké Ball stays the exact same size when thrown and when shaking
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" style="width: 38px; height: 38px; min-width: 38px; min-height: 38px; image-rendering: pixelated; display: block; margin: auto;">${rects}</svg>`;
};

function removeNonVillagePokemonCenters() {
  if (typeof WORLD_MAPS === 'undefined' || !WORLD_MAPS) return;
  Object.keys(WORLD_MAPS).forEach(mapId => {
    if (mapId === 'VILLAGE') return;
    const mapObj = WORLD_MAPS[mapId];
    if (!mapObj) return;

    // Remove Nurse Joy / Pokemon Center healer NPCs outside Beige Village
    if (Array.isArray(mapObj.npcs)) {
      mapObj.npcs = mapObj.npcs.filter(npc => {
        const id = String(npc.id || '').toLowerCase();
        const name = String(npc.name || '').toLowerCase();
        if (npc.healsParty || id.includes('nurse_joy') || name.includes('nurse joy')) return false;
        return true;
      });
    }

    // Clear Pokemon Center building tiles (HDDH / HDDDDH and its HHHH roof row directly above)
    if (Array.isArray(mapObj.rows)) {
      const grid = mapObj.rows.map(r => r.split(''));
      const numRows = grid.length;
      const numCols = grid[0] ? grid[0].length : 28;
      const toClear = [];

      for (let r = 1; r < numRows - 1; r++) {
        for (let c = 1; c < numCols - 1; c++) {
          if (grid[r][c] === 'D') {
            toClear.push([r, c]);
            // Clear adjacent H wall tiles on the same row and the H roof row directly above
            for (let dc = -1; dc <= 1; dc++) {
              const nc = c + dc;
              if (nc > 0 && nc < numCols - 1) {
                if (grid[r][nc] === 'H') toClear.push([r, nc]);
                if (r - 1 > 0 && grid[r - 1][nc] === 'H') toClear.push([r - 1, nc]);
              }
            }
          }
        }
      }

      toClear.forEach(([r, c]) => { grid[r][c] = '.'; });
      mapObj.rows = grid.map(row => row.join(''));
    }
  });
}

function initGame() {

      window.saveGameProgress = saveGameProgress;

      if (!window.state.questions || window.state.questions.length === 0) {
        window.state.questions = (typeof DEFAULT_QUESTIONS !== 'undefined') ? safeClone(DEFAULT_QUESTIONS) : [];
      }

      if (typeof ensureNonInteractiveMonumentsRegistered === 'function') {
        ensureNonInteractiveMonumentsRegistered();
      }
      ensureSpeciesLookupMaps();
      ensureAllOverworldLegendariesRegistered();
      setupAudioExtensions();
      refreshTitleScreenSprites();

      const pikachuSpecies = findSpeciesObject('pikachu') || MONSTER_SPECIES[0];
      window.state.dex = [createMonsterInstance(pikachuSpecies)];
      window.state.activeDexIndex = 0;
      if (pikachuSpecies && pikachuSpecies.id) {
        window.state.studio.selectedMonsterId = pikachuSpecies.id;
      }

      window.teleportPlayerToGrid(13, 10);
      loadSavedGameProgress();

      initSpriteStudio();
      initQuestionEditor();
      if (typeof initFightingDojo === 'function') initFightingDojo();
      if (typeof initAptitudeTest === 'function') initAptitudeTest();
      syncAllUI();
      syncCanvasAspect();

      window.addEventListener('resize', syncCanvasAspect);

      const viewportEl = document.getElementById('overworldViewport');
      if (viewportEl && typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => syncCanvasAspect()).observe(viewportEl);
      }

      const bindClick = (id, handler) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', handler);
      };

      const closeWhatsNew = () => {
        sfx.blip();
        const modal = document.getElementById('whatsNewModal');
        if (modal) {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
        }
      };
      bindClick('openWhatsNewBtn', () => {
        sfx.blip();
        const modal = document.getElementById('whatsNewModal');
        if (modal) {
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
      });
      bindClick('closeWhatsNewBtn', closeWhatsNew);
      bindClick('ackWhatsNewBtn', closeWhatsNew);

      bindClick('startGameBtn', enterOverworldFromTitle);
      bindClick('resetGameBtn', resetGameProgress);
      bindClick('overworldDexBtn', openOverworldDexModal);
      bindClick('overworldMapBtn', openWorldMapModal);
      bindClick('closeOverworldDexBtn', () => {
        sfx.blip();
        document.getElementById('overworldDexModal').classList.add('hidden');
        document.getElementById('overworldDexModal').classList.remove('flex');
      });

      // Roster Modal Controls
      bindClick('toggleRosterModalBtn', togglePokemonRosterModal);
      bindClick('closeRosterModalBtn', togglePokemonRosterModal);
      bindClick('rosterFilterAllBtn', () => { sfx.blip(); _rosterFilterMode = 'ALL'; renderPokemonRosterModal(); });
      bindClick('rosterFilterCaughtBtn', () => { sfx.blip(); _rosterFilterMode = 'CAUGHT'; renderPokemonRosterModal(); });
      bindClick('rosterFilterMissingBtn', () => { sfx.blip(); _rosterFilterMode = 'MISSING'; renderPokemonRosterModal(); });
      document.getElementById('rosterSearchInput')?.addEventListener('input', () => renderPokemonRosterModal());

      const settingsModal = document.getElementById('settingsModal');
      const loadCodeModal = document.getElementById('loadCodeModal');
      const saveCodeModal = document.getElementById('saveCodeModal');

      bindClick('openSettingsModalBtn', () => {
        sfx.blip();
        settingsModal.classList.remove('hidden');
        settingsModal.classList.add('flex');
      });

      bindClick('closeSettingsModalBtn', () => {
        sfx.blip();
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
      });

      if (typeof initCharacterCloset === 'function') {
        initCharacterCloset(settingsModal, bindClick);
      }

      bindClick('openSpriteStudioBtn', () => {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
      });

      bindClick('openEditorBtn', () => {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
      });

      bindClick('menuSaveBtn', () => {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
        saveGameProgress(true);
      });

      bindClick('closeSaveCodeModalBtn', () => {
        sfx.blip();
        saveCodeModal.classList.add('hidden');
        saveCodeModal.classList.remove('flex');
      });

      bindClick('copySaveCodeBtn', () => {
        const ta = document.getElementById('saveCodeTextarea');
        if (ta) {
          navigator.clipboard.writeText(ta.value);
          sfx.captureFanfare();
          const stat = document.getElementById('saveCodeCopyStatus');
          if (stat) {
            stat.textContent = 'COPIED COMPACT SAVE CODE!';
            setTimeout(() => { stat.textContent = ''; }, 2500);
          }
        }
      });

      bindClick('menuLoadBtn', () => {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
        document.getElementById('loadCodeTextarea').value = '';
        document.getElementById('loadCodeStatusMsg').textContent = '';
        loadCodeModal.classList.remove('hidden');
        loadCodeModal.classList.add('flex');
      });

      bindClick('closeLoadCodeModalBtn', () => {
        sfx.blip();
        loadCodeModal.classList.add('hidden');
        loadCodeModal.classList.remove('flex');
      });

      document.getElementById('loadJsonFileInput')?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
          document.getElementById('loadCodeTextarea').value = event.target.result;
        };
        reader.readAsText(file);
      });

      bindClick('confirmLoadCodeBtn', () => {
        const codeStr = document.getElementById('loadCodeTextarea').value.trim();
        const statusMsg = document.getElementById('loadCodeStatusMsg');
        if (!codeStr) {
          statusMsg.textContent = 'Please paste or upload save code data!';
          return;
        }
        try {
          if (parseAndApplySaveString(codeStr)) {
            saveGameProgress(false);
            sfx.captureFanfare();
            loadCodeModal.classList.add('hidden');
            loadCodeModal.classList.remove('flex');
            syncAllUI();
            updateOverworldHUD();
          } else {
            statusMsg.textContent = 'Invalid save code structure!';
          }
        } catch (err) {
          statusMsg.textContent = 'Error decoding save code!';
        }
      });

      bindClick('menuResetBtn', () => {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
        resetGameProgress();
      });

      bindClick('menuBgmToggleBtn', (e) => {
        sfx.bgmMuted = !sfx.bgmMuted;
        e.currentTarget.textContent = sfx.bgmMuted ? 'BGM: OFF' : 'BGM: ON';
        if (sfx.bgmMuted) sfx.stopBGM();
        else sfx.startBGM(window.state.screen === 'BATTLE' ? 'BATTLE' : 'OVERWORLD');
      });

      bindClick('menuMuteToggleBtn', (e) => {
        sfx.sfxMuted = !sfx.sfxMuted;
        e.currentTarget.textContent = sfx.sfxMuted ? 'SFX: OFF' : 'SFX: ON';
        if (!sfx.sfxMuted) sfx.blip();
      });

      bindClick('btnReturnTitle', () => {
        if (window.state.busy) return;
        sfx.blip();
        runShutterTransition('TITLE SCREEN...', () => {
          window.state.screen = 'TITLE';
          document.getElementById('overworldView').classList.add('hidden');
          document.getElementById('overworldView').classList.remove('flex');
          document.getElementById('battleMasterContainer').classList.add('hidden');
          document.getElementById('titleScreenView').classList.remove('hidden');
          refreshTitleScreenSprites();
          sfx.startBGM('TITLE');
        });
      });

      bindClick('btnInteractA', () => {
        window.interactWithFacingNPC();
      });

      bindClick('btnFight', showMoveSelectView);
      bindClick('btnBall', startCaptureBallSequence);
      bindClick('btnSwitch', showDexSwitchView);
      bindClick('btnRun', () => {
        if (window.state.busy) return;
        sfx.blip();
        returnToOverworldFromBattle(`Got away safely from wild ${window.state.enemy.name}!`);
      });

      bindClick('backFromMovesBtn', () => { sfx.blip(); showCommandView(); });
      bindClick('backFromDexBtn', () => { sfx.blip(); showCommandView(); });

      document.querySelectorAll('.dpad-btn').forEach(btn => {
        const dir = btn.getAttribute('data-dir');
        const startHold = (e) => {
          e.preventDefault();
          window.state.keysHeld[dir] = true;
          window.initiateOneBlockStep(dir);
        };
        const endHold = () => { window.state.keysHeld[dir] = false; };
        btn.addEventListener('mousedown', startHold);
        btn.addEventListener('touchstart', startHold, { passive: false });
        window.addEventListener('mouseup', endHold);
        window.addEventListener('touchend', endHold);
      });

      window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (typeof isFightingDojoOpen === 'function' && isFightingDojoOpen()) return;
        if (typeof isAptitudeTestOpen === 'function' && isAptitudeTestOpen()) return;

        if (window.state.screen === 'TITLE' && (e.code === 'Enter' || e.code === 'Space')) {
          e.preventDefault();
          const whatsNewModal = document.getElementById('whatsNewModal');
          if (whatsNewModal && !whatsNewModal.classList.contains('hidden')) {
            closeWhatsNew();
          } else {
            enterOverworldFromTitle();
          }
          return;
        }
        if (window.state.screen === 'OVERWORLD') {
          if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
          window.state.keysHeld[e.code] = true;
          if (e.code === 'Space' || e.code === 'Enter') window.interactWithFacingNPC();
        }
      });

      window.addEventListener('keyup', (e) => { window.state.keysHeld[e.code] = false; });

      installPokeballProjectileObserver();
      requestAnimationFrame(window.overworldRenderLoop);
    }

    window.addEventListener('load', initGame);


/********************************************************************
 * BACKWARD-CALCULATED PARABOLIC PROJECTILE MOTION FROM LEFT OF WILD POKEMON
 * Launches a dedicated 38x38px 8-bit Poké Ball directly on #battleArena
 * from the LEFT of the wild Pokémon, solving (vx, vy) backward from the
 * exact center of #enemySpriteWrapper so it arcs high and lands right on
 * the wild Pokémon regardless of how battle.js animates its own element.
 ********************************************************************/
window._activeProjectileBalls = new Set();

function isExternalThrownBallElement(el) {
  if (!(el instanceof Element)) return false;
  if (el.id === 'customThrownPokeball') return false;
  if (el.id === 'btnBall' || el.id === 'btnBallSub') return false;
  if (el.id === 'enemySpriteWrapper' || el.id === 'playerSpriteWrapper') return false;
  if (el.id === 'enemyContainer' || el.id === 'playerContainer') return false;
  if (el.id === 'enemyFloatContainer' || el.id === 'playerFloatContainer') return false;
  if (el.closest && (el.closest('#enemySpriteWrapper') || el.closest('#playerSpriteWrapper'))) return false;

  const idLow = String(el.id || '').toLowerCase();
  const clsLow = String(el.getAttribute ? (el.getAttribute('class') || '') : '').toLowerCase();
  const hasBallSvg = Boolean(
    (el.tagName && el.tagName.toLowerCase() === 'svg' && el.getAttribute('viewBox') === '0 0 16 16') ||
    (el.querySelector && el.querySelector('svg[viewBox="0 0 16 16"]'))
  );

  // Any element added to #battleArena during a throw that holds a 16x16 ball SVG or has ball/throw classes/ids
  return (
    hasBallSvg ||
    idLow.includes('ball') ||
    clsLow.includes('ball') ||
    clsLow.includes('throw') ||
    window._activeProjectileBalls.size > 0
  );
}

window.launchPokeballArcFromLeft = function(ballType = 'POKE', durationMs = 520) {
  const arena = document.getElementById('battleArena');
  const enemyWrap = document.getElementById('enemySpriteWrapper');
  if (!arena || !enemyWrap) return;

  // Remove any previous in-flight custom ball
  const existing = document.getElementById('customThrownPokeball');
  if (existing) existing.remove();

  // Pause idle bobbing on enemySpriteWrapper so its resting center matches the shaking ball pixel-for-pixel
  enemyWrap.classList.remove('anim-idle');
  enemyWrap.style.transform = 'scale(1)';

  const arenaRect = arena.getBoundingClientRect();
  const enemyRect = enemyWrap.getBoundingClientRect();
  if (arenaRect.width <= 0 || enemyRect.width <= 0) return;

  // Exact static landing spot = exact resting center of #enemySpriteWrapper (zero jerk on handoff)
  const xLand = Math.round((enemyRect.left - arenaRect.left) + enemyRect.width * 0.5);
  const yLand = Math.round((enemyRect.top - arenaRect.top) + enemyRect.height * 0.5);

  // Launch spot = to the LEFT of the wild Pokémon
  const leftOffset = Math.max(95, enemyRect.width * 1.15);
  const xStart = Math.max(16, xLand - leftOffset);
  const yStart = Math.max(20, yLand - enemyRect.height * 0.15);

  // Backward projectile kinematics from (xLand, yLand):
  //   x(t) = xStart + vx * t
  //   y(t) = yStart + vy * t + 0.5 * g * t^2
  // Requiring y(T) = yLand => vy = (yLand - yStart - 0.5 * g * T^2) / T
  const T = Math.max(0.25, durationMs / 1000);
  const g = 1750; // px/s^2 -> clear, visible upward parabolic arc
  const vx = (xLand - xStart) / T;
  const vy = (yLand - yStart - 0.5 * g * T * T) / T;

  const ballEl = document.createElement('div');
  ballEl.id = 'customThrownPokeball';
  ballEl.innerHTML = typeof window.renderCaptureBallSVG === 'function'
    ? window.renderCaptureBallSVG(ballType)
    : '';
  ballEl.style.position = 'absolute';
  ballEl.style.width = '38px';
  ballEl.style.height = '38px';
  ballEl.style.left = `${(xStart - 19).toFixed(1)}px`;
  ballEl.style.top = `${(yStart - 19).toFixed(1)}px`;
  ballEl.style.margin = '0';
  ballEl.style.pointerEvents = 'none';
  ballEl.style.zIndex = '50';
  ballEl.style.willChange = 'left, top, transform';

  arena.appendChild(ballEl);
  window._activeProjectileBalls.add(ballEl);

  const startTime = performance.now();
  function frame(now) {
    if (!ballEl.isConnected) {
      window._activeProjectileBalls.delete(ballEl);
      return;
    }
    const elapsedMs = now - startTime;
    const t = Math.min(T, Math.max(0, elapsedMs / 1000));
    const cx = xStart + vx * t;
    const cy = yStart + vy * t + 0.5 * g * t * t;
    const deg = (t / T) * 540;

    ballEl.style.left = `${(cx - 19).toFixed(1)}px`;
    ballEl.style.top = `${(cy - 19).toFixed(1)}px`;
    ballEl.style.transform = `rotate(${deg.toFixed(1)}deg)`;

    if (elapsedMs < durationMs) {
      requestAnimationFrame(frame);
    } else {
      ballEl.style.left = `${Math.round(xLand - 19)}px`;
      ballEl.style.top = `${Math.round(yLand - 19)}px`;
      ballEl.style.transform = 'rotate(0deg)';
      // Keep ball solid at landing spot until battle.js swaps in the shaking ball (safety fallback 1200ms)
      setTimeout(() => {
        if (ballEl.isConnected) ballEl.remove();
        window._activeProjectileBalls.delete(ballEl);
      }, 1200);
    }
  }
  requestAnimationFrame(frame);
};

function installPokeballProjectileObserver() {
  // Handled directly by battle.js -> startCaptureBallSequence() calling window.launchPokeballArcFromLeft()
}