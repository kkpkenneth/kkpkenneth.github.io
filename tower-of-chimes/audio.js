/* =========================================================================
   WEB AUDIO SYNTHESIZED SFX, BGM (language.mp3) & SPEECH SYNTHESIS
   ========================================================================= */
const SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let bgm = null;
  let bgmStarted = false;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (!bgmStarted) {
      bgmStarted = true;
      try {
        bgm = new Audio('language.mp3');
        bgm.loop = true;
        bgm.volume = 0.25;
        bgm.muted = muted;
        bgm.play().catch(() => {});
      } catch (e) {}
    }
    return ctx;
  }

  function tone(freq, type = 'sine', duration = 0.12, volume = 0.08, delay = 0) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() { return muted; },

    toggleMute() {
      muted = !muted;
      if (bgm) bgm.muted = muted;
      if (muted && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      return muted;
    },

    click() {
      tone(520, 'triangle', 0.06, 0.06);
      tone(740, 'sine', 0.05, 0.04, 0.02);
    },

    error() {
      tone(210, 'sawtooth', 0.14, 0.06, 0);
      tone(165, 'sawtooth', 0.18, 0.06, 0.1);
    },

    jump() {
      if (muted) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    },

    land() {
      tone(110, 'triangle', 0.08, 0.07);
    },

    step() {
      tone(140 + Math.random() * 35, 'triangle', 0.04, 0.03);
    },

    collectRune() {
      tone(587.33, 'sine', 0.14, 0.08, 0);
      tone(880.0, 'sine', 0.18, 0.08, 0.07);
      tone(1174.66, 'triangle', 0.24, 0.06, 0.14);
    },

    mumble() {
      tone(240 + Math.random() * 140, 'triangle', 0.045, 0.03);
    },

    slot() {
      tone(420, 'triangle', 0.07, 0.07, 0);
      tone(630, 'sine', 0.08, 0.05, 0.03);
    },

    equip() {
      tone(523.25, 'triangle', 0.1, 0.07, 0);
      tone(783.99, 'sine', 0.16, 0.07, 0.06);
    },

    chimeStep(idx = 0) {
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const f = pentatonic[idx % pentatonic.length];
      tone(f, 'sine', 0.26, 0.08, 0);
      tone(f * 1.5, 'triangle', 0.16, 0.035, 0.02);
    },

    validate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(f, 'sine', 0.24, 0.07, i * 0.06);
      });
    },

    sparkle() {
      const notes = [1046.5, 1318.5, 1567.98, 1975.53, 2093.0, 2637.02];
      notes.forEach((freq, i) => {
        const delay = i * 0.06;
        tone(freq, 'sine', 0.42, 0.09, delay);
        tone(freq * 2, 'triangle', 0.22, 0.035, delay + 0.02);
      });
    },

    gateOpen() {
      tone(92, 'sawtooth', 1.15, 0.07, 0);
      tone(68, 'triangle', 1.35, 0.11, 0.05);
      tone(138, 'sine', 0.9, 0.08, 0.12);
      tone(55, 'triangle', 0.5, 0.12, 0.95);
      tone(220, 'sine', 0.75, 0.06, 0.98);
    }
  };
})();

function speakChinese(text) {
  if (!text || SoundFX.isMuted() || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-TW';
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}