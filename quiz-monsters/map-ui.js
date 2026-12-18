/********************************************************************
 * map-ui.js
 * Module 3/5: Grand Region Map Thumbnails & Modal (10 Regions),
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
      else if (ch === '0') color = '#166534';
      else if (ch === '9') color = '#38bdf8';
      else if (ch === '*') color = '#f97316';
      else if (ch === '!') color = '#fef08a';
      else if (ch === '#') color = '#ec4899';
      else if (ch === '@' || ch === '&') color = '#a855f7';
      else if (ch === '$' || ch === '^') color = '#6366f1';
      else if (ch === '%' || ch === ')' || ch === '<') color = '#f8fafc';
      else if (ch === '?' || ch === '+' || ch === ':') color = '#f59e0b';
      else if (ch === '(') color = '#dc2626';
      else if (ch === '-' || ch === '{' || ch === '>' || ch === ']' || ch === '|') color = '#38bdf8';
      else if (ch === '_' || ch === ',' || ch === '=' || ch === '[' || ch === '}' || ch === ';') color = '#94a3b8';
      else if (ch === '/') color = '#facc15';
      else if (ch === 'H' || ch === 'D' || ch === 'Y' || ch === 'X' || ch === 'u' || ch === 'b') color = '#f43f5e';
      else if (ch === 'J' || ch === 'O' || ch === 'n' || ch === 'q') color = '#f472b6';
      else if (ch === 'g' || ch === 'c' || ch === 'w' || ch === 'o') color = '#f8fafc';
      else if (ch === 'k' || ch === 'm' || ch === 'a' || ch === 't' || ch === 'y') color = '#b45309';
      else if (ch === '¤' || ch === '«' || ch === 'ö') color = '#e11d48';
      else if (ch === '§' || ch === '¥' || ch === 'ø') color = '#38bdf8';
      else if (ch === '£' || ch === '»' || ch === 'ā' || ch === 'ž') color = '#f59e0b';
      else if (ch === '¢' || ch === 'ä' || ch === 'õ') color = '#f8fafc';
      else if (ch === 'æ' || ch === 'å') color = '#92400e';
      else if (ch === 'T' || ch === 'C' || ch === 'j' || ch === 'l' || ch === 'p' || ch === '¶') color = th.treeTop || th.tree || '#14532d';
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

const MILESTONE_STORAGE_KEY = 'quizMonsters_unlockedMilestones_v1';
const DITTO_CUTSCENE_SEEN_KEY = 'quizMonsters_ditto40Seen_v1';
let _dittoCutsceneShownThisSession = false;

function readPersistedMilestones() {
  try {
    const raw = localStorage.getItem(MILESTONE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) || {}) : {};
  } catch (e) {
    return {};
  }
}

function hasSeenMilestone(key) {
  if (state && state.unlockedMilestones && state.unlockedMilestones[key]) return true;
  if (key === 'ditto40') {
    try {
      if (localStorage.getItem(DITTO_CUTSCENE_SEEN_KEY) === '1') return true;
    } catch (e) {}
  }
  const saved = readPersistedMilestones();
  return Boolean(saved[key]);
}

function markMilestoneSeen(key) {
  if (!state.unlockedMilestones) {
    state.unlockedMilestones = {
      map20: false, fly30: false, ditto40: false, portal50: false, portal60: false,
      portal70: false, portal80: false, portal90: false, portal100: false, portal110: false,
      portal120: false, portal130: false
    };
  }
  state.unlockedMilestones[key] = true;
  try {
    const saved = readPersistedMilestones();
    saved[key] = true;
    localStorage.setItem(MILESTONE_STORAGE_KEY, JSON.stringify(saved));
    if (key === 'ditto40') {
      localStorage.setItem(DITTO_CUTSCENE_SEEN_KEY, '1');
    }
  } catch (e) {}
  if (typeof saveGameProgress === 'function') saveGameProgress();
}

function launchDittoUnlockCutscene() {
  if (_dittoCutsceneShownThisSession) return;
  _dittoCutsceneShownThisSession = true;
  markMilestoneSeen('ditto40');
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

const _milestoneCutsceneShownThisSession = new Set();

const CUTSCENE_FALLBACK_TRAINER_GRID = [
  '.....rrrrrr.....',
  '....rrrrrrrr....',
  '....rrwwwwrr....',
  '....ssssssss....',
  '...ssks..skss...',
  '...ssssssssss...',
  '....ssppppss....',
  '...bbbbbbbbbb...',
  '..bbbyyyyyybbb..',
  '..bbbbbbbbbbbb..',
  '..ssbbbbbbbbss..',
  '....dddddddd....',
  '....ddd..ddd....',
  '....ddd..ddd....',
  '...kkkk..kkkk...',
  '................'
];

const CUTSCENE_FALLBACK_TRAINER_PALETTE = {
  r: '#dc2626', w: '#f8fafc', s: '#fed7aa', k: '#0f172a',
  p: '#f472b6', b: '#2563eb', y: '#facc15', d: '#1e293b'
};

const CUTSCENE_FALLBACK_GUIDE_PALETTE = {
  r: '#059669', w: '#fef08a', s: '#fed7aa', k: '#0f172a',
  p: '#f472b6', b: '#f8fafc', y: '#38bdf8', d: '#334155'
};

function getCutsceneMonsterArt(id) {
  const clean = String(id || 'pikachu').toLowerCase();
  if (typeof getMonsterPixelData === 'function') {
    const d = getMonsterPixelData(clean);
    if (d && d.grid && d.palette) return d;
  }
  if (typeof state !== 'undefined' && state.customSprites && state.customSprites[clean]) {
    return state.customSprites[clean];
  }
  if (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[clean]) {
    return MONSTER_PIXELS[clean];
  }
  if (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[clean]) {
    return DEFAULT_MONSTER_PIXELS[clean];
  }
  return null;
}

function getCutsceneObstacleArt(obsKey) {
  const key = String(obsKey || 'T');
  if (typeof OBSTACLE_DEFS !== 'undefined' && OBSTACLE_DEFS[key] && OBSTACLE_DEFS[key].grid) {
    return OBSTACLE_DEFS[key];
  }
  if (typeof DEFAULT_OBSTACLE_DEFS !== 'undefined' && DEFAULT_OBSTACLE_DEFS[key] && DEFAULT_OBSTACLE_DEFS[key].grid) {
    return DEFAULT_OBSTACLE_DEFS[key];
  }
  return null;
}

function getCutsceneCharacterArt(charKey) {
  const k = String(charKey || 'player');
  if (typeof CHARACTER_SPRITES !== 'undefined' && CHARACTER_SPRITES) {
    const cand = CHARACTER_SPRITES[k] || CHARACTER_SPRITES[k.toLowerCase()] || CHARACTER_SPRITES.player;
    if (cand && cand.grid && cand.palette) return cand;
    if (cand && cand.down && cand.down.grid && cand.down.palette) return cand.down;
  }
  if (k === 'player' && typeof PLAYER_SPRITE !== 'undefined' && PLAYER_SPRITE && PLAYER_SPRITE.grid) {
    return PLAYER_SPRITE;
  }
  return {
    grid: CUTSCENE_FALLBACK_TRAINER_GRID,
    palette: k === 'guide' ? CUTSCENE_FALLBACK_GUIDE_PALETTE : CUTSCENE_FALLBACK_TRAINER_PALETTE
  };
}

function drawCutsceneSprite(ctx, art, x, y, size, flipX = false, fallbackColor = '#94a3b8') {
  if (art && art.grid && art.palette && typeof drawBitmap16 === 'function') {
    drawBitmap16(ctx, art.grid, art.palette, x, y, size, flipX);
    return;
  }
  ctx.fillStyle = fallbackColor;
  ctx.fillRect(x + 4, y + 4, size - 8, size - 8);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 9, y + 10, 3, 3);
  ctx.fillRect(x + size - 12, y + 10, 3, 3);
}

function launchMilestoneCutscene(config) {
  if (!config || !config.key) return;
  if (_milestoneCutsceneShownThisSession.has(config.key)) return;
  _milestoneCutsceneShownThisSession.add(config.key);
  markMilestoneSeen(config.key);

  state.busy = true;
  state.keysHeld = {};

  let modal = document.getElementById('milestoneCutsceneModal');
  if (modal) modal.remove();

  const accentBorder = config.borderClass || 'border-amber-400';
  const accentBadge = config.badgeClass || 'bg-amber-400 text-slate-950';
  const accentBtn = config.btnClass || 'bg-emerald-600 hover:bg-emerald-500';

  modal = document.createElement('div');
  modal.id = 'milestoneCutsceneModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-3';
  modal.innerHTML = `
    <div class="w-full max-w-lg retro-box p-3 sm:p-4 flex flex-col gap-3 border-4 ${accentBorder} shadow-2xl bg-slate-900 text-white">
      <div class="flex items-center justify-between gap-2">
        <span class="${accentBadge} text-[8px] sm:text-[9px] px-2.5 py-1 rounded border-2 border-slate-950 font-bold">
          ${config.badgeText}
        </span>
        <button id="skipMilestoneCutsceneBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-slate-200 text-[8px] px-2.5 py-1 font-bold">
          SKIP
        </button>
      </div>
      <div class="relative w-full rounded border-4 border-slate-950 overflow-hidden bg-slate-950">
        <div class="h-3 bg-black w-full"></div>
        <canvas id="milestoneCutsceneCanvas" width="320" height="144" class="w-full block" style="image-rendering: pixelated;"></canvas>
        <div class="h-3 bg-black w-full"></div>
      </div>
      <div class="bg-slate-950 border-2 border-slate-700 rounded p-2.5 min-h-[60px] flex flex-col justify-center">
        <div id="milestoneCutsceneSpeaker" class="text-[8px] text-amber-300 font-bold tracking-wider mb-1">${config.title}</div>
        <p id="milestoneCutsceneCaption" class="text-[10px] sm:text-xs text-slate-100 leading-relaxed"></p>
      </div>
      <div class="flex justify-center">
        <button id="closeMilestoneCutsceneBtn" type="button" disabled class="pixel-btn ${accentBtn} disabled:opacity-45 disabled:cursor-not-allowed text-white text-[9px] sm:text-[10px] font-bold px-5 py-2">
          WATCHING CUTSCENE...
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const cvs = document.getElementById('milestoneCutsceneCanvas');
  const ctx = cvs.getContext('2d');
  const speakerEl = document.getElementById('milestoneCutsceneSpeaker');
  const captionEl = document.getElementById('milestoneCutsceneCaption');
  const closeBtn = document.getElementById('closeMilestoneCutsceneBtn');
  const skipBtn = document.getElementById('skipMilestoneCutsceneBtn');

  const partner = (typeof getActivePlayer === 'function') ? getActivePlayer() : null;
  const partnerId = partner ? partner.id.toLowerCase() : 'pikachu';
  const partnerArt = getCutsceneMonsterArt(partnerId);
  const featuredArt = getCutsceneMonsterArt(config.pokemonId || 'pikachu');
  const playerArt = getCutsceneCharacterArt('player');
  const guideArt = getCutsceneCharacterArt(config.npcChar || 'guide');
  const obstacleArts = (config.obstacles || ['T', 'R', 'T', 'R']).map(k => getCutsceneObstacleArt(k));

  let rafId = null;
  const startTime = performance.now();
  const flags = {};

  const finishCutscene = () => {
    if (rafId) cancelAnimationFrame(rafId);
    if (typeof sfx !== 'undefined') sfx.blip();
    modal.remove();
    state.busy = false;
    if (typeof updateOverworldHUD === 'function') updateOverworldHUD();
    if (typeof setOverworldDialogue === 'function') {
      setOverworldDialogue(config.description, config.title, config.badgeText);
    }
  };

  closeBtn.addEventListener('click', finishCutscene);
  skipBtn.addEventListener('click', finishCutscene);

  const renderFrame = (now) => {
    const elapsed = now - startTime;

    // 1. Sky, ground & path backdrop
    ctx.fillStyle = config.skyColor || '#38bdf8';
    ctx.fillRect(0, 0, 320, 48);
    ctx.fillStyle = config.groundColor || '#4ade80';
    ctx.fillRect(0, 48, 320, 96);
    ctx.fillStyle = config.pathColor || '#d6b37c';
    ctx.fillRect(0, 84, 320, 36);

    // 2. Obstacle sprites arranged along the horizon
    const obsPositions = [18, 64, 226, 272];
    obsPositions.forEach((ox, idx) => {
      const oArt = obstacleArts[idx % obstacleArts.length];
      drawCutsceneSprite(ctx, oArt, ox, 34, 30, false, '#166534');
    });

    // Optional glowing portal / surfboard / map prop in center
    if (config.isPortal) {
      const pulse = 14 + Math.sin(elapsed / 140) * 3;
      ctx.fillStyle = 'rgba(168, 85, 247, 0.35)';
      ctx.beginPath();
      ctx.arc(160, 60, pulse + 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = config.portalColor || '#c084fc';
      ctx.beginPath();
      ctx.arc(160, 60, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(160, 60, Math.max(4, pulse * 0.45), 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Three animated story beats using character + Pokemon sprites
    const spriteSize = 32;
    const baseY = 82;

    if (elapsed < 2000) {
      if (!flags.b1) {
        flags.b1 = true;
        speakerEl.textContent = config.beat1Speaker || config.title;
        captionEl.textContent = config.beat1Text;
        if (typeof sfx !== 'undefined' && typeof sfx.npcChime === 'function') sfx.npcChime();
      }
      const t = Math.min(1, elapsed / 1800);
      const playerX = 24 + t * 72;
      const partnerX = playerX - 30;
      const hop = -Math.abs(Math.sin(t * Math.PI * 4)) * 6;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(playerX + 6, baseY + 28, 20, 4);
      ctx.fillRect(partnerX + 6, baseY + 28, 20, 4);
      ctx.fillRect(210, baseY + 28, 20, 4);

      drawCutsceneSprite(ctx, partnerArt, partnerX, baseY + hop, spriteSize, false, '#facc15');
      drawCutsceneSprite(ctx, playerArt, playerX, baseY + hop * 0.6, spriteSize, false, '#2563eb');
      drawCutsceneSprite(ctx, guideArt, 204, baseY, spriteSize, true, '#10b981');
    } else if (elapsed < 4200) {
      if (!flags.b2) {
        flags.b2 = true;
        speakerEl.textContent = config.beat2Speaker || config.title;
        captionEl.textContent = config.beat2Text;
        if (typeof sfx !== 'undefined' && typeof sfx.pokemonCry === 'function') {
          sfx.pokemonCry(config.pokemonId || 'pikachu');
        }
      }
      const local = elapsed - 2000;
      const t = Math.min(1, local / 1200);
      const featX = 320 - t * 158;
      const bob = Math.sin(elapsed / 140) * 5;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(72, baseY + 28, 20, 4);
      ctx.fillRect(102, baseY + 28, 20, 4);
      ctx.fillRect(featX + 6, baseY + 28, 20, 4);

      drawCutsceneSprite(ctx, partnerArt, 66, baseY, spriteSize, false, '#facc15');
      drawCutsceneSprite(ctx, playerArt, 96, baseY, spriteSize, false, '#2563eb');
      drawCutsceneSprite(ctx, featuredArt, featX, baseY - Math.abs(bob) - (config.flyMotion ? 16 : 0), spriteSize, true, '#a855f7');
    } else {
      if (!flags.b3) {
        flags.b3 = true;
        speakerEl.textContent = config.title;
        captionEl.textContent = config.description;
        if (typeof sfx !== 'undefined' && typeof sfx.grandVictoryFanfare === 'function') {
          sfx.grandVictoryFanfare();
        }
        closeBtn.disabled = false;
        closeBtn.textContent = 'AWESOME!';
      }
      const cheer = -Math.abs(Math.sin(elapsed / 180)) * 6;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.fillRect(62, baseY + 28, 20, 4);
      ctx.fillRect(102, baseY + 28, 20, 4);
      ctx.fillRect(156, baseY + 28, 20, 4);
      ctx.fillRect(204, baseY + 28, 20, 4);

      drawCutsceneSprite(ctx, partnerArt, 56, baseY + cheer, spriteSize, false, '#facc15');
      drawCutsceneSprite(ctx, playerArt, 96, baseY + cheer * 0.7, spriteSize, false, '#2563eb');
      drawCutsceneSprite(ctx, featuredArt, 150, baseY + cheer - (config.flyMotion ? 10 : 0), spriteSize, true, '#a855f7');
      drawCutsceneSprite(ctx, guideArt, 198, baseY, spriteSize, true, '#10b981');

      // Celebration sparkles
      for (let i = 0; i < 6; i++) {
        const phase = ((elapsed / 900) + i * 0.17) % 1;
        const sx = 64 + i * 38;
        const sy = 74 - phase * 42;
        ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#38bdf8';
        ctx.fillRect(sx, sy, 3, 3);
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  rafId = requestAnimationFrame(renderFrame);
}

const MILESTONE_CUTSCENE_CONFIGS = {
  map20: {
    key: 'map20',
    badgeText: '20 POKEMON MILESTONE CUTSCENE',
    title: 'GRAND REGION MAP UNLOCKED!',
    description: 'You can now open the Grand Region Map from the Overworld HUD to inspect all 25 Chroma Archipelago habitats and track your location!',
    beat1Speaker: 'BEIGE VILLAGE',
    beat1Text: 'After registering 20 Pokemon, a field scout brings you a freshly charted atlas!',
    beat2Speaker: 'CHROMA ARCHIPELAGO',
    beat2Text: 'Your partner celebrates as all 25 Chroma Archipelago habitats light up on the Grand Region Map!',
    pokemonId: 'pidgey',
    obstacles: ['T', 'C', 'T', 'C'],
    skyColor: '#38bdf8',
    groundColor: '#4ade80',
    pathColor: '#d6b37c',
    borderClass: 'border-indigo-400',
    badgeClass: 'bg-indigo-500 text-white'
  },
  fly30: {
    key: 'fly30',
    badgeText: '30 POKEMON MILESTONE CUTSCENE',
    title: 'FLY FAST-TRAVEL UNLOCKED!',
    description: 'You can now click any area on your Grand Region Map to Fly directly there, including detached/landlocked biomes like Granite Monolith!',
    beat1Speaker: 'SKY LOOKOUT',
    beat1Text: 'With 30 Pokemon in your Dex, a mighty gust sweeps across the treetops!',
    beat2Speaker: 'PIDGEOT SOARS IN!',
    beat2Text: 'Pidgeot swoops down to lend its wings — you can now Fly straight to any area on your Region Map!',
    pokemonId: 'pidgeot',
    flyMotion: true,
    obstacles: ['T', 'j', 'l', 'T'],
    skyColor: '#0284c7',
    groundColor: '#65a30d',
    pathColor: '#cbd5e1',
    borderClass: 'border-sky-400',
    badgeClass: 'bg-sky-400 text-slate-950'
  },
  portal50: {
    key: 'portal50',
    badgeText: '50 POKEMON MILESTONE CUTSCENE',
    title: 'EAST ASIA PORTAL UNLOCKED!',
    description: 'The 2x2 Dimensional Portal has opened in Beige Village! Warp to Ivory Metro, Gilded Casino, Vermilion Wall, Viridian Isle, Monster Island, Electric Plaza, Khaki Steppe, and Fly-only Granite Monolith!',
    beat1Speaker: 'BEIGE VILLAGE',
    beat1Text: 'At 50 Pokemon registered, the ancient stones in Beige Village begin to hum with energy!',
    beat2Speaker: 'EAST ASIA RIFT',
    beat2Text: 'A glowing Dimensional Portal opens toward East Asia as Farfetchd greets you from across the rift!',
    pokemonId: 'farfetchd',
    isPortal: true,
    portalColor: '#f43f5e',
    obstacles: ['H', 'T', 'H', 'T'],
    skyColor: '#fb7185',
    groundColor: '#15803d',
    pathColor: '#e2e8f0',
    borderClass: 'border-rose-400',
    badgeClass: 'bg-rose-500 text-white'
  },
  portal60: {
    key: 'portal60',
    badgeText: '60 POKEMON MILESTONE CUTSCENE',
    title: 'WEST EUROPE PORTAL UNLOCKED!',
    description: 'Your Dimensional Portal now links to West Europe! Explore Royal Wharf, Clover Causeway, Lavender Fields, Charcoal Glade, Saffron Sierra, Cerulean Harbor, Tangerine Polder, and Copper Square!',
    beat1Speaker: 'DIMENSIONAL PORTAL',
    beat1Text: 'Your 60-Pokemon milestone resonates through the portal, opening a brand-new European link!',
    beat2Speaker: 'WEST EUROPE LINK',
    beat2Text: 'Mr. Mime bows in welcome as Royal Wharf and Lavender Fields appear beyond the gateway!',
    pokemonId: 'mr_mime',
    isPortal: true,
    portalColor: '#10b981',
    obstacles: ['C', 'p', 'C', 'p'],
    skyColor: '#60a5fa',
    groundColor: '#059669',
    pathColor: '#d6d3d1',
    borderClass: 'border-emerald-400',
    badgeClass: 'bg-emerald-500 text-white'
  },
  portal70: {
    key: 'portal70',
    badgeText: '70 POKEMON MILESTONE CUTSCENE',
    title: 'NORTH AMERICA & SURF UNLOCKED!',
    description: 'You unlocked the North America Portal AND the SURF ability! Walk directly onto any Water (W) tile in any region to ride your surfboard across rivers, lakes, and seas!',
    beat1Speaker: 'COASTAL PORTAL',
    beat1Text: '70 Pokemon registered! Ocean waves shimmer around the Dimensional Portal!',
    beat2Speaker: 'SURF ABILITY MASTERED!',
    beat2Text: 'Lapras glides across the surf — you can now ride across Water tiles AND explore North America!',
    pokemonId: 'lapras',
    isPortal: true,
    portalColor: '#38bdf8',
    obstacles: ['9', 'T', '9', 'T'],
    skyColor: '#0ea5e9',
    groundColor: '#0369a1',
    pathColor: '#fde68a',
    borderClass: 'border-cyan-400',
    badgeClass: 'bg-cyan-400 text-slate-950'
  },
  portal80: {
    key: 'portal80',
    badgeText: '80 POKEMON MILESTONE CUTSCENE',
    title: 'SOUTHERN AFRICA PORTAL UNLOCKED!',
    description: 'Your Dimensional Portal now links to Southern Africa! Explore Terracotta Mesa, Cloudy Plateau, Olive Crag, Lapis Shoal, Basalt Ruins, Misty Falls, Aqua Delta, and Sienna Dunes!',
    beat1Speaker: 'SAVANNA HORIZON',
    beat1Text: 'With 80 Pokemon caught, warm golden winds pour through the Dimensional Portal!',
    beat2Speaker: 'SOUTHERN AFRICA LINK',
    beat2Text: 'Pyroar roars proudly as Terracotta Mesa and Misty Falls open for exploration!',
    pokemonId: 'pyroar',
    isPortal: true,
    portalColor: '#f59e0b',
    obstacles: ['k', 'm', 'k', 'm'],
    skyColor: '#fbbf24',
    groundColor: '#b45309',
    pathColor: '#fde68a',
    borderClass: 'border-amber-400',
    badgeClass: 'bg-amber-400 text-slate-950'
  },
  portal90: {
    key: 'portal90',
    badgeText: '90 POKEMON MILESTONE CUTSCENE',
    title: 'OCEANIA PORTAL UNLOCKED!',
    description: 'Your Dimensional Portal now links to Oceania! Surf across the Pacific borders between Cinnabar Outback, Mossy Fjord, Celadon Atoll, Beryl Lagoon, Orchid Valley, Midnight Trench, Ashen Caldera, and Malachite Strait!',
    beat1Speaker: 'PACIFIC ATOL',
    beat1Text: '90 Pokemon registered! A bright turquoise tide surges through the portal!',
    beat2Speaker: 'OCEANIA LINK',
    beat2Text: 'Kangaskhan bounds onto the outback shore — all 8 Oceania islands are now open to Surf!',
    pokemonId: 'kangaskhan',
    isPortal: true,
    portalColor: '#06b6d4',
    obstacles: ['0', '9', '0', '9'],
    skyColor: '#22d3ee',
    groundColor: '#0d9488',
    pathColor: '#fef08a',
    borderClass: 'border-teal-400',
    badgeClass: 'bg-teal-400 text-slate-950'
  },
  portal100: {
    key: 'portal100',
    badgeText: '100 POKEMON MILESTONE CUTSCENE',
    title: 'SOUTH AMERICA PORTAL UNLOCKED!',
    description: 'Your Dimensional Portal now links to South America! Explore Chartreuse Haven, Quartz Sanctuary, Alabaster Flats, Sage Wetlands, Starlight Basin, Glacial Pampas, and Pearl Estuary!',
    beat1Speaker: 'EMERALD CANOPY',
    beat1Text: '100 Pokemon registered! A dazzling rainbow mist unfurls across the portal!',
    beat2Speaker: 'SOUTH AMERICA LINK',
    beat2Text: 'Mew darts playfully through the canopy as South America opens its 7 vibrant biomes!',
    pokemonId: 'mew',
    flyMotion: true,
    isPortal: true,
    portalColor: '#ec4899',
    obstacles: ['j', 'l', 'j', 'l'],
    skyColor: '#34d399',
    groundColor: '#166534',
    pathColor: '#d9f99d',
    borderClass: 'border-emerald-400',
    badgeClass: 'bg-emerald-400 text-slate-950'
  },
  portal110: {
    key: 'portal110',
    badgeText: '110 POKEMON MILESTONE CUTSCENE',
    title: 'ANTARCTICA & ULTRA BEASTS UNLOCKED!',
    description: 'Your Dimensional Portal now links to Paradise Bay in Antarctica! Challenge overworld Ultra Beasts and Paradox Pokemon that respawn at random locations every time you enter an area!',
    beat1Speaker: 'PARADISE BAY',
    beat1Text: '110 Pokemon registered! An ultra wormhole tears open above the frozen Antarctic sea!',
    beat2Speaker: 'ULTRA BEASTS AWAKEN!',
    beat2Text: 'Nihilego drifts out of the wormhole — Antarctica and respawning Ultra Beasts & Paradox bosses await!',
    pokemonId: 'nihilego',
    flyMotion: true,
    isPortal: true,
    portalColor: '#818cf8',
    obstacles: ['%', ')', '%', ')'],
    skyColor: '#1e1b4b',
    groundColor: '#bae6fd',
    pathColor: '#f8fafc',
    borderClass: 'border-indigo-400',
    badgeClass: 'bg-indigo-500 text-white'
  },
  portal120: {
    key: 'portal120',
    badgeText: '120 POKEMON MILESTONE CUTSCENE',
    title: 'WEST ASIA PORTAL UNLOCKED!',
    description: 'Your Dimensional Portal now links to Champagne Spire (UAE) in West Asia! Explore Jordan, Kuwait, Bahrain, Saudi Arabia, Qatar, UAE, Yemen, and Oman!',
    beat1Speaker: 'DESERT HORIZON',
    beat1Text: '120 Pokemon registered! Golden desert winds swirl around the Dimensional Portal!',
    beat2Speaker: 'WEST ASIA LINK',
    beat2Text: 'Sigilyph glides out of the rift — all 8 Arabian Peninsula habitats are now open to explore!',
    pokemonId: 'sigilyph',
    flyMotion: true,
    isPortal: true,
    portalColor: '#f59e0b',
    obstacles: ['¤', '§', '£', '¶'],
    skyColor: '#d97706',
    groundColor: '#b45309',
    pathColor: '#fde68a',
    borderClass: 'border-amber-400',
    badgeClass: 'bg-amber-500 text-slate-950'
  },
  portal130: {
    key: 'portal130',
    badgeText: '130 POKEMON MILESTONE CUTSCENE',
    title: 'NORTH EUROPE & CHRISTMAS TREE UNLOCKED!',
    description: 'Your Dimensional Portal now links to Coral Pier (Denmark) in North Europe! Explore Iceland, Denmark, Norway, Sweden, Estonia, Latvia, Lithuania, and decorate the giant 4x4 Christmas Tree in Finland!',
    beat1Speaker: 'ARCTIC AURORA',
    beat1Text: '130 Pokemon registered! Shimmering Nordic auroras illuminate the Dimensional Portal!',
    beat2Speaker: 'NORTH EUROPE LINK',
    beat2Text: 'Delibird swoops in with festive cheer — all 8 Nordic & Baltic lands and Finland\'s Christmas Tree await!',
    pokemonId: 'delibird',
    flyMotion: true,
    isPortal: true,
    portalColor: '#38bdf8',
    obstacles: ['ø', 'æ', 'å', 'ä'],
    skyColor: '#0f172a',
    groundColor: '#bae6fd',
    pathColor: '#f8fafc',
    borderClass: 'border-sky-400',
    badgeClass: 'bg-sky-400 text-slate-950'
  }
};

function checkMilestoneUnlocks() {
  if (!state || !Array.isArray(state.dex)) return;
  if (!state.unlockedMilestones) {
    state.unlockedMilestones = {
      map20: false, fly30: false, ditto40: false, portal50: false, portal60: false,
      portal70: false, portal80: false, portal90: false, portal100: false, portal110: false,
      portal120: false, portal130: false
    };
  }

  // Sync any previously persisted milestone flags from localStorage so refresh never replays them
  const persisted = readPersistedMilestones();
  Object.keys(persisted).forEach(k => {
    if (persisted[k]) state.unlockedMilestones[k] = true;
  });
  try {
    if (localStorage.getItem(DITTO_CUTSCENE_SEEN_KEY) === '1') {
      state.unlockedMilestones.ditto40 = true;
    }
  } catch (e) {}

  const count = state.dex.length;

  if (count >= 20 && !hasSeenMilestone('map20')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.map20);
  } else if (count >= 30 && !hasSeenMilestone('fly30')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.fly30);
  } else if (count >= 40 && !hasSeenMilestone('ditto40')) {
    markMilestoneSeen('ditto40');
    launchDittoUnlockCutscene();
  } else if (count >= 50 && !hasSeenMilestone('portal50')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal50);
  } else if (count >= 60 && !hasSeenMilestone('portal60')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal60);
  } else if (count >= 70 && !hasSeenMilestone('portal70')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal70);
  } else if (count >= 80 && !hasSeenMilestone('portal80')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal80);
  } else if (count >= 90 && !hasSeenMilestone('portal90')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal90);
  } else if (count >= 100 && !hasSeenMilestone('portal100')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal100);
  } else if (count >= 110 && !hasSeenMilestone('portal110')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal110);
  } else if (count >= 120 && !hasSeenMilestone('portal120')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal120);
  } else if (count >= 130 && !hasSeenMilestone('portal130')) {
    launchMilestoneCutscene(MILESTONE_CUTSCENE_CONFIGS.portal130);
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

const WEST_ASIA_MAP_GRID = [
  ['JORDAN', 'KUWAIT', 'BAHRAIN'],
  ['SAUDI_ARABIA', 'QATAR', 'UAE'],
  ['YEMEN', 'OMAN', null]
];

const NORTH_EUROPE_MAP_GRID = [
  ['ICELAND', 'NORWAY', 'FINLAND'],
  ['DENMARK', 'SWEDEN', 'ESTONIA'],
  [null, 'LITHUANIA', 'LATVIA']
];

const WORLD_MAP_REGION_TABS = [
  { key: 'HABITAT',         btnId: 'tabHabitatMapBtn',        getLabel: () => `${(typeof OG_REGION_FULL_NAME !== 'undefined' ? OG_REGION_FULL_NAME : 'CHROMA ARCHIPELAGO')} (25)` },
  { key: 'EAST_ASIA',       btnId: 'tabEastAsiaMapBtn',       getLabel: () => 'EAST ASIA (8)' },
  { key: 'WEST_ASIA',       btnId: 'tabWestAsiaMapBtn',       getLabel: () => 'WEST ASIA (8)' },
  { key: 'WEST_EUROPE',     btnId: 'tabWestEuropeMapBtn',     getLabel: () => 'WEST EUROPE (8)' },
  { key: 'NORTH_EUROPE',    btnId: 'tabNorthEuropeMapBtn',    getLabel: () => 'NORTH EUROPE (8)' },
  { key: 'NORTH_AMERICA',   btnId: 'tabNorthAmericaMapBtn',   getLabel: () => 'NORTH AMERICA (8)' },
  { key: 'SOUTHERN_AFRICA', btnId: 'tabSouthernAfricaMapBtn', getLabel: () => 'AFRICA (8)' },
  { key: 'OCEANIA',         btnId: 'tabOceaniaMapBtn',        getLabel: () => 'OCEANIA (8)' },
  { key: 'SOUTH_AMERICA',   btnId: 'tabSouthAmericaMapBtn',   getLabel: () => 'SOUTH AMERICA (7)' },
  { key: 'ANTARCTICA',      btnId: 'tabAntarcticaMapBtn',     getLabel: () => 'ANTARCTICA (5)' }
];

function getWorldRegionMapGrid(regionKey) {
  if (regionKey === 'EAST_ASIA')       return (typeof EAST_ASIA_MAP_GRID !== 'undefined') ? EAST_ASIA_MAP_GRID : [];
  if (regionKey === 'WEST_ASIA')       return WEST_ASIA_MAP_GRID;
  if (regionKey === 'WEST_EUROPE')     return (typeof WEST_EUROPE_MAP_GRID !== 'undefined') ? WEST_EUROPE_MAP_GRID : [];
  if (regionKey === 'NORTH_EUROPE')    return NORTH_EUROPE_MAP_GRID;
  if (regionKey === 'NORTH_AMERICA')   return (typeof NORTH_AMERICA_MAP_GRID !== 'undefined') ? NORTH_AMERICA_MAP_GRID : [];
  if (regionKey === 'SOUTHERN_AFRICA') return (typeof SOUTHERN_AFRICA_MAP_GRID !== 'undefined') ? SOUTHERN_AFRICA_MAP_GRID : [];
  if (regionKey === 'OCEANIA')         return (typeof OCEANIA_MAP_GRID !== 'undefined') ? OCEANIA_MAP_GRID : [];
  if (regionKey === 'SOUTH_AMERICA')   return (typeof SOUTH_AMERICA_MAP_GRID !== 'undefined') ? SOUTH_AMERICA_MAP_GRID : [];
  if (regionKey === 'ANTARCTICA')      return (typeof ANTARCTICA_MAP_GRID !== 'undefined') ? ANTARCTICA_MAP_GRID : [];
  return (typeof GRAND_MAP_5X5_GRID !== 'undefined') ? GRAND_MAP_5X5_GRID : [];
}

function getWorldRegionCompletionStatus(regionKey) {
  if (typeof WORLD_MAPS === 'undefined' || !state || !Array.isArray(state.dex)) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }
  const matrix = getWorldRegionMapGrid(regionKey);
  const mapIds = [];
  matrix.forEach(row => {
    if (!Array.isArray(row)) return;
    row.forEach(id => { if (id) mapIds.push(id); });
  });

  const caughtIds = new Set(state.dex.map(p => (p.id || '').toLowerCase()));
  const nonLegendaries = new Set();
  const legendaries = new Set();
  const checkHatchOnly = (id) => (typeof isHatchOnlyBabyId === 'function') && isHatchOnlyBabyId(id);
  const checkIsLeg = (id) => (typeof isLegendarySpeciesId === 'function') && isLegendarySpeciesId(id);
  const getCanonId = (ent) => (typeof getCanonicalLegendaryId === 'function')
    ? getCanonicalLegendaryId(ent)
    : String(ent.monsterId || ent.speciesId || ent.id || '').toLowerCase().replace(/^overworld_/, '');

  mapIds.forEach(mapId => {
    const mapObj = WORLD_MAPS[mapId];
    if (!mapObj) return;
    if (Array.isArray(mapObj.encounters)) {
      mapObj.encounters.forEach(id => {
        const clean = (id || '').toLowerCase();
        if (!clean || checkHatchOnly(clean)) return;
        if (checkIsLeg(clean)) legendaries.add(clean);
        else nonLegendaries.add(clean);
      });
    }
    if (Array.isArray(mapObj.waterEncounters)) {
      mapObj.waterEncounters.forEach(id => {
        const clean = (id || '').toLowerCase();
        if (!clean || checkHatchOnly(clean)) return;
        if (checkIsLeg(clean)) legendaries.add(clean);
        else nonLegendaries.add(clean);
      });
    }
    if (Array.isArray(mapObj.npcs)) {
      mapObj.npcs.forEach(npc => {
        if (npc && (npc.isMonster || npc.monsterId)) {
          const monId = getCanonId(npc);
          if (!monId || checkHatchOnly(monId)) return;
          const isLeg = Boolean(npc.isLegendary || npc.isUltraBeast || npc.isParadox || checkIsLeg(monId));
          if (isLeg) legendaries.add(monId);
          else nonLegendaries.add(monId);
        }
      });
    }
    if (Array.isArray(mapObj.pokeNpcs)) {
      mapObj.pokeNpcs.forEach(p => {
        if (!p) return;
        const monId = getCanonId(p);
        if (!monId || checkHatchOnly(monId)) return;
        const isLeg = Boolean(p.isLegendary || p.isUltraBeast || p.isParadox || checkIsLeg(monId));
        if (isLeg) legendaries.add(monId);
        else nonLegendaries.add(monId);
      });
    }
  });

  const allIds = new Set([...nonLegendaries, ...legendaries]);
  if (allIds.size === 0) return { tier: 'NONE', html: '', caught: 0, total: 0 };

  const caughtCount = [...allIds].filter(id => caughtIds.has(id)).length;
  const allCaught = caughtCount === allIds.size;
  const allNonLegCaught = nonLegendaries.size > 0 && [...nonLegendaries].every(id => caughtIds.has(id));

  if (allCaught) {
    return {
      tier: 'GOLD',
      html: ' <span class="text-amber-300 font-bold drop-shadow-[1px_1px_0_#000]" title="All Pokemon in this region caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  if (allNonLegCaught) {
    return {
      tier: 'SILVER',
      html: ' <span class="text-slate-200 font-bold drop-shadow-[1px_1px_0_#000]" title="All non-legendary Pokemon in this region caught!">*</span>',
      caught: caughtCount,
      total: allIds.size
    };
  }
  return { tier: 'NONE', html: '', caught: caughtCount, total: allIds.size };
}
window.getWorldRegionCompletionStatus = getWorldRegionCompletionStatus;

function syncWorldMapRegionTabLabels() {
  WORLD_MAP_REGION_TABS.forEach(tab => {
    const btn = document.getElementById(tab.btnId);
    if (!btn) return;
    const baseLabel = tab.getLabel();
    const comp = getWorldRegionCompletionStatus(tab.key);
    btn.innerHTML = `${baseLabel}${comp.html}`;
    if (comp.total > 0) {
      const statusSuffix = comp.tier === 'GOLD'
        ? ' — Region 100% Completed!'
        : (comp.tier === 'SILVER' ? ' — All Non-Legendaries Caught!' : '');
      btn.title = `${baseLabel}: ${comp.caught}/${comp.total} Pokemon caught${statusSuffix}`;
    } else {
      btn.title = baseLabel;
    }
  });
}
window.syncWorldMapRegionTabLabels = syncWorldMapRegionTabLabels;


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
  } else if (regionMode === 'WEST_ASIA') {
    matrix = WEST_ASIA_MAP_GRID;
    colsCount = 3;
  } else if (regionMode === 'NORTH_EUROPE') {
    matrix = NORTH_EUROPE_MAP_GRID;
    colsCount = 3;
  }

  grid.className = `grid grid-cols-${colsCount} gap-2 bg-slate-900 p-2.5 sm:p-3 rounded-lg border-2 border-slate-950 min-w-[520px]`;

  // Highlight the active region tab consistently across all 10 regions
  const tabIdByRegion = {
    HABITAT: 'tabHabitatMapBtn',
    EAST_ASIA: 'tabEastAsiaMapBtn',
    WEST_ASIA: 'tabWestAsiaMapBtn',
    WEST_EUROPE: 'tabWestEuropeMapBtn',
    NORTH_EUROPE: 'tabNorthEuropeMapBtn',
    NORTH_AMERICA: 'tabNorthAmericaMapBtn',
    SOUTHERN_AFRICA: 'tabSouthernAfricaMapBtn',
    OCEANIA: 'tabOceaniaMapBtn',
    SOUTH_AMERICA: 'tabSouthAmericaMapBtn',
    ANTARCTICA: 'tabAntarcticaMapBtn'
  };
  Object.entries(tabIdByRegion).forEach(([rKey, btnId]) => {
    const b = document.getElementById(btnId);
    if (!b) return;
    if (rKey === regionMode) {
      b.classList.add('ring-2', 'ring-amber-300', 'brightness-110');
    } else {
      b.classList.remove('ring-2', 'ring-amber-300', 'brightness-110');
    }
  });

  syncWorldMapRegionTabLabels();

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
        mapKey === 'ECUADOR' || mapKey === 'PARADISE_BAY' ||
        mapKey === 'UAE' || mapKey === 'DENMARK'
      );
      const isLockedPortalRegion = !isRegionUnlocked(targetRegion);
      const isIslandNation = (
        ((typeof ISLAND_NATION_MAP_IDS !== 'undefined') ? ISLAND_NATION_MAP_IDS.has(mapKey) : OCEANIA_MAP_IDS.has(mapKey)) ||
        mapKey === 'BAHRAIN' || mapKey === 'ICELAND'
      );
      const isLockedIsland = Boolean(isIslandNation && !isHubPortal && !isSurfUnlocked());
      const isLockedCard = isLockedPortalRegion || isLockedIsland;
      const allowFastTravelHere = Boolean(mapObj && canFly && !isCurrent && sameRegionAsPlayer && !isLockedCard);
      const allowPortalTransitHere = Boolean(mapObj && !sameRegionAsPlayer && !isLockedCard);

      const bgHex = mapKey === 'VILLAGE'
        ? '#d6b37c'
        : (mapKey === 'FINLAND'
          ? '#0369a1'
          : (mapObj?.theme?.groundA || fallbackMeta.bg));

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
          ${mapKey === 'FINLAND' ? '<span class="absolute top-0.5 left-0.5 text-[6px] bg-emerald-700 text-amber-200 px-1 rounded border border-white">4x4 TREE</span>' : ''}
          ${mapKey === 'UAE' ? '<span class="absolute top-0.5 left-0.5 text-[6px] bg-amber-600 text-white px-1 rounded border border-white">BURJ TD</span>' : ''}
          ${(mapKey === 'TUVALU' || (areaTitle && areaTitle.toLowerCase().includes('celadon atoll'))) ? '<span class="absolute bottom-0.5 left-0.5 text-[6px] bg-cyan-700 text-amber-200 px-1 rounded border border-white">YACHT</span>' : ''}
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
            else if (mapKey === 'FINLAND') teleportPlayerToGrid(13, 13);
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
  // Remove any legacy standalone West Asia / North Europe popups or duplicate tab buttons
  ['westAsiaWorldMapTabBtn', 'northEuropeWorldMapTabBtn', 'westAsiaMapModal', 'northEuropeMapModal'].forEach(oldId => {
    const stray = document.getElementById(oldId);
    if (stray) stray.remove();
  });

  let mapModal = document.getElementById('worldMapModal');
  if (mapModal && (!document.getElementById('tabWestAsiaMapBtn') || !document.getElementById('tabNorthEuropeMapBtn'))) {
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
            <h2 class="text-xs sm:text-sm font-bold text-slate-900">GRAND REGION MAP (10 WORLD REGIONS)</h2>
            <p id="mapModalStatusSubtitle" class="text-[8px] sm:text-[9px] text-slate-600 mt-0.5"></p>
          </div>
          <div id="worldMapTabsBar" class="flex flex-wrap items-center gap-1">
            <button id="tabHabitatMapBtn" type="button" class="pixel-btn bg-violet-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">${OG_REGION_FULL_NAME} (25)</button>
            <button id="tabEastAsiaMapBtn" type="button" class="pixel-btn bg-rose-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">EAST ASIA (8)</button>
            <button id="tabWestAsiaMapBtn" type="button" class="pixel-btn bg-orange-600 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">WEST ASIA (8)</button>
            <button id="tabWestEuropeMapBtn" type="button" class="pixel-btn bg-emerald-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">WEST EUROPE (8)</button>
            <button id="tabNorthEuropeMapBtn" type="button" class="pixel-btn bg-blue-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">NORTH EUROPE (8)</button>
            <button id="tabNorthAmericaMapBtn" type="button" class="pixel-btn bg-red-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">NORTH AMERICA (8)</button>
            <button id="tabSouthernAfricaMapBtn" type="button" class="pixel-btn bg-amber-600 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">AFRICA (8)</button>
            <button id="tabOceaniaMapBtn" type="button" class="pixel-btn bg-cyan-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">OCEANIA (8)</button>
            <button id="tabSouthAmericaMapBtn" type="button" class="pixel-btn bg-lime-700 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold">SOUTH AMERICA (7)</button>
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
    } | W.ASIA: ${
      isRegionUnlocked('WEST_ASIA') ? 'OPEN' : `${state.dex.length}/120`
    } | N.EUR: ${
      isRegionUnlocked('NORTH_EUROPE') ? 'OPEN' : `${state.dex.length}/130`
    }`;
  }

  const tabHab  = document.getElementById('tabHabitatMapBtn');
  const tabAsia = document.getElementById('tabEastAsiaMapBtn');
  const tabEuro = document.getElementById('tabWestEuropeMapBtn');
  const tabAmer = document.getElementById('tabNorthAmericaMapBtn');
  const tabAfri = document.getElementById('tabSouthernAfricaMapBtn');
  const tabOcea = document.getElementById('tabOceaniaMapBtn');
  const tabSAm  = document.getElementById('tabSouthAmericaMapBtn');
  const tabAnt   = document.getElementById('tabAntarcticaMapBtn');
  const tabWAsia = document.getElementById('tabWestAsiaMapBtn');
  const tabNEuro = document.getElementById('tabNorthEuropeMapBtn');
  const startTab = getRegionOfMapId(state.currentMapId);

  if (tabHab)   tabHab.onclick   = () => { sfx.blip(); renderGrandMapGridRegion('HABITAT', mapModal); };
  if (tabAsia)  tabAsia.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('EAST_ASIA', mapModal); };
  if (tabWAsia) tabWAsia.onclick = () => { sfx.blip(); renderGrandMapGridRegion('WEST_ASIA', mapModal); };
  if (tabEuro)  tabEuro.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('WEST_EUROPE', mapModal); };
  if (tabNEuro) tabNEuro.onclick = () => { sfx.blip(); renderGrandMapGridRegion('NORTH_EUROPE', mapModal); };
  if (tabAmer)  tabAmer.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('NORTH_AMERICA', mapModal); };
  if (tabAfri)  tabAfri.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('SOUTHERN_AFRICA', mapModal); };
  if (tabOcea)  tabOcea.onclick  = () => { sfx.blip(); renderGrandMapGridRegion('OCEANIA', mapModal); };
  if (tabSAm)   tabSAm.onclick   = () => { sfx.blip(); renderGrandMapGridRegion('SOUTH_AMERICA', mapModal); };
  if (tabAnt)   tabAnt.onclick   = () => { sfx.blip(); renderGrandMapGridRegion('ANTARCTICA', mapModal); };

  const ALLOWED_WORLD_MAP_TAB_IDS = new Set([
    'tabHabitatMapBtn', 'tabEastAsiaMapBtn', 'tabWestAsiaMapBtn', 'tabWestEuropeMapBtn',
    'tabNorthEuropeMapBtn', 'tabNorthAmericaMapBtn', 'tabSouthernAfricaMapBtn',
    'tabOceaniaMapBtn', 'tabSouthAmericaMapBtn', 'tabAntarcticaMapBtn', 'closeWorldMapBtn'
  ]);

  const purgeDuplicateWorldMapTabs = () => {
    const tabsBar = document.getElementById('worldMapTabsBar') || mapModal.querySelector('.flex.flex-wrap.items-center.gap-1');
    if (tabsBar) {
      Array.from(tabsBar.querySelectorAll('button')).forEach(btn => {
        if (!ALLOWED_WORLD_MAP_TAB_IDS.has(btn.id)) {
          btn.remove();
        }
      });
    }
    ['westAsiaWorldMapTabBtn', 'northEuropeWorldMapTabBtn', 'westAsiaMapModal', 'northEuropeMapModal'].forEach(oldId => {
      const stray = document.getElementById(oldId);
      if (stray) stray.remove();
    });
  };

  purgeDuplicateWorldMapTabs();
  syncWorldMapRegionTabLabels();

  const tabsBarEl = document.getElementById('worldMapTabsBar');
  if (tabsBarEl && !tabsBarEl._dedupeObserved && typeof MutationObserver !== 'undefined') {
    tabsBarEl._dedupeObserved = true;
    const tabGuard = new MutationObserver(() => purgeDuplicateWorldMapTabs());
    tabGuard.observe(tabsBarEl, { childList: true });
  }

  renderGrandMapGridRegion(startTab, mapModal);

  mapModal.classList.remove('hidden');
  mapModal.classList.add('flex');
  setTimeout(purgeDuplicateWorldMapTabs, 0);
  setTimeout(purgeDuplicateWorldMapTabs, 120);
}
/********************************************************************
 * DEX / PARTNER REGION TABS (KANTO -> PALDEA) + COMPLETION ASTERISKS
 * - Quick region filter tabs inside Overworld Dex & Battle Partner Switch
 * - Silver (*) = all non-legendary Pokemon in that region caught
 * - Gold (*)   = 100% of all Pokemon in that region caught
 ********************************************************************/

const DEX_POKEMON_REGIONS = [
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

let _dexRegionSpeciesLookup = null;

function getSpeciesDexNumber(sp, fallbackIdx = 0) {
  if (!sp) return 0;
  const raw = Number(sp.pokedexNo ?? sp.dexNo ?? sp.number ?? sp.num);
  if (Number.isFinite(raw) && raw > 0) return raw;
  return fallbackIdx + 1;
}

function getDexRegionSpeciesLookup() {
  if (_dexRegionSpeciesLookup || typeof MONSTER_SPECIES === 'undefined') {
    return _dexRegionSpeciesLookup || { byName: new Map(), byId: new Map() };
  }
  const byName = new Map();
  const byId = new Map();
  MONSTER_SPECIES.forEach((sp, idx) => {
    const no = getSpeciesDexNumber(sp, idx);
    if (sp.id) byId.set(sp.id.toLowerCase(), no);
    if (sp.name) byName.set(sp.name.toLowerCase(), no);
  });
  _dexRegionSpeciesLookup = { byName, byId };
  return _dexRegionSpeciesLookup;
}

function getPokemonRegionCompletionStatus(regionId) {
  if (typeof MONSTER_SPECIES === 'undefined' || !state || !Array.isArray(state.dex)) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }
  const reg = DEX_POKEMON_REGIONS.find(r => r.id === regionId) || DEX_POKEMON_REGIONS[0];
  const caughtIds = new Set(state.dex.map(p => (p.id || '').toLowerCase()));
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
  if (allIds.length === 0) {
    return { tier: 'NONE', html: '', caught: 0, total: 0 };
  }

  const caughtCount = allIds.filter(id => caughtIds.has(id)).length;
  const allCaught = caughtCount === allIds.length;
  const allNonLegCaught = nonLegendaries.length > 0 && nonLegendaries.every(id => caughtIds.has(id));

  if (allCaught) {
    return {
      tier: 'GOLD',
      html: ` <span class="text-amber-300 font-bold drop-shadow-[1px_1px_0_#000]" title="All ${reg.label} Pokemon caught!">*</span>`,
      caught: caughtCount,
      total: allIds.length
    };
  }
  if (allNonLegCaught) {
    return {
      tier: 'SILVER',
      html: ` <span class="text-slate-200 font-bold drop-shadow-[1px_1px_0_#000]" title="All non-legendary ${reg.label} Pokemon caught!">*</span>`,
      caught: caughtCount,
      total: allIds.length
    };
  }
  return { tier: 'NONE', html: '', caught: caughtCount, total: allIds.length };
}

window.getPokemonRegionCompletionStatus = getPokemonRegionCompletionStatus;

function extractDexNumberFromCardEl(cardEl) {
  if (!cardEl) return null;
  const attrNo = Number(cardEl.dataset?.pokedexNo || cardEl.dataset?.dexNo || cardEl.getAttribute('data-pokedex-no'));
  if (Number.isFinite(attrNo) && attrNo > 0) return attrNo;

  const lookup = getDexRegionSpeciesLookup();
  const attrId = (cardEl.dataset?.speciesId || cardEl.dataset?.monsterId || '').toLowerCase();
  if (attrId && lookup.byId.has(attrId)) return lookup.byId.get(attrId);

  const text = (cardEl.textContent || '').trim();
  const hashMatch = text.match(/#\s*0*(\d{1,4})\b/) || text.match(/\bNO\.?\s*0*(\d{1,4})\b/i);
  if (hashMatch) return parseInt(hashMatch[1], 10);

  const lowerText = text.toLowerCase();
  for (const [name, no] of lookup.byName.entries()) {
    if (name.length >= 3 && lowerText.includes(name)) return no;
  }
  return null;
}

function applyDexRegionTabFilter(listElId, tabBarId) {
  const listEl = document.getElementById(listElId);
  if (!listEl) return;

  const activeRegionId = (typeof state !== 'undefined' && state.dexRegionFilter)
    ? state.dexRegionFilter
    : 'ALL';
  const reg = DEX_POKEMON_REGIONS.find(r => r.id === activeRegionId) || DEX_POKEMON_REGIONS[0];

  const cards = Array.from(listEl.children);
  let visibleCount = 0;

  cards.forEach(card => {
    if (card.dataset && card.dataset.dexEmptyNotice === '1') {
      card.remove();
      return;
    }
    if (reg.id === 'ALL') {
      card.style.display = '';
      visibleCount++;
      return;
    }
    const dexNo = extractDexNumberFromCardEl(card);
    const matches = (dexNo === null) || (dexNo >= reg.min && dexNo <= reg.max);
    card.style.display = matches ? '' : 'none';
    if (matches) visibleCount++;
  });

  if (cards.length > 0 && visibleCount === 0 && reg.id !== 'ALL') {
    const notice = document.createElement('div');
    notice.dataset.dexEmptyNotice = '1';
    notice.className = 'col-span-full text-center text-[9px] sm:text-[10px] text-slate-500 py-4 font-bold';
    notice.textContent = `No matching ${reg.label} Pokemon found.`;
    listEl.appendChild(notice);
  }

  const tabBar = document.getElementById(tabBarId);
  const summaryEl = tabBar ? tabBar.querySelector('[data-dex-region-summary="1"]') : null;
  if (summaryEl) {
    const comp = getPokemonRegionCompletionStatus(reg.id);
    summaryEl.innerHTML = `${reg.label}:<br>${comp.caught}/${comp.total}${comp.html}`;
  }
}

function runOriginalOverworldDexRenderForRegion(reg) {
  if (typeof window._rawRenderOverworldDexCards !== 'function') return false;

  if (!reg || reg.id === 'ALL' || typeof MONSTER_SPECIES === 'undefined' || !Array.isArray(MONSTER_SPECIES)) {
    window._rawRenderOverworldDexCards();
    return true;
  }

  const backup = MONSTER_SPECIES.slice();
  const filtered = backup.filter((sp, idx) => {
    const no = getSpeciesDexNumber(sp, idx);
    return no >= reg.min && no <= reg.max;
  });

  MONSTER_SPECIES.length = 0;
  MONSTER_SPECIES.push(...filtered);
  try {
    window._rawRenderOverworldDexCards();
  } finally {
    MONSTER_SPECIES.length = 0;
    MONSTER_SPECIES.push(...backup);
  }
  return true;
}

function renderDexRegionTabsBar(listElId, tabBarId) {
  if (listElId === 'dexGridContainer' || tabBarId === 'battleDexRegionTabs') {
    const existingBattleBar = document.getElementById('battleDexRegionTabs');
    if (existingBattleBar) existingBattleBar.remove();
    const existingBattleShell = document.getElementById('battleDexRegionTabsWindowShell');
    if (existingBattleShell) existingBattleShell.remove();
    return;
  }

  const listEl = document.getElementById(listElId);
  if (!listEl || !listEl.parentElement) return;

  if (typeof state !== 'undefined' && !state.dexRegionFilter) {
    state.dexRegionFilter = 'ALL';
  }

  // Anchor the vertical tab bar right outside the modal window, starting at its top-right corner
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

  const activeId = (typeof state !== 'undefined' && state.dexRegionFilter)
    ? state.dexRegionFilter
    : 'ALL';
  const activeComp = getPokemonRegionCompletionStatus(activeId);

  tabBar.innerHTML = `
    <div class="text-[7px] sm:text-[8px] font-bold text-slate-900 bg-slate-100 border-2 border-slate-950 rounded px-1.5 py-1 leading-tight shadow">
      <div data-dex-region-summary="1">${activeId}:<br>${activeComp.caught}/${activeComp.total}${activeComp.html}</div>
      <div class="text-[6px] text-slate-600 font-normal mt-0.5"> </div>
    </div>
    <div class="flex flex-col gap-1">
      ${DEX_POKEMON_REGIONS.map(reg => {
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
      const chosenId = btn.dataset.dexRegionId;
      const chosenReg = DEX_POKEMON_REGIONS.find(r => r.id === chosenId) || DEX_POKEMON_REGIONS[0];
      if (typeof state !== 'undefined') {
        state.dexRegionFilter = chosenId;
      }

      if (listElId === 'overworldDexList') {
        runOriginalOverworldDexRenderForRegion(chosenReg);
        renderDexRegionTabsBar(listElId, tabBarId);
      } else {
        if (listElId === 'dexGridContainer' && typeof window._rawShowDexSwitchView === 'function') {
          window._rawShowDexSwitchView();
        }
        renderDexRegionTabsBar(listElId, tabBarId);
        applyDexRegionTabFilter(listElId, tabBarId);
      }
    });
  });

  if (listElId !== 'overworldDexList') {
    applyDexRegionTabFilter(listElId, tabBarId);
  }
}

window.renderDexRegionTabsBar = renderDexRegionTabsBar;
window.applyDexRegionTabFilter = applyDexRegionTabFilter;

(function attachDexRegionTabHooks() {
  if (typeof window === 'undefined' || window._dexRegionTabHooksInstalled) return;
  window._dexRegionTabHooksInstalled = true;

  const syncOverworldDexTabs = () => {
    renderDexRegionTabsBar('overworldDexList', 'overworldDexRegionTabs');
  };


  const installWrappers = () => {
    if (typeof window.openOverworldDexModal === 'function' && !window.openOverworldDexModal._regionWrapped) {
      const origOpen = window.openOverworldDexModal;
      const wrappedOpen = function (...args) {
        const res = origOpen.apply(this, args);
        const activeId = (typeof state !== 'undefined' && state.dexRegionFilter) ? state.dexRegionFilter : 'ALL';
        if (activeId !== 'ALL') {
          const activeReg = DEX_POKEMON_REGIONS.find(r => r.id === activeId);
          if (activeReg) runOriginalOverworldDexRenderForRegion(activeReg);
        }
        syncOverworldDexTabs();
        return res;
      };
      wrappedOpen._regionWrapped = true;
      window.openOverworldDexModal = wrappedOpen;
    }

    if (typeof window.renderOverworldDexCards === 'function' && !window.renderOverworldDexCards._regionWrapped) {
      const origRender = window.renderOverworldDexCards;
      window._rawRenderOverworldDexCards = origRender;
      let inRegionRender = false;
      const wrappedRender = function (...args) {
        if (inRegionRender) return origRender.apply(this, args);
        inRegionRender = true;
        try {
          const activeId = (typeof state !== 'undefined' && state.dexRegionFilter) ? state.dexRegionFilter : 'ALL';
          const activeReg = DEX_POKEMON_REGIONS.find(r => r.id === activeId) || DEX_POKEMON_REGIONS[0];
          if (activeReg.id !== 'ALL' && typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
            const backup = MONSTER_SPECIES.slice();
            const filtered = backup.filter((sp, idx) => {
              const no = getSpeciesDexNumber(sp, idx);
              return no >= activeReg.min && no <= activeReg.max;
            });
            MONSTER_SPECIES.length = 0;
            MONSTER_SPECIES.push(...filtered);
            try {
              origRender.apply(this, args);
            } finally {
              MONSTER_SPECIES.length = 0;
              MONSTER_SPECIES.push(...backup);
            }
          } else {
            origRender.apply(this, args);
          }
        } finally {
          inRegionRender = false;
        }
        syncOverworldDexTabs();
      };
      wrappedRender._regionWrapped = true;
      window.renderOverworldDexCards = wrappedRender;
    }



    const owList = document.getElementById('overworldDexList');
    if (owList && !owList._regionObserved && typeof MutationObserver !== 'undefined') {
      owList._regionObserved = true;
      let syncing = false;
      const obs = new MutationObserver(() => {
        if (syncing) return;
        syncing = true;
        try {
          if (!document.getElementById('overworldDexRegionTabs')) {
            renderDexRegionTabsBar('overworldDexList', 'overworldDexRegionTabs');
          }
        } finally {
          syncing = false;
        }
      });
      obs.observe(owList, { childList: true });
    }


  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installWrappers);
  } else {
    installWrappers();
  }
  window.addEventListener('load', installWrappers);
})();

// Ensure legacy region-specific popup hooks always route to the unified Grand Region Map UI
window.openWestAsiaFlyModal = function() {
  openWorldMapModal();
  const mm = document.getElementById('worldMapModal');
  if (mm) renderGrandMapGridRegion('WEST_ASIA', mm);
};
window.openNorthEuropeFlyModal = function() {
  openWorldMapModal();
  const mm = document.getElementById('worldMapModal');
  if (mm) renderGrandMapGridRegion('NORTH_EUROPE', mm);
};