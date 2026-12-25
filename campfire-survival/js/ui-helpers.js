"use strict";

// Module: js/ui-helpers.js
// Semi-transparent helper toasts, camera-tracking floating damage/resource numbers, SVG tower icons, and TTS chat log

const activeFloatNumbers = [];

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg, tone = "border-amber-400/50 text-amber-100") {
  const box = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `px-3.5 py-2 rounded-2xl bg-slate-950/35 backdrop-blur-sm border text-xs font-bold shadow-lg ${tone}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.35s"; }, 2600);
  setTimeout(() => el.remove(), 3000);
}

function showDamageNumber(x, y, z, text, color = "#ffffff") {
  const v = new THREE.Vector3(x, y, z).project(camera);
  if (v.z > 1) return;
  const el = document.createElement("div");
  el.className = "dmg-float";
  el.style.left = `${(v.x * 0.5 + 0.5) * window.innerWidth}px`;
  el.style.top = `${(-v.y * 0.5 + 0.5) * window.innerHeight}px`;
  el.style.color = color;
  el.style.textShadow = "0 1px 4px rgba(2, 6, 23, 0.85)";
  el.textContent = text;
  document.getElementById("overlay-layer").appendChild(el);

  activeFloatNumbers.push({ el, x, y, z, expiresAt: performance.now() + 820 });
}

function updateFloatingNumbers() {
  const now = performance.now();
  const vec = new THREE.Vector3();
  for (let i = activeFloatNumbers.length - 1; i >= 0; i--) {
    const item = activeFloatNumbers[i];
    if (now >= item.expiresAt) {
      item.el.remove();
      activeFloatNumbers.splice(i, 1);
      continue;
    }
    vec.set(item.x, item.y, item.z).project(camera);
    if (vec.z > 1) {
      item.el.style.display = "none";
    } else {
      item.el.style.display = "";
      item.el.style.left = `${(vec.x * 0.5 + 0.5) * window.innerWidth}px`;
      item.el.style.top = `${(-vec.y * 0.5 + 0.5) * window.innerHeight}px`;
    }
  }
}

function getTowerSVG(type, size = 20) {
  const d = TOWER_DEFS[type];
  const c = d.hex;
  switch (type) {
    case "red_box":     return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" fill="${c}"/></svg>`;
    case "orange_cyl":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" fill="${c}"/><rect x="5" y="6" width="14" height="12" fill="${c}"/><ellipse cx="12" cy="18" rx="7" ry="3" fill="${c}"/></svg>`;
    case "green_cone":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon points="12,3 21,19 3,19" fill="${c}"/></svg>`;
    case "yellow_pyr":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon points="12,3 21,18 12,21 3,18" fill="${c}"/></svg>`;
    case "cyan_torus":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="${c}" stroke-width="4.5"/></svg>`;
    case "pink_prism":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon points="12,3 21,9 17,20 7,20 3,9" fill="${c}"/></svg>`;
    case "purple_sph":  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="${c}"/></svg>`;
    case "white_cross": return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="18" rx="1.5" fill="${c}"/><rect x="3" y="9" width="18" height="6" rx="1.5" fill="${c}"/></svg>`;
    case "blue_octa":   return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon points="12,2 21,12 12,22 3,12" fill="${c}"/></svg>`;
    case "lime_star":   return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6" fill="${c}"/></svg>`;
    default:            return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" fill="${c}"/></svg>`;
  }
}

function addChatMessage(sender, msg, speak = false) {
  const log = document.getElementById("chat-log");
  const row = document.createElement("div");
  row.innerHTML = `<span class="font-bold text-amber-300">${escapeHTML(sender)}:</span> <span class="text-slate-100">${escapeHTML(msg)}</span>`;
  log.appendChild(row);
  log.scrollTop = log.scrollHeight;
  if (speak) speakTTS(`${sender} says: ${msg}`);
}