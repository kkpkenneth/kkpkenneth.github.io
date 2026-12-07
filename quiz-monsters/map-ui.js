/********************************************************************
 * map-ui.js
 * Module 3/5: Grand Region Map Thumbnails & Modal (8 Regions),
 * Feature Unlock Popups, 40-Dex Daycare Ditto Cutscene & Milestones
 ********************************************************************/

function renderMapThumbnailDataURL(mapObj) {
  if (!mapObj || !mapObj.rows) return '';
  if (_mapThumbnailCache[mapObj.id]) return _mapThumbnailCache[mapObj.id];

  const cvs = document.createElement('canvas');
  cvs.width = 56;
  cvs.height = 40;
  const ctx = cvs.getContext('2d');
  const th = mapObj.theme || {};

  for (let r = 0; r < MAP_ROWS; r++) {
    const rowStr = mapObj.rows[r] || '';
    for (let c = 0; c < MAP_COLS; c++) {
      const ch = rowStr.charAt(c) || '.';
      let color = (c + r) % 2 === 0 ? (th.groundA || '#475569') : (th.groundB || '#334155');
      if (ch === 'P' || ch === 'E' || ch === 'B') color = th.path || '#fde047';
      else if (ch === '~') color = '#fbbf24';
      else if (ch === 'M') color = '#5c4033';
      else if (ch === 'G') color = th.grassTip || th.grass || '#22c55e';
      else if (ch === 'W') color = '#0284c7';
      else if (ch === 'L') color = '#ef4444';
      else if (ch === 'I') color = '#7dd3fc';
      else if (ch === 'e') color = '#166534';
      else if (ch === '9') color = '#38bdf8';
      else if (ch === 'x') color = '#f97316';
      else if (ch === 'i') color = '#fef08a';
      else if (ch === 'z') color = '#ec4899';
      else if (ch === 'H' || ch === 'D' || ch === 'Y' || ch === 'X' || ch === 'u' || ch === 'b') color = '#f43f5e';
      else if (ch === 'J' || ch === 'O' || ch === 'n' || ch === 'q') color = '#f472b6';
      else if (ch === 'g' || ch === 'c' || ch === 'w' || ch === 'o') color = '#f8fafc';
      else if (ch === 'k' || ch === 'm' || ch === 'a' || ch === 't' || ch === 'y') color = '#b45309';
      else if (ch === 'T' || ch === 'C' || ch === 'j' || ch === 'l' || ch === 'p') color = th.treeTop || th.tree || '#14532d';
      else color = th.rockLight || th.rock || '#94a3b8';

      ctx.fillStyle = color;
      ctx.fillRect(c * 2, r * 2, 2, 2);
    }
  }

  const url = cvs.toDataURL();
  _mapThumbnailCache[mapObj.id] = url;
  return url;
}

function showFeatureUnlockPopup(title, subtitle, description, badgeText = 'NEW FEATURE UNLOCKED!') {
  let modal = document.getElementById('featureUnlockModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'featureUnlockModal';
    modal.className = 'fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 hidden items-center justify-center p-3';
    modal.innerHTML = `
      <div class="w-full max-w-md retro-box p-4 sm:p-5 flex flex-col gap-3 text-center border-4 border-amber-400 shadow-2xl">
        <div class="flex items-center justify-center">
          <span id="unlockModalBadge" class="bg-amber-400 text-slate-950 text-[8px] sm:text-[9px] px-2.5 py-1 rounded border-2 border-slate-950 font-bold"></span>
        </div>
        <h2 id="unlockModalTitle" class="text-sm sm:text-base font-bold text-indigo-900"></h2>
        <div id="unlockModalSubtitle" class="text-[9px] sm:text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-400 rounded py-1 px-2"></div>
        <p id="unlockModalDesc" class="text-[10px] sm:text-xs text-slate-800 leading-relaxed"></p>
        <div class="flex justify-center pt-2 border-t border-slate-300">
          <button id="closeUnlockModalBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] sm:text-[10px] font-bold px-5 py-2">
            GOT IT!
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('closeUnlockModalBtn').addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  document.getElementById('unlockModalBadge').textContent = badgeText;
  document.getElementById('unlockModalTitle').textContent = title;
  document.getElementById('unlockModalSubtitle').textContent = subtitle;
  document.getElementById('unlockModalDesc').textContent = description;

  if (typeof sfx !== 'undefined' && typeof sfx.grandVictoryFanfare === 'function') {
    sfx.grandVictoryFanfare();
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function launchDittoUnlockCutscene() {
  state.busy = true;
  state.keysHeld = {};

  let modal = document.getElementById('dittoCutsceneModal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'dittoCutsceneModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-3';
  modal.innerHTML = `
    <div class="w-full max-w-lg retro-box p-3 sm:p-4 flex flex-col gap-3 border-4 border-pink-400 shadow-2xl bg-slate-900 text-white">
      <div class="flex items-center justify-between gap-2">
        <span class="bg-pink-500 text-white text-[8px] sm:text-[9px] px-2.5 py-1 rounded border-2 border-slate-950 font-bold">
          40 POKEMON MILESTONE CUTSCENE
        </span>
        <button id="skipDittoCutsceneBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-slate-200 text-[8px] px-2.5 py-1 font-bold">
          SKIP
        </button>
      </div>
      <div class="relative w-full rounded border-4 border-slate-950 overflow-hidden bg-slate-950">
        <div class="h-3 bg-black w-full"></div>
        <canvas id="dittoCutsceneCanvas" width="320" height="144" class="w-full block" style="image-rendering: pixelated;"></canvas>
        <div class="h-3 bg-black w-full"></div>
      </div>
      <div class="bg-slate-950 border-2 border-pink-400/70 rounded p-2.5 min-h-[58px] flex flex-col justify-center">
        <div id="dittoCutsceneSpeaker" class="text-[8px] text-pink-300 font-bold tracking-wider mb-1">BEIGE VILLAGE</div>
        <p id="dittoCutsceneCaption" class="text-[10px] sm:text-xs text-slate-100 leading-relaxed"></p>
      </div>
      <div class="flex justify-center">
        <button id="closeDittoCutsceneBtn" type="button" disabled class="pixel-btn bg-pink-600 hover:bg-pink-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-[9px] sm:text-[10px] font-bold px-5 py-2">
          WATCHING CUTSCENE...
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const cvs = document.getElementById('dittoCutsceneCanvas');
  const ctx = cvs.getContext('2d');
  const speakerEl = document.getElementById('dittoCutsceneSpeaker');
  const captionEl = document.getElementById('dittoCutsceneCaption');
  const closeBtn = document.getElementById('closeDittoCutsceneBtn');
  const skipBtn = document.getElementById('skipDittoCutsceneBtn');

  const partner = (typeof getActivePlayer === 'function') ? getActivePlayer() : null;
  const partnerId = partner ? partner.id.toLowerCase() : 'pikachu';
  const partnerName = partner ? partner.name : 'your partner';

  const getSpriteData = (id) =>
    (typeof getMonsterPixelData === 'function' && getMonsterPixelData(id)) ||
    (state.customSprites && state.customSprites[id]) ||
    (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[id]) ||
    null;

  const dittoArt = getSpriteData('ditto');
  const partnerArt = getSpriteData(partnerId);

  const drawFallbackDitto = (x, y, size) => {
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(x + 4, y + 8, size - 8, size - 10);
    ctx.fillRect(x + 8, y + 4, size - 16, size - 6);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 12, y + 14, 2, 2);
    ctx.fillRect(x + size - 14, y + 14, 2, 2);
    ctx.fillRect(x + 13, y + 18, size - 26, 2);
  };

  const drawHeart = (x, y) => {
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(x - 3, y - 2, 2, 2);
    ctx.fillRect(x + 1, y - 2, 2, 2);
    ctx.fillRect(x - 4, y, 8, 2);
    ctx.fillRect(x - 2, y + 2, 4, 2);
    ctx.fillRect(x - 1, y + 4, 2, 1);
  };

  let rafId = null;
  const startTime = performance.now();
  const flags = {};

  const finishCutscene = () => {
    if (rafId) cancelAnimationFrame(rafId);
    if (typeof sfx !== 'undefined') sfx.blip();
    modal.remove();
    state.busy = false;
    updateOverworldHUD();
    setOverworldDialogue(
      'DAYCARE DITTO unlocked! Visit Beige Village (10, 5) and talk to Ditto with your active partner to make a Mystery Egg!',
      'DAYCARE DITTO UNLOCKED',
      '40 DEX MILESTONE'
    );
  };

  closeBtn.addEventListener('click', finishCutscene);
  skipBtn.addEventListener('click', finishCutscene);

  const renderFrame = (now) => {
    const elapsed = now - startTime;

    // 1. Backdrop: Beige Village Hub Center & path
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 0, 320, 46);
    ctx.fillStyle = '#65a30d';
    ctx.fillRect(0, 46, 320, 98);
    ctx.fillStyle = '#d6b37c';
    ctx.fillRect(0, 82, 320, 40);

    // Hub Center building behind the path
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(112, 20, 96, 24);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(118, 44, 84, 34);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(150, 56, 20, 22);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(126, 52, 16, 12);
    ctx.fillRect(178, 52, 16, 12);

    // Trees on left and right
    [16, 56, 248, 286].forEach(tx => {
      ctx.fillStyle = '#14532d';
      ctx.fillRect(tx, 34, 22, 28);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(tx + 3, 30, 16, 18);
    });

    // 2. Cutscene beats
    const spriteSize = 32;
    const baseY = 82;

    if (elapsed < 2200) {
      if (!flags.s1) {
        flags.s1 = true;
        speakerEl.textContent = 'MEANWHILE, IN BEIGE VILLAGE...';
        captionEl.textContent = 'After registering 40 Pokemon, a curious pink visitor bounces into Beige Village!';
        if (typeof sfx !== 'undefined') sfx.npcChime();
      }
      const t = Math.min(1, elapsed / 2000);
      const dittoX = -32 + t * 144;
      const hopY = -Math.abs(Math.sin(t * Math.PI * 5)) * 14;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(dittoX + 6, baseY + 28, 20, 4);
      if (dittoArt && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, dittoArt.grid, dittoArt.palette, dittoX, baseY + hopY, spriteSize, false);
      } else {
        drawFallbackDitto(dittoX, baseY + hopY, spriteSize);
      }
    } else if (elapsed < 4600) {
      if (!flags.s2) {
        flags.s2 = true;
        speakerEl.textContent = 'DAYCARE DITTO';
        captionEl.textContent = `Ditto shimmers and mimics ${partnerName}! "Di-to! Dito~"`;
        if (typeof sfx !== 'undefined') {
          if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
          setTimeout(() => sfx.pokemonCry('ditto'), 350);
        }
      }
      const local = elapsed - 2200;
      const dittoX = 112;
      const showPartner = local > 450 && local < 1750;
      const isFlashing = (local > 300 && local < 600) || (local > 1600 && local < 1900);

      ctx.fillStyle = 'rgba(244, 114, 182, 0.32)';
      ctx.beginPath();
      ctx.arc(dittoX + 16, baseY + 16, 20 + Math.sin(elapsed / 70) * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(dittoX + 6, baseY + 28, 20, 4);

      if (isFlashing) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(dittoX + 16, baseY + 16, 18, 0, Math.PI * 2);
        ctx.fill();
      } else if (showPartner && partnerArt && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, partnerArt.grid, partnerArt.palette, dittoX, baseY - 2, spriteSize, false);
      } else if (dittoArt && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, dittoArt.grid, dittoArt.palette, dittoX, baseY, spriteSize, false);
      } else {
        drawFallbackDitto(dittoX, baseY, spriteSize);
      }

      if (partnerArt && typeof drawBitmap16 === 'function') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.fillRect(182, baseY + 28, 20, 4);
        drawBitmap16(ctx, partnerArt.grid, partnerArt.palette, 176, baseY, spriteSize, true);
      }
    } else {
      if (!flags.s3) {
        flags.s3 = true;
        speakerEl.textContent = 'DAYCARE DITTO UNLOCKED!';
        captionEl.textContent = 'Daycare Ditto has settled in Beige Village (10, 5)! Talk to Ditto with your active partner to make a Mystery Egg that hatches in 100 steps!';
        if (typeof sfx !== 'undefined' && typeof sfx.grandVictoryFanfare === 'function') {
          sfx.grandVictoryFanfare();
        }
        closeBtn.disabled = false;
        closeBtn.textContent = 'AWESOME!';
      }

      const bob = Math.sin(elapsed / 220) * 2.5;
      const dittoX = 104;
      const eggX = 144;
      const partnerX = 184;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(dittoX + 6, baseY + 28, 20, 4);
      ctx.fillRect(eggX + 7, baseY + 28, 18, 4);
      ctx.fillRect(partnerX + 6, baseY + 28, 20, 4);

      if (dittoArt && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, dittoArt.grid, dittoArt.palette, dittoX, baseY + bob, spriteSize, false);
      } else {
        drawFallbackDitto(dittoX, baseY + bob, spriteSize);
      }

      if (typeof OVERWORLD_EGG_GRID !== 'undefined' && typeof OVERWORLD_EGG_PALETTE !== 'undefined' && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, OVERWORLD_EGG_GRID, OVERWORLD_EGG_PALETTE, eggX, baseY - Math.abs(bob), spriteSize, false);
      } else {
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.ellipse(eggX + 16, baseY + 16, 10, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (partnerArt && typeof drawBitmap16 === 'function') {
        drawBitmap16(ctx, partnerArt.grid, partnerArt.palette, partnerX, baseY - bob, spriteSize, true);
      }

      for (let i = 0; i < 4; i++) {
        const phase = ((elapsed / 1200) + i * 0.25) % 1;
        const hx = 122 + i * 24 + Math.sin(phase * Math.PI * 2) * 5;
        const hy = 78 - phase * 38;
        drawHeart(hx, hy);
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  rafId = requestAnimationFrame(renderFrame);
}

function checkMilestoneUnlocks() {
  if (!state || !Array.isArray(state.dex)) return;
  if (!state.unlockedMilestones) {
    state.unlockedMilestones = {
      map20: false, fly30: false, ditto40: false, portal50: false, portal60: false,
      portal70: false, portal80: false, portal90: false, portal100: false, portal110: false
    };
  }

  const count = state.dex.length;

  if (count >= 20 && !state.unlockedMilestones.map20) {
    state.unlockedMilestones.map20 = true;
    showFeatureUnlockPopup(
      'GRAND REGION MAP UNLOCKED!',
      '20 POKEMON REGISTERED IN DEX',
      'You can now open the Grand Region Map from the Overworld HUD to inspect all 25 Chroma Archipelago habitats and track your location!'
    );
  } else if (count >= 30 && !state.unlockedMilestones.fly30) {
    state.unlockedMilestones.fly30 = true;
    showFeatureUnlockPopup(
      'FLY FAST-TRAVEL UNLOCKED!',
      '30 POKEMON REGISTERED IN DEX',
      'You can now click any area on your Grand Region Map to Fly directly there, including detached/landlocked biomes like Granite Monolith!'
    );
  } else if (count >= 40 && !state.unlockedMilestones.ditto40) {
    state.unlockedMilestones.ditto40 = true;
    if (typeof saveGameProgress === 'function') saveGameProgress();
    launchDittoUnlockCutscene();
  } else if (count >= 50 && !state.unlockedMilestones.portal50) {
    state.unlockedMilestones.portal50 = true;
    showFeatureUnlockPopup(
      'EAST ASIA PORTAL UNLOCKED!',
      '50 POKEMON REGISTERED IN DEX',
      'The 2x2 Dimensional Portal has opened in Beige Village! Warp to Ivory Metro, Gilded Casino, Vermilion Wall, Viridian Isle, Monster Island, Electric Plaza, Khaki Steppe, and Fly-only Granite Monolith!'
    );
  } else if (count >= 60 && !state.unlockedMilestones.portal60) {
    state.unlockedMilestones.portal60 = true;
    showFeatureUnlockPopup(
      'WEST EUROPE PORTAL UNLOCKED!',
      '60 POKEMON REGISTERED IN DEX (+10 TIER)',
      'Your Dimensional Portal now links to West Europe! Explore Royal Wharf, Clover Causeway, Lavender Fields, Charcoal Glade, Saffron Sierra, Cerulean Harbor, Tangerine Polder, and Copper Square!'
    );
  } else if (count >= 70 && !state.unlockedMilestones.portal70) {
    state.unlockedMilestones.portal70 = true;
    showFeatureUnlockPopup(
      'NORTH AMERICA & SURF UNLOCKED!',
      '70 POKEMON REGISTERED IN DEX (+10 TIER)',
      'You unlocked the North America Portal AND the SURF ability! Walk directly onto any Water (W) tile in any region to ride your surfboard across rivers, lakes, and seas!'
    );
  } else if (count >= 80 && !state.unlockedMilestones.portal80) {
    state.unlockedMilestones.portal80 = true;
    showFeatureUnlockPopup(
      'SOUTHERN AFRICA PORTAL UNLOCKED!',
      '80 POKEMON REGISTERED IN DEX (+10 TIER)',
      'Your Dimensional Portal now links to Southern Africa! Explore Terracotta Mesa, Cloudy Plateau, Olive Crag, Lapis Shoal, Basalt Ruins, Misty Falls, Aqua Delta, and Sienna Dunes!'
    );
  } else if (count >= 90 && !state.unlockedMilestones.portal90) {
    state.unlockedMilestones.portal90 = true;
    showFeatureUnlockPopup(
      'OCEANIA PORTAL UNLOCKED!',
      '90 POKEMON REGISTERED IN DEX (+10 TIER)',
      'Your Dimensional Portal now links to Oceania! Surf across the Pacific borders between Cinnabar Outback, Mossy Fjord, Celadon Atoll, Beryl Lagoon, Orchid Valley, Midnight Trench, Ashen Caldera, and Malachite Strait!'
    );
  } else if (count >= 100 && !state.unlockedMilestones.portal100) {
    state.unlockedMilestones.portal100 = true;
    showFeatureUnlockPopup(
      'SOUTH AMERICA PORTAL UNLOCKED!',
      '100 POKEMON REGISTERED IN DEX (+10 TIER)',
      'Your Dimensional Portal now links to South America! Explore Chartreuse Haven, Quartz Sanctuary, Alabaster Flats, Sage Wetlands, Starlight Basin, Glacial Pampas, and Pearl Estuary!'
    );
  } else if (count >= 110 && !state.unlockedMilestones.portal110) {
    state.unlockedMilestones.portal110 = true;
    showFeatureUnlockPopup(
      'ANTARCTICA & ULTRA BEASTS UNLOCKED!',
      '110 POKEMON REGISTERED IN DEX (+10 TIER)',
      'Your Dimensional Portal now links to Paradise Bay in Antarctica! Challenge overworld Ultra Beasts and Paradox Pokemon that respawn at random locations every time you enter an area!'
    );
  }
}

function syncWorldMapButtonState() {
  const mapBtn = document.getElementById('overworldMapBtn');
  if (!mapBtn || typeof state === 'undefined') return;
  const caught = state.dex ? state.dex.length : 1;
  const worldComp = getWorldCompletionStatus();
  if (caught < 20) {
    mapBtn.className = 'pixel-btn bg-slate-600 hover:bg-slate-500 text-slate-300 text-[7px] sm:text-[9px] px-2.5 py-2 sm:px-3 sm:py-2 grayscale opacity-80';
    mapBtn.innerHTML = `MAP (${caught}/20)${worldComp.html}`;
  } else {
    mapBtn.className = 'pixel-btn bg-indigo-600 hover:bg-indigo-500 text-white text-[7px] sm:text-[9px] px-2.5 py-2 sm:px-3 sm:py-2';
    mapBtn.innerHTML = `MAP${worldComp.html}`;
  }
}

function renderGrandMapGridRegion(regionMode, mapModal) {
  applyOriginalRegionAreaNames();
  const grid = document.getElementById('worldMapRegionsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const currentRegion = getRegionOfMapId(state.currentMapId);
  const canFly = state.dex.length >= 30;

  let matrix = GRAND_MAP_5X5_GRID;
  let colsCount = 5;
  if (regionMode === 'EAST_ASIA') {
    matrix = EAST_ASIA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'WEST_EUROPE') {
    matrix = WEST_EUROPE_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'NORTH_AMERICA') {
    matrix = NORTH_AMERICA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'SOUTHERN_AFRICA') {
    matrix = SOUTHERN_AFRICA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'OCEANIA') {
    matrix = OCEANIA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'SOUTH_AMERICA') {
    matrix = SOUTH_AMERICA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'ANTARCTICA') {
    matrix = ANTARCTICA_MAP_GRID;
    colsCount = 3;
  }

  grid.className = `grid grid-cols-${colsCount} gap-2 bg-slate-900 p-2.5 sm:p-3 rounded-lg border-2 border-slate-950 min-w-[520px]`;

  matrix.forEach((rowKeys, rIdx) => {
    rowKeys.forEach((mapKey, cIdx) => {
      if (!mapKey) {
        const emptySlot = document.createElement('div');
        emptySlot.className = 'bg-slate-950/60 border border-slate-800 rounded p-2 min-h-[104px] flex items-center justify-center text-[7px] text-slate-600';
        emptySlot.textContent = 'OCEAN / BORDER';
        grid.appendChild(emptySlot);
        return;
      }

      const mapObj = (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[mapKey]) ? WORLD_MAPS[mapKey] : null;
      const fallbackMeta = FALLBACK_AREA_META[mapKey] || { name: mapKey.replace(/_/g, ' '), bg: '#334155' };
      const isCurrent = state.currentMapId === mapKey;
      const targetRegion = getRegionOfMapId(mapKey);
      const sameRegionAsPlayer = (currentRegion === targetRegion);
      const reqDexForTarget = getRequiredDexForRegion(targetRegion);
      const isHubPortal = (
        mapKey === 'VILLAGE' || mapKey === 'HONG_KONG' ||
        mapKey === 'UK' || mapKey === 'CANADA' ||
        mapKey === 'SOUTH_AFRICA' || mapKey === 'AUSTRALIA' ||
        mapKey === 'ECUADOR' || mapKey === 'PARADISE_BAY'
      );
      const isLockedPortalRegion = !isRegionUnlocked(targetRegion);
      const isIslandNation = (typeof ISLAND_NATION_MAP_IDS !== 'undefined')
        ? ISLAND_NATION_MAP_IDS.has(mapKey)
        : OCEANIA_MAP_IDS.has(mapKey);
      const isLockedIsland = Boolean(isIslandNation && !isHubPortal && !isSurfUnlocked());
      const isLockedCard = isLockedPortalRegion || isLockedIsland;
      const allowFastTravelHere = Boolean(mapObj && canFly && !isCurrent && sameRegionAsPlayer && !isLockedCard);
      const allowPortalTransitHere = Boolean(mapObj && !sameRegionAsPlayer && !isLockedCard);

      const bgHex = mapKey === 'VILLAGE'
        ? '#d6b37c'
        : (mapObj?.theme?.groundA || fallbackMeta.bg);

      const areaTitle = OG_REGION_AREA_NAMES[mapKey] || (mapObj ? mapObj.name.replace(/\s*\([^)]*\)\s*/g, '') : fallbackMeta.name);
      const cardTitle = regionMode === 'HABITAT'
        ? areaTitle.trim().split(/\s+/).pop()
        : areaTitle;
      const areaComp = getAreaCompletionStatus(mapObj);
      const starHtml = areaComp.html;
      const thumbUrl = mapObj ? renderMapThumbnailDataURL(mapObj) : '';

      const card = document.createElement('div');
      card.className = `pixel-btn p-1.5 sm:p-2 flex flex-col justify-between gap-1 text-left min-h-[108px] ${
        isCurrent ? 'ring-2 ring-amber-400 border-amber-400 scale-[1.02]' : ''
      } ${isLockedCard ? 'opacity-55 grayscale' : ''}`;
      card.style.backgroundColor = bgHex;
      card.style.color = '#ffffff';

      card.innerHTML = `
        <div class="flex items-start justify-between gap-1">
          <span class="text-[7px] sm:text-[8px] font-bold leading-tight drop-shadow-[1px_1px_0_#000] truncate" title="${areaTitle}">${cardTitle}${starHtml}</span>
          ${isCurrent ? '<span class="text-[6px] bg-amber-400 text-slate-950 px-1 py-0.5 rounded font-bold shrink-0">YOU</span>' : ''}
        </div>
        <div class="w-full h-11 sm:h-12 rounded border border-slate-950 overflow-hidden bg-slate-950 my-0.5 shadow-inner relative flex items-center justify-center">
          ${thumbUrl
            ? `<img src="${thumbUrl}" alt="${areaTitle}" class="w-full h-full object-cover" style="image-rendering: pixelated;" />`
            : `<span class="text-[6px] text-slate-400">${mapKey.replace(/_/g, ' ')}</span>`
          }
          ${isHubPortal && !isLockedPortalRegion ? '<span class="absolute bottom-0.5 right-0.5 text-[6px] bg-purple-700 text-white px-1 rounded border border-white">PORTAL</span>' : ''}
          ${mapKey === 'NORTH_KOREA' ? '<span class="absolute top-0.5 left-0.5 text-[6px] bg-red-800 text-white px-1 rounded border border-white">FLY ONLY</span>' : ''}
          ${isIslandNation ? '<span class="absolute top-0.5 left-0.5 text-[6px] bg-sky-700 text-white px-1 rounded border border-white">SWIM EXITS</span>' : ''}
          ${ANTARCTICA_MAP_IDS.has(mapKey) ? '<span class="absolute top-0.5 left-0.5 text-[6px] bg-indigo-700 text-white px-1 rounded border border-white">ULTRA BEAST</span>' : ''}
        </div>
        <div class="flex items-center justify-between gap-1 mt-auto">
          <span class="text-[6px] text-slate-200 drop-shadow-[1px_1px_0_#000]">${
            regionMode === 'HABITAT' ? `(${cIdx - 2}, ${2 - rIdx})` : regionMode.replace('_', ' ')
          }</span>
          ${isLockedPortalRegion
            ? `<span class="text-[6px] bg-red-800 text-white px-1 py-0.5 rounded font-bold">NEED ${reqDexForTarget} DEX</span>`
            : (isLockedIsland
              ? `<span class="text-[6px] bg-sky-900 text-sky-200 px-1 py-0.5 rounded font-bold">NEED SURF</span>`
              : (allowFastTravelHere
                ? `<button type="button" class="bg-sky-400 hover:bg-sky-300 text-slate-950 text-[6px] sm:text-[7px] px-1.5 py-0.5 rounded font-bold border border-slate-950 shadow">FLY</button>`
                : (!sameRegionAsPlayer && !isCurrent && !isLockedCard ? `<button type="button" class="bg-purple-600 hover:bg-purple-500 text-white text-[6px] sm:text-[7px] px-1.5 py-0.5 rounded font-bold border border-slate-950 shadow">PORTAL</button>` : '')))}
        </div>
      `;

      if (allowFastTravelHere || allowPortalTransitHere) {
        card.addEventListener('click', () => {
          if (isLockedCard || !mapObj) {
            sfx.wrongBuzzer();
            return;
          }
          sfx.heal();
          mapModal.classList.add('hidden');
          mapModal.classList.remove('flex');
          runShutterTransition(`WARPING TO ${areaTitle}...`, () => {
            clearAreaLegendaryStateOnTransit();
            state.currentMapId = mapKey;
            const respawnedLegendaries = rollLegendaryRespawnsForMap(state.currentMapId);
            if (isHubPortal) placePlayerAndPartnerBelowPortal();
            else teleportPlayerToGrid(13, 12);
            sfx.startBGM(state.currentMapId);
            updateOverworldHUD();
            if (typeof saveGameProgress === 'function') saveGameProgress();
            const warpMsg = respawnedLegendaries.length > 0
              ? `A rare aura shimmers! ${respawnedLegendaries.join(', ')} respawned in ${areaTitle}!`
              : `Warped directly to ${areaTitle}!`;
            setOverworldDialogue(
              warpMsg,
              respawnedLegendaries.length > 0 ? 'RARE RESPAWN (1%)' : areaTitle,
              respawnedLegendaries.length > 0 ? areaTitle : 'GRAND MAP WARP'
            );
          });
        });
      }

      grid.appendChild(card);
    });
  });
}

function openWorldMapModal() {
  if (state.dex.length < 20) {
    sfx.wrongBuzzer();
    setOverworldDialogue(`GRAND REGION MAP LOCKED! You have caught ${state.dex.length}/${MONSTER_SPECIES.length} Pokemon! Catch at least 20 Pokemon to unlock the Region Map.`, 'LOCKED FEATURE', 'REGION MAP');
    return;
  }

  sfx.blip();
  let mapModal = document.getElementById('worldMapModal');
  if (mapModal && !document.getElementById('tabAntarcticaMapBtn')) {
    mapModal.remove();
    mapModal = null;
  }

  if (!mapModal) {
    mapModal = document.createElement('div');
    mapModal.id = 'worldMapModal';
    mapModal.className = 'fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
    mapModal.innerHTML = `
      <div class="w-full max-w-4xl retro-box p-3 sm:p-5 flex flex-col gap-3 max-h-[90vh] overflow-y-auto">
        <div class="flex flex-wrap items-center justify-between border-b-2 border-slate-300 pb-2 gap-2">
          <div>
            <h2 class="text-xs sm:text-sm font-bold text-slate-900">GRAND REGION MAP (8 WORLD REGIONS)</h2>
            <p id="mapModalStatusSubtitle" class="text-[8px] sm:text-[9px] text-slate-600 mt-0.5"></p>
          </div>
          <div class="flex flex-wrap items-center gap-1">
            <button id="tabHabitatMapBtn" type="button" class="pixel-btn bg-indigo-600 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">${OG_REGION_FULL_NAME} (25)</button>
            <button id="tabEastAsiaMapBtn" type="button" class="pixel-btn bg-rose-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">ASIA (8)</button>
            <button id="tabWestEuropeMapBtn" type="button" class="pixel-btn bg-emerald-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">EUROPE (8)</button>
            <button id="tabNorthAmericaMapBtn" type="button" class="pixel-btn bg-sky-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">NORTH AMERICA (8)</button>
            <button id="tabSouthernAfricaMapBtn" type="button" class="pixel-btn bg-amber-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">AFRICA (8)</button>
            <button id="tabOceaniaMapBtn" type="button" class="pixel-btn bg-cyan-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">OCEANIA (8)</button>
            <button id="tabSouthAmericaMapBtn" type="button" class="pixel-btn bg-teal-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">SOUTH AMERICA (7)</button>
            <button id="tabAntarcticaMapBtn" type="button" class="pixel-btn bg-slate-700 text-sky-200 text-[7px] sm:text-[8px] px-2 py-1 font-bold">ANTARCTICA (5)</button>
            <button id="closeWorldMapBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <div id="worldMapRegionsGrid"></div>
        </div>
      </div>
    `;
    document.body.appendChild(mapModal);
    document.getElementById('closeWorldMapBtn').addEventListener('click', () => {
      sfx.blip();
      mapModal.classList.add('hidden');
      mapModal.classList.remove('flex');
    });
  }

  const canFly = state.dex.length >= 30;
  const subtitleEl = document.getElementById('mapModalStatusSubtitle');
  if (subtitleEl) {
    subtitleEl.textContent = `${canFly ? 'FLY: OPEN' : `FLY (${state.dex.length}/30)`} | DITTO: ${
      isDaycareDittoUnlocked() ? 'OPEN' : `${state.dex.length}/40`
    } | E.ASIA: ${
      isRegionUnlocked('EAST_ASIA') ? 'OPEN' : `${state.dex.length}/50`
    } | W.EUR: ${
      isRegionUnlocked('WEST_EUROPE') ? 'OPEN' : `${state.dex.length}/60`
    } | N.AM+SURF: ${
      isRegionUnlocked('NORTH_AMERICA') ? 'OPEN' : `${state.dex.length}/70`
    } | S.AFR: ${
      isRegionUnlocked('SOUTHERN_AFRICA') ? 'OPEN' : `${state.dex.length}/80`
    } | OCEAN: ${
      isRegionUnlocked('OCEANIA') ? 'OPEN' : `${state.dex.length}/90`
    } | S.AM: ${
      isRegionUnlocked('SOUTH_AMERICA') ? 'OPEN' : `${state.dex.length}/100`
    } | ANTARCTICA: ${
      isRegionUnlocked('ANTARCTICA') ? 'OPEN' : `${state.dex.length}/110`
    }`;
  }

  const tabHab  = document.getElementById('tabHabitatMapBtn');
  const tabAsia = document.getElementById('tabEastAsiaMapBtn');
  const tabEuro = document.getElementById('tabWestEuropeMapBtn');
  const tabAmer = document.getElementById('tabNorthAmericaMapBtn');
  const tabAfri = document.getElementById('tabSouthernAfricaMapBtn');
  const tabOcea = document.getElementById('tabOceaniaMapBtn');
  const tabSAm  = document.getElementById('tabSouthAmericaMapBtn');
  const tabAnt  = document.getElementById('tabAntarcticaMapBtn');
  const startTab = getRegionOfMapId(state.currentMapId);

  if (tabHab)  tabHab.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('HABITAT', mapModal); };
  if (tabAsia) tabAsia.onclick = () => { sfx.blip(); renderGrandMapGridRegion('EAST_ASIA', mapModal); };
  if (tabEuro) tabEuro.onclick = () => { sfx.blip(); renderGrandMapGridRegion('WEST_EUROPE', mapModal); };
  if (tabAmer) tabAmer.onclick = () => { sfx.blip(); renderGrandMapGridRegion('NORTH_AMERICA', mapModal); };
  if (tabAfri) tabAfri.onclick = () => { sfx.blip(); renderGrandMapGridRegion('SOUTHERN_AFRICA', mapModal); };
  if (tabOcea) tabOcea.onclick = () => { sfx.blip(); renderGrandMapGridRegion('OCEANIA', mapModal); };
  if (tabSAm)  tabSAm.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('SOUTH_AMERICA', mapModal); };
  if (tabAnt)  tabAnt.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('ANTARCTICA', mapModal); };

  renderGrandMapGridRegion(startTab, mapModal);

  mapModal.classList.remove('hidden');
  mapModal.classList.add('flex');
}
