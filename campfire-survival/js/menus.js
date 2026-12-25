"use strict";

// Module: js/menus.js
// Build dock (hover-only names & wave unlocks), Riddle journal, Arsenal modal (with specific missing-resource TTS on craft), and Lobby customization

function renderBuildDock() {
  const dock = document.getElementById("build-dock");
  dock.innerHTML = "";
  TOWER_ORDER.forEach((key) => {
    const d = TOWER_DEFS[key];
    const reqWave = d.unlockWave || 1;
    const locked = state.wave < reqWave;
    const active = state.buildMode === key && !locked;
    const btn = document.createElement("button");
    btn.title = locked ? `${d.name} (Unlocks at Wave ${reqWave})` : `${d.name} — ${d.desc}`;
    btn.disabled = locked;
    btn.className = `group relative hud-btn shrink-0 px-2 py-1.5 rounded-xl border flex flex-col items-center justify-center gap-0.5 min-w-[48px] ${
      locked
        ? "bg-slate-950/70 border-slate-800/80 opacity-50 cursor-not-allowed"
        : active
        ? "bg-emerald-500/25 border-emerald-400 shadow-lg"
        : "bg-slate-900/80 border-slate-700/70 hover:border-slate-500"
    }`;
    btn.innerHTML = `
      <span class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-slate-950/95 border border-slate-600 text-[10px] font-bold text-white shadow-lg z-50">
        ${d.name}${locked ? ` (W${reqWave})` : ""}
      </span>
      ${getTowerSVG(key, 18)}
      <span class="text-[8px] font-mono ${locked ? "text-slate-400" : "text-amber-300"} leading-none">
        ${locked ? `W${reqWave}` : `${d.wood}W/${d.gold}G`}
      </span>
    `;
    btn.addEventListener("click", () => {
      if (locked) {
        showToast(`${d.name} unlocks at Wave ${reqWave}!`, "border-amber-400 text-amber-200");
        return;
      }
      if (state.buildMode === key) cancelBuildMode();
      else setBuildMode(key);
    });
    dock.appendChild(btn);
  });
}

function renderRiddleJournal() {
  const grid = document.getElementById("riddle-grid");
  grid.innerHTML = "";
  const unlocked = state.riddlesUnlocked || [];
  BIOMES.forEach((b, idx) => {
    const hasGem = state.gems[idx];
    const hasKey = state.keys[idx];
    const hasRiddle = !!unlocked[idx] || hasKey || hasGem;
    const riddleText = (state.keyRiddles && state.keyRiddles[idx]) || b.riddle;
    const status = hasGem
      ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 text-[10px] font-bold">Collected</span>`
      : hasKey
      ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-300 text-[10px] font-bold">Key Found!</span>`
      : hasRiddle
      ? `<span class="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold">Riddle Revealed</span>`
      : `<span class="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold">Locked</span>`;
    const card = document.createElement("div");
    card.className = "rounded-2xl p-3 bg-slate-900/85 border border-slate-700/80 space-y-1.5";
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full" style="background:${b.hex}"></span>
          <span class="text-xs font-extrabold text-white">${b.name}</span>
        </div>
        ${status}
      </div>
      <p class="text-[11px] ${hasRiddle ? "text-slate-300 italic" : "text-slate-500"} leading-snug">
        ${hasRiddle ? `"${riddleText}"` : "Inspect this biome's locked Gem Shrine (press E) to reveal its riddle."}
      </p>
    `;
    grid.appendChild(card);
  });
}

function renderArsenal() {
  const grid = document.getElementById("arsenal-grid");
  grid.innerHTML = "";
  WEAPON_ORDER.forEach(key => {
    const d = WEAPON_DEFS[key];
    const reqLv = d.unlockLevel || 1;
    const owned = !!state.player.weapons[key];
    const levelLocked = !owned && state.player.level < reqLv;
    const equipped = state.player.weapon === key;
    const stats = getWeaponStats(key);
    const ok = canAfford(d);
    const card = document.createElement("div");
    card.className = `rounded-2xl p-3 border flex flex-col justify-between gap-2 ${
      levelLocked
        ? "bg-slate-950/70 border-slate-800/80 opacity-65"
        : equipped
        ? "bg-indigo-950/60 border-indigo-400"
        : "bg-slate-900/80 border-slate-700/70"
    }`;
    let btnHtml = "";
    if (owned) {
      btnHtml = `<button data-wact="equip" data-wkey="${key}" class="hud-btn w-full py-1.5 rounded-xl ${equipped ? "bg-emerald-600 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200"} font-bold text-xs">${equipped ? "Equipped" : "Equip"}</button>`;
    } else if (levelLocked) {
      btnHtml = `<button disabled class="hud-btn w-full py-1.5 rounded-xl bg-slate-800 text-slate-400 font-bold text-xs">Lv.${reqLv} or Find in Chest</button>`;
    } else {
      btnHtml = `<button data-wact="craft" data-wkey="${key}" class="hud-btn w-full py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs ${ok ? "" : "opacity-55"}">Craft (${d.wood}W · ${d.stone || 0}S · ${d.meat}M · ${d.gold}G)</button>`;
    }
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-1">
          <span class="text-xs font-extrabold text-white">${d.name}</span>
          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 ${owned ? "text-emerald-300" : levelLocked ? "text-rose-300" : "text-amber-300"}">${owned ? "Owned" : levelLocked ? `Lv.${reqLv} / Chest` : "Craftable"}</span>
        </div>
        <p class="text-[10px] text-slate-400 mt-1 leading-snug">${d.desc}</p>
        <div class="flex gap-3 text-[10px] font-mono text-slate-300 mt-1.5">
          <span>DMG: <b class="text-white">${stats.dmg}</b></span>
          <span>RNG: <b class="text-sky-300">${stats.range.toFixed(1)}</b></span>
        </div>
      </div>
      ${btnHtml}
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-wact]").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.wact, key = btn.dataset.wkey;
      if (act === "craft") {
        const d = WEAPON_DEFS[key];
        if (state.player.level < (d.unlockLevel || 1)) return;
        if (!canAfford(d)) { notifyMissingResources(d); return; }
        spend(d); state.player.weapons[key] = 1; state.player.weapon = key;
        rebuildPlayerMesh(); SoundFX.upgrade();
        showToast(`Crafted ${d.name}!`, "border-amber-400 text-amber-200");
      } else if (act === "equip") {
        state.player.weapon = key; rebuildPlayerMesh(); SoundFX.pickup();
      }
      renderArsenal(); updateHUD();
    });
  });
}

function initLobbyCustomization() {
  const outfitEl = document.getElementById("custom-outfit-swatches");
  OUTFIT_COLORS.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "w-6 h-6 rounded-full border-2 transition-transform";
    b.style.backgroundColor = c.hex;
    const refresh = () => {
      outfitEl.querySelectorAll("button").forEach((el, i) => {
        el.style.borderColor = OUTFIT_COLORS[i].num === state.player.custom.outfit ? "#ffffff" : "rgba(255,255,255,0.2)";
        el.style.transform = OUTFIT_COLORS[i].num === state.player.custom.outfit ? "scale(1.18)" : "scale(1)";
      });
    };
    b.addEventListener("click", () => { state.player.custom.outfit = c.num; rebuildPlayerMesh(); refresh(); });
    outfitEl.appendChild(b); refresh();
  });

  const skinEl = document.getElementById("custom-skin-swatches");
  SKIN_TONES.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "w-6 h-6 rounded-full border-2 transition-transform";
    b.style.backgroundColor = c.hex;
    const refresh = () => {
      skinEl.querySelectorAll("button").forEach((el, i) => {
        el.style.borderColor = SKIN_TONES[i].num === state.player.custom.skin ? "#ffffff" : "rgba(255,255,255,0.2)";
        el.style.transform = SKIN_TONES[i].num === state.player.custom.skin ? "scale(1.18)" : "scale(1)";
      });
    };
    b.addEventListener("click", () => { state.player.custom.skin = c.num; rebuildPlayerMesh(); refresh(); });
    skinEl.appendChild(b); refresh();
  });

  const hatEl = document.getElementById("custom-hat-btns");
  HAT_OPTIONS.forEach(h => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = h.label;
    const refresh = () => {
      hatEl.querySelectorAll("button").forEach((el, i) => {
        const active = HAT_OPTIONS[i].id === state.player.custom.hat;
        el.className = `py-1 px-1.5 rounded-lg text-[10px] font-bold border ${active ? "bg-amber-500 text-slate-950 border-amber-300" : "bg-slate-950/70 text-slate-300 border-slate-700"}`;
      });
    };
    b.addEventListener("click", () => { state.player.custom.hat = h.id; rebuildPlayerMesh(); refresh(); });
    hatEl.appendChild(b); refresh();
  });

  const backEl = document.getElementById("custom-back-btns");
  BACK_OPTIONS.forEach(bk => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = bk.label;
    const refresh = () => {
      backEl.querySelectorAll("button").forEach((el, i) => {
        const active = BACK_OPTIONS[i].id === state.player.custom.back;
        el.className = `py-1 px-1.5 rounded-lg text-[10px] font-bold border ${active ? "bg-sky-500 text-slate-950 border-sky-300" : "bg-slate-950/70 text-slate-300 border-slate-700"}`;
      });
    };
    b.addEventListener("click", () => { state.player.custom.back = bk.id; rebuildPlayerMesh(); refresh(); });
    backEl.appendChild(b); refresh();
  });
}