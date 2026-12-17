/********************************************************************
 * christmas.js
 * Finland 4x4 Christmas Tree Monument & Interactive Pokémon Sticker
 * Christmas Tree Decorator Game
 * - 4x4 Overworld Christmas Tree Monument in the center of FINLAND
 * - Access ALL Pokémon sprites (1,025 species) + Classic Ornaments
 *   as draggable stickers
 * - Change Sticker Size, Angle (Rotation), Flip X, and Layer Order
 * - Export final decorated Christmas tree as a high-res PNG image
 ********************************************************************/

const FINLAND_TREE_PLACEMENT = {
  x: 12,
  y: 7,
  w: 4,
  h: 4,
  doorX: 13,
  doorW: 2,
  doorY: 11
};

const XMAS_STORAGE_KEY = 'qm_finland_christmas_tree_v1';
const XMAS_CANVAS_W = 460;
const XMAS_CANVAS_H = 540;

const XMAS_ORNAMENT_SPRITES = {
  orn_red_bauble: {
    name: 'RED BAUBLE',
    palette: { r: '#ef4444', d: '#991b1b', l: '#fca5a5', w: '#ffffff', g: '#facc15' },
    grid: [
      ".......gg.......",
      "......gggg......",
      ".......gg.......",
      ".....rrrrrr.....",
      "....rrllllrr....",
      "...rrllwwrrrr...",
      "...rrllrrrrdd...",
      "...rrrrrrrrdd...",
      "...rrrrrrrrdd...",
      "...rrrrrrrddd...",
      "....rrrrrddd....",
      ".....dddddd.....",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  orn_gold_bell: {
    name: 'GOLD BELL',
    palette: { y: '#facc15', d: '#b45309', l: '#fef08a', r: '#ef4444', w: '#ffffff' },
    grid: [
      "......rrrr......",
      ".....rrrrrr.....",
      "......yyyy......",
      ".....yyllly.....",
      "....yylwyyyd....",
      "....yyllyyyd....",
      "...yyylyyyydd...",
      "...yyyyyyyydd...",
      "..yyyyyyyyyydd..",
      "..dddddddddddd..",
      ".......dd.......",
      "......dddd......",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  orn_candy_cane: {
    name: 'CANDY CANE',
    palette: { r: '#ef4444', w: '#f8fafc', d: '#cbd5e1' },
    grid: [
      ".....rrrr.......",
      "....rrwwrr......",
      "...rrw..wrr.....",
      "...ww....ww.....",
      "...rr....rr.....",
      ".........ww.....",
      ".........rr.....",
      ".........ww.....",
      ".........rr.....",
      ".........ww.....",
      ".........rr.....",
      ".........ww.....",
      ".........rr.....",
      ".........wd.....",
      "................",
      "................"
    ]
  },
  orn_snowflake: {
    name: 'SNOWFLAKE',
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
  orn_gift_box: {
    name: 'GIFT BOX',
    palette: { r: '#ef4444', d: '#991b1b', y: '#facc15', l: '#fef08a' },
    grid: [
      "....yy....yy....",
      "...ylly..ylly...",
      "....yyyyyyyy....",
      "..rrrrryyrrrrr..",
      "..rrrrryyrrrrr..",
      "..dddddyyddddd..",
      "...rrrryyrrrr...",
      "...rrrryyrrrr...",
      "...yyyyyyyyyy...",
      "...yyyyyyyyyy...",
      "...rrrryyrrrr...",
      "...rrrryyrrrr...",
      "...ddddyydddd...",
      "................",
      "................",
      "................"
    ]
  },
  orn_pokeball: {
    name: 'POKE BALL',
    palette: { r: '#ef4444', d: '#991b1b', w: '#f8fafc', g: '#cbd5e1', b: '#0f172a', y: '#fde047' },
    grid: [
      ".....bbbbbb.....",
      "...bbrrrrrrbb...",
      "..brrrrrrrrrrb..",
      "..brrrrrrrrrrb..",
      ".brrrrrrrrrrrdb.",
      ".brrrrrrrrrrrdb.",
      ".bbbbbbwwbbbbbb.",
      ".bbbbbwyywbbbbb.",
      ".bbbbbbwwbbbbbb.",
      ".bwwwwwwwwwwwgb.",
      ".bwwwwwwwwwwwgb.",
      "..bwwwwwwwwggb..",
      "..bwwwwwwwgggb..",
      "...bbggggggbb...",
      ".....bbbbbb.....",
      "................"
    ]
  }
};

const XMAS_BGM_TRACKS = [
  { label: 'FESTIVE TRACK 1', sources: ['audio/christams1.mp3', 'audio/christmas1.mp3', 'audios/christams1.mp3', 'audios/christmas1.mp3', 'christams1.mp3', 'christmas1.mp3'] },
  { label: 'FESTIVE TRACK 2', sources: ['audio/christmas2.mp3', 'audios/christmas2.mp3', 'christmas2.mp3'] },
  { label: 'FESTIVE TRACK 3', sources: ['audio/christmas3.mp3', 'audios/christmas3.mp3', 'christmas3.mp3'] }
];

let _xmasAudio = null;
let _xmasCurrentTrackIdx = -1;

function pickRandomChristmasTrackIndex() {
  if (XMAS_BGM_TRACKS.length <= 1) return 0;
  let nextIdx = Math.floor(Math.random() * XMAS_BGM_TRACKS.length);
  if (nextIdx === _xmasCurrentTrackIdx) {
    nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (XMAS_BGM_TRACKS.length - 1))) % XMAS_BGM_TRACKS.length;
  }
  return nextIdx;
}

function stopChristmasBgm() {
  if (_xmasAudio) {
    try {
      _xmasAudio.onended = null;
      _xmasAudio.pause();
      _xmasAudio.currentTime = 0;
    } catch (e) {}
  }
}

function playRandomChristmasBgm() {
  if (!_xmasModalOpen) return;
  if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;

  stopChristmasBgm();
  const trackIdx = pickRandomChristmasTrackIndex();
  _xmasCurrentTrackIdx = trackIdx;
  const track = XMAS_BGM_TRACKS[trackIdx];
  const songBtn = document.getElementById('xmasNextSongBtn');
  if (songBtn) songBtn.title = `Now playing: ${track.label} (Click to shuffle)`;

  const trySource = (srcIdx) => {
    if (!_xmasModalOpen || srcIdx >= track.sources.length) return;
    try {
      const audio = new Audio(track.sources[srcIdx]);
      audio.loop = false;
      audio.volume = 0.5;
      audio.onended = () => {
        if (_xmasModalOpen) playRandomChristmasBgm();
      };
      _xmasAudio = audio;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (_xmasAudio === audio && _xmasModalOpen) {
            trySource(srcIdx + 1);
          }
        });
      }
    } catch (e) {
      trySource(srcIdx + 1);
    }
  };

  trySource(0);
}
let _xmasModalOpen = false;
let _xmasWasOnMat = false;
let _xmasRafId = null;

// Decoration state
let _xmasStickers = [];
let _xmasSelectedId = null;
let _xmasNextStickerId = 1;
let _xmasUndoStack = [];
let _xmasBgTheme = 'AURORA';     // 'AURORA' | 'CABIN' | 'SNOWY' | 'MIDNIGHT'
let _xmasTopper = 'STAR';        // 'STAR' | 'POKEBALL' | 'SNOWFLAKE' | 'RIBBON'
let _xmasShowLights = true;
let _xmasShowSnow = true;
let _xmasShowCaption = true;
let _xmasCaptionText = 'MERRY CHRISTMAS!';
let _xmasPickerMode = 'ALL';     // 'ALL' | 'CAUGHT' | 'ORNAMENTS'
let _xmasPickerType = 'ALL';
let _xmasPickerLimit = 84;
let _xmasDragState = null;

const _xmasSpriteCanvasCache = new Map();
const _xmasSnowflakes = Array.from({ length: 42 }, (_, i) => ({
  x: (i * 53 + 17) % XMAS_CANVAS_W,
  y: (i * 71 + 29) % XMAS_CANVAS_H,
  size: (i % 3 === 0) ? 3 : 2,
  speed: 0.25 + (i % 5) * 0.14,
  drift: (i % 7) * 0.6
}));

/********************************************************************
 * PERSISTENCE
 ********************************************************************/
function loadChristmasTreeState() {
  try {
    const raw = localStorage.getItem(XMAS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.stickers)) {
      _xmasStickers = parsed.stickers.filter(s => s && s.kind && s.refId).map(s => ({
        id: s.id || _xmasNextStickerId++,
        kind: s.kind,
        refId: s.refId,
        label: s.label || s.refId.toUpperCase(),
        x: Number(s.x) || XMAS_CANVAS_W / 2,
        y: Number(s.y) || XMAS_CANVAS_H / 2,
        size: Math.max(20, Math.min(180, Number(s.size) || 56)),
        angle: Number(s.angle) || 0,
        flipX: Boolean(s.flipX)
      }));
      const maxId = _xmasStickers.reduce((m, s) => Math.max(m, s.id || 0), 0);
      _xmasNextStickerId = maxId + 1;
    }
    if (parsed.bgTheme) _xmasBgTheme = parsed.bgTheme;
    if (parsed.topper) _xmasTopper = parsed.topper;
    if (typeof parsed.showLights === 'boolean') _xmasShowLights = parsed.showLights;
    if (typeof parsed.showSnow === 'boolean') _xmasShowSnow = parsed.showSnow;
    if (typeof parsed.showCaption === 'boolean') _xmasShowCaption = parsed.showCaption;
    if (typeof parsed.captionText === 'string') _xmasCaptionText = parsed.captionText;
  } catch (e) {}
}

function saveChristmasTreeState() {
  try {
    localStorage.setItem(XMAS_STORAGE_KEY, JSON.stringify({
      stickers: _xmasStickers,
      bgTheme: _xmasBgTheme,
      topper: _xmasTopper,
      showLights: _xmasShowLights,
      showSnow: _xmasShowSnow,
      showCaption: _xmasShowCaption,
      captionText: _xmasCaptionText
    }));
  } catch (e) {}
}

function pushChristmasUndoSnapshot() {
  _xmasUndoStack.push(JSON.stringify(_xmasStickers));
  if (_xmasUndoStack.length > 30) _xmasUndoStack.shift();
}

/********************************************************************
 * SPRITE RESOLUTION & OFFSCREEN PIXEL CANVAS CACHE
 ********************************************************************/
function getChristmasSpritePixelData(kind, refId) {
  if (kind === 'ORNAMENT') {
    return XMAS_ORNAMENT_SPRITES[refId] || null;
  }
  const cleanId = String(refId || '').toLowerCase();
  if (typeof getMonsterPixelData === 'function') {
    const d = getMonsterPixelData(cleanId);
    if (d && d.grid && d.palette) return d;
  }
  if (typeof state !== 'undefined' && state && state.customSprites && state.customSprites[cleanId]) {
    const d = state.customSprites[cleanId];
    if (d && d.grid && d.palette) return d;
  }
  if (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS && DEFAULT_MONSTER_PIXELS[cleanId]) {
    return DEFAULT_MONSTER_PIXELS[cleanId];
  }
  return null;
}

function getChristmasSpriteOffscreenCanvas(kind, refId) {
  const key = `${kind}:${refId}`;
  if (_xmasSpriteCanvasCache.has(key)) return _xmasSpriteCanvasCache.get(key);

  const art = getChristmasSpritePixelData(kind, refId);
  if (!art || !Array.isArray(art.grid) || !art.palette) return null;

  const cvs = document.createElement('canvas');
  cvs.width = 16;
  cvs.height = 16;
  const ctx = cvs.getContext('2d');
  for (let r = 0; r < 16; r++) {
    const row = art.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && art.palette[ch]) {
        ctx.fillStyle = art.palette[ch];
        ctx.fillRect(c, r, 1, 1);
      }
    }
  }
  _xmasSpriteCanvasCache.set(key, cvs);
  return cvs;
}

function renderChristmasOrnamentSVG(ornKey) {
  const art = XMAS_ORNAMENT_SPRITES[ornKey];
  if (!art) return '';
  let rects = '';
  for (let r = 0; r < 16; r++) {
    const row = art.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && art.palette[ch]) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="${art.palette[ch]}"/>`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" class="w-full h-full">${rects}</svg>`;
}

/********************************************************************
 * OVERWORLD 4x4 CHRISTMAS TREE MONUMENT IN FINLAND
 ********************************************************************/
function isFinlandChristmasMap() {
  if (typeof state === 'undefined' || !state) return false;
  return String(state.currentMapId || '').toUpperCase() === 'FINLAND';
}

function isChristmasTreeBlockedTile(col, row) {
  if (!isFinlandChristmasMap()) return false;
  const p = FINLAND_TREE_PLACEMENT;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isChristmasTreeEntranceTile(col, row) {
  if (!isFinlandChristmasMap()) return false;
  const p = FINLAND_TREE_PLACEMENT;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtChristmasTreeEntrance() {
  if (!isFinlandChristmasMap() || !state.playerWorld) return false;
  const p = FINLAND_TREE_PLACEMENT;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isChristmasTreeEntranceTile(pw.gridX, pw.gridY);
  const facingTree = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingTree;
}

function pollChristmasTreeEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _xmasWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isChristmasTreeEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_xmasWasOnMat && !state.busy && !_xmasModalOpen) {
    _xmasWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openChristmasTreeModal();
  } else if (!onMat) {
    _xmasWasOnMat = false;
  }
}

function drawChristmasTreeMonumentOnCanvas(ctx) {
  if (!isFinlandChristmasMap()) return;
  const nowMs = performance.now();
  const p = FINLAND_TREE_PLACEMENT;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts; // 128
  const h = p.h * ts; // 128
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const cx = x + w / 2;

  ctx.save();

  // 1. Pulsing festive twin-tile entrance doorway mat at (13..14, 11)
  const pulse = Math.sin(nowMs / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(dx + 1, dy + 1, dw - 2, ts - 2);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 4, dy + 4, dw - 8, ts - 8);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(dx + 8, dy + 8, dw - 16, ts - 16);
  // Glowing festive threshold arrow/star on the door mat
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + Math.floor(dw / 2) - 6, dy + 12, 12, 8);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(dx + Math.floor(dw / 2) - 3, dy + 14, 6, 4);

  // 2. Soft snowy plaza base & shadow under the 4x4 tree
  ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
  ctx.fillRect(x + 10, y + h - 10, w - 20, 10);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 14, y + h - 14, w - 28, 10);
  ctx.fillStyle = '#bae6fd';
  ctx.fillRect(x + 18, y + h - 6, w - 36, 4);

  // 3. Sturdy wooden trunk
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 12, y + h - 28, 24, 18);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx + 4, y + h - 28, 8, 18);

  // 4. Wrapped presents around the base
  const gifts = [
    { gx: x + 22, gy: y + h - 22, gw: 16, gh: 12, body: '#ef4444', rib: '#facc15' },
    { gx: x + 40, gy: y + h - 18, gw: 14, gh: 10, body: '#3b82f6', rib: '#f8fafc' },
    { gx: x + w - 38, gy: y + h - 22, gw: 16, gh: 12, body: '#a855f7', rib: '#fde047' },
    { gx: x + w - 54, gy: y + h - 18, gw: 14, gh: 10, body: '#ec4899', rib: '#fef08a' }
  ];
  gifts.forEach(g => {
    ctx.fillStyle = g.body;
    ctx.fillRect(g.gx, g.gy, g.gw, g.gh);
    ctx.fillStyle = g.rib;
    ctx.fillRect(g.gx + Math.floor(g.gw / 2) - 1, g.gy, 3, g.gh);
    ctx.fillRect(g.gx, g.gy + Math.floor(g.gh / 2) - 1, g.gw, 2);
  });

  // 5. Four layered pixel-stepped evergreen tiers (rich emerald/pine + snow tips)
  const tiers = [
    { topY: y + 72, botY: y + 104, halfW: 54 },
    { topY: y + 50, botY: y + 80,  halfW: 44 },
    { topY: y + 30, botY: y + 58,  halfW: 32 },
    { topY: y + 14, botY: y + 38,  halfW: 20 }
  ];
  tiers.forEach(t => {
    const rows = Math.floor((t.botY - t.topY) / 4);
    for (let i = 0; i < rows; i++) {
      const ratio = (i + 1) / rows;
      const hw = Math.max(4, Math.round(t.halfW * ratio / 2) * 2);
      const ry = t.topY + i * 4;
      ctx.fillStyle = i < 2 ? '#22c55e' : (i === rows - 1 ? '#14532d' : '#15803d');
      ctx.fillRect(cx - hw, ry, hw * 2, 4);
      // Darker right-side shading
      ctx.fillStyle = '#14532d';
      ctx.fillRect(cx + Math.round(hw * 0.45), ry, Math.max(2, Math.round(hw * 0.55)), 4);
      // Snow-dusted tips on bottom lip of each tier
      if (i === rows - 1) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(cx - hw, ry, 6, 3);
        ctx.fillRect(cx + hw - 6, ry, 6, 3);
        ctx.fillRect(cx - Math.round(hw * 0.4), ry + 1, 8, 2);
        ctx.fillRect(cx + Math.round(hw * 0.2), ry + 1, 8, 2);
      }
    }
  });

  // 6. Twinkling fairy lights across the tree
  const lightColors = ['#ef4444', '#facc15', '#38bdf8', '#f472b6', '#4ade80'];
  const phase = Math.floor(nowMs / 320);
  const bulbs = [
    [0, 30], [-10, 42], [10, 44], [-20, 56], [0, 54], [20, 58],
    [-28, 72], [-8, 70], [12, 72], [30, 74],
    [-38, 90], [-18, 88], [4, 92], [22, 88], [40, 92]
  ];
  bulbs.forEach(([ox, oy], idx) => {
    const col = lightColors[(idx + phase) % lightColors.length];
    const bright = (idx + phase) % 2 === 0;
    ctx.fillStyle = col;
    ctx.fillRect(cx + ox - 2, y + oy - 2, 4, 4);
    if (bright) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(cx + ox - 1, y + oy - 1, 2, 2);
    }
  });

  // 7. Miniature preview of the player's placed stickers right on Finland's overworld tree!
  if (Array.isArray(_xmasStickers) && _xmasStickers.length > 0) {
    _xmasStickers.slice(0, 14).forEach(st => {
      const spr = getChristmasSpriteOffscreenCanvas(st.kind, st.refId);
      if (!spr) return;
      const nx = (st.x / XMAS_CANVAS_W);
      const ny = (st.y / XMAS_CANVAS_H);
      const sx = x + Math.round(nx * w) - 6;
      const sy = y + Math.round(ny * h) - 6;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spr, sx, sy, 12, 12);
    });
  }

  // 8. Glowing 5-point pixel Star Topper
  const starGlow = 0.25 + Math.sin(nowMs / 220) * 0.14;
  ctx.fillStyle = `rgba(250, 204, 21, ${starGlow.toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(cx, y + 10, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#facc15';
  ctx.fillRect(cx - 2, y + 2, 4, 16);
  ctx.fillRect(cx - 8, y + 8, 16, 4);
  ctx.fillRect(cx - 5, y + 5, 10, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - 2, y + 8, 4, 4);

  ctx.restore();
  pollChristmasTreeEntranceStep();
}

/********************************************************************
 * CANVAS RENDERING FOR DECORATION STUDIO & HIGH-RES PNG EXPORT
 ********************************************************************/
function drawChristmasSceneOnCanvas(ctx, W, H, animTick, includeSelection = true) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Background Theme
  if (_xmasBgTheme === 'AURORA') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#020617');
    grad.addColorStop(0.45, '#0f172a');
    grad.addColorStop(0.78, '#1e3a8a');
    grad.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Shimmering Lapland Aurora Ribbons
    const wave = animTick / 900;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 0 ? 'rgba(52, 211, 153, 0.24)' : (i === 1 ? 'rgba(56, 189, 248, 0.20)' : 'rgba(168, 85, 247, 0.16)');
      ctx.beginPath();
      ctx.moveTo(0, 75 + i * 32);
      for (let px = 0; px <= W; px += 20) {
        const py = 70 + i * 28 + Math.sin(px * 0.018 + wave + i * 1.4) * 20;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(W, 135 + i * 28);
      ctx.lineTo(0, 135 + i * 28);
      ctx.closePath();
      ctx.fill();
    }
    // Twinkling Arctic Stars
    for (let s = 0; s < 28; s++) {
      const sx = (s * 83 + 19) % W;
      const sy = (s * 47 + 13) % 190;
      const tw = (Math.floor(animTick / 400) + s) % 3 === 0 ? 3 : 2;
      ctx.fillStyle = s % 4 === 0 ? '#fef08a' : '#f8fafc';
      ctx.fillRect(sx, sy, tw, tw);
    }
    // Snowy Lapland ground hill
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.ellipse(W / 2, H + 15, W * 0.72, 108, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(W / 2, H + 26, W * 0.65, 92, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (_xmasBgTheme === 'CABIN') {
    // Cozy warm Finnish log cabin interior
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, 0, W, H);
    for (let ry = 0; ry < H - 100; ry += 28) {
      ctx.fillStyle = (ry / 28) % 2 === 0 ? '#92400e' : '#78350f';
      ctx.fillRect(0, ry, W, 26);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, ry + 26, W, 2);
    }
    // Frosty cabin window on upper-left
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(26, 36, 76, 76);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(42, 52, 4, 4);
    ctx.fillRect(78, 66, 3, 3);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 36, 76, 76);
    ctx.beginPath();
    ctx.moveTo(64, 36); ctx.lineTo(64, 112);
    ctx.moveTo(26, 74); ctx.lineTo(102, 74);
    ctx.stroke();
    // Wooden floor + festive red rug
    ctx.fillStyle = '#451a03';
    ctx.fillRect(0, H - 102, W, 102);
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.ellipse(W / 2, H - 48, 175, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (_xmasBgTheme === 'SNOWY') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(0.65, '#38bdf8');
    grad.addColorStop(1, '#f8fafc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    // Distant pine silhouettes
    ctx.fillStyle = '#0f766e';
    for (let i = 0; i < 7; i++) {
      const bx = i * 74 + 14;
      ctx.beginPath();
      ctx.moveTo(bx, H - 145);
      ctx.lineTo(bx - 32, H - 72);
      ctx.lineTo(bx + 32, H - 72);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, H - 92, W, 92);
  } else {
    // MIDNIGHT STARRY GOLD
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#090d16');
    grad.addColorStop(0.75, '#1e1b4b');
    grad.addColorStop(1, '#312e81');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    for (let s = 0; s < 40; s++) {
      const sx = (s * 73 + 11) % W;
      const sy = (s * 59 + 17) % (H - 90);
      ctx.fillStyle = s % 2 === 0 ? '#fde047' : '#ffffff';
      ctx.fillRect(sx, sy, (s % 3) + 1, (s % 3) + 1);
    }
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, H - 86, W, 86);
  }

  const cx = W / 2;

  // 2. Tree Base Shadow, Trunk & Gift Boxes
  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.beginPath();
  ctx.ellipse(cx, H - 56, 128, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wooden trunk
  ctx.fillStyle = '#78350f';
  ctx.fillRect(cx - 26, H - 122, 52, 66);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(cx + 8, H - 122, 18, 66);

  // Wrapped presents at the tree base
  const baseGifts = [
    { gx: cx - 128, gy: H - 94, gw: 50, gh: 38, c: '#dc2626', r: '#facc15' },
    { gx: cx - 72,  gy: H - 84, gw: 42, gh: 30, c: '#2563eb', r: '#f8fafc' },
    { gx: cx + 34,  gy: H - 86, gw: 44, gh: 32, c: '#9333ea', r: '#fde047' },
    { gx: cx + 82,  gy: H - 96, gw: 50, gh: 40, c: '#e11d48', r: '#fef08a' }
  ];
  baseGifts.forEach(g => {
    ctx.fillStyle = g.c;
    ctx.fillRect(g.gx, g.gy, g.gw, g.gh);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(g.gx + g.gw - 10, g.gy, 10, g.gh);
    ctx.fillStyle = g.r;
    ctx.fillRect(g.gx + Math.floor(g.gw / 2) - 4, g.gy, 8, g.gh);
    ctx.fillRect(g.gx, g.gy + Math.floor(g.gh / 2) - 3, g.gw, 6);
    // Gift bow
    ctx.fillRect(g.gx + Math.floor(g.gw / 2) - 9, g.gy - 5, 7, 5);
    ctx.fillRect(g.gx + Math.floor(g.gw / 2) + 2, g.gy - 5, 7, 5);
  });

  // 3. Giant Pixel-Stepped 5-Tier Christmas Tree Foliage
  const treeTiers = [
    { topY: 320, botY: 432, halfW: 168 },
    { topY: 248, botY: 348, halfW: 142 },
    { topY: 184, botY: 274, halfW: 112 },
    { topY: 128, botY: 208, halfW: 82  },
    { topY: 82,  botY: 148, halfW: 52  }
  ];

  treeTiers.forEach((t, tIdx) => {
    const stepH = 8;
    const rows = Math.floor((t.botY - t.topY) / stepH);
    for (let i = 0; i < rows; i++) {
      const ratio = (i + 1) / rows;
      const hw = Math.max(8, Math.round((t.halfW * ratio) / 4) * 4);
      const ry = t.topY + i * stepH;
      // Rich pine body
      ctx.fillStyle = i < 2 ? '#22c55e' : (i === rows - 1 ? '#14532d' : '#15803d');
      ctx.fillRect(cx - hw, ry, hw * 2, stepH);
      // Left-side warm highlight
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(cx - hw, ry, Math.max(8, Math.round(hw * 0.2)), stepH - 2);
      // Right-side deep pine shadow
      ctx.fillStyle = '#14532d';
      ctx.fillRect(cx + Math.round(hw * 0.42), ry, Math.max(8, Math.round(hw * 0.58)), stepH);
      // Snow frosting on outer bough tips
      if (i >= rows - 2) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(cx - hw, ry + 2, 16, 4);
        ctx.fillRect(cx + hw - 16, ry + 2, 16, 4);
        if (i === rows - 1) {
          ctx.fillRect(cx - Math.round(hw * 0.45), ry + 3, 20, 4);
          ctx.fillRect(cx + Math.round(hw * 0.2), ry + 3, 20, 4);
        }
      }
    }
    // Golden tinsel garland across each tier
    if (tIdx < 4) {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      const gy = t.botY - 22;
      const span = t.halfW * 0.72;
      ctx.moveTo(cx - span, gy - 10);
      ctx.quadraticCurveTo(cx, gy + 16, cx + span, gy - 10);
      ctx.stroke();
    }
  });

  // 4. Twinkling Christmas Fairy Lights
  if (_xmasShowLights) {
    const bulbCols = ['#ef4444', '#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c'];
    const phase = Math.floor(animTick / 360);
    const bulbCoords = [
      [0, 118], [-24, 146], [24, 150],
      [-52, 186], [-8, 178], [46, 188],
      [-78, 240], [-28, 232], [22, 238], [76, 244],
      [-104, 304], [-50, 294], [6, 302], [58, 296], [108, 308],
      [-132, 378], [-76, 368], [-22, 378], [32, 370], [86, 376], [134, 382],
      [-118, 412], [-42, 414], [44, 412], [116, 414]
    ];
    bulbCoords.forEach(([ox, oy], idx) => {
      const col = bulbCols[(idx + phase) % bulbCols.length];
      const glow = (idx + phase) % 2 === 0;
      if (glow) {
        ctx.fillStyle = col + '55';
        ctx.beginPath();
        ctx.arc(cx + ox, oy, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = col;
      ctx.fillRect(cx + ox - 4, oy - 4, 8, 8);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx + ox - 2, oy - 2, 3, 3);
    });
  }

  // 5. Tree Topper
  const ty = 74;
  if (_xmasTopper === 'STAR') {
    const gA = 0.25 + Math.sin(animTick / 260) * 0.12;
    ctx.fillStyle = `rgba(250, 204, 21, ${gA.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(cx, ty, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? 22 : 9;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const sx = cx + Math.cos(a) * rad;
      const sy = ty + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(cx - 4, ty - 4, 8, 8);
  } else if (_xmasTopper === 'POKEBALL') {
    const spr = getChristmasSpriteOffscreenCanvas('ORNAMENT', 'orn_pokeball');
    if (spr) ctx.drawImage(spr, cx - 22, ty - 22, 44, 44);
  } else if (_xmasTopper === 'SNOWFLAKE') {
    const spr = getChristmasSpriteOffscreenCanvas('ORNAMENT', 'orn_snowflake');
    if (spr) ctx.drawImage(spr, cx - 22, ty - 22, 44, 44);
  } else {
    // Festive Red & Gold Ribbon Bow
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(cx - 24, ty - 10, 18, 16);
    ctx.fillRect(cx + 6, ty - 10, 18, 16);
    ctx.fillRect(cx - 14, ty + 4, 8, 18);
    ctx.fillRect(cx + 6, ty + 4, 8, 18);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 7, ty - 8, 14, 14);
  }

  // 6. User-Placed Pokémon & Ornament Stickers (with size, angle & flipX!)
  _xmasStickers.forEach(st => {
    const spr = getChristmasSpriteOffscreenCanvas(st.kind, st.refId);
    if (!spr) return;
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(((st.angle || 0) * Math.PI) / 180);
    if (st.flipX) ctx.scale(-1, 1);

    // Subtle festive drop shadow so stickers pop nicely off pine branches
    ctx.shadowColor = 'rgba(15, 23, 42, 0.55)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(spr, -st.size / 2, -st.size / 2, st.size, st.size);
    ctx.restore();

    // Selection frame (never rendered in PNG export)
    if (includeSelection && st.id === _xmasSelectedId) {
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate(((st.angle || 0) * Math.PI) / 180);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.strokeRect(-st.size / 2 - 3, -st.size / 2 - 3, st.size + 6, st.size + 6);
      ctx.setLineDash([]);
      // Corner indicator dots
      ctx.fillStyle = '#facc15';
      const r = st.size / 2 + 3;
      [[-r, -r], [r, -r], [-r, r], [r, r]].forEach(([hx, hy]) => {
        ctx.fillRect(hx - 3, hy - 3, 6, 6);
      });
      ctx.restore();
    }
  });

  // 7. Gentle Animated Falling Snow
  if (_xmasShowSnow) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    _xmasSnowflakes.forEach(fl => {
      const fy = (fl.y + animTick * 0.035 * fl.speed) % H;
      const fx = (fl.x + Math.sin(animTick / 700 + fl.drift) * 14 + W) % W;
      ctx.fillRect(Math.round(fx), Math.round(fy), fl.size, fl.size);
    });
  }

  // 8. Optional Festive Banner Caption
  if (_xmasShowCaption && _xmasCaptionText.trim()) {
    const text = _xmasCaptionText.trim().slice(0, 34);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fillRect(28, 12, W - 56, 30);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 12, W - 56, 30);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 11px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, 28);
    ctx.restore();
  }

  ctx.restore();
}

/********************************************************************
 * INTERACTIVE MODAL UI & CONTROLS
 ********************************************************************/
function getSelectedChristmasSticker() {
  if (_xmasSelectedId === null) return null;
  return _xmasStickers.find(s => s.id === _xmasSelectedId) || null;
}

function updateChristmasInspectorUI() {
  const sel = getSelectedChristmasSticker();
  const emptyEl = document.getElementById('xmasInspectorEmpty');
  const controlsEl = document.getElementById('xmasInspectorControls');
  const nameEl = document.getElementById('xmasSelName');
  const sizeSlider = document.getElementById('xmasSizeSlider');
  const sizeVal = document.getElementById('xmasSizeVal');
  const angleSlider = document.getElementById('xmasAngleSlider');
  const angleVal = document.getElementById('xmasAngleVal');
  const countEl = document.getElementById('xmasStickerCountBadge');

  if (countEl) countEl.textContent = `${_xmasStickers.length} STICKER${_xmasStickers.length === 1 ? '' : 'S'}`;

  if (!sel) {
    if (emptyEl) emptyEl.classList.remove('hidden');
    if (controlsEl) controlsEl.classList.add('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');
  if (controlsEl) controlsEl.classList.remove('hidden');
  if (nameEl) nameEl.textContent = sel.label;
  if (sizeSlider) sizeSlider.value = String(Math.round(sel.size));
  if (sizeVal) sizeVal.textContent = `${Math.round(sel.size)}px`;
  if (angleSlider) angleSlider.value = String(Math.round(sel.angle));
  if (angleVal) angleVal.textContent = `${Math.round(sel.angle)}°`;
}

function addStickerToChristmasTree(kind, refId, label) {
  pushChristmasUndoSnapshot();
  // Pick a nice random spot on the tree silhouette so repeated clicks don't stack identically
  const bands = [
    { yMin: 115, yMax: 170, spread: 42 },
    { yMin: 175, yMax: 245, spread: 80 },
    { yMin: 250, yMax: 330, spread: 112 },
    { yMin: 335, yMax: 410, spread: 136 }
  ];
  const band = bands[Math.floor(Math.random() * bands.length)];
  const x = Math.round(XMAS_CANVAS_W / 2 + (Math.random() * 2 - 1) * band.spread);
  const y = Math.round(band.yMin + Math.random() * (band.yMax - band.yMin));

  const newSticker = {
    id: _xmasNextStickerId++,
    kind,
    refId,
    label: label || refId.toUpperCase(),
    x,
    y,
    size: kind === 'ORNAMENT' ? 40 : 56,
    angle: 0,
    flipX: false
  };
  _xmasStickers.push(newSticker);
  _xmasSelectedId = newSticker.id;
  saveChristmasTreeState();
  updateChristmasInspectorUI();
}

function renderChristmasStickerPicker() {
  const grid = document.getElementById('xmasStickerPickerGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const searchInput = document.getElementById('xmasSearchInput');
  const q = (searchInput ? searchInput.value : '').trim().toLowerCase();

  // Mode buttons styling
  const modeMap = [
    ['xmasModeAllBtn', 'ALL', 'bg-emerald-600 text-white'],
    ['xmasModeCaughtBtn', 'CAUGHT', 'bg-amber-500 text-slate-950'],
    ['xmasModeOrnamentsBtn', 'ORNAMENTS', 'bg-rose-600 text-white']
  ];
  modeMap.forEach(([id, mode, activeCls]) => {
    const b = document.getElementById(id);
    if (!b) return;
    b.className = `pixel-btn text-[7px] sm:text-[8px] px-2 py-1 font-bold flex-1 ${_xmasPickerMode === mode ? activeCls : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`;
  });

  if (_xmasPickerMode === 'ORNAMENTS') {
    Object.entries(XMAS_ORNAMENT_SPRITES).forEach(([ornId, orn]) => {
      if (q && !orn.name.toLowerCase().includes(q)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pixel-btn bg-slate-800 hover:bg-slate-700 text-white p-1.5 flex flex-col items-center gap-1';
      btn.innerHTML = `
        <div class="w-10 h-10 flex items-center justify-center">${renderChristmasOrnamentSVG(ornId)}</div>
        <span class="text-[6px] font-bold truncate w-full text-center text-amber-200">${orn.name}</span>
      `;
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        addStickerToChristmasTree('ORNAMENT', ornId, orn.name);
      });
      grid.appendChild(btn);
    });
    return;
  }

  const caughtIds = new Set(
    (typeof state !== 'undefined' && Array.isArray(state.dex))
      ? state.dex.map(m => (m.id || '').toLowerCase())
      : []
  );
  const allSpecies = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES))
    ? MONSTER_SPECIES
    : [];

  const filtered = allSpecies.filter(sp => {
    if (_xmasPickerMode === 'CAUGHT' && !caughtIds.has((sp.id || '').toLowerCase())) return false;
    if (_xmasPickerType !== 'ALL' && sp.type !== _xmasPickerType) return false;
    if (!q) return true;
    return (
      (sp.name || '').toLowerCase().includes(q) ||
      (sp.id || '').toLowerCase().includes(q) ||
      (sp.type || '').toLowerCase().includes(q) ||
      String(sp.pokedexNo || '').includes(q) ||
      `#${sp.pokedexNo}` === q
    );
  });

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'col-span-full text-center text-[8px] text-slate-600 py-4 font-bold';
    empty.textContent = 'No Pokémon stickers matched your search.';
    grid.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  const visible = filtered.slice(0, _xmasPickerLimit);

  visible.forEach(sp => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pixel-btn bg-slate-800 hover:bg-slate-700 text-white p-1.5 flex flex-col items-center gap-1';
    const svgHtml = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(sp, false) : '';
    btn.innerHTML = `
      <div class="w-10 h-10 flex items-center justify-center">${svgHtml}</div>
      <span class="text-[6px] font-bold truncate w-full text-center text-sky-100">#${sp.pokedexNo} ${sp.name}</span>
    `;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      addStickerToChristmasTree('POKEMON', sp.id, `#${sp.pokedexNo} ${sp.name}`);
    });
    frag.appendChild(btn);
  });

  if (filtered.length > _xmasPickerLimit) {
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'col-span-full pixel-btn bg-indigo-600 hover:bg-indigo-500 text-white text-[8px] py-2 font-bold';
    moreBtn.textContent = `SHOW MORE POKÉMON (${visible.length} OF ${filtered.length})`;
    moreBtn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _xmasPickerLimit += 96;
      renderChristmasStickerPicker();
    });
    frag.appendChild(moreBtn);
  }

  grid.appendChild(frag);
}

function autoDecorateChristmasTree() {
  pushChristmasUndoSnapshot();
  const festivePicks = [
    'pikachu', 'delibird', 'snover', 'eevee', 'bulbasaur', 'charmander',
    'squirtle', 'jigglypuff', 'togepi', 'vanillite', 'piplup', 'spheal', 'sylveon', 'stantler'
  ];
  const allSpecies = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) ? MONSTER_SPECIES : [];
  const slots = [
    { x: 230, y: 132, size: 46, angle: 0 },
    { x: 196, y: 185, size: 48, angle: -12 },
    { x: 266, y: 188, size: 48, angle: 12 },
    { x: 162, y: 248, size: 52, angle: -15 },
    { x: 230, y: 242, size: 54, angle: 0 },
    { x: 298, y: 250, size: 52, angle: 15 },
    { x: 136, y: 318, size: 54, angle: -10 },
    { x: 198, y: 312, size: 54, angle: 6 },
    { x: 264, y: 314, size: 54, angle: -6 },
    { x: 326, y: 320, size: 54, angle: 10 },
    { x: 126, y: 392, size: 56, angle: -8 },
    { x: 230, y: 386, size: 60, angle: 0 },
    { x: 334, y: 392, size: 56, angle: 8 }
  ];

  _xmasStickers = [];
  slots.forEach((slot, idx) => {
    const id = festivePicks[idx % festivePicks.length];
    const sp = allSpecies.find(m => (m.id || '').toLowerCase() === id) || allSpecies[idx % Math.max(1, allSpecies.length)];
    if (!sp) return;
    _xmasStickers.push({
      id: _xmasNextStickerId++,
      kind: 'POKEMON',
      refId: sp.id,
      label: `#${sp.pokedexNo} ${sp.name}`,
      x: slot.x,
      y: slot.y,
      size: slot.size,
      angle: slot.angle,
      flipX: slot.x < XMAS_CANVAS_W / 2
    });
  });
  _xmasSelectedId = _xmasStickers.length ? _xmasStickers[0].id : null;
  saveChristmasTreeState();
  updateChristmasInspectorUI();
}

function exportChristmasTreePNG() {
  const scale = 2; // High-res 920x1080 crisp pixel export
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = XMAS_CANVAS_W * scale;
  exportCanvas.height = XMAS_CANVAS_H * scale;
  const ectx = exportCanvas.getContext('2d');
  ectx.save();
  ectx.scale(scale, scale);
  drawChristmasSceneOnCanvas(ectx, XMAS_CANVAS_W, XMAS_CANVAS_H, performance.now(), false);
  ectx.restore();

  const statusEl = document.getElementById('xmasExportStatus');
  try {
    const dataUrl = exportCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'quiz-monsters-christmas-tree.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();
    if (statusEl) {
      statusEl.textContent = 'EXPORTED PNG!';
      statusEl.classList.remove('hidden');
      setTimeout(() => statusEl.classList.add('hidden'), 3000);
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = 'EXPORT FAILED';
      statusEl.classList.remove('hidden');
    }
  }
}

function getChristmasCanvasPointerPos(canvas, evt) {
  const rect = canvas.getBoundingClientRect();
  const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
  const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
  return {
    x: ((clientX - rect.left) / rect.width) * XMAS_CANVAS_W,
    y: ((clientY - rect.top) / rect.height) * XMAS_CANVAS_H
  };
}

function hitTestChristmasSticker(px, py) {
  // Check top-most sticker first
  for (let i = _xmasStickers.length - 1; i >= 0; i--) {
    const st = _xmasStickers[i];
    const dx = px - st.x;
    const dy = py - st.y;
    const rad = -((st.angle || 0) * Math.PI) / 180;
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
    const half = st.size / 2 + 4;
    if (Math.abs(lx) <= half && Math.abs(ly) <= half) {
      return st;
    }
  }
  return null;
}

function ensureChristmasTreeModalInDOM() {
  let modal = document.getElementById('christmasTreeModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'christmasTreeModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-5xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-2.5 overflow-hidden border-4 border-emerald-500">
      <!-- HEADER -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-300 pb-2 shrink-0">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-emerald-950">FINLAND CHRISTMAS TREE DECORATOR — POKÉMON STICKER STUDIO</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Use ANY of the 1,025 Pokémon Sprites as Stickers • Drag, Resize, Rotate &amp; Export PNG!</p>
        </div>
        <div class="flex items-center gap-1.5">
          <span id="xmasStickerCountBadge" class="text-[8px] bg-emerald-100 text-emerald-900 border border-emerald-600 px-2 py-1 rounded font-bold">0 STICKERS</span>
          <span id="xmasExportStatus" class="hidden text-[8px] bg-amber-300 text-slate-950 border border-amber-600 px-2 py-1 rounded font-bold">EXPORTED PNG!</span>
          <button id="xmasNextSongBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[8px] sm:text-[9px] px-2.5 py-1.5 font-bold">NEXT BGM</button>
          <button id="xmasExportPngBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[8px] sm:text-[9px] px-3 py-1.5 font-bold">EXPORT PNG</button>
          <button id="closeChristmasTreeModalBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
        </div>
      </div>

      <!-- MAIN BODY -->
      <div class="flex-1 overflow-y-auto min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 pr-0.5">
        <!-- LEFT / CENTER: TREE CANVAS & SCENE CONTROLS -->
        <div class="lg:col-span-6 flex flex-col items-center gap-2 bg-slate-900 border-2 border-slate-950 rounded p-2.5">
          <div class="w-full flex flex-wrap items-center justify-between gap-1.5 text-[7px] sm:text-[8px]">
            <div class="flex items-center gap-1 flex-wrap">
              <select id="xmasBgSelect" class="border border-slate-600 rounded px-1.5 py-1 bg-slate-800 text-amber-200 font-bold">
                <option value="AURORA">BG: Lapland Aurora</option>
                <option value="CABIN">BG: Cozy Cabin</option>
                <option value="SNOWY">BG: Arctic Snow</option>
                <option value="MIDNIGHT">BG: Starry Gold</option>
              </select>
              <select id="xmasTopperSelect" class="border border-slate-600 rounded px-1.5 py-1 bg-slate-800 text-amber-200 font-bold">
                <option value="STAR">TOP: Gold Star</option>
                <option value="POKEBALL">TOP: Poké Ball</option>
                <option value="SNOWFLAKE">TOP: Snowflake</option>
                <option value="RIBBON">TOP: Ribbon Bow</option>
              </select>
            </div>
            <div class="flex items-center gap-1">
              <button id="xmasToggleLightsBtn" type="button" class="pixel-btn bg-amber-500 text-slate-950 text-[7px] px-2 py-1 font-bold">LIGHTS: ON</button>
              <button id="xmasToggleSnowBtn" type="button" class="pixel-btn bg-sky-600 text-white text-[7px] px-2 py-1 font-bold">SNOW: ON</button>
            </div>
          </div>

          <div class="w-full flex justify-center bg-slate-950 border-2 border-amber-400/70 rounded p-1 select-none">
            <canvas
              id="christmasTreeCanvas"
              width="460"
              height="540"
              class="w-full max-w-[390px] h-auto block cursor-grab active:cursor-grabbing touch-none"
              style="image-rendering: pixelated;"
            ></canvas>
          </div>

          <div class="w-full flex flex-wrap items-center justify-between gap-1.5">
            <div class="flex items-center gap-1 flex-1 min-w-[160px]">
              <input id="xmasCaptionCheckbox" type="checkbox" checked class="accent-emerald-500 cursor-pointer" />
              <input id="xmasCaptionInput" type="text" maxlength="34" value="MERRY CHRISTMAS!" placeholder="Banner caption..." class="w-full border border-slate-600 rounded px-2 py-1 text-[8px] bg-slate-800 text-amber-200 font-bold" />
            </div>
            <div class="flex items-center gap-1">
              <button id="xmasAutoDecorateBtn" type="button" class="pixel-btn bg-purple-600 hover:bg-purple-500 text-white text-[7px] px-2 py-1 font-bold">AUTO</button>
              <button id="xmasUndoBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[7px] px-2 py-1 font-bold">UNDO</button>
              <button id="xmasClearBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] px-2 py-1 font-bold">CLEAR</button>
            </div>
          </div>
        </div>

        <!-- RIGHT: SELECTED STICKER TRANSFORM INSPECTOR + ALL POKÉMON PICKER -->
        <div class="lg:col-span-6 flex flex-col gap-2.5 min-h-0">
          <!-- SELECTED STICKER TRANSFORM CONTROLS (SIZE & ANGLE) -->
          <div class="bg-amber-50 border-2 border-amber-400 rounded p-2.5 flex flex-col gap-2 shrink-0">
            <div class="flex items-center justify-between border-b border-amber-300 pb-1">
              <span class="text-[8px] font-bold text-amber-950">SELECTED STICKER CONTROLS</span>
              <span id="xmasSelName" class="text-[8px] font-bold text-indigo-800 truncate max-w-[55%]">NONE</span>
            </div>

            <div id="xmasInspectorEmpty" class="text-[8px] text-slate-600 text-center py-2 font-bold">
              Click a Pokémon below to place it on the tree, or click/drag any sticker on the tree to adjust its Size &amp; Angle!
            </div>

            <div id="xmasInspectorControls" class="hidden flex flex-col gap-2">
              <!-- SIZE -->
              <div class="flex items-center gap-2">
                <span class="text-[7px] font-bold text-slate-800 w-12 shrink-0">SIZE:</span>
                <button id="xmasSizeDecBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2 py-0.5">-</button>
                <input id="xmasSizeSlider" type="range" min="24" max="160" value="56" class="flex-1 accent-emerald-600 cursor-pointer" />
                <button id="xmasSizeIncBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-2 py-0.5">+</button>
                <span id="xmasSizeVal" class="text-[8px] font-bold text-slate-900 w-11 text-right">56px</span>
              </div>

              <!-- ANGLE -->
              <div class="flex items-center gap-2">
                <span class="text-[7px] font-bold text-slate-800 w-12 shrink-0">ANGLE:</span>
                <button id="xmasAngleDecBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-1.5 py-0.5">-15°</button>
                <input id="xmasAngleSlider" type="range" min="-180" max="180" value="0" class="flex-1 accent-indigo-600 cursor-pointer" />
                <button id="xmasAngleIncBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[8px] px-1.5 py-0.5">+15°</button>
                <span id="xmasAngleVal" class="text-[8px] font-bold text-slate-900 w-11 text-right">0°</span>
              </div>

              <!-- QUICK TRANSFORM ACTIONS -->
              <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                <button id="xmasAngleResetBtn" type="button" class="pixel-btn bg-slate-700 text-white text-[7px] px-2 py-1 font-bold">0° LEVEL</button>
                <button id="xmasFlipXBtn" type="button" class="pixel-btn bg-sky-600 text-white text-[7px] px-2 py-1 font-bold">FLIP X</button>
                <button id="xmasLayerFrontBtn" type="button" class="pixel-btn bg-indigo-600 text-white text-[7px] px-2 py-1 font-bold">FRONT</button>
                <button id="xmasLayerBackBtn" type="button" class="pixel-btn bg-indigo-800 text-white text-[7px] px-2 py-1 font-bold">BACK</button>
                <button id="xmasCloneBtn" type="button" class="pixel-btn bg-emerald-600 text-white text-[7px] px-2 py-1 font-bold">CLONE</button>
                <button id="xmasDeleteBtn" type="button" class="pixel-btn bg-red-600 text-white text-[7px] px-2 py-1 font-bold ml-auto">DELETE</button>
              </div>
            </div>
          </div>

          <!-- ALL POKÉMON STICKER PICKER -->
          <div class="bg-slate-100 border-2 border-slate-300 rounded p-2.5 flex flex-col gap-2 flex-1 min-h-[260px]">
            <div class="flex items-center gap-1">
              <button id="xmasModeAllBtn" type="button" class="pixel-btn bg-emerald-600 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold flex-1">ALL POKÉMON</button>
              <button id="xmasModeCaughtBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[7px] sm:text-[8px] px-2 py-1 font-bold flex-1">CAUGHT</button>
              <button id="xmasModeOrnamentsBtn" type="button" class="pixel-btn bg-slate-700 text-slate-200 text-[7px] sm:text-[8px] px-2 py-1 font-bold flex-1">ORNAMENTS</button>
            </div>

            <div class="flex items-center gap-1.5">
              <input
                id="xmasSearchInput"
                type="text"
                autocomplete="off"
                placeholder="Search any Pokémon name, #no, or type..."
                class="flex-1 min-w-0 border-2 border-slate-700 rounded px-2 py-1 text-[8px] sm:text-[9px] bg-white text-slate-900 font-bold"
              />
              <select id="xmasTypeFilter" class="border-2 border-slate-700 rounded px-1.5 py-1 text-[8px] bg-white text-slate-900 font-bold">
                <option value="ALL">ALL TYPES</option>
                <option value="NORMAL">NORMAL</option>
                <option value="FIRE">FIRE</option>
                <option value="WATER">WATER</option>
                <option value="GRASS">GRASS</option>
                <option value="ELECTRIC">ELECTRIC</option>
                <option value="ICE">ICE</option>
                <option value="FIGHTING">FIGHTING</option>
                <option value="POISON">POISON</option>
                <option value="GROUND">GROUND</option>
                <option value="FLYING">FLYING</option>
                <option value="PSYCHIC">PSYCHIC</option>
                <option value="BUG">BUG</option>
                <option value="ROCK">ROCK</option>
                <option value="GHOST">GHOST</option>
                <option value="DRAGON">DRAGON</option>
                <option value="DARK">DARK</option>
                <option value="STEEL">STEEL</option>
                <option value="FAIRY">FAIRY</option>
              </select>
            </div>

            <div id="xmasStickerPickerGrid" class="grid grid-cols-4 sm:grid-cols-5 gap-1.5 overflow-y-auto max-h-[270px] pr-1 content-start"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Bind UI events
  document.getElementById('closeChristmasTreeModalBtn')?.addEventListener('click', () => window.closeChristmasTreeModal());
  document.getElementById('xmasNextSongBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    playRandomChristmasBgm();
  });
  document.getElementById('xmasExportPngBtn')?.addEventListener('click', exportChristmasTreePNG);

  document.getElementById('xmasBgSelect')?.addEventListener('change', (e) => {
    _xmasBgTheme = e.target.value;
    saveChristmasTreeState();
  });
  document.getElementById('xmasTopperSelect')?.addEventListener('change', (e) => {
    _xmasTopper = e.target.value;
    saveChristmasTreeState();
  });

  document.getElementById('xmasToggleLightsBtn')?.addEventListener('click', (e) => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _xmasShowLights = !_xmasShowLights;
    e.target.textContent = `LIGHTS: ${_xmasShowLights ? 'ON' : 'OFF'}`;
    e.target.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${_xmasShowLights ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`;
    saveChristmasTreeState();
  });
  document.getElementById('xmasToggleSnowBtn')?.addEventListener('click', (e) => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _xmasShowSnow = !_xmasShowSnow;
    e.target.textContent = `SNOW: ${_xmasShowSnow ? 'ON' : 'OFF'}`;
    e.target.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${_xmasShowSnow ? 'bg-sky-600 text-white' : 'bg-slate-700 text-slate-300'}`;
    saveChristmasTreeState();
  });

  document.getElementById('xmasCaptionCheckbox')?.addEventListener('change', (e) => {
    _xmasShowCaption = Boolean(e.target.checked);
    saveChristmasTreeState();
  });
  document.getElementById('xmasCaptionInput')?.addEventListener('input', (e) => {
    _xmasCaptionText = e.target.value;
    saveChristmasTreeState();
  });

  document.getElementById('xmasAutoDecorateBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.heal();
    autoDecorateChristmasTree();
  });
  document.getElementById('xmasUndoBtn')?.addEventListener('click', () => {
    if (_xmasUndoStack.length === 0) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    try {
      _xmasStickers = JSON.parse(_xmasUndoStack.pop());
      if (!_xmasStickers.some(s => s.id === _xmasSelectedId)) {
        _xmasSelectedId = _xmasStickers.length ? _xmasStickers[_xmasStickers.length - 1].id : null;
      }
      saveChristmasTreeState();
      updateChristmasInspectorUI();
    } catch (e) {}
  });
  document.getElementById('xmasClearBtn')?.addEventListener('click', () => {
    if (_xmasStickers.length === 0) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    pushChristmasUndoSnapshot();
    _xmasStickers = [];
    _xmasSelectedId = null;
    saveChristmasTreeState();
    updateChristmasInspectorUI();
  });

  // Sticker size & angle inspector listeners
  const setSelSize = (val) => {
    const sel = getSelectedChristmasSticker();
    if (!sel) return;
    sel.size = Math.max(24, Math.min(160, Number(val)));
    saveChristmasTreeState();
    updateChristmasInspectorUI();
  };
  const setSelAngle = (val) => {
    const sel = getSelectedChristmasSticker();
    if (!sel) return;
    let deg = Number(val);
    while (deg > 180) deg -= 360;
    while (deg < -180) deg += 360;
    sel.angle = deg;
    saveChristmasTreeState();
    updateChristmasInspectorUI();
  };

  document.getElementById('xmasSizeSlider')?.addEventListener('input', (e) => setSelSize(e.target.value));
  document.getElementById('xmasSizeDecBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (sel) setSelSize(sel.size - 8);
  });
  document.getElementById('xmasSizeIncBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (sel) setSelSize(sel.size + 8);
  });

  document.getElementById('xmasAngleSlider')?.addEventListener('input', (e) => setSelAngle(e.target.value));
  document.getElementById('xmasAngleDecBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (sel) setSelAngle(sel.angle - 15);
  });
  document.getElementById('xmasAngleIncBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (sel) setSelAngle(sel.angle + 15);
  });
  document.getElementById('xmasAngleResetBtn')?.addEventListener('click', () => setSelAngle(0));

  document.getElementById('xmasFlipXBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (!sel) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    pushChristmasUndoSnapshot();
    sel.flipX = !sel.flipX;
    saveChristmasTreeState();
  });
  document.getElementById('xmasLayerFrontBtn')?.addEventListener('click', () => {
    const idx = _xmasStickers.findIndex(s => s.id === _xmasSelectedId);
    if (idx === -1 || idx === _xmasStickers.length - 1) return;
    pushChristmasUndoSnapshot();
    const [st] = _xmasStickers.splice(idx, 1);
    _xmasStickers.push(st);
    saveChristmasTreeState();
  });
  document.getElementById('xmasLayerBackBtn')?.addEventListener('click', () => {
    const idx = _xmasStickers.findIndex(s => s.id === _xmasSelectedId);
    if (idx <= 0) return;
    pushChristmasUndoSnapshot();
    const [st] = _xmasStickers.splice(idx, 1);
    _xmasStickers.unshift(st);
    saveChristmasTreeState();
  });
  document.getElementById('xmasCloneBtn')?.addEventListener('click', () => {
    const sel = getSelectedChristmasSticker();
    if (!sel) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    pushChristmasUndoSnapshot();
    const clone = {
      ...sel,
      id: _xmasNextStickerId++,
      x: Math.min(XMAS_CANVAS_W - 24, sel.x + 18),
      y: Math.min(XMAS_CANVAS_H - 24, sel.y + 18)
    };
    _xmasStickers.push(clone);
    _xmasSelectedId = clone.id;
    saveChristmasTreeState();
    updateChristmasInspectorUI();
  });
  document.getElementById('xmasDeleteBtn')?.addEventListener('click', () => {
    if (_xmasSelectedId === null) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    pushChristmasUndoSnapshot();
    _xmasStickers = _xmasStickers.filter(s => s.id !== _xmasSelectedId);
    _xmasSelectedId = _xmasStickers.length ? _xmasStickers[_xmasStickers.length - 1].id : null;
    saveChristmasTreeState();
    updateChristmasInspectorUI();
  });

  // Picker filters
  document.getElementById('xmasModeAllBtn')?.addEventListener('click', () => {
    _xmasPickerMode = 'ALL';
    _xmasPickerLimit = 84;
    renderChristmasStickerPicker();
  });
  document.getElementById('xmasModeCaughtBtn')?.addEventListener('click', () => {
    _xmasPickerMode = 'CAUGHT';
    _xmasPickerLimit = 84;
    renderChristmasStickerPicker();
  });
  document.getElementById('xmasModeOrnamentsBtn')?.addEventListener('click', () => {
    _xmasPickerMode = 'ORNAMENTS';
    renderChristmasStickerPicker();
  });
  document.getElementById('xmasSearchInput')?.addEventListener('input', () => {
    _xmasPickerLimit = 84;
    renderChristmasStickerPicker();
  });
  document.getElementById('xmasTypeFilter')?.addEventListener('change', (e) => {
    _xmasPickerType = e.target.value;
    _xmasPickerLimit = 84;
    renderChristmasStickerPicker();
  });

  // Canvas drag & select (mouse + touch)
  const canvas = document.getElementById('christmasTreeCanvas');
  if (canvas) {
    const onPointerDown = (evt) => {
      evt.preventDefault();
      const pos = getChristmasCanvasPointerPos(canvas, evt);
      const hit = hitTestChristmasSticker(pos.x, pos.y);
      if (hit) {
        _xmasSelectedId = hit.id;
        pushChristmasUndoSnapshot();
        _xmasDragState = {
          id: hit.id,
          offsetX: pos.x - hit.x,
          offsetY: pos.y - hit.y
        };
      } else {
        _xmasSelectedId = null;
        _xmasDragState = null;
      }
      updateChristmasInspectorUI();
    };

    const onPointerMove = (evt) => {
      if (!_xmasDragState) return;
      evt.preventDefault();
      const pos = getChristmasCanvasPointerPos(canvas, evt);
      const st = _xmasStickers.find(s => s.id === _xmasDragState.id);
      if (!st) return;
      st.x = Math.max(16, Math.min(XMAS_CANVAS_W - 16, pos.x - _xmasDragState.offsetX));
      st.y = Math.max(16, Math.min(XMAS_CANVAS_H - 16, pos.y - _xmasDragState.offsetY));
    };

    const onPointerUp = () => {
      if (_xmasDragState) {
        _xmasDragState = null;
        saveChristmasTreeState();
      }
    };

    canvas.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    canvas.addEventListener('touchstart', onPointerDown, { passive: false });
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('touchend', onPointerUp);
  }

  // Keyboard shortcuts when editing stickers
  window.addEventListener('keydown', (e) => {
    if (!_xmasModalOpen) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const sel = getSelectedChristmasSticker();
    if (!sel) return;
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      document.getElementById('xmasDeleteBtn')?.click();
    } else if (e.key === 'ArrowLeft') { e.preventDefault(); sel.x = Math.max(16, sel.x - 4); saveChristmasTreeState(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); sel.x = Math.min(XMAS_CANVAS_W - 16, sel.x + 4); saveChristmasTreeState(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel.y = Math.max(16, sel.y - 4); saveChristmasTreeState(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel.y = Math.min(XMAS_CANVAS_H - 16, sel.y + 4); saveChristmasTreeState(); }
    else if (e.key === '[') { e.preventDefault(); setSelAngle(sel.angle - 15); }
    else if (e.key === ']') { e.preventDefault(); setSelAngle(sel.angle + 15); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); setSelSize(sel.size - 8); }
    else if (e.key === '=' || e.key === '+') { e.preventDefault(); setSelSize(sel.size + 8); }
  });

  return modal;
}

function startChristmasRenderLoop() {
  if (_xmasRafId !== null) return;
  const loop = (ts) => {
    if (!_xmasModalOpen) {
      _xmasRafId = null;
      return;
    }
    const cvs = document.getElementById('christmasTreeCanvas');
    if (cvs) {
      const ctx = cvs.getContext('2d');
      drawChristmasSceneOnCanvas(ctx, XMAS_CANVAS_W, XMAS_CANVAS_H, ts, true);
    }
    _xmasRafId = requestAnimationFrame(loop);
  };
  _xmasRafId = requestAnimationFrame(loop);
}

window.openChristmasTreeModal = function() {
  if (_xmasModalOpen) return;
  loadChristmasTreeState();
  const modal = ensureChristmasTreeModalInDOM();
  _xmasModalOpen = true;
  _xmasWasOnMat = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }

  // Sync saved controls into DOM
  const bgSel = document.getElementById('xmasBgSelect');
  const topSel = document.getElementById('xmasTopperSelect');
  const capChk = document.getElementById('xmasCaptionCheckbox');
  const capInp = document.getElementById('xmasCaptionInput');
  const lightsBtn = document.getElementById('xmasToggleLightsBtn');
  const snowBtn = document.getElementById('xmasToggleSnowBtn');

  if (bgSel) bgSel.value = _xmasBgTheme;
  if (topSel) topSel.value = _xmasTopper;
  if (capChk) capChk.checked = _xmasShowCaption;
  if (capInp) capInp.value = _xmasCaptionText;
  if (lightsBtn) lightsBtn.textContent = `LIGHTS: ${_xmasShowLights ? 'ON' : 'OFF'}`;
  if (snowBtn) snowBtn.textContent = `SNOW: ${_xmasShowSnow ? 'ON' : 'OFF'}`;

  // Randomized festive BGM across christams1/christmas1, christmas2 & christmas3
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  playRandomChristmasBgm();

  renderChristmasStickerPicker();
  updateChristmasInspectorUI();

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startChristmasRenderLoop();
};

window.closeChristmasTreeModal = function() {
  if (!_xmasModalOpen) return;
  _xmasModalOpen = false;
  _xmasWasOnMat = true; // Stay true until player steps OFF the mat — guarantees 1-click close!
  _xmasDragState = null;
  if (_xmasRafId !== null) {
    cancelAnimationFrame(_xmasRafId);
    _xmasRafId = null;
  }
  stopChristmasBgm();
  const modal = document.getElementById('christmasTreeModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM(state ? state.currentMapId : 'OVERWORLD');
  }
};

function installFinlandChristmasTreeHooks() {
  loadChristmasTreeState();
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._xmasWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtChristmasTreeEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openChristmasTreeModal();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._xmasWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installFinlandChristmasTreeHooks, 85);
});