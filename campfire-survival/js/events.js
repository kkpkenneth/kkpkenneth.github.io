"use strict";

// Module: js/events.js
// UI button event wiring, startGame(), chat submit, and inspector actions

// =========================================================================
// 15. BUTTON WIRING
// =========================================================================
function eatMeat() {
  const p = state.player;
  if (p.meat < 1) { showToast("No Meat left! Hunt animals to get Meat."); return; }
  if (p.hp >= p.maxHp) { showToast("HP is already full."); return; }
  p.meat -= 1;
  p.hp = Math.min(p.maxHp, p.hp + 75);
  SoundFX.pickup();
  updateHUD();
}

function startGame(mode, roomCode) {
  ensureAudio();
  try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); } catch (e) {}

  state.player.name = document.getElementById("input-player-name").value.trim() || "Survivor";
  state.mode = mode;
  state.roomCode = roomCode || "SOLO";
  state.started = true;
  state.ended = false;
  state.waveMobTypeIdx = pickWaveMobType(1);

  document.getElementById("lobby-modal").classList.add("hidden");
  document.getElementById("hud-root").classList.remove("hidden");

  if (mode !== "solo") {
    document.getElementById("btn-copy-room").classList.remove("hidden");
    document.getElementById("hud-room-label").textContent = state.roomCode;
    setupMultiplayer(mode, state.roomCode);
  }

  generateWorld();
  rebuildPlayerMesh();
  renderBuildDock();
  updateHUD();
  speakTTS("Welcome to Emberbound. Solve the 12 riddles to unlock the biome gems.");
}

document.getElementById("btn-play-solo").addEventListener("click", () => startGame("solo", "SOLO"));
document.getElementById("btn-host-room").addEventListener("click", () => {
  const code = "EMBER-" + Math.floor(1000 + Math.random() * 9000);
  startGame("host", code);
  showToast(`Room ${code} created! Click the room code to copy.`, "border-sky-400 text-sky-200");
});
document.getElementById("btn-join-room").addEventListener("click", () => {
  const code = document.getElementById("input-room-code").value.trim().toUpperCase();
  if (!code) { showToast("Enter a Room Code first."); return; }
  startGame("join", code);
});
document.getElementById("btn-copy-room").addEventListener("click", () => {
  try {
    const ta = document.createElement("textarea");
    ta.value = state.roomCode; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
    showToast(`Copied room code: ${state.roomCode}`, "border-sky-400 text-sky-200");
  } catch (e) {}
});

document.getElementById("btn-hud-campfire").addEventListener("click", () => openInspector({ kind: "campfire" }));
document.getElementById("btn-cancel-build").addEventListener("click", cancelBuildMode);
document.getElementById("btn-close-insp").addEventListener("click", closeInspector);
document.getElementById("btn-open-arsenal").addEventListener("click", () => { renderArsenal(); document.getElementById("arsenal-modal").classList.remove("hidden"); });
document.getElementById("btn-close-arsenal").addEventListener("click", () => document.getElementById("arsenal-modal").classList.add("hidden"));
document.getElementById("btn-open-riddles").addEventListener("click", () => { renderRiddleJournal(); document.getElementById("riddle-modal").classList.remove("hidden"); });
document.getElementById("btn-close-riddles").addEventListener("click", () => document.getElementById("riddle-modal").classList.add("hidden"));
document.getElementById("btn-promote-hud").addEventListener("click", openClassModal);
document.getElementById("btn-close-class").addEventListener("click", () => document.getElementById("class-modal").classList.add("hidden"));
document.getElementById("btn-hud-special").addEventListener("click", performSpecialAttack);
document.getElementById("btn-eat-meat").addEventListener("click", eatMeat);
document.getElementById("btn-mobile-act").addEventListener("click", performAttack);
document.getElementById("btn-mobile-pick").addEventListener("click", performPickUp);
document.getElementById("btn-mobile-jump").addEventListener("click", performJump);
document.getElementById("btn-mobile-special").addEventListener("click", performSpecialAttack);
document.getElementById("btn-play-again").addEventListener("click", () => window.location.reload());

// Hideable Chat Box
function toggleChatBox() {
  document.getElementById("chat-box-wrap").classList.toggle("hidden");
}
document.getElementById("btn-toggle-chat").addEventListener("click", toggleChatBox);
document.getElementById("btn-hide-chat").addEventListener("click", () => document.getElementById("chat-box-wrap").classList.add("hidden"));

document.getElementById("btn-toggle-tts").addEventListener("click", (e) => { ttsEnabled = !ttsEnabled; e.target.style.opacity = ttsEnabled ? "1" : "0.45"; });
document.getElementById("btn-toggle-sfx").addEventListener("click", (e) => { sfxEnabled = !sfxEnabled; e.target.style.opacity = sfxEnabled ? "1" : "0.45"; });

document.getElementById("chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.getElementById("chat-input");
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = "";
  addChatMessage(state.player.name, msg, true);
  try { if (peerConn && peerConn.open) peerConn.send({ type: "chat", sender: state.player.name, msg }); } catch (err) {}
});

// Inspector Buttons (Campfire Upgrade, Tower Repair/Sell/Grouping)
document.getElementById("btn-insp-upgrade").addEventListener("click", () => {
  const t = state.selectedTarget;
  if (!t || t.kind !== "campfire") return;
  const cf = state.campfire;
  if (cf.level >= MAX_LEVEL) return;
  const c = getUpgradeCost("campfire", "campfire", cf.level);
  if (!canAfford(c)) return;
  spend(c);
  cf.level++;
  const ns = getCampfireStats(cf.level);
  cf.maxHp = ns.maxHp; cf.hp = ns.maxHp;
  SoundFX.upgrade();
  renderInspector(); updateHUD();
});

document.getElementById("btn-insp-repair").addEventListener("click", () => {
  const t = state.selectedTarget;
  if (!t) return;
  if (t.kind === "campfire") {
    if (!canAfford({ wood: 3 }) || state.campfire.hp >= state.campfire.maxHp) return;
    spend({ wood: 3 });
    state.campfire.hp = Math.min(state.campfire.maxHp, state.campfire.hp + 200);
    SoundFX.pickup();
  } else {
    const ids = getSelectedStructureIds();
    ids.forEach(id => {
      const st = state.structures.find(s => s.id === id);
      if (st && st.hp < st.maxHp && canAfford({ wood: 3 })) {
        spend({ wood: 3 });
        if (isAuthority()) st.hp = st.maxHp;
        else if (peerConn && peerConn.open) try { peerConn.send({ type: "struct_act", act: "repair", id }); } catch (e) {}
      }
    });
    SoundFX.pickup();
  }
  renderInspector(); updateHUD();
});

document.getElementById("btn-insp-sell").addEventListener("click", () => {
  const ids = getSelectedStructureIds();
  if (ids.length === 0) return;
  ids.forEach(id => {
    const st = state.structures.find(s => s.id === id);
    if (!st) return;
    const d = TOWER_DEFS[st.type];
    state.player.wood += Math.round(d.wood * 0.6);
    state.player.gold += Math.round(d.gold * 0.6);
    if (isAuthority()) {
      structuresGroup.remove(st.mesh);
    } else if (peerConn && peerConn.open) {
      try { peerConn.send({ type: "struct_act", act: "sell", id }); } catch (e) {}
    }
  });
  if (isAuthority()) state.structures = state.structures.filter(s => !ids.includes(s.id));
  closeInspector(); SoundFX.chop(); updateHUD();
});

document.getElementById("btn-group-nearby").addEventListener("click", () => {
  const ids = getSelectedStructureIds();
  const anchor = state.structures.find(s => s.id === ids[0]);
  if (!anchor) return;
  const near = state.structures.filter(s => Math.hypot(s.x - anchor.x, s.z - anchor.z) <= 11).map(s => s.id);
  if (near.length > 1) openInspector({ kind: "group", ids: near });
  else showToast("Place more towers within 11m to group.");
});

document.getElementById("btn-group-same").addEventListener("click", () => {
  const ids = getSelectedStructureIds();
  const anchor = state.structures.find(s => s.id === ids[0]);
  if (!anchor) return;
  const same = state.structures.filter(s => s.type === anchor.type).map(s => s.id);
  if (same.length > 1) openInspector({ kind: "group", ids: same });
  else showToast("Only 1 tower of this type placed.");
});

document.querySelectorAll("[data-save-group]").forEach(btn => {
  btn.addEventListener("click", () => {
    const slot = Number(btn.dataset.saveGroup);
    const ids = getSelectedStructureIds();
    if (ids.length === 0) return;
    state.groups[slot] = [...ids];
    updateGroupRecallButtons(); SoundFX.pickup();
    showToast(`Saved ${ids.length} tower(s) to G${slot}!`, "border-cyan-400 text-cyan-200");
  });
});

document.querySelectorAll("[data-group-slot]").forEach(btn => {
  btn.addEventListener("click", () => {
    const slot = Number(btn.dataset.groupSlot);
    const valid = (state.groups[slot] || []).filter(id => state.structures.some(s => s.id === id));
    state.groups[slot] = valid; updateGroupRecallButtons();
    if (valid.length === 0) { showToast(`Group G${slot} is empty.`); return; }
    if (valid.length === 1) openInspector({ kind: "structure", id: valid[0] });
    else openInspector({ kind: "group", ids: valid });
  });
});
