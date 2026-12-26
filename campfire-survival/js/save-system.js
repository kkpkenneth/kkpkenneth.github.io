"use strict";

// Module: js/save-system.js
// localStorage save/load, wave checkpoints, player class/outfit + boss/minion persistence, floating campfire crystals, BGM + TTS resume, and retry-after-defeat support

const SAVE_STORAGE_KEY = "emberbound_3d_save_v1";
const CHECKPOINT_STORAGE_KEY = "emberbound_3d_checkpoint_v1";

function serializeCrystals() {
  const result = {};
  if (typeof campfireCrystalNodes === "undefined") return result;
  for (const [id, node] of campfireCrystalNodes.entries()) {
    result[id] = {
      timer: node.timer || 0,
      unlockedLevel: node.def?.level || 1
    };
  }
  return result;
}

function restoreCrystalsFromSnapshot(crystalSnap = {}, campfireLevel = 1) {
  if (typeof syncCampfireCrystals !== "function") return;
  if (typeof clearCampfireCrystals === "function") clearCampfireCrystals();
  syncCampfireCrystals(campfireLevel);
  if (typeof campfireCrystalNodes === "undefined" || !crystalSnap) return;
  for (const [id, data] of Object.entries(crystalSnap)) {
    const node = campfireCrystalNodes.get(id);
    if (node && typeof data?.timer === "number") {
      node.timer = data.timer;
    }
  }
}

function serializeGameState() {
  const p = state.player;
  return {
    savedAt: Date.now(),
    mode: state.mode,
    roomCode: state.roomCode,
    time: state.time,
    wave: state.wave,
    waveState: state.waveState,
    waveTimer: state.waveTimer,
    waveMobTypeIdx: state.waveMobTypeIdx,
    campfire: { ...state.campfire },
    crystals: serializeCrystals(),
    gems: [...state.gems],
    keys: [...state.keys],
    riddlesUnlocked: [...(state.riddlesUnlocked || [])],
    keyRiddles: [...(state.keyRiddles || [])],
    keysRevealed: typeof hiddenKeyMeshes !== "undefined" ? hiddenKeyMeshes.map(h => !!h.revealed) : [],
    bossRespawns: (state.bossRespawns || []).map(r => ({ ...r })),
    bossesAndMinions: state.mobs
      .filter(m => (m.isBoss || m.isMinion) && m.hp > 0 && !m._dead)
      .map(m => ({
        id: m.id,
        isBoss: !!m.isBoss,
        isMinion: !!m.isMinion,
        biomeIdx: m.biomeIdx ?? 0,
        typeIdx: m.typeIdx ?? 0,
        homeX: m.homeX ?? m.x,
        homeZ: m.homeZ ?? m.z,
        x: m.x,
        z: m.z,
        hp: m.hp,
        maxHp: m.maxHp
      })),
    player: {
      name: p.name,
      x: p.x, y: p.y, z: p.z, rotY: p.rotY,
      hp: p.hp, maxHp: p.maxHp,
      level: p.level, xp: p.xp, xpToNext: p.xpToNext,
      pClass: p.pClass, specialCd: p.specialCd,
      wood: p.wood, stone: p.stone, meat: p.meat, gold: p.gold,
      weapon: p.weapon,
      weapons: { ...(p.weapons || { club: 1 }) },
      custom: { ...(p.custom || {}) }
    },
    structures: state.structures.map(s => ({
      id: s.id,
      type: s.type,
      x: s.x,
      z: s.z,
      hp: s.hp,
      maxHp: s.maxHp,
      level: s.level || 1
    }))
  };
}

function saveProgress(toast = true, storageKey = SAVE_STORAGE_KEY) {
  try {
    const payload = serializeGameState();
    localStorage.setItem(storageKey, JSON.stringify(payload));
    refreshSaveUI();
    if (toast) {
      showToast(`Progress saved (Wave ${state.wave}).`, "border-emerald-400 text-emerald-200");
      const btn = document.getElementById("btn-save-game");
      if (btn) {
        btn.textContent = `Saved! (Wave ${state.wave})`;
        clearTimeout(btn._saveResetTimer);
        btn._saveResetTimer = setTimeout(() => {
          btn.textContent = "Save Progress";
        }, 1800);
      }
    }
    return true;
  } catch (err) {
    if (toast) showToast("Could not save progress.", "border-rose-400 text-rose-200");
    return false;
  }
}

function saveWaveCheckpoint() {
  return saveProgress(false, CHECKPOINT_STORAGE_KEY);
}

function hasSavedProgress(storageKey = SAVE_STORAGE_KEY) {
  try {
    return !!localStorage.getItem(storageKey);
  } catch (err) {
    return false;
  }
}

function clearSavedProgress(storageKey = SAVE_STORAGE_KEY) {
  try {
    localStorage.removeItem(storageKey);
  } catch (err) {}
  refreshSaveUI();
}

function rebuildStructuresFromSnapshot(list = []) {
  while (structuresGroup.children.length) {
    structuresGroup.remove(structuresGroup.children[0]);
  }
  state.structures = [];
  list.forEach(s => {
    const def = TOWER_DEFS[s.type];
    if (!def) return;
    const mesh = createTowerMesh(s.type, false);
    mesh.position.set(s.x, 0, s.z);
    structuresGroup.add(mesh);
    state.structures.push({
      id: s.id || uid("tower"),
      type: s.type,
      x: s.x,
      z: s.z,
      hp: typeof s.hp === "number" ? s.hp : def.hp,
      maxHp: s.maxHp || def.hp,
      level: s.level || 1,
      cooldown: 0,
      mesh
    });
  });
}

function applySnapshotToGame(snap, { isRetry = false } = {}) {
  if (!snap || !snap.player) return false;

  state.ended = false;
  state.paused = false;
  state.started = true;
  state.time = snap.time || 0;
  state.wave = snap.wave || 1;
  state.waveState = isRetry ? "prep" : (snap.waveState || "prep");
  state.waveTimer = isRetry ? 12 : (typeof snap.waveTimer === "number" ? snap.waveTimer : 26);
  state.waveMobTypeIdx = snap.waveMobTypeIdx || 0;
  state.mobsToSpawn = 0;
  state.spawnCd = 0;
  state.buildMode = null;
  state.meteorTargetMode = false;
  state.selectedTarget = null;

  state.campfire = {
    hp: isRetry ? Math.max(snap.campfire?.maxHp || 850, 850) : (snap.campfire?.hp ?? 850),
    maxHp: snap.campfire?.maxHp || 850,
    level: snap.campfire?.level || 1
  };

  state.gems = BIOMES.map((_, i) => !!(snap.gems && snap.gems[i]));
  state.keys = BIOMES.map((_, i) => !!(snap.keys && snap.keys[i]));
  state.riddlesUnlocked = BIOMES.map((_, i) => !!(snap.riddlesUnlocked && snap.riddlesUnlocked[i]));
  state.keyRiddles = BIOMES.map((b, i) => (snap.keyRiddles && snap.keyRiddles[i]) || b.riddle);

  const sp = snap.player;
  const p = state.player;
  p.name = sp.name || p.name || "Survivor";
  p.x = 0;
  p.y = 0;
  p.z = 6;
  p.rotY = sp.rotY || 0;
  p.vy = 0;
  p.dead = false;
  p.respawnTimer = 0;
  p.maxHp = sp.maxHp || 180;
  p.hp = isRetry ? p.maxHp : Math.max(40, sp.hp ?? p.maxHp);
  p.level = sp.level || 1;
  p.xp = sp.xp || 0;
  p.xpToNext = sp.xpToNext || 35;
  p.pClass = sp.pClass || null;
  p.specialCd = 0;
  p.wood = sp.wood ?? 0;
  p.stone = sp.stone ?? 0;
  p.meat = sp.meat ?? 0;
  p.gold = sp.gold ?? 0;
  p.weapon = sp.weapon || "club";
  p.weapons = { club: 1, ...(sp.weapons || {}) };
  p.custom = { ...p.custom, ...(sp.custom || {}) };

  if (typeof clearDeadMobs === "function") {
    state.mobs.forEach(m => { if (typeof removeMobMesh === "function") removeMobMesh(m); });
    state.mobs = [];
    clearDeadMobs();
  }

  state.bossRespawns = (snap.bossRespawns || []).map(r => ({ ...r }));
  if (Array.isArray(snap.bossesAndMinions)) {
    snap.bossesAndMinions.forEach(bm => {
      const b = BIOMES[bm.biomeIdx] || BIOMES[0];
      const mType = bm.isBoss ? createBossTypeForBiome(b) : (MOB_TYPES[bm.typeIdx] || MOB_TYPES[0]);
      const mesh = createMobMesh(mType);
      mesh.position.set(bm.x, 0, bm.z);
      mobsGroup.add(mesh);
      state.mobs.push({
        id: bm.id || uid(bm.isBoss ? "boss" : "minion"),
        typeIdx: bm.isBoss ? -1 : bm.typeIdx,
        biomeIdx: bm.biomeIdx,
        isBoss: !!bm.isBoss,
        isMinion: !!bm.isMinion,
        homeX: bm.homeX,
        homeZ: bm.homeZ,
        type: mType,
        x: bm.x,
        z: bm.z,
        hp: bm.hp,
        maxHp: bm.maxHp || mType.hp,
        moving: false,
        walkPhase: 0,
        atkCd: 0,
        poisonTimer: 0,
        poisonTickAccum: 0,
        slowTimer: 0,
        stunTimer: 0,
        hitFlash: 0,
        healAccum: 0,
        mesh
      });
    });
  }

  state.projectiles.forEach(pr => fxGroup.remove(pr.mesh));
  state.projectiles = [];
  state.meteorStorms = [];
  state.meteors.forEach(mt => fxGroup.remove(mt.mesh));
  state.meteors = [];

  if (typeof gemShrineMeshes !== "undefined") {
    gemShrineMeshes.forEach((sh, i) => {
      const collected = !!state.gems[i];
      sh.gem.visible = !collected;
      sh.cage.visible = !collected;
      sh.beam.visible = !collected;
    });
  }
  if (typeof hiddenKeyMeshes !== "undefined") {
    hiddenKeyMeshes.forEach((hk, i) => {
      const revealed = !!(snap.keysRevealed && snap.keysRevealed[i]) && !state.keys[i];
      hk.revealed = revealed;
      hk.mesh.visible = revealed;
      hk.fallAnim = null;
    });
  }

  rebuildStructuresFromSnapshot(snap.structures || []);
  restoreCrystalsFromSnapshot(snap.crystals || snap.autoBuildings || {}, state.campfire.level);
  if (typeof rebuildPlayerMesh === "function") rebuildPlayerMesh();

  document.getElementById("lobby-modal")?.classList.add("hidden");
  document.getElementById("endgame-modal")?.classList.add("hidden");
  document.getElementById("settings-modal")?.classList.add("hidden");
  document.getElementById("hud-root")?.classList.remove("hidden");

  if (typeof renderBuildDock === "function") renderBuildDock();
  if (typeof updateHUD === "function") updateHUD();
  return true;
}

function loadSavedProgress() {
  try {
    if (typeof ensureAudio === "function") ensureAudio();
    if (typeof startBGM === "function") startBGM();

    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return false;
    const snap = JSON.parse(raw);
    if (typeof generateWorld === "function" && state.trees.length === 0) {
      generateWorld();
    }
    const ok = applySnapshotToGame(snap, { isRetry: false });
    if (ok) {
      showToast(`Loaded saved run (Wave ${state.wave}).`, "border-emerald-400 text-emerald-200");
      if (typeof speakTTS === "function") speakTTS("Game continued");
    }
    return ok;
  } catch (err) {
    showToast("Saved data was unreadable.", "border-rose-400 text-rose-200");
    return false;
  }
}

function retryDefeatedWave() {
  try {
    if (typeof ensureAudio === "function") ensureAudio();
    if (typeof startBGM === "function") startBGM();

    const raw = localStorage.getItem(CHECKPOINT_STORAGE_KEY) || localStorage.getItem(SAVE_STORAGE_KEY);
    if (raw) {
      const snap = JSON.parse(raw);
      if (typeof generateWorld === "function" && state.trees.length === 0) {
        generateWorld();
      }
      applySnapshotToGame(snap, { isRetry: true });
      showToast(`Retrying Wave ${state.wave}!`, "border-amber-400 text-amber-200");
      return;
    }
  } catch (err) {}

  state.ended = false;
  state.paused = false;
  state.waveState = "prep";
  state.waveTimer = 12;
  state.mobsToSpawn = 0;
  state.player.dead = false;
  state.player.hp = state.player.maxHp;
  state.player.x = 0;
  state.player.z = 6;
  state.campfire.hp = state.campfire.maxHp;
  if (typeof syncCampfireCrystals === "function") {
    syncCampfireCrystals(state.campfire.level);
  }
  if (typeof clearDeadMobs === "function") {
    state.mobs.forEach(m => { if (typeof removeMobMesh === "function") removeMobMesh(m); });
    state.mobs = [];
    clearDeadMobs();
  }
  document.getElementById("endgame-modal")?.classList.add("hidden");
  showToast(`Retrying Wave ${state.wave}!`, "border-amber-400 text-amber-200");
  if (typeof updateHUD === "function") updateHUD();
}

function refreshSaveUI() {
  const continueBtn = document.getElementById("btn-continue-save");
  if (continueBtn) {
    const exists = hasSavedProgress(SAVE_STORAGE_KEY);
    continueBtn.classList.toggle("hidden", !exists);
  }
}