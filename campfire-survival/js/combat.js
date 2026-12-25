"use strict";

// Module: js/combat.js
// Damage handling, dead-mob cleanup, 2-minute boss/minion respawn queueing, status counters, gold counters, 5% chest weapon roll, cone projectiles, and parabolic key-drop animation

const CHEST_WEAPON_SPAWN_CHANCE = 0.05; // 5% chance a chest spawns a weapon

const CHEST_WEAPON_LOOT = [
  { key: "laser_gun",    weight: 1  },
  { key: "machine_gun",  weight: 5  },
  { key: "shotgun",      weight: 8  },
  { key: "katana",       weight: 10 },
  { key: "snowball_gun", weight: 11 },
  { key: "flame_blade",  weight: 12 },
  { key: "blow_dart",    weight: 12 },
  { key: "bow",          weight: 12 },
  { key: "spear",        weight: 11 },
  { key: "pickaxe",      weight: 11 },
  { key: "axe",          weight: 11 }
];

function rollChestWeapon() {
  if (Math.random() >= CHEST_WEAPON_SPAWN_CHANCE) return null;
  const totalWeight = CHEST_WEAPON_LOOT.reduce((sum, entry) => sum + entry.weight, 0);
  let r = Math.random() * totalWeight;
  for (const entry of CHEST_WEAPON_LOOT) {
    r -= entry.weight;
    if (r <= 0) return entry.key;
  }
  return "axe";
}

function removeMobMesh(mob) {
  if (!mob) return;
  if (mob.mesh) {
    if (mob.mesh.parent) mob.mesh.parent.remove(mob.mesh);
    mobsGroup.remove(mob.mesh);
    mob.mesh.visible = false;
    mob.mesh = null;
  }
}

function damageMob(mob, dmg, opts = {}) {
  if (!mob || mob.hp <= 0 || mob._dead) return;
  const isCrit = opts.crit || false;
  const finalDmg = Math.round(dmg * (isCrit ? 1.75 : 1));
  mob.hp -= finalDmg;
  mob.hitFlash = 0.12;

  const isPoisonTick = !!opts.poisonTick;
  if (opts.poison) {
    const alreadyPoisoned = mob.poisonTimer > 0;
    mob.poisonTimer = 4.5;
    if (!alreadyPoisoned) showDamageNumber(mob.x, 2.75, mob.z, "POISON", "#4ade80");
  }
  if (opts.slow) {
    const alreadySlowed = mob.slowTimer > 0;
    mob.slowTimer = typeof opts.slow === "number" ? opts.slow : 3.5;
    if (!alreadySlowed) showDamageNumber(mob.x, 2.75, mob.z, "SLOW", "#38bdf8");
  }
  if (opts.stun) {
    const alreadyStunned = mob.stunTimer > 0;
    mob.stunTimer = typeof opts.stun === "number" ? opts.stun : 1.3;
    if (!alreadyStunned) showDamageNumber(mob.x, 2.75, mob.z, "STUN", "#fde047");
  }

  const dmgColor = isPoisonTick ? "#4ade80" : isCrit ? "#facc15" : "#ffffff";
  const dmgText = isPoisonTick ? `${finalDmg} PSN` : isCrit ? `${finalDmg} CRIT` : `${finalDmg}`;
  showDamageNumber(mob.x, isPoisonTick ? 1.85 : 2.2, mob.z, dmgText, dmgColor);
  spawnParticles(mob.x, 1.1, mob.z, isPoisonTick ? 0x4ade80 : mob.type.color, 4);

  if (mob.hp <= 0) {
    mob.hp = 0;
    mob._dead = true;
    const goldGain = mob.type.gold || 0;
    state.player.gold += goldGain;
    if (goldGain > 0) showDamageNumber(mob.x, 2.95, mob.z, `+${goldGain}G`, "#facc15");
    if (opts.fromPlayer) addXP(mob.type.xp || 16);
    spawnDrop("meat", mob.x + (Math.random() - 0.5), mob.z + (Math.random() - 0.5), mob.isBoss ? 6 : 2);
    spawnParticles(mob.x, 1.0, mob.z, 0xfacc15, mob.isBoss ? 18 : 8);
    if (mob.isBoss) {
      showToast(`Defeated ${mob.type.colorName} ${mob.type.species}! +${goldGain}G`, "border-amber-400 text-amber-200");
    }
    if (mob.isBoss || mob.isMinion) {
      if (!state.bossRespawns) state.bossRespawns = [];
      state.bossRespawns.push({
        isBoss: !!mob.isBoss,
        isMinion: !!mob.isMinion,
        biomeIdx: mob.biomeIdx ?? 0,
        typeIdx: mob.typeIdx ?? 0,
        homeX: mob.homeX ?? mob.x,
        homeZ: mob.homeZ ?? mob.z,
        timer: 120
      });
    }
    removeMobMesh(mob);
    const idx = state.mobs.indexOf(mob);
    if (idx !== -1) state.mobs.splice(idx, 1);
  }
}

function applyPlayerDamageToMob(mob, dmg, opts = {}) {
  const playerOpts = { ...opts, fromPlayer: true };
  if (isAuthority()) {
    damageMob(mob, dmg, playerOpts);
  } else {
    showDamageNumber(mob.x, 2.2, mob.z, opts.crit ? `${Math.round(dmg * 1.75)} CRIT` : `${Math.round(dmg)}`, opts.crit ? "#facc15" : "#ffffff");
    spawnParticles(mob.x, 1.1, mob.z, mob.type.color, 3);
    if (peerConn && peerConn.open) {
      try { peerConn.send({ type: "mob_dmg", id: mob.id, dmg, opts: playerOpts }); } catch (e) {}
    }
  }
}

function performJump() {
  if (!state.started || state.ended || state.player.dead) return;
  const p = state.player;
  if (p.y <= 0.02) {
    p.vy = 11.5;
    SoundFX.jump();
  }
}

function performAttack() {
  if (!state.started || state.ended || state.player.dead) return;
  const p = state.player;
  if (p.attackCd > 0) return;
  const wKey = p.weapon;
  const wDef = WEAPON_DEFS[wKey] || WEAPON_DEFS.club;
  const stats = getWeaponStats(wKey);
  p.attackCd = stats.cd;
  p.swingAnim = 0.22;

  const baseCrit = (wDef.crit || 0) + (p.pClass === "archer" ? 0.15 : 0);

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
    for (let i = state.mobs.length - 1; i >= 0; i--) {
      const m = state.mobs[i];
      if (!m || m.hp <= 0) continue;
      if (Math.hypot(m.x - p.x, m.z - p.z) <= stats.range + 0.9) {
        applyPlayerDamageToMob(m, stats.dmg, { crit: Math.random() < baseCrit });
        hitSomething = true;
      }
    }
    for (const tr of state.trees) {
      if (tr.respawn > 0) continue;
      if (Math.hypot(tr.x - p.x, tr.z - p.z) <= stats.range + 1.2) {
        const chopPower = wKey === "axe" ? 30 : 3;
        tr.hp -= chopPower;
        SoundFX.chop();
        spawnParticles(tr.x, 1.5, tr.z, 0xd97706, 5);
        if (tr.hp <= 0) {
          tr.respawn = 18;
          tr.mesh.visible = false;
          spawnDrop("wood", tr.x, tr.z, 10);
          addXP(8);
          if (tr.keyIdx >= 0 && hiddenKeyMeshes[tr.keyIdx] && !state.keys[tr.keyIdx]) {
            const hk = hiddenKeyMeshes[tr.keyIdx];
            const dropAng = Math.random() * Math.PI * 2;
            const dropDist = 3.6 + Math.random() * 1.4;
            let nx = tr.x + Math.cos(dropAng) * dropDist;
            let nz = tr.z + Math.sin(dropAng) * dropDist;
            const r = Math.hypot(nx, nz);
            if (r > WORLD_RADIUS - 3) { nx *= (WORLD_RADIUS - 3) / r; nz *= (WORLD_RADIUS - 3) / r; }
            hk.x = nx;
            hk.z = nz;
            hk.revealed = true;
            hk.mesh.visible = true;
            hk.fallAnim = { sx: tr.x, sy: 2.6, sz: tr.z, tx: nx, tz: nz, t: 0, dur: 0.65 };
            hk.mesh.position.set(tr.x, 2.6, tr.z);
            tr.keyIdx = -1;
            SoundFX.key();
            spawnParticles(tr.x, 2.2, tr.z, 0xfacc15, 16);
            showToast(`A golden key fell out of the tree! Press E to pick it up!`, "border-amber-300 text-amber-200");
            if (!isAuthority() && peerConn && peerConn.open) {
              try { peerConn.send({ type: "key_reveal", idx: hk.idx, x: nx, z: nz }); } catch (e) {}
            }
          }
        }
        hitSomething = true;
        break;
      }
    }
    if (state.stones) {
      for (const st of state.stones) {
        if (st.respawn > 0) continue;
        if (Math.hypot(st.x - p.x, st.z - p.z) <= stats.range + 1.3) {
          const pickPower = wKey === "pickaxe" ? 35 : 3.5;
          st.hp -= pickPower;
          SoundFX.chop();
          spawnParticles(st.x, 0.5, st.z, 0x64748b, 6);
          if (st.hp <= 0) {
            st.respawn = 22;
            st.mesh.visible = false;
            spawnDrop("stone", st.x, st.z, wKey === "pickaxe" ? 12 : 7);
            addXP(10);
          }
          hitSomething = true;
          break;
        }
      }
    }
    if (hitSomething) SoundFX.hit();
  } else if (wDef.type === "laser") {
    SoundFX.laser();
    spawnSphereProjectile({
      shape: "cylinder",
      length: 1.45,
      radius: 0.14,
      x: p.x + Math.sin(aimAngle) * 0.9,
      y: p.y + 1.35,
      z: p.z + Math.cos(aimAngle) * 0.9,
      vx: Math.sin(aimAngle) * 44,
      vz: Math.cos(aimAngle) * 44,
      dmg: stats.dmg,
      life: stats.range / 44,
      color: wDef.projColor || 0xd946ef,
      crit: Math.random() < baseCrit,
      fromPlayer: true,
      stopsAtObjects: true
    });
  } else {
    SoundFX.shoot();
    const isConeProj = wKey === "bow" || wKey === "blow_dart";
    const pellets = wDef.pellets || 1;
    for (let i = 0; i < pellets; i++) {
      const spread = pellets > 1 ? (i - (pellets - 1) / 2) * 0.14 : 0;
      const ang = aimAngle + spread;
      spawnSphereProjectile({
        shape: isConeProj ? "cone" : "sphere",
        length: wKey === "bow" ? 1.1 : 0.75,
        x: p.x, y: p.y + 1.35, z: p.z,
        vx: Math.sin(ang) * 32, vz: Math.cos(ang) * 32,
        dmg: stats.dmg, life: stats.range / 32,
        radius: isConeProj ? (wKey === "blow_dart" ? 0.14 : 0.16) : (wKey === "snowball_gun" ? 0.24 : 0.17),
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
  if (!state.started || state.ended || state.player.dead) return;
  const p = state.player;
  let picked = false;

  for (let i = state.drops.length - 1; i >= 0; i--) {
    const d = state.drops[i];
    if (Math.hypot(d.x - p.x, d.z - p.z) <= 5.2) {
      if (d.kind === "wood") p.wood += d.amount;
      else if (d.kind === "stone") p.stone += d.amount;
      else p.meat += d.amount;
      dropsGroup.remove(d.mesh);
      state.drops.splice(i, 1);
      spawnParticles(d.x, 0.7, d.z, 0x34d399, 5);
      picked = true;
    }
  }

  for (const ch of state.chests) {
    if (!ch.opened && Math.hypot(ch.x - p.x, ch.z - p.z) <= 4.5) {
      ch.opened = true;
      ch.mesh.visible = false;
      const g = 25 + Math.floor(Math.random() * 20);
      const w = 15 + Math.floor(Math.random() * 12);
      p.wood += w; p.meat += 4;

      const lootKey = rollChestWeapon();
      spawnParticles(ch.x, 1.0, ch.z, 0xfacc15, 14);

      if (lootKey) {
        const lootDef = WEAPON_DEFS[lootKey];
        if (!p.weapons[lootKey]) {
          p.gold += g;
          p.weapons[lootKey] = 1;
          showDamageNumber(ch.x, 2.3, ch.z, `+${g}G`, "#facc15");
          SoundFX.upgrade();
          showToast(`Treasure Chest! Unlocked ${lootDef.name}! (+${g}G, +${w}W)`, "border-amber-300 text-amber-200");
          speakTTS(`Found ${lootDef.name} in the treasure chest!`);
        } else {
          const totalGold = g + 30;
          p.gold += totalGold;
          showDamageNumber(ch.x, 2.3, ch.z, `+${totalGold}G`, "#facc15");
          showToast(`Treasure Chest! Duplicate ${lootDef.name} (+${totalGold}G, +${w}W, +4M)`, "border-amber-400 text-amber-200");
        }
      } else {
        p.gold += g;
        showDamageNumber(ch.x, 2.3, ch.z, `+${g}G`, "#facc15");
        showToast(`Treasure Chest! +${g}G, +${w}W, +4M`, "border-amber-400 text-amber-200");
      }
      picked = true;
    }
  }

  hiddenKeyMeshes.forEach(hk => {
    if (hk.revealed && !state.keys[hk.idx] && Math.hypot(hk.x - p.x, hk.z - p.z) <= 4.6) {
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

  gemShrineMeshes.forEach(sh => {
    if (!state.gems[sh.idx] && Math.hypot(sh.x - p.x, sh.z - p.z) <= 5.2) {
      if (!state.keys[sh.idx]) {
        if (!state.riddlesUnlocked) state.riddlesUnlocked = BIOMES.map(() => false);
        const firstDiscover = !state.riddlesUnlocked[sh.idx];
        state.riddlesUnlocked[sh.idx] = true;
        if (!isAuthority() && peerConn && peerConn.open) {
          try { peerConn.send({ type: "riddle_unlock", idx: sh.idx }); } catch (e) {}
        }
        const riddleText = (state.keyRiddles && state.keyRiddles[sh.idx]) || BIOMES[sh.idx].riddle;
        showToast(`${firstDiscover ? "Riddle Unlocked! " : "LOCKED! "}"${riddleText}"`, "border-amber-400 text-amber-200");
        speakTTS(`This gem is locked. ${riddleText}`);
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