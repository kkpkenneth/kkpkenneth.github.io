/********************************************************************
 * items.js
 * Module 3/3: Tiny Overworld Sparkle Sprites (BERRY & STONE) &
 * 44 Color-Coded Floor Items (FLOOR_ITEM_TYPES)
 ********************************************************************/

registerObstacles({
  BERRY: {
    id: 'BERRY', name: 'WILD FLOOR BERRY', walkable: false, obtainable: true,
    palette: { p: '#a855f7', d: '#581c87', l: '#f3e8ff', b: '#0f172a', s: '#e9d5ff', t: '#fde047' },
    grid: [
      "................",
      "................",
      "................",
      "................",
      "................",
      "........s.......",
      "........s.......",
      "......tttts.....",
      "........s.......",
      "........s.......",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  STONE: {
    id: 'STONE', name: 'EVOLUTIONARY STONE', walkable: false, obtainable: true,
    palette: { p: '#a855f7', d: '#581c87', l: '#f3e8ff', b: '#0f172a', s: '#e9d5ff', t: '#ffffff' },
    grid: [
      "................",
      "................",
      "................",
      "................",
      "................",
      "........s.......",
      ".......psp......",
      "......tttts.....",
      ".......psp......",
      "........s.......",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  }
});

const FLOOR_ITEM_TYPES = [
  // --- BERRIES ---
  { id: 'oran_berry',       name: 'ORAN BERRY',       category: 'BERRY', tileKey: 'BERRY', color: '#3b82f6', highlight: '#93c5fd', desc: 'Restored +50 HP to your active partner!' },
  { id: 'sitrus_berry',     name: 'SITRUS BERRY',     category: 'BERRY', tileKey: 'BERRY', color: '#facc15', highlight: '#fef08a', desc: 'Fully restored your active partner\'s HP!' },

  // --- ELEMENTAL EVOLUTION STONES ---
  { id: 'fire_stone',       name: 'FIRE STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'FIRE',        stoneLabel: 'FIRE STONE',       color: '#f97316', highlight: '#fde047', desc: 'Evolves Vulpix, Growlithe, Eevee (into Flareon), Pansear, or Capsakid!' },
  { id: 'water_stone',      name: 'WATER STONE',      category: 'STONE', tileKey: 'STONE', stoneType: 'WATER',       stoneLabel: 'WATER STONE',      color: '#0284c7', highlight: '#7dd3fc', desc: 'Evolves Poliwhirl, Shellder, Staryu, Eevee (into Vaporeon), Lombre, or Panpour!' },
  { id: 'thunder_stone',    name: 'THUNDER STONE',    category: 'STONE', tileKey: 'STONE', stoneType: 'THUNDER',     stoneLabel: 'THUNDER STONE',    color: '#eab308', highlight: '#fef08a', desc: 'Evolves Pikachu, Eevee (into Jolteon), Magneton, Nosepass, Eelektrik, Charjabug, or Tadbulb!' },
  { id: 'leaf_stone',       name: 'LEAF STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'LEAF',        stoneLabel: 'LEAF STONE',       color: '#16a34a', highlight: '#86efac', desc: 'Evolves Gloom, Weepinbell, Exeggcute, Eevee (into Leafeon), Nuzleaf, or Pansage!' },
  { id: 'moon_stone',       name: 'MOON STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'MOON',        stoneLabel: 'MOON STONE',       color: '#a855f7', highlight: '#e9d5ff', desc: 'Evolves Nidorina, Nidorino, Clefairy, Jigglypuff, Eevee (into Umbreon), Skitty, or Munna!' },
  { id: 'sun_stone',        name: 'SUN STONE',        category: 'STONE', tileKey: 'STONE', stoneType: 'SUN',         stoneLabel: 'SUN STONE',        color: '#f59e0b', highlight: '#fef08a', desc: 'Evolves Gloom (into Bellossom), Eevee (into Espeon), Sunkern, Cottonee, Petilil, or Helioptile!' },
  { id: 'ice_stone',        name: 'ICE STONE',        category: 'STONE', tileKey: 'STONE', stoneType: 'ICE',         stoneLabel: 'ICE STONE',        color: '#38bdf8', highlight: '#e0f2fe', desc: 'Evolves Eevee (into Glaceon), Crabrawler, or Cetoddle!' },
  { id: 'shiny_stone',      name: 'SHINY STONE',      category: 'STONE', tileKey: 'STONE', stoneType: 'SHINY',       stoneLabel: 'SHINY STONE',      color: '#f472b6', highlight: '#fce7f3', desc: 'Evolves Eevee (into Sylveon), Togetic, Roselia, Minccino, or Floette!' },
  { id: 'dusk_stone',       name: 'DUSK STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'DUSK',        stoneLabel: 'DUSK STONE',       color: '#4c1d95', highlight: '#c084fc', desc: 'Evolves Murkrow, Misdreavus, Lampent, or Doublade!' },
  { id: 'dawn_stone',       name: 'DAWN STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'DAWN',        stoneLabel: 'DAWN STONE',       color: '#06b6d4', highlight: '#a5f3fc', desc: 'Evolves Kirlia (into Gallade) or Snorunt (into Froslass)!' },
  { id: 'oval_stone',       name: 'OVAL STONE',       category: 'STONE', tileKey: 'STONE', stoneType: 'OVAL',        stoneLabel: 'OVAL STONE',       color: '#fbcfe8', highlight: '#ffffff', desc: 'Evolves Happiny into Chansey!' },

  // --- HELD & TRADE EVOLUTION ITEMS (GENS 2 - 6) ---
  { id: 'linking_cord',     name: 'LINKING CORD',     category: 'STONE', tileKey: 'STONE', stoneType: 'LINK',        stoneLabel: 'LINKING CORD',     color: '#334155', highlight: '#38bdf8', desc: 'Evolves Kadabra, Machoke, Graveler, Haunter, Boldore, Gurdurr, Phantump, or Pumpkaboo!' },
  { id: 'kings_rock',       name: 'KINGS ROCK',       category: 'STONE', tileKey: 'STONE', stoneType: 'KINGS',       stoneLabel: 'KINGS ROCK',       color: '#eab308', highlight: '#ffffff', desc: 'Evolves Poliwhirl (into Politoed) or Slowpoke (into Slowking)!' },
  { id: 'metal_coat',       name: 'METAL COAT',       category: 'STONE', tileKey: 'STONE', stoneType: 'METAL',       stoneLabel: 'METAL COAT',       color: '#94a3b8', highlight: '#f8fafc', desc: 'Evolves Onix (into Steelix), Scyther (into Scizor), or Meltan (into Melmetal)!' },
  { id: 'dragon_scale',     name: 'DRAGON SCALE',     category: 'STONE', tileKey: 'STONE', stoneType: 'DRAGON',      stoneLabel: 'DRAGON SCALE',     color: '#2563eb', highlight: '#93c5fd', desc: 'Evolves Seadra into Kingdra!' },
  { id: 'up_grade',         name: 'UP-GRADE',         category: 'STONE', tileKey: 'STONE', stoneType: 'UPGRADE',     stoneLabel: 'UP-GRADE',         color: '#f43f5e', highlight: '#38bdf8', desc: 'Evolves Porygon into Porygon2!' },
  { id: 'dubious_disc',     name: 'DUBIOUS DISC',     category: 'STONE', tileKey: 'STONE', stoneType: 'DUBIOUS',     stoneLabel: 'DUBIOUS DISC',     color: '#ec4899', highlight: '#38bdf8', desc: 'Evolves Porygon2 into Porygon-Z!' },
  { id: 'deep_sea_tooth',   name: 'DEEP SEA TOOTH',   category: 'STONE', tileKey: 'STONE', stoneType: 'TOOTH',       stoneLabel: 'DEEP SEA TOOTH',   color: '#0284c7', highlight: '#e0f2fe', desc: 'Evolves Clamperl into Huntail!' },
  { id: 'deep_sea_scale',   name: 'DEEP SEA SCALE',   category: 'STONE', tileKey: 'STONE', stoneType: 'SCALE',       stoneLabel: 'DEEP SEA SCALE',   color: '#db2777', highlight: '#7dd3fc', desc: 'Evolves Clamperl into Gorebyss!' },
  { id: 'prism_scale',      name: 'PRISM SCALE',      category: 'STONE', tileKey: 'STONE', stoneType: 'PRISM',       stoneLabel: 'PRISM SCALE',      color: '#f472b6', highlight: '#67e8f9', desc: 'Evolves Feebas into Milotic!' },
  { id: 'protector',        name: 'PROTECTOR',        category: 'STONE', tileKey: 'STONE', stoneType: 'PROTECTOR',   stoneLabel: 'PROTECTOR',        color: '#ea580c', highlight: '#fdba74', desc: 'Evolves Rhydon into Rhyperior!' },
  { id: 'electirizer',      name: 'ELECTIRIZER',      category: 'STONE', tileKey: 'STONE', stoneType: 'ELECTIRIZER', stoneLabel: 'ELECTIRIZER',      color: '#facc15', highlight: '#0f172a', desc: 'Evolves Electabuzz into Electivire!' },
  { id: 'magmarizer',       name: 'MAGMARIZER',       category: 'STONE', tileKey: 'STONE', stoneType: 'MAGMARIZER',  stoneLabel: 'MAGMARIZER',       color: '#b91c1c', highlight: '#fb923c', desc: 'Evolves Magmar into Magmortar!' },
  { id: 'reaper_cloth',     name: 'REAPER CLOTH',     category: 'STONE', tileKey: 'STONE', stoneType: 'REAPER',      stoneLabel: 'REAPER CLOTH',     color: '#475569', highlight: '#e2e8f0', desc: 'Evolves Dusclops into Dusknoir!' },
  { id: 'razor_claw',       name: 'RAZOR CLAW',       category: 'STONE', tileKey: 'STONE', stoneType: 'RAZOR_CLAW',  stoneLabel: 'RAZOR CLAW',       color: '#cbd5e1', highlight: '#ef4444', desc: 'Evolves Sneasel into Weavile or Sneasler!' },
  { id: 'razor_fang',       name: 'RAZOR FANG',       category: 'STONE', tileKey: 'STONE', stoneType: 'RAZOR_FANG',  stoneLabel: 'RAZOR FANG',       color: '#e2e8f0', highlight: '#a855f7', desc: 'Evolves Gligar into Gliscor!' },
  { id: 'whipped_dream',    name: 'WHIPPED DREAM',    category: 'STONE', tileKey: 'STONE', stoneType: 'WHIPPED',     stoneLabel: 'WHIPPED DREAM',    color: '#fdf2f8', highlight: '#f43f5e', desc: 'Evolves Swirlix into Slurpuff!' },
  { id: 'sachet',           name: 'SACHET',           category: 'STONE', tileKey: 'STONE', stoneType: 'SACHET',      stoneLabel: 'SACHET',           color: '#ec4899', highlight: '#fbcfe8', desc: 'Evolves Spritzee into Aromatisse!' },

  // --- REGIONAL & MODERN EVOLUTION ITEMS (GENS 8 - 9 & HISUI) ---
  { id: 'tart_apple',       name: 'TART APPLE',       category: 'STONE', tileKey: 'STONE', stoneType: 'TART_APPLE',  stoneLabel: 'TART APPLE',       color: '#22c55e', highlight: '#ef4444', desc: 'Evolves Applin into Flapple!' },
  { id: 'sweet_apple',      name: 'SWEET APPLE',      category: 'STONE', tileKey: 'STONE', stoneType: 'SWEET_APPLE', stoneLabel: 'SWEET APPLE',      color: '#ef4444', highlight: '#fde047', desc: 'Evolves Applin into Appletun!' },
  { id: 'syrupy_apple',     name: 'SYRUPY APPLE',     category: 'STONE', tileKey: 'STONE', stoneType: 'SYRUP_APPLE', stoneLabel: 'SYRUPY APPLE',     color: '#dc2626', highlight: '#84cc16', desc: 'Evolves Applin into Dipplin!' },
  { id: 'cracked_pot',      name: 'CRACKED POT',      category: 'STONE', tileKey: 'STONE', stoneType: 'CRACKED_POT', stoneLabel: 'CRACKED POT',      color: '#a855f7', highlight: '#f3e8ff', desc: 'Evolves Sinistea into Polteageist!' },
  { id: 'unremarkable_cup', name: 'UNREMARKABLE CUP', category: 'STONE', tileKey: 'STONE', stoneType: 'MATCHA_CUP',  stoneLabel: 'UNREMARKABLE CUP', color: '#84cc16', highlight: '#fef08a', desc: 'Evolves Poltchageist into Sinistcha!' },
  { id: 'strawberry_sweet', name: 'STRAWBERRY SWEET', category: 'STONE', tileKey: 'STONE', stoneType: 'SWEET',       stoneLabel: 'STRAWBERRY SWEET', color: '#f43f5e', highlight: '#fce7f3', desc: 'Evolves Milcery into Alcremie!' },
  { id: 'scroll_of_waters', name: 'SCROLL OF WATERS', category: 'STONE', tileKey: 'STONE', stoneType: 'SCROLL',      stoneLabel: 'SCROLL OF WATERS', color: '#38bdf8', highlight: '#fef3c7', desc: 'Evolves Kubfu into Urshifu!' },
  { id: 'black_augurite',   name: 'BLACK AUGURITE',   category: 'STONE', tileKey: 'STONE', stoneType: 'AUGURITE',    stoneLabel: 'BLACK AUGURITE',   color: '#1c1917', highlight: '#a16207', desc: 'Evolves Scyther into Kleavor!' },
  { id: 'peat_block',       name: 'PEAT BLOCK',       category: 'STONE', tileKey: 'STONE', stoneType: 'PEAT_BLOCK',  stoneLabel: 'PEAT BLOCK',       color: '#78350f', highlight: '#facc15', desc: 'Evolves Ursaring into Ursaluna!' },
  { id: 'auspicious_armor', name: 'AUSPICIOUS ARMOR', category: 'STONE', tileKey: 'STONE', stoneType: 'AUSPICIOUS',  stoneLabel: 'AUSPICIOUS ARMOR', color: '#dc2626', highlight: '#facc15', desc: 'Evolves Charcadet into Armarouge!' },
  { id: 'malicious_armor',  name: 'MALICIOUS ARMOR',  category: 'STONE', tileKey: 'STONE', stoneType: 'MALICIOUS',   stoneLabel: 'MALICIOUS ARMOR',  color: '#4c1d95', highlight: '#38bdf8', desc: 'Evolves Charcadet into Ceruledge!' },
  { id: 'leaders_crest',    name: 'LEADERS CREST',    category: 'STONE', tileKey: 'STONE', stoneType: 'CREST',       stoneLabel: 'LEADERS CREST',    color: '#991b1b', highlight: '#fde047', desc: 'Evolves Bisharp into Kingambit!' },
  { id: 'gimmighoul_coin',  name: 'GIMMIGHOUL COIN',  category: 'STONE', tileKey: 'STONE', stoneType: 'COIN',        stoneLabel: 'GIMMIGHOUL COIN',  color: '#facc15', highlight: '#fef9c3', desc: 'Evolves Gimmighoul into Gholdengo!' },
  { id: 'metal_alloy',      name: 'METAL ALLOY',      category: 'STONE', tileKey: 'STONE', stoneType: 'ALLOY',       stoneLabel: 'METAL ALLOY',      color: '#64748b', highlight: '#38bdf8', desc: 'Evolves Duraludon into Archaludon!' }
];