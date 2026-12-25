"use strict";

// Module: js/config.js
// Constants, 12 biomes & riddles, 10 towers, 11 weapons, mob types, and Level 10 classes

// =========================================================================
// 1. CONSTANTS, 12 BIOMES + RIDDLES, 10 TOWERS, 11 WEAPONS, MOBS & CLASSES
// =========================================================================
const WORLD_RADIUS = 92;
const MAX_LEVEL = 7;

const OUTFIT_COLORS = [
  { name: "Cobalt",  hex: "#3b82f6", num: 0x3b82f6 },
  { name: "Crimson", hex: "#ef4444", num: 0xef4444 },
  { name: "Emerald", hex: "#10b981", num: 0x10b981 },
  { name: "Amber",   hex: "#f59e0b", num: 0xf59e0b },
  { name: "Violet",  hex: "#8b5cf6", num: 0x8b5cf6 },
  { name: "Rose",    hex: "#ec4899", num: 0xec4899 },
  { name: "Cyan",    hex: "#06b6d4", num: 0x06b6d4 },
  { name: "Slate",   hex: "#cbd5e1", num: 0xcbd5e1 }
];

const SKIN_TONES = [
  { name: "Porcelain", hex: "#fde2c8", num: 0xfde2c8 },
  { name: "Peach",     hex: "#f5c29b", num: 0xf5c29b },
  { name: "Tan",       hex: "#d99b6c", num: 0xd99b6c },
  { name: "Caramel",   hex: "#a86c44", num: 0xa86c44 },
  { name: "Chestnut",  hex: "#6e4228", num: 0x6e4228 }
];

const HAT_OPTIONS = [
  { id: "none",     label: "None" },
  { id: "explorer", label: "Explorer" },
  { id: "crown",    label: "Crown" },
  { id: "wizard",   label: "Wizard" },
  { id: "viking",   label: "Viking" },
  { id: "ranger",   label: "Ranger" }
];

const BACK_OPTIONS = [
  { id: "none", label: "None" },
  { id: "pack", label: "Pack" },
  { id: "cape", label: "Cape" }
];

// 12 Distinct Radial Biomes + Bespoke Hidden Key Riddles & Polar Offsets (keyDist, keyFrac 0..1 within wedge)
const BIOMES = [
  { id: "forest",   name: "Emerald Forest",   ground: 0x14532d, hex: "#22c55e", gemColor: 0x22c55e, prop: "pine",
    keyDist: 30, keyFrac: 0.28, riddle: "Where emerald pines crowd the inner edge near the Central Camp, a golden glint rests in the shade." },
  { id: "desert",   name: "Sunlit Desert",    ground: 0x92400e, hex: "#f59e0b", gemColor: 0xf59e0b, prop: "cactus",
    keyDist: 62, keyFrac: 0.72, riddle: "Far out on the Sunlit Desert's outer dunes, past the tall cacti on the right flank, the key bakes in the sand." },
  { id: "tundra",   name: "Frost Tundra",     ground: 0x1e3a5f, hex: "#38bdf8", gemColor: 0x38bdf8, prop: "snowpine",
    keyDist: 44, keyFrac: 0.50, riddle: "Halfway through the Frost Tundra's snowy pines, dead center in the frozen wedge, lies the frostbound key." },
  { id: "volcano",  name: "Volcanic Caldera", ground: 0x451a1a, hex: "#ef4444", gemColor: 0xef4444, prop: "basalt",
    keyDist: 56, keyFrac: 0.22, riddle: "Near the left border of the Volcanic Caldera, deep among the dark basalt spires, an ember key waits." },
  { id: "sakura",   name: "Sakura Grove",     ground: 0x50183a, hex: "#f472b6", gemColor: 0xf472b6, prop: "sakura",
    keyDist: 28, keyFrac: 0.68, riddle: "Just beyond the camp clearing under the nearest pink Sakura blossoms, look closely to the right." },
  { id: "swamp",    name: "Mystic Swamp",     ground: 0x1f3a2e, hex: "#4ade80", gemColor: 0x84cc16, prop: "willow",
    keyDist: 68, keyFrac: 0.35, riddle: "Deep in the outer reaches of the Mystic Swamp, before the shrine, the key gleams above the mire." },
  { id: "crystal",  name: "Crystal Cavern",   ground: 0x2e1065, hex: "#c084fc", gemColor: 0xc084fc, prop: "crystal",
    keyDist: 38, keyFrac: 0.78, riddle: "In the mid-ring of the Crystal Cavern, tucked toward the right amethyst border, shines the crystal key." },
  { id: "savanna",  name: "Golden Savanna",   ground: 0x713f12, hex: "#eab308", gemColor: 0xfacc15, prop: "acacia",
    keyDist: 52, keyFrac: 0.48, riddle: "Walk straight through the heart of the Golden Savanna; halfway to the shrine you will spot its key." },
  { id: "autumn",   name: "Autumn Woods",     ground: 0x6b2c1a, hex: "#fb923c", gemColor: 0xf97316, prop: "autumn",
    keyDist: 32, keyFrac: 0.24, riddle: "Close to the clearing where the Autumn Woods begin on the left edge, a key hides among fallen leaves." },
  { id: "coral",    name: "Coral Reef",       ground: 0x115e59, hex: "#2dd4bf", gemColor: 0x2dd4bf, prop: "coral",
    keyDist: 64, keyFrac: 0.65, riddle: "Venture far into the outer Coral Reef to the right of the shrine's path to claim the tide key." },
  { id: "obsidian", name: "Obsidian Wastes",  ground: 0x1e1b2e, hex: "#94a3b8", gemColor: 0xe2e8f0, prop: "spire",
    keyDist: 46, keyFrac: 0.30, riddle: "Midway across the dark Obsidian Wastes, slightly left of center, a pale key pierces the gloom." },
  { id: "meadow",   name: "Meadow Highlands", ground: 0x2d4f1e, hex: "#a3e635", gemColor: 0x34d399, prop: "oak",
    keyDist: 58, keyFrac: 0.74, riddle: "High in the outer Meadow Highlands, near the right ridge of oaks, the final key awaits." }
];

// 10 Tinkercad TD Geometric Towers (Non-upgradable, Spherical Projectiles & Special Functions)
const TOWER_ORDER = [
  "red_box", "orange_cyl", "green_cone", "yellow_pyr", "cyan_torus",
  "pink_prism", "purple_sph", "white_cross", "blue_octa", "lime_star"
];

const TOWER_DEFS = {
  red_box:     { name: "Red Box",         short: "Box",   color: 0xef4444, hex: "#ef4444", wood: 10, gold: 8,  hp: 300, dmg: 44, range: 16, cd: 0.95, desc: "Piercing spherical bolt with 25% Critical Hit chance." },
  orange_cyl:  { name: "Orange Cylinder", short: "Cyl",   color: 0xf97316, hex: "#f97316", wood: 12, gold: 10, hp: 320, dmg: 38, range: 15, cd: 1.25, desc: "Explosive Splash sphere dealing AoE damage on impact." },
  green_cone:  { name: "Green Cone",      short: "Cone",  color: 0x22c55e, hex: "#22c55e", wood: 10, gold: 9,  hp: 280, dmg: 24, range: 16, cd: 0.88, desc: "Venom sphere inflicting Poison damage over time." },
  yellow_pyr:  { name: "Yellow Pyramid",  short: "Pyr",   color: 0xeab308, hex: "#eab308", wood: 12, gold: 11, hp: 300, dmg: 30, range: 15, cd: 1.30, desc: "Shockwave sphere that Stuns enemies for 1.3s." },
  cyan_torus:  { name: "Ice Blue Torus",  short: "Cold",  color: 0x06b6d4, hex: "#06b6d4", wood: 10, gold: 10, hp: 290, dmg: 22, range: 16, cd: 0.90, desc: "Splash Cold sphere chilling & slowing all mobs in 4.2m." },
  pink_prism:  { name: "Pink Prism",      short: "Chain", color: 0xec4899, hex: "#ec4899", wood: 14, gold: 14, hp: 290, dmg: 34, range: 17, cd: 1.10, desc: "Chain sphere ricocheting through up to 8 targets." },
  purple_sph:  { name: "Purple Sphere",   short: "Exec",  color: 0xa855f7, hex: "#a855f7", wood: 16, gold: 18, hp: 330, dmg: 76, range: 19, cd: 1.60, desc: "Void sphere that executes weakened targets (<25% HP)." },
  white_cross: { name: "White Cross",     short: "Heal",  color: 0xf8fafc, hex: "#f8fafc", wood: 12, gold: 12, hp: 360, dmg: 0,  range: 15, cd: 1.15, desc: "Heal aura restoring HP to nearby towers & players." },
  blue_octa:   { name: "Blue Octa",       short: "Buff",  color: 0x3b82f6, hex: "#3b82f6", wood: 14, gold: 14, hp: 320, dmg: 0,  range: 15, cd: 1.50, desc: "Buff aura boosting nearby towers' DMG (+30%) & Speed (+20%)." },
  lime_star:   { name: "Lime Star",       short: "Rapid", color: 0x84cc16, hex: "#84cc16", wood: 14, gold: 15, hp: 290, dmg: 24, range: 17, cd: 0.30, desc: "Rapid-fire kinetic star spheres." }
};

// 11 Weapons (Upgradable Lv.1-7)
const WEAPON_ORDER = [
  "club", "axe", "spear", "flame_blade", "katana",
  "bow", "blow_dart", "snowball_gun", "shotgun", "machine_gun", "laser_gun"
];

const WEAPON_DEFS = {
  club:         { name: "Wooden Club",  type: "melee",  color: 0xa16207, dmg: 26, range: 4.0, cd: 0.44, wood: 0,  meat: 0, gold: 0,  desc: "Starter club for chopping wood & fending off beasts." },
  axe:          { name: "Stone Axe",    type: "melee",  color: 0x94a3b8, dmg: 38, range: 4.2, cd: 0.42, wood: 10, meat: 0, gold: 6,  desc: "Heavy stone axe (held 180° opposite) — extra wood chop." },
  spear:        { name: "Iron Spear",   type: "melee",  color: 0xcbd5e1, dmg: 48, range: 5.2, cd: 0.40, wood: 14, meat: 2, gold: 12, desc: "Long-reach piercing melee spear." },
  flame_blade:  { name: "Flame Blade",  type: "melee",  color: 0xf97316, dmg: 64, range: 4.8, cd: 0.38, wood: 18, meat: 4, gold: 22, desc: "Blazing sword that cleaves nearby animals." },
  katana:       { name: "Katana",       type: "melee",  color: 0xe2e8f0, dmg: 58, range: 4.8, cd: 0.24, wood: 16, meat: 3, gold: 24, crit: 0.35, desc: "Ultra-fast blade with 35% Critical Strike chance." },
  bow:          { name: "Arcane Bow",   type: "ranged", color: 0x38bdf8, dmg: 44, range: 19,  cd: 0.42, wood: 16, meat: 2, gold: 16, projColor: 0x38bdf8, desc: "High-accuracy arcane arrows." },
  blow_dart:    { name: "Blow Dart",    type: "ranged", color: 0x22c55e, dmg: 26, range: 17,  cd: 0.32, wood: 12, meat: 2, gold: 12, projColor: 0x4ade80, poison: true, desc: "Rapid poison darts inflicting Poison DoT." },
  snowball_gun: { name: "Snowball Gun", type: "ranged", color: 0x7dd3fc, dmg: 30, range: 18,  cd: 0.36, wood: 14, meat: 2, gold: 16, projColor: 0xe0f2fe, slow: true, desc: "Frost snowballs that chill & slow targets by 50%." },
  shotgun:      { name: "Shotgun",      type: "ranged", color: 0xf59e0b, dmg: 24, range: 13,  cd: 0.62, wood: 18, meat: 4, gold: 24, projColor: 0xfbbf24, pellets: 5, desc: "5-pellet spread cone for massive close-range burst." },
  machine_gun:  { name: "Machine Gun",  type: "ranged", color: 0x64748b, dmg: 19, range: 20,  cd: 0.13, wood: 22, meat: 5, gold: 30, projColor: 0xfef08a, desc: "Full-auto stream of high-velocity rounds." },
  laser_gun:    { name: "Laser Gun",    type: "laser",  color: 0xc084fc, dmg: 72, range: 24,  cd: 0.48, wood: 26, meat: 6, gold: 38, projColor: 0xd946ef, desc: "Instant piercing plasma beam hitting every mob in a line." }
};

// Colored Animals + Frosty Snowman (1 Mob Type Per Wave)
const MOB_TYPES = [
  { colorName: "Crimson",  species: "Wolf",    color: 0xef4444, hex: "#fca5a5", hp: 58,  speed: 5.5, dmg: 9,  scale: 1.0,  gold: 9,  xp: 16, feature: "ears" },
  { colorName: "Cobalt",   species: "Boar",    color: 0x3b82f6, hex: "#93c5fd", hp: 92,  speed: 4.5, dmg: 12, scale: 1.15, gold: 12, xp: 20, feature: "tusks" },
  { colorName: "Amber",    species: "Bear",    color: 0xd97706, hex: "#fcd34d", hp: 130, speed: 3.7, dmg: 15, scale: 1.35, gold: 16, xp: 26, feature: "ears" },
  { colorName: "Violet",   species: "Fox",     color: 0x8b5cf6, hex: "#c4b5fd", hp: 46,  speed: 6.4, dmg: 8,  scale: 0.9,  gold: 8,  xp: 14, feature: "tail" },
  { colorName: "Emerald",  species: "Stag",    color: 0x10b981, hex: "#6ee7b7", hp: 82,  speed: 5.4, dmg: 10, scale: 1.18, gold: 11, xp: 19, feature: "antlers" },
  { colorName: "Obsidian", species: "Bison",   color: 0x475569, hex: "#cbd5e1", hp: 150, speed: 3.6, dmg: 17, scale: 1.42, gold: 20, xp: 30, feature: "horns" },
  { colorName: "Gold",     species: "Jackal",  color: 0xeab308, hex: "#fde047", hp: 54,  speed: 6.1, dmg: 10, scale: 0.98, gold: 11, xp: 17, feature: "ears" },
  { colorName: "Frost",    species: "Hare",    color: 0x38bdf8, hex: "#7dd3fc", hp: 36,  speed: 6.8, dmg: 6,  scale: 0.85, gold: 7,  xp: 13, feature: "long_ears" },
  { colorName: "Frosty",   species: "Snowman", color: 0xf8fafc, hex: "#e0f2fe", hp: 96,  speed: 4.3, dmg: 11, scale: 1.15, gold: 14, xp: 22, feature: "snowman" }
];

// Level 10 Class Promotions
const CLASS_DEFS = {
  warrior: {
    name: "Warrior", color: "#ef4444", badge: "Warrior", cd: 9,
    passive: "+60 Max HP · +20% Melee Damage",
    skillName: "Seismic Slam",
    skillDesc: "Unleash a 10m shockwave dealing heavy AoE damage and stunning nearby mobs for 2s."
  },
  mage: {
    name: "Mage", color: "#a855f7", badge: "Mage", cd: 10,
    passive: "+25% Ranged & Ability Damage",
    skillName: "Arcane Meteor",
    skillDesc: "Drop a blazing arcane meteor onto the nearest mob group for massive AoE damage + 4s slow."
  },
  archer: {
    name: "Archer", color: "#22c55e", badge: "Archer", cd: 7,
    passive: "+20% Move & Attack Speed · +15% Crit",
    skillName: "Arrow Volley",
    skillDesc: "Fire 9 piercing high-velocity arrows in a sweeping forward fan."
  },
  priest: {
    name: "Priest", color: "#facc15", badge: "Priest", cd: 12,
    passive: "+30 Max HP · +4 HP/s Passive Regen",
    skillName: "Divine Sanctuary",
    skillDesc: "Heal self, P2, nearby towers (+100 HP) & Campfire (+180 HP) while knocking back mobs."
  }
};
