/********************************************************************
 * audio.js
 * Web Audio API retro SFX + bgm.mp3 looping background music
 ********************************************************************/

const SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let bgmMuted = false;

  const bgm = new Audio('bgm.mp3');
  bgm.loop = true;
  bgm.volume = 0.35;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, duration, type = 'square', gainVal = 0.08, slideTo = null, delay = 0) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;

    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function noise(duration, gainVal = 0.14) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;

    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const src = ac.createBufferSource();
    src.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(700, ac.currentTime);
    filter.frequency.exponentialRampToValueAtTime(90, ac.currentTime + duration);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(gainVal, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  return {
    startBgm() {
      if (!bgmMuted && bgm.paused) {
        bgm.play().catch(() => {});
      }
    },
    toggleBgm() {
      bgmMuted = !bgmMuted;
      if (bgmMuted) {
        bgm.pause();
      } else {
        bgm.play().catch(() => {});
      }
      return bgmMuted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted: () => muted,
    placeBomb: () => tone(240, 0.09, 'triangle', 0.1, 140),
    kick: () => tone(180, 0.08, 'square', 0.08, 360),
    punch: () => tone(150, 0.11, 'sawtooth', 0.1, 420),
    throwBomb: () => tone(320, 0.12, 'triangle', 0.09, 640),
    detonate: () => tone(880, 0.06, 'square', 0.07, 440),
    explode: () => {
      noise(0.28, 0.16);
      tone(110, 0.24, 'sawtooth', 0.1, 35);
    },
    powerup: () => {
      tone(523, 0.08, 'square', 0.07, null, 0);
      tone(659, 0.08, 'square', 0.07, null, 0.07);
      tone(784, 0.14, 'square', 0.08, null, 0.14);
    },
    powerdown: () => {
      tone(340, 0.09, 'sawtooth', 0.08, 220, 0);
      tone(220, 0.14, 'sawtooth', 0.08, 110, 0.08);
    },
    oneUp: () => {
      [523, 659, 784, 1046, 1318].forEach((n, i) => tone(n, 0.09, 'square', 0.07, null, i * 0.06));
    },
    enemyKo: () => {
      tone(440, 0.07, 'square', 0.07, 220, 0);
      tone(660, 0.11, 'triangle', 0.08, 880, 0.06);
    },
    hurt: () => {
      tone(220, 0.12, 'sawtooth', 0.1, 90, 0);
      tone(150, 0.18, 'sawtooth', 0.09, 60, 0.1);
    },
    stageClear: () => {
      [523, 659, 784, 1046].forEach((n, i) => tone(n, 0.14, 'square', 0.07, null, i * 0.1));
    },
    trapBeep: () => {
      tone(740, 0.06, 'square', 0.07, 980, 0);
      tone(980, 0.06, 'square', 0.07, 1240, 0.08);
    },
    dittoReveal: () => {
      tone(300, 0.08, 'triangle', 0.09, 600, 0);
      tone(600, 0.12, 'triangle', 0.09, 420, 0.08);
    },
    teleport: () => {
      tone(300, 0.08, 'sine', 0.09, 620, 0);
      tone(620, 0.12, 'sine', 0.08, 220, 0.07);
      tone(440, 0.14, 'triangle', 0.08, 880, 0.16);
    },
    click: () => tone(520, 0.04, 'triangle', 0.05, 620)
  };
})();