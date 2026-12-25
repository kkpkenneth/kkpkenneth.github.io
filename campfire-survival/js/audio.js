"use strict";

// Module: js/audio.js
// Synthesized Web Audio SFX, audio/dead.mp3 death sound, audio/bgm.mp3 background music, and Text-to-Speech

let audioCtx = null;
let sfxEnabled = true;
let ttsEnabled = true;
let bgmEnabled = true;

const deadAudio = new Audio("audio/dead.mp3");
deadAudio.volume = 0.85;

const bgmAudio = new Audio("audio/bgm.mp3");
bgmAudio.loop = true;
bgmAudio.volume = 0.35;

function startBGM() {
  if (!bgmEnabled) return;
  try {
    bgmAudio.play().catch(() => {});
  } catch (e) {}
}

function toggleBGM() {
  bgmEnabled = !bgmEnabled;
  try {
    if (bgmEnabled) bgmAudio.play().catch(() => {});
    else bgmAudio.pause();
  } catch (e) {}
  return bgmEnabled;
}

function ensureAudio() {
  try {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  } catch (e) {}
}

function playTone(freq, endFreq, dur, type = "sine", vol = 0.085) {
  if (!sfxEnabled) return;
  try {
    ensureAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

const SoundFX = {
  swing:   () => playTone(260, 120, 0.10, "triangle", 0.08),
  shoot:   () => playTone(560, 220, 0.09, "square", 0.05),
  laser:   () => playTone(920, 320, 0.16, "sawtooth", 0.06),
  jump:    () => playTone(240, 480, 0.12, "sine", 0.07),
  hit:     () => playTone(160, 75, 0.08, "sawtooth", 0.06),
  chop:    () => playTone(210, 95, 0.09, "square", 0.06),
  pickup:  () => playTone(520, 780, 0.11, "sine", 0.08),
  key:     () => playTone(660, 990, 0.18, "triangle", 0.1),
  build:   () => playTone(280, 440, 0.14, "triangle", 0.09),
  upgrade: () => playTone(440, 880, 0.22, "triangle", 0.1),
  levelup: () => playTone(523, 1046, 0.28, "triangle", 0.11),
  special: () => playTone(320, 920, 0.26, "sawtooth", 0.09),
  gem:     () => playTone(587, 1174, 0.32, "sine", 0.11),
  wave:    () => playTone(180, 110, 0.35, "sawtooth", 0.09),
  dead:    () => {
    if (!sfxEnabled) return;
    try {
      deadAudio.currentTime = 0;
      deadAudio.play().catch(() => {});
    } catch (e) {}
  }
};

function speakTTS(text) {
  if (!ttsEnabled || !text) return;
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.05;
      u.volume = 0.85;
      window.speechSynthesis.speak(u);
    }
  } catch (e) {}
}