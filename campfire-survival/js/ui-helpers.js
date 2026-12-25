"use strict";

// Module: js/ui-helpers.js
// Toast notifications, TTS chat log, and vector SVG tower icons

// =========================================================================
// 5. UI HELPERS (Toast, Chat, Vector Tower Icons)
// =========================================================================
function showToast(msg, extraClass = "border-slate-600 text-slate-100") {
  const wrap = document.getElementById("toast-container");
  if (!wrap) return;
  const el = document.createElement("div");
  el.className = `glass-strong rounded-xl px-3.5 py-1.5 text-xs font-bold shadow-xl border text-center ${extraClass}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.25s"; }, 2600);
  setTimeout(() => { el.remove(); }, 2900);
}

function addChatMessage(sender, msg, speak = false) {
  const log = document.getElementById("chat-log");
  if (log) {
    const row = document.createElement("div");
    const s = document.createElement("span");
    s.className = "font-bold text-amber-300 mr-1";
    s.textContent = sender + ":";
    const m = document.createElement("span");
    m.textContent = msg;
    row.appendChild(s);
    row.appendChild(m);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }
  if (speak) speakTTS(`${sender} says ${msg}`);
}

function getTowerSVG(type, size = 18) {
  const color = TOWER_DEFS[type]?.hex || "#fff";
  switch (type) {
    case "red_box":     return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>`;
    case "orange_cyl":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/></svg>`;
    case "green_cone":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><polygon points="12,3 21,20 3,20"/></svg>`;
    case "yellow_pyr":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><polygon points="12,3 22,19 12,22 2,19"/></svg>`;
    case "cyan_torus":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="4"><circle cx="12" cy="12" r="7"/></svg>`;
    case "pink_prism":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><polygon points="12,2 21,9 18,21 6,21 3,9"/></svg>`;
    case "purple_sph":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><circle cx="12" cy="12" r="9"/></svg>`;
    case "white_cross": return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>`;
    case "blue_octa":   return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><polygon points="12,2 21,12 12,22 3,12"/></svg>`;
    case "lime_star":   return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><polygon points="12,2 15,9 22,9.5 16.5,14 18.2,21 12,17.2 5.8,21 7.5,14 2,9.5 9,9"/></svg>`;
    default:            return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><circle cx="12" cy="12" r="8"/></svg>`;
  }
}
