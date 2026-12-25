"use strict";

// Module: js/hud.js
// HUD updates (excludes Boss & Minions from wave counter), Fog-of-War shaded minimap, Lv.1->100 visibility-scaled 3D HP bars, camera-tracking floating numbers, and endgame modal

function updateHUD() {
  const cf = state.campfire;
  const p = state.player;
  document.getElementById("hud-fire-lv").textContent = `Lv.${cf.level}`;
  document.getElementById("hud-fire-bar").style.width = `${Math.max(0, (cf.hp / cf.maxHp) * 100)}%`;
  document.getElementById("hud-wave-num").textContent = state.wave;
  const wm = MOB_TYPES[state.waveMobTypeIdx] || MOB_TYPES[0];
  document.getElementById("hud-wave-mob").textContent = `${wm.colorName} ${wm.species}`;
  document.getElementById("hud-wave-status").textContent =
    state.waveState === "prep"
      ? `Next: ${Math.ceil(state.waveTimer)}s`
      : `Mobs: ${state.mobs.filter(m => !m.isBoss && !m.isMinion).length + state.mobsToSpawn}`;
  document.getElementById("hud-wood").textContent = p.wood;
  const stoneEl = document.getElementById("hud-stone");
  if (stoneEl) stoneEl.textContent = p.stone;
  document.getElementById("hud-meat").textContent = p.meat;
  document.getElementById("hud-gold").textContent = p.gold;

  document.getElementById("hud-player-lv").textContent = `Lv.${p.level}`;
  document.getElementById("hud-player-name").textContent = p.name;
  document.getElementById("hud-player-hp-text").textContent = p.dead
    ? `DEAD (${Math.ceil(p.respawnTimer)}s)`
    : `${Math.ceil(p.hp)}/${p.maxHp}`;
  document.getElementById("hud-player-hp-bar").style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
  document.getElementById("hud-player-xp-bar").style.width = `${Math.min(100, (p.xp / p.xpToNext) * 100)}%`;
  document.getElementById("hud-weapon-name").textContent = getWeaponDisplayName(p.weapon);

  const classBadge = document.getElementById("hud-player-class");
  const spBtn = document.getElementById("btn-hud-special");
  const promoteBtn = document.getElementById("btn-promote-hud");
  if (p.pClass) {
    classBadge.textContent = CLASS_DEFS[p.pClass].badge;
    classBadge.classList.remove("hidden");
    spBtn.classList.remove("hidden");
    promoteBtn.classList.add("hidden");
    document.getElementById("hud-special-cd").textContent = p.specialCd > 0 ? `${Math.ceil(p.specialCd)}s` : "Ready";
  } else {
    classBadge.classList.add("hidden");
    spBtn.classList.add("hidden");
    promoteBtn.classList.toggle("hidden", p.level < 10);
  }

  const collected = state.gems.filter(Boolean).length;
  const keysFound = state.keys.filter(Boolean).length;
  document.getElementById("hud-gem-count").textContent = `${collected}/12`;
  document.getElementById("hud-key-count").textContent = `${keysFound}/12`;
  const pips = document.getElementById("hud-gem-pips");
  if (pips.children.length !== BIOMES.length) {
    pips.innerHTML = BIOMES.map((b, i) => `<span id="gem-pip-${i}" class="w-2 h-2 rounded-full border border-slate-600" style="background:${b.hex};opacity:0.2"></span>`).join("");
  }
  BIOMES.forEach((b, i) => {
    const el = document.getElementById(`gem-pip-${i}`);
    if (el) el.style.opacity = state.gems[i] ? "1" : "0.2";
  });

  const bIdx = getBiomeIndexAt(p.x, p.z);
  document.getElementById("hud-biome-name").textContent = bIdx < 0 ? "Central Camp" : BIOMES[bIdx].name;
  document.getElementById("hud-biome-dot").style.backgroundColor = bIdx < 0 ? "#fb923c" : BIOMES[bIdx].hex;

  const dot = document.getElementById("hud-p2-dot");
  if (dot) dot.className = `w-2 h-2 rounded-full shrink-0 ${state.p2Connected ? "bg-emerald-400" : "bg-amber-400"}`;

  if (state.selectedTarget) renderInspector();
}

const fogCanvas = document.createElement("canvas");
fogCanvas.width = 116;
fogCanvas.height = 116;
const fogCtx = fogCanvas.getContext("2d");

function resetMinimapFog() {
  fogCtx.globalCompositeOperation = "source-over";
  fogCtx.fillStyle = "rgba(2, 6, 23, 0.92)";
  fogCtx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);
  revealMinimapFog(0, 0, 18);
}

function revealMinimapFog(wx, wz, worldRadiusReveal = 19) {
  const w = fogCanvas.width, h = fogCanvas.height, cx = w / 2, cy = h / 2, r = w * 0.46;
  const mx = cx + (wx / WORLD_RADIUS) * r;
  const my = cy + (wz / WORLD_RADIUS) * r;
  const pr = (worldRadiusReveal / WORLD_RADIUS) * r;
  fogCtx.save();
  fogCtx.globalCompositeOperation = "destination-out";
  const grad = fogCtx.createRadialGradient(mx, my, pr * 0.45, mx, my, pr);
  grad.addColorStop(0, "rgba(0,0,0,1)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  fogCtx.fillStyle = grad;
  fogCtx.beginPath();
  fogCtx.arc(mx, my, pr, 0, Math.PI * 2);
  fogCtx.fill();
  fogCtx.restore();
}
resetMinimapFog();

function drawMinimap() {
  const c = document.getElementById("minimap-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  const w = c.width, h = c.height, cx = w / 2, cy = h / 2, r = w * 0.46;
  ctx.clearRect(0, 0, w, h);

  revealMinimapFog(state.player.x, state.player.z, 19);
  if (state.p2.active) revealMinimapFog(state.p2.x, state.p2.z, 19);

  BIOMES.forEach((b, i) => {
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, i * wedgeArc, (i + 1) * wedgeArc);
    ctx.closePath(); ctx.fillStyle = b.hex + "44"; ctx.fill();
  });

  const toM = (wx, wz) => [cx + (wx / WORLD_RADIUS) * r, cy + (wz / WORLD_RADIUS) * r];

  ctx.fillStyle = "#f97316";
  ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill();

  gemShrineMeshes.forEach(sh => {
    if (state.gems[sh.idx]) return;
    const [mx, my] = toM(sh.x, sh.z);
    ctx.fillStyle = state.keys[sh.idx] ? "#facc15" : BIOMES[sh.idx].hex;
    ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = "#38bdf8";
  state.structures.forEach(s => { const [mx, my] = toM(s.x, s.z); ctx.fillRect(mx - 1.4, my - 1.4, 2.8, 2.8); });

  state.mobs.forEach(m => {
    const [mx, my] = toM(m.x, m.z);
    if (m.isBoss) {
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = m.type.hex || "#ef4444";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.2;
      ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
      ctx.strokeRect(-3.2, -3.2, 6.4, 6.4);
      ctx.restore();
    } else {
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(mx - 1.4, my - 1.4, 2.8, 2.8);
    }
  });

  ctx.drawImage(fogCanvas, 0, 0, w, h);

  const [px, py] = toM(state.player.x, state.player.z);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill();
  if (state.p2.active) {
    const [p2x, p2y] = toM(state.p2.x, state.p2.z);
    ctx.fillStyle = "#ec4899";
    ctx.beginPath(); ctx.arc(p2x, p2y, 2.8, 0, Math.PI * 2); ctx.fill();
  }
}

const tagPool = new Map();
function updateFloatingTags() {
  if (typeof updateFloatingNumbers === "function") updateFloatingNumbers();
  const overlay = document.getElementById("overlay-layer");
  const activeKeys = new Set();
  const visProg = Math.min(1, Math.max(0, (state.player.level - 1) / 99));
  const visRadius = 26 + visProg * 180;
  const px = state.player.x, pz = state.player.z;

  function placeTag(key, wx, wy, wz, hp, maxHp, label, labelColor, isLarge = false) {
    const v = new THREE.Vector3(wx, wy, wz).project(camera);
    if (v.z > 1 || v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) return;
    activeKeys.add(key);
    let el = tagPool.get(key);
    if (!el) {
      el = document.createElement("div");
      el.className = "world-tag";
      el.innerHTML = `<div class="world-name"></div><div class="hp-track ${isLarge ? "lg" : ""}"><div class="hp-fill"></div></div>`;
      overlay.appendChild(el);
      tagPool.set(key, el);
    }
    el.style.left = `${(v.x * 0.5 + 0.5) * window.innerWidth}px`;
    el.style.top = `${(-v.y * 0.5 + 0.5) * window.innerHeight}px`;
    const nameEl = el.firstChild;
    nameEl.textContent = label || "";
    nameEl.style.display = label ? "block" : "none";
    nameEl.style.color = labelColor || "#f8fafc";
    const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
    const fill = el.lastChild.firstChild;
    fill.style.width = `${pct}%`;
    fill.style.backgroundColor = pct > 55 ? "#22c55e" : pct > 25 ? "#f59e0b" : "#ef4444";
  }

  placeTag("campfire", 0, 3.2, 0, state.campfire.hp, state.campfire.maxHp, `Campfire Lv.${state.campfire.level}`, "#fdba74", true);

  const p1Label = state.player.dead
    ? `Respawning in ${Math.ceil(state.player.respawnTimer)}s...`
    : `Lv.${state.player.level} ${state.player.name}${state.player.pClass ? " [" + CLASS_DEFS[state.player.pClass].badge + "]" : ""}`;
  placeTag("p1", state.player.x, state.player.dead ? 1.5 : state.player.y + 2.8, state.player.z, state.player.hp, state.player.maxHp, p1Label, state.player.dead ? "#fda4af" : "#e2e8f0");

  if (state.p2.active) {
    const p2Label = `Lv.${state.p2.level} ${state.p2.name}${state.p2.pClass ? " [" + CLASS_DEFS[state.p2.pClass].badge + "]" : ""}`;
    placeTag("p2", state.p2.x, state.p2.y + 2.8, state.p2.z, state.p2.hp, state.p2.maxHp, p2Label, "#f9a8d4");
  }

  state.structures.forEach(st => {
    if (Math.hypot(st.x - px, st.z - pz) > visRadius) return;
    const isHovered = Math.hypot(st.x - hoverWorldPos.x, st.z - hoverWorldPos.z) < 2.2;
    const label = isHovered ? TOWER_DEFS[st.type].name : "";
    placeTag(st.id, st.x, 2.7, st.z, st.hp, st.maxHp, label, TOWER_DEFS[st.type].hex);
  });

  state.mobs.forEach(m => {
    if (Math.hypot(m.x - px, m.z - pz) > visRadius) return;
    const yOff = m.isBoss
      ? 3.1 * m.type.scale
      : m.type.feature === "bat"
      ? 3.7
      : m.type.feature === "snowman"
      ? 2.75 * m.type.scale
      : 1.9 * m.type.scale;
    placeTag(m.id, m.x, yOff, m.z, m.hp, m.maxHp, `${m.type.colorName} ${m.type.species}`, m.type.hex, !!m.isBoss);
  });

  for (const [k, el] of tagPool.entries()) {
    if (!activeKeys.has(k)) { el.remove(); tagPool.delete(k); }
  }
}

function triggerEndgame(victory) {
  state.ended = true;
  const modal = document.getElementById("endgame-modal");
  const retryBtn = document.getElementById("btn-retry-wave");
  if (retryBtn) retryBtn.classList.toggle("hidden", !!victory);
  if (victory && typeof clearSavedProgress === "function") {
    clearSavedProgress(SAVE_STORAGE_KEY);
  }
  document.getElementById("endgame-title").textContent = victory ? "All 12 Biome Gems Unlocked!" : "The Campfire Went Out";
  document.getElementById("endgame-title").className = `text-2xl font-extrabold ${victory ? "text-amber-400" : "text-rose-400"}`;
  document.getElementById("endgame-msg").textContent = victory
    ? `You survived to Wave ${state.wave}, solved all 12 key riddles, and conquered Emberbound!`
    : `Your campfire fell on Wave ${state.wave}. Gather resources, build Defensive Towers, and try again!`;
  modal.classList.remove("hidden");
  speakTTS(victory ? "Victory! You unlocked all 12 biome gems!" : "Defeat. The campfire has gone out.");
}