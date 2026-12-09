/********************************************************************
 * fighting-dojo.js
 * Overworld Monuments Registry (4x4 / 64x64) + Fighting Dojo
 * + 2D Fighting Game Engine
 * Features:
 *  - MONUMENT_DEFS / DEFAULT_MONUMENT_DEFS editable in Sprite Studio
 *  - 4x4 (64x64 pixel) China Fighting Dojo placed in Vermilion Wall
 *  - Twin-tile golden entrance portal right in front of grand doorway
 *  - 1P vs CPU & 2P PVP local multiplayer modes
 *  - Character Select restricted strictly to caught Fighting-type Pokemon
 *  - Full 2D combat: Left, Right, Jump, Duck, Short-Range & Long-Range
 ********************************************************************/

const MONUMENT_DEFS = {
  fighting_dojo: {
    id: 'fighting_dojo',
    name: 'Fighting Dojo',
    mapId: 'CHINA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    palette: {
      p: '#dc2626',
      d: '#7f1d1d',
      l: '#fef3c7',
      b: '#0f172a',
      s: '#facc15',
      t: '#94a3b8'
    },
    grid: [
      "................................................................",
      "...............................ss...............................",
      "...............................ss...............................",
      "..............................ssss..............................",
      "..............................ssss..............................",
      ".............................ssssss.............................",
      ".......................ssssssssssssssssss.......................",
      ".......................pppppppppppppppppp.......................",
      ".................d.pdppdppdppdppppdppdppdppdp.d.................",
      ".................d.pdppdppdppdppppdppdppdppdp.d.................",
      "..........sss....d.pdppdppdppdppppdppdppdppdp.d....sss..........",
      "..........sss.pppdppdppdppdppdppppdppdppdppdppdppp.sss..........",
      "..........sssssppdppdppdppdppdppppdppdppdppdppdppsssss..........",
      "...........ssssppdppdppdppdppdppppdppdppdppdppdppssss...........",
      "...........ssssssssssssssssssssssssssssssssssssssssss...........",
      ".............dddddddddddddddddddddddddddddddddddddd.............",
      "................ppppddddddddddddddddddddddddpppp................",
      "................pdpplllllddlsssssssslddlllllppdp................",
      "................pdppdddddddlsbbbbbbsldddddddppdp................",
      "................pdppdbsbdddlsbssssbsldddbsbdppdp................",
      "................pdppdsssdddlsbsppsbsldddsssdppdp................",
      "................pdppdbsbdddlsbssssbsldddbsbdppdp................",
      "................pdppdddddddlsbbbbbbsldddddddppdp................",
      "................pdsplsllsddssssssssssddsllslpsdp................",
      "...............dddsddsddsddsddsddsddsddsddsddsddd...............",
      "...........ssssssssssssssssssssssssssssssssssssssssss...........",
      "...........pppdppdppdppdppdppdppppdppdppdppdppdppdppp...........",
      "...........pppdppdppdppdppdppdppppdppdppdppdppdppdppp...........",
      "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
      "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
      "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
      "ssssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppssssss",
      ".sssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppsssss.",
      ".sssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppsssss.",
      ".ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss.",
      "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....",
      "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....",
      "......pppppdddddddddppppddddddddddddddddppppdddddddddppppp......",
      "......pppppddddsddddppppddddddddddddddddppppddddsddddppppp......",
      "......pdppplllssslllpdpplsssssssssssssslppdplllssslllpppdp......",
      "......pdppplllpsplllpdpplsbbsbbbbbbsbbslppdplllpsplllpppdp......",
      "......pdppplllpsplllpdpplsbsssbppbsssbslppdplllpsplllpppdp......",
      "......pdppplllssslllpdpplsbbsbbbbbbsbbslppdplllssslllpppdp......",
      "......pdpppldddpdddlpdpplsssssssssssssslppdpldddpdddlpppdp......",
      "......pdpppldbbsbbdlpdppldssssssssssssdlppdpldbbsbbdlpppdp......",
      "......pdpppldbbsbbdlpdppldssbbbbbbbbssdlppdpldbbsbbdlpppdp......",
      "......pdpppldsssssdlpdppldssbbbbbbbbssdlppdpldsssssdlpppdp......",
      "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
      "......pdpppldsssssdlpdppldbbbbbbbbbbbbdlppdpldsssssdlpppdp......",
      "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
      "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
      "......pdpppldddddddlpdppldbbbbbbbbbbbbdlppdpldddddddlpppdp......",
      "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
      "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
      "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
      "......pdpppllllllllllllpldbbddddddddbbdlpllllllllllllpppdp......",
      "......tttttllllllllltsttldbbdppppppdbbdlttstlllllllllttttt......",
      "......tttttllllllllltsttldbbdppppppdbbdlttstlllllllllttttt......",
      "....lllllllllllllllltttlssssssssssssssssltttllllllllllllllll....",
      "....ttttbtttbtttbtttttttlllllllllllllllltttttttbtttbtttbtttt....",
      "....ttttbtttbtttbttttttttttttttttttttttttttttttbtttbtttbtttt....",
      "....ttttbtttbtttbtttttttlllllllllllllllltttttttbtttbtttbtttt....",
      "....ttttbtttbtttbtttbbbttttttttttttttttttbbbtttbtttbtttbtttt....",
      "....bbbbbbbbbbbbbbbbbbbbllllllllllllllllbbbbbbbbbbbbbbbbbbbb...."
    ]
  }
};

const DEFAULT_MONUMENT_DEFS = JSON.parse(JSON.stringify(MONUMENT_DEFS));

const FIGHTING_POKEMON_IDS = new Set([
  'mankey', 'primeape', 'poliwrath', 'machop', 'machoke', 'machamp',
  'hitmonlee', 'hitmonchan', 'heracross', 'tyrogue', 'hitmontop',
  'combusken', 'blaziken', 'breloom', 'makuhita', 'hariyama',
  'meditite', 'medicham', 'monferno', 'infernape', 'riolu', 'lucario',
  'croagunk', 'toxicroak', 'gallade', 'pignite', 'emboar', 'timburr',
  'gurdurr', 'conkeldurr', 'throh', 'sawk', 'scraggy', 'scrafty',
  'mienfoo', 'mienshao', 'cobalion', 'terrakion', 'virizion', 'keldeo',
  'chesnaught', 'pancham', 'pangoro', 'hawlucha', 'crabrawler',
  'crabominable', 'stufful', 'bewear', 'passimian', 'hakamo_o', 'hakamo-o',
  'kommo_o', 'kommo-o', 'buzzwole', 'pheromosa', 'marshadow',
  'clobbopus', 'grapploct', 'sirfetchd', 'falinks', 'zamazenta',
  'kubfu', 'urshifu', 'sneasler', 'quaquaval', 'pawmo', 'pawmot',
  'flamigo', 'annihilape', 'great_tusk', 'slither_wing', 'iron_hands',
  'iron_valiant', 'koraidon', 'okidogi', 'tauros_paldea', 'lilligant_hisui',
  'decidueye_hisui', 'zapdos_galar'
]);

/********************************************************************
 * 1. OVERWORLD FIGHTING DOJO PLACEMENT & 4x4 MONUMENT RENDERER
 ********************************************************************/
function isChinaOverworldMap(mapId, mapObj) {
  const idStr = String(mapId || '').toUpperCase();
  const nameStr = String(mapObj?.name || '').toUpperCase();
  return idStr === 'CHINA' || idStr.includes('CHINA') || nameStr.includes('CHINA') || nameStr.includes('VERMILION WALL');
}

function getFightingDojoOnMap(mapId) {
  if (typeof WORLD_MAPS === 'undefined' || !mapId) return null;
  const mapObj = WORLD_MAPS[mapId];
  if (!mapObj || !isChinaOverworldMap(mapId, mapObj)) return null;

  const mon = MONUMENT_DEFS.fighting_dojo;
  return {
    id: 'fighting_dojo',
    x: mon ? mon.x : 12,
    y: mon ? mon.y : 6,
    w: mon ? mon.tilesW : 4,
    h: mon ? mon.tilesH : 4,
    doorX: mon ? mon.doorX : 13,
    doorW: (mon && mon.doorW) ? mon.doorW : 2,
    doorY: mon ? mon.doorY : 10
  };
}

function getFightingDojoOnCurrentMap() {
  if (!window.state) return null;
  return getFightingDojoOnMap(window.state.currentMapId);
}

function isFightingDojoBlockedTile(col, row) {
  const dojo = getFightingDojoOnCurrentMap();
  if (!dojo) return false;
  return col >= dojo.x && col < (dojo.x + dojo.w) && row >= dojo.y && row < (dojo.y + dojo.h);
}

function isFightingDojoEntranceTile(col, row) {
  const dojo = getFightingDojoOnCurrentMap();
  if (!dojo) return false;
  const dw = dojo.doorW || 1;
  return row === dojo.doorY && col >= dojo.doorX && col < (dojo.doorX + dw);
}

function isFacingFightingDojo(tx, ty) {
  return isFightingDojoBlockedTile(tx, ty) || isFightingDojoEntranceTile(tx, ty);
}

function drawMonumentPixelGrid(ctx, monument, dx, dy, widthPx, heightPx) {
  if (!monument || !Array.isArray(monument.grid) || !monument.palette) return;
  const rows = monument.grid.length;
  const cols = rows > 0 ? monument.grid[0].length : 64;
  const scaleX = widthPx / cols;
  const scaleY = heightPx / rows;

  for (let r = 0; r < rows; r++) {
    const rowStr = monument.grid[r] || '';
    for (let c = 0; c < cols; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = monument.palette[ch] || monument.palette[ch.toLowerCase()];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.floor(dx + c * scaleX),
        Math.floor(dy + r * scaleY),
        Math.ceil(scaleX),
        Math.ceil(scaleY)
      );
    }
  }
}

function drawFightingDojoOnCanvas(ctx, animTick) {
  const dojo = getFightingDojoOnCurrentMap();
  if (!dojo) return;

  const mon = MONUMENT_DEFS.fighting_dojo;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = dojo.x * ts;
  const y = dojo.y * ts;
  const w = dojo.w * ts; // 128px (4 tiles)
  const h = dojo.h * ts; // 128px (4 tiles)
  const dx = dojo.doorX * ts;
  const dy = dojo.doorY * ts;
  const dw = (dojo.doorW || 2) * ts;

  ctx.save();

  // Pulsing golden dojo entrance mat spanning the grand doorway
  const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#78350f';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // Subtle drop shadow behind monument base
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);

  // Draw the 64x64 (4x4 tile) pixel-art Fighting Dojo monument (live-editable in Studio!)
  drawMonumentPixelGrid(ctx, mon, x, y, w, h);

  // Animated warm lantern aura shimmer aligned to the 64x64 lanterns
  const lanternAlpha = (animTick % 2 === 0) ? 0.28 : 0.14;
  ctx.fillStyle = `rgba(251, 191, 36, ${lanternAlpha})`;
  ctx.beginPath();
  ctx.arc(x + Math.round(w * (15.5 / 64)), y + Math.round(h * (40.5 / 64)), 10, 0, Math.PI * 2);
  ctx.arc(x + Math.round(w * (48.5 / 64)), y + Math.round(h * (40.5 / 64)), 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/********************************************************************
 * 2. CAUGHT FIGHTING-TYPE POKEMON FILTER
 ********************************************************************/
function isFightingTypePokemon(mon) {
  if (!mon) return false;
  const checkStr = (s) => String(s || '').toUpperCase().includes('FIGHTING');
  if (checkStr(mon.type) || checkStr(mon.type2) || checkStr(mon.secondaryType)) return true;
  if (Array.isArray(mon.types) && mon.types.some(checkStr)) return true;

  const cleanId = String(mon.id || mon.speciesId || '').toLowerCase().replace(/^overworld_/, '');
  if (FIGHTING_POKEMON_IDS.has(cleanId)) return true;

  if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
    const sp = MONSTER_SPECIES.find(m => m.id.toLowerCase() === cleanId);
    if (sp) {
      if (checkStr(sp.type) || checkStr(sp.type2) || checkStr(sp.secondaryType)) return true;
      if (Array.isArray(sp.types) && sp.types.some(checkStr)) return true;
    }
  }
  return false;
}

function getCaughtFightingPokemon() {
  if (!window.state || !Array.isArray(window.state.dex)) return [];
  const seen = new Set();
  const fighters = [];
  window.state.dex.forEach(mon => {
    if (!mon || !mon.id) return;
    const key = mon.id.toLowerCase();
    if (seen.has(key)) return;
    if (isFightingTypePokemon(mon)) {
      seen.add(key);
      fighters.push(mon);
    }
  });
  return fighters;
}

function computeFighterStats(mon) {
  const id = String(mon?.id || 'machop').toLowerCase();
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 997;

  const lvl = Math.max(5, Number(mon?.level) || 12);
  const speed = 4.0 + (hash % 15) * 0.12;
  const shortDmg = 11 + Math.floor(lvl / 8) + (hash % 5);
  const longDmg = 12 + Math.floor(lvl / 10) + ((hash >> 2) % 5);
  const chiColors = ['#38bdf8', '#f59e0b', '#f43f5e', '#a855f7', '#22c55e', '#fb923c'];
  const chiColor = chiColors[hash % chiColors.length];

  return {
    speed: Number(speed.toFixed(2)),
    shortDmg,
    longDmg,
    chiColor,
    maxHp: 120
  };
}

/********************************************************************
 * 3. FIGHTING DOJO AUDIO EFFECTS (8-BIT SYNTH)
 ********************************************************************/
function playDojoSound(kind) {
  if (typeof sfx !== 'undefined' && sfx.sfxMuted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window._fdAudioCtx) window._fdAudioCtx = new AudioCtx();
    const ctx = window._fdAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (kind === 'punch') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.09);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.095);
    } else if (kind === 'hit') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.145);
    } else if (kind === 'chi') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.13);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.155);
    } else if (kind === 'jump') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.11);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.115);
    } else if (kind === 'ko') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.45);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    }
  } catch (err) {
    // Audio optional
  }
}

/********************************************************************
 * 4. 2D FIGHTING GAME ENGINE STATE & LOOP
 ********************************************************************/
const FD_ARENA_W = 640;
const FD_ARENA_H = 320;
const FD_GROUND_Y = 266;
const FD_GRAVITY = 0.54;
const FD_JUMP_VY = -10.4;

const fdState = {
  open: false,
  mode: 'CPU', // 'CPU' | 'PVP'
  selectSlot: 1,
  p1ChoiceId: null,
  p2ChoiceId: null,
  inMatch: false,
  rafId: null,
  lastTime: 0,
  keys: {},
  touchHold: { left: false, right: false, duck: false },
  roundNum: 1,
  p1Wins: 0,
  p2Wins: 0,
  roundTimer: 99,
  timerAccum: 0,
  phase: 'INTRO',
  phaseTimer: 0,
  bannerText: '',
  shakeFrames: 0,
  fighters: [],
  projectiles: [],
  sparks: [],
  floats: [],
  spriteCache: {}
};

function isFightingDojoOpen() {
  return Boolean(fdState.open);
}

function getFighterOffscreenCanvas(monId) {
  if (fdState.spriteCache[monId]) return fdState.spriteCache[monId];
  let art = null;
  if (typeof resolveMonsterPixelArt === 'function') {
    art = resolveMonsterPixelArt(monId);
  } else if (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monId]) {
    art = MONSTER_PIXELS[monId];
  } else if (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[monId]) {
    art = DEFAULT_MONSTER_PIXELS[monId];
  }
  if (!art || !art.grid || !art.palette) return null;

  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const c2d = off.getContext('2d');
  for (let r = 0; r < 16; r++) {
    const row = art.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const col = art.palette[ch] || art.palette[ch.toLowerCase()];
      if (!col) continue;
      c2d.fillStyle = col;
      c2d.fillRect(c, r, 1, 1);
    }
  }
  fdState.spriteCache[monId] = off;
  return off;
}

function createFighterRuntime(slot, mon, startX, facing) {
  const stats = computeFighterStats(mon);
  return {
    slot,
    id: mon.id,
    name: (mon.name || mon.id).toUpperCase(),
    stats,
    x: startX,
    y: FD_GROUND_Y,
    vx: 0,
    vy: 0,
    w: 58,
    h: 64,
    facing,
    grounded: true,
    ducking: false,
    hp: stats.maxHp,
    maxHp: stats.maxHp,
    chi: 100,
    maxChi: 100,
    action: 'idle',
    actionFrame: 0,
    actionTotal: 0,
    hasHitThisSwing: false,
    shortCooldown: 0,
    longCooldown: 0,
    hitstun: 0,
    flashTimer: 0,
    combo: 0,
    aiThinkTimer: 18,
    aiWantDir: 0,
    aiWantDuck: 0
  };
}

function getFighterHurtbox(f) {
  const isDuck = f.ducking && f.grounded;
  const h = isDuck ? 36 : 62;
  const w = 44;
  return { x: f.x - w / 2, y: f.y - h, w, h };
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function spawnSparkBurst(x, y, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const spd = 2.0 + Math.random() * 4.2;
    fdState.sparks.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.2,
      life: 16 + Math.floor(Math.random() * 10),
      maxLife: 24,
      color,
      size: 3 + Math.random() * 3
    });
  }
}

function spawnFloatText(x, y, text, color = '#fde047') {
  fdState.floats.push({ x, y, text, color, life: 36 });
}

function triggerFighterShortAttack(f) {
  if (f.action === 'ko' || f.hitstun > 0 || f.shortCooldown > 0 || f.action === 'short' || f.action === 'long') return;
  f.action = 'short';
  f.actionFrame = 0;
  f.actionTotal = 18;
  f.hasHitThisSwing = false;
  f.shortCooldown = 22;
  if (f.grounded && !f.ducking) {
    f.vx = f.facing * 4.2;
  }
  playDojoSound('punch');
}

function triggerFighterLongAttack(f) {
  if (f.action === 'ko' || f.hitstun > 0 || f.longCooldown > 0 || f.action === 'short' || f.action === 'long') return;
  if (f.chi < 25) return;
  f.chi = Math.max(0, f.chi - 25);
  f.action = 'long';
  f.actionFrame = 0;
  f.actionTotal = 20;
  f.longCooldown = 34;
  playDojoSound('chi');

  const isLow = f.ducking && f.grounded;
  const projY = isLow ? (f.y - 18) : (f.y - 44);
  fdState.projectiles.push({
    owner: f.slot,
    x: f.x + f.facing * 32,
    y: projY,
    vx: f.facing * 7.8,
    r: 11,
    dmg: f.stats.longDmg,
    color: f.stats.chiColor,
    life: 95
  });
}

function triggerFighterJump(f) {
  if (!f.grounded || f.action === 'ko' || f.hitstun > 0) return;
  f.vy = FD_JUMP_VY;
  f.grounded = false;
  f.ducking = false;
  playDojoSound('jump');
}

function applyDamageToFighter(attacker, defender, dmg, knockX, knockY, hitX, hitY) {
  defender.hp = Math.max(0, defender.hp - dmg);
  defender.vx = knockX;
  if (knockY < 0) {
    defender.vy = knockY;
    defender.grounded = false;
  }
  defender.hitstun = 14;
  defender.flashTimer = 10;
  defender.action = defender.hp <= 0 ? 'ko' : 'hurt';
  attacker.combo = (attacker.combo || 0) + 1;
  attacker.chi = Math.min(attacker.maxChi, attacker.chi + 8);
  fdState.shakeFrames = 7;

  spawnSparkBurst(hitX, hitY, attacker.stats.chiColor, 10);
  spawnFloatText(hitX, hitY - 12, `-${dmg}`, dmg >= 15 ? '#facc15' : '#ffffff');
  playDojoSound(defender.hp <= 0 ? 'ko' : 'hit');
}

function runCpuFighterAI(cpu, opp) {
  const dx = opp.x - cpu.x;
  const dist = Math.abs(dx);

  const incoming = fdState.projectiles.find(
    pr => pr.owner !== cpu.slot && Math.sign(pr.vx) === Math.sign(cpu.x - pr.x) && Math.abs(cpu.x - pr.x) < 150
  );
  if (incoming && cpu.grounded && cpu.hitstun <= 0) {
    const isHighWave = incoming.y < FD_GROUND_Y - 30;
    if (isHighWave && Math.random() < 0.55) {
      cpu.aiWantDuck = 20;
    } else if (Math.random() < 0.45) {
      triggerFighterJump(cpu);
    }
  }

  cpu.aiThinkTimer--;
  if (cpu.aiThinkTimer <= 0) {
    cpu.aiThinkTimer = 10 + Math.floor(Math.random() * 14);
    cpu.aiWantDir = 0;

    if (dist > 140) {
      if (cpu.chi >= 35 && Math.random() < 0.42) {
        triggerFighterLongAttack(cpu);
      } else {
        cpu.aiWantDir = Math.sign(dx);
      }
    } else if (dist > 78) {
      const roll = Math.random();
      if (roll < 0.48) cpu.aiWantDir = Math.sign(dx);
      else if (roll < 0.68 && cpu.chi >= 25) triggerFighterLongAttack(cpu);
      else if (roll < 0.82) {
        triggerFighterJump(cpu);
        cpu.aiWantDir = Math.sign(dx);
      } else {
        cpu.aiWantDir = -Math.sign(dx);
      }
    } else {
      const roll = Math.random();
      if (roll < 0.62) {
        if (Math.random() < 0.3) cpu.aiWantDuck = 14;
        triggerFighterShortAttack(cpu);
      } else if (roll < 0.78) {
        cpu.aiWantDir = -Math.sign(dx);
      } else if (roll < 0.9) {
        triggerFighterJump(cpu);
      } else if (cpu.chi >= 25) {
        triggerFighterLongAttack(cpu);
      }
    }
  }

  if (!cpu.grounded && dist < 82 && Math.random() < 0.12) {
    triggerFighterShortAttack(cpu);
  }

  if (cpu.aiWantDuck > 0) {
    cpu.aiWantDuck--;
    cpu.ducking = true;
  } else {
    cpu.ducking = false;
  }

  if (cpu.hitstun <= 0 && cpu.action !== 'short' && cpu.action !== 'long') {
    if (cpu.aiWantDir !== 0 && !cpu.ducking) {
      cpu.vx = cpu.aiWantDir * cpu.stats.speed * 0.88;
    }
  }
}

function updateFightingDojoSimulation(dtScale) {
  if (!fdState.inMatch || fdState.fighters.length < 2) return;
  const [f1, f2] = fdState.fighters;

  if (fdState.shakeFrames > 0) fdState.shakeFrames--;

  if (fdState.phase === 'INTRO') {
    fdState.phaseTimer -= dtScale;
    if (fdState.phaseTimer <= 35) fdState.bannerText = 'FIGHT!';
    if (fdState.phaseTimer <= 0) {
      fdState.phase = 'FIGHT';
      fdState.bannerText = '';
    }
  } else if (fdState.phase === 'ROUND_OVER') {
    fdState.phaseTimer -= dtScale;
    if (fdState.phaseTimer <= 0) {
      fdState.roundNum++;
      startFightingDojoRound();
    }
  }

  if (fdState.phase === 'FIGHT') {
    fdState.timerAccum += dtScale;
    if (fdState.timerAccum >= 60) {
      fdState.timerAccum -= 60;
      fdState.roundTimer = Math.max(0, fdState.roundTimer - 1);
      if (fdState.roundTimer <= 0) {
        concludeFightingDojoRound('TIME UP!');
      }
    }

    const k = fdState.keys;
    const p1Left = k['KeyA'] || fdState.touchHold.left || (fdState.mode === 'CPU' && k['ArrowLeft']);
    const p1Right = k['KeyD'] || fdState.touchHold.right || (fdState.mode === 'CPU' && k['ArrowRight']);
    const p1Duck = k['KeyS'] || fdState.touchHold.duck || (fdState.mode === 'CPU' && k['ArrowDown']);

    f1.ducking = Boolean(p1Duck && f1.grounded && f1.hitstun <= 0 && f1.action !== 'short' && f1.action !== 'long');
    if (f1.hitstun <= 0 && f1.action !== 'short' && f1.action !== 'long') {
      if (p1Left && !f1.ducking) f1.vx = -f1.stats.speed;
      else if (p1Right && !f1.ducking) f1.vx = f1.stats.speed;
      else if (f1.grounded) f1.vx *= 0.72;
    }

    if (fdState.mode === 'PVP') {
      const p2Left = k['ArrowLeft'];
      const p2Right = k['ArrowRight'];
      const p2Duck = k['ArrowDown'];
      f2.ducking = Boolean(p2Duck && f2.grounded && f2.hitstun <= 0 && f2.action !== 'short' && f2.action !== 'long');
      if (f2.hitstun <= 0 && f2.action !== 'short' && f2.action !== 'long') {
        if (p2Left && !f2.ducking) f2.vx = -f2.stats.speed;
        else if (p2Right && !f2.ducking) f2.vx = f2.stats.speed;
        else if (f2.grounded) f2.vx *= 0.72;
      }
    } else {
      runCpuFighterAI(f2, f1);
    }
  }

  [f1, f2].forEach((f, idx) => {
    const opp = idx === 0 ? f2 : f1;

    if (f.shortCooldown > 0) f.shortCooldown -= dtScale;
    if (f.longCooldown > 0) f.longCooldown -= dtScale;
    if (f.flashTimer > 0) f.flashTimer -= dtScale;

    if (fdState.phase === 'FIGHT') {
      f.chi = Math.min(f.maxChi, f.chi + 0.16 * dtScale);
    }

    if (f.hitstun > 0) {
      f.hitstun -= dtScale;
      if (f.hitstun <= 0 && f.hp > 0) {
        f.action = 'idle';
        opp.combo = 0;
      }
    }

    if (f.action === 'short' || f.action === 'long') {
      f.actionFrame += dtScale;
      if (f.action === 'short' && !f.hasHitThisSwing && f.actionFrame >= 4 && f.actionFrame <= 11 && fdState.phase === 'FIGHT') {
        const reach = f.ducking ? 54 : 58;
        const hitBox = {
          x: f.facing > 0 ? f.x + 8 : f.x - 8 - reach,
          y: f.ducking ? (f.y - 26) : (f.y - 54),
          w: reach,
          h: f.ducking ? 24 : 38
        };
        const oppBox = getFighterHurtbox(opp);
        if (rectsOverlap(hitBox, oppBox)) {
          f.hasHitThisSwing = true;
          const bonus = !f.grounded ? 3 : (f.ducking ? 1 : 0);
          const dmg = f.stats.shortDmg + bonus;
          applyDamageToFighter(
            f, opp, dmg,
            f.facing * 5.8,
            f.ducking ? -3.2 : -4.4,
            (hitBox.x + hitBox.w / 2 + opp.x) / 2,
            hitBox.y + hitBox.h / 2
          );
        }
      }
      if (f.actionFrame >= f.actionTotal) {
        f.action = f.hp <= 0 ? 'ko' : 'idle';
        f.actionFrame = 0;
      }
    }

    f.x += f.vx * dtScale;
    f.y += f.vy * dtScale;

    if (!f.grounded) {
      f.vy += FD_GRAVITY * dtScale;
      if (f.y >= FD_GROUND_Y) {
        f.y = FD_GROUND_Y;
        f.vy = 0;
        f.grounded = true;
      }
    } else {
      f.vx *= 0.84;
    }

    f.x = Math.max(44, Math.min(FD_ARENA_W - 44, f.x));

    if (f.grounded && f.action === 'idle' && Math.abs(opp.x - f.x) > 8) {
      f.facing = opp.x >= f.x ? 1 : -1;
    }
  });

  const sep = f2.x - f1.x;
  if (Math.abs(sep) < 36 && Math.abs(f1.y - f2.y) < 42) {
    const push = (36 - Math.abs(sep)) * 0.25;
    const dir = sep >= 0 ? 1 : -1;
    f1.x = Math.max(44, f1.x - dir * push);
    f2.x = Math.min(FD_ARENA_W - 44, f2.x + dir * push);
  }

  for (let i = fdState.projectiles.length - 1; i >= 0; i--) {
    const pr = fdState.projectiles[i];
    pr.x += pr.vx * dtScale;
    pr.life -= dtScale;

    const target = pr.owner === 1 ? f2 : f1;
    const owner = pr.owner === 1 ? f1 : f2;
    const prBox = { x: pr.x - pr.r, y: pr.y - pr.r, w: pr.r * 2, h: pr.r * 2 };
    const tBox = getFighterHurtbox(target);

    if (fdState.phase === 'FIGHT' && rectsOverlap(prBox, tBox)) {
      applyDamageToFighter(owner, target, pr.dmg, Math.sign(pr.vx) * 4.5, -2.5, pr.x, pr.y);
      fdState.projectiles.splice(i, 1);
      continue;
    }

    if (pr.life <= 0 || pr.x < -20 || pr.x > FD_ARENA_W + 20) {
      fdState.projectiles.splice(i, 1);
    }
  }

  for (let i = fdState.sparks.length - 1; i >= 0; i--) {
    const sp = fdState.sparks[i];
    sp.x += sp.vx * dtScale;
    sp.y += sp.vy * dtScale;
    sp.vy += 0.16 * dtScale;
    sp.life -= dtScale;
    if (sp.life <= 0) fdState.sparks.splice(i, 1);
  }
  for (let i = fdState.floats.length - 1; i >= 0; i--) {
    const fl = fdState.floats[i];
    fl.y -= 0.7 * dtScale;
    fl.life -= dtScale;
    if (fl.life <= 0) fdState.floats.splice(i, 1);
  }

  if (fdState.phase === 'FIGHT' && (f1.hp <= 0 || f2.hp <= 0)) {
    concludeFightingDojoRound('K.O.!');
  }

  syncFightingDojoArenaHUD();
}

function concludeFightingDojoRound(reason) {
  const [f1, f2] = fdState.fighters;
  if (f1.hp > f2.hp) {
    fdState.p1Wins++;
    fdState.bannerText = `${reason} ${f1.name} WINS ROUND!`;
  } else if (f2.hp > f1.hp) {
    fdState.p2Wins++;
    fdState.bannerText = `${reason} ${f2.name} WINS ROUND!`;
  } else {
    fdState.bannerText = `${reason} DOUBLE K.O.!`;
  }

  if (fdState.p1Wins >= 2 || fdState.p2Wins >= 2) {
    fdState.phase = 'MATCH_OVER';
    const winnerLabel = fdState.p1Wins > fdState.p2Wins
      ? `P1 ${f1.name} CHAMPION!`
      : (fdState.mode === 'CPU' ? `CPU ${f2.name} WINS!` : `P2 ${f2.name} CHAMPION!`);
    fdState.bannerText = winnerLabel;
    const postBar = document.getElementById('fdPostMatchBar');
    if (postBar) postBar.classList.remove('hidden');
  } else {
    fdState.phase = 'ROUND_OVER';
    fdState.phaseTimer = 110;
  }
}

function drawFightingDojoArenaCanvas() {
  const cvs = document.getElementById('fightingDojoCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  ctx.save();
  if (fdState.shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
  }

  // Sunset mountain dojo sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, FD_GROUND_Y);
  skyGrad.addColorStop(0, '#450a0a');
  skyGrad.addColorStop(0.55, '#991b1b');
  skyGrad.addColorStop(1, '#f59e0b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, FD_ARENA_W, FD_ARENA_H);

  // Golden sun disc
  ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
  ctx.beginPath();
  ctx.arc(FD_ARENA_W / 2, 128, 66, 0, Math.PI * 2);
  ctx.fill();

  // Distant misty Chinese karst mountains
  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath();
  ctx.moveTo(0, FD_GROUND_Y);
  ctx.lineTo(60, 160);
  ctx.lineTo(130, 210);
  ctx.lineTo(220, 135);
  ctx.lineTo(310, 200);
  ctx.lineTo(410, 145);
  ctx.lineTo(520, 195);
  ctx.lineTo(600, 155);
  ctx.lineTo(FD_ARENA_W, FD_GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Dojo timber rafters & pillars
  ctx.fillStyle = '#450a0a';
  ctx.fillRect(0, 0, FD_ARENA_W, 24);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 24, FD_ARENA_W, 4);

  [48, 175, 465, 592].forEach(px => {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(px, 28, 16, FD_GROUND_Y - 28);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(px + 3, 28, 5, FD_GROUND_Y - 28);
  });

  // Swaying red lanterns
  const sway = Math.sin(performance.now() / 420) * 4;
  [120, 320, 520].forEach(lx => {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, 28);
    ctx.lineTo(lx + sway, 46);
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(lx + sway - 10, 46, 20, 22);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(lx + sway - 8, 44, 16, 4);
    ctx.fillRect(lx + sway - 8, 68, 16, 4);
  });

  // Wooden Fighting Dojo floor
  ctx.fillStyle = '#78350f';
  ctx.fillRect(0, FD_GROUND_Y, FD_ARENA_W, FD_ARENA_H - FD_GROUND_Y);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, FD_GROUND_Y, FD_ARENA_W, 8);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, FD_GROUND_Y + 8, FD_ARENA_W, 3);

  ctx.strokeStyle = 'rgba(69, 26, 3, 0.5)';
  ctx.lineWidth = 2;
  for (let gx = 40; gx < FD_ARENA_W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, FD_GROUND_Y + 11);
    ctx.lineTo(gx - 22, FD_ARENA_H);
    ctx.stroke();
  }

  // Draw fighters
  fdState.fighters.forEach(f => {
    const shadowScale = Math.max(0.45, 1 - (FD_GROUND_Y - f.y) / 170);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
    ctx.beginPath();
    ctx.ellipse(f.x, FD_GROUND_Y + 5, 26 * shadowScale, 7 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = f.slot === 1 ? '#38bdf8' : '#f43f5e';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    const tag = f.slot === 1 ? 'P1' : (fdState.mode === 'CPU' ? 'CPU' : 'P2');
    ctx.fillText(tag, f.x, f.y - (f.ducking ? 46 : 74));

    const off = getFighterOffscreenCanvas(f.id);
    const drawW = 68;
    const drawH = (f.ducking && f.grounded) ? 42 : 68;
    const lungeX = (f.action === 'short' && f.actionFrame >= 3 && f.actionFrame <= 11) ? f.facing * 12 : 0;

    ctx.save();
    ctx.translate(Math.round(f.x + lungeX), Math.round(f.y));
    if (f.action === 'ko') {
      ctx.rotate(-f.facing * Math.PI / 2);
      ctx.translate(0, -18);
    }
    if (f.facing < 0) ctx.scale(-1, 1);

    if (f.flashTimer > 0 && Math.floor(f.flashTimer) % 2 === 0) {
      ctx.filter = 'brightness(2.4)';
    }

    if (off) {
      ctx.drawImage(off, -drawW / 2, -drawH, drawW, drawH);
    } else {
      ctx.fillStyle = f.slot === 1 ? '#38bdf8' : '#f43f5e';
      ctx.fillRect(-20, -drawH, 40, drawH);
    }
    ctx.restore();

    if (f.action === 'short' && f.actionFrame >= 4 && f.actionFrame <= 11) {
      ctx.save();
      ctx.strokeStyle = f.stats.chiColor;
      ctx.lineWidth = 5;
      const sx = f.x + f.facing * 32;
      const sy = f.ducking ? (f.y - 16) : (f.y - 38);
      ctx.beginPath();
      if (f.facing > 0) ctx.arc(sx, sy, 22, -Math.PI * 0.45, Math.PI * 0.45);
      else ctx.arc(sx, sy, 22, Math.PI * 0.55, Math.PI * 1.45);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx + f.facing * 14 - 5, sy - 5, 10, 10);
      ctx.restore();
    }

    if (f.action === 'long' && f.actionFrame < 8) {
      ctx.fillStyle = f.stats.chiColor;
      ctx.beginPath();
      ctx.arc(f.x + f.facing * 26, f.ducking ? f.y - 18 : f.y - 42, 10 - f.actionFrame * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Draw projectiles (Chi / Aura waves)
  fdState.projectiles.forEach(pr => {
    ctx.save();
    ctx.fillStyle = pr.color;
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, pr.r + 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, pr.r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pr.color;
    ctx.fillRect(pr.x - Math.sign(pr.vx) * 20, pr.y - 4, Math.sign(pr.vx) * 16, 8);
    ctx.restore();
  });

  fdState.sparks.forEach(sp => {
    ctx.fillStyle = sp.color;
    ctx.fillRect(Math.round(sp.x - sp.size / 2), Math.round(sp.y - sp.size / 2), Math.round(sp.size), Math.round(sp.size));
  });

  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  fdState.floats.forEach(fl => {
    ctx.fillStyle = '#0f172a';
    ctx.fillText(fl.text, Math.round(fl.x) + 1, Math.round(fl.y) + 1);
    ctx.fillStyle = fl.color;
    ctx.fillText(fl.text, Math.round(fl.x), Math.round(fl.y));
  });

  if (fdState.bannerText) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.fillRect(80, 118, FD_ARENA_W - 160, 56);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.strokeRect(80, 118, FD_ARENA_W - 160, 56);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 18px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(fdState.bannerText, FD_ARENA_W / 2, 154);
  }

  ctx.restore();
}

function fightingDojoAnimationLoop(now) {
  if (!fdState.open || !fdState.inMatch) {
    fdState.rafId = null;
    return;
  }
  const dtMs = fdState.lastTime ? Math.min(40, now - fdState.lastTime) : 16.67;
  fdState.lastTime = now;
  const dtScale = dtMs / 16.67;

  updateFightingDojoSimulation(dtScale);
  drawFightingDojoArenaCanvas();

  fdState.rafId = requestAnimationFrame(fightingDojoAnimationLoop);
}

/********************************************************************
 * 5. DOJO LOBBY, CHARACTER SELECT & MODAL WIRING
 ********************************************************************/
function syncFightingDojoArenaHUD() {
  if (fdState.fighters.length < 2) return;
  const [f1, f2] = fdState.fighters;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setW = (id, pct) => { const el = document.getElementById(id); if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`; };

  setTxt('fdP1HudName', `P1: ${f1.name}`);
  setTxt('fdP2HudName', `${fdState.mode === 'CPU' ? 'CPU' : 'P2'}: ${f2.name}`);
  setTxt('fdRoundTimerText', String(fdState.roundTimer).padStart(2, '0'));
  setTxt('fdRoundCountText', `R${fdState.roundNum}`);
  setTxt('fdP1WinsStars', '★'.repeat(fdState.p1Wins) + '☆'.repeat(Math.max(0, 2 - fdState.p1Wins)));
  setTxt('fdP2WinsStars', '★'.repeat(fdState.p2Wins) + '☆'.repeat(Math.max(0, 2 - fdState.p2Wins)));

  setW('fdP1HpBar', (f1.hp / f1.maxHp) * 100);
  setW('fdP2HpBar', (f2.hp / f2.maxHp) * 100);
  setW('fdP1ChiBar', (f1.chi / f1.maxChi) * 100);
  setW('fdP2ChiBar', (f2.chi / f2.maxChi) * 100);
}

function startFightingDojoRound() {
  const fighters = getCaughtFightingPokemon();
  const m1 = fighters.find(m => m.id === fdState.p1ChoiceId) || fighters[0];
  const m2 = fighters.find(m => m.id === fdState.p2ChoiceId) || fighters[0];
  if (!m1 || !m2) return;

  fdState.fighters = [
    createFighterRuntime(1, m1, 150, 1),
    createFighterRuntime(2, m2, FD_ARENA_W - 150, -1)
  ];
  fdState.projectiles = [];
  fdState.sparks = [];
  fdState.floats = [];
  fdState.roundTimer = 99;
  fdState.timerAccum = 0;
  fdState.phase = 'INTRO';
  fdState.phaseTimer = 75;
  fdState.bannerText = `ROUND ${fdState.roundNum}`;

  const postBar = document.getElementById('fdPostMatchBar');
  if (postBar) postBar.classList.add('hidden');

  syncFightingDojoArenaHUD();
}

function startFightingDojoMatch() {
  const fighters = getCaughtFightingPokemon();
  if (fighters.length === 0) return;

  fdState.roundNum = 1;
  fdState.p1Wins = 0;
  fdState.p2Wins = 0;
  fdState.inMatch = true;
  fdState.keys = {};
  fdState.lastTime = 0;

  document.getElementById('fdLobbyView')?.classList.add('hidden');
  document.getElementById('fdArenaView')?.classList.remove('hidden');

  const p2Ctrl = document.getElementById('fdP2ControlsHint');
  if (p2Ctrl) {
    p2Ctrl.textContent = fdState.mode === 'PVP'
      ? 'P2: ←/→ Move • ↑ Jump • ↓ Duck • K Short • L Long'
      : 'CPU OPPONENT ACTIVE (P1 can also use Arrows + J/K)';
  }

  startFightingDojoRound();
  if (!fdState.rafId) {
    fdState.rafId = requestAnimationFrame(fightingDojoAnimationLoop);
  }
}

function renderFightingDojoLobbyUI() {
  const fighters = getCaughtFightingPokemon();
  const rosterGrid = document.getElementById('fdRosterGrid');
  const emptyNotice = document.getElementById('fdEmptyNotice');
  const startBtn = document.getElementById('fdStartMatchBtn');

  const btnCpu = document.getElementById('fdModeCpuBtn');
  const btnPvp = document.getElementById('fdModePvpBtn');
  if (btnCpu) btnCpu.className = `pixel-btn text-[8px] sm:text-[9px] px-3 py-1.5 font-bold ${fdState.mode === 'CPU' ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-200'}`;
  if (btnPvp) btnPvp.className = `pixel-btn text-[8px] sm:text-[9px] px-3 py-1.5 font-bold ${fdState.mode === 'PVP' ? 'bg-rose-600 text-white' : 'bg-slate-700 text-slate-200'}`;

  const p1Box = document.getElementById('fdP1SelectBox');
  const p2Box = document.getElementById('fdP2SelectBox');
  if (p1Box) p1Box.className = `rounded border-2 p-2 flex items-center gap-2 cursor-pointer ${fdState.selectSlot === 1 ? 'border-sky-400 bg-sky-950/80 ring-2 ring-sky-400' : 'border-slate-600 bg-slate-900/70'}`;
  if (p2Box) p2Box.className = `rounded border-2 p-2 flex items-center gap-2 cursor-pointer ${fdState.selectSlot === 2 ? 'border-rose-400 bg-rose-950/80 ring-2 ring-rose-400' : 'border-slate-600 bg-slate-900/70'}`;

  const p2Role = document.getElementById('fdP2SlotRole');
  if (p2Role) p2Role.textContent = fdState.mode === 'CPU' ? 'CPU OPPONENT' : 'PLAYER 2';

  if (fighters.length === 0) {
    if (emptyNotice) emptyNotice.classList.remove('hidden');
    if (rosterGrid) rosterGrid.innerHTML = '';
    if (startBtn) {
      startBtn.disabled = true;
      startBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    const p1Name = document.getElementById('fdP1PreviewName');
    const p2Name = document.getElementById('fdP2PreviewName');
    if (p1Name) p1Name.textContent = 'LOCKED';
    if (p2Name) p2Name.textContent = 'LOCKED';
    return;
  }

  if (emptyNotice) emptyNotice.classList.add('hidden');
  if (startBtn) {
    startBtn.disabled = false;
    startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  }

  if (!fighters.some(m => m.id === fdState.p1ChoiceId)) fdState.p1ChoiceId = fighters[0].id;
  if (!fighters.some(m => m.id === fdState.p2ChoiceId)) {
    fdState.p2ChoiceId = fighters.length > 1 ? fighters[1].id : fighters[0].id;
  }

  const m1 = fighters.find(m => m.id === fdState.p1ChoiceId) || fighters[0];
  const m2 = fighters.find(m => m.id === fdState.p2ChoiceId) || fighters[0];

  const renderSvgSafe = (m) => (typeof renderMonsterSVG === 'function' ? renderMonsterSVG(m) : '');
  const p1Spr = document.getElementById('fdP1PreviewSprite');
  const p2Spr = document.getElementById('fdP2PreviewSprite');
  if (p1Spr) p1Spr.innerHTML = renderSvgSafe(m1);
  if (p2Spr) p2Spr.innerHTML = renderSvgSafe(m2);

  const s1 = computeFighterStats(m1);
  const s2 = computeFighterStats(m2);
  document.getElementById('fdP1PreviewName').textContent = (m1.name || m1.id).toUpperCase();
  document.getElementById('fdP1PreviewStats').textContent = `SHORT:${s1.shortDmg} LONG:${s1.longDmg} SPD:${s1.speed}`;
  document.getElementById('fdP2PreviewName').textContent = (m2.name || m2.id).toUpperCase();
  document.getElementById('fdP2PreviewStats').textContent = `SHORT:${s2.shortDmg} LONG:${s2.longDmg} SPD:${s2.speed}`;

  if (!rosterGrid) return;
  rosterGrid.innerHTML = '';
  const frag = document.createDocumentFragment();
  fighters.forEach(mon => {
    const isP1 = mon.id === fdState.p1ChoiceId;
    const isP2 = mon.id === fdState.p2ChoiceId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rounded border-2 p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer transition ${
      isP1 && isP2
        ? 'border-amber-400 bg-amber-100'
        : isP1
          ? 'border-sky-500 bg-sky-100'
          : isP2
            ? 'border-rose-500 bg-rose-100'
            : 'border-slate-400 bg-slate-100 hover:border-amber-500 hover:bg-amber-50'
    }`;

    const badge = isP1 && isP2 ? 'P1+P2' : (isP1 ? 'P1' : (isP2 ? (fdState.mode === 'CPU' ? 'CPU' : 'P2') : ''));
    btn.innerHTML = `
      <div class="w-full flex justify-between items-center text-[6px] font-bold min-h-[10px]">
        <span class="text-slate-600">Lv${mon.level || 5}</span>
        ${badge ? `<span class="px-1 rounded bg-slate-900 text-amber-300">${badge}</span>` : ''}
      </div>
      <div class="w-11 h-11 bg-slate-900 border border-slate-700 rounded p-0.5 flex items-center justify-center">
        ${renderSvgSafe(mon)}
      </div>
      <div class="text-[7px] font-bold text-slate-900 truncate w-full">${(mon.name || mon.id).toUpperCase()}</div>
    `;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      if (fdState.selectSlot === 1) {
        fdState.p1ChoiceId = mon.id;
        if (fdState.mode === 'PVP') fdState.selectSlot = 2;
      } else {
        fdState.p2ChoiceId = mon.id;
      }
      renderFightingDojoLobbyUI();
    });
    frag.appendChild(btn);
  });
  rosterGrid.appendChild(frag);
}

function showFightingDojoLobby() {
  fdState.inMatch = false;
  if (fdState.rafId) {
    cancelAnimationFrame(fdState.rafId);
    fdState.rafId = null;
  }
  document.getElementById('fdArenaView')?.classList.add('hidden');
  document.getElementById('fdLobbyView')?.classList.remove('hidden');
  renderFightingDojoLobbyUI();
}

function openFightingDojoModal() {
  const modal = document.getElementById('fightingDojoModal');
  if (!modal) return;
  if (typeof sfx !== 'undefined') sfx.npcChime();

  fdState.open = true;
  fdState.selectSlot = 1;
  if (window.state) {
    window.state.busy = true;
    window.state.keysHeld = {};
  }

  showFightingDojoLobby();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeFightingDojoModal() {
  const modal = document.getElementById('fightingDojoModal');
  fdState.open = false;
  fdState.inMatch = false;
  fdState.keys = {};
  fdState.touchHold = { left: false, right: false, duck: false };
  if (fdState.rafId) {
    cancelAnimationFrame(fdState.rafId);
    fdState.rafId = null;
  }
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) {
    window.state.busy = false;
    window.state.keysHeld = {};
  }
  if (typeof sfx !== 'undefined') sfx.blip();
}

function initFightingDojo() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };

  bind('closeFightingDojoModalBtn', closeFightingDojoModal);
  bind('fdExitBtn', closeFightingDojoModal);
  bind('fdModeCpuBtn', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    fdState.mode = 'CPU';
    fdState.selectSlot = 1;
    renderFightingDojoLobbyUI();
  });
  bind('fdModePvpBtn', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    fdState.mode = 'PVP';
    renderFightingDojoLobbyUI();
  });
  bind('fdP1SelectBox', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    fdState.selectSlot = 1;
    renderFightingDojoLobbyUI();
  });
  bind('fdP2SelectBox', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    fdState.selectSlot = 2;
    renderFightingDojoLobbyUI();
  });
  bind('fdStartMatchBtn', () => {
    if (typeof sfx !== 'undefined') sfx.captureFanfare();
    startFightingDojoMatch();
  });
  bind('fdRematchBtn', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    startFightingDojoMatch();
  });
  bind('fdChangeFightersBtn', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    showFightingDojoLobby();
  });

  const bindHold = (id, prop) => {
    const el = document.getElementById(id);
    if (!el) return;
    const onDown = (e) => { e.preventDefault(); fdState.touchHold[prop] = true; };
    const onUp = () => { fdState.touchHold[prop] = false; };
    el.addEventListener('mousedown', onDown);
    el.addEventListener('touchstart', onDown, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
  };
  bindHold('fdBtnLeft', 'left');
  bindHold('fdBtnRight', 'right');
  bindHold('fdBtnDuck', 'duck');

  bind('fdBtnJump', () => {
    if (fdState.inMatch && fdState.phase === 'FIGHT' && fdState.fighters[0]) triggerFighterJump(fdState.fighters[0]);
  });
  bind('fdBtnShort', () => {
    if (fdState.inMatch && fdState.phase === 'FIGHT' && fdState.fighters[0]) triggerFighterShortAttack(fdState.fighters[0]);
  });
  bind('fdBtnLong', () => {
    if (fdState.inMatch && fdState.phase === 'FIGHT' && fdState.fighters[0]) triggerFighterLongAttack(fdState.fighters[0]);
  });

  window.addEventListener('keydown', (e) => {
    if (!fdState.open) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      closeFightingDojoModal();
      return;
    }
    if (!fdState.inMatch) return;

    const fightKeys = [
      'KeyA', 'KeyD', 'KeyW', 'KeyS', 'KeyF', 'KeyG', 'KeyJ', 'KeyK', 'KeyL',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Comma', 'Period', 'Numpad1', 'Numpad2', 'Space'
    ];
    if (fightKeys.includes(e.code)) e.preventDefault();

    const wasDown = Boolean(fdState.keys[e.code]);
    fdState.keys[e.code] = true;

    if (fdState.phase !== 'FIGHT' || fdState.fighters.length < 2 || wasDown) return;
    const [f1, f2] = fdState.fighters;

    if (e.code === 'KeyW' || (fdState.mode === 'CPU' && e.code === 'ArrowUp')) triggerFighterJump(f1);
    if (e.code === 'KeyF' || (fdState.mode === 'CPU' && e.code === 'KeyJ')) triggerFighterShortAttack(f1);
    if (e.code === 'KeyG' || (fdState.mode === 'CPU' && e.code === 'KeyK')) triggerFighterLongAttack(f1);

    if (fdState.mode === 'PVP') {
      if (e.code === 'ArrowUp') triggerFighterJump(f2);
      if (e.code === 'KeyK' || e.code === 'Comma' || e.code === 'Numpad1') triggerFighterShortAttack(f2);
      if (e.code === 'KeyL' || e.code === 'Period' || e.code === 'Numpad2') triggerFighterLongAttack(f2);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (!fdState.open) return;
    fdState.keys[e.code] = false;
  });
}