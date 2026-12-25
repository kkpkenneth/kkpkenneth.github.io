"use strict";

// Module: js/save-system.js
// localStorage save/load, wave checkpoints, auto-building snapshot sync, BGM resume on continue, and retry-after-defeat support

const SAVE_STORAGE_KEY = "emberbound_3d_save_v1";
const CHECKPOINT_STORAGE_KEY = "emberbound_3d_checkpoint_v1";

function serializeAutoBuildings() {
  const result = {};
  if (typeof autoBuildingNodes === "undefined") return result;
  for (const [id, node] of autoBuildingNodes.entries()) {
    result[id] = {
      timer: node.timer || 0,
      unlockedLevel: node.def?.level || 1
    };
  }
  return result;
}

function restoreAutoBuildingsFromSnapshot(autoSnap = {}, campfireLevel = 1) {
  if (typeof syncCampfireAutoBuildings !== "function") return;
  if (typeof clearAutoBuildings === "function") clearAutoBuildings();
  syncCampfireAutoBuildings(campfireLevel);
  if (typeof autoBuildingNodes === "undefined" || !autoSnap) return;
  for (const [id, data] of Object.entries(autoSnap)) {
    const node = autoBuildingNodes.get(id);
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
    autoBuildings: serializeAutoBuildings(),
    gems: [...state.gems],
    keys: [...state.keys],
    riddlesUnlocked: [...(state.riddlesUnlocked || [])],
    keyRiddles: [...(state.keyRiddles || [])],
    keysRevealed: typeof hiddenKeyMeshes !== "undefined" ? hiddenKeyMeshes.map(h => !!h.revealed) : [],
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
  restoreAutoBuildingsFromSnapshot(snap.autoBuildings || {}, state.campfire.level);
  if (typeof rebuildPlayerMesh === "function") rebuildPlayerMesh();

  document.getElementById("lobby-modal")?.classList.add("hidden");
  document.getElementById("endgame-modal")?.classList.add("hidden");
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
    if (ok) showToast(`Loaded saved run (Wave ${state.wave}).`, "border-emerald-400 text-emerald-200");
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
  state.waveState = "prep";
  state.waveTimer = 12;
  state.mobsToSpawn = 0;
  state.player.dead = false;
  state.player.hp = state.player.maxHp;
  state.player.x = 0;
  state.player.z = 6;
  state.campfire.hp = state.campfire.maxHp;
  if (typeof syncCampfireAutoBuildings === "function") {
    syncCampfireAutoBuildings(state.campfire.level);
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