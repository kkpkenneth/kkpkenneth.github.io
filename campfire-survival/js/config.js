"use strict";

// Module: js/config.js
// Constants, 12 biomes & poetic key riddles, 10 towers (5x + 3x gold cost, every 5 waves), 12 weapons, 34-entry 3x-damage mineral mob roster, and Level 10 classes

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

const BIOMES = [
  {
    id: "forest", name: "Emerald Forest", bossName: "Treant", ground: 0x14532d, hex: "#22c55e", gemColor: 0x22c55e, prop: "pine",
    keyDist: 30, keyFrac: 0.28,
    riddle: "Where needles whisper near the inner ring,\nA tall green sentinel guards the thing.\nSplit the pine before the camp grows cold,\nAnd watch the boughs release the gold."
  },
  {
    id: "desert", name: "Sunlit Desert", bossName: "Sphinx", ground: 0x92400e, hex: "#f59e0b", gemColor: 0xf59e0b, prop: "cactus",
    keyDist: 62, keyFrac: 0.72,
    riddle: "Past shifting dunes where mirages burn,\nA ribbed green tower waits its turn.\nOn the sunlit flank where heat runs deep,\nStrike the cactus from its sandy sleep."
  },
  {
    id: "tundra", name: "Frost Tundra", bossName: "Wendigo", ground: 0x1e3a5f, hex: "#38bdf8", gemColor: 0x38bdf8, prop: "snowpine",
    keyDist: 44, keyFrac: 0.50,
    riddle: "Beneath a sky of pale, frozen lace,\nA snow-crowned pine marks the middle place.\nClear the rime from its sturdy core,\nTo claim the key the blizzard bore."
  },
  {
    id: "volcano", name: "Volcanic Caldera", bossName: "Cerberus", ground: 0x451a1a, hex: "#ef4444", gemColor: 0xef4444, prop: "basalt",
    keyDist: 56, keyFrac: 0.22,
    riddle: "Where embers drift on an ashen breeze,\nDark basalt columns rise like trees.\nShatter the spire on the embered rim,\nAnd draw the key from the furnace dim."
  },
  {
    id: "sakura", name: "Sakura Grove", bossName: "Kitsune", ground: 0x50183a, hex: "#f472b6", gemColor: 0xf472b6, prop: "sakura",
    keyDist: 28, keyFrac: 0.68,
    riddle: "Soft rose petals snow across the glade,\nNear the waking fire's gentle shade.\nChop the blooming trunk on the eastern turn,\nWhere spring's bright key awaits return."
  },
  {
    id: "swamp", name: "Mystic Swamp", bossName: "Hydra", ground: 0x1f3a2e, hex: "#4ade80", gemColor: 0x84cc16, prop: "willow",
    keyDist: 68, keyFrac: 0.35,
    riddle: "Through weeping mist and boggy ground,\nA crooked willow bends around.\nSeek the outer mire before the shrine,\nAnd free the key from the tangled vine."
  },
  {
    id: "crystal", name: "Crystal Cavern", bossName: "Golem", ground: 0x2e1065, hex: "#c084fc", gemColor: 0xc084fc, prop: "crystal",
    keyDist: 38, keyFrac: 0.78,
    riddle: "Violet facets catch the lantern's gleam,\nIn a cavern humming like a dream.\nBreak the amethyst cluster set aside,\nWhere the prism's key stays petrified."
  },
  {
    id: "savanna", name: "Golden Savanna", bossName: "Manticore", ground: 0x713f12, hex: "#eab308", gemColor: 0xfacc15, prop: "acacia",
    keyDist: 52, keyFrac: 0.48,
    riddle: "Across wide grass where dry winds sweep,\nA flat-topped acacia stands half-asleep.\nWalk the golden path toward the shrine,\nAnd fell the bough that holds the sign."
  },
  {
    id: "autumn", name: "Autumn Woods", bossName: "Harpy", ground: 0x6b2c1a, hex: "#fb923c", gemColor: 0xf97316, prop: "autumn",
    keyDist: 32, keyFrac: 0.24,
    riddle: "Copper leaves fall in a russet tide,\nClose to the clearing on the western side.\nHew the scarlet maple standing near,\nTo wake the key that slumbers here."
  },
  {
    id: "coral", name: "Coral Reef", bossName: "Kraken", ground: 0x115e59, hex: "#2dd4bf", gemColor: 0x2dd4bf, prop: "coral",
    keyDist: 64, keyFrac: 0.65,
    riddle: "In turquoise shallows far and wide,\nBranched sea-stone hides the turning tide.\nHarvest the reef off the shrine's right track,\nAnd bring the sunken key right back."
  },
  {
    id: "obsidian", name: "Obsidian Wastes", bossName: "Behemoth", ground: 0x1e1b2e, hex: "#94a3b8", gemColor: 0xe2e8f0, prop: "spire",
    keyDist: 46, keyFrac: 0.30,
    riddle: "On glass-black plains where echoes tread,\nA pale shard gleams above the dead.\nStrike the jagged spire just left of center,\nTo earn the key for the shrine to enter."
  },
  {
    id: "meadow", name: "Meadow Highlands", bossName: "Griffin", ground: 0x2d4f1e, hex: "#a3e635", gemColor: 0x34d399, prop: "oak",
    keyDist: 58, keyFrac: 0.74,
    riddle: "Up on the ridge where clover gleams,\nAn ancient oak outlives its dreams.\nTop the highland crown on the outer crest,\nAnd claim the key that crowns the rest."
  }
];

const TOWER_ORDER = [
  "red_box", "orange_cyl", "green_cone", "yellow_pyr", "cyan_torus",
  "pink_prism", "purple_sph", "white_cross", "blue_octa", "lime_star"
];

const TOWER_DEFS = {
  red_box:     { name: "Red Cube",              short: "Cube",   unlockWave: 1,  color: 0xef4444, hex: "#ef4444", wood: 50, gold: 360, hp: 300, dmg: 44, range: 16, cd: 0.95, desc: "Piercing spherical bolt with 25% Critical Hit chance." },
  orange_cyl:  { name: "Orange Cylinder",       short: "Cyl",    unlockWave: 6,  color: 0xf97316, hex: "#f97316", wood: 60, gold: 450, hp: 320, dmg: 38, range: 15, cd: 1.25, desc: "Explosive Splash sphere dealing AoE damage on impact." },
  green_cone:  { name: "Green Cone",            short: "Cone",   unlockWave: 11, color: 0x22c55e, hex: "#22c55e", wood: 50, gold: 405, hp: 280, dmg: 24, range: 16, cd: 0.88, desc: "Venom sphere inflicting Poison damage over time." },
  yellow_pyr:  { name: "Yellow Pyramid",        short: "Pyr",    unlockWave: 16, color: 0xeab308, hex: "#eab308", wood: 60, gold: 495, hp: 300, dmg: 30, range: 15, cd: 1.30, desc: "Shockwave sphere that Stuns enemies for 1.3s." },
  cyan_torus:  { name: "Ice Blue Torus",        short: "Torus",  unlockWave: 21, color: 0x06b6d4, hex: "#06b6d4", wood: 50, gold: 450, hp: 290, dmg: 22, range: 16, cd: 0.90, desc: "Splash Cold sphere chilling & slowing all mobs in 4.2m." },
  pink_prism:  { name: "Pink Pentagonal Prism", short: "Prism",  unlockWave: 26, color: 0xec4899, hex: "#ec4899", wood: 70, gold: 630, hp: 290, dmg: 34, range: 17, cd: 1.10, desc: "Chain sphere ricocheting through up to 8 targets." },
  purple_sph:  { name: "Purple Sphere",         short: "Sphere", unlockWave: 31, color: 0xa855f7, hex: "#a855f7", wood: 80, gold: 810, hp: 330, dmg: 76, range: 19, cd: 1.60, desc: "Void sphere that executes weakened targets (<25% HP)." },
  white_cross: { name: "White Cross",           short: "Cross",  unlockWave: 36, color: 0xf8fafc, hex: "#f8fafc", wood: 60, gold: 540, hp: 360, dmg: 0,  range: 15, cd: 1.15, desc: "Heal aura restoring HP to nearby towers & players." },
  blue_octa:   { name: "Blue Octahedron",       short: "Octa",   unlockWave: 41, color: 0x3b82f6, hex: "#3b82f6", wood: 70, gold: 630, hp: 320, dmg: 0,  range: 15, cd: 1.50, desc: "Buff aura boosting nearby towers' DMG (+30%) & Speed (+20%)." },
  lime_star:   { name: "Lime Star Polyhedron",  short: "Star",   unlockWave: 46, color: 0x84cc16, hex: "#84cc16", wood: 70, gold: 675, hp: 290, dmg: 24, range: 17, cd: 0.30, desc: "Rapid-fire kinetic star spheres." }
};

const WEAPON_ORDER = [
  "club", "axe", "pickaxe", "spear", "bow", "blow_dart",
  "flame_blade", "snowball_gun", "katana", "shotgun", "machine_gun", "laser_gun"
];

const WEAPON_DEFS = {
  club:         { name: "Wooden Club",  type: "melee",  unlockLevel: 1,  color: 0xa16207, dmg: 26, range: 4.0, cd: 0.44, wood: 0,   stone: 0,   meat: 0,  gold: 0,   desc: "Starter club for fending off beasts." },
  axe:          { name: "Stone Axe",    type: "melee",  unlockLevel: 1,  color: 0x94a3b8, dmg: 38, range: 4.2, cd: 0.42, wood: 35,  stone: 18,  meat: 0,  gold: 25,  desc: "Heavy bearded axe — 10x stronger when chopping Wood." },
  pickaxe:      { name: "Pickaxe",      type: "melee",  unlockLevel: 2,  color: 0x94a3b8, dmg: 32, range: 4.2, cd: 0.42, wood: 35,  stone: 24,  meat: 0,  gold: 25,  desc: "Mining pickaxe — 10x stronger when breaking Stones." },
  spear:        { name: "Iron Spear",   type: "melee",  unlockLevel: 3,  color: 0xcbd5e1, dmg: 48, range: 5.2, cd: 0.40, wood: 55,  stone: 35,  meat: 10, gold: 50,  desc: "Long-reach piercing melee spear." },
  bow:          { name: "Arcane Bow",   type: "ranged", unlockLevel: 4,  color: 0x38bdf8, dmg: 44, range: 19,  cd: 0.42, wood: 70,  stone: 30,  meat: 12, gold: 65,  projColor: 0x38bdf8, desc: "High-accuracy arcane arrows." },
  blow_dart:    { name: "Blow Dart",    type: "ranged", unlockLevel: 5,  color: 0x22c55e, dmg: 26, range: 17,  cd: 0.32, wood: 65,  stone: 25,  meat: 14, gold: 60,  projColor: 0x4ade80, poison: true, desc: "Rapid poison darts inflicting Poison DoT." },
  flame_blade:  { name: "Flame Blade",  type: "melee",  unlockLevel: 6,  color: 0xf97316, dmg: 64, range: 4.8, cd: 0.38, wood: 85,  stone: 55,  meat: 18, gold: 95,  desc: "Blazing sword that cleaves nearby animals." },
  snowball_gun: { name: "Snowball Gun", type: "ranged", unlockLevel: 7,  color: 0x7dd3fc, dmg: 30, range: 18,  cd: 0.36, wood: 80,  stone: 50,  meat: 16, gold: 90,  projColor: 0xe0f2fe, slow: true, desc: "Frost snowballs that chill & slow targets by 50%." },
  katana:       { name: "Katana",       type: "melee",  unlockLevel: 8,  color: 0xe2e8f0, dmg: 58, range: 4.8, cd: 0.24, wood: 95,  stone: 75,  meat: 22, gold: 125, crit: 0.35, desc: "Ultra-fast blade with 35% Critical Strike chance." },
  shotgun:      { name: "Shotgun",      type: "ranged", unlockLevel: 9,  color: 0xf59e0b, dmg: 24, range: 13,  cd: 0.62, wood: 110, stone: 85,  meat: 25, gold: 145, projColor: 0xfbbf24, pellets: 5, desc: "5-pellet spread cone for massive close-range burst." },
  machine_gun:  { name: "Machine Gun",  type: "ranged", unlockLevel: 10, color: 0x64748b, dmg: 19, range: 20,  cd: 0.13, wood: 135, stone: 105, meat: 32, gold: 185, projColor: 0xfef08a, desc: "Full-auto stream of high-velocity rounds." },
  laser_gun:    { name: "Laser Gun",    type: "laser",  unlockLevel: 12, color: 0xc084fc, dmg: 34, range: 24,  cd: 0.16, wood: 170, stone: 135, meat: 45, gold: 240, projColor: 0xd946ef, desc: "Hold Left Click to rapid-fire glowing plasma cylinder bursts!" }
};

const MOB_TYPES = [
  { colorName: "Flint",       species: "Rat",        color: 0x78716c, hex: "#d6d3d1", hp: 28,  speed: 6.2, dmg: 15, scale: 0.72, gold: 6,  xp: 12, feature: "rat" },
  { colorName: "Peridot",     species: "Spider",     color: 0x84cc16, hex: "#d9f99d", hp: 31,  speed: 6.6, dmg: 18, scale: 0.78, gold: 6,  xp: 13, feature: "spider" },
  { colorName: "Charoite",    species: "Bat",        color: 0x581c87, hex: "#d8b4fe", hp: 34,  speed: 6.8, dmg: 18, scale: 0.82, gold: 7,  xp: 14, feature: "bat" },
  { colorName: "Citrine",     species: "Wasp",       color: 0xfacc15, hex: "#fef08a", hp: 38,  speed: 7.2, dmg: 21, scale: 0.80, gold: 7,  xp: 14, feature: "wings" },
  { colorName: "Aquamarine",  species: "Hare",       color: 0x38bdf8, hex: "#7dd3fc", hp: 42,  speed: 6.8, dmg: 21, scale: 0.85, gold: 8,  xp: 14, feature: "long_ears" },
  { colorName: "Quartz",      species: "Slime",      color: 0xe2e8f0, hex: "#f8fafc", hp: 48,  speed: 4.8, dmg: 21, scale: 0.88, gold: 8,  xp: 15, feature: "slime" },
  { colorName: "Tanzanite",   species: "Fox",        color: 0x8b5cf6, hex: "#c4b5fd", hp: 52,  speed: 6.4, dmg: 24, scale: 0.90, gold: 9,  xp: 15, feature: "tail" },
  { colorName: "Ruby",        species: "Wolf",       color: 0xef4444, hex: "#fca5a5", hp: 58,  speed: 5.5, dmg: 27, scale: 1.00, gold: 9,  xp: 16, feature: "ears" },
  { colorName: "Pyrite",      species: "Jackal",     color: 0xeab308, hex: "#fde047", hp: 60,  speed: 6.1, dmg: 30, scale: 0.98, gold: 11, xp: 17, feature: "ears" },
  { colorName: "Turquoise",   species: "Lynx",       color: 0x14b8a6, hex: "#5eead4", hp: 64,  speed: 6.7, dmg: 30, scale: 0.96, gold: 11, xp: 18, feature: "ears" },
  { colorName: "Malachite",   species: "Serpent",    color: 0x16a34a, hex: "#4ade80", hp: 68,  speed: 6.3, dmg: 33, scale: 1.05, gold: 12, xp: 19, feature: "serpent" },
  { colorName: "Garnet",      species: "Scorpion",   color: 0xdc2626, hex: "#f87171", hp: 74,  speed: 5.8, dmg: 39, scale: 1.05, gold: 13, xp: 21, feature: "pincers" },
  { colorName: "Lapis",       species: "Panther",    color: 0x312e81, hex: "#818cf8", hp: 78,  speed: 7.0, dmg: 39, scale: 1.02, gold: 14, xp: 22, feature: "tail" },
  { colorName: "Emerald",     species: "Stag",       color: 0x10b981, hex: "#6ee7b7", hp: 82,  speed: 5.4, dmg: 30, scale: 1.18, gold: 11, xp: 19, feature: "antlers" },
  { colorName: "Jasper",      species: "Hyena",      color: 0xb45309, hex: "#fbbf24", hp: 86,  speed: 6.0, dmg: 36, scale: 1.04, gold: 13, xp: 20, feature: "ears" },
  { colorName: "Sapphire",    species: "Boar",       color: 0x3b82f6, hex: "#93c5fd", hp: 92,  speed: 4.5, dmg: 36, scale: 1.15, gold: 12, xp: 20, feature: "tusks" },
  { colorName: "Opal",        species: "Snowman",    color: 0xf8fafc, hex: "#e0f2fe", hp: 96,  speed: 4.3, dmg: 33, scale: 1.15, gold: 14, xp: 22, feature: "snowman" },
  { colorName: "Rhodonite",   species: "Mantis",     color: 0xec4899, hex: "#f9a8d4", hp: 102, speed: 6.5, dmg: 42, scale: 1.10, gold: 15, xp: 23, feature: "scythes" },
  { colorName: "Moonstone",   species: "Owl",        color: 0x94a3b8, hex: "#e2e8f0", hp: 108, speed: 6.2, dmg: 39, scale: 1.08, gold: 15, xp: 24, feature: "wings" },
  { colorName: "Cinnabar",    species: "Salamander", color: 0x991b1b, hex: "#f87171", hp: 114, speed: 5.2, dmg: 45, scale: 1.16, gold: 16, xp: 25, feature: "tail" },
  { colorName: "Carnelian",   species: "Beetle",     color: 0xea580c, hex: "#fb923c", hp: 120, speed: 4.2, dmg: 42, scale: 1.20, gold: 16, xp: 25, feature: "shell" },
  { colorName: "Sulfur",      species: "Basilisk",   color: 0xca8a04, hex: "#fef08a", hp: 125, speed: 5.0, dmg: 48, scale: 1.24, gold: 17, xp: 26, feature: "serpent" },
  { colorName: "Topaz",       species: "Bear",       color: 0xd97706, hex: "#fcd34d", hp: 130, speed: 3.7, dmg: 45, scale: 1.35, gold: 16, xp: 26, feature: "ears" },
  { colorName: "Onyx",        species: "Gargoyle",   color: 0x18181b, hex: "#71717a", hp: 138, speed: 4.9, dmg: 48, scale: 1.28, gold: 18, xp: 28, feature: "wings" },
  { colorName: "Azurite",     species: "Drake",      color: 0x1d4ed8, hex: "#60a5fa", hp: 144, speed: 5.3, dmg: 51, scale: 1.32, gold: 19, xp: 29, feature: "wings" },
  { colorName: "Hematite",    species: "Bison",      color: 0x475569, hex: "#cbd5e1", hp: 150, speed: 3.6, dmg: 51, scale: 1.42, gold: 20, xp: 30, feature: "horns" },
  { colorName: "Sodalite",    species: "Crocodile",  color: 0x1e3a8a, hex: "#93c5fd", hp: 158, speed: 4.1, dmg: 54, scale: 1.38, gold: 21, xp: 31, feature: "jaws" },
  { colorName: "Celestite",   species: "Yeti",       color: 0xbae6fd, hex: "#e0f2fe", hp: 165, speed: 3.5, dmg: 57, scale: 1.45, gold: 22, xp: 32, feature: "yeti" },
  { colorName: "Bismuth",     species: "Manticore",  color: 0xd946ef, hex: "#f5d0fe", hp: 172, speed: 5.1, dmg: 60, scale: 1.44, gold: 23, xp: 34, feature: "tail" },
  { colorName: "Tourmaline",  species: "Rhino",      color: 0x065f46, hex: "#34d399", hp: 178, speed: 3.8, dmg: 60, scale: 1.48, gold: 24, xp: 35, feature: "horns" },
  { colorName: "Amethyst",    species: "Golem",      color: 0xc084fc, hex: "#d8b4fe", hp: 185, speed: 3.2, dmg: 63, scale: 1.50, gold: 25, xp: 36, feature: "golem" },
  { colorName: "Sunstone",    species: "Griffin",    color: 0xf97316, hex: "#fed7aa", hp: 195, speed: 5.6, dmg: 66, scale: 1.54, gold: 27, xp: 38, feature: "wings" },
  { colorName: "Alexandrite", species: "Hydra",      color: 0x4c1d95, hex: "#a78bfa", hp: 210, speed: 3.9, dmg: 72, scale: 1.60, gold: 30, xp: 42, feature: "serpent" },
  { colorName: "Diamond",     species: "Dragon",     color: 0xe0f2fe, hex: "#ffffff", hp: 240, speed: 4.8, dmg: 81, scale: 1.70, gold: 35, xp: 48, feature: "wings" }
];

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
    skillName: "Meteor Storm",
    skillDesc: "Select a ground zone with your mouse to summon waves of falling spherical meteors."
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