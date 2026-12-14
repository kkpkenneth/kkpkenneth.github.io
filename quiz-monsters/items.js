/********************************************************************
 * items.js
 * Unified Floor Items Module:
 * - Overworld Sparkle Sprites (BERRY & STONE) & 44 Floor Items (FLOOR_ITEM_TYPES)
 * - Biome-Localized Evolutionary Stone Pools, Spawning, Lookup,
 *   Collection/Evolution Interaction & Overworld Item Rendering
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
      ".......lsl......",
      "......tttts.....",
      ".......lsl......",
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

/********************************************************************
 * FLOOR ITEM LOOKUP, BIOME POOLS, SPAWNING, INTERACTION & RENDERING
 ********************************************************************/

function getFloorItemAt(col, row) {
  if (!Array.isArray(state.floorItems)) return null;
  return state.floorItems.find(it => it.x === col && it.y === row) || null;
}

function getLocalizedStoneIdsForMap(mapObj) {
  if (!mapObj || !Array.isArray(mapObj.rows)) return [];
  const biomeType = getMapBiomeType(mapObj);

  switch (biomeType) {
    case 'SUNNY':
      return ['fire_stone', 'magmarizer', 'auspicious_armor'];
    case 'SANDSTORM':
      return ['sun_stone', 'protector', 'razor_fang','dragon_scale'];
    case 'RAINY':
      return ['water_stone', 'deep_sea_tooth', 'deep_sea_scale', 'prism_scale', 'kings_rock', 'scroll_of_waters'];
    case 'SNOWY':
      return ['ice_stone', 'dawn_stone', 'razor_claw'];
    case 'THUNDERSTORM_ELECTRIC':
      return ['thunder_stone', 'metal_coat', 'electirizer', 'metal_alloy', 'gimmighoul_coin', 'linking_cord','leaders_crest'];
    case 'CLEAR_SKY_GRASSY':
      return ['leaf_stone', 'tart_apple', 'sweet_apple', 'syrupy_apple', 'strawberry_sweet', 'unremarkable_cup', 'peat_block'];
    case 'CLOUDY_PSYCHIC':
      return ['shiny_stone', 'whipped_dream', 'sachet','oval_stone', 'razor_fang', 'up_grade', 'dubious_disc'];
    case 'FOGGY_MISTY':
      return ['moon_stone', 'dusk_stone', 'reaper_cloth', 'black_augurite', 'cracked_pot', 'malicious_armor'];
    default:
      return [];
  }
}

function spawnFloorItemsForCurrentMap() {
  state.floorItems = [];
  const mapObj = getCurrentMap();
  if (!mapObj || typeof FLOOR_ITEM_TYPES === 'undefined') return;

  // Relocate any Ultra Beast or Paradox Pokemon in this map to a fresh random walkable spot first
  randomizeRespawningBossLocationsForCurrentMap();

  const numItems = 3 + Math.floor(Math.random() * 3);
  const preferredCoords = [];
  const fallbackCoords = [];
  const localStoneIds = getLocalizedStoneIdsForMap(mapObj);

  const isAdjacentToTerrainFeature = (x, y) => {
    const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
    return dirs.some(([dx, dy]) => {
      const t = getTileAt(x + dx, y + dy);
      return t !== '.' && t !== 'P' && t !== 'E';
    });
  };

  for (let r = 2; r < MAP_ROWS - 2; r++) {
    for (let c = 2; c < MAP_COLS - 2; c++) {
      if ((c === 13 || c === 14) && (r === 9 || r === 10)) continue;
      const tile = getTileAt(c, r);
      if ((tile === '.' || tile === 'G' || tile === 'F' || tile === 'M' || tile === '~') && !isTileBlocked(c, r)) {
        if (state.playerWorld && state.playerWorld.gridX === c && state.playerWorld.gridY === r) continue;
        if (tile === 'G' || tile === 'F' || tile === 'M' || tile === '~' || isAdjacentToTerrainFeature(c, r)) {
          preferredCoords.push({ x: c, y: r });
        } else {
          fallbackCoords.push({ x: c, y: r });
        }
      }
    }
  }

  const candidatePool = preferredCoords.length >= numItems
    ? preferredCoords
    : preferredCoords.concat(fallbackCoords);

  const stonePool = localStoneIds.length > 0
    ? FLOOR_ITEM_TYPES.filter(it => it.category === 'STONE' && localStoneIds.includes(it.id))
    : [];
  const berryPool = FLOOR_ITEM_TYPES.filter(it => it.category === 'BERRY');

  for (let i = 0; i < numItems && candidatePool.length > 0; i++) {
    const randIdx = Math.floor(Math.random() * candidatePool.length);
    const coord = candidatePool.splice(randIdx, 1)[0];
    const isStone = stonePool.length > 0 && berryPool.length > 0 ? (Math.random() < 0.48) : (stonePool.length > 0);
    const pool = isStone ? stonePool : (berryPool.length > 0 ? berryPool : stonePool);
    if (!pool || pool.length === 0) continue;
    const chosenItem = pool[Math.floor(Math.random() * pool.length)];

    state.floorItems.push({
      x: coord.x,
      y: coord.y,
      ...chosenItem
    });
  }
}

function interactWithFloorItem(item) {
  if (!item) return;
  const partner = typeof getActivePlayer === 'function' ? getActivePlayer() : null;
  if (!partner) return;

  if (item.category === 'BERRY') {
    state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
    sfx.heal();
    if (item.id === 'oran_berry') {
      partner.hp = Math.min(partner.maxHp, partner.hp + 50);
      setOverworldDialogue(`Collected ${item.name}! ${partner.name} recovered +50 HP! (${partner.hp}/${partner.maxHp})`, item.name, 'BERRY COLLECTED');
    } else if (item.id === 'sitrus_berry') {
      partner.hp = partner.maxHp;
      setOverworldDialogue(`Collected ${item.name}! ${partner.name}'s HP was fully restored!`, item.name, 'BERRY COLLECTED');
    }
  } else if (item.category === 'STONE') {
    const oldName = partner.name;
    const evolvedMsg = (typeof tryStoneEvolution === 'function') ? tryStoneEvolution(partner, item) : null;
    if (evolvedMsg) {
      if (typeof deduplicateDexKeepNewest === 'function') deduplicateDexKeepNewest();
      state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
      setOverworldDialogue(`Used ${item.name} with ${oldName}! ${evolvedMsg}`, 'STONE EVOLUTION!', item.name);
      const playerWrapper = document.getElementById('playerSpriteWrapper');
      if (playerWrapper && typeof renderMonsterSVG === 'function') {
        playerWrapper.innerHTML = renderMonsterSVG(getActivePlayer());
      }
      checkMilestoneUnlocks();
    } else {
      state.floorItems = (state.floorItems || []).filter(it => !(it.x === item.x && it.y === item.y));
      sfx.wrongBuzzer();
      setOverworldDialogue(`The ${item.name} shattered and nothing happened. (${partner.name} cannot evolve with ${item.name}!)`, 'STONE SHATTERED', item.name);
    }
  }

  syncAllUI();
  updateOverworldHUD();
  if (typeof saveGameProgress === 'function') saveGameProgress();
}

function drawFloorItemSpritesOnCanvas(ctx, animTick) {
  if (!Array.isArray(state.floorItems) || state.floorItems.length === 0) return;
  const bob = Math.floor(animTick / 350) % 2 === 0 ? 0 : -2;

  state.floorItems.forEach(item => {
    const dx = item.x * TILE_SIZE;
    const dy = item.y * TILE_SIZE + bob;
    const tileKey = item.tileKey || (item.category === 'STONE' ? 'STONE' : 'BERRY');
    const obsDef = (typeof OBSTACLE_DEFS !== 'undefined') ? OBSTACLE_DEFS[tileKey] : null;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.fillRect(dx + 11, item.y * TILE_SIZE + 22, 10, 3);

    if (obsDef && typeof drawBitmap16 === 'function') {
      const itemPalette = {
        ...obsDef.palette,
        t: item.color || obsDef.palette.t,
        s: item.highlight || obsDef.palette.s
      };
      drawBitmap16(ctx, obsDef.grid, itemPalette, dx, dy, TILE_SIZE, false);
    } else {
      ctx.fillStyle = item.color || '#3b82f6';
      ctx.fillRect(dx + 12, dy + 12, 8, 8);
    }
  });
}