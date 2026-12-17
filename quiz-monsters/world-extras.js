/********************************************************************
 * world-extras.js
 * Module 6/6: Country Chef NPCs, Overworld Legendaries / Ultra Beasts /
 * Paradox Pokemon Distribution & Regional Water/Deep-Sea Encounters
 * (Load LAST after all regional map files)
 ********************************************************************/

/********************************************************************
 * COUNTRY CHEF NPCs (24 COUNTRIES ACROSS EAST ASIA, WEST EUROPE & NORTH AMERICA)
 ********************************************************************/
const COUNTRY_CHEF_NPCS = {
  // --- EAST ASIA (8 COUNTRIES / TERRITORIES) ---
  HONG_KONG: {
    id: 'chef_country_hk', name: 'CHEF MAK (HONG KONG)', topic: 'COUNTRY CHEF • WONTON NOODLES & HAR GOW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f8fafc',
    fact: "CHEF MAK: Hong Kong's signature dishes are Cantonese Har Gow and Wonton Noodles! Har Gow wraps fresh shrimp, bamboo shoots, and pork fat in a translucent wheat-and-tapioca starch skin, while Wonton broth is simmered from roasted flounder, pork bones, yellow chives, and egg noodles!"
  },
  MACAU: {
    id: 'chef_country_mo', name: 'CHEF AFONSO (MACAU)', topic: 'COUNTRY CHEF • MINCHI & PASTEIS DE NATA', x: 13, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef3c7',
    fact: "CHEF AFONSO: Macau's iconic Macanese dish is Minchi alongside Pasteis de Nata! Minchi sautes minced beef or pork with cubed fried potatoes, onions, garlic, soy sauce, Worcestershire sauce, and molasses, topped with a sunny-side-up egg over white rice!"
  },
  CHINA: {
    id: 'chef_country_cn', name: 'CHEF DONGPO (CHINA)', topic: 'COUNTRY CHEF • PEKING ROAST DUCK', x: 16, y: 12,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#fee2e2',
    fact: "CHEF DONGPO: China's imperial signature dish is Peking Roast Duck! A whole duck is glazed with maltose syrup, five-spice, and vinegar, air-dried, and roasted over fruitwood until crispy, then wrapped in thin wheat pancakes with scallions, cucumber, and sweet bean sauce (Tianmianjiang)!"
  },
  TAIWAN: {
    id: 'chef_country_tw', name: 'CHEF LIN (TAIWAN)', topic: 'COUNTRY CHEF • TAIWANESE BEEF NOODLE SOUP', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF LIN: Taiwan's national comfort dish is Red-Braised Beef Noodle Soup (Niu Rou Mian)! We slow-simmer beef shank with spicy broad-bean paste (Doubanjiang), soy sauce, star anise, ginger, garlic, and tomatoes, served over chewy wheat noodles with bok choy and pickled mustard greens!"
  },
  JAPAN: {
    id: 'chef_country_jp', name: 'CHEF JIRO (JAPAN)', topic: 'COUNTRY CHEF • TAKOYAKI & KATSUO NO TATAKI', x: 13, y: 11,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f1f5f9',
    fact: "CHEF JIRO: In Japan we celebrate Osaka Takoyaki and Kochi Katsuo no Tataki! Takoyaki grills dashi-seasoned wheat batter around diced octopus (tako), pickled red ginger (beni shoga), tenkasu tempura scraps, and green onions; Katsuo no Tataki sears skipjack tuna over straw fire with garlic, ginger, and ponzu!"
  },
  SOUTH_KOREA: {
    id: 'chef_country_kr', name: 'CHEF MIN-JUN (SOUTH KOREA)', topic: 'COUNTRY CHEF • BIBIMBAP & KIMCHI', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffe4e6',
    fact: "CHEF MIN-JUN: South Korea's classic dish is Dolsot Bibimbap with Napa Kimchi! Steamed white rice is topped with sauteed fernbrake, spinach, bean sprouts, julienned carrots, shiitake mushrooms, marinated bulgogi beef, a raw egg yolk, toasted sesame oil, and fermented red chili paste (Gochujang)!"
  },
  MONGOLIA: {
    id: 'chef_country_mn', name: 'CHEF TEMUULEN (MONGOLIA)', topic: 'COUNTRY CHEF • KHUUSHUUR & BUUZ', x: 13, y: 11,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF TEMUULEN: Across the Mongolian steppe, our most famous dishes are Buuz and Khuushuur! We knead wheat flour and water into dough pockets filled with minced mutton or beef, wild steppe onion, garlic, salt, and black pepper, then steam or pan-fry them until golden!"
  },
  NORTH_KOREA: {
    id: 'chef_country_kp', name: 'UNIFORM CHEF #07 (NORTH KOREA)', topic: 'COUNTRY CHEF • PYONGYANG NAENGMYEON', x: 13, y: 11,
    skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626',
    fact: "UNIFORM CHEF #07: Even the kitchen brigade wears the uniform! Our most famous dish is Pyongyang Raengmyon (Cold Buckwheat Noodles), made from buckwheat and sweet potato starch noodles in an icy beef-and-pheasant broth with dongchimi radish water, sliced Korean pear, cucumber, and half a boiled egg!"
  },

  // --- WEST EUROPE (8 COUNTRIES) ---
  UK: {
    id: 'chef_country_uk', name: 'CHEF GORDON (UK)', topic: 'COUNTRY CHEF • FISH AND CHIPS', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e2e8f0',
    fact: "CHEF GORDON: Britain's iconic dish is Fish and Chips! Fresh Atlantic cod or haddock fillets are dipped in a cold batter of wheat flour, baking powder, and sparkling beer or water, deep-fried until crisp alongside thick-cut Maris Piper potato chips, crushed marrowfat mushy peas, and malt vinegar!"
  },
  IRELAND: {
    id: 'chef_country_ie', name: 'CHEF SIOBHAN (IRELAND)', topic: 'COUNTRY CHEF • TRADITIONAL IRISH STEW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#dcfce7',
    fact: "CHEF SIOBHAN: Ireland's national dish is Traditional Irish Lamb Stew (Stobhach Gaelach)! We slow-braise pasture-raised lamb shoulder with floury potatoes, carrots, onions, leeks, pearl barley, fresh thyme, and parsley in rich stock until the potatoes naturally thicken the gravy!"
  },
  FRANCE: {
    id: 'chef_country_fr', name: 'CHEF ESCOFFIER (FRANCE)', topic: 'COUNTRY CHEF • BOEUF BOURGUIGNON', x: 13, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#f8fafc',
    fact: "CHEF ESCOFFIER: France's celebrated classic is Boeuf Bourguignon! Charolais beef is slowly braised in red Burgundy wine and beef stock with smoked lardons (bacon), pearl onions, button mushrooms, carrots, garlic, and a bouquet garni of thyme and bay leaf!"
  },
  GERMANY: {
    id: 'chef_country_de', name: 'CHEF HANS (GERMANY)', topic: 'COUNTRY CHEF • SAUERBRATEN & SPATZLE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef9c3',
    fact: "CHEF HANS: Germany's signature roast is Rheinischer Sauerbraten with Spatzle! Beef is marinated for days in wine vinegar, water, juniper berries, cloves, bay leaves, and onions, then braised and served with egg-and-flour Spatzle noodles and braised red cabbage (Rotkohl)!"
  },
  SPAIN: {
    id: 'chef_country_es', name: 'CHEF FERRAN (SPAIN)', topic: 'COUNTRY CHEF • PAELLA DE ARROZ NEGRO & GAZPACHO', x: 13, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF FERRAN: In Spain we love Paella de Arroz Negro, Salmorejo, and Andalusian Gazpacho! Arroz Negro simmers short-grain Bomba rice in seafood stock with cuttlefish, squid ink, prawns, garlic, olive oil, and paprika; Gazpacho and Salmorejo blend ripe tomatoes, extra-virgin olive oil, garlic, bread, and sherry vinegar!"
  },
  PORTUGAL: {
    id: 'chef_country_pt', name: 'CHEF AVILLEZ (PORTUGAL)', topic: 'COUNTRY CHEF • BACALHAU A BRAS & FRANCESINHA', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#dbeafe',
    fact: "CHEF AVILLEZ: Welcome to Portugal! Our most famous dish is Bacalhau a Bras (and Porto's Francesinha)! We shred desalted Atlantic cod (bacalhau) and bind it over low heat with thinly sliced matchstick potatoes, caramelized onions, garlic, extra-virgin olive oil, lightly scrambled eggs, black olives, and fresh parsley!"
  },
  NETHERLANDS: {
    id: 'chef_country_nl', name: 'CHEF PIETER (NETHERLANDS)', topic: 'COUNTRY CHEF • STAMPPOT & STROOPWAFELS', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffedd5',
    fact: "CHEF PIETER: The Netherlands' heartiest dish is Boerenkool Stamppot! Floury potatoes are boiled and mashed together with finely chopped curly kale, butter, and milk, served steaming hot with a smoked Rookworst sausage and a pool of savory gravy!"
  },
  BELGIUM: {
    id: 'chef_country_be', name: 'CHEF BENOIT (BELGIUM)', topic: 'COUNTRY CHEF • MOULES-FRITES & CARBONADE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef3c7',
    fact: "CHEF BENOIT: Belgium's national dish is Moules-Frites! Fresh North Sea black mussels are steamed in white wine with shallots, celery, garlic, parsley, and butter, served alongside twice-fried Bintje potatoes cooked first at low heat and crisped at high heat!"
  },

  // --- NORTH AMERICA & CARIBBEAN (8 COUNTRIES) ---
  CANADA: {
    id: 'chef_country_ca', name: 'CHEF MARTIN (CANADA)', topic: 'COUNTRY CHEF • QUEBEC POUTINE', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fee2e2',
    fact: "CHEF MARTIN: Canada's iconic dish is Quebecois Poutine! Crispy hand-cut Russet potato fries are topped with fresh, squeaky cheddar cheese curds and smothered in hot brown beef-and-chicken gravy thickened with a toasted wheat flour roux!"
  },
  USA: {
    id: 'chef_country_us', name: 'CHEF TERESSA (USA)', topic: 'COUNTRY CHEF • BUFFALO WINGS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF TERESSA: America's favorite game-day dish is crispy Buffalo Wings! Unbreaded chicken wings (flats and drumettes) are deep-fried until the skin renders crisp, then tossed in a glossy emulsion of aged cayenne pepper hot sauce, melted butter, white vinegar, Worcestershire sauce, and garlic powder, served with celery sticks and blue cheese dressing!"
  },
  MEXICO: {
    id: 'chef_country_mx', name: 'CHEF ENRIQUE (MEXICO)', topic: 'COUNTRY CHEF • MOLE POBLANO & TACOS', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#dcfce7',
    fact: "CHEF ENRIQUE: Mexico's culinary masterpiece is Mole Poblano with corn tortillas! Over 20 ingredients—including mulato, pasilla, and ancho chilies, toasted sesame seeds, pumpkin seeds, almonds, plantains, cinnamon, tomatoes, and dark cacao chocolate—are ground into a rich sauce over turkey or chicken!"
  },
  CUBA: {
    id: 'chef_country_cu', name: 'CHEF PALADAR (CUBA)', topic: 'COUNTRY CHEF • ROPA VIEJA & MOROS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef9c3',
    fact: "CHEF PALADAR: Cuba's national dish is Ropa Vieja! Flank steak is simmered until shreddable in a Criollo sofrito sauce of bell peppers, onions, garlic, plum tomatoes, cumin, oregano, bay leaves, and dry white wine, served with black beans, white rice, and fried sweet plantains (Maduros)!"
  },
  HAITI: {
    id: 'chef_country_ht', name: 'CHEF NADEGE (HAITI)', topic: 'COUNTRY CHEF • GRIOT, PIKLIZ & DIRI DJONDJON', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffe4e6',
    fact: "CHEF NADEGE: Haiti's beloved feast is Griot with Pikliz and Diri ak Djondjon! Pork shoulder is marinated in sour Seville orange juice, Epis (blended scallions, garlic, peppers, and herbs), boiled, and fried crisp, served with fiery pickled cabbage-carrot-habanero Pikliz and black mushroom rice!"
  },
  JAMAICA: {
    id: 'chef_country_jm', name: 'CHEF RASTA LEVI (JAMAICA)', topic: 'COUNTRY CHEF • ACKEE & SALTFISH & JERK', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF RASTA LEVI: Jamaica's national dish is Ackee and Saltfish alongside Jerk Chicken! Sun-ripened Ackee fruit pods are sauteed with flaked salted cod, Scotch bonnet peppers, onions, tomatoes, sweet bell peppers, and thyme; while Jerk seasoning combines allspice (pimento) and Scotch bonnets!"
  },
  BAHAMAS: {
    id: 'chef_country_bs', name: 'CHEF SHERELLE (BAHAMAS)', topic: 'COUNTRY CHEF • CONCH SALAD & BAHAMA MAMA', x: 16, y: 8,
    skinColor: '#784212', hatColor: '#ffffff', shirtColor: '#fce7f3',
    fact: "CHEF SHERELLE: Right here in Nassau, our signature dish is Tropical Conch Salad paired with a Bahama Mama! We dice fresh raw Queen Conch and marinate it in freshly squeezed lime and sour orange juice with diced green bell peppers, ripe tomatoes, onions, cucumber, and goat pepper!"
  },
  DOMINICAN_REPUBLIC: {
    id: 'chef_country_do', name: 'CHEF ESPERANZA (DOMINICAN REP.)', topic: 'COUNTRY CHEF • LA BANDERA & SANCOCHO', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF ESPERANZA: The Dominican Republic's daily pride is La Bandera Dominicana and Sancocho! La Bandera combines white rice, red kidney beans stewed with pumpkin (auyama), oregano, and cilantro, and braised chicken or beef, served with crispy twice-fried green plantains (Tostones)!"
  }
};

(function registerCountryChefs() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(COUNTRY_CHEF_NPCS).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    const chef = COUNTRY_CHEF_NPCS[mapKey];
    if (!mapObj.npcs.some(n => n.id === chef.id)) {
      mapObj.npcs.push(chef);
    }
  });
})();

/********************************************************************
 * OVERWORLD DISTRIBUTION FOR ALL REMAINING LEGENDARIES, MYTHICALS,
 * ULTRA BEASTS & PARADOX POKEMON (GEN 4 - GEN 9)
 ********************************************************************/
const REMAINING_OVERWORLD_LEGENDARIES_BY_MAP = {
  // --- CHROMA ARCHIPELAGO ---
  TUNDRA: [
    { monsterId: 'uxie',         name: 'KNOWLEDGE UXIE',        x: 10, y: 8,  fact: "(Uxie embodies knowledge and memory formation in the brain's cortex!)" },
    { monsterId: 'arceus',       name: 'ALPHA ARCEUS',          x: 13, y: 11, fact: "(Arceus shaped the cosmos with 1,000 arms at the dawn of spacetime!)" }
  ],
  TAIGA: [
    { monsterId: 'enamorus',     name: 'HERALD ENAMORUS',       x: 17, y: 8,  fact: "(Enamorus brings the spring thaw across the northern taiga!)" }
  ],
  LAKE: [
    { monsterId: 'azelf',        name: 'WILLPOWER AZELF',       x: 10, y: 8,  fact: "(Azelf sleeps at the bottom of Indigo Lake to maintain the world's willpower!)" }
  ],
  ZONE: [
    { monsterId: 'miraidon',     name: 'IRON SERPENT MIRAIDON', x: 17, y: 8,  fact: "(Miraidon propels itself with quark-drive plasma thrusters from the future!)" }
  ],
  CAVE: [
    { monsterId: 'giratina',     name: 'RENEGADE GIRATINA',     x: 13, y: 14, fact: "(Giratina gazes from the Distortion World where antimatter and gravity invert!)" }
  ],
  DESERT: [
    { monsterId: 'landorus',     name: 'ABUNDANCE LANDORUS',    x: 13, y: 11, fact: "(Landorus enriches arid desert soil with nitrogen and phosphorus nutrients!)" }
  ],
  SHRUBLAND: [
    { monsterId: 'cresselia',    name: 'LUNAR CRESSELIA',       x: 13, y: 4,  fact: "(Cresselia's veil releases glowing particles that dispel nightmares!)" },
    { monsterId: 'mesprit',      name: 'EMOTION MESPRIT',       x: 13, y: 8,  fact: "(Mesprit taught humankind the nobility of sorrow, pain, and joy!)" }
  ],
  JUNGLE: [
    { monsterId: 'xerneas',      name: 'LIFE XERNEAS',          x: 13, y: 11, spawnOnGreenGrass: true, fact: "(When Xerneas's horns shine in seven colors, it shares eternal life energy!)" }
  ],
  VOLCANO: [
    { monsterId: 'reshiram',     name: 'VAST WHITE RESHIRAM',   x: 13, y: 10, fact: "(Reshiram's turbo-jet tail flares with thermal energy that shifts global weather!)" }
  ],
  OCEAN: [
    { monsterId: 'walking_wake', name: 'PARADOX WALKING WAKE',  x: 13, y: 11, fact: "(Walking Wake bipedal hydro-strider from a prehistoric aquatic era!)" }
  ],
  ABYSS: [
    { monsterId: 'darkrai',      name: 'PITCH-BLACK DARKRAI',   x: 16, y: 7,  fact: "(Darkrai casts protective shadows on moonless nights above the abyss!)" }
  ],
  DISTRICT: [
    { monsterId: 'yveltal',      name: 'DESTRUCTION YVELTAL',   x: 13, y: 8,  fact: "(Yveltal spreads its crimson wings in the dark urban night!)" },
    { monsterId: 'marshadow',    name: 'GLOOMDWEL MARSHADOW',   x: 13, y: 11, fact: "(Marshadow slips into shadows to copy the martial arts of any challenger!)" }
  ],

  // --- EAST ASIA REGION ---
  HONG_KONG: [
    { monsterId: 'zeraora',      name: 'THUNDERCLAP ZERAORA',   x: 13, y: 6,  fact: "(Zeraora rides electromagnetic fields at the speed of lightning!)" }
  ],
  MACAU: [
    { monsterId: 'victini',      name: 'VICTORY VICTINI',       x: 13, y: 8,  fact: "(Victini generates infinite energy and brings victory to any trainer it befriends!)" }
  ],
  CHINA: [
    { monsterId: 'kubfu',        name: 'WUSHU KUBFU',           x: 10, y: 8,  fact: "(Kubfu trains rigorously in martial arts high in the misty mountain temples!)" },
    { monsterId: 'urshifu',      name: 'WUSHU URSHIFU',         x: 16, y: 8,  fact: "(Urshifu masters both the single-strike and rapid-strike kung fu styles!)" },
    { monsterId: 'ting_lu',      name: 'RUIN TING-LU',          x: 15, y: 14, fact: "(Ting-Lu's ancient bronze vessel can cleave 150-foot fissures into the earth!)" }
  ],
  TAIWAN: [
    { monsterId: 'ogerpon',      name: 'MASK OGERPON',          x: 10, y: 8,  fact: "(Ogerpon dances among the mountain blossoms wearing its sparkling Teal Mask!)" }
  ],
  JAPAN: [
    { monsterId: 'okidogi',      name: 'RETAINER OKIDOGI',      x: 10, y: 11, fact: "(Okidogi gained immense muscular strength from its toxic chain!)" },
    { monsterId: 'munkidori',    name: 'RETAINER MUNKIDORI',    x: 13, y: 8,  fact: "(Munkidori's psychic foresight lets it predict every move from a safe distance!)" },
    { monsterId: 'fezandipiti',  name: 'RETAINER FEZANDIPITI',  x: 16, y: 11, fact: "(Fezandipiti flaps its glossy wings to scatter enchanting pheromones!)" }
  ],
  SOUTH_KOREA: [
    { monsterId: 'meloetta',     name: 'MELODY MELOETTA',       x: 10, y: 8,  fact: "(Meloetta's soprano aria controls the emotions of everyone who hears its song!)" },
    { monsterId: 'regieleki',    name: 'ELECTRON REGIELEKI',    x: 16, y: 8,  fact: "(Regieleki is a living cluster of pure electrical energy bound by insulating rings!)" }
  ],
  MONGOLIA: [
    { monsterId: 'zekrom',       name: 'DEEP BLACK ZEKROM',     x: 16, y: 8,  fact: "(Zekrom's tail functions as a giant electromagnetic turbine generator!)" }
  ],
  NORTH_KOREA: [
    { monsterId: 'stakataka',    name: 'UB ASSEMBLY STAKATAKA', x: 13, y: 11, fact: "(Stakataka is an Ultra Beast formed from 150 stone-like lifeforms stacked into a fortress!)" }
  ],

  // --- WEST EUROPE REGION ---
  UK: [
    { monsterId: 'zacian',       name: 'CROWNED ZACIAN',        x: 11, y: 11, fact: "(Zacian's gleaming fairy blade can cleave through any dragon's armor in a single flash!)" },
    { monsterId: 'zamazenta',    name: 'CROWNED ZAMAZENTA',     x: 16, y: 11, fact: "(Zamazenta's golden aegis shield deflects even the most powerful attacks!)" },
    { monsterId: 'eternatus',    name: 'DYNAMAX ETERNATUS',     x: 13, y: 6,  fact: "(Eternatus fell to Galar inside a meteor 20,000 years ago, radiating Dynamax energy!)" }
  ],
  IRELAND: [
    { monsterId: 'calyrex',      name: 'HIGH KING CALYREX',     x: 10, y: 8,  fact: "(Calyrex ruled the ancient emerald isles and can make entire forests bloom overnight!)" },
    { monsterId: 'spectrier',    name: 'SWIFT SPECTRIER',       x: 16, y: 11, fact: "(Spectrier gallops through the midnight mist, probing surroundings with its sixth sense!)" }
  ],
  FRANCE: [
    { monsterId: 'diancie',      name: 'JEWEL DIANCIE',         x: 13, y: 11, fact: "(Diancie compresses airborne carbon atoms between its hands to create pure diamonds!)" },
    { monsterId: 'zygarde',      name: 'ORDER ZYGARDE',         x: 16, y: 8,  fact: "(Zygarde monitors the balance of the regional ecosystem from deep within caves!)" }
  ],
  GERMANY: [
    { monsterId: 'iron_valiant', name: 'PARADOX IRON VALIANT',  x: 10, y: 8,  fact: "(Iron Valiant is a futuristic cybernetic knight combining Gardevoir and Gallade!)" },
    { monsterId: 'iron_crown',   name: 'PARADOX IRON CROWN',    x: 16, y: 11, fact: "(Iron Crown launches glowing tachyon blades from its metallic horns!)" }
  ],
  SPAIN: [
    { monsterId: 'koraidon',     name: 'WINGED KING KORAIDON',  x: 13, y: 11, fact: "(Koraidon's ancient pulse powers its feathered crest with prehistoric strength!)" },
    { monsterId: 'iron_jugulis', name: 'PARADOX IRON JUGULIS',  x: 20, y: 8,  fact: "(Iron Jugulis is a futuristic three-headed cyber-dragon that rules the skies!)" }
  ],
  PORTUGAL: [
    { monsterId: 'roaring_moon', name: 'PARADOX ROARING MOON',  x: 13, y: 11, fact: "(Roaring Moon soars on crescent wings reminiscent of a primordial mega-dragon!)" }
  ],
  NETHERLANDS: [
    { monsterId: 'iron_leaves',  name: 'PARADOX IRON LEAVES',   x: 10, y: 8,  fact: "(Iron Leaves wields photonic psi-blades atop its polished metallic frame!)" }
  ],
  BELGIUM: [
    { monsterId: 'meltan',       name: 'HEX NUT MELTAN',        x: 10, y: 8,  fact: "(Meltan's liquid gallium-steel body dissolves and absorbs raw metal ore!)" },
    { monsterId: 'melmetal',     name: 'TITAN MELMETAL',        x: 16, y: 11, fact: "(Melmetal was worshipped 3,000 years ago for its ability to forge iron from nothing!)" }
  ],

  // --- NORTH AMERICA & CARIBBEAN ---
  CANADA: [
    { monsterId: 'glastrier',    name: 'FIERCE GLASTRIER',      x: 13, y: 6,  fact: "(Glastrier's hooves freeze the ground solid with belligerent sub-zero power!)" },
    { monsterId: 'chien_pao',    name: 'RUIN CHIEN-PAO',        x: 18, y: 8,  fact: "(Chien-Pao's broken sword fangs whip up avalanches of powdery snow!)" }
  ],
  USA: [
    { monsterId: 'iron_hands',   name: 'PARADOX IRON HANDS',    x: 10, y: 8,  fact: "(Iron Hands can hurl a giant truck with a single plasma-charged palm thrust!)" },
    { monsterId: 'iron_thorns',  name: 'PARADOX IRON THORNS',   x: 10, y: 12, fact: "(Iron Thorns is a futuristic mecha-titan armed with high-voltage dorsal spines!)" }
  ],
  MEXICO: [
    { monsterId: 'gouging_fire', name: 'PARADOX GOUGING FIRE',  x: 16, y: 12, fact: "(Gouging Fire's crowned horns erupt with primordial volcanic magma!)" }
  ],
  BAHAMAS: [
    { monsterId: 'scream_tail',  name: 'PARADOX SCREAM TAIL',   x: 10, y: 8,  fact: "(Scream Tail is an ancient ancestor of Jigglypuff from a billion years ago!)" }
  ],
  CUBA: [
    { monsterId: 'slither_wing', name: 'PARADOX SLITHER WING',  x: 10, y: 8,  fact: "(Slither Wing is a primordial bipedal Volcarona covered in warm fiery scales!)" }
  ],
  JAMAICA: [
    { monsterId: 'blacephalon',  name: 'UB BURST BLACEPHALON',  x: 10, y: 8,  fact: "(Blacephalon dazzles foes with neon fireworks before detonating its own sparkling head!)" }
  ],
  HAITI: [
    { monsterId: 'flutter_mane', name: 'PARADOX FLUTTER MANE',  x: 10, y: 8,  fact: "(Flutter Mane's ghostly pterosaur ribbons drift through ancient mountain fortresses!)" }
  ],
  DOMINICAN_REPUBLIC: [
    { monsterId: 'regidrago',    name: 'DRAGON ORB REGIDRAGO',  x: 10, y: 8,  fact: "(Regidrago's arms are forged from crystallized ancient dragon-energy!)" }
  ],

  // --- SOUTHERN AFRICA ---
  SOUTH_AFRICA: [
    { monsterId: 'solgaleo',     name: 'SUNNE SOLGALEO',        x: 16, y: 11, fact: "(Solgaleo's body shines like a miniature main-sequence star undergoing nuclear fusion above the southern mesa!)" },
    { monsterId: 'great_tusk',   name: 'PARADOX GREAT TUSK',    x: 20, y: 8,  fact: "(Great Tusk is a prehistoric mammoth-donphan with colossal armored tusks!)" }
  ],
  LESOTHO: [
    { monsterId: 'tornadus',     name: 'CYCLONE TORNADUS',      x: 16, y: 11, fact: "(Tornadus whips up 200 mph jet-stream gales across the high-altitude highland plateau!)" },
    { monsterId: 'raging_bolt',  name: 'PARADOX RAGING BOLT',   x: 10, y: 8,  fact: "(Raging Bolt stretches its towering neck into the thunderclouds of the sky kingdom!)" }
  ],
  ESWATINI: [
    { monsterId: 'regigigas',    name: 'COLOSSAL REGIGIGAS',    x: 16, y: 11, fact: "(Regigigas towed the continents into place using immense tectonic force near the ancient granite monolith!)" },
    { monsterId: 'brute_bonnet', name: 'PARADOX BRUTE BONNET',  x: 10, y: 8,  fact: "(Brute Bonnet combines dinosaurian ferocity with ancient spore caps!)" }
  ],
  BOTSWANA: [
    { monsterId: 'keldeo',       name: 'COLT KELDEO',           x: 10, y: 8,  fact: "(Keldeo jets water from its hooves to gallop across the Okavango floodplains via hydro-propulsion!)" },
    { monsterId: 'virizion',     name: 'MEADOW VIRIZION',       x: 16, y: 11, fact: "(Virizion darts across lush delta grasslands faster than the eye can follow!)" }
  ],
  NAMIBIA: [
    { monsterId: 'hoopa',        name: 'DJINN HOOPA',           x: 10, y: 8,  fact: "(Hoopa's golden rings warp spacetime to teleport objects across desert dunes!)" },
    { monsterId: 'sandy_shocks', name: 'PARADOX SANDY SHOCKS',  x: 16, y: 12, fact: "(Sandy Shocks walks on magnetic iron-filings legs across the ancient red dunes!)" }
  ],
  ZIMBABWE: [
    { monsterId: 'terrakion',    name: 'CAVERN TERRAKION',      x: 16, y: 11, fact: "(Terrakion's charge can shatter the thickest granite ramparts among the ancient ruins!)" },
    { monsterId: 'iron_boulder', name: 'PARADOX IRON BOULDER',  x: 10, y: 8,  fact: "(Iron Boulder charges with solar-charged chrome horns through granite ruins!)" }
  ],
  ZAMBIA: [
    { monsterId: 'volcanion',    name: 'STEAM VOLCANION',       x: 10, y: 8,  fact: "(Volcanion flash-vaporizes river mist into superheated high-pressure steam jets above the thundering falls!)" },
    { monsterId: 'thundurus',    name: 'BOLT THUNDURUS',        x: 16, y: 11, fact: "(Thundurus discharges megavolt lightning bolts from towering storm clouds over the gorge!)" }
  ],
  MOZAMBIQUE: [
    { monsterId: 'tapu_fini',    name: 'GUARDIAN TAPU FINI',    x: 10, y: 8,  fact: "(Tapu Fini cloaks Lapis Shoal in purifying sea mist and warm Indian Ocean currents!)" }
  ],

  // --- OCEANIA ---
  NEW_ZEALAND: [
    { monsterId: 'iron_treads',  name: 'PARADOX IRON TREADS',   x: 13, y: 11, fact: "(Iron Treads curls into a motorized cyber-wheel that carves trails across fjords!)" }
  ],
  SAMOA: [
    { monsterId: 'tapu_koko',    name: 'GUARDIAN TAPU KOKO',    x: 13, y: 8,  fact: "(Tapu Koko stores lightning inside its twin wooden shell shields!)" }
  ],
  FIJI: [
    { monsterId: 'tapu_lele',    name: 'GUARDIAN TAPU LELE',    x: 13, y: 11, fact: "(Tapu Lele scatters glowing scales that revitalize tired travelers across the islands!)" }
  ],
  VANUATU: [
    { monsterId: 'tapu_bulu',    name: 'GUARDIAN TAPU BULU',    x: 13, y: 11, fact: "(Tapu Bulu rings its tail bell and commands lush island vegetation to grow!)" },
    { monsterId: 'iron_moth',    name: 'PARADOX IRON MOTH',     x: 10, y: 8,  fact: "(Iron Moth hovers above volcanic calderas using solar-panel wings!)" }
  ],
  SOLOMON_ISLANDS: [
    { monsterId: 'poipole',      name: 'UB ADHESIVE POIPOLE',   x: 13, y: 11, fact: "(Poipole cackles cheerfully while spraying glowing adhesive venom from its head!)" },
    { monsterId: 'naganadel',    name: 'UB STINGER NAGANADEL',  x: 10, y: 11, fact: "(Naganadel stores hundreds of liters of luminous venom inside its dragon abdomen!)" }
  ],

  // --- SOUTH AMERICA & ANTARCTICA ---
  ECUADOR: [
    { monsterId: 'terapagos',    name: 'TERA TERAPAGOS',        x: 16, y: 8,  fact: "(Terapagos crystallizes Terastal energy into a prism shell of all 18 elemental types!)" }
  ],
  PERU: [
    { monsterId: 'zarude',       name: 'JUNGLE ZARUDE',         x: 10, y: 8,  fact: "(Zarude swings from Amazonian liana vines and heals wounded cloud-forest trees with its bark!)" },
    { monsterId: 'lunala',       name: 'MOONE LUNALA',          x: 16, y: 11, fact: "(Lunala absorbs ambient photons like a nocturnal solar sail high above the Andean sanctuary!)" }
  ],
  BOLIVIA: [
    { monsterId: 'necrozma',     name: 'PRISM NECROZMA',        x: 10, y: 8,  fact: "(Necrozma refracts blinding prism light across the mirror-like Salar de Uyuni salt flats!)" },
    { monsterId: 'jirachi',      name: 'WISH JIRACHI',          x: 16, y: 11, fact: "(Jirachi awakens beneath the starry mirror of the salt flats when a millennium comet passes!)" }
  ],
  PARAGUAY: [
    { monsterId: 'wo_chien',     name: 'RUIN WO-CHIEN',         x: 10, y: 8,  fact: "(Wo-Chien's ancient wooden tablets drain surrounding wetland vegetation to sprout dark moss!)" },
    { monsterId: 'pecharunt',    name: 'SUBJUGATION PECHARUNT', x: 16, y: 11, fact: "(Pecharunt's toxic purple shell conceals a mythical binding power deep in the misty wetlands!)" }
  ],
  CHILE: [
    { monsterId: 'cosmog',       name: 'NEBULA COSMOG',         x: 10, y: 8,  fact: "(Cosmog's gaseous body collects interstellar dust beneath the crystal-clear Atacama starlight!)" },
    { monsterId: 'chi_yu',       name: 'RUIN CHI-YU',           x: 16, y: 11, fact: "(Chi-Yu swims through pools of 3,000°F molten basaltic lava along the volcanic Andes!)" }
  ],
  ARGENTINA: [
    { monsterId: 'genesect',     name: 'PALEO GENESECT',        x: 10, y: 8,  fact: "(Genesect is a 300-million-year-old Paleozoic insect revived near Patagonia's fossil beds!)" },
    { monsterId: 'kyurem',       name: 'BOUNDARY KYUREM',       x: 16, y: 11, fact: "(Kyurem generates ultracold cryo-energy near Absolute Zero over the Patagonian glaciers!)" }
  ],
  URUGUAY: [
    { monsterId: 'cobalion',     name: 'IRON WILL COBALION',    x: 10, y: 8,  fact: "(Cobalion has a body and heart of tempered cobalt-steel alloy watching over the coastal estuary!)" },
    { monsterId: 'magearna',     name: 'CLOCKWORK MAGEARNA',    x: 16, y: 11, fact: "(Magearna's Soul-Heart is an artificial mechanical life-core drawn to clean renewable turbines!)" }
  ],
  VOSTOK_DOME: [
    { monsterId: 'iron_bundle',  name: 'PARADOX IRON BUNDLE',   x: 10, y: 8,  fact: "(Iron Bundle skis across subglacial ice domes on cryogenic hydro-jets!)" },
    { monsterId: 'type_null',    name: 'SYNTHETIC TYPE: NULL',  x: 16, y: 11, fact: "(Type: Null is a synthetic chimera engineered to counter Ultra Beasts across dimensions!)" }
  ]
};

(function registerRemainingOverworldLegendaries() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(REMAINING_OVERWORLD_LEGENDARIES_BY_MAP).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];

    REMAINING_OVERWORLD_LEGENDARIES_BY_MAP[mapKey].forEach(leg => {
      const cleanMonId = leg.monsterId.toLowerCase();
      const npcId = 'overworld_' + cleanMonId;
      if (mapObj.npcs.some(n => n.id === npcId || (n.monsterId && n.monsterId.toLowerCase() === cleanMonId))) {
        return;
      }

      let tx = leg.x;
      let ty = leg.y;
      const rowStr = (mapObj.rows && mapObj.rows[ty]) ? mapObj.rows[ty] : '';
      const chAtSpot = rowStr.charAt(tx);
      const isSpotWalkable = (chAtSpot === 'P' || chAtSpot === '.' || chAtSpot === 'G' || chAtSpot === '~');

      if (!isSpotWalkable || mapObj.npcs.some(n => n.x === tx && n.y === ty)) {
        const offsets = [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1]];
        for (const [dx, dy] of offsets) {
          const nx = tx + dx, ny = ty + dy;
          if (ny <= 1 || ny >= MAP_ROWS - 2 || nx <= 1 || nx >= MAP_COLS - 2) continue;
          const rStr = mapObj.rows && mapObj.rows[ny] ? mapObj.rows[ny] : '';
          const ch = rStr.charAt(nx);
          if ((ch === 'P' || ch === '.' || ch === 'G' || ch === '~') && !mapObj.npcs.some(n => n.x === nx && n.y === ny)) {
            tx = nx;
            ty = ny;
            break;
          }
        }
      }

      const isUB = ULTRA_BEAST_IDS.has(cleanMonId);
      const isParadox = PARADOX_MONSTER_IDS.has(cleanMonId);

      mapObj.npcs.push({
        id: npcId,
        name: leg.name,
        topic: isUB
          ? 'ULTRA BEAST • RESPAWNS ON RE-ENTRY'
          : (isParadox ? 'PARADOX POKéMON • RESPAWNS ON RE-ENTRY' : 'LEGENDARY POKéMON • PRESS SPACE TO CHALLENGE'),
        x: tx,
        y: ty,
        isMonster: true,
        monsterId: cleanMonId,
        isLegendary: true,
        isUltraBeast: isUB,
        isParadox: isParadox,
        fact: `${leg.name}: ${leg.fact}`
      });
    });
  });
})();

/********************************************************************
 * REGIONAL WATER & DEEP-SEA ENCOUNTERS (DIVIDED ACROSS ALL 8 WORLDS)
 * - Deep-sea species are strictly assigned to DEEP_SEA_MAP_IDS.
 * - Freshwater & coastal species are divided across all other water maps.
 ********************************************************************/
const WATER_ENCOUNTERS_BY_MAP = {
  // --- CHROMA ARCHIPELAGO (FRESH / COASTAL) ---
  VILLAGE:            ['magikarp', 'poliwag', 'goldeen'],
  LAKE:               ['barboach', 'feebas', 'wooper'],
  PINES:              ['psyduck', 'buizel', 'lotad'],
  SAVANNA:            ['corphish', 'mudkip', 'tympole'],
  GEYSER:             ['slowpoke', 'shellos', 'ducklett'],
  COAST:              ['krabby', 'squirtle', 'wingull'],
  REEF:               ['staryu', 'tentacool', 'horsea'],

  // --- CHROMA ARCHIPELAGO (DEEP SEA) ---
  ABYSS:              ['chinchou', 'clamperl', 'relicanth', 'qwilfish'],
  OCEAN:              ['omanyte', 'kabuto', 'tirtouga', 'luvdisc'],

  // --- EAST ASIA (FRESH / COASTAL) ---
  HONG_KONG:          ['oshawott', 'panpour', 'remoraid'],
  MACAU:              ['finneon', 'binacle', 'chewtle'],
  CHINA:              ['feebas', 'barboach', 'poliwag'],
  JAPAN:              ['magikarp', 'horsea', 'tatsugiri'],
  TAIWAN:             ['surskit', 'froakie', 'dewpider'],
  SOUTH_KOREA:        ['basculin', 'tynamo', 'inkay'],

  // --- WEST EUROPE (FRESH / COASTAL & DEEP SEA) ---
  UK:                 ['sobble', 'arrokuda', 'cramorant'],
  IRELAND:            ['piplup', 'marill'],
  FRANCE:             ['clauncher', 'skrelp', 'froakie'],
  SPAIN:              ['quaxly', 'wiglett', 'wattrel'],
  NETHERLANDS:        ['wingull', 'surskit', 'ducklett'],
  PORTUGAL:           ['alomomola', 'finizen', 'veluza', 'corsola'], // DEEP SEA

  // --- NORTH AMERICA (FRESH / COASTAL & DEEP SEA) ---
  CANADA:             ['bidoof', 'buizel', 'spheal'],
  USA:                ['corphish', 'totodile', 'buizel'],
  MEXICO:             ['wooper', 'lotad', 'corphish'],
  CUBA:               ['totodile', 'clauncher', 'skrelp'],
  JAMAICA:            ['poliwag', 'lotad', 'corphish'],
  HAITI:              ['corsola', 'krabby', 'staryu'],
  DOMINICAN_REPUBLIC: ['wimpod', 'sandygast', 'krabby'],
  BAHAMAS:            ['pyukumuku', 'bruxish', 'mareanie', 'corsola'], // DEEP SEA

  // --- SOUTHERN AFRICA (FRESH / COASTAL & DEEP SEA) ---
  SOUTH_AFRICA:       ['wingull', 'chewtle'],
  BOTSWANA:           ['tympole', 'barboach', 'stunfisk'],
  ZAMBIA:             ['tadbulb', 'dewpider', 'basculin'],
  MOZAMBIQUE:         ['mantine', 'skrelp', 'clobbopus', 'carvanha'], // DEEP SEA

  // --- OCEANIA (COASTAL & DEEP SEA) ---
  AUSTRALIA:          ['carvanha', 'wimpod', 'binacle'],
  NEW_ZEALAND:        ['seel', 'spheal', 'piplup'],
  SAMOA:              ['frillish', 'mareanie', 'veluza'],
  FIJI:               ['finneon', 'clauncher', 'pyukumuku'],
  VANUATU:            ['qwilfish', 'tentacool', 'horsea'],
  TUVALU:             ['wishiwashi', 'pincurchin', 'luvdisc'], // DEEP SEA
  TONGA:              ['wailmer', 'dhelmise', 'inkay'], // DEEP SEA
  SOLOMON_ISLANDS:    ['relicanth', 'clamperl', 'chinchou'], // DEEP SEA

  // --- SOUTH AMERICA (FRESH / COASTAL) ---
  ECUADOR:            ['chewtle', 'wingull', 'tirtouga', 'cramorant'],
  PERU:               ['carvanha', 'barboach', 'wooper'],
  URUGUAY:            ['ducklett', 'buizel', 'shellos'],

  // --- ANTARCTICA (POLAR & DEEP SEA) ---
  PARADISE_BAY:       ['spheal', 'seel', 'eiscue'],
  DRAKE_ICEBERG:      ['lapras', 'shellder', 'wailmer'], // DEEP SEA
  WEDDELL_PACK:       ['spheal', 'seel', 'bergmite'], // DEEP SEA
  ROSS_SHELF:         ['lapras', 'chinchou', 'eiscue'] // DEEP SEA
};

(function registerRegionalWaterEncounters() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(WATER_ENCOUNTERS_BY_MAP).forEach(mapKey => {
    if (WORLD_MAPS[mapKey]) {
      WORLD_MAPS[mapKey].waterEncounters = WATER_ENCOUNTERS_BY_MAP[mapKey];
    }
  });
})();

/********************************************************************
 * NON-CATCHABLE INTERACTABLE FUN-FACT OVERWORLD POKEMON
 * (Friendly roaming Pokemon that share regional/science facts)
 ********************************************************************/
const FUN_FACT_OVERWORLD_POKEMON_BY_MAP = {
  VILLAGE:      [{ monsterId: 'eevee',      name: 'CURIOUS EEVEE',      x: 11, y: 11, fact: "EEVEE: (Eevee's unstable genetic code lets it adapt to eight different environments—just like evolutionary adaptive radiation!)" }],
  FOREST:       [{ monsterId: 'butterfree', name: 'POLLINATOR BUTTERFREE', x: 11, y: 8, fact: "BUTTERFREE: (Butterflies taste nectar using chemoreceptors on their feet and help flowering plants reproduce through pollination!)" }],
  HONG_KONG:    [{ monsterId: 'meowth',     name: 'LUCKY MEOWTH',       x: 10, y: 11, fact: "MEOWTH: (Did you know Hong Kong's Victoria Harbour is one of the deepest natural container ports in the world?)" }],
  JAPAN:        [{ monsterId: 'pikachu',    name: 'FESTIVAL PIKACHU',   x: 16, y: 12, fact: "PIKACHU: (Electric eels and electric rays generate bioelectricity using specialized cells called electrocytes!)" }],
  FRANCE:       [{ monsterId: 'smeargle',   name: 'ARTIST SMEARGLE',    x: 10, y: 11, fact: "SMEARGLE: (Impressionist painters in France studied how natural sunlight changes color perception throughout the day!)" }],
  SPAIN:        [{ monsterId: 'lechonk',    name: 'TRUFFLE LECHONK',    x: 10, y: 12, fact: "LECHONK: (Iberian pigs forage on oak acorns in Spain's dehesa woodlands, which are rich in heart-healthy oleic acid!)" }],
  CANADA:       [{ monsterId: 'bidoof',     name: 'BUILDER BIDOOF',     x: 16, y: 11, fact: "BIDOOF: (Beavers are keystone species—their wooden dams create wetland ponds that boost biodiversity and filter water!)" }],
  MEXICO:       [{ monsterId: 'hawlucha',   name: 'LUCHADOR HAWLUCHA',  x: 16, y: 11, fact: "HAWLUCHA: (Mexico's Monarch Butterfly Biosphere Reserve hosts millions of butterflies migrating 4,000 km from Canada!)" }],
  SOUTH_AFRICA: [{ monsterId: 'girafarig',  name: 'SAVANNA GIRAFARIG',  x: 10, y: 11, fact: "GIRAFARIG: (Giraffes have the exact same number of neck vertebrae as humans—just seven—only each bone is over 25 cm long!)" }],
  BOTSWANA:     [{ monsterId: 'phanpy',     name: 'DELTA PHANPY',       x: 10, y: 11, fact: "PHANPY: (An elephant's trunk contains over 40,000 individual muscles and can pick up a single blade of grass!)" }],
  AUSTRALIA:    [{ monsterId: 'komala',     name: 'SLEEPY KOMALA',      x: 11, y: 12, fact: "KOMALA: (Koalas sleep up to 18-20 hours a day because eucalyptus leaves are low in calories and take huge energy to digest!)" }],
  NEW_ZEALAND:  [{ monsterId: 'wooloo',     name: 'FJORD WOOLOO',       x: 11, y: 12, fact: "WOOLOO: (New Zealand has roughly five sheep for every human resident, and wool fibers trap air pockets for natural insulation!)" }],
  ECUADOR:      [{ monsterId: 'chatot',     name: 'MIMIC CHATOT',       x: 10, y: 11, fact: "CHATOT: (Parrots mimic human speech using a specialized vocal organ called the syrinx instead of human vocal cords!)" }],
  PERU:         [{ monsterId: 'natu',       name: 'ANDEAN NATU',        x: 10, y: 11, fact: "NATU: (High in the Peruvian Andes, thinner air has lower oxygen pressure, so Andean birds evolved extra-efficient hemoglobin!)" }],
  PARADISE_BAY: [{ monsterId: 'piplup',     name: 'EXPLORER PIPLUP',    x: 10, y: 11, fact: "PIPLUP: (Antarctic penguins huddle in rotating rings to cut heat loss in half during -50C blizzards!)" }],
  JORDAN:       [{ monsterId: 'sigilyph',   name: 'PETRA SIGILYPH',     x: 10, y: 11, fact: "SIGILYPH: (Petra's rose-red cliffs get their crimson hue from iron oxide minerals bonded inside ancient Nubian sandstone!)" }],
  UAE:          [{ monsterId: 'flittle',    name: 'MIRAGE FLITTLE',     x: 16, y: 11, fact: "FLITTLE: (Desert mirages bend sky light upward through hot air layers near the ground by atmospheric refraction!)" }],
  YEMEN:        [{ monsterId: 'tropius',    name: 'SOCOTRA TROPIUS',    x: 10, y: 11, fact: "TROPIUS: (Socotra's Dragon's Blood Trees funnel coastal fog droplets down their dense umbrella branches directly to their shaded roots!)" }],
  OMAN:         [{ monsterId: 'torkoal',    name: 'INCENSE TORKOAL',    x: 10, y: 11, fact: "TORKOAL: (Boswellia sacra trees in Oman's Dhofar hills produce aromatic Frankincense resin prized for over 5,000 years!)" }]
};

(function registerFunFactOverworldPokemon() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(FUN_FACT_OVERWORLD_POKEMON_BY_MAP).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    FUN_FACT_OVERWORLD_POKEMON_BY_MAP[mapKey].forEach(item => {
      const npcId = 'funfact_' + mapKey.toLowerCase() + '_' + item.monsterId;
      if (mapObj.npcs.some(n => n.id === npcId)) return;
      mapObj.npcs.push({
        id: npcId,
        name: item.name,
        topic: 'FUN FACT POKEMON • FRIENDLY',
        x: item.x,
        y: item.y,
        isMonster: true,
        monsterId: item.monsterId,
        isLegendary: false,
        canRoam: true,
        fact: item.fact
      });
    });
  });
})();
(function placeXerneasOnGreenGrass() {
  if (typeof WORLD_MAPS === 'undefined' || !WORLD_MAPS.JUNGLE) return;
  const jungle = WORLD_MAPS.JUNGLE;
  const xEntry = REMAINING_OVERWORLD_LEGENDARIES_BY_MAP.JUNGLE &&
    REMAINING_OVERWORLD_LEGENDARIES_BY_MAP.JUNGLE.find(item => item.monsterId === 'xerneas');
  if (!xEntry || !Array.isArray(jungle.rows)) return;

  let foundX = null, foundY = null;
  for (let r = 2; r < jungle.rows.length - 2 && foundX === null; r++) {
    const row = jungle.rows[r] || '';
    for (let c = 2; c < row.length - 2; c++) {
      if (row.charAt(c) === 'G' && !(jungle.npcs || []).some(n => n.x === c && n.y === r)) {
        foundX = c;
        foundY = r;
        break;
      }
    }
  }

  if (foundX !== null && foundY !== null) {
    xEntry.x = foundX;
    xEntry.y = foundY;
    if (Array.isArray(jungle.npcs)) {
      const npc = jungle.npcs.find(n => n.id === 'overworld_xerneas' || n.monsterId === 'xerneas');
      if (npc) { npc.x = foundX; npc.y = foundY; }
    }
  } else {
    const rIdx = xEntry.y;
    const cIdx = xEntry.x;
    if (jungle.rows[rIdx] && cIdx >= 0 && cIdx < jungle.rows[rIdx].length) {
      const chars = jungle.rows[rIdx].split('');
      chars[cIdx] = 'G';
      jungle.rows[rIdx] = chars.join('');
    }
  }
})();