/********************************************************************
 * weather.js
 * Unified Regional Weather, Biome & Battle Weather System
 * - Map Biome Classification (77 Habitat Biomes & Antarctic Overrides)
 * - 20% Special Weather Roll & 8-Bit 16x16 Weather Logos (Zero Emojis)
 * - Overworld Canvas Particle, Rounded Fog & Tint Animations
 * - Location Name + 8-Bit Weather Logo Banner (Fades Left after 5s)
 * - Battle Weather Tones, Particle Overlay & Type Power Modifiers
 ********************************************************************/

const SPECIAL_WEATHER_CHANCE = 0.2; // 1/5 (20%) chance

const WEATHER_META = {
  NORMAL: {
    label: 'NORMAL',
    accent: '#94a3b8',
    palette: { s: '#7dd3fc', c: '#f8fafc', l: '#e2e8f0', y: '#fde047' },
    grid: [
      "................",
      ".........yy.....",
      "........yyyy....",
      "........yyyy....",
      ".....ccccyy.....",
      "...ccccccccc....",
      "..ccccccccccc...",
      ".ccccccccccccc..",
      ".cclllllllllcc..",
      "..lllllllllll...",
      "................",
      "...ssss..ssss...",
      "......ssss......",
      "................",
      "................",
      "................"
    ]
  },
  SUNNY: {
    label: 'SUNNY',
    accent: '#f59e0b',
    palette: { y: '#facc15', o: '#f97316', w: '#fef08a' },
    grid: [
      ".......yy.......",
      "..y....yy....y..",
      "...y........y...",
      ".....yyyyyy.....",
      "....yywwwwyy....",
      "...yywwwwwwyy...",
      ".y.ywwyyyywwy.y.",
      "yy.ywwyyyywwy.yy",
      "...ywwyyyywwy...",
      "....yywwwwyy....",
      ".....yyyyyy.....",
      "...o........o...",
      "..o....oo....o..",
      ".......oo.......",
      "................",
      "................"
    ]
  },
  SANDSTORM: {
    label: 'SANDSTORM',
    accent: '#d97706',
    palette: { s: '#fbbf24', d: '#b45309', l: '#fde68a' },
    grid: [
      "................",
      "....llllllll....",
      "..llssssssssll..",
      ".lssddddddddssl.",
      "..dd........dd..",
      "....ssssssss....",
      "..ssllllllllss..",
      ".sll........dds.",
      "....dddddddd....",
      "..ddssssssssdd..",
      ".dss........lld.",
      "....llllllll....",
      "......ssss......",
      "................",
      "................",
      "................"
    ]
  },
  RAINY: {
    label: 'RAINY',
    accent: '#0284c7',
    palette: { c: '#cbd5e1', g: '#64748b', b: '#38bdf8', d: '#0284c7' },
    grid: [
      "................",
      ".....cccccc.....",
      "...cccccccccc...",
      "..cccccccccccc..",
      "..ccggggggggcc..",
      "...gggggggggg...",
      "................",
      "...b....b....b..",
      "..bd...bd...bd..",
      "..d....d....d...",
      ".....b....b.....",
      "....bd...bd.....",
      "....d....d......",
      "..b....b....b...",
      ".bd...bd...bd...",
      "................"
    ]
  },
  SNOWY: {
    label: 'SNOWY',
    accent: '#38bdf8',
    palette: { w: '#ffffff', c: '#bae6fd', b: '#38bdf8' },
    grid: [
      ".......ww.......",
      "......cwwc......",
      "..w....ww....w..",
      "...w..cwwc..w...",
      "....w..ww..w....",
      "..c..wwwwww..c..",
      ".cwwwwbbbbwwwwc.",
      "wwwwwwbbbbwwwwww",
      ".cwwwwbbbbwwwwc.",
      "..c..wwwwww..c..",
      "....w..ww..w....",
      "...w..cwwc..w...",
      "..w....ww....w..",
      "......cwwc......",
      ".......ww.......",
      "................"
    ]
  },
  THUNDERSTORM_ELECTRIC: {
    label: 'THUNDERSTORM',
    accent: '#eab308',
    palette: { g: '#475569', d: '#1e293b', y: '#facc15', w: '#fef9c3' },
    grid: [
      ".....gggggg.....",
      "...gggggggggg...",
      "..ggddddddddgg..",
      "..dddddddddddd..",
      "......yyyy......",
      ".....yywwy......",
      "....yywwy.......",
      "...yyyyyyyyy....",
      ".......yywwy....",
      "......yywwy.....",
      ".....yywwy......",
      "....yywwy.......",
      "...yyyyy........",
      "..yyy...........",
      "................",
      "................"
    ]
  },
  CLEAR_SKY_GRASSY: {
    label: 'GRASSY TERRAIN',
    accent: '#22c55e',
    palette: { g: '#22c55e', d: '#15803d', l: '#86efac', y: '#fef08a' },
    grid: [
      ".........y......",
      "........yyy.....",
      ".........y......",
      "......gggggg....",
      "....ggllllgggg..",
      "...ggllggggddgg.",
      "..gglgggggdddg..",
      "..ggggggddddgg..",
      "..ggggdddddgg...",
      "...ggddddggg....",
      "...ddgggg.......",
      "..dd............",
      ".dd....y........",
      "......yyy.......",
      ".......y........",
      "................"
    ]
  },
  CLOUDY_PSYCHIC: {
    label: 'PSYCHIC TERRAIN',
    accent: '#ec4899',
    palette: { p: '#c084fc', m: '#ec4899', w: '#fdf4ff', d: '#7e22ce' },
    grid: [
      "................",
      ".....pppppp.....",
      "...ppmmmmmmpp...",
      "..pmmwwwwwwmmp..",
      ".pmwwppppppwwmp.",
      ".pmwppddddppwmp.",
      ".pmwpddwwddpwmp.",
      ".pmwpddwwddpwmp.",
      ".pmwppddddppwmp.",
      ".pmwwppppppwwmp.",
      "..pmmwwwwwwmmp..",
      "...ppmmmmmmpp...",
      ".....pppppp.....",
      "................",
      "................",
      "................"
    ]
  },
  FOGGY_MISTY: {
    label: 'MISTY TERRAIN',
    accent: '#a855f7',
    palette: { w: '#f8fafc', l: '#e9d5ff', p: '#c084fc', m: '#f472b6' },
    grid: [
      "................",
      "....wwwwwwww....",
      "..wwllllllllww..",
      "................",
      ".llllllllllllll.",
      "...pppppppppp...",
      "................",
      "....mmmmmmmm....",
      "..mmwwwwwwwwmm..",
      "................",
      ".pppppppppppppp.",
      "...llllllllll...",
      "................",
      ".....wwwwww.....",
      "................",
      "................"
    ]
  }
};

let _locationBannerHideTimer = null;
let _lastBannerMapId = null;

function getMapBiomeType(mapObj) {
  if (!mapObj) return 'NONE';
  const mapId = String(mapObj.id || (typeof state !== 'undefined' ? state.currentMapId : '') || '').toUpperCase();
  const region = String(mapObj.region || '').toUpperCase();
  const gridStr = Array.isArray(mapObj.rows) ? mapObj.rows.join('') : '';
  const isAntarctica = region === 'ANTARCTICA' ||
    (typeof ANTARCTICA_MAP_IDS !== 'undefined' && ANTARCTICA_MAP_IDS.has(mapId));

  if (mapId === 'VILLAGE') return 'NONE';

  // Specific Antarctic area overrides
  if (isAntarctica) {
    if (/EREBUS|VOLCANO/.test(mapId)) return 'SUNNY';
    if (/DRAKE/.test(mapId)) return 'RAINY';
    if (/WEDDELL/.test(mapId)) return 'FOGGY_MISTY';
    if (/VOSTOK/.test(mapId)) return 'CLOUDY_PSYCHIC';
    if (/MCMURDO|STATION|BASE/.test(mapId)) return 'THUNDERSTORM_ELECTRIC';
    return 'SNOWY'; // PARADISE_BAY, ROSS, and all other Antarctic maps
  }

  // Check all explicit map IDs first so tile fallbacks (like water W or sand ~) never override them
  if (/VOLCANO|CALDERA|VANUATU|SAVANNA|SPAIN|MEXICO|CUBA|JAMAICA|DOMINICAN_REPUBLIC|QATAR|YEMEN/.test(mapId)) return 'SUNNY';
  if (/DESERT|BADLANDS|NAMIBIA|AUSTRALIA|CHILE|MONGOLIA|SOUTH_AFRICA|JORDAN|SAUDI_ARABIA|UAE|KUWAIT/.test(mapId)) return 'SANDSTORM';
  if (/COAST|ABYSS|OCEAN|REEF|PORTUGAL|BAHAMAS|MOZAMBIQUE|ZAMBIA|TUVALU|SAMOA|FIJI|TONGA|SOLOMON|ECUADOR|URUGUAY|BAHRAIN/.test(mapId)) return 'RAINY';
  if (/CLIFF|TUNDRA|TAIGA|CANADA|LESOTHO|NEW_ZEALAND|BOLIVIA|ARGENTINA|FINLAND|SWEDEN|NORWAY/.test(mapId)) return 'SNOWY';
  if (/TOWN|ZONE|HONG_KONG|NORTH_KOREA|BELGIUM|GERMANY|USA|SOUTH_KOREA|MACAU|ESTONIA/.test(mapId)) return 'THUNDERSTORM_ELECTRIC';
  if (/FOREST|PINES|JUNGLE|WOODS|SWAMP|IRELAND|NETHERLANDS|BOTSWANA|ESWATINI|PARAGUAY|TAIWAN|UK|FRANCE|LITHUANIA/.test(mapId)) return 'CLEAR_SKY_GRASSY';
  if (/CAVE|SHRUBLAND|DISTRICT|PERU|HAITI/.test(mapId)) return 'CLOUDY_PSYCHIC';
  if (/MOUNTAIN|LAKE|GEYSER|CHINA|ZIMBABWE|JAPAN|OMAN/.test(mapId)) return 'FOGGY_MISTY';

  // Tile-based fallback only if no explicit map ID matched
  if (/[~]/.test(gridStr)) return 'SANDSTORM';
  if (/[W9]/.test(gridStr)) return 'RAINY';
  if (/I/.test(gridStr)) return 'SNOWY';
  if (/L/.test(gridStr)) return 'CLEAR_SKY_GRASSY';

  return 'NONE';
}

function getOverworldWeatherBiomeType(mapObj) {
  return getMapBiomeType(mapObj);
}
function rollSpecialWeatherForCurrentMap(mapObj) {
  if (typeof state === 'undefined') return null;
  if (!mapObj) {
    state.activeSpecialWeather = null;
    return null;
  }
  const biomeType = getOverworldWeatherBiomeType(mapObj);
  if (!biomeType || biomeType === 'NONE' || !WEATHER_META[biomeType]) {
    state.activeSpecialWeather = null;
  } else {
    state.activeSpecialWeather = (Math.random() < SPECIAL_WEATHER_CHANCE) ? biomeType : null;
  }
  showLocationBannerWithWeather(mapObj, state.activeSpecialWeather, true);
  return state.activeSpecialWeather;
}

function renderWeatherLogoCanvas(weatherKey, size = 18) {
  const key = (weatherKey && WEATHER_META[weatherKey]) ? weatherKey : 'NORMAL';
  const meta = WEATHER_META[key];
  if (!meta) return null;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  cvs.style.width = `${size}px`;
  cvs.style.height = `${size}px`;
  cvs.style.imageRendering = 'pixelated';
  cvs.style.display = 'inline-block';
  cvs.style.flexShrink = '0';

  const ctx = cvs.getContext('2d');
  const scale = size / 16;
  for (let r = 0; r < 16; r++) {
    const row = meta.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && meta.palette[ch]) {
        ctx.fillStyle = meta.palette[ch];
        ctx.fillRect(Math.floor(c * scale), Math.floor(r * scale), Math.ceil(scale), Math.ceil(scale));
      }
    }
  }
  return cvs;
}

function findExistingLocationLabelElement(areaName) {
  if (typeof document === 'undefined') return null;

  const knownIds = [
    'overworldAreaName',
    'overworldMapName',
    'overworldLocationName',
    'hudAreaName',
    'areaNameText',
    'mapNameText',
    'currentAreaName',
    'locationName'
  ];
  for (const id of knownIds) {
    const el = document.getElementById(id);
    if (el) return el;
  }

  if (!areaName) return null;
  const target = areaName.toLowerCase();
  const candidates = document.querySelectorAll('h1, h2, h3, span, div, p');
  for (const el of candidates) {
    if (el.id === 'overworldWeatherLogo' || el.closest('#worldMapModal') || el.closest('#overworldDexModal')) continue;
    const rawText = (el.textContent || '').replace(/\*/g, '').trim().toLowerCase();
    if (!rawText) continue;
    if (rawText === target || rawText === `${target} *` || (rawText.startsWith(target) && rawText.length <= target.length + 12)) {
      const childMatch = Array.from(el.children).some(ch => {
        const ct = (ch.textContent || '').replace(/\*/g, '').trim().toLowerCase();
        return ct === target || ct.startsWith(target);
      });
      if (!childMatch) return el;
    }
  }
  return null;
}

function getWholeLocationLabelContainer(labelEl) {
  if (!labelEl) return null;
  // Climb to the enclosing pill/badge/box container if it only wraps the location label
  let cur = labelEl;
  for (let i = 0; i < 2; i++) {
    const parent = cur.parentElement;
    if (!parent || parent === document.body || parent.id === 'overworldView') break;
    const tag = parent.tagName;
    if (tag === 'HEADER' || tag === 'MAIN' || tag === 'SECTION') break;
    // Stop if parent holds other HUD controls like buttons or inputs
    if (parent.querySelector('button, input, canvas:not(#overworldWeatherLogo)')) break;
    cur = parent;
  }
  return cur;
}

function showLocationBannerWithWeather(mapObj, weatherKey, forceResetTimer = false) {
  if (typeof document === 'undefined' || !mapObj) return;

  // Remove any previously injected extra banner if present
  const extraBanner = document.getElementById('overworldLocationBanner');
  if (extraBanner) extraBanner.remove();

  const areaName = (mapObj.name || mapObj.id || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const labelEl = findExistingLocationLabelElement(areaName);
  if (!labelEl) return;

  const wholeLabel = getWholeLocationLabelContainer(labelEl) || labelEl;

  // Remove any old weather logo before re-attaching
  const oldLogo = document.getElementById('overworldWeatherLogo');
  if (oldLogo) oldLogo.remove();

  // Always attach an 8-bit weather logo (special weather or NORMAL)
  const effectiveKey = (weatherKey && WEATHER_META[weatherKey]) ? weatherKey : 'NORMAL';
  const meta = WEATHER_META[effectiveKey];
  const logoCanvas = renderWeatherLogoCanvas(effectiveKey, 16);
  if (logoCanvas) {
    logoCanvas.id = 'overworldWeatherLogo';
    logoCanvas.title = meta ? meta.label : 'NORMAL';
    logoCanvas.style.marginLeft = '6px';
    logoCanvas.style.verticalAlign = 'middle';
    labelEl.appendChild(logoCanvas);
  }

  const mapKey = String(mapObj.id || areaName);
  const isNewMap = forceResetTimer || _lastBannerMapId !== mapKey;
  _lastBannerMapId = mapKey;

  if (isNewMap) {
    wholeLabel.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    wholeLabel.style.opacity = '1';
    wholeLabel.style.transform = 'translateX(0px)';
    wholeLabel.style.visibility = 'visible';

    if (_locationBannerHideTimer) {
      clearTimeout(_locationBannerHideTimer);
    }
    // Slide and fade the whole location label away to the left after 5 seconds
    _locationBannerHideTimer = setTimeout(() => {
      wholeLabel.style.opacity = '0';
      wholeLabel.style.transform = 'translateX(-120%)';
    }, 5000);
  }
}

// Keep the 8-bit weather logo attached after updateOverworldHUD() refreshes the existing location label
(function attachWeatherHudHook() {
  if (typeof window === 'undefined' || window._weatherHudHookInstalled) return;
  window._weatherHudHookInstalled = true;

  const install = () => {
    if (typeof window.updateOverworldHUD === 'function' && !window.updateOverworldHUD._weatherWrapped) {
      const origHud = window.updateOverworldHUD;
      const wrappedHud = function (...args) {
        const res = origHud.apply(this, args);
        if (typeof getCurrentMap === 'function' && typeof state !== 'undefined') {
          const mapObj = getCurrentMap();
          if (mapObj) {
            showLocationBannerWithWeather(mapObj, state.activeSpecialWeather || null, false);
          }
        }
        return res;
      };
      wrappedHud._weatherWrapped = true;
      window.updateOverworldHUD = wrappedHud;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
  window.addEventListener('load', install);
})();

function drawSpecialWeatherOverlayOnCanvas(ctx, animTick) {
  if (typeof state === 'undefined' || !state.activeSpecialWeather) return;
  const wType = state.activeSpecialWeather;
  const mapW = (typeof MAP_COLS !== 'undefined' && typeof TILE_SIZE !== 'undefined') ? (MAP_COLS * TILE_SIZE) : 896;
  const mapH = (typeof MAP_ROWS !== 'undefined' && typeof TILE_SIZE !== 'undefined') ? (MAP_ROWS * TILE_SIZE) : 640;

  ctx.save();
  // Reset any camera translation/zoom so the weather overlay covers 100% of the canvas edge-to-edge
  if (typeof ctx.setTransform === 'function' && ctx.canvas) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  const W = (ctx.canvas && ctx.canvas.width) ? ctx.canvas.width : mapW;
  const H = (ctx.canvas && ctx.canvas.height) ? ctx.canvas.height : mapH;

  if (wType === 'SUNNY') {
    const pulse = 0.12 + Math.sin(animTick / 450) * 0.04;
    ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) {
      const px = Math.floor(((i * 97 + animTick * 0.02) % W));
      const py = Math.floor(((i * 53 - animTick * 0.03) % H + H) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.75)' : 'rgba(251, 146, 60, 0.65)';
      ctx.fillRect(px, py, 3, 3);
    }
  } else if (wType === 'SANDSTORM') {
    ctx.fillStyle = 'rgba(180, 83, 9, 0.18)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 52; i++) {
      const speed = 0.28 + (i % 4) * 0.07;
      const px = Math.floor(((i * 67 + animTick * speed) % (W + 32)) - 16);
      const py = Math.floor(((i * 41 + Math.sin(animTick / 260 + i) * 14) % H + H) % H);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 230, 138, 0.7)' : 'rgba(217, 119, 6, 0.65)';
      ctx.fillRect(px, py, 6 + (i % 3) * 3, 2);
    }
  } else if (wType === 'RAINY') {
    ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.78)';
    for (let i = 0; i < 60; i++) {
      const px = Math.floor(((i * 59 - animTick * 0.12) % W + W) % W);
      const py = Math.floor(((i * 37 + animTick * 0.42) % H));
      ctx.fillRect(px, py, 2, 7);
    }
  } else if (wType === 'SNOWY') {
    ctx.fillStyle = 'rgba(186, 230, 253, 0.12)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 50; i++) {
      const drift = Math.sin(animTick / 420 + i) * 12;
      const px = Math.floor(((i * 71 + drift) % W + W) % W);
      const py = Math.floor(((i * 43 + animTick * 0.08) % H));
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(186, 230, 253, 0.85)';
      ctx.fillRect(px, py, 3, 3);
    }
  } else if (wType === 'THUNDERSTORM_ELECTRIC') {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.fillRect(0, 0, W, H);
    // Rain streaks
    ctx.fillStyle = 'rgba(147, 197, 253, 0.65)';
    for (let i = 0; i < 48; i++) {
      const px = Math.floor(((i * 61 - animTick * 0.18) % W + W) % W);
      const py = Math.floor(((i * 29 + animTick * 0.48) % H));
      ctx.fillRect(px, py, 2, 8);
    }
    // Electric terrain sparks
    for (let i = 0; i < 16; i++) {
      if (Math.floor(animTick / 120 + i) % 3 !== 0) continue;
      const px = Math.floor((i * 83 + animTick * 0.05) % W);
      const py = Math.floor((i * 57) % H);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(px, py, 4, 2);
      ctx.fillRect(px + 2, py + 2, 4, 2);
    }
    // Periodic brief lightning flash
    const flashPhase = animTick % 4200;
    if (flashPhase < 90 || (flashPhase > 150 && flashPhase < 210)) {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.32)';
      ctx.fillRect(0, 0, W, H);
    }
  } else if (wType === 'CLEAR_SKY_GRASSY') {
    ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 28; i++) {
      const sway = Math.sin(animTick / 360 + i) * 16;
      const px = Math.floor(((i * 79 + animTick * 0.05 + sway) % W + W) % W);
      const py = Math.floor(((i * 47 + animTick * 0.04) % H));
      ctx.fillStyle = i % 3 === 0 ? '#86efac' : (i % 3 === 1 ? '#22c55e' : '#fef08a');
      ctx.fillRect(px, py, 4, 2);
      ctx.fillRect(px + 1, py + 2, 2, 2);
    }
  } else if (wType === 'CLOUDY_PSYCHIC') {
    const pulse = 0.14 + Math.sin(animTick / 520) * 0.04;
    ctx.fillStyle = `rgba(192, 132, 252, ${pulse.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 24; i++) {
      const px = Math.floor(((i * 89 + Math.sin(animTick / 480 + i) * 18) % W + W) % W);
      const py = Math.floor(((i * 61 - animTick * 0.04) % H + H) % H);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(236, 72, 153, 0.72)' : 'rgba(243, 232, 255, 0.75)';
      ctx.fillRect(px, py, 4, 4);
    }
  } else if (wType === 'FOGGY_MISTY') {
    ctx.fillStyle = 'rgba(233, 213, 255, 0.16)';
    ctx.fillRect(0, 0, W, H);
    const drawRoundedFogWisp = (x, y, w, h, r) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
      ctx.fill();
    };
    for (let i = 0; i < 10; i++) {
      const wispW = 46 + (i % 3) * 14;
      const wispH = 10 + (i % 2) * 3;
      const speed = 0.022 + (i % 3) * 0.006;
      const span = W + wispW + 24;
      const wispX = Math.floor(((animTick * speed * (i % 2 === 0 ? 1 : -1) + i * 97) % span + span) % span - wispW - 12);
      const wispY = Math.floor(((i * (H / 10)) + 10 + Math.sin(animTick / 650 + i) * 3) % (H - wispH));
      ctx.fillStyle = i % 2 === 0 ? 'rgba(248, 250, 252, 0.28)' : 'rgba(216, 180, 254, 0.24)';
      drawRoundedFogWisp(wispX, wispY, wispW, wispH, Math.floor(wispH / 2));
    }
  }
  ctx.restore();
}

/********************************************************************
 * BATTLE WEATHER MODIFIERS, TONES & LIVE PARTICLE OVERLAY
 ********************************************************************/

function getBattleWeatherAttackMultiplier(atkType, weatherKey) {
  if (!weatherKey || !atkType) return 1.0;
  switch (weatherKey) {
    case 'SUNNY':
      if (atkType === 'FIRE') return 1.5;
      if (atkType === 'WATER') return 0.5;
      return 1.0;
    case 'RAINY':
      if (atkType === 'WATER') return 1.5;
      if (atkType === 'FIRE') return 0.5;
      return 1.0;
    case 'SNOWY':
      if (atkType === 'ICE') return 1.3;
      return 1.0;
    case 'SANDSTORM':
      if (atkType === 'ROCK' || atkType === 'GROUND' || atkType === 'STEEL') return 1.3;
      return 1.0;
    case 'THUNDERSTORM_ELECTRIC':
      if (atkType === 'ELECTRIC') return 1.3;
      return 1.0;
    case 'CLEAR_SKY_GRASSY':
      if (atkType === 'GRASS') return 1.3;
      return 1.0;
    case 'CLOUDY_PSYCHIC':
      if (atkType === 'PSYCHIC') return 1.3;
      return 1.0;
    case 'FOGGY_MISTY':
      if (atkType === 'FAIRY') return 1.3;
      if (atkType === 'DRAGON') return 0.5;
      return 1.0;
    default:
      return 1.0;
  }
}

function getBattleWeatherDefenseMultiplier(defType, weatherKey) {
  if (!weatherKey || !defType) return 1.0;
  if (weatherKey === 'SNOWY' && defType === 'ICE') return 0.75;
  if (weatherKey === 'SANDSTORM' && defType === 'ROCK') return 0.85;
  return 1.0;
}

const GRASSY_TERRAIN_HEAL_FRACTION = 1 / 16; // Restores 1/16 max HP per turn to grounded Pokemon

function isGroundedForTerrain(mon) {
  if (!mon) return false;
  const effectiveType = String(mon.transformedType || mon.type || '').toUpperCase();
  return effectiveType !== 'FLYING';
}

function getGrassyTerrainHealAmount(mon) {
  if (!mon || mon.hp <= 0 || mon.hp >= mon.maxHp) return 0;
  if (!isGroundedForTerrain(mon)) return 0;
  return Math.max(1, Math.round((mon.maxHp || 100) * GRASSY_TERRAIN_HEAL_FRACTION));
}

function applyBattleWeatherEndOfTurnEffects(onComplete) {
  const finish = () => {
    if (typeof onComplete === 'function') onComplete();
  };

  if (typeof state === 'undefined' || !state || state.screen !== 'BATTLE') {
    finish();
    return;
  }

  if (state.activeSpecialWeather !== 'CLEAR_SKY_GRASSY') {
    finish();
    return;
  }

  const player = (typeof getActivePlayer === 'function') ? getActivePlayer() : null;
  const enemy = state.enemy;
  if (!player || !enemy || player.hp <= 0 || enemy.hp <= 0 || state.enemyCaughtInBattle) {
    finish();
    return;
  }

  const playerHeal = getGrassyTerrainHealAmount(player);
  const enemyHeal = getGrassyTerrainHealAmount(enemy);

  if (playerHeal <= 0 && enemyHeal <= 0) {
    finish();
    return;
  }

  if (playerHeal > 0) {
    player.hp = Math.min(player.maxHp, player.hp + playerHeal);
    if (typeof spawnFloatingText === 'function') {
      spawnFloatingText('player', `+${playerHeal} HP (GRASSY)`, 'text-emerald-300');
    }
  }
  if (enemyHeal > 0) {
    enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemyHeal);
    if (typeof spawnFloatingText === 'function') {
      spawnFloatingText('enemy', `+${enemyHeal} HP (GRASSY)`, 'text-emerald-300');
    }
  }

  if (typeof sfx !== 'undefined' && typeof sfx.heal === 'function') {
    sfx.heal();
  }
  if (typeof syncAllUI === 'function') {
    syncAllUI();
  }

  if (typeof setDialogue === 'function') {
    let msg = '';
    if (playerHeal > 0 && enemyHeal > 0) {
      msg = `Grassy Terrain restored +${playerHeal} HP to ${player.name} and +${enemyHeal} HP to wild ${enemy.name}!`;
    } else if (playerHeal > 0) {
      msg = `Grassy Terrain restored +${playerHeal} HP to ${player.name}!`;
    } else {
      msg = `Grassy Terrain restored +${enemyHeal} HP to wild ${enemy.name}!`;
    }
    setDialogue(msg, 'GRASSY TERRAIN');
  }

  setTimeout(finish, 850);
}

function getActiveWeatherLabel(weatherKey) {
  if (!weatherKey) return '';
  if (typeof WEATHER_META !== 'undefined' && WEATHER_META[weatherKey] && WEATHER_META[weatherKey].label) {
    return WEATHER_META[weatherKey].label;
  }
  return String(weatherKey).replace(/_/g, ' ');
}

const BATTLE_WEATHER_TONES = {
  SUNNY: {
    overlay: 'linear-gradient(180deg, rgba(251, 191, 36, 0.28) 0%, rgba(249, 115, 22, 0.16) 100%)',
    filter: 'saturate(1.22) brightness(1.08) sepia(0.14)'
  },
  SANDSTORM: {
    overlay: 'linear-gradient(180deg, rgba(180, 83, 9, 0.34) 0%, rgba(217, 119, 6, 0.24) 100%)',
    filter: 'sepia(0.38) contrast(1.06) brightness(0.95)'
  },
  RAINY: {
    overlay: 'linear-gradient(180deg, rgba(15, 23, 42, 0.32) 0%, rgba(2, 132, 199, 0.24) 100%)',
    filter: 'saturate(0.85) brightness(0.88) hue-rotate(8deg)'
  },
  SNOWY: {
    overlay: 'linear-gradient(180deg, rgba(224, 242, 254, 0.30) 0%, rgba(125, 211, 252, 0.18) 100%)',
    filter: 'brightness(1.08) saturate(0.82) contrast(0.96)'
  },
  THUNDERSTORM_ELECTRIC: {
    overlay: 'linear-gradient(180deg, rgba(15, 23, 42, 0.48) 0%, rgba(30, 58, 138, 0.28) 100%)',
    filter: 'brightness(0.78) contrast(1.16) saturate(1.1)'
  },
  CLEAR_SKY_GRASSY: {
    overlay: 'linear-gradient(180deg, rgba(34, 197, 94, 0.18) 0%, rgba(16, 185, 129, 0.14) 100%)',
    filter: 'saturate(1.2) brightness(1.04)'
  },
  CLOUDY_PSYCHIC: {
    overlay: 'linear-gradient(180deg, rgba(168, 85, 247, 0.28) 0%, rgba(236, 72, 153, 0.20) 100%)',
    filter: 'saturate(1.15) hue-rotate(-10deg) brightness(0.96)'
  },
  FOGGY_MISTY: {
    overlay: 'linear-gradient(180deg, rgba(243, 232, 255, 0.34) 0%, rgba(192, 132, 252, 0.22) 100%)',
    filter: 'contrast(0.88) brightness(1.06) saturate(0.88)'
  }
};

let _battleWeatherRafId = null;

function getBattleArenaContainer() {
  const enemyWrap = document.getElementById('enemySpriteWrapper');
  const playerWrap = document.getElementById('playerSpriteWrapper');
  if (!enemyWrap) return null;

  let cur = enemyWrap.parentElement;
  while (cur && cur !== document.body) {
    if (!playerWrap || cur.contains(playerWrap)) {
      return cur;
    }
    cur = cur.parentElement;
  }
  return enemyWrap.parentElement;
}

function applyBattleWeatherTone(weatherKey) {
  const arena = getBattleArenaContainer();
  if (!arena) return;

  if (getComputedStyle(arena).position === 'static') {
    arena.style.position = 'relative';
  }

  let toneEl = document.getElementById('battleWeatherToneOverlay');
  const tone = weatherKey ? BATTLE_WEATHER_TONES[weatherKey] : null;

  if (!tone) {
    arena.style.filter = '';
    if (toneEl) toneEl.classList.add('hidden');
    return;
  }

  arena.style.transition = 'filter 0.45s ease';
  arena.style.filter = tone.filter;

  if (!toneEl) {
    toneEl = document.createElement('div');
    toneEl.id = 'battleWeatherToneOverlay';
    toneEl.style.position = 'absolute';
    toneEl.style.inset = '0';
    toneEl.style.pointerEvents = 'none';
    toneEl.style.zIndex = '5';
    toneEl.style.transition = 'background 0.45s ease, opacity 0.45s ease';
    arena.insertBefore(toneEl, arena.firstChild);
  } else if (toneEl.parentElement !== arena) {
    arena.insertBefore(toneEl, arena.firstChild);
  }

  toneEl.style.background = tone.overlay;
  toneEl.classList.remove('hidden');
}

function stopBattleWeatherAnimation() {
  if (_battleWeatherRafId !== null) {
    cancelAnimationFrame(_battleWeatherRafId);
    _battleWeatherRafId = null;
  }
  const cvs = document.getElementById('battleWeatherCanvas');
  if (cvs) {
    cvs.classList.add('hidden');
    const ctx = cvs.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, cvs.width, cvs.height);
  }
}

function startBattleWeatherAnimation() {
  const weatherKey = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
  if (!weatherKey || typeof drawSpecialWeatherOverlayOnCanvas !== 'function') {
    stopBattleWeatherAnimation();
    return;
  }

  const arena = getBattleArenaContainer();
  if (!arena) return;

  if (getComputedStyle(arena).position === 'static') {
    arena.style.position = 'relative';
  }

  let cvs = document.getElementById('battleWeatherCanvas');
  if (!cvs) {
    cvs = document.createElement('canvas');
    cvs.id = 'battleWeatherCanvas';
    cvs.style.position = 'absolute';
    cvs.style.inset = '0';
    cvs.style.width = '100%';
    cvs.style.height = '100%';
    cvs.style.pointerEvents = 'none';
    cvs.style.zIndex = '25';
    cvs.style.imageRendering = 'pixelated';
    arena.appendChild(cvs);
  } else if (cvs.parentElement !== arena) {
    arena.appendChild(cvs);
  }

  cvs.classList.remove('hidden');

  if (_battleWeatherRafId !== null) return;

  const renderLoop = (ts) => {
    const activeW = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
    const isHidden = !arena.offsetParent || arena.clientWidth === 0 || arena.clientHeight === 0;
    if (!activeW || isHidden) {
      stopBattleWeatherAnimation();
      return;
    }

    const targetW = Math.max(1, Math.floor(arena.clientWidth));
    const targetH = Math.max(1, Math.floor(arena.clientHeight));
    if (cvs.width !== targetW || cvs.height !== targetH) {
      cvs.width = targetW;
      cvs.height = targetH;
    }

    const ctx = cvs.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      drawSpecialWeatherOverlayOnCanvas(ctx, ts);
    }

    _battleWeatherRafId = requestAnimationFrame(renderLoop);
  };

  _battleWeatherRafId = requestAnimationFrame(renderLoop);
}

function syncBattleWeatherUI() {
  const weatherKey = (typeof state !== 'undefined' && state) ? state.activeSpecialWeather : null;
  const hintBadge = document.getElementById('battleHintBadge');
  let weatherBadge = document.getElementById('battleWeatherBadge');

  applyBattleWeatherTone(weatherKey);

  if (!weatherKey) {
    if (weatherBadge) weatherBadge.classList.add('hidden');
    stopBattleWeatherAnimation();
    return;
  }

  if (!weatherBadge && hintBadge && hintBadge.parentElement) {
    weatherBadge = document.createElement('span');
    weatherBadge.id = 'battleWeatherBadge';
    weatherBadge.className = 'inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-900 border border-amber-400 text-[8px] sm:text-[9px] text-amber-200 font-bold ml-1.5';
    hintBadge.parentElement.appendChild(weatherBadge);
  }

  if (weatherBadge) {
    weatherBadge.classList.remove('hidden');
    const meta = (typeof WEATHER_META !== 'undefined' && WEATHER_META[weatherKey]) ? WEATHER_META[weatherKey] : null;
    if (meta && meta.accent) {
      weatherBadge.style.borderColor = meta.accent;
    }
    weatherBadge.innerHTML = '';
    const txt = document.createElement('span');
    txt.textContent = getActiveWeatherLabel(weatherKey);
    weatherBadge.appendChild(txt);
    if (typeof renderWeatherLogoCanvas === 'function') {
      const icon = renderWeatherLogoCanvas(weatherKey, 14);
      if (icon) weatherBadge.appendChild(icon);
    }
  }

  startBattleWeatherAnimation();
}