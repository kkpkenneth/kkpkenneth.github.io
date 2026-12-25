"use strict";

// Module: js/input.js
// Keyboard, mouse orbit/attack, Mage Meteor Storm targeting, and mobile touch joystick/gesture controls

// =========================================================================
// 14. INPUTS: KEYBOARD (SPACE=JUMP, Q=SPECIAL), LEFT CLICK=ATTACK, TOUCH
// =========================================================================
const keys = {};
let camYaw = 0, camPitch = 0.72, camDist = 24;
let isOrbitDragging = false, isLeftMouseDown = false, lastMouseX = 0, lastMouseY = 0;

function updateHoverFromMouse(clientX, clientY) {
  mouseNDC.x = (clientX / window.innerWidth) * 2 - 1;
  mouseNDC.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouseNDC, camera);
  raycaster.ray.intersectPlane(groundPlane, hoverWorldPos);
}

window.addEventListener("keydown", (e) => {
  if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) return;
  keys[e.code] = true;
  if (!state.started || state.ended) return;

  if (e.code === "Space") { e.preventDefault(); performJump(); }
  else if (e.code === "KeyQ") { e.preventDefault(); performSpecialAttack(); }
  else if (e.code === "KeyE") { e.preventDefault(); performPickUp(); }
  else if (e.code === "KeyB") {
    const m = document.getElementById("arsenal-modal");
    if (m.classList.contains("hidden")) { renderArsenal(); m.classList.remove("hidden"); }
    else m.classList.add("hidden");
  } else if (e.code === "KeyR") {
    const m = document.getElementById("riddle-modal");
    if (m.classList.contains("hidden")) { renderRiddleJournal(); m.classList.remove("hidden"); }
    else m.classList.add("hidden");
  } else if (e.code === "KeyF") { eatMeat(); }
  else if (e.code === "Escape") {
    cancelBuildMode(); closeInspector(); cancelMeteorTargetMode();
    document.getElementById("arsenal-modal").classList.add("hidden");
    document.getElementById("riddle-modal").classList.add("hidden");
    document.getElementById("class-modal").classList.add("hidden");
  }
});
window.addEventListener("keyup", (e) => { keys[e.code] = false; });

renderer.domElement.addEventListener("contextmenu", (e) => e.preventDefault());
renderer.domElement.addEventListener("mousedown", (e) => {
  if (!state.started || state.ended) return;
  ensureAudio();
  updateHoverFromMouse(e.clientX, e.clientY);
  if (e.button === 2) {
    if (state.meteorTargetMode) { cancelMeteorTargetMode(); return; }
    if (state.buildMode) { cancelBuildMode(); return; }
    isOrbitDragging = true; lastMouseX = e.clientX; lastMouseY = e.clientY;
    return;
  }
  if (e.button === 0) {
    if (state.meteorTargetMode) { launchMeteorStorm(hoverWorldPos.x, hoverWorldPos.z); return; }
    if (state.buildMode) { tryPlaceStructure(hoverWorldPos.x, hoverWorldPos.z, state.buildMode); return; }
    if (Math.hypot(hoverWorldPos.x, hoverWorldPos.z) < 2.6) { openInspector({ kind: "campfire" }); return; }
    const clicked = state.structures.find(s => Math.hypot(s.x - hoverWorldPos.x, s.z - hoverWorldPos.z) < 2.1);
    if (clicked) {
      if (e.shiftKey) toggleStructureInGroupSelection(clicked.id);
      else openInspector({ kind: "structure", id: clicked.id });
      return;
    }
    isLeftMouseDown = true;
    performAttack();
  }
});

window.addEventListener("mousemove", (e) => {
  if (isOrbitDragging) {
    camYaw -= (e.clientX - lastMouseX) * 0.007;
    camPitch = Math.max(0.32, Math.min(1.25, camPitch + (e.clientY - lastMouseY) * 0.006));
    lastMouseX = e.clientX; lastMouseY = e.clientY;
  }
  if (state.started) updateHoverFromMouse(e.clientX, e.clientY);
});
window.addEventListener("mouseup", () => { isOrbitDragging = false; isLeftMouseDown = false; });
renderer.domElement.addEventListener("wheel", (e) => {
  camDist = Math.max(14, Math.min(46, camDist + e.deltaY * 0.015));
}, { passive: true });

// Touch Virtual Joystick & Clean Mobile Mode
const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
const joyVec = { x: 0, z: 0 };
let joyTouchId = null;

if (isTouchDevice) {
  document.body.classList.add("touch-mode");
  document.getElementById("mobile-joystick").classList.remove("hidden");
  document.getElementById("mobile-action-btns").classList.remove("hidden");
  document.getElementById("chat-box-wrap").classList.add("hidden"); // Start hidden on mobile for clean screen
}

const joyEl = document.getElementById("mobile-joystick");
const joyKnob = document.getElementById("joystick-knob");

function updateJoystick(t) {
  const rect = joyEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const maxR = rect.width * 0.36;
  let dx = t.clientX - cx, dy = t.clientY - cy;
  const d = Math.hypot(dx, dy);
  if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyVec.x = dx / maxR; joyVec.z = dy / maxR;
}

joyEl.addEventListener("touchstart", (e) => {
  e.preventDefault(); ensureAudio();
  if (joyTouchId === null && e.changedTouches.length > 0) {
    joyTouchId = e.changedTouches[0].identifier;
    updateJoystick(e.changedTouches[0]);
  }
}, { passive: false });
joyEl.addEventListener("touchmove", (e) => {
  e.preventDefault();
  for (const t of e.changedTouches) if (t.identifier === joyTouchId) { updateJoystick(t); break; }
}, { passive: false });
function endJoy(e) {
  for (const t of e.changedTouches) if (t.identifier === joyTouchId) {
    joyTouchId = null; joyVec.x = 0; joyVec.z = 0;
    joyKnob.style.transform = "translate(0px, 0px)";
    break;
  }
}
joyEl.addEventListener("touchend", endJoy);
joyEl.addEventListener("touchcancel", endJoy);

let canvasTouchId = null, tStartX = 0, tStartY = 0, tLastX = 0, tLastY = 0, tMoved = false;
renderer.domElement.addEventListener("touchstart", (e) => {
  if (!state.started || state.ended) return;
  ensureAudio();
  if (canvasTouchId === null && e.changedTouches.length > 0) {
    const t = e.changedTouches[0];
    canvasTouchId = t.identifier;
    tStartX = tLastX = t.clientX; tStartY = tLastY = t.clientY; tMoved = false;
    updateHoverFromMouse(t.clientX, t.clientY);
  }
}, { passive: true });
renderer.domElement.addEventListener("touchmove", (e) => {
  if (!state.started || state.ended) return;
  for (const t of e.changedTouches) {
    if (t.identifier === canvasTouchId) {
      const dx = t.clientX - tLastX, dy = t.clientY - tLastY;
      if (Math.hypot(t.clientX - tStartX, t.clientY - tStartY) > 10) tMoved = true;
      if (tMoved) {
        camYaw -= dx * 0.008;
        camPitch = Math.max(0.32, Math.min(1.25, camPitch + dy * 0.007));
      }
      tLastX = t.clientX; tLastY = t.clientY;
      updateHoverFromMouse(t.clientX, t.clientY);
      break;
    }
  }
}, { passive: true });
renderer.domElement.addEventListener("touchend", (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === canvasTouchId) {
      canvasTouchId = null;
      if (!tMoved && state.started && !state.ended) {
        updateHoverFromMouse(t.clientX, t.clientY);
        if (state.meteorTargetMode) launchMeteorStorm(hoverWorldPos.x, hoverWorldPos.z);
        else if (state.buildMode) tryPlaceStructure(hoverWorldPos.x, hoverWorldPos.z, state.buildMode);
        else if (Math.hypot(hoverWorldPos.x, hoverWorldPos.z) < 2.8) openInspector({ kind: "campfire" });
        else {
          const c = state.structures.find(s => Math.hypot(s.x - hoverWorldPos.x, s.z - hoverWorldPos.z) < 2.4);
          if (c) openInspector({ kind: "structure", id: c.id });
        }
      }
      break;
    }
  }
});