"use strict";

// Module: js/audio.js
// Web Audio SFX, audio/bgm.mp3 with automatic procedural BGM fallback, audio/dead.mp3, and country-grouped Web Speech TTS

const TTS_VOICE_STORAGE_KEY = "emberbound_tts_voice";

let ttsEnabled = true;
let sfxEnabled = true;
let bgmEnabled = true;
let audioCtx = null;
let bgmAudio = null;
let bgmUseSynth = false;
let bgmTimer = null;
let bgmStep = 0;
let cachedVoice = null;
let activeUtterance = null;

function getCountryNameForVoice(voice) {
  const lang = (voice.lang || "").replace("_", "-");
  const parts = lang.split("-");
  const region = parts.find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p));
  if (region) {
    const code = region.toUpperCase();
    try {
      if (typeof Intl !== "undefined" && Intl.DisplayNames) {
        const dn = new Intl.DisplayNames(["en"], { type: "region" });
        const name = dn.of(code);
        if (name) return name;
      }
    } catch (e) {}
    return code;
  }
  return "Other / General";
}

function pickDefaultMaleVoice(voices) {
  if (!voices.length) return null;

  const isFemale = v => /female|woman|girl|veena|heera|neerja|aditi|kavya|priya|lekha|swara|sangeeta|samantha|victoria|karen|moira|tessa|zira|hazel|susan|fiona|serena|kate|allison|ava|nicky|shelley|sandy|flo|kathy|alice|amelie|anna|ellen|laura|monica|nora|sara/i.test(v.name || "");
  const nonFemale = voices.filter(v => !isFemale(v));
  const pool = nonFemale.length ? nonFemale : voices;

  const isIndian = v => /en[-_]IN|hi[-_]IN|indian|india/i.test((v.lang || "") + " " + (v.name || ""));
  const isIndianMale = v => /rishi|prabhat|ravi|aarav|arjun|rahul|vikram|kunal|madhur|neel|hemant/i.test(v.name || "");
  const isMale = v => /male|man|daniel|alex|aaron|arthur|fred|ralph|oliver|gordon|david|mark|george|james|ryan|guy|eddy|reed|rocko/i.test(v.name || "");

  return (
    pool.find(v => v.localService && isIndianMale(v)) ||
    pool.find(v => isIndianMale(v)) ||
    pool.find(v => isIndian(v) && isMale(v)) ||
    pool.find(v => isIndian(v)) ||
    pool.find(v => v.localService && /^en/i.test(v.lang || "") && isMale(v)) ||
    pool.find(v => /^en/i.test(v.lang || "") && isMale(v)) ||
    pool.find(v => v.localService && /^en/i.test(v.lang || "")) ||
    pool[0] ||
    null
  );
}

function populateVoiceDropdown() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return;

  let savedName = "";
  try { savedName = localStorage.getItem(TTS_VOICE_STORAGE_KEY) || ""; } catch (e) {}

  cachedVoice =
    voices.find(v => v.name === savedName) ||
    cachedVoice ||
    pickDefaultMaleVoice(voices);

  const select = document.getElementById("tts-voice-select");
  if (!select) return;

  // Group voices by country
  const groups = new Map();
  voices.forEach(v => {
    const country = getCountryNameForVoice(v);
    if (!groups.has(country)) groups.set(country, []);
    groups.get(country).push(v);
  });

  const sortedCountries = [...groups.keys()].sort((a, b) => {
    if (a === "Other / General") return 1;
    if (b === "Other / General") return -1;
    return a.localeCompare(b);
  });

  select.innerHTML = "";
  sortedCountries.forEach(country => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = country;

    const list = groups.get(country).sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    list.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      if (cachedVoice && v.name === cachedVoice.name) opt.selected = true;
      optgroup.appendChild(opt);
    });

    select.appendChild(optgroup);
  });

  if (!select.dataset.bound) {
    select.dataset.bound = "1";
    select.addEventListener("change", () => {
      const all = window.speechSynthesis.getVoices() || [];
      const chosen = all.find(v => v.name === select.value) || null;
      if (chosen) {
        cachedVoice = chosen;
        try { localStorage.setItem(TTS_VOICE_STORAGE_KEY, chosen.name); } catch (e) {}
        speakTTS("Voice selected");
      }
    });
  }
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = populateVoiceDropdown;
  window.addEventListener("DOMContentLoaded", populateVoiceDropdown);
  populateVoiceDropdown();
}

function speakTTS(text) {
  if (!ttsEnabled || !text) return;
  try {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (!cachedVoice) populateVoiceDropdown();

    if (synth.speaking || synth.pending) synth.cancel();
    if (synth.paused) synth.resume();

    const u = new SpeechSynthesisUtterance(String(text));
    if (cachedVoice) {
      u.voice = cachedVoice;
      u.lang = cachedVoice.lang || "en-US";
    } else {
      u.lang = "en-US";
    }
    u.volume = 1.0;
    u.rate = 0.98;
    u.pitch = 0.9;
    u.onend = () => { activeUtterance = null; };
    u.onerror = () => { activeUtterance = null; };
    activeUtterance = u;
    synth.speak(u);
  } catch (e) {}
}

function ensureAudio() {
  if (!sfxEnabled && !bgmEnabled) return null;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}

function playTone(freq, dur, type = "sine", vol = 0.08, slideTo = null) {
  if (!sfxEnabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  o.connect(g); g.connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + dur);
}

function playBgmNote(freq, dur = 0.55, vol = 0.036) {
  if (!bgmEnabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const lead = ctx.createOscillator();
  const leadGain = ctx.createGain();
  lead.type = "triangle";
  lead.frequency.setValueAtTime(freq, now);
  leadGain.gain.setValueAtTime(0.001, now);
  leadGain.gain.linearRampToValueAtTime(vol, now + 0.06);
  leadGain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
  lead.connect(leadGain);
  leadGain.connect(ctx.destination);
  lead.start(now);
  lead.stop(now + dur + 0.02);
}

function startSynthBGM() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  ensureAudio();
  const notes = [196.0, 246.94, 293.66, 246.94, 220.0, 261.63, 329.63, 261.63];
  playBgmNote(notes[bgmStep % notes.length], 0.58, 0.036);
  bgmStep++;
  bgmTimer = setInterval(() => {
    if (!bgmEnabled) return;
    const freq = notes[bgmStep % notes.length];
    bgmStep++;
    playBgmNote(freq, 0.58, 0.036);
  }, 620);
}

function stopSynthBGM() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}

const SoundFX = {
  swing:   () => playTone(220, 0.09, "triangle", 0.07, 110),
  chop:    () => playTone(150, 0.08, "square", 0.05, 70),
  shoot:   () => playTone(560, 0.07, "sawtooth", 0.05, 240),
  laser:   () => playTone(920, 0.11, "sawtooth", 0.06, 310),
  hit:     () => playTone(160, 0.07, "triangle", 0.08, 65),
  pickup:  () => { playTone(520, 0.07, "sine", 0.07); setTimeout(() => playTone(780, 0.09, "sine", 0.07), 55); },
  key:     () => { playTone(660, 0.1, "triangle", 0.09); setTimeout(() => playTone(990, 0.14, "triangle", 0.09), 80); setTimeout(() => playTone(1320, 0.18, "sine", 0.08), 160); },
  gem:     () => { playTone(587, 0.12, "sine", 0.09); setTimeout(() => playTone(880, 0.14, "sine", 0.09), 90); setTimeout(() => playTone(1174, 0.22, "triangle", 0.09), 180); },
  build:   () => playTone(320, 0.12, "triangle", 0.08, 480),
  upgrade: () => { playTone(440, 0.1, "triangle", 0.08); setTimeout(() => playTone(660, 0.14, "triangle", 0.08), 80); },
  levelup: () => { playTone(523, 0.1, "triangle", 0.09); setTimeout(() => playTone(659, 0.1, "triangle", 0.09), 90); setTimeout(() => playTone(784, 0.12, "triangle", 0.09), 180); setTimeout(() => playTone(1046, 0.22, "sine", 0.1), 270); },
  special: () => { playTone(260, 0.18, "sawtooth", 0.09, 780); setTimeout(() => playTone(520, 0.24, "triangle", 0.09, 1040), 90); },
  jump:    () => playTone(260, 0.11, "sine", 0.07, 520),
  wave:    () => playTone(140, 0.35, "sawtooth", 0.08, 75),
  dead:    () => {
    try {
      const deadAudio = new Audio("audio/dead.mp3");
      deadAudio.volume = 0.7;
      deadAudio.play().catch(() => {});
    } catch (e) {}
    playTone(240, 0.28, "sawtooth", 0.09, 70);
    setTimeout(() => playTone(140, 0.4, "triangle", 0.08, 55), 180);
  }
};

function setBGM(enabled) {
  bgmEnabled = !!enabled;
  const btn = document.getElementById("btn-toggle-bgm");
  if (btn) {
    btn.style.opacity = bgmEnabled ? "1" : "0.45";
    btn.textContent = bgmEnabled ? "BGM ON" : "BGM OFF";
  }

  if (!bgmEnabled) {
    if (bgmAudio) bgmAudio.pause();
    stopSynthBGM();
    return false;
  }

  if (bgmUseSynth) {
    startSynthBGM();
    return true;
  }

  if (!bgmAudio) {
    bgmAudio = new Audio("audio/bgm.mp3");
    bgmAudio.loop = true;
    bgmAudio.volume = 0.35;
    bgmAudio.addEventListener("error", () => {
      bgmUseSynth = true;
      if (bgmEnabled) startSynthBGM();
    });
  }

  bgmAudio.play().catch(() => {
    bgmUseSynth = true;
    if (bgmEnabled) startSynthBGM();
  });
  return true;
}

function startBGM() {
  return setBGM(true);
}

function toggleBGM() {
  return setBGM(!bgmEnabled);
}