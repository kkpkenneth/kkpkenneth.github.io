"use strict";

// Module: js/main.js
// Wave spawning, dead-mob cleanup, 2-minute boss/minion respawn loop, 2s campfire alert, Settings pause/resume, Boss passive healing, poison ticks, save checkpoints, floating campfire crystals, 2P damage/death sync, and animation loop

const BOSS_HEAL_PER_SEC = 8;
const _statusBaseCol = new THREE.Color();
const _statusTintCol = new THREE.Color();

function updateMobStatusTone(m) {
  const mat = m?.mesh?.userData?.bodyMat;
  if (!mat) return;
  const baseHex = m.mesh.userData.baseColor ?? 0xffffff;

  if (m.hitFlash > 0) {
    mat.color.setHex(0xffffff);
    if (mat.emissive) {
      mat.emissive.setHex(0x000000);
      mat.emissiveIntensity = 0;
    }
    return;
  }

  let tintHex = null;
  if (m.stunTimer > 0) tintHex = 0xfacc15;
  else if (m.poisonTimer > 0) tintHex = 0x22c55e;
  else if (m.slowTimer > 0) tintHex = 0x38bdf8;

  if (tintHex !== null) {
    _statusBaseCol.setHex(baseHex);
    _statusTintCol.setHex(tintHex);
    mat.color.copy(_statusBaseCol).lerp(_statusTintCol, 0.65);
    if (mat.emissive) {
      mat.emissive.setHex(tintHex);
      mat.emissiveIntensity = 0.25;
    }
  } else {
    mat.color.setHex(baseHex);
    if (mat.emissive) {
      mat.emissive.setHex(0x000000);
      mat.emissiveIntensity = 0;
    }
  }
}

function openSettings() {
  state.paused = true;
  document.getElementById("settings-modal")?.classList.remove("hidden");
  if (typeof populateVoiceDropdown === "function") populateVoiceDropdown();
}

function closeSettings() {
  state.paused = false;
  lastFrameTime = performance.now();
  document.getElementById("settings-modal")?.classList.add("hidden");
}

window.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    const modal = document.getElementById("settings-modal");
    if (modal && !modal.classList.contains("hidden")) {
      closeSettings();
    }
  }
});

function isFullscreenActive() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
}

function updateFullscreenButton() {
  const btn = document.getElementById("btn-toggle-fullscreen");
  const icon = document.getElementById("icon-fullscreen");
  if (!btn || !icon) return;
  const active = isFullscreenActive();
  btn.style.boxShadow = active ? "0 0 10px rgba(56, 189, 248, 0.55)" : "none";
  icon.innerHTML = active
    ? `<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>`
    : `<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>`;
}

function toggleFullscreen() {
  const el = document.documentElement;
  if (!isFullscreenActive()) {
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (req) {
      Promise.resolve(req.call(el)).then(() => {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock("landscape").catch(() => {});
        }
      }).catch(() => {});
    } else {
      showToast("Add to Home Screen for fullscreen on iOS Safari.", "border-sky-400 text-sky-200");
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exit) exit.call(document);
  }
}

["fullscreenchange", "webkitfullscreenchange", "msfullscreenchange"].forEach(evt => {
  document.addEventListener(evt, () => {
    updateFullscreenButton();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
});

function spawnWaveMob() {
  const ti = state.waveMobTypeIdx;
  const mType = MOB_TYPES[ti] || MOB_TYPES[0];
  const ang = Math.random() * Math.PI * 2;
  const dist = WORLD_RADIUS - 6;
  const x = Math.cos(ang) * dist, z = Math.sin(ang) * dist;
  const hpScale = 1 + (state.wave - 1) * 0.16;
  const maxHp = Math.round(mType.hp * hpScale);
  const mesh = createMobMesh(mType);
  mesh.position.set(x, 0, z);
  mobsGroup.add(mesh);
  state.mobs.push({
    id: uid("mob"), typeIdx: ti, type: mType, isBoss: false, isMinion: false, x, z,
    hp: maxHp, maxHp, moving: false, walkPhase: 0,
    atkCd: 0, poisonTimer: 0, poisonTickAccum: 0, slowTimer: 0, stunTimer: 0, hitFlash: 0, healAccum: 0,
    mesh
  });
}

function clearDeadMobs() {
  for (let i = state.mobs.length - 1; i >= 0; i--) {
    const m = state.mobs[i];
    if (!m || m.hp <= 0 || m._dead) {
      if (typeof removeMobMesh === "function") removeMobMesh(m);
      else if (m && m.mesh) mobsGroup.remove(m.mesh);
      state.mobs.splice(i, 1);
    }
  }
  const aliveMeshes = new Set(state.mobs.map(m => m.mesh).filter(Boolean));
  for (let i = mobsGroup.children.length - 1; i >= 0; i--) {
    const child = mobsGroup.children[i];
    if (!aliveMeshes.has(child)) {
      mobsGroup.remove(child);
    }
  }
}

function damagePlayer(amount) {
  const p = state.player;
  if (p.dead || (p.invulnTimer || 0) > 0) return;
  p.hp -= amount;
  showDamageNumber(p.x, p.y + 2.4, p.z, `-${Math.round(amount)}`, "#fb7185");
  if (p.hp <= 0) {
    p.hp = 0;
    p.dead = true;
    p.respawnTimer = 5.0;
    p.moving = false;
    p.y = 0;
    p.vy = 0;
    SoundFX.dead();
    cancelBuildMode();
    if (typeof cancelMeteorTargetMode === "function") cancelMeteorTargetMode();
    showToast("You died! Respawning at the Campfire in 5s...", "border-rose-400 text-rose-200");
    updateHUD();
  }
}

function triggerBossSpecial(m, tx, tz) {
  const p = state.player;
  const bId = BIOMES[m.biomeIdx]?.id || "forest";
  const aim = Math.atan2(tx - m.x, tz - m.z);
  const col = m.type.color;
  const bossDmg = 280;

  if (bId === "volcano" || bId === "obsidian" || bId === "savanna") {
    SoundFX.wave();
    spawnParticles(m.x, 0.8, m.z, col, 20);
    const dp = Math.hypot(p.x - m.x, p.z - m.z);
    if (!p.dead && dp <= 7.0) {
      damagePlayer(bossDmg);
      if (!p.dead && dp > 0.1) {
        p.x += ((p.x - m.x) / dp) * 4.5;
        p.z += ((p.z - m.z) / dp) * 4.5;
      }
    }
    if (state.p2.active && !state.p2.dead && Math.hypot(state.p2.x - m.x, state.p2.z - m.z) <= 7.0) {
      state.p2.hp = Math.max(0, state.p2.hp - bossDmg);
      if (state.p2.hp <= 0) state.p2.dead = true;
      if (peerConn && peerConn.open) {
        try { peerConn.send({ type: "p2_hit", dmg: bossDmg }); } catch (e) {}
      }
    }
  } else if (bId === "crystal" || bId === "autumn") {
    SoundFX.laser();
    for (let k = -1; k <= 1; k++) {
      const ang = aim + k * 0.14;
      spawnSphereProjectile({
        shape: "cylinder", length: 1.6, radius: 0.18,
        x: m.x, y: 1.9, z: m.z,
        vx: Math.sin(ang) * 26, vz: Math.cos(ang) * 26,
        dmg: bossDmg, color: col, life: 1.0, fromBoss: true
      });
    }
  } else if (bId === "tundra" || bId === "swamp" || bId === "desert") {
    SoundFX.shoot();
    spawnSphereProjectile({
      x: m.x, y: 1.8, z: m.z,
      vx: Math.sin(aim) * 20, vz: Math.cos(aim) * 20,
      dmg: bossDmg, radius: 0.48, color: col, life: 1.2, fromBoss: true
    });
  } else {
    SoundFX.shoot();
    for (let k = -2; k <= 2; k++) {
      const ang = aim + k * 0.22;
      spawnSphereProjectile({
        x: m.x, y: 1.8, z: m.z,
        vx: Math.sin(ang) * 16, vz: Math.cos(ang) * 16,
        dmg: bossDmg, radius: 0.34, color: col, life: 1.15, fromBoss: true
      });
    }
  }
}

function updateSimulation(dt) {
  state.time += dt;
  state.campfireAlertCd = Math.max(0, (state.campfireAlertCd || 0) - dt);
  if (typeof updateCampfireCrystals === "function") updateCampfireCrystals(dt);

  const p = state.player;
  p.attackCd = Math.max(0, p.attackCd - dt);
  p.swingAnim = Math.max(0, p.swingAnim - dt);
  p.specialCd = Math.max(0, p.specialCd - dt);
  p.invulnTimer = Math.max(0, (p.invulnTimer || 0) - dt);

  if (p.dead) {
    p.respawnTimer -= dt;
    p.moving = false;
    if (p.respawnTimer <= 0) {
      p.dead = false;
      p.respawnTimer = 0;
      p.hp = Math.round(p.maxHp * 0.75);
      p.x = 0;
      p.z = 6;
      p.y = 0;
      p.vy = 0;
      spawnParticles(0, 1.2, 6, 0x34d399, 14);
      showToast("Respawned at the Campfire!", "border-emerald-400 text-emerald-200");
      updateHUD();
    }
  } else {
    if (p.pClass === "priest" && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + 4 * dt);

    let mx = joyVec.x, mz = joyVec.z;
    if (keys.KeyW || keys.ArrowUp) mz -= 1;
    if (keys.KeyS || keys.ArrowDown) mz += 1;
    if (keys.KeyA || keys.ArrowLeft) mx -= 1;
    if (keys.KeyD || keys.ArrowRight) mx += 1;
    if (Math.hypot(mx, mz) > 0.08) {
      const len = Math.hypot(mx, mz);
      if (len > 1) { mx /= len; mz /= len; }
      const sinY = Math.sin(camYaw), cosY = Math.cos(camYaw);
      const wx = mx * cosY + mz * sinY;
      const wz = -mx * sinY + mz * cosY;
      const speed = p.pClass === "archer" ? 13.6 : 11.4;
      p.x += wx * speed * dt;
      p.z += wz * speed * dt;
      const r = Math.hypot(p.x, p.z);
      if (r > WORLD_RADIUS - 2) { p.x *= (WORLD_RADIUS - 2) / r; p.z *= (WORLD_RADIUS - 2) / r; }
      p.rotY = Math.atan2(wx, wz);
      p.moving = true;
      p.walkPhase += dt * 11;
    } else {
      p.moving = false;
    }

    if (p.y > 0 || p.vy > 0) {
      p.y += p.vy * dt;
      p.vy -= 28 * dt;
      if (p.y <= 0) { p.y = 0; p.vy = 0; }
    }

    if (isLeftMouseDown && !state.buildMode && !state.meteorTargetMode && p.attackCd <= 0) performAttack();

    const cfStats = getCampfireStats(state.campfire.level);
    if (Math.hypot(p.x, p.z) <= cfStats.auraRange && p.hp < p.maxHp) {
      p.hp = Math.min(p.maxHp, p.hp + cfStats.auraHeal * dt);
    }
  }

  state.trees.forEach(tr => {
    if (tr.respawn > 0) {
      tr.respawn -= dt;
      if (tr.respawn <= 0) { tr.hp = tr.maxHp; tr.mesh.visible = true; }
    }
  });

  if (state.stones) {
    state.stones.forEach(st => {
      if (st.respawn > 0) {
        st.respawn -= dt;
        if (st.respawn <= 0) { st.hp = st.maxHp; st.mesh.visible = true; }
      }
    });
  }

  if (isAuthority()) {
    if (state.bossRespawns && state.bossRespawns.length) {
      for (let i = state.bossRespawns.length - 1; i >= 0; i--) {
        const r = state.bossRespawns[i];
        r.timer -= dt;
        if (r.timer <= 0) {
          const b = BIOMES[r.biomeIdx] || BIOMES[0];
          const mType = r.isBoss ? createBossTypeForBiome(b) : (MOB_TYPES[r.typeIdx] || MOB_TYPES[0]);
          const mesh = createMobMesh(mType);
          mesh.position.set(r.homeX, 0, r.homeZ);
          mobsGroup.add(mesh);
          state.mobs.push({
            id: uid(r.isBoss ? "boss" : "minion"),
            typeIdx: r.isBoss ? -1 : r.typeIdx,
            biomeIdx: r.biomeIdx,
            isBoss: r.isBoss,
            isMinion: r.isMinion,
            homeX: r.homeX,
            homeZ: r.homeZ,
            type: mType,
            x: r.homeX,
            z: r.homeZ,
            hp: mType.hp,
            maxHp: mType.hp,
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
          spawnParticles(r.homeX, 1.2, r.homeZ, mType.color, 12);
          state.bossRespawns.splice(i, 1);
        }
      }
    }

    if (state.waveState === "prep") {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) {
        if (typeof saveWaveCheckpoint === "function") saveWaveCheckpoint();
        state.waveState = "active";
        state.waveMobTypeIdx = pickWaveMobType(state.wave);
        state.mobsToSpawn = 4 + state.wave * 2;
        state.spawnCd = 0.4;
        const wm = MOB_TYPES[state.waveMobTypeIdx];
        SoundFX.wave();
        showToast(`Wave ${state.wave}: ${wm.colorName} ${wm.species}s!`, "border-rose-500 text-rose-200");
        speakTTS(`Wave ${state.wave}. ${wm.colorName} ${wm.species}s are approaching.`);
      }
    } else {
      if (state.mobsToSpawn > 0) {
        state.spawnCd -= dt;
        if (state.spawnCd <= 0) {
          spawnWaveMob();
          state.mobsToSpawn--;
          state.spawnCd = Math.max(0.55, 1.45 - state.wave * 0.05);
        }
      } else if (state.mobs.filter(m => !m.isBoss && !m.isMinion && m.hp > 0).length === 0) {
        clearDeadMobs();
        state.wave++;
        state.waveState = "prep";
        state.waveTimer = 26;
        state.waveMobTypeIdx = pickWaveMobType(state.wave);
        p.gold += 15 + state.wave * 5;
        addXP(25);
        if (typeof saveProgress === "function") saveProgress(false);
        if (typeof saveWaveCheckpoint === "function") saveWaveCheckpoint();
        renderBuildDock();
        showToast(`Wave Cleared! +${15 + state.wave * 5}G, +25 XP`, "border-emerald-400 text-emerald-200");
      }
    }

    const octas = state.structures.filter(s => s.type === "blue_octa");
    state.structures.forEach(st => {
      st.cooldown = Math.max(0, st.cooldown - dt);
      if (st.mesh.userData.topMesh) st.mesh.userData.topMesh.rotation.y += dt * 0.9;

      const stats = getTowerStats(st.type);
      let dmgBuff = 1.0, rateBuff = 1.0;
      if (st.type !== "blue_octa") {
        for (const oc of octas) {
          if (Math.hypot(oc.x - st.x, oc.z - st.z) <= TOWER_DEFS.blue_octa.range) {
            dmgBuff = 1.3; rateBuff = 0.8; break;
          }
        }
      }
      let allies = 0;
      for (const o of state.structures) {
        if (o.id !== st.id && Math.hypot(o.x - st.x, o.z - st.z) <= 9) { allies++; if (allies >= 2) break; }
      }
      if (allies >= 2) { dmgBuff *= 1.1; rateBuff *= 0.9; }

      if (st.cooldown > 0) return;

      if (st.type === "white_cross") {
        let healed = false;
        state.structures.forEach(ally => {
          if (Math.hypot(ally.x - st.x, ally.z - st.z) <= stats.range && ally.hp < ally.maxHp) {
            ally.hp = Math.min(ally.maxHp, ally.hp + 26); healed = true;
          }
        });
        if (!p.dead && Math.hypot(p.x - st.x, p.z - st.z) <= stats.range && p.hp < p.maxHp) {
          p.hp = Math.min(p.maxHp, p.hp + 16); healed = true;
        }
        if (healed) spawnParticles(st.x, 1.8, st.z, 0x4ade80, 3);
        st.cooldown = stats.cd;
        return;
      }
      if (st.type === "blue_octa") { st.cooldown = stats.cd; return; }

      let target = null, best = stats.range;
      for (const m of state.mobs) {
        if (m.hp <= 0) continue;
        const d = Math.hypot(m.x - st.x, m.z - st.z);
        if (d <= best) { best = d; target = m; }
      }
      if (!target) return;

      st.cooldown = stats.cd * rateBuff;
      const dmg = Math.round(stats.dmg * dmgBuff);
      const col = TOWER_DEFS[st.type].color;
      const dx = target.x - st.x, dz = target.z - st.z;
      const dist = Math.max(0.01, Math.hypot(dx, dz));
      const spd = st.type === "lime_star" ? 34 : 26;

      spawnSphereProjectile({
        x: st.x, y: 1.6, z: st.z,
        vx: (dx / dist) * spd, vz: (dz / dist) * spd,
        dmg, radius: st.type === "orange_cyl" || st.type === "purple_sph" ? 0.36 : 0.28,
        color: col, life: (stats.range + 6) / spd,
        pierce: st.type === "red_box",
        crit: st.type === "red_box" && Math.random() < 0.25,
        poison: st.type === "green_cone",
        stun: st.type === "yellow_pyr" ? 1.3 : 0,
        splash: st.type === "orange_cyl" ? 4.5 : 0,
        splashCold: st.type === "cyan_torus" ? 4.2 : 0,
        chainLeft: st.type === "pink_prism" ? 7 : 0,
        execute: st.type === "purple_sph"
      });
    });

    for (let i = state.mobs.length - 1; i >= 0; i--) {
      const m = state.mobs[i];
      if (!m || m.hp <= 0 || m._dead) {
        if (typeof removeMobMesh === "function") removeMobMesh(m);
        state.mobs.splice(i, 1);
        continue;
      }

      if (m.isBoss && m.hp < m.maxHp) {
        const healAmt = BOSS_HEAL_PER_SEC * dt;
        m.hp = Math.min(m.maxHp, m.hp + healAmt);
        m.healAccum = (m.healAccum || 0) + healAmt;
        if (m.healAccum >= 20) {
          const shownHeal = Math.round(m.healAccum);
          m.healAccum = 0;
          showDamageNumber(m.x, 3.1, m.z, `+${shownHeal} HP`, "#34d399");
        }
      }

      if (m.poisonTimer > 0) {
        m.poisonTimer -= dt;
        const tickDmg = 14 * dt;
        m.hp -= tickDmg;
        m.poisonTickAccum = (m.poisonTickAccum || 0) + tickDmg;
        if (m.hp <= 0) {
          const shownTick = Math.max(1, Math.round(m.poisonTickAccum));
          showDamageNumber(m.x, 1.85, m.z, `${shownTick} PSN`, "#4ade80");
          m.hp = 1;
          damageMob(m, 1, { poisonTick: true });
          continue;
        }
        if (m.poisonTickAccum >= 10) {
          const shownTick = Math.round(m.poisonTickAccum);
          m.poisonTickAccum = 0;
          showDamageNumber(m.x, 1.85, m.z, `${shownTick} PSN`, "#4ade80");
          spawnParticles(m.x, 1.0, m.z, 0x4ade80, 3);
        }
      }
      if (m.slowTimer > 0) m.slowTimer -= dt;
      if (m.hitFlash > 0) m.hitFlash -= dt;
      updateMobStatusTone(m);
      if (m.stunTimer > 0) { m.stunTimer -= dt; m.moving = false; continue; }

      let tx = 0, tz = 0, targetKind = "campfire", targetStruct = null;

      if (m.isBoss || m.isMinion) {
        tx = m.homeX; tz = m.homeZ; targetKind = "home";
        const distHome = Math.hypot(m.x - m.homeX, m.z - m.homeZ);
        if (distHome < 26) {
          let bestP = m.isBoss ? 18 : 16;
          if (!p.dead) {
            const dP1 = Math.hypot(p.x - m.x, p.z - m.z);
            if (dP1 < bestP) { bestP = dP1; tx = p.x; tz = p.z; targetKind = "player1"; }
          }
          if (state.p2.active && !state.p2.dead) {
            const dP2 = Math.hypot(state.p2.x - m.x, state.p2.z - m.z);
            if (dP2 < bestP) { bestP = dP2; tx = state.p2.x; tz = state.p2.z; targetKind = "player2"; }
          }
        }
        if (m.isBoss) {
          m.specialCd = (m.specialCd ?? 3.2) - dt;
          if (m.specialCd <= 0 && (targetKind === "player1" || targetKind === "player2")) {
            const distTarget = Math.hypot(tx - m.x, tz - m.z);
            if (distTarget <= 16.5) {
              triggerBossSpecial(m, tx, tz);
              m.specialCd = 4.2;
            }
          }
        }
      } else {
        let bestPlayerDist = 75;
        if (!p.dead) {
          const dP1 = Math.hypot(p.x - m.x, p.z - m.z);
          if (dP1 < bestPlayerDist) { bestPlayerDist = dP1; tx = p.x; tz = p.z; targetKind = "player1"; }
        }
        if (state.p2.active && !state.p2.dead) {
          const dP2 = Math.hypot(state.p2.x - m.x, state.p2.z - m.z);
          if (dP2 < bestPlayerDist) { bestPlayerDist = dP2; tx = state.p2.x; tz = state.p2.z; targetKind = "player2"; }
        }
        for (const st of state.structures) {
          if (Math.hypot(st.x - m.x, st.z - m.z) < 2.3) {
            tx = st.x; tz = st.z; targetKind = "structure"; targetStruct = st; break;
          }
        }
        if (Math.hypot(m.x, m.z) < 3.0) { tx = 0; tz = 0; targetKind = "campfire"; }
      }

      const dx = tx - m.x, dz = tz - m.z;
      const dist = Math.hypot(dx, dz);
      m.atkCd = Math.max(0, m.atkCd - dt);
      const stopDist = targetKind === "home" ? 0.6 : targetKind === "campfire" ? 2.4 : m.isBoss ? 2.5 : 1.85;

      if (dist > stopDist) {
        const spd = m.type.speed * (m.slowTimer > 0 ? 0.5 : 1.0);
        m.x += (dx / dist) * spd * dt;
        m.z += (dz / dist) * spd * dt;
        if (m.mesh) {
          m.mesh.position.x = m.x;
          m.mesh.position.z = m.z;
          m.mesh.rotation.y = Math.atan2(dx, dz);
        }
        m.moving = true;
      } else {
        m.moving = false;
        if (targetKind !== "home" && m.atkCd <= 0) {
          m.atkCd = m.isBoss ? 1.35 : 1.1;
          if (targetKind === "campfire") {
            state.campfire.hp -= m.type.dmg;
            if (state.campfireAlertCd <= 0) {
              state.campfireAlertCd = 2.0;
              showToast("Your campfire is under attack!", "border-rose-500 text-rose-200");
              speakTTS("Your campfire is under attack!");
            }
            if (state.campfire.hp <= 0) {
              state.campfire.hp = 0;
              if (peerConn && peerConn.open) {
                try { peerConn.send({ type: "endgame", victory: false }); } catch (e) {}
              }
              triggerEndgame(false);
            }
          } else if (targetKind === "player1") {
            damagePlayer(m.isBoss ? 280 : m.type.dmg);
          } else if (targetKind === "player2" && state.p2.active && !state.p2.dead) {
            const dmg = m.isBoss ? 280 : m.type.dmg;
            state.p2.hp = Math.max(0, state.p2.hp - dmg);
            if (state.p2.hp <= 0) state.p2.dead = true;
            if (peerConn && peerConn.open) {
              try { peerConn.send({ type: "p2_hit", dmg }); } catch (e) {}
            }
          } else if (targetStruct) {
            targetStruct.hp -= m.type.dmg;
            if (targetStruct.hp <= 0) {
              structuresGroup.remove(targetStruct.mesh);
              state.structures = state.structures.filter(s => s.id !== targetStruct.id);
              if (state.selectedTarget && state.selectedTarget.id === targetStruct.id) closeInspector();
            }
          }
        }
      }
      animateMobMesh(m, dt);
    }
  } else {
    state.mobs.forEach(m => animateMobMesh(m, dt));
  }

  // Projectiles Update
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const pr = state.projectiles[i];
    pr.life -= dt;
    pr.x += pr.vx * dt; pr.z += pr.vz * dt;
    pr.mesh.position.set(pr.x, pr.y, pr.z);

    let removeProj = pr.life <= 0;

    if (!removeProj && pr.stopsAtObjects) {
      for (const tr of state.trees) {
        if (tr.respawn <= 0 && Math.hypot(tr.x - pr.x, tr.z - pr.z) < 0.95) {
          spawnParticles(pr.x, 1.3, pr.z, pr.color, 5);
          removeProj = true;
          break;
        }
      }
    }

    if (!removeProj && pr.fromBoss) {
      if (!p.dead && Math.hypot(p.x - pr.x, p.z - pr.z) < 1.15) {
        damagePlayer(pr.dmg);
        spawnParticles(pr.x, 1.2, pr.z, pr.color, 8);
        removeProj = true;
      } else if (state.p2.active && !state.p2.dead && Math.hypot(state.p2.x - pr.x, state.p2.z - pr.z) < 1.15) {
        state.p2.hp = Math.max(0, state.p2.hp - pr.dmg);
        if (state.p2.hp <= 0) state.p2.dead = true;
        if (peerConn && peerConn.open) {
          try { peerConn.send({ type: "p2_hit", dmg: pr.dmg }); } catch (e) {}
        }
        spawnParticles(pr.x, 1.2, pr.z, pr.color, 8);
        removeProj = true;
      }
    } else if (!removeProj) {
      for (let j = state.mobs.length - 1; j >= 0; j--) {
        const m = state.mobs[j];
        if (!m || m.hp <= 0 || m._dead || pr.hitIds.has(m.id)) continue;
        if (Math.hypot(m.x - pr.x, m.z - pr.z) < (m.isBoss ? 1.85 : 1.3)) {
          pr.hitIds.add(m.id);
          const hitFn = pr.fromPlayer ? applyPlayerDamageToMob : damageMob;

          if (pr.splash > 0) {
            spawnParticles(pr.x, 1.0, pr.z, pr.color, 10);
            state.mobs.slice().forEach(om => {
              if (om && om.hp > 0 && !om._dead && Math.hypot(om.x - pr.x, om.z - pr.z) <= pr.splash) hitFn(om, pr.dmg);
            });
            removeProj = true; break;
          } else if (pr.splashCold > 0) {
            spawnParticles(pr.x, 1.0, pr.z, 0x38bdf8, 10);
            state.mobs.slice().forEach(om => {
              if (om && om.hp > 0 && !om._dead && Math.hypot(om.x - pr.x, om.z - pr.z) <= pr.splashCold) hitFn(om, pr.dmg, { slow: 3.8 });
            });
            removeProj = true; break;
          } else {
            const execDmg = (pr.execute && m.hp / m.maxHp < 0.25) ? m.hp + 20 : pr.dmg;
            hitFn(m, execDmg, { crit: pr.crit, poison: pr.poison, slow: pr.slow, stun: pr.stun });

            if (pr.chainLeft > 0) {
              const next = state.mobs.find(nm => nm.hp > 0 && !nm._dead && !pr.hitIds.has(nm.id) && Math.hypot(nm.x - pr.x, nm.z - pr.z) <= 10.5);
              if (next) {
                pr.chainLeft--;
                const dx = next.x - pr.x, dz = next.z - pr.z, d = Math.max(0.01, Math.hypot(dx, dz));
                pr.vx = (dx / d) * 28; pr.vz = (dz / d) * 28; pr.life = 0.6;
                break;
              } else { removeProj = true; break; }
            } else if (!pr.pierce) {
              removeProj = true; break;
            }
          }
        }
      }
    }
    if (removeProj) { fxGroup.remove(pr.mesh); state.projectiles.splice(i, 1); }
  }

  // Mage Meteor Storms
  for (let i = state.meteorStorms.length - 1; i >= 0; i--) {
    const st = state.meteorStorms[i];
    st.waveTimer -= dt;
    if (st.waveTimer <= 0 && st.wavesLeft > 0) {
      st.wavesLeft--;
      st.waveTimer = 0.65;
      for (let k = 0; k < st.meteorsPerWave; k++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * st.radius;
        const tx = st.x + Math.cos(ang) * dist;
        const tz = st.z + Math.sin(ang) * dist;
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.36, 12, 10),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xa855f7, emissiveIntensity: 0.9, roughness: 0.3 })
        );
        const startY = 20 + Math.random() * 8;
        mesh.position.set(tx - 3, startY, tz - 3);
        fxGroup.add(mesh);
        state.meteors.push({
          x: tx - 3, y: startY, z: tz - 3,
          vx: 4.5, vy: -32, vz: 4.5,
          dmg: st.dmg, mesh
        });
      }
    }
    if (st.wavesLeft <= 0) state.meteorStorms.splice(i, 1);
  }

  // Falling Spherical Meteors Impact
  for (let i = state.meteors.length - 1; i >= 0; i--) {
    const mt = state.meteors[i];
    mt.x += mt.vx * dt;
    mt.y += mt.vy * dt;
    mt.z += mt.vz * dt;
    mt.mesh.position.set(mt.x, mt.y, mt.z);
    if (mt.y <= 0.6) {
      SoundFX.hit();
      spawnParticles(mt.x, 0.8, mt.z, 0xc084fc, 10);
      spawnParticles(mt.x, 0.8, mt.z, 0xf97316, 6);
      state.mobs.slice().forEach(m => {
        if (m && m.hp > 0 && !m._dead && Math.hypot(m.x - mt.x, m.z - mt.z) <= 3.8) {
          applyPlayerDamageToMob(m, mt.dmg, { slow: 3.5 });
        }
      });
      fxGroup.remove(mt.mesh);
      state.meteors.splice(i, 1);
    }
  }

  // Class Promotion Flash Rings
  if (state.flashRings) {
    for (let i = state.flashRings.length - 1; i >= 0; i--) {
      const fr = state.flashRings[i];
      fr.life -= dt;
      const prog = Math.max(0, Math.min(1, 1 - fr.life / fr.maxLife));
      const scale = 1 + (fr.maxScale - 1) * (1 - Math.pow(1 - prog, 2));
      fr.mesh.position.set(p.x, 0.16, p.z);
      fr.mesh.scale.set(scale, scale, 1);
      fr.mat.opacity = 0.92 * (1 - prog);
      if (fr.life <= 0) {
        fxGroup.remove(fr.mesh);
        fr.mesh.geometry.dispose();
        fr.mat.dispose();
        state.flashRings.splice(i, 1);
      }
    }
  }

  // Beams, Particles & Drops
  for (let i = state.beams.length - 1; i >= 0; i--) {
    state.beams[i].life -= dt;
    if (state.beams[i].life <= 0) { fxGroup.remove(state.beams[i].mesh); state.beams.splice(i, 1); }
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life -= dt; pt.vy -= 12 * dt;
    pt.mesh.position.x += pt.vx * dt;
    pt.mesh.position.y = Math.max(0.1, pt.mesh.position.y + pt.vy * dt);
    pt.mesh.position.z += pt.vz * dt;
    if (pt.life <= 0) { fxGroup.remove(pt.mesh); state.particles.splice(i, 1); }
  }
  for (let i = state.drops.length - 1; i >= 0; i--) {
    const d = state.drops[i];
    d.life -= dt;
    d.mesh.position.y = 0.45 + Math.sin(state.time * 4 + i) * 0.14;
    d.mesh.rotation.y += dt * 1.8;
    if (d.life <= 0) { dropsGroup.remove(d.mesh); state.drops.splice(i, 1); }
  }

  // 2P Network Sync (~12 Hz)
  syncAccum += dt;
  if (syncAccum > 0.08 && peerConn && peerConn.open) {
    syncAccum = 0;
    try {
      peerConn.send({
        type: "pos", name: p.name, x: p.x, y: p.y, z: p.z, rotY: p.rotY,
        walkPhase: p.walkPhase, moving: p.moving,
        hp: p.hp, maxHp: p.maxHp, dead: p.dead, respawnTimer: p.respawnTimer,
        level: p.level, pClass: p.pClass,
        weapon: p.weapon, custom: p.custom
      });
      if (state.mode === "host") {
        peerConn.send({
          type: "sync_world",
          wave: state.wave, waveState: state.waveState, waveTimer: state.waveTimer, waveMobTypeIdx: state.waveMobTypeIdx,
          campfire: state.campfire, gems: state.gems, keys: state.keys,
          keysRevealed: hiddenKeyMeshes.map(h => !!h.revealed),
          riddles: state.riddlesUnlocked || [],
          structures: state.structures.map(s => ({ id: s.id, t: s.type, x: s.x, z: s.z, hp: Math.round(s.hp), mhp: s.maxHp })),
          mobs: state.mobs.filter(m => m && m.mesh && m.hp > 0 && !m._dead).map(m => ({
            id: m.id, ti: m.typeIdx, boss: m.isBoss ? 1 : 0, min: m.isMinion ? 1 : 0, bIdx: m.isBoss ? m.biomeIdx : -1,
            x: +m.x.toFixed(2), z: +m.z.toFixed(2),
            hp: Math.round(m.hp), mhp: m.maxHp, r: +m.mesh.rotation.y.toFixed(2),
            mv: m.moving ? 1 : 0, st: m.stunTimer > 0 ? 1 : 0
          }))
        });
      }
    } catch (e) {}
  }
}

let lastFrameTime = performance.now();
let hudTimer = 0;

function animate(now) {
  requestAnimationFrame(animate);
  try {
    const dt = Math.min(0.05, Math.max(0.001, ((now || performance.now()) - lastFrameTime) / 1000));
    lastFrameTime = now || performance.now();

    if (state.started && !state.ended && !state.paused) {
      updateSimulation(dt);
      hudTimer += dt;
      if (hudTimer >= 0.14) { hudTimer = 0; updateHUD(); drawMinimap(); }
      updateFloatingTags();
    }

    if (!state.paused) {
      const t = performance.now() * 0.001;
      flameOuter.scale.set(1 + Math.sin(t * 6) * 0.06, 1 + Math.cos(t * 7) * 0.09, 1 + Math.sin(t * 6) * 0.06);
      flameInner.scale.set(1 + Math.cos(t * 8) * 0.07, 1 + Math.sin(t * 9) * 0.1, 1);
      fireLight.intensity = 2.55 + Math.sin(t * 3.5) * 0.18;
      campfireHalo.visible = state.campfire.level === MAX_LEVEL;
      if (campfireHalo.visible) campfireHalo.rotation.z = t * 1.4;

      gemShrineMeshes.forEach((sh, i) => {
        if (sh.gem.visible) {
          sh.gem.rotation.y = t * 1.4 + i;
          sh.gem.position.y = 2.1 + Math.sin(t * 2.5 + i) * 0.22;
          sh.cage.rotation.y = -t * 0.8;
        }
      });

      hiddenKeyMeshes.forEach((hk, i) => {
        if (!hk.mesh.visible) return;
        if (hk.fallAnim) {
          const fa = hk.fallAnim;
          fa.t += dt;
          const p = Math.min(1, fa.t / fa.dur);
          const cx = fa.sx + (fa.tx - fa.sx) * p;
          const cz = fa.sz + (fa.tz - fa.sz) * p;
          const arcY = fa.sy * (1 - p) + 0.55 * p + Math.sin(p * Math.PI) * 2.4;
          hk.mesh.position.set(cx, arcY, cz);
          hk.mesh.rotation.y = t * 8;
          hk.mesh.rotation.z = Math.sin(p * Math.PI) * 0.6;
          if (p >= 1) {
            hk.mesh.rotation.z = 0;
            hk.fallAnim = null;
            spawnParticles(fa.tx, 0.7, fa.tz, 0xfacc15, 8);
          }
        } else {
          hk.mesh.rotation.y = t * 2.2 + i;
          hk.mesh.position.y = 0.55 + Math.sin(t * 3.2 + i) * 0.18;
        }
      });

      if (state.player.dead) {
        playerMesh.position.set(state.player.x, 0.3, state.player.z);
        playerMesh.rotation.set(-Math.PI / 2, state.player.rotY, 0);
      } else {
        const p1Bob = state.player.moving && state.player.y <= 0.01 ? Math.abs(Math.sin(state.player.walkPhase)) * 0.08 : 0;
        playerMesh.position.set(state.player.x, state.player.y + p1Bob, state.player.z);
        playerMesh.rotation.set(0, state.player.rotY, 0);
        animateSurvivorMesh(playerMesh, state.player.walkPhase, state.player.moving, state.player.swingAnim);
      }

      if (typeof setSurvivorInvulnGlow === "function") {
        setSurvivorInvulnGlow(playerMesh, !state.player.dead && (state.player.invulnTimer || 0) > 0, t);
      }

      const visProg = Math.min(1, Math.max(0, (state.player.level - 1) / 99));
      if (typeof playerLight !== "undefined") {
        playerLight.position.set(state.player.x, state.player.y + 3.2, state.player.z);
        playerLight.distance = 26 + visProg * 110;
      }
      if (typeof hemiLight !== "undefined") hemiLight.intensity = 0.28 + visProg * 0.57;
      if (typeof dirLight !== "undefined") dirLight.intensity = 0.26 + visProg * 0.62;
      if (scene.fog && scene.fog.isFog) {
        scene.fog.near = Math.max(8, camDist - 6) + visProg * 210;
        scene.fog.far = (camDist + 20) + visProg * 300;
      }

      if (state.p2.active) {
        if (state.p2.dead) {
          p2Mesh.position.set(state.p2.x, 0.3, state.p2.z);
          p2Mesh.rotation.set(-Math.PI / 2, state.p2.rotY, 0);
        } else {
          const p2Bob = state.p2.moving && state.p2.y <= 0.01 ? Math.abs(Math.sin(state.p2.walkPhase)) * 0.08 : 0;
          p2Mesh.position.set(state.p2.x, state.p2.y + p2Bob, state.p2.z);
          p2Mesh.rotation.set(0, state.p2.rotY, 0);
          animateSurvivorMesh(p2Mesh, state.p2.walkPhase, state.p2.moving, 0);
        }
      }

      if (state.buildMode && ghostGroup.visible) {
        ghostGroup.position.set(hoverWorldPos.x, 0, hoverWorldPos.z);
        const valid = getPlacementValidity(hoverWorldPos.x, hoverWorldPos.z, state.buildMode);
        ghostRangeRing.material.color.setHex(valid ? 0x22c55e : 0xef4444);
        if (ghostTowerMesh && ghostTowerMesh.userData.shapeMat) {
          ghostTowerMesh.userData.shapeMat.color.setHex(valid ? TOWER_DEFS[state.buildMode].color : 0xef4444);
        }
      }

      if (state.meteorTargetMode && meteorTargetRing.visible) {
        meteorTargetRing.position.set(hoverWorldPos.x, 0, hoverWorldPos.z);
        meteorTargetRing.rotation.y = t * 0.8;
      }
    }

    const cx = state.player.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
    const cy = state.player.y + Math.sin(camPitch) * camDist;
    const cz = state.player.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
    camera.position.set(cx, cy, cz);
    camera.lookAt(state.player.x, state.player.y + 1.2, state.player.z);

    renderer.render(scene, camera);
  } catch (err) {}
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.onload = function () {
  initLobbyCustomization();
  if (typeof refreshSaveUI === "function") refreshSaveUI();
  animate(performance.now());
};