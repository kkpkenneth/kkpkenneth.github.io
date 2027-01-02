/* =========================================================================
   1. SYNTHESIZED WEB AUDIO ENGINE, language.mp3 BGM & CHINESE SPEECH
   ========================================================================= */
const SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let bgm = null;
  let bgmStarted = false;

  function initBgm() {
    if (bgm) return;
    try {
      bgm = new Audio('language.mp3');
      bgm.loop = true;
      bgm.volume = 0.35;
    } catch (e) {}
  }

  function tryStartBgm() {
    if (muted || bgmStarted) return;
    initBgm();
    if (!bgm) return;
    const p = bgm.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { bgmStarted = true; }).catch(() => {});
    }
  }

  ['pointerdown', 'click', 'touchstart', 'keydown'].forEach(evt => {
    window.addEventListener(evt, tryStartBgm, { passive: true });
  });

  function getCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, type = 'sine', dur = 0.16, vol = 0.1, delay = 0) {
    if (muted) return;
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(0.001, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(vol, c.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + dur + 0.02);
  }

  return {
    toggleMute() {
      muted = !muted;
      if (bgm) {
        if (muted) bgm.pause();
        else bgm.play().catch(() => {});
      } else if (!muted) {
        tryStartBgm();
      }
      return muted;
    },
    isMuted: () => muted,
    startBgm: tryStartBgm,
    click() { tone(420, 'triangle', 0.06, 0.07); },
    step() { tone(120 + Math.random() * 25, 'triangle', 0.05, 0.03); },
    jump() {
      tone(220, 'sine', 0.12, 0.08, 0);
      tone(360, 'sine', 0.14, 0.06, 0.04);
    },
    land() { tone(105, 'triangle', 0.08, 0.07, 0); },
    discover() {
      tone(523.25, 'sine', 0.22, 0.09, 0);
      tone(659.25, 'sine', 0.28, 0.09, 0.08);
    },
    collectRune() {
      [587.33, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 'sine', 0.28, 0.09, i * 0.055));
    },
    equip() {
      tone(523.25, 'triangle', 0.12, 0.08, 0);
      tone(783.99, 'sine', 0.18, 0.08, 0.06);
    },
    chimeStep(idx) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
      const freq = scale[idx % scale.length];
      tone(freq, 'sine', 0.45, 0.11, 0);
      tone(freq * 1.5, 'triangle', 0.25, 0.04, 0.04);
    },
    slot() { tone(480, 'triangle', 0.09, 0.08); },
    coin() {
      tone(987.77, 'sine', 0.1, 0.06, 0);
      tone(1318.5, 'sine', 0.16, 0.06, 0.06);
    },
    mumble() {
      const base = 185 + Math.random() * 145;
      tone(base, 'triangle', 0.055, 0.055, 0);
      tone(base * (0.9 + Math.random() * 0.2), 'sine', 0.045, 0.035, 0.02);
    },
    error() {
      tone(210, 'sawtooth', 0.16, 0.06, 0);
      tone(175, 'sawtooth', 0.22, 0.06, 0.12);
    },
    validate() {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 'sine', 0.65, 0.1, i * 0.08));
    },
    gateOpen() {
      tone(95, 'sawtooth', 1.4, 0.07, 0);
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => tone(f, 'triangle', 0.85, 0.09, 0.15 + i * 0.1));
    }
  };
})();

function speakChinese(text) {
  if (SoundFX.isMuted() || !text) return;
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-TW';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
}