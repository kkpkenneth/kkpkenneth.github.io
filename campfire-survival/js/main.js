"use strict";

// Module: js/main.js
// Wave spawning, updateSimulation(dt), animate(now) loop, resize, and bootstrap

// =========================================================================
// 17. MAIN GAME SIMULATION & ANIMATION LOOP
// =========================================================================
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
    id: uid("mob"), typeIdx: ti, type: mType, x, z,
    hp: maxHp, maxHp, moving: false, walkPhase: 0,
    atkCd: 0, poisonTimer: 0, slowTimer: 0, stunTimer: 0, hitFlash: 0,
    mesh
  });
}

function updateSimulation(dt) {
  state.time += dt;
  const p = state.player;
  p.attackCd = Math.max(0, p.attackCd - dt);
  p.swingAnim = Math.max(0, p.swingAnim - dt);
  p.specialCd = Math.max(0, p.specialCd - dt);

  // Priest passive regen
  if (p.pClass === "priest" && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + 4 * dt);

  // Movement (WASD / Arrows + Touch Joystick)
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

  // Jump Physics (Space)
  if (p.y > 0 || p.vy > 0) {
    p.y += p.vy * dt;
    p.vy -= 28 * dt;
    if (p.y <= 0) { p.y = 0; p.vy = 0; }
  }

  // Hold Left Click for continuous attack
  if (isLeftMouseDown && !state.buildMode && p.attackCd <= 0) performAttack();

  // Campfire Warmth Healing Aura
  const cfStats = getCampfireStats(state.campfire.level);
  if (Math.hypot(p.x, p.z) <= cfStats.auraRange && p.hp < p.maxHp) {
    p.hp = Math.min(p.maxHp, p.hp + cfStats.auraHeal * dt);
  }

  // Tree respawns
  state.trees.forEach(tr => {
    if (tr.respawn > 0) {
      tr.respawn -= dt;
      if (tr.respawn <= 0) { tr.hp = tr.maxHp; tr.mesh.visible = true; }
    }
  });

  // Authority-only: Waves, Towers & Mob AI
  if (isAuthority()) {
    if (state.waveState === "prep") {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) {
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
      } else if (state.mobs.length === 0) {
        state.wave++;
        state.waveState = "prep";
        state.waveTimer = 26;
        state.waveMobTypeIdx = pickWaveMobType(state.wave);
        p.gold += 15 + state.wave * 5;
        addXP(25);
        showToast(`Wave Cleared! +${15 + state.wave * 5}G, +25 XP`, "border-emerald-400 text-emerald-200");
      }
    }

    // 10 Tinkercad TD Towers (Spherical Projectiles & Special Functions)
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
      // +10% Group Synergy when 3+ towers clustered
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
        if (Math.hypot(p.x - st.x, p.z - st.z) <= stats.range && p.hp < p.maxHp) {
          p.hp = Math.min(p.maxHp, p.hp + 16); healed = true;
        }
        if (healed) spawnParticles(st.x, 1.8, st.z, 0x4ade80, 3);
        st.cooldown = stats.cd;
        return;
      }
      if (st.type === "blue_octa") { st.cooldown = stats.cd; return; }

      // Find nearest mob in range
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

    // Mobs AI: Chase Players BEFORE Campfire!
    for (let i = state.mobs.length - 1; i >= 0; i--) {
      const m = state.mobs[i];
      if (m.hp <= 0) { state.mobs.splice(i, 1); continue; }

      if (m.poisonTimer > 0) {
        m.poisonTimer -= dt;
        m.hp -= 14 * dt;
        if (m.hp <= 0) { damageMob(m, 1); state.mobs.splice(i, 1); continue; }
      }
      if (m.slowTimer > 0) m.slowTimer -= dt;
      if (m.hitFlash > 0) {
        m.hitFlash -= dt;
        if (m.mesh.userData.bodyMat) m.mesh.userData.bodyMat.color.setHex(m.hitFlash > 0 ? 0xffffff : m.mesh.userData.baseColor);
      }
      if (m.stunTimer > 0) { m.stunTimer -= dt; m.moving = false; continue; }

      // 1. Check closest player within 75m first
      let tx = 0, tz = 0, targetKind = "campfire", targetStruct = null;
      let bestPlayerDist = 75;
      const dP1 = Math.hypot(p.x - m.x, p.z - m.z);
      if (dP1 < bestPlayerDist) { bestPlayerDist = dP1; tx = p.x; tz = p.z; targetKind = "player1"; }
      if (state.p2.active) {
        const dP2 = Math.hypot(state.p2.x - m.x, state.p2.z - m.z);
        if (dP2 < bestPlayerDist) { bestPlayerDist = dP2; tx = state.p2.x; tz = state.p2.z; targetKind = "player2"; }
      }
      // 2. If directly adjacent to a blocking tower (< 2.3m), attack tower
      for (const st of state.structures) {
        if (Math.hypot(st.x - m.x, st.z - m.z) < 2.3) {
          tx = st.x; tz = st.z; targetKind = "structure"; targetStruct = st; break;
        }
      }
      // 3. If already right next to campfire (< 3.0m), attack campfire
      if (Math.hypot(m.x, m.z) < 3.0) { tx = 0; tz = 0; targetKind = "campfire"; }

      const dx = tx - m.x, dz = tz - m.z;
      const dist = Math.hypot(dx, dz);
      m.atkCd = Math.max(0, m.atkCd - dt);
      const stopDist = targetKind === "campfire" ? 2.4 : 1.85;

      if (dist > stopDist) {
        const spd = m.type.speed * (m.slowTimer > 0 ? 0.5 : 1.0);
        m.x += (dx / dist) * spd * dt;
        m.z += (dz / dist) * spd * dt;
        m.mesh.position.x = m.x;
        m.mesh.position.z = m.z;
        m.mesh.rotation.y = Math.atan2(dx, dz);
        m.moving = true;
      } else {
        m.moving = false;
        if (m.atkCd <= 0) {
          m.atkCd = 1.1;
          if (targetKind === "campfire") {
            state.campfire.hp -= m.type.dmg;
            if (state.campfire.hp <= 0) { state.campfire.hp = 0; triggerEndgame(false); }
          } else if (targetKind === "player1") {
            p.hp -= m.type.dmg;
            if (p.hp <= 0) {
              p.hp = Math.round(p.maxHp * 0.65); p.x = 0; p.z = 6;
              showToast("You were knocked back to the Campfire!", "border-rose-400 text-rose-200");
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
    // Joiner animates synced mobs smoothly
    state.mobs.forEach(m => animateMobMesh(m, dt));
  }

  // Spherical Projectiles Update (Pierce, Splash, Splash Cold, Chain, Stun, Poison, Execute)
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const pr = state.projectiles[i];
    pr.life -= dt;
    pr.x += pr.vx * dt; pr.z += pr.vz * dt;
    pr.mesh.position.set(pr.x, pr.y, pr.z);

    let removeProj = pr.life <= 0;
    for (const m of state.mobs) {
      if (m.hp <= 0 || pr.hitIds.has(m.id)) continue;
      if (Math.hypot(m.x - pr.x, m.z - pr.z) < 1.3) {
        pr.hitIds.add(m.id);
        const hitFn = pr.fromPlayer ? applyPlayerDamageToMob : damageMob;

        if (pr.splash > 0) {
          spawnParticles(pr.x, 1.0, pr.z, pr.color, 10);
          state.mobs.forEach(om => {
            if (om.hp > 0 && Math.hypot(om.x - pr.x, om.z - pr.z) <= pr.splash) hitFn(om, pr.dmg);
          });
          removeProj = true; break;
        } else if (pr.splashCold > 0) {
          spawnParticles(pr.x, 1.0, pr.z, 0x38bdf8, 10);
          state.mobs.forEach(om => {
            if (om.hp > 0 && Math.hypot(om.x - pr.x, om.z - pr.z) <= pr.splashCold) hitFn(om, pr.dmg, { slow: 3.8 });
          });
          removeProj = true; break;
        } else {
          const execDmg = (pr.execute && m.hp / m.maxHp < 0.25) ? m.hp + 20 : pr.dmg;
          hitFn(m, execDmg, { crit: pr.crit, poison: pr.poison, slow: pr.slow, stun: pr.stun });

          if (pr.chainLeft > 0) {
            const next = state.mobs.find(nm => nm.hp > 0 && !pr.hitIds.has(nm.id) && Math.hypot(nm.x - pr.x, nm.z - pr.z) <= 10.5);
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
    if (removeProj) { fxGroup.remove(pr.mesh); state.projectiles.splice(i, 1); }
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
        hp: p.hp, maxHp: p.maxHp, level: p.level, pClass: p.pClass,
        weapon: p.weapon, custom: p.custom
      });
      if (state.mode === "host") {
        peerConn.send({
          type: "sync_world",
          wave: state.wave, waveState: state.waveState, waveTimer: state.waveTimer, waveMobTypeIdx: state.waveMobTypeIdx,
          campfire: state.campfire, gems: state.gems, keys: state.keys,
          structures: state.structures.map(s => ({ id: s.id, t: s.type, x: s.x, z: s.z, hp: Math.round(s.hp), mhp: s.maxHp })),
          mobs: state.mobs.map(m => ({
            id: m.id, ti: m.typeIdx, x: +m.x.toFixed(2), z: +m.z.toFixed(2),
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

    if (state.started && !state.ended) {
      updateSimulation(dt);
      hudTimer += dt;
      if (hudTimer >= 0.14) { hudTimer = 0; updateHUD(); drawMinimap(); }
      updateFloatingTags();
    }

    const t = performance.now() * 0.001;
    flameOuter.scale.set(1 + Math.sin(t * 6) * 0.06, 1 + Math.cos(t * 7) * 0.09, 1 + Math.sin(t * 6) * 0.06);
    flameInner.scale.set(1 + Math.cos(t * 8) * 0.07, 1 + Math.sin(t * 9) * 0.1, 1);
    fireLight.intensity = 2.15 + Math.sin(t * 3.5) * 0.15;
    campfireHalo.visible = state.campfire.level === MAX_LEVEL;
    if (campfireHalo.visible) campfireHalo.rotation.z = t * 1.4;

    // Animate Gems, Cages & Hidden Keys
    gemShrineMeshes.forEach((sh, i) => {
      if (sh.gem.visible) {
        sh.gem.rotation.y = t * 1.4 + i;
        sh.gem.position.y = 2.1 + Math.sin(t * 2.5 + i) * 0.22;
        sh.cage.rotation.y = -t * 0.8;
      }
    });
    hiddenKeyMeshes.forEach((hk, i) => {
      if (hk.mesh.visible) {
        hk.mesh.rotation.y = t * 2.2 + i;
        hk.mesh.position.y = 0.55 + Math.sin(t * 3.2 + i) * 0.18;
      }
    });

    // Update Player 1 & Player 2 Meshes + Walking Animation
    const p1Bob = state.player.moving && state.player.y <= 0.01 ? Math.abs(Math.sin(state.player.walkPhase)) * 0.08 : 0;
    playerMesh.position.set(state.player.x, state.player.y + p1Bob, state.player.z);
    playerMesh.rotation.y = state.player.rotY;
    animateSurvivorMesh(playerMesh, state.player.walkPhase, state.player.moving, state.player.swingAnim);

    if (state.p2.active) {
      const p2Bob = state.p2.moving && state.p2.y <= 0.01 ? Math.abs(Math.sin(state.p2.walkPhase)) * 0.08 : 0;
      p2Mesh.position.set(state.p2.x, state.p2.y + p2Bob, state.p2.z);
      p2Mesh.rotation.y = state.p2.rotY;
      animateSurvivorMesh(p2Mesh, state.p2.walkPhase, state.p2.moving, 0);
    }

    // Placement Ghost Preview
    if (state.buildMode && ghostGroup.visible) {
      ghostGroup.position.set(hoverWorldPos.x, 0, hoverWorldPos.z);
      const valid = getPlacementValidity(hoverWorldPos.x, hoverWorldPos.z, state.buildMode);
      ghostRangeRing.material.color.setHex(valid ? 0x22c55e : 0xef4444);
      if (ghostTowerMesh && ghostTowerMesh.userData.shapeMat) {
        ghostTowerMesh.userData.shapeMat.color.setHex(valid ? TOWER_DEFS[state.buildMode].color : 0xef4444);
      }
    }

    // Camera Follow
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
  animate(performance.now());
};
