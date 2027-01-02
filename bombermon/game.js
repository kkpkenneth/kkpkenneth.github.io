/********************************************************************
 * game.js
 * Bombermon Core Engine, Enemy AI, Physics, Mobile Scrolling Camera
 * & Renderer (uses stages.js, storage.js, input.js)
 ********************************************************************/

(() => {
  const { COLS, ROWS, TILE, MAX_RANGE, MAX_BOMBS, MAX_SPEED, EMPTY, SOLID, SOFT } = GAME_CONST;
  const keys = InputManager.keys;
  const WORLD_W = COLS * TILE;
  const WORLD_H = ROWS * TILE;
  const camera = { x: 0, y: 0 };

  // DOM Elements
  const appRoot = document.getElementById('app-root');
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const hudStage = document.getElementById('hud-stage');
  const hudStageName = document.getElementById('hud-stage-name');
  const hudScore = document.getElementById('hud-score');
  const hudLives = document.getElementById('hud-lives');
  const hudBombs = document.getElementById('hud-bombs');
  const hudRange = document.getElementById('hud-range');
  const hudSpeed = document.getElementById('hud-speed');
  const hudFoes = document.getElementById('hud-foes');
  const hudGear = document.getElementById('hud-gear');
  const overlayMenu = document.getElementById('overlay-menu');
  const overlayLevels = document.getElementById('overlay-levels');
  const overlayStatus = document.getElementById('overlay-status');
  const statusTitle = document.getElementById('status-title');
  const statusDesc = document.getElementById('status-desc');
  const starterGrid = document.getElementById('starter-grid');
  const levelGrid = document.getElementById('level-grid');
  const btnBgm = document.getElementById('btn-bgm');
  const btnMute = document.getElementById('btn-mute');
  const btnFull = document.getElementById('btn-full');
  const btnContinue = document.getElementById('btn-continue');
  const btnLevels = document.getElementById('btn-levels');
  const btnCloseMenu = document.getElementById('btn-close-menu');
  const btnCloseLevels = document.getElementById('btn-close-levels');

  // State
  let selectedPartner = 'pikachu';
  let stageIndex = 0;
  let score = 0;
  let running = false;
  let grid = [];
  let bombs = [];
  let flames = [];
  let sparks = [];
  let dyingEntities = [];
  let powerups = [];
  let enemies = [];
  let traps = [];
  let specialTiles = [];
  let portal = null;
  let survivalTimer = 0;
  let survivalSpawnTimer = 0;
  let player = null;
  let lastTime = 0;
  let elapsed = 0;

  function isMobileScrollMode() {
    return window.matchMedia('(pointer: coarse) and (orientation: landscape), (max-height: 520px)').matches;
  }

  function resizeViewport() {
    if (!isMobileScrollMode()) {
      canvas.width = WORLD_W;
      canvas.height = WORLD_H;
      camera.x = 0;
      camera.y = 0;
      return;
    }

    const wrap = canvas.parentElement;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const viewH = Math.min(WORLD_H, 312);
    const viewW = Math.min(WORLD_W, Math.round(viewH * (rect.width / rect.height)));
    canvas.width = viewW;
    canvas.height = viewH;
  }

  function updateCamera(dt, snap = false) {
    if (!isMobileScrollMode() || !player) {
      camera.x = 0;
      camera.y = 0;
      return;
    }

    const maxX = Math.max(0, WORLD_W - canvas.width);
    const maxY = Math.max(0, WORLD_H - canvas.height);
    const targetX = Math.max(0, Math.min(maxX, player.x - canvas.width / 2));
    const targetY = Math.max(0, Math.min(maxY, player.y - canvas.height / 2));

    if (snap) {
      camera.x = targetX;
      camera.y = targetY;
    } else {
      const follow = Math.min(1, dt * 10);
      camera.x += (targetX - camera.x) * follow;
      camera.y += (targetY - camera.y) * follow;
    }
  }

  function getSpecialTile(c, r) {
    return specialTiles.find((t) => t.c === c && t.r === r) || null;
  }

  function spawnDeathEffect(e) {
    const size = e.boss ? TILE * 1.05 : TILE * 0.92;
    dyingEntities.push({
      id: e.id,
      x: e.x,
      y: e.y,
      size,
      flipX: e.flipX,
      timer: 0.55,
      maxTimer: 0.55
    });
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10;
      sparks.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(ang) * (70 + Math.random() * 50),
        vy: Math.sin(ang) * (70 + Math.random() * 50) - 25,
        life: 0.45 + Math.random() * 0.2,
        color: e.id === 'ditto' ? '#c084fc' : '#fef08a'
      });
    }
  }

  // --- UI SETUP ---
  function buildStarterMenu() {
    starterGrid.innerHTML = '';
    PLAYABLE_IDS.forEach((id) => {
      const info = POKEMON_SPRITES[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `starter-card${id === selectedPartner ? ' selected' : ''}`;

      const preview = document.createElement('canvas');
      preview.width = 16;
      preview.height = 16;
      preview.getContext('2d').drawImage(SpriteCache.get(id), 0, 0);

      const nameEl = document.createElement('span');
      nameEl.className = 'starter-name';
      nameEl.textContent = info.name;

      const perkEl = document.createElement('span');
      perkEl.className = 'starter-perk';
      perkEl.textContent = info.perk;

      card.append(preview, nameEl, perkEl);
      card.addEventListener('click', () => {
        SoundFX.click();
        selectedPartner = id;
        document.querySelectorAll('.starter-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
      starterGrid.appendChild(card);
    });
  }

  function buildHudSprites() {
    document.querySelectorAll('.stat-sprite[data-sprite]').forEach((el) => {
      const spriteId = el.dataset.sprite;
      const sctx = el.getContext('2d');
      sctx.imageSmoothingEnabled = false;
      sctx.clearRect(0, 0, 16, 16);
      sctx.drawImage(SpriteCache.get(spriteId), 0, 0);
    });
  }

  function updateGearBar() {
    hudGear.innerHTML = '';
    if (!player) return;
    const gearList = [
      { active: player.canKick, id: 'pu_kick', label: 'KICK' },
      { active: player.canPunch, id: 'pu_punch', label: 'PUNCH (E)' },
      { active: player.canThrow, id: 'pu_throw', label: 'THROW (E)' },
      { active: player.hasRemote, id: 'pu_remote', label: 'REMOTE (Q)' },
      { active: player.hasSpike, id: 'pu_spike', label: 'SPIKE' },
      { active: player.hasLineBomb, id: 'pu_line', label: 'CHAIN' },
      { active: player.canPassBombs, id: 'pu_bombpass', label: 'BOMB PASS' },
      { active: player.canPassSoft, id: 'pu_wallpass', label: 'WALL PASS' }
    ];
    gearList.forEach((g) => {
      if (!g.active) return;
      const pill = document.createElement('span');
      pill.className = 'gear-pill';
      const ic = document.createElement('canvas');
      ic.width = 16;
      ic.height = 16;
      ic.getContext('2d').drawImage(SpriteCache.get(g.id), 0, 0);
      pill.append(ic, document.createTextNode(g.label));
      hudGear.appendChild(pill);
    });
  }

  function renderStageThumbnail(cfg) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 48;
    const tctx = c.getContext('2d');
    tctx.imageSmoothingEnabled = false;

    const tile = 16;
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 4; col++) {
        tctx.fillStyle = (r + col) % 2 === 0 ? cfg.floorA : cfg.floorB;
        tctx.fillRect(col * tile, r * tile, tile, tile);
      }
    }

    tctx.fillStyle = cfg.solidFill;
    tctx.fillRect(1, 1, 14, 14);
    tctx.fillStyle = cfg.solidTop;
    tctx.fillRect(3, 3, 10, 8);

    const obs = ObstacleCache.get(cfg.softObstacle);
    if (obs) {
      tctx.drawImage(obs, 16, 16, 16, 16);
      tctx.drawImage(obs, 48, 0, 16, 16);
    }

    const foeId = cfg.survival ? 'ditto' : (cfg.enemies[cfg.enemies.length - 1]?.id || 'caterpie');
    SpriteCache.draw(tctx, foeId, 34, 16, 20, false);
    return c;
  }

  function buildLevelGrid() {
    if (!levelGrid) return;
    const store = SaveManager.getStore();
    const unlockedSet = new Set(Object.keys(store.levels).map(Number));
    levelGrid.innerHTML = '';

    STAGES.forEach((cfg, idx) => {
      const unlocked = unlockedSet.has(idx);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'level-card';
      card.disabled = !unlocked;

      const thumb = renderStageThumbnail(cfg);
      const numEl = document.createElement('span');
      numEl.className = 'level-num';
      numEl.textContent = unlocked ? `STAGE ${idx + 1}` : 'LOCKED';

      const nameEl = document.createElement('span');
      nameEl.className = 'level-name';
      nameEl.textContent = cfg.name;

      card.append(thumb, numEl, nameEl);
      if (unlocked) {
        card.addEventListener('click', () => {
          SoundFX.click();
          InputManager.enterMobileFullscreen(appRoot);
          overlayLevels.classList.add('hidden');
          const snap = store.levels[idx] || store.latest;
          restoreFromSnapshot(snap, selectedPartner !== snap.partner);
        });
      }
      levelGrid.appendChild(card);
    });
  }

  function refreshContinueButton() {
    const store = SaveManager.getStore();
    const save = store.latest;
    const hasLevels = Object.keys(store.levels).length > 0;

    if (save && POKEMON_SPRITES[save.partner]) {
      btnContinue.textContent = `CONTINUE (STAGE ${save.stageIndex + 1})`;
      btnContinue.classList.remove('hidden');
    } else {
      btnContinue.classList.add('hidden');
    }

    if (btnLevels) btnLevels.classList.toggle('hidden', !hasLevels);
    if (btnCloseMenu) btnCloseMenu.classList.toggle('hidden', !player || player.lives <= 0);
  }

  function restoreFromSnapshot(snap, useSelectedPartner = false) {
    if (!snap) return;
    const partnerId = useSelectedPartner ? selectedPartner : snap.partner;
    const partnerData = POKEMON_SPRITES[partnerId] || POKEMON_SPRITES.pikachu;
    const base = partnerData.stats;

    stageIndex = snap.stageIndex || 0;
    score = snap.score || 0;
    selectedPartner = partnerId;

    player = {
      id: partnerId,
      x: TILE * 1.5,
      y: TILE * 1.5,
      speed: useSelectedPartner ? Math.max(base.speed, snap.speed) : snap.speed,
      blades: snap.blades || 0,
      maxBombs: useSelectedPartner ? Math.max(base.bombs, snap.maxBombs) : snap.maxBombs,
      range: useSelectedPartner ? Math.max(base.range, snap.range) : snap.range,
      lives: Math.max(1, snap.lives || base.lives),
      canKick: Boolean(snap.canKick || base.canKick),
      canPunch: Boolean(snap.canPunch),
      canThrow: Boolean(snap.canThrow),
      hasRemote: Boolean(snap.hasRemote),
      hasSpike: Boolean(snap.hasSpike),
      hasLineBomb: Boolean(snap.hasLineBomb),
      canPassBombs: Boolean(snap.canPassBombs),
      canPassSoft: Boolean(snap.canPassSoft),
      carryingBomb: null,
      slideDir: null,
      teleporting: null,
      teleportCooldown: 0,
      moving: false,
      facing: 'right',
      flipX: true,
      invuln: 5.0,
      showShield: false
    };

    overlayMenu.classList.add('hidden');
    overlayLevels.classList.add('hidden');
    overlayStatus.classList.add('hidden');
    SoundFX.startBgm();
    loadStage(stageIndex);
  }

  function continueSavedGame() {
    const store = SaveManager.getStore();
    if (!store.latest) return;
    restoreFromSnapshot(store.latest, selectedPartner !== store.latest.partner);
  }

  // --- STAGE GENERATION ---
  function startNewGame() {
    stageIndex = 0;
    score = 0;
    const base = POKEMON_SPRITES[selectedPartner].stats;
    player = {
      id: selectedPartner,
      x: TILE * 1.5,
      y: TILE * 1.5,
      speed: base.speed,
      blades: 0,
      maxBombs: base.bombs,
      range: base.range,
      lives: base.lives,
      canKick: Boolean(base.canKick),
      canPunch: false,
      canThrow: false,
      hasRemote: false,
      hasSpike: false,
      hasLineBomb: false,
      canPassBombs: false,
      canPassSoft: false,
      carryingBomb: null,
      slideDir: null,
      teleporting: null,
      teleportCooldown: 0,
      moving: false,
      facing: 'right',
      flipX: true,
      invuln: 5.0,
      showShield: false
    };
    overlayMenu.classList.add('hidden');
    overlayLevels.classList.add('hidden');
    overlayStatus.classList.add('hidden');
    loadStage(stageIndex);
  }

  function loadStage(idx) {
    const cfg = STAGES[idx % STAGES.length];
    grid = Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
    bombs = [];
    flames = [];
    sparks = [];
    dyingEntities = [];
    powerups = [];
    enemies = [];
    traps = [];
    specialTiles = [];
    portal = null;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1 || (r % 2 === 0 && c % 2 === 0)) {
          grid[r][c] = SOLID;
        }
      }
    }

    const softTiles = [];
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        if (grid[r][c] !== EMPTY) continue;
        if (cfg.survival) {
          const nearCorner = (r <= 2 || r >= ROWS - 3) && (c <= 2 || c >= COLS - 3);
          const nearCenter = Math.abs(r - 5) <= 1 && Math.abs(c - 6) <= 1;
          if (nearCorner || nearCenter) continue;
        } else if (r <= 2 && c <= 2) {
          continue;
        }
        if (Math.random() < cfg.softDensity) {
          grid[r][c] = SOFT;
          softTiles.push({ r, c });
        }
      }
    }

    if (cfg.survival) {
      portal = null;
      survivalTimer = cfg.duration || 60;
      survivalSpawnTimer = 0.6;
    } else {
      survivalTimer = 0;
      survivalSpawnTimer = 0;
      if (softTiles.length > 0) {
        const pick = softTiles[Math.floor(Math.random() * softTiles.length)];
        portal = { r: pick.r, c: pick.c, revealed: false };
      }
    }

    if (player) {
      player.x = cfg.survival ? 6.5 * TILE : TILE * 1.5;
      player.y = cfg.survival ? 5.5 * TILE : TILE * 1.5;
      player.invuln = 5.0;
      player.showShield = false;
      player.carryingBomb = null;
      player.slideDir = null;
      player.teleporting = null;
      player.teleportCooldown = 0;
    }

    const openSpots = [];
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        if (grid[r][c] === EMPTY && r + c >= 6) openSpots.push({ r, c });
      }
    }

    const neededSpots = cfg.enemies.length + 12;
    while (openSpots.length < neededSpots && softTiles.length > 2) {
      const idxPop = Math.floor(Math.random() * softTiles.length);
      const t = softTiles.splice(idxPop, 1)[0];
      if (portal && t.r === portal.r && t.c === portal.c) continue;
      if (t.r + t.c >= 6) {
        grid[t.r][t.c] = EMPTY;
        openSpots.push(t);
      }
    }

    const speedScale = 1 + Math.floor(idx / STAGES.length) * 0.15;
    cfg.enemies.forEach((eCfg) => {
      const spot = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0] || { r: ROWS - 2, c: COLS - 2 };
      enemies.push({
        id: eCfg.id,
        x: (spot.c + 0.5) * TILE,
        y: (spot.r + 0.5) * TILE,
        hp: eCfg.hp,
        maxHp: eCfg.hp,
        speed: eCfg.speed * speedScale,
        smart: Boolean(eCfg.smart),
        boss: Boolean(eCfg.boss),
        decoy: Boolean(eCfg.decoy),
        dittoDying: 0,
        phase: eCfg.decoy ? false : Boolean(eCfg.phase),
        breathesFire: eCfg.decoy ? false : Boolean(eCfg.breathesFire),
        breaksWalls: eCfg.decoy ? false : Boolean(eCfg.breaksWalls),
        teleports: eCfg.decoy ? false : Boolean(eCfg.teleports),
        breaking: null,
        teleporting: null,
        teleportCooldown: 3.5 + Math.random() * 2.5,
        fireRange: eCfg.fireRange || 2,
        fireCooldown: 2.5 + Math.random() * 2.5,
        dir: ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)],
        flipX: false,
        invuln: 0,
        animPhase: Math.random() * Math.PI * 2
      });
    });

    if (!cfg.survival && idx >= 1) {
      const trapCount = Math.min(5, 2 + Math.floor(idx / 3));
      for (let t = 0; t < trapCount && openSpots.length > 0; t++) {
        const spot = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0];
        traps.push({ c: spot.c, r: spot.r, triggered: false, timer: 0.85, cooldown: 0 });
      }
    }

    if (cfg.gimmick === 'quicksand' && openSpots.length >= 2) {
      const pairs = openSpots.length >= 4 ? 2 : 1;
      for (let p = 0; p < pairs; p++) {
        const a = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0];
        const b = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0];
        specialTiles.push({ type: 'quicksand', c: a.c, r: a.r, destC: b.c, destR: b.r, pairId: p });
        specialTiles.push({ type: 'quicksand', c: b.c, r: b.r, destC: a.c, destR: a.r, pairId: p });
      }
    } else if (cfg.gimmick === 'ice') {
      const iceCount = Math.min(12, openSpots.length);
      for (let i = 0; i < iceCount; i++) {
        const spot = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0];
        specialTiles.push({ type: 'ice', c: spot.c, r: spot.r });
      }
    } else if (cfg.gimmick === 'conveyor') {
      const dirs = ['up', 'down', 'left', 'right'];
      const beltCount = Math.min(8, openSpots.length);
      for (let i = 0; i < beltCount; i++) {
        const spot = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0];
        const validDirs = dirs.filter((d) => {
          const [dc, dr] = DIR_VEC[d];
          return grid[spot.r + dr]?.[spot.c + dc] !== SOLID;
        });
        const dir = validDirs[Math.floor(Math.random() * validDirs.length)] || 'right';
        specialTiles.push({ type: 'conveyor', c: spot.c, r: spot.r, dir });
      }
    }

    resizeViewport();
    updateCamera(0, true);
    running = true;
    updateHud();
    if (player) SaveManager.save(player, stageIndex, score);
  }

  function spawnSurvivalDitto() {
    if (enemies.length >= 16) return;
    const spawn = SURVIVAL_SPAWNS[Math.floor(Math.random() * SURVIVAL_SPAWNS.length)];
    const pick = SURVIVAL_DISGUISES[Math.floor(Math.random() * SURVIVAL_DISGUISES.length)];
    enemies.push({
      id: pick.id,
      x: (spawn.c + 0.5) * TILE,
      y: (spawn.r + 0.5) * TILE,
      hp: pick.hp,
      maxHp: pick.hp,
      speed: pick.speed,
      smart: Math.random() < 0.65,
      boss: pick.hp >= 4,
      decoy: true,
      dittoDying: 0,
      phase: Boolean(pick.phase),
      breathesFire: Boolean(pick.breathesFire),
      breaksWalls: Boolean(pick.breaksWalls),
      teleports: Boolean(pick.teleports),
      breaking: null,
      teleporting: null,
      teleportCooldown: 3.0 + Math.random() * 2.5,
      fireRange: pick.fireRange || 2,
      fireCooldown: pick.breathesFire ? (2.2 + Math.random() * 2.0) : 99,
      dir: ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)],
      flipX: false,
      invuln: 0.4,
      animPhase: Math.random() * Math.PI * 2
    });
    updateHud();
  }

  function updateHud() {
    const cfg = STAGES[stageIndex % STAGES.length];
    hudStage.textContent = `STAGE ${stageIndex + 1}`;
    hudStageName.textContent = cfg.name;
    hudScore.textContent = score;
    hudLives.textContent = player ? player.lives : 0;
    hudBombs.textContent = player ? player.maxBombs : 0;
    hudRange.textContent = player ? (player.range >= MAX_RANGE ? 'MAX' : player.range) : 0;
    if (hudSpeed) {
      hudSpeed.textContent = player ? (player.speed >= MAX_SPEED ? 'MAX' : (1 + player.blades)) : 1;
    }
    hudFoes.textContent = enemies.length;
    updateGearBar();
  }

  // --- BOMBS, CHAIN BOMB, PUNCH, THROW & EDGE WRAP ---
  function createBombAt(c, r) {
    bombs.push({
      owner: 'player',
      spriteId: player.range >= MAX_RANGE ? 'electrode' : 'voltorb',
      c,
      r,
      x: (c + 0.5) * TILE,
      y: (r + 0.5) * TILE,
      vx: 0,
      vy: 0,
      range: player.range,
      remote: player.hasRemote,
      spike: player.hasSpike,
      timer: 2.3,
      passableByPlayer: true,
      airborne: false,
      airTime: 0,
      airDur: 0,
      startX: 0,
      startY: 0,
      targetX: 0,
      targetY: 0,
      airDir: null,
      hopsLeft: 0,
      totalHops: 0
    });
  }

  function placeBomb() {
    if (!running || !player || player.carryingBomb || player.teleporting) return;
    const activePlayerBombs = bombs.filter((b) => b.owner === 'player').length;
    if (activePlayerBombs >= player.maxBombs) return;

    const c = Math.floor(player.x / TILE);
    const r = Math.floor(player.y / TILE);
    const alreadyHere = bombs.some((b) => !b.airborne && b.c === c && b.r === r);

    if (alreadyHere) {
      if (player.hasLineBomb) {
        const [dc, dr] = DIR_VEC[player.facing];
        let remaining = player.maxBombs - activePlayerBombs;
        let placedAny = false;
        let nc = c + dc;
        let nr = r + dr;
        while (remaining > 0 && nc > 0 && nc < COLS - 1 && nr > 0 && nr < ROWS - 1) {
          if (grid[nr][nc] !== EMPTY) break;
          if (bombs.some((b) => !b.airborne && b.c === nc && b.r === nr)) break;
          createBombAt(nc, nr);
          remaining--;
          placedAny = true;
          nc += dc;
          nr += dr;
        }
        if (placedAny) SoundFX.placeBomb();
      }
      return;
    }

    if (grid[r][c] !== EMPTY) return;
    SoundFX.placeBomb();
    createBombAt(c, r);
  }

  function startBombHop(bomb) {
    const [dc, dr] = DIR_VEC[bomb.airDir];
    let nc = Math.floor(bomb.x / TILE) + dc;
    let nr = Math.floor(bomb.y / TILE) + dr;

    if (nc <= 0) {
      nc = COLS - 2;
      bomb.x = (COLS - 1.2) * TILE;
    } else if (nc >= COLS - 1) {
      nc = 1;
      bomb.x = 0.2 * TILE;
    }
    if (nr <= 0) {
      nr = ROWS - 2;
      bomb.y = (ROWS - 1.2) * TILE;
    } else if (nr >= ROWS - 1) {
      nr = 1;
      bomb.y = 0.2 * TILE;
    }

    bomb.startX = bomb.x;
    bomb.startY = bomb.y;
    bomb.targetX = (nc + 0.5) * TILE;
    bomb.targetY = (nr + 0.5) * TILE;
    bomb.airTime = 0;
    bomb.airDur = 0.12;
  }

  function launchBomb(bomb, dir, distanceTiles) {
    bomb.airborne = true;
    bomb.passableByPlayer = false;
    bomb.vx = 0;
    bomb.vy = 0;
    bomb.airDir = dir;
    bomb.hopsLeft = distanceTiles;
    bomb.totalHops = 0;
    startBombHop(bomb);
  }

  function handleAction() {
    if (!running || !player || player.teleporting) return;

    if (player.carryingBomb) {
      const b = player.carryingBomb;
      player.carryingBomb = null;
      b.x = player.x;
      b.y = player.y;
      bombs.push(b);
      launchBomb(b, player.facing, 3);
      SoundFX.throwBomb();
      return;
    }

    const pc = Math.floor(player.x / TILE);
    const pr = Math.floor(player.y / TILE);

    if (player.canThrow) {
      const idx = bombs.findIndex((b) => !b.airborne && Math.floor(b.x / TILE) === pc && Math.floor(b.y / TILE) === pr);
      if (idx !== -1) {
        player.carryingBomb = bombs.splice(idx, 1)[0];
        SoundFX.click();
        return;
      }
    }

    if (player.canPunch) {
      const [dc, dr] = DIR_VEC[player.facing];
      const targetBomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === pc + dc && Math.floor(b.y / TILE) === pr + dr);
      if (targetBomb) {
        launchBomb(targetBomb, player.facing, 3);
        SoundFX.punch();
      }
    }
  }

  function triggerRemoteDetonate() {
    if (!running || !player || !player.hasRemote) return;
    const remoteBomb = bombs.find((b) => b.owner === 'player' && b.remote && !b.airborne);
    if (remoteBomb) {
      SoundFX.detonate();
      detonateBomb(remoteBomb);
    }
  }

  function detonateBomb(bomb) {
    const idx = bombs.indexOf(bomb);
    if (idx === -1) return;
    bombs.splice(idx, 1);
    SoundFX.explode();

    const originC = Math.floor(bomb.x / TILE);
    const originR = Math.floor(bomb.y / TILE);
    spawnFlame(originC, originR, 'center', false, bomb.spike);

    const dirs = [
      { dc: 1, dr: 0, kind: 'h' },
      { dc: -1, dr: 0, kind: 'h' },
      { dc: 0, dr: 1, kind: 'v' },
      { dc: 0, dr: -1, kind: 'v' }
    ];

    dirs.forEach(({ dc, dr, kind }) => {
      for (let step = 1; step <= bomb.range; step++) {
        const nc = originC + dc * step;
        const nr = originR + dr * step;
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) break;
        if (grid[nr][nc] === SOLID) break;

        spawnFlame(nc, nr, kind, false, bomb.spike);

        const other = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === nc && Math.floor(b.y / TILE) === nr);
        if (other) {
          other.remote = false;
          if (other.timer > 0.06) other.timer = 0.06;
        }

        if (grid[nr][nc] === SOFT) {
          grid[nr][nc] = EMPTY;
          score += 25;
          if (portal && portal.r === nr && portal.c === nc) {
            portal.revealed = true;
          } else if (Math.random() < 0.38) {
            const pick = pickPowerup();
            powerups.push({ c: nc, r: nr, ...pick });
          }
          if (!bomb.spike) break;
        }
      }
    });
    updateHud();
  }

  function spawnFlame(c, r, kind = 'center', fromEnemy = false, spike = false) {
    flames.push({ c, r, kind, timer: 0.48, maxTimer: 0.48, fromEnemy, spike });
    for (let i = 0; i < 4; i++) {
      sparks.push({
        x: (c + 0.5) * TILE + (Math.random() - 0.5) * 16,
        y: (r + 0.5) * TILE + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 90,
        vy: (Math.random() - 0.5) * 90 - 20,
        life: 0.35 + Math.random() * 0.2,
        color: spike ? '#38bdf8' : (fromEnemy ? '#ef4444' : '#facc15')
      });
    }
  }

  function breatheEnemyFire(enemy, dc, dr) {
    const startC = Math.floor(enemy.x / TILE);
    const startR = Math.floor(enemy.y / TILE);
    const kind = dc !== 0 ? 'h' : 'v';
    SoundFX.explode();

    for (let step = 1; step <= enemy.fireRange; step++) {
      const nc = startC + dc * step;
      const nr = startR + dr * step;
      if (nr <= 0 || nr >= ROWS - 1 || nc <= 0 || nc >= COLS - 1) break;
      if (grid[nr][nc] !== EMPTY) break;

      spawnFlame(nc, nr, kind, true, false);

      const hitBomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === nc && Math.floor(b.y / TILE) === nr);
      if (hitBomb) {
        hitBomb.remote = false;
        if (hitBomb.timer > 0.08) hitBomb.timer = 0.08;
      }
    }
  }

  // --- COLLISION & MOVEMENT ---
  function isTileBlocked(c, r, forPlayer = false, canPhase = false) {
    if (r <= 0 || r >= ROWS - 1 || c <= 0 || c >= COLS - 1) return true;
    if (grid[r][c] === SOLID) return true;

    const passSoft = forPlayer ? Boolean(player && player.canPassSoft) : canPhase;
    if (!passSoft && grid[r][c] === SOFT) return true;

    const bomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === c && Math.floor(b.y / TILE) === r);
    if (bomb) {
      if (forPlayer && (bomb.passableByPlayer || (player && player.canPassBombs))) return false;
      return true;
    }
    return false;
  }

  function movePlayer(dt) {
    if (player.teleporting) return;

    const curC = Math.floor(player.x / TILE);
    const curR = Math.floor(player.y / TILE);
    const curTile = getSpecialTile(curC, curR);
    const onIce = curTile && curTile.type === 'ice';

    if (!onIce) player.slideDir = null;

    let dx = 0;
    let dy = 0;

    if (onIce && player.slideDir) {
      const [sdc, sdr] = DIR_VEC[player.slideDir];
      dx = sdc * 1.25;
      dy = sdr * 1.25;
    } else {
      if (keys.left) { dx -= 1; player.flipX = false; player.facing = 'left'; }
      if (keys.right) { dx += 1; player.flipX = true; player.facing = 'right'; }
      if (keys.up) { dy -= 1; player.facing = 'up'; }
      if (keys.down) { dy += 1; player.facing = 'down'; }

      if (onIce && (dx !== 0 || dy !== 0)) {
        player.slideDir = player.facing;
      }
    }

    if (dx !== 0 && dy !== 0) {
      dx *= 0.707;
      dy *= 0.707;
    }

    const prevX = player.x;
    const prevY = player.y;
    const step = player.speed * 60 * dt;
    const half = TILE * 0.36;

    if (dx !== 0) {
      const nextX = player.x + dx * step;
      const edgeC = Math.floor((nextX + Math.sign(dx) * half) / TILE);
      const topR = Math.floor((player.y - half) / TILE);
      const botR = Math.floor((player.y + half) / TILE);

      if (player.canKick && !player.canPassBombs) {
        const hitBomb = bombs.find((b) => !b.airborne && !b.passableByPlayer && Math.floor(b.x / TILE) === edgeC && Math.floor(b.y / TILE) === Math.floor(player.y / TILE));
        if (hitBomb && hitBomb.vx === 0 && hitBomb.vy === 0) {
          hitBomb.vx = Math.sign(dx) * 320;
          SoundFX.kick();
        }
      }

      if (!isTileBlocked(edgeC, topR, true) && !isTileBlocked(edgeC, botR, true)) {
        player.x = nextX;
      } else {
        const rowCenter = (Math.floor(player.y / TILE) + 0.5) * TILE;
        if (!isTileBlocked(edgeC, Math.floor(player.y / TILE), true)) {
          player.y += Math.sign(rowCenter - player.y) * Math.min(step, Math.abs(rowCenter - player.y));
        }
      }
    }

    if (dy !== 0) {
      const nextY = player.y + dy * step;
      const edgeR = Math.floor((nextY + Math.sign(dy) * half) / TILE);
      const leftC = Math.floor((player.x - half) / TILE);
      const rightC = Math.floor((player.x + half) / TILE);

      if (player.canKick && !player.canPassBombs) {
        const hitBomb = bombs.find((b) => !b.airborne && !b.passableByPlayer && Math.floor(b.y / TILE) === edgeR && Math.floor(b.x / TILE) === Math.floor(player.x / TILE));
        if (hitBomb && hitBomb.vx === 0 && hitBomb.vy === 0) {
          hitBomb.vy = Math.sign(dy) * 320;
          SoundFX.kick();
        }
      }

      if (!isTileBlocked(leftC, edgeR, true) && !isTileBlocked(rightC, edgeR, true)) {
        player.y = nextY;
      } else {
        const colCenter = (Math.floor(player.x / TILE) + 0.5) * TILE;
        if (!isTileBlocked(Math.floor(player.x / TILE), edgeR, true)) {
          player.x += Math.sign(colCenter - player.x) * Math.min(step, Math.abs(colCenter - player.x));
        }
      }
    }

    const movedDist = Math.hypot(player.x - prevX, player.y - prevY);
    player.moving = movedDist > 0.2;

    if (onIce && player.slideDir && !player.moving) {
      player.slideDir = null;
    }

    bombs.forEach((b) => {
      if (!b.passableByPlayer || b.airborne) return;
      if (Math.hypot(player.x - b.x, player.y - b.y) > TILE * 0.78) {
        b.passableByPlayer = false;
      }
    });

    const pc = Math.floor(player.x / TILE);
    const pr = Math.floor(player.y / TILE);
    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      if (p.c === pc && p.r === pr) {
        if (p.debuff) {
          if (typeof SoundFX.powerdown === 'function') SoundFX.powerdown();
          else SoundFX.hurt();
          if (p.type === 'slow') {
            player.speed = Math.max(2.0, player.speed - 0.4);
            player.blades = Math.max(0, player.blades - 1);
          }
          if (p.type === 'firedown') player.range = Math.max(1, player.range - 1);
          if (p.type === 'bombdown') player.maxBombs = Math.max(1, player.maxBombs - 1);
        } else {
          score += 100;
          if (p.type === 'oneup') {
            player.lives = Math.min(9, player.lives + 1);
            SoundFX.oneUp();
          } else if (p.type === 'vest') {
            player.invuln = Math.max(player.invuln, 10.0);
            player.showShield = true;
            SoundFX.oneUp();
          } else {
            SoundFX.powerup();
            if (p.type === 'range') player.range = Math.min(MAX_RANGE, player.range + 1);
            if (p.type === 'bomb') player.maxBombs = Math.min(MAX_BOMBS, player.maxBombs + 1);
            if (p.type === 'blades') {
              player.speed = Math.min(MAX_SPEED, player.speed + 0.4);
              player.blades++;
            }
            if (p.type === 'kick') player.canKick = true;
            if (p.type === 'punch') player.canPunch = true;
            if (p.type === 'throw') player.canThrow = true;
            if (p.type === 'remote') player.hasRemote = true;
            if (p.type === 'spike') player.hasSpike = true;
            if (p.type === 'line') player.hasLineBomb = true;
            if (p.type === 'bombpass') player.canPassBombs = true;
            if (p.type === 'wallpass') player.canPassSoft = true;
          }
        }
        powerups.splice(i, 1);
        updateHud();
        SaveManager.save(player, stageIndex, score);
      }
    }

    if (portal && portal.revealed && enemies.length === 0 && pc === portal.c && pr === portal.r) {
      running = false;
      SoundFX.stageClear();
      score += 500;
      updateHud();
      SaveManager.save(player, stageIndex + 1, score);
      showStatus(
        'STAGE CLEAR!',
        `You cleared ${STAGES[stageIndex % STAGES.length].name}! Ready for Stage ${stageIndex + 2}?`,
        'NEXT STAGE',
        () => {
          stageIndex++;
          overlayStatus.classList.add('hidden');
          loadStage(stageIndex);
        }
      );
    }
  }

  // --- ENEMY AI ---
  function updateEnemies(dt) {
    enemies.forEach((e) => {
      if (e.dittoDying > 0) return;
      if (e.invuln > 0) e.invuln -= dt;

      // Active psychic teleportation (Mewtwo, Beheeyem, Drowzee)
      if (e.teleporting) {
        e.teleporting.timer -= dt;
        if (e.teleporting.phase === 'in' && e.teleporting.timer <= 0) {
          e.x = (e.teleporting.destC + 0.5) * TILE;
          e.y = (e.teleporting.destR + 0.5) * TILE;
          e.teleporting.phase = 'out';
          e.teleporting.timer = 0.35;
        } else if (e.teleporting.phase === 'out' && e.teleporting.timer <= 0) {
          e.teleporting = null;
          e.teleportCooldown = 4.0 + Math.random() * 2.5;
        }
        return;
      }

      if (e.teleports && !e.breaking) {
        e.teleportCooldown -= dt;
        if (e.teleportCooldown <= 0) {
          const validSpots = [];
          for (let tr = 1; tr < ROWS - 1; tr++) {
            for (let tc = 1; tc < COLS - 1; tc++) {
              if (grid[tr][tc] !== EMPTY) continue;
              if (bombs.some((b) => !b.airborne && b.c === tc && b.r === tr)) continue;
              if (Math.hypot((tc + 0.5) * TILE - player.x, (tr + 0.5) * TILE - player.y) < TILE * 2.5) continue;
              validSpots.push({ c: tc, r: tr });
            }
          }
          if (validSpots.length > 0) {
            const dest = validSpots[Math.floor(Math.random() * validSpots.length)];
            e.teleporting = { phase: 'in', timer: 0.35, destC: dest.c, destR: dest.r };
            SoundFX.teleport();
            return;
          }
          e.teleportCooldown = 2.0;
        }
      }

      // Active 1-second soft-wall break
      if (e.breaking) {
        if (grid[e.breaking.r]?.[e.breaking.c] !== SOFT) {
          e.breaking = null;
        } else {
          e.breaking.timer -= dt;
          if (e.breaking.timer <= 0) {
            const { c: bc, r: br } = e.breaking;
            grid[br][bc] = EMPTY;
            if (portal && portal.r === br && portal.c === bc) {
              portal.revealed = true;
            }
            SoundFX.punch();
            for (let i = 0; i < 8; i++) {
              const ang = (Math.PI * 2 * i) / 8;
              sparks.push({
                x: (bc + 0.5) * TILE,
                y: (br + 0.5) * TILE,
                vx: Math.cos(ang) * (55 + Math.random() * 45),
                vy: Math.sin(ang) * (55 + Math.random() * 45) - 20,
                life: 0.35 + Math.random() * 0.15,
                color: '#cbd5e1'
              });
            }
            e.breaking = null;
          }
        }

        if (!player.teleporting && player.invuln <= 0 && Math.hypot(e.x - player.x, e.y - player.y) < TILE * 0.65) {
          damagePlayer();
        }
        return;
      }

      const c = Math.floor(e.x / TILE);
      const r = Math.floor(e.y / TILE);
      const cx = (c + 0.5) * TILE;
      const cy = (r + 0.5) * TILE;
      const nearCenter = Math.hypot(e.x - cx, e.y - cy) < 4;

      if (nearCenter) {
        const options = ['up', 'down', 'left', 'right'].filter((d) => {
          const [dc, dr] = DIR_VEC[d];
          return !isTileBlocked(c + dc, r + dr, false, e.phase);
        });

        const [curDc, curDr] = DIR_VEC[e.dir];
        const aheadC = c + curDc;
        const aheadR = r + curDr;
        const canBreakAhead = e.breaksWalls && grid[aheadR]?.[aheadC] === SOFT;

        if (canBreakAhead && Math.random() < 0.45) {
          e.x = cx;
          e.y = cy;
          e.breaking = { c: aheadC, r: aheadR, timer: 1.0, maxTimer: 1.0 };
          SoundFX.kick();
          return;
        }

        if (options.length > 0) {
          const blockedAhead = isTileBlocked(aheadC, aheadR, false, e.phase);
          if (blockedAhead || Math.random() < 0.25) {
            if (e.smart && Math.random() < 0.65) {
              options.sort((a, b) => {
                const [adc, adr] = DIR_VEC[a];
                const [bdc, bdr] = DIR_VEC[b];
                const da = Math.hypot((c + adc + 0.5) * TILE - player.x, (r + adr + 0.5) * TILE - player.y);
                const db = Math.hypot((c + bdc + 0.5) * TILE - player.x, (r + bdr + 0.5) * TILE - player.y);
                return da - db;
              });
              e.dir = options[0];
            } else {
              e.dir = options[Math.floor(Math.random() * options.length)];
            }
            e.x = cx;
            e.y = cy;
          }
        }
      }

      const [dc, dr] = DIR_VEC[e.dir];
      const step = e.speed * 60 * dt;
      const nextX = e.x + dc * step;
      const nextY = e.y + dr * step;
      const targetC = Math.floor((nextX + dc * TILE * 0.4) / TILE);
      const targetR = Math.floor((nextY + dr * TILE * 0.4) / TILE);

      if (!isTileBlocked(targetC, targetR, false, e.phase)) {
        e.x = nextX;
        e.y = nextY;
        if (dc < 0) e.flipX = false;
        if (dc > 0) e.flipX = true;
      } else if (e.breaksWalls && grid[targetR]?.[targetC] === SOFT) {
        e.breaking = { c: targetC, r: targetR, timer: 1.0, maxTimer: 1.0 };
        SoundFX.kick();
      } else {
        e.dir = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];
      }

      if (e.breathesFire) {
        e.fireCooldown -= dt;
        if (e.fireCooldown <= 0) {
          breatheEnemyFire(e, dc, dr);
          e.fireCooldown = 3.2 + Math.random() * 2.2;
        }
      }

      if (!player.teleporting && player.invuln <= 0 && Math.hypot(e.x - player.x, e.y - player.y) < TILE * 0.65) {
        damagePlayer();
      }
    });
  }

  function damagePlayer() {
    player.lives--;
    player.invuln = 2.0;
    player.showShield = false;
    SoundFX.hurt();
    updateHud();

    if (player.lives <= 0) {
      running = false;
      SaveManager.save(player, stageIndex, score, POKEMON_SPRITES[player.id].stats.lives);

      showStatus(
        'FAINTED!',
        `Final Score: ${score} on Stage ${stageIndex + 1}. Give it another shot!`,
        'RETRY STAGE',
        () => {
          overlayStatus.classList.add('hidden');
          player.lives = POKEMON_SPRITES[player.id].stats.lives;
          loadStage(stageIndex);
        }
      );
    }
  }

  function showStatus(title, desc, btnText, onNext) {
    statusTitle.textContent = title;
    statusDesc.textContent = desc;
    const nextBtn = document.getElementById('btn-next');
    nextBtn.textContent = btnText;
    nextBtn.onclick = onNext;
    overlayStatus.classList.remove('hidden');
  }

  // --- UPDATE LOOP ---
  function update(dt) {
    elapsed += dt;
    if (!running || !player) return;
    if (player.invuln > 0) {
      player.invuln -= dt;
      if (player.invuln <= 0) player.showShield = false;
    }
    if (player.teleportCooldown > 0) player.teleportCooldown -= dt;

    movePlayer(dt);

    // Quicksand Teleportation
    if (player.teleporting) {
      player.teleporting.timer -= dt;
      if (player.teleporting.phase === 'in' && player.teleporting.timer <= 0) {
        player.x = (player.teleporting.destC + 0.5) * TILE;
        player.y = (player.teleporting.destR + 0.5) * TILE;
        player.teleporting.phase = 'out';
        player.teleporting.timer = 0.35;
      } else if (player.teleporting.phase === 'out' && player.teleporting.timer <= 0) {
        player.teleporting = null;
        player.teleportCooldown = 1.5;
      }
    } else if (player.teleportCooldown <= 0) {
      const pc = Math.floor(player.x / TILE);
      const pr = Math.floor(player.y / TILE);
      const st = getSpecialTile(pc, pr);
      if (st && st.type === 'quicksand') {
        player.slideDir = null;
        player.x = (pc + 0.5) * TILE;
        player.y = (pr + 0.5) * TILE;
        player.teleporting = { phase: 'in', timer: 0.4, destC: st.destC, destR: st.destR };
        SoundFX.teleport();
      }
    }

    // Conveyor Belt Push
    const beltSpeed = 95 * dt;
    if (!player.teleporting) {
      const pt = getSpecialTile(Math.floor(player.x / TILE), Math.floor(player.y / TILE));
      if (pt && pt.type === 'conveyor') {
        const [dc, dr] = DIR_VEC[pt.dir];
        const nx = player.x + dc * beltSpeed;
        const ny = player.y + dr * beltSpeed;
        const tc = Math.floor((nx + dc * TILE * 0.36) / TILE);
        const tr = Math.floor((ny + dr * TILE * 0.36) / TILE);
        if (!isTileBlocked(tc, tr, true)) {
          player.x = nx;
          player.y = ny;
        }
      }
    }

    bombs.forEach((b) => {
      if (b.airborne || b.vx !== 0 || b.vy !== 0) return;
      const bt = getSpecialTile(Math.floor(b.x / TILE), Math.floor(b.y / TILE));
      if (bt && bt.type === 'conveyor') {
        const [dc, dr] = DIR_VEC[bt.dir];
        const nx = b.x + dc * beltSpeed;
        const ny = b.y + dr * beltSpeed;
        const tc = Math.floor((nx + dc * TILE * 0.42) / TILE);
        const tr = Math.floor((ny + dr * TILE * 0.42) / TILE);
        if (grid[tr]?.[tc] === EMPTY) {
          b.x = nx;
          b.y = ny;
          b.c = Math.floor(b.x / TILE);
          b.r = Math.floor(b.y / TILE);
        }
      }
    });

    enemies.forEach((e) => {
      if (e.phase || e.dittoDying > 0 || e.breaking || e.teleporting) return;
      const et = getSpecialTile(Math.floor(e.x / TILE), Math.floor(e.y / TILE));
      if (et && et.type === 'conveyor') {
        const [dc, dr] = DIR_VEC[et.dir];
        const nx = e.x + dc * beltSpeed;
        const ny = e.y + dr * beltSpeed;
        const tc = Math.floor((nx + dc * TILE * 0.4) / TILE);
        const tr = Math.floor((ny + dr * TILE * 0.4) / TILE);
        if (!isTileBlocked(tc, tr, false, false)) {
          e.x = nx;
          e.y = ny;
        }
      }
    });

    // Update bombs
    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];

      if (b.airborne) {
        b.airTime += dt;
        const t = Math.min(1, b.airTime / b.airDur);
        b.x = b.startX + (b.targetX - b.startX) * t;
        b.y = b.startY + (b.targetY - b.startY) * t;

        if (t >= 1) {
          b.hopsLeft--;
          b.totalHops++;
          const lc = Math.floor(b.x / TILE);
          const lr = Math.floor(b.y / TILE);
          const occupied = grid[lr]?.[lc] !== EMPTY || bombs.some((o) => o !== b && !o.airborne && o.c === lc && o.r === lr);

          if ((b.hopsLeft > 0 || occupied) && b.totalHops < 22) {
            startBombHop(b);
          } else {
            b.airborne = false;
            b.c = lc;
            b.r = lr;
          }
        }
        continue;
      }

      if (!b.remote) b.timer -= dt;

      if (b.vx !== 0 || b.vy !== 0) {
        const nx = b.x + b.vx * dt;
        const ny = b.y + b.vy * dt;
        const nc = Math.floor((nx + Math.sign(b.vx) * TILE * 0.45) / TILE);
        const nr = Math.floor((ny + Math.sign(b.vy) * TILE * 0.45) / TILE);
        const hitEnemy = enemies.some((e) => !e.teleporting && Math.hypot(e.x - nx, e.y - ny) < TILE * 0.6);
        if (grid[nr]?.[nc] === EMPTY && !hitEnemy && !bombs.some((o) => o !== b && !o.airborne && Math.floor(o.x / TILE) === nc && Math.floor(o.y / TILE) === nr)) {
          b.x = nx;
          b.y = ny;
          b.c = Math.floor(b.x / TILE);
          b.r = Math.floor(b.y / TILE);
        } else {
          b.x = (Math.floor(b.x / TILE) + 0.5) * TILE;
          b.y = (Math.floor(b.y / TILE) + 0.5) * TILE;
          b.vx = 0;
          b.vy = 0;
        }
      }

      if (!b.remote && b.timer <= 0) detonateBomb(b);
    }

    // Update pressure-mine traps
    traps.forEach((tr) => {
      if (tr.cooldown > 0) {
        tr.cooldown -= dt;
        return;
      }

      if (!tr.triggered) {
        const playerOn = !player.teleporting && Math.floor(player.x / TILE) === tr.c && Math.floor(player.y / TILE) === tr.r;
        const enemyOn = enemies.some((e) => !e.phase && !e.teleporting && Math.floor(e.x / TILE) === tr.c && Math.floor(e.y / TILE) === tr.r);
        if (playerOn || enemyOn) {
          tr.triggered = true;
          tr.timer = 0.85;
          SoundFX.trapBeep();
        }
      } else {
        tr.timer -= dt;
        if (tr.timer <= 0) {
          tr.triggered = false;
          tr.cooldown = 4.0;
          SoundFX.explode();

          const triggerBombAt = (bc, br) => {
            const hitBomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === bc && Math.floor(b.y / TILE) === br);
            if (hitBomb) {
              hitBomb.remote = false;
              if (hitBomb.timer > 0.06) hitBomb.timer = 0.06;
            }
          };

          spawnFlame(tr.c, tr.r, 'center', false, false);
          triggerBombAt(tr.c, tr.r);

          [[1, 0, 'h'], [-1, 0, 'h'], [0, 1, 'v'], [0, -1, 'v']].forEach(([dc, dr, kind]) => {
            const nc = tr.c + dc;
            const nr = tr.r + dr;
            if (nr > 0 && nr < ROWS - 1 && nc > 0 && nc < COLS - 1 && grid[nr][nc] !== SOLID) {
              spawnFlame(nc, nr, kind, false, false);
              triggerBombAt(nc, nr);
              if (grid[nr][nc] === SOFT) {
                grid[nr][nc] = EMPTY;
                if (portal && portal.r === nr && portal.c === nc) {
                  portal.revealed = true;
                }
              }
            }
          });
        }
      }
    });

    if (portal && !portal.revealed && grid[portal.r]?.[portal.c] === EMPTY) {
      portal.revealed = true;
    }

    // Update flames & check hits
    for (let i = flames.length - 1; i >= 0; i--) {
      const f = flames[i];
      f.timer -= dt;

      bombs.forEach((b) => {
        if (!b.airborne && Math.floor(b.x / TILE) === f.c && Math.floor(b.y / TILE) === f.r) {
          b.remote = false;
          if (b.timer > 0.06) b.timer = 0.06;
        }
      });

      if (!player.teleporting && player.invuln <= 0 && Math.floor(player.x / TILE) === f.c && Math.floor(player.y / TILE) === f.r) {
        damagePlayer();
      }

      if (!f.fromEnemy) {
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          if (e.dittoDying > 0 || e.teleporting) continue;
          if (e.invuln <= 0 && Math.floor(e.x / TILE) === f.c && Math.floor(e.y / TILE) === f.r) {
            if (e.decoy) {
              e.decoy = false;
              e.id = 'ditto';
              e.hp = 1;
              e.maxHp = 1;
              e.boss = false;
              e.breaking = null;
              e.dittoDying = 1.0;
              e.invuln = 2.0;
              SoundFX.dittoReveal();
              continue;
            }

            e.hp--;
            e.invuln = 0.6;
            if (e.hp <= 0) {
              SoundFX.enemyKo();
              score += e.boss ? 400 : 150;
              spawnDeathEffect(e);
              enemies.splice(j, 1);
              updateHud();
            } else {
              SoundFX.hurt();
            }
          }
        }
      }

      if (f.timer <= 0) flames.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) sparks.splice(i, 1);
    }

    // 1-Minute Survival Mode
    const curStageCfg = STAGES[stageIndex % STAGES.length];
    if (curStageCfg.survival) {
      survivalTimer -= dt;
      survivalSpawnTimer -= dt;
      if (survivalSpawnTimer <= 0) {
        spawnSurvivalDitto();
        survivalSpawnTimer = Math.max(0.9, 1.6 - (60 - survivalTimer) * 0.01);
      }
      if (survivalTimer <= 0) {
        survivalTimer = 0;
        enemies.forEach((e) => spawnDeathEffect(e));
        enemies = [];
        running = false;
        SoundFX.stageClear();
        score += 1000;
        updateHud();
        SaveManager.save(player, stageIndex + 1, score);
        showStatus(
          'SURVIVAL COMPLETE!',
          `You survived 1 minute in Ditto Lab! Bonus +1000 pts.`,
          'NEXT STAGE',
          () => {
            stageIndex++;
            overlayStatus.classList.add('hidden');
            loadStage(stageIndex);
          }
        );
        return;
      }
    }

    updateEnemies(dt);

    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.dittoDying > 0) {
        e.dittoDying -= dt;
        if (e.dittoDying <= 0) {
          SoundFX.enemyKo();
          score += 150;
          spawnDeathEffect(e);
          enemies.splice(i, 1);
          updateHud();
        }
      }
    }

    for (let i = dyingEntities.length - 1; i >= 0; i--) {
      dyingEntities[i].timer -= dt;
      if (dyingEntities[i].timer <= 0) dyingEntities.splice(i, 1);
    }

    updateCamera(dt, false);
  }

  // --- RENDER ---
  function drawPixelHeart(x, y, filled) {
    const px = 1.5;
    ctx.fillStyle = filled ? '#ef4444' : '#cbd5e1';
    for (let row = 0; row < HEART_PIXELS.length; row++) {
      for (let col = 0; col < HEART_PIXELS[row].length; col++) {
        if (HEART_PIXELS[row][col] === 'x') {
          ctx.fillRect(x + col * px, y + row * px, px, px);
        }
      }
    }
  }

  function render() {
    const cfg = STAGES[stageIndex % STAGES.length];

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? cfg.floorA : cfg.floorB;
        ctx.fillRect(c * TILE, r * TILE, TILE, TILE);

        if (grid[r][c] === SOLID) {
          ctx.fillStyle = cfg.solidFill;
          ctx.fillRect(c * TILE + 2, r * TILE + 2, TILE - 4, TILE - 4);
          ctx.fillStyle = cfg.solidTop;
          ctx.fillRect(c * TILE + 6, r * TILE + 6, TILE - 12, TILE - 16);
        } else if (grid[r][c] === SOFT) {
          const breaker = enemies.find((e) => e.breaking && e.breaking.c === c && e.breaking.r === r);
          const breakP = breaker ? 1 - breaker.breaking.timer / breaker.breaking.maxTimer : 0;
          const shakeX = breaker ? Math.sin(elapsed * 55) * (2 + breakP * 3) : 0;
          const shakeY = breaker ? Math.cos(elapsed * 48) * (1.5 + breakP * 2) : 0;

          const obsCanvas = ObstacleCache.get(cfg.softObstacle);
          if (obsCanvas) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(obsCanvas, c * TILE + 2 + shakeX, r * TILE + 2 + shakeY, TILE - 4, TILE - 4);
          } else {
            ctx.fillStyle = cfg.softFill;
            ctx.fillRect(c * TILE + 3 + shakeX, r * TILE + 3 + shakeY, TILE - 6, TILE - 6);
            ctx.fillStyle = cfg.softDetail;
            ctx.fillRect(c * TILE + 9 + shakeX, r * TILE + 11 + shakeY, 8, 12);
          }

          if (breaker) {
            const bx = c * TILE + shakeX;
            const by = r * TILE + shakeY;
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(bx + 12, by + 10);
            ctx.lineTo(bx + 24, by + 22);
            if (breakP > 0.33) {
              ctx.lineTo(bx + 16, by + 36);
              ctx.moveTo(bx + 24, by + 22);
              ctx.lineTo(bx + 36, by + 16);
            }
            if (breakP > 0.66) {
              ctx.moveTo(bx + 24, by + 22);
              ctx.lineTo(bx + 35, by + 38);
            }
            ctx.stroke();
          }
        }
      }
    }

    specialTiles.forEach((t) => {
      const x = t.c * TILE;
      const y = t.r * TILE;
      const cx = x + TILE / 2;
      const cy = y + TILE / 2;

      if (t.type === 'quicksand') {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(elapsed * 3.5);
        for (let ring = 3; ring >= 1; ring--) {
          const rad = (ring / 3) * (TILE * 0.38) - ((elapsed * 12) % 6);
          if (rad <= 2) continue;
          ctx.strokeStyle = ring % 2 === 0 ? '#fde68a' : '#92400e';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 1.5);
          ctx.stroke();
        }
        ctx.restore();
      } else if (t.type === 'ice') {
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(x + 1, y + 1, TILE - 2, TILE - 2);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(x + 6, y + 6, 14, 4);
        ctx.fillRect(x + 22, y + 18, 16, 4);
        ctx.fillRect(x + 10, y + 32, 12, 4);
      } else if (t.type === 'conveyor') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
        ctx.save();
        ctx.translate(cx, cy);
        const angleMap = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
        ctx.rotate(angleMap[t.dir]);
        const shift = (elapsed * 42) % 16;
        ctx.fillStyle = '#facc15';
        for (let ox = -18 + shift; ox <= 18; ox += 16) {
          ctx.beginPath();
          ctx.moveTo(ox - 5, -9);
          ctx.lineTo(ox + 3, 0);
          ctx.lineTo(ox - 5, 9);
          ctx.lineTo(ox - 1, 9);
          ctx.lineTo(ox + 7, 0);
          ctx.lineTo(ox - 1, -9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (cfg.survival) {
      SURVIVAL_SPAWNS.forEach((sp) => {
        const sx = (sp.c + 0.5) * TILE;
        const sy = (sp.r + 0.5) * TILE;
        const pulse = 14 + Math.sin(elapsed * 6) * 3;
        ctx.fillStyle = 'rgba(147, 51, 234, 0.25)';
        ctx.beginPath();
        ctx.arc(sx, sy, TILE * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(sx, sy, pulse, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    if (portal && portal.revealed) {
      const px = (portal.c + 0.5) * TILE;
      const py = (portal.r + 0.5) * TILE;
      const active = enemies.length === 0;

      ctx.fillStyle = active ? '#a855f7' : '#334155';
      ctx.beginPath();
      ctx.arc(px, py, TILE * 0.36, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = active ? '#fef08a' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px, py, TILE * 0.24, 0, Math.PI * 2);
      ctx.stroke();

      if (active) {
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(px, py, TILE * 0.14 + Math.sin(elapsed * 8) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    traps.forEach((tr) => {
      const tx = tr.c * TILE;
      const ty = tr.r * TILE;
      ctx.fillStyle = tr.cooldown > 0 ? '#94a3b8' : '#475569';
      ctx.fillRect(tx + 10, ty + 10, TILE - 20, TILE - 20);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(tx + 13, ty + 13, TILE - 26, TILE - 26);

      if (tr.triggered) {
        ctx.fillStyle = Math.floor(elapsed * 24) % 2 === 0 ? '#ef4444' : '#facc15';
      } else if (tr.cooldown > 0) {
        ctx.fillStyle = '#64748b';
      } else {
        ctx.fillStyle = '#dc2626';
      }
      ctx.fillRect(tx + 19, ty + 19, TILE - 38, TILE - 38);
    });

    powerups.forEach((p) => {
      const bob = Math.sin(elapsed * 6 + p.c) * 2.5;
      const size = TILE * 0.78;
      const px = p.c * TILE + (TILE - size) / 2;
      const py = p.r * TILE + (TILE - size) / 2 + bob;
      SpriteCache.draw(ctx, p.spriteId, px, py, size, false);
    });

    bombs.forEach((b) => {
      const arcY = b.airborne ? -Math.sin((b.airTime / b.airDur) * Math.PI) * 28 : 0;
      const pulse = b.remote ? 1 + Math.sin(elapsed * 8) * 0.06 : 1 + Math.sin(b.timer * 16) * 0.09;
      const size = TILE * 0.92 * pulse;
      const jitterX = !b.remote && !b.airborne && b.timer < 0.65 ? (Math.random() - 0.5) * 4 : 0;
      const jitterY = !b.remote && !b.airborne && b.timer < 0.65 ? (Math.random() - 0.5) * 4 : 0;

      if (b.airborne) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
        ctx.beginPath();
        ctx.ellipse(b.x, b.y + 12, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      SpriteCache.draw(ctx, b.spriteId, b.x - size / 2 + jitterX, b.y - size / 2 + jitterY + arcY, size, false);

      if (b.remote) {
        ctx.fillStyle = Math.floor(elapsed * 6) % 2 === 0 ? '#22c55e' : '#facc15';
        ctx.fillRect(b.x - 3, b.y - size / 2 + arcY - 2, 6, 4);
      }
    });

    flames.forEach((f) => {
      const progress = 1 - f.timer / f.maxTimer;
      const scale = progress < 0.2 ? 0.6 + progress * 2 : 1 - (progress - 0.2) * 0.4;
      const flicker = Math.sin(elapsed * 45 + f.c + f.r) * 3;
      const cx = (f.c + 0.5) * TILE;
      const cy = (f.r + 0.5) * TILE;

      const outerColor = f.spike ? '#0284c7' : (f.fromEnemy ? '#dc2626' : '#ea580c');
      const midColor = f.spike ? '#38bdf8' : '#f97316';
      const coreColor = f.spike ? '#e0f2fe' : '#fef08a';

      const w = (f.kind === 'v' ? TILE * 0.72 : TILE) * scale + flicker;
      const h = (f.kind === 'h' ? TILE * 0.72 : TILE) * scale + flicker;

      ctx.fillStyle = outerColor;
      ctx.fillRect(cx - w / 2, cy - h / 2, w, h);

      ctx.fillStyle = midColor;
      ctx.fillRect(cx - w * 0.36, cy - h * 0.36, w * 0.72, h * 0.72);

      ctx.fillStyle = coreColor;
      ctx.fillRect(cx - w * 0.2, cy - h * 0.2, w * 0.4, h * 0.4);
    });

    sparks.forEach((s) => {
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
    });

    enemies.forEach((e) => {
      if (e.invuln > 0 && e.dittoDying <= 0 && Math.floor(e.invuln * 16) % 2 === 0) return;
      const size = e.boss ? TILE * 1.05 : TILE * 0.92;
      const t = elapsed * (e.speed * 3.5) + e.animPhase;
      const bobY = e.dittoDying > 0
        ? Math.sin(elapsed * 30) * 2
        : (e.phase ? Math.sin(elapsed * 4 + e.animPhase) * 4 : -Math.abs(Math.sin(t)) * 3.5);
      const squashX = 1 + Math.sin(t * 2) * 0.05;
      const squashY = 1 - Math.sin(t * 2) * 0.05;
      const tilt = e.dittoDying > 0 ? Math.sin(elapsed * 28) * 0.16 : Math.sin(t) * 0.07;

      let ramX = 0;
      let ramY = 0;
      if (e.breaking) {
        const [rdc, rdr] = DIR_VEC[e.dir];
        const thrust = Math.max(0, Math.sin(elapsed * 26)) * 6;
        ramX = rdc * thrust;
        ramY = rdr * thrust;
      }

      ctx.save();
      if (e.teleporting) {
        const tp = e.teleporting.phase === 'in'
          ? e.teleporting.timer / 0.35
          : 1 - e.teleporting.timer / 0.35;
        const s = Math.max(0.12, tp);
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(e.x, e.y, TILE * 0.42 * (1.2 - s * 0.4), 0, Math.PI * 2);
        ctx.stroke();
        ctx.translate(e.x, e.y);
        ctx.rotate((1 - s) * Math.PI * 3);
        ctx.scale(s, s);
        SpriteCache.draw(ctx, e.id, -size / 2, -size / 2, size, e.flipX);
      } else {
        if (e.phase) ctx.globalAlpha = 0.82;
        ctx.translate(e.x + ramX, e.y + bobY + ramY);
        ctx.rotate(tilt);
        ctx.scale(squashX, squashY);
        SpriteCache.draw(ctx, e.id, -size / 2, -size / 2, size, e.flipX);
      }
      ctx.restore();

      if (e.maxHp > 1 && !e.teleporting) {
        const heartW = 10.5;
        const gap = 3;
        const totalW = e.maxHp * heartW + (e.maxHp - 1) * gap;
        const startX = e.x - totalW / 2;
        const heartY = e.y - size / 2 - 11;
        for (let h = 0; h < e.maxHp; h++) {
          drawPixelHeart(startX + h * (heartW + gap), heartY, h < e.hp);
        }
      }
    });

    dyingEntities.forEach((d) => {
      const p = 1 - d.timer / d.maxTimer;
      const scale = Math.max(0.1, 1 - p * 0.85);
      const liftY = -Math.sin(p * Math.PI) * 18;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p);
      ctx.translate(d.x, d.y + liftY);
      ctx.rotate(p * Math.PI * 4);
      ctx.scale(scale, scale);
      SpriteCache.draw(ctx, d.id, -d.size / 2, -d.size / 2, d.size, d.flipX);
      ctx.restore();
    });

    if (player) {
      const size = TILE * 0.96;
      const walkT = elapsed * 14;
      const bobY = player.moving ? -Math.abs(Math.sin(walkT)) * 4 : 0;
      const squashX = player.moving ? 1 + Math.sin(walkT * 2) * 0.06 : 1 + Math.sin(elapsed * 4) * 0.03;
      const squashY = player.moving ? 1 - Math.sin(walkT * 2) * 0.06 : 1 - Math.sin(elapsed * 4) * 0.03;
      const tilt = player.moving ? Math.sin(walkT) * 0.08 : 0;

      if (player.invuln > 0 && player.showShield && !player.teleporting) {
        ctx.save();
        ctx.strokeStyle = Math.floor(elapsed * 10) % 2 === 0 ? '#facc15' : '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(player.x, player.y, TILE * 0.46 + Math.sin(elapsed * 12) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const pc = Math.floor(player.x / TILE);
      const pr = Math.floor(player.y / TILE);
      const isPhasing = (player.canPassSoft && grid[pr]?.[pc] === SOFT) ||
        (player.canPassBombs && bombs.some((b) => !b.airborne && b.c === pc && b.r === pr));

      ctx.save();
      if (player.invuln > 0) {
        ctx.globalAlpha = 0.78 + Math.sin(elapsed * 20) * 0.22;
      } else if (isPhasing) {
        ctx.globalAlpha = 0.58;
      }

      if (player.teleporting) {
        const t = player.teleporting.phase === 'in'
          ? player.teleporting.timer / 0.4
          : 1 - player.teleporting.timer / 0.35;
        const s = Math.max(0.15, t);
        ctx.translate(player.x, player.y);
        ctx.rotate((1 - s) * Math.PI * 3);
        ctx.scale(s, s);
        SpriteCache.draw(ctx, player.id, -size / 2, -size / 2, size, player.flipX);
      } else {
        ctx.translate(player.x, player.y + bobY);
        ctx.rotate(tilt);
        ctx.scale(squashX, squashY);
        SpriteCache.draw(ctx, player.id, -size / 2, -size / 2, size, player.flipX);
      }
      ctx.restore();

      if (player.carryingBomb && !player.teleporting) {
        const bSize = TILE * 0.78;
        SpriteCache.draw(ctx, player.carryingBomb.spriteId, player.x - bSize / 2, player.y - TILE * 0.95 + bobY, bSize, false);
      }
    }

    if (portal && portal.revealed && enemies.length === 0) {
      const px = (portal.c + 0.5) * TILE;
      const py = (portal.r + 0.5) * TILE;
      const beamW = 28 + Math.sin(elapsed * 6) * 4;

      const grad = ctx.createLinearGradient(px, py, px, 0);
      grad.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
      grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.35)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(px - beamW / 2, 0, beamW, py);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(px - 5, 0, 10, py);

      for (let i = 0; i < 5; i++) {
        const offset = ((elapsed * 90 + i * 70) % py);
        const sparkX = px + Math.sin(elapsed * 4 + i * 2) * 10;
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(sparkX - 2, py - offset, 4, 4);
      }
    }

    ctx.restore();

    if (cfg.survival && running) {
      const secs = Math.max(0, Math.ceil(survivalTimer));
      const m = Math.floor(secs / 60);
      const s = String(secs % 60).padStart(2, '0');
      const label = `SURVIVE ${m}:${s}`;
      ctx.save();
      ctx.fillStyle = secs <= 10 ? 'rgba(220, 38, 38, 0.9)' : 'rgba(15, 23, 42, 0.82)';
      ctx.fillRect(canvas.width / 2 - 74, 8, 148, 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, canvas.width / 2, 22);
      ctx.restore();
    }
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTime) / 1000 || 0);
    lastTime = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // --- WIRE UP INPUT & MENU BUTTONS ---
  InputManager.init({
    onBomb: placeBomb,
    onAction: handleAction,
    onDetonate: triggerRemoteDetonate
  });

  document.getElementById('btn-start').addEventListener('click', () => {
    SoundFX.click();
    InputManager.enterMobileFullscreen(appRoot);
    SoundFX.startBgm();
    startNewGame();
  });

  btnContinue.addEventListener('click', () => {
    SoundFX.click();
    InputManager.enterMobileFullscreen(appRoot);
    continueSavedGame();
  });

  if (btnLevels) {
    btnLevels.addEventListener('click', () => {
      SoundFX.click();
      buildLevelGrid();
      overlayMenu.classList.add('hidden');
      overlayLevels.classList.remove('hidden');
    });
  }

  if (btnCloseLevels) {
    btnCloseLevels.addEventListener('click', () => {
      SoundFX.click();
      overlayLevels.classList.add('hidden');
      overlayMenu.classList.remove('hidden');
    });
  }

  if (btnCloseMenu) {
    btnCloseMenu.addEventListener('click', () => {
      SoundFX.click();
      overlayMenu.classList.add('hidden');
      if (player && player.lives > 0) running = true;
    });
  }

  document.getElementById('btn-restart').addEventListener('click', () => {
    SoundFX.click();
    running = false;
    refreshContinueButton();
    overlayStatus.classList.add('hidden');
    overlayLevels.classList.add('hidden');
    overlayMenu.classList.remove('hidden');
  });

  document.getElementById('btn-menu').addEventListener('click', () => {
    SoundFX.click();
    if (running && player) SaveManager.save(player, stageIndex, score);
    running = false;
    refreshContinueButton();
    overlayStatus.classList.add('hidden');
    overlayLevels.classList.add('hidden');
    overlayMenu.classList.remove('hidden');
  });

  btnBgm.addEventListener('click', () => {
    const isMuted = SoundFX.toggleBgm();
    btnBgm.classList.toggle('is-off', isMuted);
  });

  btnMute.addEventListener('click', () => {
    const isMuted = SoundFX.toggleMute();
    btnMute.classList.toggle('is-off', isMuted);
  });

  if (btnFull) {
    btnFull.addEventListener('click', () => {
      SoundFX.click();
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl) {
        const req = appRoot.requestFullscreen || appRoot.webkitRequestFullscreen;
        if (req) req.call(appRoot).catch(() => {});
      } else {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document).catch(() => {});
      }
    });
  }

  window.addEventListener('resize', () => {
    resizeViewport();
    updateCamera(0, true);
  });

  document.addEventListener('fullscreenchange', () => {
    setTimeout(() => {
      resizeViewport();
      updateCamera(0, true);
    }, 60);
  });

  // Boot
  buildStarterMenu();
  buildHudSprites();
  refreshContinueButton();
  loadStage(0);
  running = false;
  requestAnimationFrame(loop);
})();