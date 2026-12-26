"use strict";

// Module: js/input.js
// Keyboard, mouse, camera orbit/zoom, ground raycasting, tower placement, and true multi-touch mobile controls

const keys = {};
const joyVec = { x: 0, z: 0 };

let camYaw = 0;
let camPitch = 0.72;
let camDist = 20;
let isLeftMouseDown = false;
let isRightMouseDown = false;
let lastMouseX = 0;
let lastMouseY = 0;

const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

function isTypingInField(e) {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !!(e.target && e.target.isContentEditable);
}

function isGameplayActive() {
  return state.started && !state.paused && !state.ended;
}

function updateHoverWorldPos(clientX, clientY) {
  if (typeof camera === "undefined") return;
  _ndc.x = (clientX / window.innerWidth) * 2 - 1;
  _ndc.y = -(clientY / window.innerHeight) * 2 + 1;
  _raycaster.setFromCamera(_ndc, camera);
  _raycaster.ray.intersectPlane(_groundPlane, hoverWorldPos);
}

function handleJumpAction() {
  if (!isGameplayActive() || state.player.dead) return;
  if (typeof performJump === "function") {
    performJump();
    return;
  }
  if (state.player.y <= 0.01) {
    state.player.vy = 11.5;
    if (typeof SoundFX !== "undefined" && SoundFX.jump) SoundFX.jump();
  }
}

function handlePickUpAction() {
  if (!isGameplayActive() || state.player.dead) return;
  if (typeof performPickUp === "function") performPickUp();
  else if (typeof tryInteract === "function") tryInteract();
  else if (typeof interactNearby === "function") interactNearby();
}

function handleSpecialAction() {
  if (!isGameplayActive() || state.player.dead) return;
  if (typeof triggerClassSpecial === "function") triggerClassSpecial();
  else if (typeof useClassSpecial === "function") useClassSpecial();
}

function handleEatAction() {
  if (!isGameplayActive() || state.player.dead) return;
  if (typeof eatMeat === "function") {
    eatMeat();
    return;
  }
  const p = state.player;
  if (p.meat > 0 && p.hp < p.maxHp) {
    p.meat--;
    p.hp = Math.min(p.maxHp, p.hp + 75);
    if (typeof SoundFX !== "undefined" && SoundFX.pickup) SoundFX.pickup();
    if (typeof updateHUD === "function") updateHUD();
  }
}

function tryInspectAtWorldPos(x, z) {
  if (Math.hypot(x, z) <= 2.4) {
    if (typeof openInspector === "function") {
      openInspector({ kind: "campfire" });
      return true;
    }
  }
  for (const st of state.structures) {
    if (Math.hypot(st.x - x, st.z - z) <= 1.7) {
      if (typeof openInspector === "function") {
        openInspector({ kind: "structure", id: st.id });
        return true;
      }
    }
  }
  return false;
}

// =========================================================================
// KEYBOARD CONTROLS
// =========================================================================
window.addEventListener("keydown", e => {
  if (isTypingInField(e)) return;
  keys[e.code] = true;

  if (!state.started || state.ended) return;

  if (e.code === "Escape") {
    if (state.buildMode && typeof cancelBuildMode === "function") cancelBuildMode();
    if (state.meteorTargetMode && typeof cancelMeteorTargetMode === "function") cancelMeteorTargetMode();
    if (typeof closeInspector === "function") closeInspector();
    document.getElementById("arsenal-modal")?.classList.add("hidden");
    document.getElementById("riddle-modal")?.classList.add("hidden");
    document.getElementById("class-modal")?.classList.add("hidden");
    return;
  }

  if (state.paused) return;

  if (e.code === "Space") {
    e.preventDefault();
    handleJumpAction();
  } else if (e.code === "KeyE") {
    handlePickUpAction();
  } else if (e.code === "KeyQ") {
    handleSpecialAction();
  } else if (e.code === "KeyF") {
    handleEatAction();
  } else if (e.code === "KeyB") {
    if (typeof toggleArsenalModal === "function") toggleArsenalModal();
    else document.getElementById("btn-open-arsenal")?.click();
  } else if (e.code === "KeyR") {
    if (typeof toggleRiddleModal === "function") toggleRiddleModal();
    else document.getElementById("btn-open-riddles")?.click();
  }
});

window.addEventListener("keyup", e => {
  keys[e.code] = false;
});

window.addEventListener("blur", () => {
  for (const k in keys) keys[k] = false;
  isLeftMouseDown = false;
  isRightMouseDown = false;
  joyVec.x = 0;
  joyVec.z = 0;
});

// =========================================================================
// MOUSE & CAMERA CONTROLS (3D CANVAS)
// =========================================================================
(function initMouseControls() {
  const container = document.getElementById("canvas-container") || window;

  container.addEventListener("contextmenu", e => e.preventDefault());

  container.addEventListener("mousedown", e => {
    if (!isGameplayActive()) return;
    if (typeof ensureAudio === "function") ensureAudio();
    updateHoverWorldPos(e.clientX, e.clientY);

    if (e.button === 2) {
      isRightMouseDown = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      return;
    }

    if (e.button === 0) {
      if (state.meteorTargetMode) {
        if (typeof launchMeteorStormAt === "function") launchMeteorStormAt(hoverWorldPos.x, hoverWorldPos.z);
        else if (typeof confirmMeteorTarget === "function") confirmMeteorTarget(hoverWorldPos.x, hoverWorldPos.z);
        return;
      }

      if (state.buildMode) {
        if (typeof tryPlaceStructure === "function") {
          tryPlaceStructure(hoverWorldPos.x, hoverWorldPos.z, state.buildMode);
        }
        return;
      }

      if (tryInspectAtWorldPos(hoverWorldPos.x, hoverWorldPos.z)) return;

      isLeftMouseDown = true;
      if (typeof performAttack === "function") performAttack();
    }
  });

  window.addEventListener("mousemove", e => {
    if (!state.started) return;
    updateHoverWorldPos(e.clientX, e.clientY);

    if (isRightMouseDown) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      camYaw -= dx * 0.007;
      camPitch = Math.max(0.28, Math.min(1.35, camPitch + dy * 0.006));
    }
  });

  window.addEventListener("mouseup", e => {
    if (e.button === 0) isLeftMouseDown = false;
    if (e.button === 2) isRightMouseDown = false;
  });

  container.addEventListener("wheel", e => {
    if (!state.started) return;
    camDist = Math.max(10, Math.min(38, camDist + e.deltaY * 0.015));
  }, { passive: true });
})();

// =========================================================================
// MULTI-TOUCH MOBILE CONTROLS (JOYSTICK + CAMERA DRAG + ACTION BUTTONS)
// =========================================================================
(function initMultiTouchControls() {
  const joyEl = document.getElementById("mobile-joystick");
  const knobEl = document.getElementById("joystick-knob");
  const canvasEl = document.getElementById("canvas-container");
  const actionCluster = document.getElementById("mobile-action-btns");
  const atkBtn = document.getElementById("btn-mobile-act");
  const jumpBtn = document.getElementById("btn-mobile-jump");
  const pickBtn = document.getElementById("btn-mobile-pick");
  const specialBtn = document.getElementById("btn-mobile-special");

  // Disable browser pinch-zoom/scroll gestures on game controls so 2+ fingers work simultaneously
  [canvasEl, joyEl, actionCluster, atkBtn, jumpBtn, pickBtn, specialBtn].forEach(el => {
    if (el) {
      el.style.touchAction = "none";
      el.style.userSelect = "none";
      el.style.webkitUserSelect = "none";
    }
  });

  let joyTouchId = null;
  let joyCenter = { x: 0, y: 0 };
  const maxDist = 36;

  let camTouchId = null;
  let camLastX = 0;
  let camLastY = 0;

  let atkTouchId = null;

  function updateJoyFromTouch(t) {
    const dx = t.clientX - joyCenter.x;
    const dy = t.clientY - joyCenter.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(maxDist, dist);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;

    if (knobEl) knobEl.style.transform = `translate(${kx}px, ${ky}px)`;
    joyVec.x = kx / maxDist;
    joyVec.z = ky / maxDist;
  }

  function resetJoy() {
    joyTouchId = null;
    joyVec.x = 0;
    joyVec.z = 0;
    if (knobEl) knobEl.style.transform = "translate(0px, 0px)";
  }

  // 1. Virtual Joystick (tracks its own finger ID independently)
  if (joyEl) {
    joyEl.addEventListener("touchstart", e => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof ensureAudio === "function") ensureAudio();
      if (joyTouchId !== null) return;
      const t = e.changedTouches[0];
      if (!t) return;
      joyTouchId = t.identifier;
      const rect = joyEl.getBoundingClientRect();
      joyCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      updateJoyFromTouch(t);
    }, { passive: false });
  }

  // 2. Canvas Touch (camera orbit drag + tap to place tower / inspect)
  if (canvasEl) {
    canvasEl.addEventListener("touchstart", e => {
      if (!isGameplayActive()) return;
      if (typeof ensureAudio === "function") ensureAudio();
      for (const t of e.changedTouches) {
        if (t.identifier === joyTouchId || t.identifier === atkTouchId) continue;
        updateHoverWorldPos(t.clientX, t.clientY);

        if (state.meteorTargetMode) {
          if (typeof launchMeteorStormAt === "function") launchMeteorStormAt(hoverWorldPos.x, hoverWorldPos.z);
          else if (typeof confirmMeteorTarget === "function") confirmMeteorTarget(hoverWorldPos.x, hoverWorldPos.z);
          return;
        }
        if (state.buildMode) {
          if (typeof tryPlaceStructure === "function") {
            tryPlaceStructure(hoverWorldPos.x, hoverWorldPos.z, state.buildMode);
          }
          return;
        }

        if (tryInspectAtWorldPos(hoverWorldPos.x, hoverWorldPos.z)) return;

        if (camTouchId === null) {
          camTouchId = t.identifier;
          camLastX = t.clientX;
          camLastY = t.clientY;
        }
      }
    }, { passive: true });
  }

  // 3. Global Touch Move & End (each finger tracked strictly by touch.identifier)
  window.addEventListener("touchmove", e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        e.preventDefault();
        updateJoyFromTouch(t);
      } else if (t.identifier === camTouchId) {
        e.preventDefault();
        const dx = t.clientX - camLastX;
        const dy = t.clientY - camLastY;
        camLastX = t.clientX;
        camLastY = t.clientY;
        camYaw -= dx * 0.008;
        camPitch = Math.max(0.28, Math.min(1.35, camPitch + dy * 0.006));
      }
    }
  }, { passive: false });

  const handleTouchEnd = e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        resetJoy();
      }
      if (t.identifier === camTouchId) {
        camTouchId = null;
      }
      if (t.identifier === atkTouchId) {
        atkTouchId = null;
        isLeftMouseDown = false;
      }
    }
  };
  window.addEventListener("touchend", handleTouchEnd, { passive: false });
  window.addEventListener("touchcancel", handleTouchEnd, { passive: false });

  // 4. Multi-Touch ATK Button (tap or hold while moving)
  if (atkBtn) {
    atkBtn.addEventListener("touchstart", e => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof ensureAudio === "function") ensureAudio();
      if (!isGameplayActive()) return;
      for (const t of e.changedTouches) {
        if (t.identifier === joyTouchId) continue;
        atkTouchId = t.identifier;
        break;
      }
      isLeftMouseDown = true;
      if (typeof performAttack === "function") performAttack();
    }, { passive: false });
  }

  // 5. Multi-Touch JUMP, PICK, and Q Special Buttons (work while holding joystick)
  const bindTapBtn = (el, fn) => {
    if (!el) return;
    el.addEventListener("touchstart", e => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof ensureAudio === "function") ensureAudio();
      fn();
    }, { passive: false });
  };

  bindTapBtn(jumpBtn, handleJumpAction);
  bindTapBtn(pickBtn, handlePickUpAction);
  bindTapBtn(specialBtn, handleSpecialAction);
})();