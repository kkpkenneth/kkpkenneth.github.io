/********************************************************************
 * input.js
 * Keyboard bindings, circular touch joystick, action buttons,
 * and mobile landscape fullscreen helper (rarely needs changes)
 ********************************************************************/

const InputManager = (() => {
  const keys = { up: false, down: false, left: false, right: false };

  const keyMap = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right'
  };

  function enterMobileFullscreen(appRoot) {
    const isPhone = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900;
    if (!isPhone || !appRoot) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsEl) {
      const req = appRoot.requestFullscreen || appRoot.webkitRequestFullscreen;
      if (req) {
        Promise.resolve(req.call(appRoot))
          .then(() => {
            if (screen.orientation && screen.orientation.lock) {
              return screen.orientation.lock('landscape').catch(() => {});
            }
          })
          .catch(() => {});
      }
    }
  }

  function init({ onBomb, onAction, onDetonate }) {
    window.addEventListener('keydown', (e) => {
      if (keyMap[e.code]) {
        e.preventDefault();
        keys[keyMap[e.code]] = true;
      } else if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        onBomb();
      } else if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        e.preventDefault();
        onAction();
      } else if (e.code === 'KeyQ' || e.code === 'KeyX') {
        e.preventDefault();
        onDetonate();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (keyMap[e.code]) keys[keyMap[e.code]] = false;
    });

    // Circular Joystick Touch Controls
    const joystick = document.getElementById('touch-joystick');
    const joystickKnob = document.getElementById('joystick-knob');

    if (joystick && joystickKnob) {
      let joyPointerId = null;
      const maxRadius = 34;
      const deadzone = 10;

      const resetJoystick = () => {
        joyPointerId = null;
        joystickKnob.style.transform = 'translate(0px, 0px)';
        keys.up = false;
        keys.down = false;
        keys.left = false;
        keys.right = false;
      };

      const updateJoystick = (clientX, clientY) => {
        const rect = joystick.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);

        if (dist > maxRadius) {
          dx = (dx / dist) * maxRadius;
          dy = (dy / dist) * maxRadius;
        }

        joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;

        keys.up = false;
        keys.down = false;
        keys.left = false;
        keys.right = false;

        if (dist < deadzone) return;

        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) keys.left = true;
          else keys.right = true;
        } else {
          if (dy < 0) keys.up = true;
          else keys.down = true;
        }
      };

      joystick.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        joyPointerId = e.pointerId;
        joystick.setPointerCapture(e.pointerId);
        updateJoystick(e.clientX, e.clientY);
      });

      joystick.addEventListener('pointermove', (e) => {
        if (e.pointerId !== joyPointerId) return;
        e.preventDefault();
        updateJoystick(e.clientX, e.clientY);
      });

      joystick.addEventListener('pointerup', (e) => {
        if (e.pointerId === joyPointerId) resetJoystick();
      });

      joystick.addEventListener('pointercancel', (e) => {
        if (e.pointerId === joyPointerId) resetJoystick();
      });
    }

    const btnBomb = document.getElementById('btn-bomb');
    const btnAct = document.getElementById('btn-act');
    const btnDet = document.getElementById('btn-det');
    if (btnBomb) btnBomb.addEventListener('pointerdown', (e) => { e.preventDefault(); onBomb(); });
    if (btnAct) btnAct.addEventListener('pointerdown', (e) => { e.preventDefault(); onAction(); });
    if (btnDet) btnDet.addEventListener('pointerdown', (e) => { e.preventDefault(); onDetonate(); });
  }

  return { keys, init, enterMobileFullscreen };
})();