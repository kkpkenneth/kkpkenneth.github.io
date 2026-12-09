/********************************************************************
 * characters.js
 * Character Sprite Bitmaps (Trainer & NPCs) & Overworld Canvas
 * Rendering Engine (Obstacle definitions extracted to obstacle.js)
 ********************************************************************/

const CHAR_BITMAPS = {
  TRAINER_DOWN: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrwwwwwwrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...ssbbssbbss...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjyyjjjj...",
    "..jjjjjyyjjjjj..",
    "..jjjjjyyjjjjj..",
    "...jjjjyyjjjj...",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................"
  ],
  TRAINER_UP: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrrrrrrrrr...",
    "...bbbbbbbbbb...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjjjjjjj...",
    "..jjjjjjjjjjjj..",
    "..jjjjjjjjjjjj..",
    "...jjjjjjjjjj...",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................",
    "................"
  ],
  TRAINER_LEFT: [
    "....rrrrrrrr....",
    "..rrrrrrrrrrr...",
    "..wwwwrrrrrrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...sbbsssssss...",
    "...ssssssssss...",
    "....ssssssss....",
    "....jjjjjjjj....",
    "...jjjjyyjjjj...",
    "...jjjjyyjjjj...",
    "....jjjjjjjj....",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................"
  ],
  NPC: [
    "....hhhhhhhh....",
    "...hhhhhhhhhh...",
    "...kkhhhhhhkk...",
    "..kkbbbbbbbbkk..",
    "..kksssssssskk..",
    "..kkssbbssbbkk..",
    "...kssssssssk...",
    "....ssssssss....",
    "...cccccccccc...",
    "..cccccccccccc..",
    "..cccccccccccc..",
    "...cccccccccc...",
    "....bbbbbbbb....",
    "....bbb..bbb....",
    "....bbb..bbb....",
    "................"
  ],
  // Add inside CHAR_BITMAPS in characters.js:
  TRAINER_SURF_DOWN: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrwwwwwwrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...ssbbssbbss...",
    "....ssssssss....",
    "...jjjjyyjjjj...",
    "..jjjjjyyjjjjj..",
    "...jjjjyyjjjj...",
    "....pppppppp....",
    "..bbbbbbbbbbbb..",
    ".bbyyyyyyyyyybb.",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww...ww...ww.."
  ],
  TRAINER_SURF_UP: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrrrrrrrrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjjjjjjj...",
    "..jjjjjjjjjjjj..",
    "...jjjjjjjjjj...",
    "....pppppppp....",
    "..bbbbbbbbbbbb..",
    ".bbyyyyyyyyyybb.",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww...ww...ww..",
    "................"
  ],
  TRAINER_SURF_LEFT: [
    "....rrrrrrrr....",
    "..rrrrrrrrrrr...",
    "..wwwwrrrrrrr...",
    "...bbbbbbbbbb...",
    "...sbbsssssss...",
    "....ssssssss....",
    "....jjjjjjjj....",
    "...jjjjyyjjjj...",
    "....jjjjjjjj....",
    "....pppppppp....",
    ".bbbbbbbbbbbbbb.",
    "bbyyyyyyyyyyyybb",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww....ww....ww",
    "................"
  ]
};


const NPC_HAIR_PALETTE = [
  '#1e293b', '#451a03', '#78350f', '#b45309', '#f59e0b', '#dc2626', '#334155', '#0f172a'
];

function getNPCHairColor(npc) {
  if (!npc) return '#451a03';
  if (npc.hairColor) return npc.hairColor;
  const lowerId = (npc.id || '').toLowerCase();
  let hash = 0;
  for (let i = 0; i < lowerId.length; i++) hash = (hash * 37 + lowerId.charCodeAt(i)) % 991;
  return NPC_HAIR_PALETTE[hash % NPC_HAIR_PALETTE.length];
}

const PLAYER_HAIRCUT_OVERLAYS = {
  cap: {
    label: 'Classic Cap',
    down: [], up: [], left: []
  },
  misty: {
    label: 'Misty (Side Ponytail)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkk......kkk..",
      ".kkk........kk..",
      ".kk.............",
      "................",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkk..",
      ".kkkkkkkkkkkk...",
      "..kkkkkkkkkk....",
      "................",
      "................"
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...kkkk..kkkkk..",
      "..........kkkk..",
      "...........kkk..",
      "................",
      "................"
    ]
  },
  brock: {
    label: 'Brock (Spiky)',
    down: [
      "..k..k..k..k....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kk......kk...",
      "................",
      "................",
      "................"
    ],
    up: [
      "..k..k..k..k....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "................",
      "................",
      "................"
    ],
    left: [
      "...k..k..k..k...",
      "..kkkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...kkkk..kkkk...",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  dawn: {
    label: 'Dawn (Long + Beanie)',
    down: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk.."
    ],
    up: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk..."
    ],
    left: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "......kkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk...",
      "................"
    ]
  },
  cynthia: {
    label: 'Cynthia (Long Flowing)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkk......kkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      ".kkk........kkk."
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      ".kkkkkkkkkkkkkk."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      ".....kkkkkkkkk..",
      "......kkkkkkkk..",
      "......kkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk..."
    ]
  },
  twintails: {
    label: 'Twin Tails',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      ".kkkkkkkkkkkkkk.",
      ".kk..........kk.",
      "kk............kk",
      "kk............kk",
      ".k............k.",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      ".kkkkkkkkkkkkkk.",
      "kkkkkkkkkkkkkkkk",
      "kk.kkkkkkkkkk.kk",
      "kk..kkkkkkkk..kk",
      ".k............k.",
      "................"
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "......kkkkkkkk..",
      "........kkkkkk..",
      ".........kkkk...",
      "................",
      "................"
    ]
  }
};

const PLAYER_OUTFIT_PALETTES = {
  classic:  { label: 'Classic Trainer',   r: '#dc2626', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a' },
  kimono:   { label: 'Japanese Kimono',   r: '#1e3a8a', w: '#f8fafc', j: '#312e81', y: '#f59e0b', p: '#1e1b4b' },
  hanfu:    { label: 'Chinese Hanfu',     r: '#b91c1c', w: '#fef08a', j: '#dc2626', y: '#10b981', p: '#991b1b' },
  hanbok:   { label: 'Korean Hanbok',     r: '#ec4899', w: '#ffffff', j: '#38bdf8', y: '#f43f5e', p: '#0284c7' },
  kilt:     { label: 'Scottish Kilt',     r: '#15803d', w: '#f8fafc', j: '#1e293b', y: '#dc2626', p: '#166534' },
  poncho:   { label: 'Mexican Poncho',    r: '#ea580c', w: '#fef08a', j: '#c2410c', y: '#14b8a6', p: '#78350f' },
  dashiki:  { label: 'African Dashiki',   r: '#ca8a04', w: '#fef08a', j: '#15803d', y: '#ef4444', p: '#78350f' },
  sherwani: { label: 'Indian Sherwani',   r: '#6b21a8', w: '#fde047', j: '#7e22ce', y: '#facc15', p: '#581c87' }
};

function getPlayerAppearance() {
  if (typeof state !== 'undefined' && state && state.playerAppearance) {
    return state.playerAppearance;
  }
  return { haircut: 'cap', hairColor: '#0f172a', skinColor: '#fed7aa', outfit: 'classic' };
}

function buildTrainerPixelGrid(baseGrid, haircut, dirKey) {
  const rows = baseGrid.slice();
  const hc = PLAYER_HAIRCUT_OVERLAYS[haircut];
  if (!hc || haircut === 'cap') {
    // Classic cap: bake pixel hair sideburns/back directly into rows 3-4
    if (dirKey === 'up') {
      rows[3] = rows[3].replace(/b/g, 'k');
      rows[4] = rows[4].replace(/b/g, 'k');
    } else {
      rows[3] = rows[3].replace(/b/g, 'k');
    }
    return rows;
  }

  const hairRows = hc[dirKey] || [];
  // Merge hair pixels directly into the 16x16 bitmap and strip underlying cap pixels
  for (let r = 0; r < 16; r++) {
    const baseRow = rows[r] || '................';
    const hairRow = hairRows[r] || '................';
    let merged = '';
    for (let c = 0; c < 16; c++) {
      const hCh = hairRow.charAt(c);
      let bCh = baseRow.charAt(c);
      // Clear cap pixels on head rows (0-3) when using a non-cap haircut
      if (r <= 3 && (bCh === 'r' || bCh === 'w' || bCh === 'b')) {
        bCh = '.';
      }
      merged += (hCh && hCh !== '.') ? hCh : bCh;
    }
    rows[r] = merged;
  }
  return rows;
}

function renderPlayerPreviewOnCanvas(canvasEl) {
  if (!canvasEl) return;
  const ctx = canvasEl.getContext('2d');
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  const app = getPlayerAppearance();
  const out = PLAYER_OUTFIT_PALETTES[app.outfit] || PLAYER_OUTFIT_PALETTES.classic;
  const pal = {
    r: out.r, w: out.w, s: app.skinColor || '#fed7aa', b: '#0f172a',
    j: out.j, y: out.y, p: out.p, c: '#06b6d4', k: app.hairColor || '#0f172a'
  };
  const sz = Math.min(canvasEl.width, canvasEl.height);
  const ox = Math.floor((canvasEl.width - sz) / 2);
  const oy = Math.floor((canvasEl.height - sz) / 2);
  const mergedGrid = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, app.haircut, 'down');
  drawBitmap16(ctx, mergedGrid, pal, ox, oy, sz, false);
}

function drawBitmap16(ctx, grid, palette, dx, dy, size = TILE_SIZE, flipX = false) {
  const scale = size / 16;
  for (let r = 0; r < 16; r++) {
    const row = grid[r];
    if (!row) continue;
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch === '.' || !palette[ch]) continue;
      ctx.fillStyle = palette[ch];
      const col = flipX ? (15 - c) : c;
      ctx.fillRect(
        Math.floor(dx + col * scale),
        Math.floor(dy + r * scale),
        Math.ceil(scale),
        Math.ceil(scale)
      );
    }
  }
}

function isObstacleCustomModified(tileKey) {
  if (typeof OBSTACLE_DEFS === 'undefined' || typeof DEFAULT_OBSTACLE_DEFS === 'undefined') return false;
  if (!OBSTACLE_DEFS[tileKey] || !DEFAULT_OBSTACLE_DEFS[tileKey]) return false;
  return JSON.stringify(OBSTACLE_DEFS[tileKey].palette) !== JSON.stringify(DEFAULT_OBSTACLE_DEFS[tileKey].palette);
}

function drawOverworldTile(ctx, tile, tx, ty, c, r, theme, animTick) {
  ctx.fillStyle = (c + r) % 2 === 0 ? theme.groundA : theme.groundB;
  ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE);

  if (typeof OBSTACLE_DEFS === 'undefined') return;
  const def = OBSTACLE_DEFS[tile];
  if (!def || !def.grid) return;

  const customPal = isObstacleCustomModified(tile);
  const pal = { ...def.palette };

  if (!customPal) {
    if (tile === 'T') {
      pal.t = theme.tree || pal.t;
      pal.l = theme.treeTop || pal.l;
    } else if (tile === 'R') {
      pal.p = theme.rock || pal.p;
      pal.l = theme.rockLight || pal.l;
      pal.d = theme.rockDark || pal.d;
    } else if (tile === 'G') {
      pal.p = theme.grass || pal.p;
      pal.l = theme.grassTip || pal.l;
    } else if (tile === 'P' || tile === 'E' || tile === 'D') {
      if (tile === 'P' || tile === 'E') pal.p = theme.path || pal.p;
      if (tile === 'D') pal.t = theme.path || pal.t;
    }
  }

  const animatedTile = (
    tile === 'W' || tile === 'L' || tile === 'M' || tile === 'F' ||
    tile === 'S' || tile === 'V' || tile === 'Y' || tile === 'w'
  );
  const flipTile = animatedTile && ((animTick + c + r) % 2 === 1);
  drawBitmap16(ctx, def.grid, pal, tx, ty, TILE_SIZE, flipTile);
}

function drawInteractionBubble(ctx, nx, ny, isFacing, dist, animTick, symbol = '!') {
  if (isFacing) {
    const bounceY = animTick % 2 === 0 ? -12 : -15;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(nx + 8, ny + bounceY, 16, 12);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(nx + 8, ny + bounceY, 16, 12);
    ctx.fillStyle = '#0f172a';
    if (symbol === 'NOTE') {
      ctx.fillRect(nx + 14, ny + bounceY + 3, 5, 2);
      ctx.fillRect(nx + 14, ny + bounceY + 3, 2, 6);
      ctx.fillRect(nx + 12, ny + bounceY + 7, 3, 3);
    } else {
      ctx.fillRect(nx + 15, ny + bounceY + 2, 2, 5);
      ctx.fillRect(nx + 15, ny + bounceY + 8, 2, 2);
    }
  } else if (dist <= 3) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fillRect(nx + 10, ny - 8, 12, 8);
    ctx.fillStyle = symbol === 'NOTE' ? '#f472b6' : '#38bdf8';
    ctx.fillRect(nx + 15, ny - 6, 2, 4);
  }
}

function drawNPCSprite(ctx, npc, playerWorld, isFacingThisNpc, animTick) {
  const nx = npc.x * TILE_SIZE;
  const ny = npc.y * TILE_SIZE;

  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(nx + 6, ny + 26, 20, 4);

  const skinHex = (typeof getNPCSkinColor === 'function') ? getNPCSkinColor(npc) : (npc.skinColor || '#fed7aa');

  const palette = {
    h: npc.hatColor || '#1e3a8a',
    c: npc.shirtColor || '#60a5fa',
    s: skinHex,
    k: getNPCHairColor(npc),
    b: '#0f172a'
  };
  drawBitmap16(ctx, CHAR_BITMAPS.NPC, palette, nx, ny, TILE_SIZE, false);

  const dist = Math.abs(npc.x - playerWorld.gridX) + Math.abs(npc.y - playerWorld.gridY);
  drawInteractionBubble(ctx, nx, ny, isFacingThisNpc, dist, animTick, '!');
}

function drawOverworldPokemonNPC(ctx, pNpc, playerWorld, isFacingThisPoke, animTick) {
  const monKey = pNpc.speciesId || pNpc.monsterId || pNpc.id;
  const art = (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monKey])
    ? MONSTER_PIXELS[monKey]
    : (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' ? DEFAULT_MONSTER_PIXELS[monKey] : null);
  if (!art || !art.grid) return;

  const basePx = (typeof pNpc.pixelX === 'number') ? pNpc.pixelX : (pNpc.x * TILE_SIZE);
  const basePy = (typeof pNpc.pixelY === 'number') ? pNpc.pixelY : (pNpc.y * TILE_SIZE);
  const nx = Math.round(basePx);
  const bobY = (animTick + pNpc.x) % 2 === 0 ? 0 : -2;
  const ny = Math.round(basePy) + bobY;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(nx + 6, Math.round(basePy) + 26, 20, 4);

  drawBitmap16(ctx, art.grid, art.palette, nx, ny, TILE_SIZE, pNpc.roamDir === 'right');

  const dist = Math.abs(pNpc.x - playerWorld.gridX) + Math.abs(pNpc.y - playerWorld.gridY);
  drawInteractionBubble(ctx, nx, Math.round(basePy), isFacingThisPoke, dist, animTick, 'NOTE');
}

function drawPlayerTrainerSprite(ctx, p, theme, standingTile) {
  const isSurfing = standingTile === 'W';
  const surfBob = isSurfing ? Math.sin(performance.now() / 180) * 2 : 0;
  const px = Math.round(p.pixelX);
  const py = Math.round(p.pixelY + p.hopOffsetY + surfBob);
  const shadowY = Math.round(p.pixelY);

  ctx.fillStyle = isSurfing ? 'rgba(56, 189, 248, 0.45)' : 'rgba(0,0,0,0.38)';
  ctx.fillRect(px + 4, shadowY + 26, 24, 4);

  const app = getPlayerAppearance();
  const outfitPal = PLAYER_OUTFIT_PALETTES[app.outfit] || PLAYER_OUTFIT_PALETTES.classic;
  const palette = {
    r: outfitPal.r,
    w: outfitPal.w,
    s: app.skinColor || '#fed7aa',
    b: '#0f172a',
    j: outfitPal.j,
    y: outfitPal.y,
    p: outfitPal.p,
    c: '#06b6d4',
    k: app.hairColor || '#0f172a'
  };

  let grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_DOWN : CHAR_BITMAPS.TRAINER_DOWN;
  let hairDirKey = 'down';
  let flipX = false;
  if (p.dir === 'up') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_UP : CHAR_BITMAPS.TRAINER_UP;
    hairDirKey = 'up';
  } else if (p.dir === 'left') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_LEFT : CHAR_BITMAPS.TRAINER_LEFT;
    hairDirKey = 'left';
  } else if (p.dir === 'right') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_LEFT : CHAR_BITMAPS.TRAINER_LEFT;
    hairDirKey = 'left';
    flipX = true;
  }

  const mergedGrid = buildTrainerPixelGrid(grid, app.haircut, hairDirKey);
  drawBitmap16(ctx, mergedGrid, palette, px, py, TILE_SIZE, flipX);

  if (standingTile === 'G') {
    ctx.fillStyle = theme.grassTip;
    ctx.fillRect(px + 4, shadowY + 22, 6, 6);
    ctx.fillRect(px + 22, shadowY + 22, 6, 6);
  }
}

function drawFollowerPartner(ctx, theme) {
  const partner = (typeof getActivePlayer === 'function')
    ? getActivePlayer()
    : (state.dex && state.dex[state.activeDexIndex]);
  if (!partner || !state.partnerWorld) return;

  const monId = partner.id || 'bulbasaur';
  const art = (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monId])
    ? MONSTER_PIXELS[monId]
    : (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' ? DEFAULT_MONSTER_PIXELS[monId] : null);
  if (!art || !art.grid || !art.palette) return;

  const p = state.playerWorld;
  const pw = state.partnerWorld;

  if (p.isStepping) {
    const elapsed = performance.now() - p.stepStartTime;
    const rawT = Math.min(1, Math.max(0, elapsed / p.stepDurationMs));
    const easedT = typeof easeInOutCubic === 'function' ? easeInOutCubic(rawT) : rawT;
    pw.pixelX = pw.startX + (pw.targetX - pw.startX) * easedT;
    pw.pixelY = pw.startY + (pw.targetY - pw.startY) * easedT;
    pw.hopOffsetY = -Math.sin(rawT * Math.PI) * 4;
  } else {
    pw.pixelX = pw.targetX;
    pw.pixelY = pw.targetY;
    pw.hopOffsetY = Math.sin(performance.now() / 200) * 1.5;
  }

  const px = Math.round(pw.pixelX);
  const py = Math.round(pw.pixelY + pw.hopOffsetY);
  const shadowY = Math.round(pw.pixelY);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(px + 6, shadowY + 26, 20, 4);

  drawBitmap16(ctx, art.grid, art.palette, px, py, TILE_SIZE, pw.dir === 'right');

  const partnerTile = getTileAt(pw.gridX, pw.gridY);
  if (partnerTile === 'G') {
    ctx.fillStyle = theme.grassTip;
    ctx.fillRect(px + 5, shadowY + 23, 5, 5);
    ctx.fillRect(px + 22, shadowY + 23, 5, 5);
  }
}

function drawOverworldCanvas() {
  const canvas = document.getElementById('overworldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const viewW = canvas.width;
  const viewH = canvas.height;

  const p = state.playerWorld;
  const mapObj = getCurrentMap();
  const theme = mapObj.theme;

  const worldW = MAP_COLS * TILE_SIZE;
  const worldH = MAP_ROWS * TILE_SIZE;

  const camX = Math.max(0, Math.min(worldW - viewW, p.pixelX + TILE_SIZE / 2 - viewW / 2));
  const camY = Math.max(0, Math.min(worldH - viewH, p.pixelY + TILE_SIZE / 2 - viewH / 2));

  ctx.clearRect(0, 0, viewW, viewH);
  ctx.save();
  ctx.translate(-Math.round(camX), -Math.round(camY));

  const animTick = Math.floor(performance.now() / 350);

  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const tx = c * TILE_SIZE;
      const ty = r * TILE_SIZE;
      if (tx + TILE_SIZE < camX || tx > camX + viewW || ty + TILE_SIZE < camY || ty > camY + viewH) continue;
      drawOverworldTile(ctx, getTileAt(c, r), tx, ty, c, r, theme, animTick);
    }
  }

  if (typeof drawFloorItemsOnCanvas === 'function') {
    drawFloorItemsOnCanvas(ctx, performance.now());
  }

  const facingNpc = getFacingNPC();
  if (mapObj.npcs) {
    mapObj.npcs.forEach(npc => {
      if (typeof isNPCActiveOnMap === 'function' && !isNPCActiveOnMap(npc)) return;
      if (npc.isMonster || npc.monsterId) {
        drawOverworldPokemonNPC(ctx, npc, p, facingNpc && facingNpc.id === npc.id, animTick);
      } else {
        drawNPCSprite(ctx, npc, p, facingNpc && facingNpc.id === npc.id, animTick);
      }
    });
  }

  const facingPoke = typeof getFacingPokeNPC === 'function' ? getFacingPokeNPC() : null;
  if (mapObj.pokeNpcs) {
    mapObj.pokeNpcs.forEach(pNpc => {
      if (typeof isNPCActiveOnMap === 'function' && !isNPCActiveOnMap(pNpc)) return;
      drawOverworldPokemonNPC(ctx, pNpc, p, facingPoke && facingPoke.id === pNpc.id, animTick);
    });
  }

  const pw = state.partnerWorld;
  if (pw && pw.pixelY <= p.pixelY) {
    drawFollowerPartner(ctx, theme);
    drawPlayerTrainerSprite(ctx, p, theme, getTileAt(p.gridX, p.gridY));
  } else {
    drawPlayerTrainerSprite(ctx, p, theme, getTileAt(p.gridX, p.gridY));
    drawFollowerPartner(ctx, theme);
  }

  ctx.restore();
}