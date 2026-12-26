"use strict";

// Module: js/towers.js
// Raycasting, tower placement (with specific missing-resource TTS), and inspector panel

const raycaster = new THREE.Raycaster();
const mouseNDC = new THREE.Vector2();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const hoverWorldPos = new THREE.Vector3();

function getPlacementSpotValid(x, z) {
  const distFire = Math.hypot(x, z);
  if (distFire < 4.2 || distFire > WORLD_RADIUS - 4) return false;
  for (const s of state.structures) {
    if (Math.hypot(s.x - x, s.z - z) < 1.85) return false;
  }
  return true;
}

function getPlacementValidity(x, z, type) {
  return getPlacementSpotValid(x, z) && canAfford(TOWER_DEFS[type]);
}

function setBuildMode(type) {
  closeInspector();
  state.buildMode = type;
  if (ghostTowerMesh) { ghostGroup.remove(ghostTowerMesh); ghostTowerMesh = null; }
  ghostTowerMesh = createTowerMesh(type, true);
  ghostGroup.add(ghostTowerMesh);
  const r = TOWER_DEFS[type].range;
  ghostRangeRing.scale.set(r, r, 1);
  ghostGroup.visible = true;
  document.getElementById("build-mode-text").textContent = `Placing: ${TOWER_DEFS[type].name}`;
  document.getElementById("build-mode-banner").classList.remove("hidden");
  renderBuildDock();
}

function cancelBuildMode() {
  state.buildMode = null;
  ghostGroup.visible = false;
  document.getElementById("build-mode-banner").classList.add("hidden");
  renderBuildDock();
}

function addStructureLocal(id, type, x, z, hp, maxHp) {
  const mesh = createTowerMesh(type, false);
  mesh.position.set(x, 0, z);
  structuresGroup.add(mesh);
  const st = { id, type, x, z, hp, maxHp, level: 1, cooldown: 0, mesh };
  state.structures.push(st);
  return st;
}

function tryPlaceStructure(x, z, type) {
  const def = TOWER_DEFS[type];
  if (!getPlacementSpotValid(x, z)) {
    showToast("Cannot place here (too close to campfire, edge, or another tower).", "border-rose-500/70 text-rose-200");
    return;
  }
  if (!canAfford(def)) {
    notifyMissingResources(def);
    return;
  }
  spend(def);
  const stats = getTowerStats(type);
  if (isAuthority()) {
    addStructureLocal(uid("twr"), type, x, z, stats.hp, stats.hp);
  } else if (peerConn && peerConn.open) {
    try { peerConn.send({ type: "struct_act", act: "build", t: type, x, z }); } catch (e) {}
  }
  SoundFX.build();
  spawnParticles(x, 1.0, z, def.color, 10);
  updateHUD();
}

function openInspector(target) {
  cancelBuildMode();
  state.selectedTarget = target;
  renderInspector();
  rebuildSelectionVisuals();
  document.getElementById("inspector-panel").classList.remove("hidden");
}

function closeInspector() {
  state.selectedTarget = null;
  rebuildSelectionVisuals();
  document.getElementById("inspector-panel").classList.add("hidden");
}

function rebuildSelectionVisuals() {
  while (selectionVisualsGroup.children.length) selectionVisualsGroup.remove(selectionVisualsGroup.children[0]);
  const t = state.selectedTarget;
  if (!t || t.kind !== "structure") return;
  const st = state.structures.find(s => s.id === t.id);
  if (!st) return;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 1.68, 28),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(st.x, 0.12, st.z);
  selectionVisualsGroup.add(ring);
}

function renderInspector() {
  const t = state.selectedTarget;
  if (!t) return;
  const iconEl = document.getElementById("insp-icon");
  const nameEl = document.getElementById("insp-name");
  const lvEl = document.getElementById("insp-level");
  const descEl = document.getElementById("insp-desc");
  const statsEl = document.getElementById("insp-stats");
  const upWrap = document.getElementById("insp-upgrade-wrap");
  const costEl = document.getElementById("insp-cost");
  const upBtn = document.getElementById("btn-insp-upgrade");
  const stokeBtn = document.getElementById("btn-insp-stoke");
  const actionsRow = document.getElementById("insp-actions-row");
  const repBtn = document.getElementById("btn-insp-repair");
  const sellBtn = document.getElementById("btn-insp-sell");

  if (t.kind === "campfire") {
    upWrap.classList.remove("hidden");
    sellBtn.classList.add("hidden");
    stokeBtn?.classList.remove("hidden");
    actionsRow?.classList.add("hidden");
    const cf = state.campfire;
    const cur = getCampfireStats(cf.level);
    iconEl.innerHTML = `<svg class="w-5 h-5 text-orange-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.5 3.5 6 6 6 11a6 6 0 1 1-12 0c0-2.5 1.2-4.8 2.5-6.5.4 1.8 1.2 2.5 2 2.5 0-3 .5-5 1.5-7z"/></svg>`;
    nameEl.textContent = "Central Campfire";
    lvEl.textContent = cf.level === MAX_LEVEL ? "Lv. 7 (RADIANT)" : `Lv. ${cf.level} / ${MAX_LEVEL}`;
    descEl.textContent = "Keep the flame burning! Upgrading boosts Max HP and warmth healing aura.";
    statsEl.innerHTML = `
      <div class="flex justify-between"><span class="text-slate-400">HP:</span><span class="font-mono text-white">${Math.round(cf.hp)} / ${cf.maxHp}</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Warmth Heal:</span><span class="font-mono text-emerald-400">+${cur.auraHeal}/s</span></div>
    `;
    if (cf.level >= MAX_LEVEL) {
      costEl.textContent = "MAX RADIANT TIER";
      upBtn.disabled = true;
    } else {
      const c = getUpgradeCost("campfire", "campfire", cf.level);
      costEl.innerHTML = `<span>Cost:</span><span class="text-amber-300">${c.wood}W · ${c.stone || 0}S · ${c.meat}M · ${c.gold}G</span>`;
      const affordable = canAfford(c);
      upBtn.disabled = false;
      upBtn.classList.toggle("opacity-55", !affordable);
    }
    return;
  }

  upWrap.classList.add("hidden");
  sellBtn.classList.remove("hidden");
  stokeBtn?.classList.add("hidden");
  actionsRow?.classList.remove("hidden");

  const st = state.structures.find(s => s.id === t.id);
  if (!st) { closeInspector(); return; }
  const d = TOWER_DEFS[st.type];
  const stats = getTowerStats(st.type);
  iconEl.innerHTML = getTowerSVG(st.type, 20);
  nameEl.textContent = d.name;
  lvEl.textContent = "Defensive Tower";
  descEl.textContent = d.desc;
  statsEl.innerHTML = `
    <div class="flex justify-between"><span class="text-slate-400">HP:</span><span class="font-mono text-white">${Math.round(st.hp)} / ${st.maxHp}</span></div>
    <div class="flex justify-between"><span class="text-slate-400">Power:</span><span class="font-mono text-amber-300">${stats.dmg || "Aura"}</span></div>
    <div class="flex justify-between"><span class="text-slate-400">Range:</span><span class="font-mono text-sky-300">${stats.range.toFixed(1)}m</span></div>
  `;
  repBtn.textContent = "Repair (3W)";
  sellBtn.textContent = "Sell (60%)";
}