"use strict";

// Module: js/menus.js
// Build dock, Riddle journal, Arsenal modal, and Lobby character customization

// =========================================================================
// 12. BUILD DOCK, ARSENAL, RIDDLE JOURNAL & LOBBY CUSTOMIZATION
// =========================================================================
function renderBuildDock() {
  const dock = document.getElementById("build-dock");
  dock.innerHTML = "";
  TOWER_ORDER.forEach((key) => {
    const d = TOWER_DEFS[key];
    const active = state.buildMode === key;
    const btn = document.createElement("button");
    btn.className = `hud-btn shrink-0 px-2 py-1.5 rounded-xl border flex flex-col items-center gap-0.5 min-w-[52px] ${
      active ? "bg-emerald-500/25 border-emerald-400 shadow-lg" : "bg-slate-900/80 border-slate-700/70 hover:border-slate-500"
    }`;
    btn.innerHTML = `
      ${getTowerSVG(key, 16)}
      <span class="text-[9px] font-bold text-white leading-none">${d.short}</span>
      <span class="text-[8px] font-mono text-amber-300 leading-none">${d.wood}W/${d.gold}G</span>
    `;
    btn.addEventListener("click", () => {
      if (state.buildMode === key) cancelBuildMode();
      else setBuildMode(key);
    });
    dock.appendChild(btn);
  });
}

function renderRiddleJournal() {
  const grid = document.getElementById("riddle-grid");
  grid.innerHTML = "";
  BIOMES.forEach((b, idx) => {
    const hasGem = state.gems[idx];
    const hasKey = state.keys[idx];
    const status = hasGem
      ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 text-[10px] font-bold">Collected</span>`
      : hasKey
      ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-300 text-[10px] font-bold">Key Found!</span>`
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
      <p class="text-[11px] text-slate-300 italic leading-snug">"${b.riddle}"</p>
    `;
    grid.appendChild(card);
  });
}

function renderArsenal() {
  const grid = document.getElementById("arsenal-grid");
  grid.innerHTML = "";
  WEAPON_ORDER.forEach(key => {
    const d = WEAPON_DEFS[key];
    const lv = state.player.weapons[key] || 0;
    const equipped = state.player.weapon === key;
    const stats = getWeaponStats(key, Math.max(1, lv));
    const card = document.createElement("div");
    card.className = `rounded-2xl p-3 border flex flex-col justify-between gap-2 ${
      equipped ? "bg-indigo-950/60 border-indigo-400" : "bg-slate-900/80 border-slate-700/70"
    }`;
    let btnHtml = "";
    if (lv === 0) {
      const ok = canAfford(d);
      btnHtml = `<button data-wact="craft" data-wkey="${key}" ${ok ? "" : "disabled"} class="hud-btn w-full py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs">Craft (${d.wood}W · ${d.meat}M · ${d.gold}G)</button>`;
    } else {
      const upCost = getUpgradeCost("weapon", key, lv);
      const canUp = lv < MAX_LEVEL && canAfford(upCost);
      btnHtml = `
        <div class="flex gap-1.5">
          <button data-wact="equip" data-wkey="${key}" class="hud-btn flex-1 py-1.5 rounded-xl ${equipped ? "bg-emerald-600 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200"} font-bold text-[11px]">${equipped ? "Equipped" : "Equip"}</button>
          <button data-wact="upgrade" data-wkey="${key}" ${canUp ? "" : "disabled"} class="hud-btn flex-1 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-[11px]">${lv >= MAX_LEVEL ? "MAX" : `Up (${upCost.wood}W/${upCost.gold}G)`}</button>
        </div>
      `;
    }
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-1">
          <span class="text-xs font-extrabold text-white">${d.name}</span>
          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">${lv > 0 ? (lv === MAX_LEVEL ? "Lv.7 MAX" : `Lv.${lv}`) : "Locked"}</span>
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
        if (!canAfford(d)) return;
        spend(d); state.player.weapons[key] = 1; state.player.weapon = key;
        rebuildPlayerMesh(); SoundFX.upgrade();
        showToast(`Crafted ${d.name}!`, "border-amber-400 text-amber-200");
      } else if (act === "equip") {
        state.player.weapon = key; rebuildPlayerMesh(); SoundFX.pickup();
      } else if (act === "upgrade") {
        const lv = state.player.weapons[key] || 1;
        if (lv >= MAX_LEVEL) return;
        const c = getUpgradeCost("weapon", key, lv);
        if (!canAfford(c)) return;
        spend(c); state.player.weapons[key] = lv + 1;
        SoundFX.upgrade();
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
