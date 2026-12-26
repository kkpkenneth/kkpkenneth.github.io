"use strict";

// Module: js/progression.js
// Experience, leveling, instant Level 10 Class Promotion, zone-targeted Q Specials (Mage, Archer), and instant AoE Q Specials (Warrior, Priest)

let activeSpecialAim = null; // { pClass, mesh, ringMat, fillMat, rafId }

function addXP(amount) {
  const p = state.player;
  p.xp += amount;
  let leveledUp = false;

  while (p.xp >= p.xpToNext) {
    p.xp -= p.xpToNext;
    p.level++;
    p.xpToNext = Math.round(35 * Math.pow(1.24, p.level - 1));
    p.maxHp += 18;
    p.hp = p.maxHp;
    leveledUp = true;
  }

  if (leveledUp) {
    if (typeof SoundFX !== "undefined" && SoundFX.levelup) SoundFX.levelup();
    if (typeof spawnParticles === "function") spawnParticles(p.x, 1.4, p.z, 0xfacc15, 16);
    showToast(`Level Up! You reached Lv.${p.level}`, "border-amber-400 text-amber-200");

    if (p.level >= 10 && !p.pClass) {
      document.getElementById("btn-promote-hud")?.classList.remove("hidden");
      openClassModal();
    }
  }

  if (typeof updateHUD === "function") updateHUD();
}

function openClassModal() {
  const modal = document.getElementById("class-modal");
  const grid = document.getElementById("class-grid");
  if (!modal || !grid) return;

  const defs = typeof CLASS_DEFS !== "undefined" ? CLASS_DEFS : {};
  grid.innerHTML = "";

  Object.entries(defs).forEach(([key, def]) => {
    const card = document.createElement("div");
    card.className = "flex flex-col justify-between p-4 rounded-2xl bg-slate-900/85 border border-slate-700/80 space-y-3";
    card.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="text-base font-extrabold" style="color:${def.color || "#facc15"}">${def.name}</div>
          <span class="px-2 py-0.5 rounded-lg bg-slate-800/90 border border-slate-700 text-[11px] font-mono text-slate-300 shrink-0">Q · ${def.cd || 10}s CD</span>
        </div>
        <div class="text-xs font-semibold text-emerald-400">${def.passive || ""}</div>
        <div class="space-y-0.5 pt-0.5">
          <div class="text-xs font-extrabold text-white">Q: ${def.skillName || "Class Special"}</div>
          <p class="text-xs text-slate-300 leading-relaxed">${def.skillDesc || ""}</p>
        </div>
      </div>
      <button type="button" class="hud-btn w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-lg">
        Promote to ${def.name}
      </button>
    `;
    card.querySelector("button").onclick = () => selectPlayerClass(key);
    grid.appendChild(card);
  });

  modal.classList.remove("hidden");
}

function selectPlayerClass(classKey) {
  const defs = typeof CLASS_DEFS !== "undefined" ? CLASS_DEFS : {};
  const def = defs[classKey];
  if (!def || state.player.pClass) return;

  const p = state.player;
  p.pClass = classKey;
  if (classKey === "warrior") {
    p.maxHp += 60;
    p.hp = p.maxHp;
  } else if (classKey === "priest") {
    p.maxHp += 30;
    p.hp = p.maxHp;
  }

  if (typeof rebuildPlayerMesh === "function") rebuildPlayerMesh();

  if (typeof spawnClassFlashRing === "function") {
    spawnClassFlashRing(p.x, p.z, def.color || "#facc15");
  }

  if (typeof SoundFX !== "undefined" && SoundFX.levelup) SoundFX.levelup();
  document.getElementById("class-modal")?.classList.add("hidden");
  document.getElementById("btn-promote-hud")?.classList.add("hidden");

  showToast(`Promoted to ${def.name}! Press Q for your Special.`, "border-fuchsia-400 text-fuchsia-200");
  if (typeof speakTTS === "function") speakTTS(`Promoted to ${def.name}`);
  if (typeof updateHUD === "function") updateHUD();
  if (typeof saveProgress === "function") saveProgress(false);
}

// ============================================================================
// ZONE / CONE TARGETING FOR SPECIAL ABILITIES (MAGE & ARCHER)
// ============================================================================

function getAimTargetPoint() {
  const p = state.player;
  if (typeof hoverWorldPos !== "undefined" && hoverWorldPos) {
    return { x: hoverWorldPos.x, z: hoverWorldPos.z };
  }
  return { x: p.x + Math.sin(p.rotY) * 8, z: p.z + Math.cos(p.rotY) * 8 };
}

function createCircleZoneIndicator(radius, colorHex) {
  const g = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9
  });
  const fillMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.22
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.28, radius, 40), ringMat);
  ring.rotation.x = -Math.PI / 2;
  const fill = new THREE.Mesh(new THREE.CircleGeometry(radius - 0.28, 40), fillMat);
  fill.rotation.x = -Math.PI / 2;
  g.add(fill, ring);
  g.position.y = 0.14;
  return { mesh: g, ringMat, fillMat };
}

function createConeZoneIndicator(length, halfAngle, colorHex) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  const segs = 18;
  for (let i = 0; i <= segs; i++) {
    const a = -halfAngle + (i / segs) * (halfAngle * 2);
    shape.lineTo(Math.sin(a) * length, Math.cos(a) * length);
  }
  shape.closePath();

  const fillGeo = new THREE.ShapeGeometry(shape);
  fillGeo.rotateX(Math.PI / 2);
  const fillMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.24
  });
  const fill = new THREE.Mesh(fillGeo, fillMat);

  const edgePoints = [];
  edgePoints.push(new THREE.Vector3(0, 0.02, 0));
  for (let i = 0; i <= segs; i++) {
    const a = -halfAngle + (i / segs) * (halfAngle * 2);
    edgePoints.push(new THREE.Vector3(Math.sin(a) * length, 0.02, Math.cos(a) * length));
  }
  edgePoints.push(new THREE.Vector3(0, 0.02, 0));
  const lineGeo = new THREE.BufferGeometry().setFromPoints(edgePoints);
  const ringMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
  const outline = new THREE.Line(lineGeo, ringMat);

  g.add(fill, outline);
  g.position.y = 0.15;
  return { mesh: g, ringMat, fillMat };
}

function updateSpecialAimVisual() {
  if (!activeSpecialAim) return;
  const p = state.player;
  const target = getAimTargetPoint();
  const t = performance.now() * 0.005;
  const pulse = 0.78 + Math.sin(t) * 0.18;
  activeSpecialAim.ringMat.opacity = pulse;

  if (activeSpecialAim.pClass === "archer") {
    activeSpecialAim.mesh.position.set(p.x, 0.15, p.z);
    const ang = Math.atan2(target.x - p.x, target.z - p.z);
    activeSpecialAim.mesh.rotation.y = ang;
  } else {
    activeSpecialAim.mesh.position.set(target.x, 0.15, target.z);
  }

  activeSpecialAim.rafId = requestAnimationFrame(updateSpecialAimVisual);
}

function cancelSpecialAim() {
  if (!activeSpecialAim) return;
  if (activeSpecialAim.rafId) cancelAnimationFrame(activeSpecialAim.rafId);
  if (typeof fxGroup !== "undefined" && activeSpecialAim.mesh) {
    fxGroup.remove(activeSpecialAim.mesh);
  }
  activeSpecialAim = null;
}

function beginSpecialAim(pClass) {
  cancelSpecialAim();
  let indicator;
  let label = "Click to cast (Right-click / Esc to cancel)";
  if (pClass === "mage") {
    indicator = createCircleZoneIndicator(6.5, 0xa855f7);
    label = "Meteor Storm: Click a ground zone to cast";
  } else if (pClass === "archer") {
    indicator = createConeZoneIndicator(18, 0.48, 0x22c55e);
    label = "Arrow Volley: Aim spread zone and click to fire";
  } else {
    return;
  }

  if (typeof fxGroup !== "undefined") fxGroup.add(indicator.mesh);
  activeSpecialAim = { pClass, ...indicator, rafId: null };
  updateSpecialAimVisual();
  showToast(label, "border-fuchsia-400 text-fuchsia-200");
}

function confirmSpecialAim() {
  if (!activeSpecialAim) return;
  const pClass = activeSpecialAim.pClass;
  const target = getAimTargetPoint();
  cancelSpecialAim();
  executeClassSpecial(pClass, target.x, target.z);
}

// Capture left-click/tap to cast and right-click / Escape to cancel while aiming
window.addEventListener("pointerdown", (e) => {
  if (!activeSpecialAim) return;
  if (e.target && e.target.closest && e.target.closest("button, input, select, #inspector-panel")) return;
  if (e.button === 2) {
    e.preventDefault();
    e.stopImmediatePropagation();
    cancelSpecialAim();
    showToast("Special cancelled.", "border-slate-500 text-slate-300");
    return;
  }
  if (e.button === 0) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (typeof updateHoverWorldPos === "function") {
      updateHoverWorldPos(e.clientX, e.clientY);
    }
    confirmSpecialAim();
  }
}, true);

window.addEventListener("keydown", (e) => {
  if (!activeSpecialAim) return;
  if (e.key === "Escape") {
    e.preventDefault();
    cancelSpecialAim();
    showToast("Special cancelled.", "border-slate-500 text-slate-300");
  }
}, true);

// ============================================================================
// WARRIOR STOMP, PRIEST SANCTUARY & CLASS SPECIAL EXECUTION
// ============================================================================

function playWarriorStompAnimation(x, z, radius) {
  const p = state.player;
  p.swingAnim = 0.28;
  if (p.y <= 0.1) p.vy = 6.2;

  if (typeof fxGroup === "undefined") return;

  const ringConfigs = [
    { color: 0xef4444, inner: 0.7, outer: 1.5, maxScale: radius, life: 0.55 },
    { color: 0xf97316, inner: 0.5, outer: 1.2, maxScale: radius * 0.82, life: 0.45 },
    { color: 0xfacc15, inner: 0.4, outer: 0.9, maxScale: radius * 0.58, life: 0.35 }
  ];
  if (!state.flashRings) state.flashRings = [];
  ringConfigs.forEach(cfg => {
    const mat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(cfg.inner, cfg.outer, 36), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.18, z);
    fxGroup.add(ring);
    state.flashRings.push({ mesh: ring, mat, life: cfg.life, maxLife: cfg.life, maxScale: cfg.maxScale });
  });

  const spikesGroup = new THREE.Group();
  const spikeMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xea580c,
    emissiveIntensity: 0.45,
    roughness: 0.6,
    transparent: true,
    opacity: 0.95
  });
  const spikeCount = 12;
  for (let i = 0; i < spikeCount; i++) {
    const a = (i / spikeCount) * Math.PI * 2;
    const dist = 2.6 + (i % 2) * 2.4;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.9, 5), spikeMat);
    spike.position.set(x + Math.cos(a) * dist, 0.75, z + Math.sin(a) * dist);
    spike.rotation.z = -Math.cos(a) * 0.28;
    spike.rotation.x = Math.sin(a) * 0.28;
    spikesGroup.add(spike);
  }
  fxGroup.add(spikesGroup);

  const start = performance.now();
  const duration = 520;
  function animSpikes(now) {
    const prog = Math.min(1, (now - start) / duration);
    const scaleY = prog < 0.25 ? prog / 0.25 : 1 - (prog - 0.25) / 0.75;
    spikesGroup.scale.set(1, Math.max(0.01, scaleY), 1);
    spikeMat.opacity = Math.max(0, 0.95 * (1 - prog));
    if (prog < 1) {
      requestAnimationFrame(animSpikes);
    } else {
      fxGroup.remove(spikesGroup);
      spikeMat.dispose();
    }
  }
  requestAnimationFrame(animSpikes);
}

function playPriestSanctuaryVFX(tx, tz, radius) {
  if (typeof fxGroup === "undefined") return;
  if (!state.flashRings) state.flashRings = [];

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.5, 36), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(tx, 0.18, tz);
  fxGroup.add(ring);
  state.flashRings.push({ mesh: ring, mat: ringMat, life: 0.7, maxLife: 0.7, maxScale: radius });

  const pillarMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide
  });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.45, radius * 0.6, 12, 20, 1, true), pillarMat);
  pillar.position.set(tx, 6, tz);
  fxGroup.add(pillar);

  const start = performance.now();
  const dur = 700;
  function animPillar(now) {
    const prog = Math.min(1, (now - start) / dur);
    pillarMat.opacity = 0.35 * (1 - prog);
    pillar.scale.set(1 + prog * 0.3, 1, 1 + prog * 0.3);
    if (prog < 1) {
      requestAnimationFrame(animPillar);
    } else {
      fxGroup.remove(pillar);
      pillar.geometry.dispose();
      pillarMat.dispose();
    }
  }
  requestAnimationFrame(animPillar);
}

function executeClassSpecial(pClass, tx, tz) {
  const p = state.player;
  const def = (typeof CLASS_DEFS !== "undefined" && CLASS_DEFS[pClass]) ? CLASS_DEFS[pClass] : null;

  if (pClass === "warrior") {
    p.specialCd = def?.cd || 9;
    if (typeof SoundFX !== "undefined" && SoundFX.special) SoundFX.special();
    playWarriorStompAnimation(p.x, p.z, 10);
    if (typeof spawnParticles === "function") {
      spawnParticles(p.x, 0.6, p.z, 0xef4444, 24);
      spawnParticles(p.x, 0.9, p.z, 0xfacc15, 14);
    }
    const dmg = Math.round(95 + p.level * 12);
    state.mobs.slice().forEach(m => {
      if (m && m.hp > 0 && !m._dead && Math.hypot(m.x - p.x, m.z - p.z) <= 10) {
        if (typeof applyPlayerDamageToMob === "function") {
          applyPlayerDamageToMob(m, dmg, { stun: 2.0 });
        }
      }
    });
  } else if (pClass === "mage") {
    p.specialCd = def?.cd || 10;
    if (typeof SoundFX !== "undefined" && SoundFX.special) SoundFX.special();
    if (typeof spawnClassFlashRing === "function") spawnClassFlashRing(tx, tz, "#a855f7");
    state.meteorStorms.push({
      x: tx, z: tz, radius: 6.5,
      wavesLeft: 3, meteorsPerWave: 5, waveTimer: 0.05,
      dmg: Math.round(70 + p.level * 10)
    });
  } else if (pClass === "archer") {
    p.specialCd = def?.cd || 7;
    if (typeof SoundFX !== "undefined" && SoundFX.shoot) SoundFX.shoot();
    const baseAng = Math.atan2(tx - p.x, tz - p.z);
    p.rotY = baseAng;
    const dmg = Math.round(65 + p.level * 9);
    for (let k = -4; k <= 4; k++) {
      const ang = baseAng + k * 0.12;
      if (typeof spawnSphereProjectile === "function") {
        spawnSphereProjectile({
          shape: "cone",
          length: 1.0,
          x: p.x, y: p.y + 1.35, z: p.z,
          vx: Math.sin(ang) * 32, vz: Math.cos(ang) * 32,
          dmg, radius: 0.18, color: 0x22c55e, life: 0.9,
          pierce: true, fromPlayer: true
        });
      }
    }
    if (typeof spawnParticles === "function") spawnParticles(p.x, 1.35, p.z, 0x22c55e, 12);
  } else if (pClass === "priest") {
    p.specialCd = def?.cd || 12;
    const healRadius = 9.0;
    if (typeof SoundFX !== "undefined" && SoundFX.special) SoundFX.special();
    playPriestSanctuaryVFX(p.x, p.z, healRadius);

    // Full heal for the player
    p.hp = p.maxHp;

    // Heal campfire if within range around player
    if (Math.hypot(p.x, p.z) <= healRadius + 3.0) {
      const before = state.campfire.hp;
      state.campfire.hp = Math.min(state.campfire.maxHp, state.campfire.hp + 180);
      const gained = Math.round(state.campfire.hp - before);
      if (gained > 0 && typeof showDamageNumber === "function") {
        showDamageNumber(0, 3.4, 0, `+${gained} HP`, "#4ade80");
      }
      if (typeof spawnParticles === "function") {
        spawnParticles(0, 1.5, 0, 0x4ade80, 14);
      }
    }

    // Heal nearby towers
    state.structures.forEach(s => {
      if (Math.hypot(s.x - p.x, s.z - p.z) <= healRadius) {
        s.hp = Math.min(s.maxHp, s.hp + 120);
      }
    });

    // Knock back nearby mobs
    state.mobs.forEach(m => {
      if (!m || m.hp <= 0 || m._dead) return;
      const dist = Math.hypot(m.x - p.x, m.z - p.z);
      if (dist > 0.05 && dist <= healRadius) {
        m.x += ((m.x - p.x) / dist) * 5.0;
        m.z += ((m.z - p.z) / dist) * 5.0;
      }
    });

    if (typeof spawnParticles === "function") spawnParticles(p.x, 1.4, p.z, 0xfacc15, 24);
    showToast("Divine Sanctuary restored HP & structures!", "border-amber-300 text-amber-200");
  }

  if (typeof updateHUD === "function") updateHUD();
}

function triggerClassSpecial() {
  const p = state.player;
  if (!p.pClass || p.dead) return;
  if (p.specialCd > 0) {
    showToast(`Special recharging (${Math.ceil(p.specialCd)}s)`, "border-slate-500 text-slate-300");
    return;
  }

  // Warrior and Priest trigger immediately around the player
  if (p.pClass === "warrior" || p.pClass === "priest") {
    cancelSpecialAim();
    executeClassSpecial(p.pClass, p.x, p.z);
    return;
  }

  // Pressing Q a second time while aiming quick-casts at the current cursor/zone
  if (activeSpecialAim && activeSpecialAim.pClass === p.pClass) {
    confirmSpecialAim();
    return;
  }

  // Mage and Archer enter zone/cone selection mode
  beginSpecialAim(p.pClass);
}

function performSpecialAttack() {
  return triggerClassSpecial();
}