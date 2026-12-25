"use strict";

// Module: js/progression.js
// Player XP, leveling, Level 10 class promotion modal (immediate 3D class outfit swap + ring flash), and Q special powers

function addXP(amount) {
  const p = state.player;
  p.xp += amount;
  while (p.xp >= p.xpToNext) {
    p.xp -= p.xpToNext;
    p.level++;
    p.xpToNext = 35 + (p.level - 1) * 18;
    p.maxHp += 12;
    p.hp = Math.min(p.maxHp, p.hp + 25);
    SoundFX.levelup();
    spawnParticles(p.x, p.y + 1.5, p.z, 0xfacc15, 14);
    showToast(`Level Up! You are now Level ${p.level}!`, "border-amber-400 text-amber-200");
    if (p.level === 10 && !p.pClass) {
      speakTTS("You reached Level 10! Choose your class promotion.");
      openClassModal();
    }
  }
}

function openClassModal() {
  const grid = document.getElementById("class-grid");
  grid.innerHTML = "";
  Object.entries(CLASS_DEFS).forEach(([key, c]) => {
    const card = document.createElement("div");
    card.className = "rounded-2xl p-3.5 bg-slate-900/90 border border-slate-700 hover:border-amber-400 flex flex-col justify-between gap-2.5";
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between">
          <span class="text-sm font-extrabold" style="color:${c.color}">${c.name}</span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">Q · ${c.cd}s CD</span>
        </div>
        <div class="text-[11px] font-semibold text-emerald-300 mt-1">${c.passive}</div>
        <div class="text-xs font-bold text-white mt-2">Q: ${c.skillName}</div>
        <p class="text-[11px] text-slate-300 mt-0.5 leading-snug">${c.skillDesc}</p>
      </div>
      <button data-promote="${key}" class="hud-btn w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs">
        Promote to ${c.name}
      </button>
    `;
    grid.appendChild(card);
  });
  grid.querySelectorAll("[data-promote]").forEach(btn => {
    btn.addEventListener("click", () => promotePlayer(btn.dataset.promote));
  });
  document.getElementById("class-modal").classList.remove("hidden");
}

function promotePlayer(classKey) {
  const p = state.player;
  if (p.pClass || !CLASS_DEFS[classKey]) return;
  p.pClass = classKey;
  if (classKey === "warrior") { p.maxHp += 60; p.hp += 60; }
  if (classKey === "priest") { p.maxHp += 30; p.hp += 30; }
  document.getElementById("class-modal").classList.add("hidden");

  if (typeof rebuildPlayerMesh === "function") {
    rebuildPlayerMesh();
  }
  if (typeof spawnClassFlashRing === "function") {
    spawnClassFlashRing(p.x, p.z, CLASS_DEFS[classKey].color);
  }
  if (typeof peerConn !== "undefined" && peerConn && peerConn.open) {
    try {
      peerConn.send({
        type: "pos", name: p.name, x: p.x, y: p.y, z: p.z, rotY: p.rotY,
        walkPhase: p.walkPhase, moving: p.moving,
        hp: p.hp, maxHp: p.maxHp, level: p.level, pClass: p.pClass,
        weapon: p.weapon, custom: p.custom
      });
    } catch (e) {}
  }

  SoundFX.levelup();
  spawnParticles(p.x, p.y + 1.8, p.z, 0xd946ef, 22);
  showToast(`Promoted to ${CLASS_DEFS[classKey].name}! Press Q for ${CLASS_DEFS[classKey].skillName}.`, "border-fuchsia-400 text-fuchsia-200");
  speakTTS(`Promoted to ${CLASS_DEFS[classKey].name}. Press Q to unleash ${CLASS_DEFS[classKey].skillName}.`);
  updateHUD();
}

function cancelMeteorTargetMode() {
  state.meteorTargetMode = false;
  if (typeof meteorTargetRing !== "undefined") meteorTargetRing.visible = false;
}

function launchMeteorStorm(tx, tz) {
  const p = state.player;
  const cDef = CLASS_DEFS.mage;
  cancelMeteorTargetMode();
  p.specialCd = cDef.cd;
  SoundFX.special();

  state.meteorStorms.push({
    x: tx,
    z: tz,
    radius: 8.5,
    wavesLeft: 4,
    waveTimer: 0,
    meteorsPerWave: 5,
    dmg: Math.round(72 + p.level * 7)
  });

  showToast("Meteor Storm summoned!", "border-purple-400 text-purple-200");
  updateHUD();
}

function performSpecialAttack() {
  if (!state.started || state.ended) return;
  const p = state.player;
  if (!p.pClass) {
    if (p.level >= 10) openClassModal();
    else showToast(`Reach Level 10 to unlock your Class Special! (Currently Lv.${p.level})`, "border-amber-400 text-amber-200");
    return;
  }
  if (p.specialCd > 0) {
    showToast(`Special recharging (${p.specialCd.toFixed(1)}s)...`);
    return;
  }

  if (p.pClass === "mage") {
    if (state.meteorTargetMode) {
      cancelMeteorTargetMode();
      return;
    }
    cancelBuildMode();
    closeInspector();
    state.meteorTargetMode = true;
    meteorTargetRing.visible = true;
    showToast("Click a zone to summon Meteor Storm! (Right-click/Esc to cancel)", "border-purple-400 text-purple-200");
    return;
  }

  const cDef = CLASS_DEFS[p.pClass];
  p.specialCd = cDef.cd;
  SoundFX.special();

  if (p.pClass === "warrior") {
    const dmg = Math.round(130 + p.level * 12);
    spawnParticles(p.x, 0.5, p.z, 0xef4444, 24);
    showToast("Seismic Slam!", "border-red-400 text-red-200");
    state.mobs.forEach(m => {
      if (m.hp > 0 && Math.hypot(m.x - p.x, m.z - p.z) <= 10.5) {
        applyPlayerDamageToMob(m, dmg, { stun: 2.0 });
      }
    });
  } else if (p.pClass === "archer") {
    const dmg = Math.round(75 + p.level * 8);
    showToast("Arrow Volley!", "border-emerald-400 text-emerald-200");
    for (let i = -4; i <= 4; i++) {
      const ang = p.rotY + i * 0.11;
      spawnSphereProjectile({
        shape: "cone",
        length: 1.15,
        x: p.x, y: p.y + 1.35, z: p.z,
        vx: Math.sin(ang) * 38, vz: Math.cos(ang) * 38,
        dmg, radius: 0.17, color: 0x4ade80, life: 0.7,
        pierce: true, fromPlayer: true
      });
    }
  } else if (p.pClass === "priest") {
    p.hp = Math.min(p.maxHp, p.hp + 120);
    if (isAuthority()) {
      state.campfire.hp = Math.min(state.campfire.maxHp, state.campfire.hp + 180);
      state.structures.forEach(st => {
        if (Math.hypot(st.x - p.x, st.z - p.z) <= 18) st.hp = Math.min(st.maxHp, st.hp + 100);
      });
    }
    spawnParticles(p.x, 1.5, p.z, 0xfacc15, 24);
    showToast("Divine Sanctuary! Allies Healed!", "border-amber-300 text-amber-200");
    const dmg = Math.round(80 + p.level * 8);
    state.mobs.forEach(m => {
      const d = Math.hypot(m.x - p.x, m.z - p.z);
      if (m.hp > 0 && d <= 10) {
        applyPlayerDamageToMob(m, dmg, { stun: 1.0 });
        if (isAuthority() && d > 0.1) {
          m.x += ((m.x - p.x) / d) * 5;
          m.z += ((m.z - p.z) / d) * 5;
        }
      }
    });
  }
  updateHUD();
}