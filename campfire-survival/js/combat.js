"use strict";

// Module: js/combat.js
// Damage handling, jumping, melee/ranged/laser attacking, and picking up loot/keys/gems

// =========================================================================
// 10. COMBAT (LEFT CLICK = ATTACK, SPACE = JUMP, E = PICK UP)
// =========================================================================
function damageMob(mob, dmg, opts = {}) {
  if (!mob || mob.hp <= 0) return;
  const isCrit = opts.crit || false;
  const finalDmg = Math.round(dmg * (isCrit ? 1.75 : 1));
  mob.hp -= finalDmg;
  mob.hitFlash = 0.12;
  if (opts.poison) mob.poisonTimer = 4.5;
  if (opts.slow) mob.slowTimer = typeof opts.slow === "number" ? opts.slow : 3.5;
  if (opts.stun) mob.stunTimer = typeof opts.stun === "number" ? opts.stun : 1.3;
  showDamageNumber(mob.x, 2.2, mob.z, isCrit ? `${finalDmg} CRIT` : `${finalDmg}`, isCrit ? "#facc15" : "#ffffff");
  spawnParticles(mob.x, 1.1, mob.z, mob.type.color, 4);

  if (mob.hp <= 0) {
    state.player.gold += mob.type.gold;
    addXP(mob.type.xp || 16);
    spawnDrop("meat", mob.x + (Math.random() - 0.5), mob.z + (Math.random() - 0.5), 2);
    spawnParticles(mob.x, 1.0, mob.z, 0xfacc15, 8);
    mobsGroup.remove(mob.mesh);
  }
}

function applyPlayerDamageToMob(mob, dmg, opts = {}) {
  if (isAuthority()) {
    damageMob(mob, dmg, opts);
  } else {
    // Joiner sends damage to authoritative Host & shows immediate feedback
    showDamageNumber(mob.x, 2.2, mob.z, opts.crit ? `${Math.round(dmg * 1.75)} CRIT` : `${Math.round(dmg)}`, opts.crit ? "#facc15" : "#ffffff");
    spawnParticles(mob.x, 1.1, mob.z, mob.type.color, 3);
    if (peerConn && peerConn.open) {
      try { peerConn.send({ type: "mob_dmg", id: mob.id, dmg, opts }); } catch (e) {}
    }
  }
}

function performJump() {
  if (!state.started || state.ended) return;
  const p = state.player;
  if (p.y <= 0.02) {
    p.vy = 11.5;
    SoundFX.jump();
  }
}

function performAttack() {
  if (!state.started || state.ended) return;
  const p = state.player;
  if (p.attackCd > 0) return;
  const wKey = p.weapon;
  const wDef = WEAPON_DEFS[wKey] || WEAPON_DEFS.club;
  const lv = p.weapons[wKey] || 1;
  const stats = getWeaponStats(wKey, lv);
  p.attackCd = stats.cd;
  p.swingAnim = 0.22;

  const baseCrit = (wDef.crit || 0) + (p.pClass === "archer" ? 0.15 : 0);

  // Auto-aim toward nearest mob in range
  let aimAngle = p.rotY;
  let nearestMob = null, bestD = stats.range + 4;
  for (const m of state.mobs) {
    if (m.hp <= 0) continue;
    const d = Math.hypot(m.x - p.x, m.z - p.z);
    if (d < bestD) { bestD = d; nearestMob = m; }
  }
  if (nearestMob) {
    aimAngle = Math.atan2(nearestMob.x - p.x, nearestMob.z - p.z);
    p.rotY = aimAngle;
  }

  if (wDef.type === "melee") {
    SoundFX.swing();
    let hitSomething = false;
    for (const m of state.mobs) {
      if (m.hp <= 0) continue;
      if (Math.hypot(m.x - p.x, m.z - p.z) <= stats.range + 0.9) {
        applyPlayerDamageToMob(m, stats.dmg, { crit: Math.random() < baseCrit });
        hitSomething = true;
      }
    }
    for (const tr of state.trees) {
      if (tr.respawn > 0) continue;
      if (Math.hypot(tr.x - p.x, tr.z - p.z) <= stats.range + 1.2) {
        tr.hp -= (wKey === "axe" ? 30 : 22);
        SoundFX.chop();
        spawnParticles(tr.x, 1.5, tr.z, 0xd97706, 5);
        if (tr.hp <= 0) {
          tr.respawn = 18;
          tr.mesh.visible = false;
          spawnDrop("wood", tr.x, tr.z, 10);
          addXP(8);
        }
        hitSomething = true;
        break;
      }
    }
    if (hitSomething) SoundFX.hit();
  } else if (wDef.type === "laser") {
    SoundFX.laser();
    const dx = Math.sin(aimAngle), dz = Math.cos(aimAngle);
    spawnBeam(p.x, p.y + 1.35, p.z, p.x + dx * stats.range, p.y + 1.35, p.z + dz * stats.range, wDef.projColor, 0.16);
    for (const m of state.mobs) {
      if (m.hp <= 0) continue;
      const vx = m.x - p.x, vz = m.z - p.z;
      const proj = vx * dx + vz * dz;
      if (proj > 0 && proj <= stats.range && Math.abs(vx * dz - vz * dx) < 1.65) {
        applyPlayerDamageToMob(m, stats.dmg, { crit: Math.random() < baseCrit });
      }
    }
  } else {
    SoundFX.shoot();
    const pellets = wDef.pellets || 1;
    for (let i = 0; i < pellets; i++) {
      const spread = pellets > 1 ? (i - (pellets - 1) / 2) * 0.14 : 0;
      const ang = aimAngle + spread;
      spawnSphereProjectile({
        x: p.x, y: p.y + 1.35, z: p.z,
        vx: Math.sin(ang) * 32, vz: Math.cos(ang) * 32,
        dmg: stats.dmg, life: stats.range / 32,
        radius: wKey === "snowball_gun" ? 0.24 : 0.17,
        color: wDef.projColor || 0xfacc15,
        crit: Math.random() < baseCrit,
        poison: !!wDef.poison, slow: !!wDef.slow,
        fromPlayer: true
      });
    }
  }
  updateHUD();
}

function performPickUp() {
  if (!state.started || state.ended) return;
  const p = state.player;
  let picked = false;

  // Pick up dropped Wood & Meat
  for (let i = state.drops.length - 1; i >= 0; i--) {
    const d = state.drops[i];
    if (Math.hypot(d.x - p.x, d.z - p.z) <= 5.2) {
      if (d.kind === "wood") p.wood += d.amount;
      else p.meat += d.amount;
      dropsGroup.remove(d.mesh);
      state.drops.splice(i, 1);
      spawnParticles(d.x, 0.7, d.z, 0x34d399, 5);
      picked = true;
    }
  }

  // Open nearby Treasure Chests
  for (const ch of state.chests) {
    if (!ch.opened && Math.hypot(ch.x - p.x, ch.z - p.z) <= 4.5) {
      ch.opened = true;
      ch.mesh.visible = false;
      const g = 25 + Math.floor(Math.random() * 20);
      const w = 15 + Math.floor(Math.random() * 12);
      p.gold += g; p.wood += w; p.meat += 4;
      addXP(20);
      spawnParticles(ch.x, 1.0, ch.z, 0xfacc15, 12);
      showToast(`Treasure Chest! +${g}G, +${w}W, +4M, +20 XP`, "border-amber-400 text-amber-200");
      picked = true;
    }
  }

  // Pick up Hidden Biome Keys
  hiddenKeyMeshes.forEach(hk => {
    if (!state.keys[hk.idx] && Math.hypot(hk.x - p.x, hk.z - p.z) <= 4.6) {
      if (isAuthority()) {
        state.keys[hk.idx] = true;
        hk.mesh.visible = false;
      } else if (peerConn && peerConn.open) {
        try { peerConn.send({ type: "key_pick", idx: hk.idx }); } catch (e) {}
        state.keys[hk.idx] = true;
        hk.mesh.visible = false;
      }
      SoundFX.key();
      addXP(30);
      spawnParticles(hk.x, 1.2, hk.z, 0xfacc15, 16);
      showToast(`Found the ${BIOMES[hk.idx].name} Key! Unlock its Gem Shrine!`, "border-amber-300 text-amber-200");
      speakTTS(`Found the ${BIOMES[hk.idx].name} Key.`);
      picked = true;
    }
  });

  // Unlock & Collect Locked Biome Gems
  gemShrineMeshes.forEach(sh => {
    if (!state.gems[sh.idx] && Math.hypot(sh.x - p.x, sh.z - p.z) <= 5.2) {
      if (!state.keys[sh.idx]) {
        showToast(`LOCKED! Riddle: "${BIOMES[sh.idx].riddle}"`, "border-amber-400 text-amber-200");
        speakTTS(`This gem is locked. ${BIOMES[sh.idx].riddle}`);
        return;
      }
      if (isAuthority()) {
        state.gems[sh.idx] = true;
        sh.gem.visible = false; sh.cage.visible = false; sh.beam.visible = false;
      } else if (peerConn && peerConn.open) {
        try { peerConn.send({ type: "gem_pick", idx: sh.idx }); } catch (e) {}
        state.gems[sh.idx] = true;
        sh.gem.visible = false; sh.cage.visible = false; sh.beam.visible = false;
      }
      SoundFX.gem();
      addXP(45);
      spawnParticles(sh.x, 2.0, sh.z, BIOMES[sh.idx].gemColor, 20);
      const count = state.gems.filter(Boolean).length;
      showToast(`Unlocked & Collected ${BIOMES[sh.idx].name} Gem (${count}/12)!`, "border-cyan-400 text-cyan-200");
      speakTTS(`Unlocked ${BIOMES[sh.idx].name} Gem. ${count} of 12.`);
      if (count === BIOMES.length) triggerEndgame(true);
      picked = true;
    }
  });

  if (picked) {
    SoundFX.pickup();
    updateHUD();
  }
}
