"use strict";

// Module: js/multiplayer.js
// PeerJS 2P networking, Host-authoritative snapshot sync (including Boss Guardians, tree keys, riddles, P2 death state & synced defeat)

let peer = null;
let peerConn = null;
let syncAccum = 0;

function setupMultiplayer(mode, roomCode) {
  if (mode === "solo") return;
  try {
    if (typeof Peer === "undefined") { showToast("Multiplayer offline — Solo mode."); return; }
    const peerId = mode === "host" ? `emberbound-${roomCode.toLowerCase()}` : undefined;
    peer = new Peer(peerId);
    peer.on("open", () => {
      if (mode === "join") {
        peerConn = peer.connect(`emberbound-${roomCode.toLowerCase()}`);
        bindPeerConn(peerConn);
      }
    });
    peer.on("connection", (conn) => { peerConn = conn; bindPeerConn(conn); });
    peer.on("error", () => { showToast("2P connection standby — you can keep playing!", "border-amber-400/60 text-amber-200"); });
  } catch (e) {}
}

function sendWorldHealToHost(payload) {
  if (isAuthority()) {
    applyWorldHeal(payload);
    return;
  }
  if (peerConn && peerConn.open) {
    try { peerConn.send({ type: "heal_world", ...payload }); } catch (e) {}
  }
}

function applyWorldHeal(payload) {
  if (!payload || !isAuthority()) return;
  const cfHeal = payload.campfireHeal || 0;
  if (cfHeal > 0 && state.campfire.hp > 0) {
    state.campfire.hp = Math.min(state.campfire.maxHp, state.campfire.hp + cfHeal);
  }
  const towerHeal = payload.towerHeal || 0;
  const radius = payload.radius || 9;
  const x = payload.x ?? 0;
  const z = payload.z ?? 0;
  if (towerHeal > 0) {
    state.structures.forEach(s => {
      if (Math.hypot(s.x - x, s.z - z) <= radius) {
        s.hp = Math.min(s.maxHp, s.hp + towerHeal);
      }
    });
  }
}

function reconcileJoinerWorld(snap) {
  const waveChanged = state.wave !== snap.wave;
  state.wave = snap.wave;
  state.waveState = snap.waveState;
  state.waveTimer = snap.waveTimer;
  state.waveMobTypeIdx = snap.waveMobTypeIdx;
  state.campfire = snap.campfire;
  if (waveChanged) renderBuildDock();

  if (Array.isArray(snap.riddles)) state.riddlesUnlocked = snap.riddles;
  snap.gems.forEach((v, i) => {
    state.gems[i] = v;
    if (gemShrineMeshes[i]) {
      gemShrineMeshes[i].gem.visible = !v;
      gemShrineMeshes[i].cage.visible = !v;
      gemShrineMeshes[i].beam.visible = !v;
    }
  });
  snap.keys.forEach((v, i) => {
    state.keys[i] = v;
    const rev = Array.isArray(snap.keysRevealed) ? !!snap.keysRevealed[i] : false;
    if (hiddenKeyMeshes[i]) {
      hiddenKeyMeshes[i].revealed = rev;
      hiddenKeyMeshes[i].mesh.visible = rev && !v;
    }
  });

  const seenStruct = new Set();
  snap.structures.forEach(s => {
    seenStruct.add(s.id);
    let ex = state.structures.find(x => x.id === s.id);
    if (!ex) addStructureLocal(s.id, s.t, s.x, s.z, s.hp, s.mhp);
    else { ex.hp = s.hp; ex.maxHp = s.mhp; }
  });
  for (let i = state.structures.length - 1; i >= 0; i--) {
    if (!seenStruct.has(state.structures[i].id)) {
      structuresGroup.remove(state.structures[i].mesh);
      state.structures.splice(i, 1);
    }
  }

  const seenMobs = new Set();
  snap.mobs.forEach(sm => {
    seenMobs.add(sm.id);
    let ex = state.mobs.find(m => m.id === sm.id);
    if (!ex) {
      const isBoss = !!sm.boss;
      const mType = isBoss
        ? createBossTypeForBiome(BIOMES[sm.bIdx] || BIOMES[0])
        : (MOB_TYPES[sm.ti] || MOB_TYPES[0]);
      const mesh = createMobMesh(mType);
      mesh.position.set(sm.x, 0, sm.z);
      mobsGroup.add(mesh);
      ex = {
        id: sm.id, typeIdx: sm.ti, biomeIdx: sm.bIdx, isBoss,
        type: mType, x: sm.x, z: sm.z,
        hp: sm.hp, maxHp: sm.mhp, moving: !!sm.mv, walkPhase: 0,
        stunTimer: sm.st || 0, slowTimer: sm.sl || 0, poisonTimer: sm.po || 0,
        hitFlash: 0, mesh
      };
      state.mobs.push(ex);
    } else {
      ex.x = sm.x; ex.z = sm.z; ex.hp = sm.hp; ex.maxHp = sm.mhp;
      ex.moving = !!sm.mv; ex.stunTimer = sm.st || 0;
      ex.mesh.position.x = sm.x; ex.mesh.position.z = sm.z;
      ex.mesh.rotation.y = sm.r;
    }
  });
  for (let i = state.mobs.length - 1; i >= 0; i--) {
    if (!seenMobs.has(state.mobs[i].id)) {
      mobsGroup.remove(state.mobs[i].mesh);
      state.mobs.splice(i, 1);
    }
  }
}

function bindPeerConn(conn) {
  if (!conn) return;
  conn.on("open", () => {
    state.p2Connected = true;
    state.p2.active = true;
    p2Mesh.visible = true;
    showToast("Player 2 connected! Spawns synchronized.", "border-emerald-400 text-emerald-200");
    speakTTS("Player 2 has joined the campfire.");
    updateHUD();
  });
  conn.on("data", (data) => {
    try {
      if (!data || typeof data !== "object") return;
      if (data.type === "pos") {
        state.p2.active = true;
        state.p2.name = data.name || "Partner";
        state.p2.x = data.x; state.p2.y = data.y || 0; state.p2.z = data.z;
        state.p2.rotY = data.rotY; state.p2.walkPhase = data.walkPhase || 0; state.p2.moving = !!data.moving;
        state.p2.hp = data.hp; state.p2.maxHp = data.maxHp;
        state.p2.dead = !!data.dead;
        state.p2.respawnTimer = data.respawnTimer || 0;
        state.p2.level = data.level || 1; state.p2.pClass = data.pClass || null;
        const customChanged = JSON.stringify(state.p2.custom) !== JSON.stringify(data.custom) || state.p2.weapon !== data.weapon;
        if (data.custom) state.p2.custom = data.custom;
        if (data.weapon) state.p2.weapon = data.weapon;
        if (customChanged) rebuildP2Mesh();
        p2Mesh.visible = true;
      } else if (data.type === "p2_hit" && isAuthority()) {
        // Host-authoritative damage applied when P2 is hit by mobs/bosses
        if (typeof damagePlayer === "function") {
          const p = state.player;
          if (!p.dead) {
            p.hp = Math.max(0, p.hp - (data.dmg || 0));
            if (typeof showDamageNumber === "function") {
              showDamageNumber(p.x, p.y + 2.4, p.z, `-${Math.round(data.dmg || 0)}`, "#fb7185");
            }
            if (p.hp <= 0) {
              p.dead = true;
              p.respawnTimer = 5.0;
              p.moving = false;
              p.y = 0;
              p.vy = 0;
              if (typeof SoundFX !== "undefined" && SoundFX.dead) SoundFX.dead();
              if (typeof cancelBuildMode === "function") cancelBuildMode();
              showToast("You died! Respawning at the Campfire in 5s...", "border-rose-400 text-rose-200");
              updateHUD();
            }
          }
        }
      } else if (data.type === "heal_world" && isAuthority()) {
        applyWorldHeal(data);
      } else if (data.type === "endgame" && state.mode === "join") {
        if (typeof triggerEndgame === "function") triggerEndgame(!!data.victory, { fromRemote: true });
      } else if (data.type === "chat") {
        addChatMessage(data.sender, data.msg, true);
      } else if (data.type === "sync_world" && state.mode === "join") {
        reconcileJoinerWorld(data);
      } else if (data.type === "mob_dmg" && isAuthority()) {
        const m = state.mobs.find(x => x.id === data.id);
        if (m) damageMob(m, data.dmg, data.opts || {});
      } else if (data.type === "struct_act" && isAuthority()) {
        if (data.act === "build") {
          const st = getTowerStats(data.t);
          addStructureLocal(uid("twr"), data.t, data.x, data.z, st.hp, st.hp);
        } else if (data.act === "repair") {
          const s = state.structures.find(x => x.id === data.id);
          if (s) s.hp = s.maxHp;
        } else if (data.act === "sell") {
          const s = state.structures.find(x => x.id === data.id);
          if (s) { structuresGroup.remove(s.mesh); state.structures = state.structures.filter(x => x.id !== data.id); }
        }
      } else if (data.type === "riddle_unlock" && isAuthority()) {
        if (!state.riddlesUnlocked) state.riddlesUnlocked = BIOMES.map(() => false);
        state.riddlesUnlocked[data.idx] = true;
      } else if (data.type === "key_reveal" && isAuthority()) {
        const hk = hiddenKeyMeshes[data.idx];
        if (hk && !state.keys[data.idx]) {
          hk.revealed = true;
          hk.mesh.visible = true;
        }
      } else if (data.type === "key_pick" && isAuthority()) {
        state.keys[data.idx] = true;
        if (hiddenKeyMeshes[data.idx]) hiddenKeyMeshes[data.idx].mesh.visible = false;
      } else if (data.type === "gem_pick" && isAuthority()) {
        state.gems[data.idx] = true;
        if (gemShrineMeshes[data.idx]) {
          gemShrineMeshes[data.idx].gem.visible = false;
          gemShrineMeshes[data.idx].cage.visible = false;
          gemShrineMeshes[data.idx].beam.visible = false;
        }
        if (state.gems.every(Boolean)) triggerEndgame(true);
      }
    } catch (e) {}
  });
  conn.on("close", () => {
    state.p2Connected = false; state.p2.active = false; p2Mesh.visible = false; updateHUD();
  });
}