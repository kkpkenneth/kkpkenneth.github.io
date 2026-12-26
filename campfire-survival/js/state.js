"use strict";

// Module: js/state.js
// Global game state, pause flag, IDs, authority check, missing-resource helpers, and stat/cost/biome formulas

const state = {
  started: false,
  paused: false,
  ended: false,
  mode: "solo",
  roomCode: "SOLO",
  p2Connected: false,
  time: 0,
  wave: 1,
  waveState: "prep",
  waveTimer: 22,
  waveMobTypeIdx: 0,
  waveOrder: [],
  mobsToSpawn: 0,
  spawnCd: 0,
  campfireAlertCd: 0,
  campfire: { hp: 850, maxHp: 850, level: 1 },
  player: {
    name: "Survivor",
    x: 0, y: 0, vy: 0, z: 7, rotY: 0,
    walkPhase: 0, moving: false,
    hp: 180, maxHp: 180,
    invulnTimer: 0,
    dead: false, respawnTimer: 0,
    level: 1, xp: 0, xpToNext: 35,
    pClass: null, specialCd: 0,
    wood: 0, stone: 0, meat: 0, gold: 0,
    weapon: "club",
    weapons: { club: 1 },
    attackCd: 0,
    swingAnim: 0,
    custom: { outfit: 0x3b82f6, skin: 0xf5c29b, hat: "explorer", back: "pack" }
  },
  p2: {
    active: false, name: "Partner",
    x: 3, y: 0, z: 7, rotY: 0, walkPhase: 0, moving: false,
    hp: 180, maxHp: 180,
    dead: false, respawnTimer: 0,
    level: 1, pClass: null, weapon: "club",
    custom: { outfit: 0xec4899, skin: 0xfde2c8, hat: "ranger", back: "cape" }
  },
  gems: BIOMES.map(() => false),
  keys: BIOMES.map(() => false),
  riddlesUnlocked: BIOMES.map(() => false),
  keyRiddles: BIOMES.map(b => b.riddle),
  structures: [],
  mobs: [],
  bossRespawns: [],
  trees: [],
  stones: [],
  chests: [],
  drops: [],
  projectiles: [],
  beams: [],
  particles: [],
  meteorTargetMode: false,
  meteorStorms: [],
  meteors: [],
  buildMode: null,
  selectedTarget: null
};

function isAuthority() { return state.mode !== "join"; }

let nextId = 1;
function uid(prefix) { return `${prefix}_${nextId++}`; }

function pickWaveMobType(waveNum) {
  return (waveNum - 1) % MOB_TYPES.length;
}

function getWeaponDisplayName(key) {
  const d = WEAPON_DEFS[key] || WEAPON_DEFS.club;
  return d.name;
}

function getCampfireStats(lv) {
  return {
    maxHp: Math.round(850 + (lv - 1) * 260),
    auraHeal: 8 + (lv - 1) * 4,
    auraRange: 10 + (lv - 1) * 1.4
  };
}

function getTowerStats(type) {
  const d = TOWER_DEFS[type];
  return { hp: d.hp, dmg: d.dmg, range: d.range, cd: d.cd };
}

function getWeaponStats(key) {
  const d = WEAPON_DEFS[key] || WEAPON_DEFS.club;
  const lvBonus = 1 + (state.player.level - 1) * 0.04;
  let classDmg = 1.0, classCd = 1.0;
  if (state.player.pClass === "warrior" && d.type === "melee") classDmg = 1.2;
  if (state.player.pClass === "mage" && d.type !== "melee") classDmg = 1.25;
  if (state.player.pClass === "archer") classCd = 0.8;
  return {
    dmg: Math.round(d.dmg * 1.25 * lvBonus * classDmg),
    range: d.range,
    cd: Math.max(0.07, d.cd * classCd)
  };
}

function getUpgradeCost(kind, key, currentLv) {
  const scale = Math.pow(1.42, currentLv - 1);
  return {
    wood: Math.round(14 * scale),
    stone: Math.round(8 * scale),
    meat: Math.round(4 * scale),
    gold: Math.round(12 * scale)
  };
}

function getMissingResources(cost) {
  const p = state.player;
  const missing = [];
  if (p.wood < (cost.wood || 0)) missing.push("wood");
  if (p.stone < (cost.stone || 0)) missing.push("stones");
  if (p.meat < (cost.meat || 0)) missing.push("meat");
  if (p.gold < (cost.gold || 0)) missing.push("gold");
  return missing;
}

function formatMissingResourceMessage(cost) {
  const missing = getMissingResources(cost);
  if (missing.length === 0) return "";
  if (missing.length === 1) return `Not enough ${missing[0]}`;
  const last = missing.pop();
  return `Not enough ${missing.join(", ")} and ${last}`;
}

function notifyMissingResources(cost) {
  const msg = formatMissingResourceMessage(cost);
  if (!msg) return;
  showToast(msg, "border-rose-500/70 text-rose-200");
  speakTTS(msg);
}

function canAfford(cost) {
  return getMissingResources(cost).length === 0;
}

function spend(cost) {
  state.player.wood -= (cost.wood || 0);
  state.player.stone -= (cost.stone || 0);
  state.player.meat -= (cost.meat || 0);
  state.player.gold -= (cost.gold || 0);
}

function getBiomeIndexAt(x, z) {
  if (Math.hypot(x, z) < 16) return -1;
  let ang = Math.atan2(z, x);
  if (ang < 0) ang += Math.PI * 2;
  return Math.floor((ang / (Math.PI * 2)) * BIOMES.length) % BIOMES.length;
}