/********************************************************************
 * storage.js
 * LocalStorage per-level snapshot persistence, obstacle sprite cache,
 * and weighted power-up picker (rarely needs changes)
 ********************************************************************/

function pickPowerup() {
  const total = POWERUP_POOL.reduce((s, p) => s + p.weight, 0);
  let r = Math.random() * total;
  for (const p of POWERUP_POOL) {
    r -= p.weight;
    if (r <= 0) return { type: p.type, spriteId: p.spriteId, debuff: Boolean(p.debuff) };
  }
  return { type: 'range', spriteId: 'pu_fire', debuff: false };
}

const ObstacleCache = (() => {
  const cache = new Map();
  function get(key) {
    if (!key || typeof OBSTACLE_DEFS === 'undefined' || !OBSTACLE_DEFS[key]) return null;
    if (!cache.has(key)) {
      const def = OBSTACLE_DEFS[key];
      const c = document.createElement('canvas');
      c.width = 16;
      c.height = 16;
      const octx = c.getContext('2d');
      for (let y = 0; y < 16; y++) {
        const row = def.grid[y];
        if (!row) continue;
        for (let x = 0; x < 16; x++) {
          const ch = row[x];
          if (ch === '.') continue;
          const color = def.palette[ch];
          if (!color) continue;
          octx.fillStyle = color;
          octx.fillRect(x, y, 1, 1);
        }
      }
      cache.set(key, c);
    }
    return cache.get(key);
  }
  return { get };
})();

const SaveManager = (() => {
  function getStore() {
    try {
      const raw = localStorage.getItem(GAME_CONST.SAVE_KEY);
      if (!raw) return { latest: null, levels: {}, maxStage: 0 };
      const parsed = JSON.parse(raw);
      if (parsed && !parsed.levels && parsed.partner) {
        return {
          latest: parsed,
          levels: { [parsed.stageIndex || 0]: parsed },
          maxStage: parsed.stageIndex || 0
        };
      }
      return {
        latest: parsed.latest || null,
        levels: parsed.levels || {},
        maxStage: parsed.maxStage || 0
      };
    } catch (_) {
      return { latest: null, levels: {}, maxStage: 0 };
    }
  }

  function save(player, stageIndex, score, overrideLives = null) {
    if (!player) return;
    const livesToSave = overrideLives !== null ? overrideLives : player.lives;
    if (livesToSave <= 0) return;

    const store = getStore();
    const snap = {
      stageIndex,
      score,
      partner: player.id,
      speed: player.speed,
      blades: player.blades,
      maxBombs: player.maxBombs,
      range: player.range,
      lives: livesToSave,
      canKick: player.canKick,
      canPunch: player.canPunch,
      canThrow: player.canThrow,
      hasRemote: player.hasRemote,
      hasSpike: player.hasSpike,
      hasLineBomb: player.hasLineBomb,
      canPassBombs: player.canPassBombs,
      canPassSoft: player.canPassSoft
    };

    store.latest = snap;
    store.levels[stageIndex] = snap;
    store.maxStage = Math.max(store.maxStage || 0, stageIndex);

    try {
      localStorage.setItem(GAME_CONST.SAVE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  return { getStore, save };
})();