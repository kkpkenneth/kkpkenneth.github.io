"use strict";

// Module: js/hud.js
// HUD updates, 12-wedge minimap, 3D-projected HP bars/nameplates, and endgame modal

// =========================================================================
// 16. HUD, MINIMAP & FLOATING 3D HP BARS / NAMEPLATES
// =========================================================================
function updateHUD() {
  const cf = state.campfire;
  const p = state.player;
  document.getElementById("hud-fire-lv").textContent = `Lv.${cf.level}`;
  document.getElementById("hud-fire-bar").style.width = `${Math.max(0, (cf.hp / cf.maxHp) * 100)}%`;
  document.getElementById("hud-wave-num").textContent = state.wave;
  const wm = MOB_TYPES[state.waveMobTypeIdx] || MOB_TYPES[0];
  document.getElementById("hud-wave-mob").textContent = `${wm.colorName} ${wm.species}`;
  document.getElementById("hud-wave-status").textContent =
    state.waveState === "prep" ? `Next: ${Math.ceil(state.waveTimer)}s` : `Mobs: ${state.mobs.length + state.mobsToSpawn}`;
  document.getElementById("hud-wood").textContent = p.wood;
  document.getElementById("hud-meat").textContent = p.meat;
  document.getElementById("hud-gold").textContent = p.gold;

  document.getElementById("hud-player-lv").textContent = `Lv.${p.level}`;
  document.getElementById("hud-player-name").textContent = p.name;
  document.getElementById("hud-player-hp-text").textContent = `${Math.ceil(p.hp)}/${p.maxHp}`;
  document.getElementById("hud-player-hp-bar").style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
  document.getElementById("hud-player-xp-bar").style.width = `${Math.min(100, (p.xp / p.xpToNext) * 100)}%`;
  document.getElementById("hud-weapon-name").textContent = (WEAPON_DEFS[p.weapon] || WEAPON_DEFS.club).name;

  // Class & Q Special Button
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

  // Gems & Keys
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

  updateGroupRecallButtons();
  if (state.selectedTarget) renderInspector();
}

function drawMinimap() {
  const c = document.getElementById("minimap-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  const w = c.width, h = c.height, cx = w / 2, cy = h / 2, r = w * 0.46;
  ctx.clearRect(0, 0, w, h);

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

  ctx.fillStyle = "#ef4444";
  state.mobs.forEach(m => { const [mx, my] = toM(m.x, m.z); ctx.fillRect(mx - 1.4, my - 1.4, 2.8, 2.8); });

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
  const overlay = document.getElementById("overlay-layer");
  const activeKeys = new Set();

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

  const p1Label = `Lv.${state.player.level} ${state.player.name}${state.player.pClass ? " [" + CLASS_DEFS[state.player.pClass].badge + "]" : ""}`;
  placeTag("p1", state.player.x, state.player.y + 2.8, state.player.z, state.player.hp, state.player.maxHp, p1Label, "#e2e8f0");
  if (state.p2.active) {
    const p2Label = `Lv.${state.p2.level} ${state.p2.name}${state.p2.pClass ? " [" + CLASS_DEFS[state.p2.pClass].badge + "]" : ""}`;
    placeTag("p2", state.p2.x, state.p2.y + 2.8, state.p2.z, state.p2.hp, state.p2.maxHp, p2Label, "#f9a8d4");
  }

  state.structures.forEach(st => {
    placeTag(st.id, st.x, 2.7, st.z, st.hp, st.maxHp, TOWER_DEFS[st.type].short, TOWER_DEFS[st.type].hex);
  });

  state.mobs.forEach(m => {
    const yOff = m.type.feature === "snowman" ? 2.75 * m.type.scale : 1.9 * m.type.scale;
    placeTag(m.id, m.x, yOff, m.z, m.hp, m.maxHp, `${m.type.colorName} ${m.type.species}`, m.type.hex);
  });

  for (const [k, el] of tagPool.entries()) {
    if (!activeKeys.has(k)) { el.remove(); tagPool.delete(k); }
  }
}

function triggerEndgame(victory) {
  state.ended = true;
  const modal = document.getElementById("endgame-modal");
  document.getElementById("endgame-title").textContent = victory ? "All 12 Biome Gems Unlocked!" : "The Campfire Went Out";
  document.getElementById("endgame-title").className = `text-2xl font-extrabold ${victory ? "text-amber-400" : "text-rose-400"}`;
  document.getElementById("endgame-msg").textContent = victory
    ? `You survived to Wave ${state.wave}, solved all 12 key riddles, and conquered Emberbound!`
    : `Your campfire fell on Wave ${state.wave}. Gather resources, build Tinkercad TD towers, and try again!`;
  modal.classList.remove("hidden");
  speakTTS(victory ? "Victory! You unlocked all 12 biome gems!" : "Defeat. The campfire has gone out.");
}
