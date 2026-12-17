/********************************************************************
 * characters.js
 * Trainer & NPC Sprite Composition + Overworld Canvas Renderer
 * (Static sprite catalogs & outfits live in character-data.js)
 ********************************************************************/

const COUNTRY_DEFAULT_OUTFITS = {
  JAPAN: 'kimono', CHINA: 'hanfu', HONG_KONG: 'hanfu', MACAU: 'hanfu', TAIWAN: 'hanfu',
  SOUTH_KOREA: 'hanbok', MONGOLIA: 'mongolia_deel',
  UK: 'kilt', IRELAND: 'ireland_aran', FRANCE: 'france_breton', GERMANY: 'germany_dirndl',
  SPAIN: 'spain_flamenco', PORTUGAL: 'portugal_minho', NETHERLANDS: 'netherlands_volendam',
  BELGIUM: 'austria_lederhosen',
  CANADA: 'canada_parka', USA: 'usa_western', MEXICO: 'poncho', CUBA: 'cuba_guayabera',
  JAMAICA: 'jamaica_bandana',
  SOUTH_AFRICA: 'southafrica_ndebele', NAMIBIA: 'dashiki', BOTSWANA: 'dashiki',
  ZIMBABWE: 'dashiki', ZAMBIA: 'dashiki', MOZAMBIQUE: 'dashiki', LESOTHO: 'kenya_shuka',
  ESWATINI: 'kenya_shuka',
  AUSTRALIA: 'usa_western', NEW_ZEALAND: 'newzealand_korowai', SAMOA: 'samoa_lavalava',
  FIJI: 'fiji_sulu', TUVALU: 'samoa_lavalava', TONGA: 'fiji_sulu', VANUATU: 'samoa_lavalava',
  SOLOMON_ISLANDS: 'fiji_sulu',
  ECUADOR: 'peru_poncho', PERU: 'peru_poncho', BOLIVIA: 'bolivia_pollera',
  PARAGUAY: 'colombia_cumbia', CHILE: 'chile_huaso', ARGENTINA: 'argentina_gaucho',
  URUGUAY: 'argentina_gaucho',
  PARADISE_BAY: 'canada_parka', DRAKE_ICEBERG: 'canada_parka', WEDDELL_PACK: 'canada_parka',
  ROSS_SHELF: 'canada_parka', VOSTOK_DOME: 'canada_parka',
  JORDAN: 'saudi_thobe', UAE: 'uae_kandura', QATAR: 'uae_kandura', KUWAIT: 'saudi_thobe',
  BAHRAIN: 'uae_kandura', SAUDI_ARABIA: 'saudi_thobe', YEMEN: 'turkey_kaftan', OMAN: 'saudi_thobe',
  ICELAND: 'canada_parka', DENMARK: 'norway_bunad', NORWAY: 'norway_bunad', SWEDEN: 'sweden_folkdrakt',
  FINLAND: 'canada_parka', ESTONIA: 'ukraine_vyshyvanka', LATVIA: 'ukraine_vyshyvanka', LITHUANIA: 'ukraine_vyshyvanka'
};

const OVERWORLD_MONUMENT_DRAWERS = [
  'drawFightingDojoOnCanvas',
  'drawIvoryInstituteOnCanvas',
  'drawNonInteractiveMonumentsOnCanvas',
  'drawEiffelAtelierOnCanvas',
  'drawChichenGhostsOnCanvas',
  'drawTaiwanStallOnCanvas',
  'drawUKMuseumOnCanvas',
  'drawNetherlandsWindmillOnCanvas',
  'drawBotswanaMeerkatOnCanvas',
  'drawChristmasTreeMonumentOnCanvas',
  'drawBurjKhalifaMonumentOnCanvas',
  'drawFishingYachtMonumentOnCanvas'
];

function drawOutfitOverlay16(ctx, outfitId, dirKey, dx, dy, size = TILE_SIZE, flipX = false, isSurfing = false) {
  const art = PLAYER_OUTFIT_PIXELS[outfitId] || PLAYER_OUTFIT_PIXELS.classic;
  if (!art || !art.palette) return;
  const grid = (art.grids && art.grids[dirKey]) ? art.grids[dirKey] : art.grid;
  if (!grid) return;

  if (!isSurfing) {
    drawBitmap16(ctx, grid, art.palette, dx, dy, size, flipX);
    return;
  }
  const surfGrid = grid.map((row, r) => (r >= 7 && r <= 10 ? row : "................"));
  drawBitmap16(ctx, surfGrid, art.palette, dx, dy, size, flipX);
}

function getPlayerAppearance() {
  if (typeof state !== 'undefined' && state && state.playerAppearance) {
    return state.playerAppearance;
  }
  return { haircut: 'cap', hairColor: '#0f172a', skinColor: '#fed7aa', outfit: 'classic' };
}

function buildTrainerPixelGrid(baseGrid, haircut, dirKey, outfit = 'classic', isSurfing = false) {
  const rows = baseGrid.slice();
  const hc = PLAYER_HAIRCUT_OVERLAYS[haircut];
  if (!hc || haircut === 'cap') {
    if (dirKey === 'up') {
      rows[3] = rows[3].replace(/b/g, 'k');
      if (rows[4] && rows[4].includes('b')) rows[4] = rows[4].replace(/b/g, 'k');
    } else {
      rows[3] = rows[3].replace(/b/g, 'k');
    }
  } else {
    const hairRows = hc[dirKey] || [];
    for (let r = 0; r < 16; r++) {
      const baseRow = rows[r] || '................';
      const hairRow = hairRows[r] || '................';
      let merged = '';
      for (let c = 0; c < 16; c++) {
        const hCh = hairRow.charAt(c);
        let bCh = baseRow.charAt(c);
        if (r <= 3 && (bCh === 'r' || bCh === 'w' || bCh === 'b')) bCh = '.';
        if (dirKey === 'up' && r === 4 && bCh === 'b') bCh = 'k';
        let outCh = (hCh && hCh !== '.') ? hCh : bCh;
        if (r === 3 && outCh === '.' && c >= 3 && c <= 12) {
          outCh = (dirKey === 'up') ? 'k' : 's';
        }
        merged += outCh;
      }
      rows[r] = merged;
    }
  }

  const outfitEntry = PLAYER_OUTFIT_PALETTES[outfit];
  const bodyKey = (outfitEntry && outfitEntry.body) ? outfitEntry.body : outfit;
  const bodyDef = PLAYER_OUTFIT_BODIES[bodyKey];
  if (bodyDef && bodyDef[dirKey]) {
    const bodyRows = bodyDef[dirKey];
    const startRow = isSurfing ? (dirKey === 'down' ? 7 : 6) : (dirKey === 'up' ? 7 : 8);
    const limit = isSurfing ? 4 : bodyRows.length;
    for (let i = 0; i < limit && (startRow + i) < 16; i++) {
      if (bodyRows[i]) rows[startRow + i] = bodyRows[i];
    }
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
    j: out.j, y: out.y, p: out.p, c: out.c || '#06b6d4', k: app.hairColor || '#0f172a'
  };
  const sz = Math.min(canvasEl.width, canvasEl.height);
  const ox = Math.floor((canvasEl.width - sz) / 2);
  const oy = Math.floor((canvasEl.height - sz) / 2);
  const mergedGrid = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, app.haircut, 'down', 'classic', false);
  const headOnly = mergedGrid.map((row, r) => (r < 8 ? row : "................"));
  drawBitmap16(ctx, headOnly, pal, ox, oy, sz, false);
  drawOutfitOverlay16(ctx, app.outfit, 'down', ox, oy, sz, false, false);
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

  const pal = { ...def.palette };
  if (!isObstacleCustomModified(tile)) {
    if (tile === 'T') { pal.t = theme.tree || pal.t; pal.l = theme.treeTop || pal.l; }
    else if (tile === 'R') { pal.p = theme.rock || pal.p; pal.l = theme.rockLight || pal.l; pal.d = theme.rockDark || pal.d; }
    else if (tile === 'G') { pal.p = theme.grass || pal.p; pal.l = theme.grassTip || pal.l; }
    else if (tile === 'P' || tile === 'E') { pal.p = theme.path || pal.p; }
    else if (tile === 'D') { pal.t = theme.path || pal.t; }
  }

  const animatedTile = 'WLMFSVYw'.includes(tile);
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

function getNPCStudioStyle(npc) {
  const idStr = String(npc?.id || '').toLowerCase();
  if (typeof CHROMA_NPC_OCCUPATION_MAP !== 'undefined' && CHROMA_NPC_OCCUPATION_MAP[idStr]) {
    const occKey = CHROMA_NPC_OCCUPATION_MAP[idStr];
    return { haircut: npc?.haircut || occKey, outfit: npc?.outfit || occKey };
  }

  const text = `${idStr} ${String(npc?.name || '').toLowerCase()} ${String(npc?.topic || '').toLowerCase()}`;

  // Every Country Chef / Cook / Baker gets the iconic White Toque Hat + Chef Apron!
  if (idStr.startsWith('chef_') || text.includes('chef') || text.includes('cook') || text.includes('baker')) {
    return { haircut: npc?.haircut || 'occ_chef', outfit: npc?.outfit || 'occ_chef' };
  }
  // Every Nurse gets the Nurse Cap + Scrubs!
  if (text.includes('nurse')) {
    return { haircut: npc?.haircut || 'occ_nurse', outfit: npc?.outfit || 'occ_nurse' };
  }

  const mapStr = String((typeof state !== 'undefined' && state?.currentMapId) ? state.currentMapId : '').toUpperCase();
  let hash = 0;
  for (let i = 0; i < idStr.length; i++) hash = (hash * 31 + idStr.charCodeAt(i)) % 997;

  let outfit = npc?.outfit || null;
  if (!outfit) {
    const countryFit = COUNTRY_DEFAULT_OUTFITS[mapStr];
    if (countryFit && PLAYER_OUTFIT_PIXELS[countryFit]) {
      outfit = countryFit;
    } else {
      const allOutfits = Object.keys(PLAYER_OUTFIT_PIXELS);
      outfit = allOutfits[hash % allOutfits.length] || 'classic';
    }
  }

  let haircut = npc?.haircut || null;
  if (!haircut) {
    if (/\b(prince|king|royal)\b/.test(text)) haircut = 'crown_royal';
    else if (text.includes('sifu') || text.includes('master') || text.includes('samurai')) haircut = 'samurai_topknot';
    else if (text.includes('captain') || text.includes('navigator') || text.includes('driver')) haircut = 'aviator_goggles';
    else if (text.includes('prof') || text.includes('dr.') || text.includes('scientist') || text.includes('physicist') || text.includes('chemist')) haircut = 'steven';
    else if (text.includes('grunt') || text.includes('rocket')) haircut = 'cap';
    else if (text.includes('ranger') || text.includes('gaucho') || text.includes('outback')) haircut = 'cowboy_hat';
    else if (text.includes('botanist') || text.includes('ecologist') || text.includes('flower')) haircut = 'flower_crown';
    else {
      const allHairs = Object.keys(PLAYER_HAIRCUT_OVERLAYS).filter(k => k !== 'cap');
      haircut = allHairs[hash % allHairs.length] || 'steven';
    }
  }

  return { haircut, outfit };
}

function drawNPCSprite(ctx, npc, playerWorld, isFacingThisNpc, animTick) {
  const nx = npc.x * TILE_SIZE;
  const ny = npc.y * TILE_SIZE;

  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(nx + 6, ny + 26, 20, 4);

  const skinHex = (typeof getNPCSkinColor === 'function') ? getNPCSkinColor(npc) : (npc.skinColor || '#fed7aa');
  const style = getNPCStudioStyle(npc);
  const outfitPal = PLAYER_OUTFIT_PALETTES[style.outfit] || PLAYER_OUTFIT_PALETTES.classic;

  const palette = {
    r: npc.hatColor || outfitPal.r,
    w: outfitPal.w,
    s: skinHex,
    b: '#0f172a',
    j: npc.shirtColor || outfitPal.j,
    y: outfitPal.y,
    p: outfitPal.p,
    c: outfitPal.c || '#06b6d4',
    k: getNPCHairColor(npc)
  };

  const mergedGrid = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, style.haircut, 'down', 'classic', false);
  const headOnly = mergedGrid.map((row, r) => (r < 8 ? row : '................'));
  drawBitmap16(ctx, headOnly, palette, nx, ny, TILE_SIZE, false);
  drawOutfitOverlay16(ctx, style.outfit, 'down', nx, ny, TILE_SIZE, false, false);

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
    r: outfitPal.r, w: outfitPal.w, s: app.skinColor || '#fed7aa', b: '#0f172a',
    j: outfitPal.j, y: outfitPal.y, p: outfitPal.p,
    c: isSurfing ? '#06b6d4' : (outfitPal.c || '#06b6d4'),
    k: app.hairColor || '#0f172a'
  };

  let grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_DOWN : CHAR_BITMAPS.TRAINER_DOWN;
  let hairDirKey = 'down';
  let flipX = false;
  if (p.dir === 'up') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_UP : CHAR_BITMAPS.TRAINER_UP;
    hairDirKey = 'up';
  } else if (p.dir === 'left' || p.dir === 'right') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_LEFT : CHAR_BITMAPS.TRAINER_LEFT;
    hairDirKey = 'left';
    flipX = (p.dir === 'right');
  }

  const mergedGrid = buildTrainerPixelGrid(grid, app.haircut, hairDirKey, 'classic', isSurfing);
  const baseLayer = isSurfing
    ? mergedGrid
    : mergedGrid.map((row, r) => (r < (hairDirKey === 'up' ? 7 : 8) ? row : "................"));
  drawBitmap16(ctx, baseLayer, palette, px, py, TILE_SIZE, flipX);
  drawOutfitOverlay16(ctx, app.outfit, hairDirKey, px, py, TILE_SIZE, flipX, isSurfing);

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

  if (getTileAt(pw.gridX, pw.gridY) === 'G') {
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

  const camX = Math.max(0, Math.min(MAP_COLS * TILE_SIZE - viewW, p.pixelX + TILE_SIZE / 2 - viewW / 2));
  const camY = Math.max(0, Math.min(MAP_ROWS * TILE_SIZE - viewH, p.pixelY + TILE_SIZE / 2 - viewH / 2));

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

  OVERWORLD_MONUMENT_DRAWERS.forEach(fnName => {
    if (typeof window[fnName] === 'function') window[fnName](ctx, animTick);
  });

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
  const standingTile = getTileAt(p.gridX, p.gridY);
  if (pw && pw.pixelY <= p.pixelY) {
    drawFollowerPartner(ctx, theme);
    drawPlayerTrainerSprite(ctx, p, theme, standingTile);
  } else {
    drawPlayerTrainerSprite(ctx, p, theme, standingTile);
    drawFollowerPartner(ctx, theme);
  }

  ctx.restore();
}