"use strict";

// Module: js/state.js
// Global game state, IDs, authority check, and stat/cost/biome formulas

// =========================================================================
// 3. GAME STATE & STAT FORMULAS
// =========================================================================
const state = {
  started: false,
  ended: false,
  mode: "solo", // "solo" | "host" | "join"
  roomCode: "SOLO",
  p2Connected: false,
  time: 0,
  wave: 1,
  waveState: "prep", // "prep" | "active"
  waveTimer: 22,
  waveMobTypeIdx: 0,
  waveOrder: [],
  mobsToSpawn: 0,
  spawnCd: 0,
  campfire: { hp: 850, maxHp: 850, level: 1 },
  player: {
    name: "Survivor",
    x: 0, y: 0, vy: 0, z: 7, rotY: 0,
    walkPhase: 0, moving: false,
    hp: 180, maxHp: 180,
    level: 1, xp: 0, xpToNext: 35,
    pClass: null, specialCd: 0,
    wood: 65, meat: 25, gold: 50,
    weapon: "club",
    weapons: { club: 1 },
    attackCd: 0,
    swingAnim: 0,
    custom: { outfit: 0x3b82f6, skin: 0xf5c29b, hat: "explorer", back: "pack" }
  },
  p2: {
    active: false, name: "Partner",
    x: 3, y: 0, z: 7, rotY: 0, walkPhase: 0, moving: false,
    hp: 180, maxHp: 180, level: 1, pClass: null, weapon: "club",
    custom: { outfit: 0xec4899, skin: 0xfde2c8, hat: "ranger", back: "cape" }
  },
  gems: BIOMES.map(() => false),
  keys: BIOMES.map(() => false),
  structures: [],
  mobs: [],
  trees: [],
  chests: [],
  drops: [],
  projectiles: [],
  beams: [],
  particles: [],
  buildMode: null,
  selectedTarget: null,
  groups: { 1: [], 2: [], 3: [] }
};

function isAuthority() { return state.mode !== "join"; }

let nextId = 1;
function uid(prefix) { return `${prefix}_${nextId++}`; }

function pickWaveMobType(waveNum) {
  if (state.waveOrder.length === 0) {
    state.waveOrder = MOB_TYPES.map((_, i) => i).sort(() => Math.random() - 0.5);
  }
  return state.waveOrder[(waveNum - 1) % state.waveOrder.length];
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

function getWeaponStats(key, lv) {
  const d = WEAPON_DEFS[key] || WEAPON_DEFS.club;
  const mult = 1 + (lv - 1) * 0.36 + (lv === MAX_LEVEL ? 0.3 : 0);
  const lvBonus = 1 + (state.player.level - 1) * 0.04;
  let classDmg = 1.0, classCd = 1.0;
  if (state.player.pClass === "warrior" && d.type === "melee") classDmg = 1.2;
  if (state.player.pClass === "mage" && d.type !== "melee") classDmg = 1.25;
  if (state.player.pClass === "archer") classCd = 0.8;
  return {
    dmg: Math.round(d.dmg * 1.25 * mult * lvBonus * classDmg),
    range: d.range + (lv - 1) * 0.25,
    cd: Math.max(0.07, d.cd * Math.pow(0.94, lv - 1) * classCd)
  };
}

function getUpgradeCost(kind, key, currentLv) {
  const scale = Math.pow(1.42, currentLv - 1);
  if (kind === "campfire") {
    return { wood: Math.round(14 * scale), meat: Math.round(4 * scale), gold: Math.round(12 * scale) };
  }
  const w = WEAPON_DEFS[key];
  return {
    wood: Math.round((w.wood + 8) * scale * 0.7),
    meat: Math.round((w.meat + 2) * scale * 0.6),
    gold: Math.round((w.gold + 8) * scale * 0.75)
  };
}

function canAfford(cost) {
  return state.player.wood >= (cost.wood || 0) &&
         state.player.meat >= (cost.meat || 0) &&
         state.player.gold >= (cost.gold || 0);
}

function spend(cost) {
  state.player.wood -= (cost.wood || 0);
  state.player.meat -= (cost.meat || 0);
  state.player.gold -= (cost.gold || 0);
}

function getBiomeIndexAt(x, z) {
  if (Math.hypot(x, z) < 16) return -1;
  let ang = Math.atan2(z, x);
  if (ang < 0) ang += Math.PI * 2;
  return Math.floor((ang / (Math.PI * 2)) * BIOMES.length) % BIOMES.length;
}
