/********************************************************************
 * world-extras.js (v=8)
 * Module 6/6: Country Chef NPCs (All Country Regions — No Antarctica),
 * Overworld Legendaries / Ultra Beasts / Paradox Pokémon Distribution,
 * Regional Water/Deep-Sea Encounters, Friendly Fun-Fact Pokémon &
 * Global Zero-Overlap Overworld Organizer
 * (Load LAST after all regional map files)
 ********************************************************************/

const ANTARCTICA_NO_CHEF_MAPS = new Set([
  'PARADISE_BAY',
  'DRAKE_ICEBERG',
  'WEDDELL_PACK',
  'ROSS_SHELF',
  'VOSTOK_DOME'
]);

const WORLD_EXTRAS_PORTAL_HUBS = new Set([
  'VILLAGE', 'HONG_KONG', 'UAE', 'UK', 'DENMARK',
  'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY', 'ITALY', 'INDIA'
]);

/********************************************************************
 * COUNTRY CHEF NPCs — SINGLE SOURCE OF TRUTH (ALL 63 COUNTRIES)
 * - Consistent Schema: id, name, topic, x, y, skinColor, hatColor,
 *   shirtColor, healsParty: true, fact
 * - Covers all 8 populated regions; ANTARCTICA HAS ZERO CHEFS!
 ********************************************************************/
const COUNTRY_CHEF_NPCS = {
  // --- EAST ASIA (8 COUNTRIES / TERRITORIES) ---
  HONG_KONG: {
    id: 'chef_country_hk', name: 'CHEF MAK (HONG KONG)', topic: 'COUNTRY CHEF • WONTON NOODLES & HAR GOW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f8fafc', healsParty: true,
    fact: "CHEF MAK: Hong Kong's signature dishes are Cantonese Har Gow and Wonton Noodles! Har Gow wraps fresh shrimp, bamboo shoots, and pork fat in a translucent wheat-and-tapioca starch skin, while Wonton broth is simmered from roasted flounder, pork bones, yellow chives, and egg noodles!"
  },
  MACAU: {
    id: 'chef_country_mo', name: 'CHEF AFONSO (MACAU)', topic: 'COUNTRY CHEF • MINCHI & PASTEIS DE NATA', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF AFONSO: Macau's iconic Macanese dish is Minchi alongside Pasteis de Nata! Minchi sautes minced beef or pork with cubed fried potatoes, onions, garlic, soy sauce, Worcestershire sauce, and molasses, topped with a sunny-side-up egg over white rice!"
  },
  CHINA: {
    id: 'chef_country_cn', name: 'CHEF DONGPO (CHINA)', topic: 'COUNTRY CHEF • PEKING ROAST DUCK', x: 16, y: 12,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF DONGPO: China's imperial signature dish is Peking Roast Duck! A whole duck is glazed with maltose syrup, five-spice, and vinegar, air-dried, and roasted over fruitwood until crispy, then wrapped in thin wheat pancakes with scallions, cucumber, and sweet bean sauce (Tianmianjiang)!"
  },
  TAIWAN: {
    id: 'chef_country_tw', name: 'CHEF LIN (TAIWAN)', topic: 'COUNTRY CHEF • TAIWANESE BEEF NOODLE SOUP', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF LIN: Taiwan's national comfort dish is Red-Braised Beef Noodle Soup (Niu Rou Mian)! We slow-simmer beef shank with spicy broad-bean paste (Doubanjiang), soy sauce, star anise, ginger, garlic, and tomatoes, served over chewy wheat noodles with bok choy and pickled mustard greens!"
  },
  JAPAN: {
    id: 'chef_country_jp', name: 'CHEF JIRO (JAPAN)', topic: 'COUNTRY CHEF • TAKOYAKI & KATSUO NO TATAKI', x: 13, y: 11,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f1f5f9', healsParty: true,
    fact: "CHEF JIRO: In Japan we celebrate Osaka Takoyaki and Kochi Katsuo no Tataki! Takoyaki grills dashi-seasoned wheat batter around diced octopus (tako), pickled red ginger (beni shoga), tenkasu tempura scraps, and green onions; Katsuo no Tataki sears skipjack tuna over straw fire with garlic, ginger, and ponzu!"
  },
  SOUTH_KOREA: {
    id: 'chef_country_kr', name: 'CHEF MIN-JUN (SOUTH KOREA)', topic: 'COUNTRY CHEF • BIBIMBAP & KIMCHI', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffe4e6', healsParty: true,
    fact: "CHEF MIN-JUN: South Korea's classic dish is Dolsot Bibimbap with Napa Kimchi! Steamed white rice is topped with sauteed fernbrake, spinach, bean sprouts, julienned carrots, shiitake mushrooms, marinated bulgogi beef, a raw egg yolk, toasted sesame oil, and fermented red chili paste (Gochujang)!"
  },
  MONGOLIA: {
    id: 'chef_country_mn', name: 'CHEF TEMUULEN (MONGOLIA)', topic: 'COUNTRY CHEF • KHUUSHUUR & BUUZ', x: 13, y: 11,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF TEMUULEN: Across the Mongolian steppe, our most famous dishes are Buuz and Khuushuur! We knead wheat flour and water into dough pockets filled with minced mutton or beef, wild steppe onion, garlic, salt, and black pepper, then steam or pan-fry them until golden!"
  },
  NORTH_KOREA: {
    id: 'chef_country_kp', name: 'UNIFORM CHEF #07 (NORTH KOREA)', topic: 'COUNTRY CHEF • PYONGYANG NAENGMYEON', x: 16, y: 11,
    skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', healsParty: true,
    fact: "UNIFORM CHEF #07: Even the kitchen brigade wears the uniform! Our most famous dish is Pyongyang Raengmyon (Cold Buckwheat Noodles), made from buckwheat and sweet potato starch noodles in an icy beef-and-pheasant broth with dongchimi radish water, sliced Korean pear, cucumber, and half a boiled egg!"
  },

  // --- WEST ASIA (8 COUNTRIES) ---
  JORDAN: {
    id: 'chef_country_jo', name: 'CHEF FADI (JORDAN)', topic: 'COUNTRY CHEF • MANSAF & KNAFEH', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fecdd3', healsParty: true,
    fact: "CHEF FADI: Jordan's national feast is Mansaf! Tender lamb is slow-simmered in Jameed (rehydrated sun-dried fermented goat yogurt), served over aromatic turmeric rice and paper-thin Shrak flatbread, topped with toasted pine nuts and almonds!"
  },
  KUWAIT: {
    id: 'chef_country_kw', name: 'CHEF DALAL (KUWAIT)', topic: 'COUNTRY CHEF • MUTABBAQ SAMAK & GERS OGAILI', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#bae6fd', healsParty: true,
    fact: "CHEF DALAL: Kuwait's beloved dish is Mutabbaq Samak! Fresh Gulf Zobaidy (silver pomfret) is rubbed with Baharat spices, turmeric, and dried black lime (Loomi), pan-seared golden, and served over fragrant basmati rice cooked in fish broth with caramelized onions!"
  },
  BAHRAIN: {
    id: 'chef_country_bh', name: 'CHEF HUDA (BAHRAIN)', topic: 'COUNTRY CHEF • MUHAMMAR & BAHRAINI HALWA', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF HUDA: Bahrain's iconic pairing is Muhammar with spiced grilled Hammour fish! Muhammar caramelizes basmati rice in rich date molasses (Dibs), cardamom, rosewater, and saffron for a sweet-and-savory island classic!"
  },
  SAUDI_ARABIA: {
    id: 'chef_country_sa', name: 'CHEF SULTAN (SAUDI ARABIA)', topic: 'COUNTRY CHEF • KABSA & JAREESH', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF SULTAN: Saudi Arabia's signature dish is Kabsa! Long-grain rice and tender spiced chicken or lamb are cooked in one pot with black lime (Loomi), cardamom, cloves, cinnamon, bay leaves, tomatoes, and toasted raisins and almonds!"
  },
  QATAR: {
    id: 'chef_country_qa', name: 'CHEF KHALID (QATAR)', topic: 'COUNTRY CHEF • MAJBOOS & BALALEET', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fce7f3', healsParty: true,
    fact: "CHEF KHALID: Qatar's classic dishes are Machboos and Balaleet! Balaleet tosses vermicelli noodles in saffron, cardamom, and rosewater and tops them with a savory spiced omelette for a beloved Gulf breakfast!"
  },
  UAE: {
    id: 'chef_country_ae', name: 'CHEF AMNA (UAE)', topic: 'COUNTRY CHEF • MACHBOOS & LUQAIMAT', x: 17, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF AMNA: Welcome to the Emirates! Our treasured dishes are Emirati Machboos spiced with Bezarr and dried lime, followed by crispy golden Luqaimat dumplings drizzled with warm date syrup and toasted sesame seeds!"
  },
  YEMEN: {
    id: 'chef_country_ye', name: 'CHEF BILQIS (YEMEN)', topic: 'COUNTRY CHEF • MANDI & SALTAH', x: 16, y: 8,
    skinColor: '#a16236', hatColor: '#ffffff', shirtColor: '#ffedd5', healsParty: true,
    fact: "CHEF BILQIS: Yemen's famous feast is Mandi and bubbling Saltah! Mandi slow-smokes spiced lamb or chicken suspended inside a deep underground clay Tandoor pit over glowing embers while saffron rice catches every drop beneath!"
  },
  OMAN: {
    id: 'chef_country_om', name: 'CHEF KHALFAN (OMAN)', topic: 'COUNTRY CHEF • SHUWA & OMANI HALWA', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF KHALFAN: Oman's celebratory masterpiece is Shuwa! Marinated goat or lamb wrapped in banana and palm leaves is slow-roasted for up to 48 hours inside a sealed underground sand oven, followed by saffron-cardamom Omani Halwa and Kahwa coffee!"
  },

  // --- WEST EUROPE (8 COUNTRIES) ---
  UK: {
    id: 'chef_country_uk', name: 'CHEF GORDON (UK)', topic: 'COUNTRY CHEF • FISH AND CHIPS', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e2e8f0', healsParty: true,
    fact: "CHEF GORDON: Britain's iconic dish is Fish and Chips! Fresh Atlantic cod or haddock fillets are dipped in a cold batter of wheat flour, baking powder, and sparkling beer or water, deep-fried until crisp alongside thick-cut Maris Piper potato chips, crushed marrowfat mushy peas, and malt vinegar!"
  },
  IRELAND: {
    id: 'chef_country_ie', name: 'CHEF SIOBHAN (IRELAND)', topic: 'COUNTRY CHEF • TRADITIONAL IRISH STEW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF SIOBHAN: Ireland's national dish is Traditional Irish Lamb Stew (Stobhach Gaelach)! We slow-braise pasture-raised lamb shoulder with floury potatoes, carrots, onions, leeks, pearl barley, fresh thyme, and parsley in rich stock until the potatoes naturally thicken the gravy!"
  },
  FRANCE: {
    id: 'chef_country_fr', name: 'CHEF ESCOFFIER (FRANCE)', topic: 'COUNTRY CHEF • BOEUF BOURGUIGNON', x: 13, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#f8fafc', healsParty: true,
    fact: "CHEF ESCOFFIER: France's celebrated classic is Boeuf Bourguignon! Charolais beef is slowly braised in red Burgundy wine and beef stock with smoked lardons (bacon), pearl onions, button mushrooms, carrots, garlic, and a bouquet garni of thyme and bay leaf!"
  },
  GERMANY: {
    id: 'chef_country_de', name: 'CHEF HANS (GERMANY)', topic: 'COUNTRY CHEF • SAUERBRATEN & SPATZLE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF HANS: Germany's signature roast is Rheinischer Sauerbraten with Spatzle! Beef is marinated for days in wine vinegar, water, juniper berries, cloves, bay leaves, and onions, then braised and served with egg-and-flour Spatzle noodles and braised red cabbage (Rotkohl)!"
  },
  SPAIN: {
    id: 'chef_country_es', name: 'CHEF FERRAN (SPAIN)', topic: 'COUNTRY CHEF • PAELLA DE ARROZ NEGRO & GAZPACHO', x: 13, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF FERRAN: In Spain we love Paella de Arroz Negro, Salmorejo, and Andalusian Gazpacho! Arroz Negro simmers short-grain Bomba rice in seafood stock with cuttlefish, squid ink, prawns, garlic, olive oil, and paprika; Gazpacho and Salmorejo blend ripe tomatoes, extra-virgin olive oil, garlic, bread, and sherry vinegar!"
  },
  PORTUGAL: {
    id: 'chef_country_pt', name: 'CHEF AVILLEZ (PORTUGAL)', topic: 'COUNTRY CHEF • BACALHAU A BRAS & FRANCESINHA', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF AVILLEZ: Welcome to Portugal! Our most famous dish is Bacalhau a Bras (and Porto's Francesinha)! We shred desalted Atlantic cod (bacalhau) and bind it over low heat with thinly sliced matchstick potatoes, caramelized onions, garlic, extra-virgin olive oil, lightly scrambled eggs, black olives, and fresh parsley!"
  },
  NETHERLANDS: {
    id: 'chef_country_nl', name: 'CHEF PIETER (NETHERLANDS)', topic: 'COUNTRY CHEF • STAMPPOT & STROOPWAFELS', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffedd5', healsParty: true,
    fact: "CHEF PIETER: The Netherlands' heartiest dish is Boerenkool Stamppot! Floury potatoes are boiled and mashed together with finely chopped curly kale, butter, and milk, served steaming hot with a smoked Rookworst sausage and a pool of savory gravy!"
  },
  BELGIUM: {
    id: 'chef_country_be', name: 'CHEF BENOIT (BELGIUM)', topic: 'COUNTRY CHEF • MOULES-FRITES & CARBONADE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF BENOIT: Belgium's national dish is Moules-Frites! Fresh North Sea black mussels are steamed in white wine with shallots, celery, garlic, parsley, and butter, served alongside twice-fried Bintje potatoes cooked first at low heat and crisped at high heat!"
  },

  // --- NORTH EUROPE (8 COUNTRIES) ---
  ICELAND: {
    id: 'chef_country_is', name: 'CHEF SIGRÍÐUR (ICELAND)', topic: 'COUNTRY CHEF • PLOKKFISKUR & SKYR', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF SIGRÍÐUR: Iceland's cozy national dishes are Plokkfiskur and creamy Skyr! Plokkfiskur folds flaky North Atlantic cod and boiled potatoes into a warm nutmeg-onion white sauce served with sweet geothermal-baked rye bread (Rúgbrauð)!"
  },
  DENMARK: {
    id: 'chef_country_dk', name: 'CHEF RENÉ (DENMARK)', topic: 'COUNTRY CHEF • SMØRREBRØD & ÆBLESKIVER', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF RENÉ: Denmark's beloved classics are Smørrebrød and warm Æbleskiver! Smørrebrød layers dense sourdough rye bread with butter, pickled herring, smoked salmon, crisp radishes, dill, and remoulade!"
  },
  NORWAY: {
    id: 'chef_country_no', name: 'CHEF HENRIK (NORWAY)', topic: 'COUNTRY CHEF • FÅRIKÅL & BRUNOST', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF HENRIK: Norway's national dish is Fårikål alongside sweet caramelized Brunost (brown whey cheese)! Fårikål slow-simmers bone-in mutton and crisp green cabbage with whole black peppercorns and boiled potatoes!"
  },
  SWEDEN: {
    id: 'chef_country_se', name: 'CHEF KARIN (SWEDEN)', topic: 'COUNTRY CHEF • KÖTTBULLAR & KANELBULLAR', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF KARIN: Sweden's cozy Fika & dinner icons are Köttbullar (Swedish meatballs with creamy gravy, mashed potatoes, and tart lingonberry jam) and cardamom-spiced Kanelbullar cinnamon buns!"
  },
  FINLAND: {
    id: 'chef_country_fi', name: 'CHEF AINO (FINLAND)', topic: 'COUNTRY CHEF • LOHIKEITTO & KARJALANPIIRAKKA', x: 18, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF AINO: Finland's winter comfort classics are Lohikeitto (creamy Nordic salmon soup with potatoes, leeks, allspice, and fresh dill) and crisp Karelian rye rice pies (Karjalanpiirakka) topped with egg butter!"
  },
  ESTONIA: {
    id: 'chef_country_ee', name: 'CHEF KADRI (ESTONIA)', topic: 'COUNTRY CHEF • KAMA & VERIVORST', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF KADRI: Estonia's traditional flavors are roasted-grain Kama whipped into tangy kefir with wild bilberries, hearty dark rye bread (Leib), and winter barley-and-marjoram sausages with lingonberries!"
  },
  LATVIA: {
    id: 'chef_country_lv', name: 'CHEF MĀRTIŅŠ (LATVIA)', topic: 'COUNTRY CHEF • PELĒKIE ZIRŅI & RUPJMAIZE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fecdd3', healsParty: true,
    fact: "CHEF MĀRTIŅŠ: Latvia's beloved traditional feast is Pelēkie Zirņi ar Speķi (hearty grey peas simmered with smoked bacon and caramelized onions) paired with dense scalded rye bread (Rupjmaize)!"
  },
  LITHUANIA: {
    id: 'chef_country_lt', name: 'CHEF ONA (LITHUANIA)', topic: 'COUNTRY CHEF • CEPELINAI & ŠALTIBARŠČIAI', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF ONA: Lithuania's iconic dishes are Cepelinai (zeppelin-shaped grated potato dumplings stuffed with savory minced meat or curd cheese and topped with sour cream) and vibrant pink Šaltibarščiai cold beetroot-kefir soup!"
  },

  // --- NORTH AMERICA & CARIBBEAN (8 COUNTRIES) ---
  CANADA: {
    id: 'chef_country_ca', name: 'CHEF MARTIN (CANADA)', topic: 'COUNTRY CHEF • QUEBEC POUTINE', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF MARTIN: Canada's iconic dish is Quebecois Poutine! Crispy hand-cut Russet potato fries are topped with fresh, squeaky cheddar cheese curds and smothered in hot brown beef-and-chicken gravy thickened with a toasted wheat flour roux!"
  },
  USA: {
    id: 'chef_country_us', name: 'CHEF TERESSA (USA)', topic: 'COUNTRY CHEF • BUFFALO WINGS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF TERESSA: America's favorite game-day dish is crispy Buffalo Wings! Unbreaded chicken wings (flats and drumettes) are deep-fried until the skin renders crisp, then tossed in a glossy emulsion of aged cayenne pepper hot sauce, melted butter, white vinegar, Worcestershire sauce, and garlic powder, served with celery sticks and blue cheese dressing!"
  },
  MEXICO: {
    id: 'chef_country_mx', name: 'CHEF ENRIQUE (MEXICO)', topic: 'COUNTRY CHEF • MOLE POBLANO & TACOS', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF ENRIQUE: Mexico's culinary masterpiece is Mole Poblano with corn tortillas! Over 20 ingredients—including mulato, pasilla, and ancho chilies, toasted sesame seeds, pumpkin seeds, almonds, plantains, cinnamon, tomatoes, and dark cacao chocolate—are ground into a rich sauce over turkey or chicken!"
  },
  CUBA: {
    id: 'chef_country_cu', name: 'CHEF PALADAR (CUBA)', topic: 'COUNTRY CHEF • ROPA VIEJA & MOROS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF PALADAR: Cuba's national dish is Ropa Vieja! Flank steak is simmered until shreddable in a Criollo sofrito sauce of bell peppers, onions, garlic, plum tomatoes, cumin, oregano, bay leaves, and dry white wine, served with black beans, white rice, and fried sweet plantains (Maduros)!"
  },
  HAITI: {
    id: 'chef_country_ht', name: 'CHEF NADEGE (HAITI)', topic: 'COUNTRY CHEF • GRIOT, PIKLIZ & DIRI DJONDJON', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffe4e6', healsParty: true,
    fact: "CHEF NADEGE: Haiti's beloved feast is Griot with Pikliz and Diri ak Djondjon! Pork shoulder is marinated in sour Seville orange juice, Epis (blended scallions, garlic, peppers, and herbs), boiled, and fried crisp, served with fiery pickled cabbage-carrot-habanero Pikliz and black mushroom rice!"
  },
  JAMAICA: {
    id: 'chef_country_jm', name: 'CHEF RASTA LEVI (JAMAICA)', topic: 'COUNTRY CHEF • ACKEE & SALTFISH & JERK', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF RASTA LEVI: Jamaica's national dish is Ackee and Saltfish alongside Jerk Chicken! Sun-ripened Ackee fruit pods are sauteed with flaked salted cod, Scotch bonnet peppers, onions, tomatoes, sweet bell peppers, and thyme; while Jerk seasoning combines allspice (pimento) and Scotch bonnets!"
  },
  BAHAMAS: {
    id: 'chef_country_bs', name: 'CHEF SHERELLE (BAHAMAS)', topic: 'COUNTRY CHEF • CONCH SALAD & BAHAMA MAMA', x: 16, y: 8,
    skinColor: '#784212', hatColor: '#ffffff', shirtColor: '#fce7f3', healsParty: true,
    fact: "CHEF SHERELLE: Right here in Nassau, our signature dish is Tropical Conch Salad paired with a Bahama Mama! We dice fresh raw Queen Conch and marinate it in freshly squeezed lime and sour orange juice with diced green bell peppers, ripe tomatoes, onions, cucumber, and goat pepper!"
  },
  DOMINICAN_REPUBLIC: {
    id: 'chef_country_do', name: 'CHEF ESPERANZA (DOMINICAN REP.)', topic: 'COUNTRY CHEF • LA BANDERA & SANCOCHO', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF ESPERANZA: The Dominican Republic's daily pride is La Bandera Dominicana and Sancocho! La Bandera combines white rice, red kidney beans stewed with pumpkin (auyama), oregano, and cilantro, and braised chicken or beef, served with crispy twice-fried green plantains (Tostones)!"
  },

  // --- SOUTHERN AFRICA (8 COUNTRIES) ---
  SOUTH_AFRICA: {
    id: 'chef_country_za', name: 'CHEF ZANELE (SOUTH AFRICA)', topic: 'COUNTRY CHEF • BOBOTIE & BILTONG', x: 17, y: 5,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF ZANELE: South Africa's national dish is Cape Malay Bobotie! Spiced minced beef or lamb is simmered with curry powder, turmeric, ginger, garlic, onions, chutney, and raisins, topped with a savory custard of egg and milk and baked with bay leaves, served over yellow turmeric rice!"
  },
  LESOTHO: {
    id: 'chef_country_ls', name: 'CHEF MPHO (LESOTHO)', topic: 'COUNTRY CHEF • PAPA LE MOROHO & OXTAIL', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF MPHO: Lesotho's mountain staple is Papa le Moroho with braised Oxtail! We cook white maize meal (Papa) until fluffy and serve it with braised leafy spinach/chard greens (Moroho) sautéed with onions, tomatoes, and garlic alongside slow-simmered oxtail stew!"
  },
  ESWATINI: {
    id: 'chef_country_sz', name: 'CHEF SIPHO (ESWATINI)', topic: 'COUNTRY CHEF • SISHWALA & UMBIDVO', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF SIPHO: Eswatini's traditional dish is Sishwala with Umbidvo weMaswati! Sishwala is a thick porridge of maize meal and slow-simmered beef or goat, paired with pumpkin leaves (Umbidvo) cooked with finely ground roasted peanuts!"
  },
  BOTSWANA: {
    id: 'chef_country_bw', name: 'CHEF LORATO (BOTSWANA)', topic: 'COUNTRY CHEF • SESWAA & SORGHUM BOGOBE', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF LORATO: Botswana's national dish is Seswaa! Beef or goat meat on the bone is boiled in a three-legged cast-iron pot with just water, onion, bay leaf, and salt until tender, then pounded with a wooden pestle until shredded and served over fermented sorghum porridge (Ting)!"
  },
  NAMIBIA: {
    id: 'chef_country_na', name: 'CHEF TJENGO (NAMIBIA)', topic: 'COUNTRY CHEF • KAPANA & OSHIFIMA', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffedd5', healsParty: true,
    fact: "CHEF TJENGO: Namibia's famous street dish is Kapana! Freshly cut strips of beef are grilled over hot open coals, dipped into spicy chili-onion-salt seasoning powder, and served with a salsa of diced tomatoes, onions, chili, and vinegar alongside pearl millet porridge (Oshifima)!"
  },
  ZIMBABWE: {
    id: 'chef_country_zw', name: 'CHEF RUVIMBO (ZIMBABWE)', topic: 'COUNTRY CHEF • SADZA NE NYAMA & DOVI', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF RUVIMBO: Zimbabwe's beloved dish is Sadza ne Nyama with Peanut Butter Stew (Dovi)! White cornmeal Sadza is served with chicken or beef braised in roasted peanut butter paste, tomatoes, onions, garlic, and collard greens (Covo)!"
  },
  ZAMBIA: {
    id: 'chef_country_zm', name: 'CHEF MUTALE (ZAMBIA)', topic: 'COUNTRY CHEF • NSHIMA & IFISASHI', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ccfbf1', healsParty: true,
    fact: "CHEF MUTALE: Zambia's essential meal is Nshima with Ifisashi and Kapenta! Nshima (pounded white maize meal) is eaten with Ifisashi—pumpkin leaves and spinach simmered in pounded raw peanuts, tomatoes, and onions—alongside crispy pan-fried Lake Tanganyika sardines (Kapenta)!"
  },
  MOZAMBIQUE: {
    id: 'chef_country_mz', name: 'CHEF FATIMA (MOZAMBIQUE)', topic: 'COUNTRY CHEF • MATAPA & PERI-PERI PRAWNS', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF FATIMA: Mozambique's signature dishes are Matapa and Grilled Peri-Peri Prawns! Matapa slow-cooks young cassava leaves with garlic, onion, fresh coconut milk, cashew nuts, and crab or shrimp; while Queen Prawns are basted in bird's-eye chili (Peri-Peri), lemon juice, garlic, and olive oil!"
  },

  // --- OCEANIA (8 COUNTRIES) ---
  AUSTRALIA: {
    id: 'chef_country_au', name: 'CHEF KYLIE (AUSTRALIA)', topic: 'COUNTRY CHEF • MEAT PIE & LAMINGTON', x: 11, y: 7,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF KYLIE: Australia's iconic dishes are the Aussie Meat Pie and Lamington! Our flaky shortcrust and puff pastry pie is filled with minced beef, rich onion-and-beef gravy, Worcestershire sauce, and black pepper; Lamingtons dip sponge cake in chocolate icing and desiccated coconut!"
  },
  NEW_ZEALAND: {
    id: 'chef_country_nz', name: 'CHEF HEMI (NEW ZEALAND)', topic: 'COUNTRY CHEF • MAORI HANGI & PAVLOVA', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF HEMI: New Zealand's traditional feast is the Maori Hangi and Pavlova! In a Hangi earth oven, baskets of lamb, pork, chicken, kumara (sweet potato), taro, and pumpkin are steamed underground over volcanic stones; Pavlova bakes whipped egg-white meringue topped with whipped cream and kiwifruit!"
  },
  TUVALU: {
    id: 'chef_country_tv', name: 'CHEF MELE (TUVALU)', topic: 'COUNTRY CHEF • RAW FISH WITH RICE & TUNA PALUSAMI', x: 14, y: 11,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF MELE: Right here on Funafuti Atoll, our island favorites are fresh Raw Fish with Rice, Pulaka (swamp taro), and Tuna Palusami! We serve fresh-caught Pacific fish over warm rice with coconut cream and lime, or bake yellowfin tuna and giant swamp taro corms wrapped in taro leaves with thick pressed coconut cream and sea salt!"
  },
  SAMOA: {
    id: 'chef_country_ws', name: 'CHEF TAVITA (SAMOA)', topic: 'COUNTRY CHEF • OKA I\'A & PALUSAMI', x: 15, y: 11,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#ccfbf1', healsParty: true,
    fact: "CHEF TAVITA: Samoa's signature dish is Oka I'a with Umu-baked Palusami! Fresh cubed yellowfin tuna is marinated in lime juice and tossed with fresh coconut cream, diced cucumber, tomatoes, onions, and chili!"
  },
  FIJI: {
    id: 'chef_country_fj', name: 'CHEF SERU (FIJI)', topic: 'COUNTRY CHEF • FIJIAN KOKODA & LOVO', x: 15, y: 11,
    skinColor: '#784212', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF SERU: Fiji's national dish is Kokoda served in a half coconut shell! We cure diced Mahi-Mahi or Spanish Mackerel (Walu) in fresh lime and lemon juice, then fold in rich miti (thick coconut cream), diced tomatoes, spring onions, red chilies, and sea salt!"
  },
  TONGA: {
    id: 'chef_country_to', name: 'CHEF SALOTE (TONGA)', topic: 'COUNTRY CHEF • LU PULU & OTA IKA', x: 15, y: 11,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF SALOTE: Tonga's beloved feast is Lu Pulu baked in an Umu! Corned beef, diced onions, tomatoes, and rich coconut cream are wrapped inside tender young taro leaves (Lu) and banana leaves, then slow-baked over hot volcanic rocks!"
  },
  VANUATU: {
    id: 'chef_country_vu', name: 'CHEF KALTACK (VANUATU)', topic: 'COUNTRY CHEF • VANUATU LAP LAP', x: 15, y: 11,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffedd5', healsParty: true,
    fact: "CHEF KALTACK: Vanuatu's national dish is Lap Lap! We grate fresh yam, taro, or manioc (cassava) into a paste, layer it with island cabbage (bele), fresh coconut cream, and pork, beef, or flying fox, wrap it in heliconia leaves, and bake it under hot volcanic stones!"
  },
  SOLOMON_ISLANDS: {
    id: 'chef_country_sb', name: 'CHEF JOYCE (SOLOMON ISLANDS)', topic: 'COUNTRY CHEF • CASSAVA PUDDING & POI', x: 15, y: 11,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF JOYCE: In the Solomon Islands, our signature dish is Cassava Pudding (Kakake) and Fish in Coconut Milk! Grated cassava root, taro, and ripe bananas are mixed with rich coconut cream and ngali nuts, wrapped in banana leaves, and baked in a stone Motu oven!"
  },

  // --- SOUTH AMERICA (7 COUNTRIES) ---
  ECUADOR: {
    id: 'chef_country_ec', name: 'CHEF RODRIGO (ECUADOR)', topic: 'COUNTRY CHEF • ENCEBOLLADO & LLAPINGACHOS', x: 17, y: 5,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
    fact: "CHEF RODRIGO: Ecuador's national dish is Encebollado! We poach fresh albacore tuna in a broth of cassava root (yuca), tomatoes, cumin, and chili pepper, topped with lime-pickled red onions, cilantro, and crispy plantain chifles!"
  },
  PERU: {
    id: 'chef_country_pe', name: 'CHEF GASTON (PERU)', topic: 'COUNTRY CHEF • CEVICHE PERUANO & LOMO SALTADO', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF GASTON: Peru's world-famous dish is Ceviche Clasico! Cubes of fresh sea bass (Corvina) are cured in Leche de Tigre—freshly squeezed key lime juice, aji limo chili, garlic, and fish stock—tossed with julienned red onion and cilantro, and served with giant Andean corn (Choclo) and sweet potato (Camote)!"
  },
  BOLIVIA: {
    id: 'chef_country_bo', name: 'CHEF KAMILA (BOLIVIA)', topic: 'COUNTRY CHEF • SALTENAS BOLIVIANAS', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF KAMILA: Bolivia's signature morning pastry is the Saltena! We fill braided sweet-savory dough with diced beef or chicken, potatoes, peas, hard-boiled egg, olives, raisins, and spicy aji sauce set in chilled gelatin—which melts into steaming juicy broth inside the oven!"
  },
  PARAGUAY: {
    id: 'chef_country_py', name: 'CHEF SOLEDAD (PARAGUAY)', topic: 'COUNTRY CHEF • SOPA PARAGUAYA & CHIPA', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF SOLEDAD: Paraguay's national dish is Sopa Paraguaya—the only 'soup' in the world that is a solid cornbread! We bake fine yellow cornmeal, sauteed onions, milk, eggs, butter, and generous chunks of Paraguayan cheese into a rich, savory cake alongside cassava-starch Chipa!"
  },
  CHILE: {
    id: 'chef_country_cl', name: 'CHEF MATIAS (CHILE)', topic: 'COUNTRY CHEF • PASTEL DE CHOCLO & EMPANADAS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF MATIAS: Chile's signature comfort dish is Pastel de Choclo baked in a clay Paila bowl! A savory base of minced beef (Pino), onions, cumin, smoked paprika (Merquen), black olives, raisins, and hard-boiled egg is topped with sweet basil-infused ground corn puree and baked golden!"
  },
  ARGENTINA: {
    id: 'chef_country_ar', name: 'CHEF FRANCIS (ARGENTINA)', topic: 'COUNTRY CHEF • ASADO CRIOLLO & CHIMICHURRI', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF FRANCIS: Argentina's culinary heart is the Asado Criollo! Grass-fed Pampas beef short ribs (Tira de Asado) and flank steak (Vacio) are slow-grilled over quebracho wood embers and served with Chimichurri—finely chopped flat-leaf parsley, garlic, oregano, chili flakes, olive oil, and red wine vinegar!"
  },
  URUGUAY: {
    id: 'chef_country_uy', name: 'CHEF MATEO (URUGUAY)', topic: 'COUNTRY CHEF • CHIVITO URUGUAYO & DULCE DE LECHE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF MATEO: Uruguay's national sandwich is the Chivito! Thinly sliced grilled beef tenderloin (Lomo) is stacked on a toasted bun with cured ham, bacon, melted mozzarella, a fried egg, tomatoes, lettuce, olives, and mayonnaise!"
  },

  // --- MEDITERRANEAN (8 COUNTRIES) ---
  ITALY: {
    id: 'chef_country_it', name: 'CHEF MARCO (ITALY)', topic: 'COUNTRY CHEF • MARGHERITA PIZZA & CARBONARA', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
    fact: "CHEF MARCO: Italy's pride is Neapolitan Margherita Pizza and Roman Carbonara! Step into the Colosseum to collect real recipe ingredients in the Cooking Showdown!"
  },
  VATICAN_CITY: {
    id: 'chef_country_va', name: 'CHEF GIULIA (VATICAN CITY)', topic: 'COUNTRY CHEF • FETTUCCINE & TIRAMISU', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
    fact: "CHEF GIULIA: Classic Roman-style Fettuccine al Burro and espresso-soaked Tiramisu with mascarpone and cocoa are beloved treats right outside St. Peter's Square!"
  },
  SAN_MARINO: {
    id: 'chef_country_sm', name: 'CHEF LORENZO (SAN MARINO)', topic: 'COUNTRY CHEF • PIADA & TORTA TRE MONTI', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF LORENZO: San Marino's signature specialties are warm griddled Piadina flatbread stuffed with squacquerone cheese and prosciutto, plus layered chocolate-wafer Torta Tre Monti!"
  },
  MALTA: {
    id: 'chef_country_mt', name: 'CHEF NADIA (MALTA)', topic: 'COUNTRY CHEF • PASTIZZI & FENKATA', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF NADIA: Malta's flaky diamond-shaped Pastizzi pastries are filled with creamy ricotta or spiced mushy peas, baked golden alongside red-wine braised Fenkata!"
  },
  CYPRUS: {
    id: 'chef_country_cy', name: 'CHEF NIKOS (CYPRUS)', topic: 'COUNTRY CHEF • GRILLED HALLOUMI & SOUVLAKI', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
    fact: "CHEF NIKOS: Cyprus is famous for Halloumi—a high-melting-point sheep-and-goat cheese grilled golden without melting—served with lemon, olive oil, and warm pita!"
  },
  AUSTRIA: {
    id: 'chef_country_at', name: 'CHEF LUKAS (AUSTRIA)', topic: 'COUNTRY CHEF • WIENER SCHNITZEL & APFELSTRUDEL', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
    fact: "CHEF LUKAS: Vienna's classic Wiener Schnitzel fries paper-thin breaded veal golden in clarified butter, followed by flaky cinnamon-apple Apfelstrudel and Viennese coffee!"
  },
  SWITZERLAND: {
    id: 'chef_country_ch', name: 'CHEF CLAIRE (SWITZERLAND)', topic: 'COUNTRY CHEF • CHEESE FONDUE & ROSTI', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
    fact: "CHEF CLAIRE: Swiss Fondue melts Gruyere and Emmental cheese with dry white wine and a touch of starch so every dipped cube of crusty bread coats smoothly!"
  },
  CROATIA: {
    id: 'chef_country_hr', name: 'CHEF MATEO (CROATIA)', topic: 'COUNTRY CHEF • BLACK RISOTTO & PEKA', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
    fact: "CHEF MATEO: Along Croatia's Adriatic coast, Crni Rižot simmers Arborio rice with cuttlefish ink, garlic, white wine, and olive oil for a rich coastal specialty!"
  },
  // --- SOUTH ASIA (8) ---
  INDIA: {
    id: 'chef_country_in', name: 'CHEF VIKRAM (INDIA)', topic: 'COUNTRY CHEF • BUTTER CHICKEN & MASALA DOSA', x: 16, y: 12,
    skinColor: '#a16236', hatColor: '#f8fafc', shirtColor: '#c2410c', healsParty: true,
    fact: "CHEF VIKRAM: Namaste! India's culinary treasures include Murgh Makhani (Butter Chicken) simmered in spiced tomato-fenugreek gravy and crispy fermented Masala Dosa! Your party is fully healed!"
  },
  PAKISTAN: {
    id: 'chef_country_pk', name: 'CHEF ZAINAB (PAKISTAN)', topic: 'COUNTRY CHEF • SINDHI BIRYANI & NIHARI', x: 13, y: 12,
    skinColor: '#ca8a5b', hatColor: '#f8fafc', shirtColor: '#047857', healsParty: true,
    fact: "CHEF ZAINAB: Welcome! Pakistan's iconic feast is fragrant Sindhi Biryani layered with saffron basmati rice, alongside slow-braised Lahore Nihari! Your party is fully healed!"
  },
  NEPAL: {
    id: 'chef_country_np', name: 'CHEF TSERING (NEPAL)', topic: 'COUNTRY CHEF • DAL BHAT & MOMO DUMPLINGS', x: 13, y: 12,
    skinColor: '#e59866', hatColor: '#f8fafc', shirtColor: '#1d4ed8', healsParty: true,
    fact: "CHEF TSERING: Namaste! High in the Himalayas, Dal Bhat (lentil soup with steamed rice and spiced curry) and steamed Momo dumplings power every trekker! Your party is fully healed!"
  },
  BHUTAN: {
    id: 'chef_country_bt', name: 'CHEF SONAM (BHUTAN)', topic: 'COUNTRY CHEF • EMA DATSHI & RED RICE', x: 13, y: 12,
    skinColor: '#e59866', hatColor: '#f8fafc', shirtColor: '#d97706', healsParty: true,
    fact: "CHEF SONAM: Kuzuzangpo la! Bhutan's beloved national dish is Ema Datshi—a fiery stew of fresh green chilies melted into creamy local yak cheese served over nutty Bhutanese red rice! Your party is fully healed!"
  },
  BANGLADESH: {
    id: 'chef_country_bd', name: 'CHEF FARHANA (BANGLADESH)', topic: 'COUNTRY CHEF • SHORSHA ILISH & KACCHI BIRYANI', x: 13, y: 12,
    skinColor: '#a16236', hatColor: '#f8fafc', shirtColor: '#15803d', healsParty: true,
    fact: "CHEF FARHANA: Shagotom! Bangladesh's signature delicacy is Shorsha Ilish—hilsa river fish steamed in pungent golden mustard-seed paste with green chilies! Your party is fully healed!"
  },
  MYANMAR: {
    id: 'chef_country_mm', name: 'CHEF THIDA (MYANMAR)', topic: 'COUNTRY CHEF • MOHINGA & LAHPET THOKE', x: 13, y: 12,
    skinColor: '#ca8a5b', hatColor: '#f8fafc', shirtColor: '#b45309', healsParty: true,
    fact: "CHEF THIDA: Mingalaba! Myanmar's national breakfast is Mohinga—rich lemongrass-catfish noodle soup topped with crispy chickpea fritters, plus fermented tea-leaf salad (Lahpet Thoke)! Your party is fully healed!"
  },
  MALDIVES: {
    id: 'chef_country_mv', name: 'CHEF IBRAHIM (MALDIVES)', topic: 'COUNTRY CHEF • MAS HUNI & GARUDHIYA', x: 13, y: 12,
    skinColor: '#a16236', hatColor: '#f8fafc', shirtColor: '#0284c7', healsParty: true,
    fact: "CHEF IBRAHIM: Maruhabaa! Our Maldivian island breakfast is Mas Huni—smoked tuna tossed with freshly grated coconut, lime, onion, and chili eaten with warm Roshi flatbread! Your party is fully healed!"
  },
  SRI_LANKA: {
    id: 'chef_country_lk', name: 'CHEF ANUSHA (SRI LANKA)', topic: 'COUNTRY CHEF • KOTTU ROTI & HOPPERS', x: 13, y: 12,
    skinColor: '#784212', hatColor: '#f8fafc', shirtColor: '#0f766e', healsParty: true,
    fact: "CHEF ANUSHA: Ayubowan! Sri Lanka's street-food legend is rhythmic Kottu Roti chopped on a hot griddle, paired with bowl-shaped coconut Hoppers (Appa) and fiery Pol Sambol! Your party is fully healed!"
  }
};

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
  OMAN:         [{ monsterId: 'torkoal',    name: 'INCENSE TORKOAL',    x: 10, y: 11, fact: "TORKOAL: (Boswellia sacra trees in Oman's Dhofar hills produce aromatic Frankincense resin prized for over 5,000 years!)" }],
  ICELAND:      [{ monsterId: 'cetoddle',   name: 'GEYSER CETODDLE',    x: 16, y: 11, fact: "CETODDLE: (Iceland generates nearly 100% of its electricity from renewable geothermal steam and glacial hydropower!)" }],
  DENMARK:      [{ monsterId: 'mareep',     name: 'WINDMILL MAREEP',    x: 16, y: 11, fact: "MAREEP: (Denmark's offshore North Sea wind turbines generate over half of the nation's clean electricity!)" }],
  NORWAY:       [{ monsterId: 'perrserker', name: 'VIKING PERRSERKER',  x: 16, y: 11, fact: "PERRSERKER: (Norwegian Viking navigators tracked ocean swells, migrating seabirds, and calcite sunstones to cross the North Atlantic!)" }],
  SWEDEN:       [{ monsterId: 'stantler',   name: 'LAPLAND STANTLER',   x: 16, y: 11, fact: "STANTLER: (Reindeer eyes shift from gold in summer to deep blue in winter to see ultraviolet light across snowy Arctic twilight!)" }],
  FINLAND:      [{ monsterId: 'delibird',   name: 'FESTIVE DELIBIRD',   x: 10, y: 14, fact: "DELIBIRD: (Rovaniemi sits right on the Arctic Circle at 66.5°N—step onto the mat below the giant 4x4 Christmas Tree to decorate it with Pokémon stickers!)" }],
  ESTONIA:      [{ monsterId: 'porygon',    name: 'DIGITAL PORYGON',    x: 16, y: 11, fact: "PORYGON: (Estonia's X-Road digital backbone connects encrypted public services using cryptographic hash chains!)" }],
  LATVIA:       [{ monsterId: 'chatot',     name: 'CHOIR CHATOT',       x: 16, y: 11, fact: "CHATOT: (Latvia's Song Festival unites over 15,000 choir singers under Riga's acoustic wooden shell!)" }],
  LITHUANIA:    [{ monsterId: 'trevenant',  name: 'OAK TREVENANT',      x: 16, y: 11, fact: "TREVENANT: (Stelmužė Oak in Lithuania is over 1,500 years old—one of the oldest oak trees in Europe!)" }]
};

/********************************************************************
 * GLOBAL OVERWORLD ENTITY ORGANIZER (ZERO OVERLAPS & NO ANTARCTICA CHEFS)
 * - Injects Country Chefs (except Antarctica), Legendaries & Fun-Fact Pokémon
 * - Deduplicates repeated NPC IDs or duplicate overworld species per map
 * - Protects Portals, Monuments + Entrance Mats, Exits, Fly Spawns & Walls
 * - Guarantees every NPC/Chef/Pokémon stands on its own clear tile
 ********************************************************************/
function isCountryChefEntity(npc) {
  if (!npc) return false;
  const id = String(npc.id || '').toLowerCase();
  const topic = String(npc.topic || '').toUpperCase();
  return id.startsWith('chef_country_') || topic.includes('COUNTRY CHEF');
}

function isNpcChefEntity(npc) {
  if (!npc) return false;
  if (isCountryChefEntity(npc)) return true;
  const id = String(npc.id || '').toLowerCase();
  const name = String(npc.name || '').toUpperCase();
  const topic = String(npc.topic || '').toUpperCase();
  return id.startsWith('chef_') || name.includes('CHEF') || topic.includes('CHEF');
}

function isTileInsideReservedMonumentOrZone(mapKey, mapObj, col, row) {
  const keyUp = String(mapKey || '').toUpperCase();
  const rows = (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
  const maxR = rows.length || (typeof MAP_ROWS !== 'undefined' ? MAP_ROWS : 20);
  const maxC = (rows[0] ? rows[0].length : (typeof MAP_COLS !== 'undefined' ? MAP_COLS : 28));

  // Border ring
  if (col <= 0 || col >= maxC - 1 || row <= 0 || row >= maxR - 1) return true;

  // 2x2 Portal + arrival strip right below portal on all 10 portal hub maps
  if (WORLD_EXTRAS_PORTAL_HUBS.has(keyUp)) {
    if ((col === 13 || col === 14) && (row === 9 || row === 10 || row === 11)) return true;
  }

  // Default Fly landing spot
  if (keyUp === 'FINLAND' && col === 13 && row === 13) return true;
  if (keyUp !== 'FINLAND' && col === 13 && row === 12) return true;

  // Protect 1-tile arrival step directly inside any 'E' exit tile
  if (rows[0] && rows[0].charAt(col) === 'E' && row === 1) return true;
  if (rows[maxR - 1] && rows[maxR - 1].charAt(col) === 'E' && row === maxR - 2) return true;
  if (rows[row] && rows[row].charAt(0) === 'E' && col === 1) return true;
  if (rows[row] && rows[row].charAt(maxC - 1) === 'E' && col === maxC - 2) return true;

  // India 4x4 Taj Mahal + entrance mat
  if (keyUp === 'INDIA') {
    const tp = (typeof TAJ_MAHAL_PLACEMENT !== 'undefined') ? TAJ_MAHAL_PLACEMENT : { x: 12, y: 2, w: 4, h: 4, doorX: 13, doorW: 2, doorY: 6 };
    if (col >= tp.x && col < tp.x + tp.w && row >= tp.y && row < tp.y + tp.h) return true;
    if (row === tp.doorY && col >= tp.doorX && col < tp.doorX + tp.doorW) return true;
  }

  // Italy 4x4 Colosseum + entrance mat
  if (keyUp === 'ITALY') {
    const cp = (typeof COLOSSEUM_PLACEMENT !== 'undefined') ? COLOSSEUM_PLACEMENT : { x: 12, y: 2, w: 4, h: 4, doorX: 13, doorW: 2, doorY: 6 };
    if (col >= cp.x && col < cp.x + cp.w && row >= cp.y && row < cp.y + cp.h) return true;
    if (row === cp.doorY && col >= cp.doorX && col < cp.doorX + cp.doorW) return true;
  }

  // UAE 4x4 Burj Khalifa + entrance mat
  if (keyUp === 'UAE') {
    const bp = (typeof BURJ_KHALIFA_PLACEMENT !== 'undefined') ? BURJ_KHALIFA_PLACEMENT : { x: 12, y: 2, w: 4, h: 4, doorX: 13, doorW: 2, doorY: 6 };
    if (col >= bp.x && col < bp.x + bp.w && row >= bp.y && row < bp.y + bp.h) return true;
    if (row === bp.doorY && col >= bp.doorX && col < bp.doorX + bp.doorW) return true;
  }

  // Finland 4x4 Christmas Tree + entrance mat
  if (keyUp === 'FINLAND') {
    const fp = (typeof FINLAND_TREE_PLACEMENT !== 'undefined') ? FINLAND_TREE_PLACEMENT : { x: 12, y: 7, w: 4, h: 4, doorX: 13, doorW: 2, doorY: 11 };
    if (col >= fp.x && col < fp.x + fp.w && row >= fp.y && row < fp.y + fp.h) return true;
    if (row === fp.doorY && col >= fp.doorX && col < fp.doorX + fp.doorW) return true;
  }

  // Celadon Atoll (Tuvalu) 4x4 Ocean Fishing Yacht + boarding mat
  if (keyUp === 'TUVALU' && typeof _fishPlacement !== 'undefined' && _fishPlacement) {
    const yp = _fishPlacement;
    if (col >= yp.x && col < yp.x + yp.w && row >= yp.y && row < yp.y + yp.h) return true;
    if (row === yp.doorY && col >= yp.doorX && col < yp.doorX + yp.doorW) return true;
  }

  // All registered MONUMENT_DEFS (both raw x/y AND resolved center coords used by monument.js!)
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) {
    const isHub = WORLD_EXTRAS_PORTAL_HUBS.has(keyUp);
    for (const mon of Object.values(MONUMENT_DEFS)) {
      if (!mon) continue;
      const matched = String(mon.mapId || '').toUpperCase() === keyUp ||
        (typeof doesMonumentMatchMap === 'function' && doesMonumentMatchMap(mon, mapKey, mapObj));
      if (!matched) continue;
      const mw = mon.tilesW || mon.w || 4;
      const mh = mon.tilesH || mon.h || 4;
      // Reserve raw placement
      if (col >= mon.x && col < mon.x + mw && row >= mon.y && row < mon.y + mh) return true;
      // Reserve resolved placement for non-interactive monuments (12,4 on hubs; 12,8 on standard maps)
      if (typeof mon.doorX !== 'number') {
        const rcx = Math.floor((maxC - mw) / 2);
        const rcy = isHub ? 4 : Math.floor((maxR - mh) / 2);
        if (col >= rcx && col < rcx + mw && row >= rcy && row < rcy + mh) return true;
      }
      if (typeof mon.doorX === 'number' && typeof mon.doorY === 'number') {
        const dw = mon.doorW || 2;
        if (row === mon.doorY && col >= mon.doorX && col < mon.doorX + dw) return true;
      }
    }
  }

  if (typeof NON_INTERACTIVE_MONUMENTS !== 'undefined' && Array.isArray(NON_INTERACTIVE_MONUMENTS)) {
    for (const mon of NON_INTERACTIVE_MONUMENTS) {
      if (!mon || String(mon.mapId || '').toUpperCase() !== keyUp) continue;
      const mw = mon.tilesW || mon.w || 4;
      const mh = mon.tilesH || mon.h || 4;
      if (col >= mon.x && col < mon.x + mw && row >= mon.y && row < mon.y + mh) return true;
    }
  }

  return false;
}

function isNpcTileWalkableForEntity(mapObj, npc, col, row) {
  const rows = (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
  if (row < 1 || row >= rows.length - 1 || col < 1 || col >= (rows[row] ? rows[row].length - 1 : 27)) return false;
  const ch = rows[row].charAt(col);
  if (ch === 'P' || ch === '.' || ch === 'G' || ch === '~' || ch === 'M') return true;
  // Preserve intentional water legendaries (Kyogre / Lugia) and bridge captains on their signature tiles
  const lowerId = String((npc && (npc.monsterId || npc.id)) || '').toLowerCase();
  if (ch === 'W' && (lowerId.includes('kyogre') || lowerId.includes('lugia'))) return true;
  if (ch === 'B' && (lowerId.includes('ferry') || lowerId.includes('captain') || lowerId.includes('videographer'))) return true;
  return false;
}

function findOrganizedNonOverlappingTile(mapKey, mapObj, npc, occupiedSet, occupiedCoords) {
  const rows = (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
  const maxR = rows.length || 20;
  const maxC = rows[0] ? rows[0].length : 28;
  const prefX = Number.isFinite(npc.x) ? npc.x : 13;
  const prefY = Number.isFinite(npc.y) ? npc.y : 8;
  const preferGreenGrass = Boolean(npc._preferGreenGrass);

  const isValidSpot = (cx, cy, minDist, requireGrass) => {
    if (cx <= 1 || cx >= maxC - 2 || cy <= 1 || cy >= maxR - 2) return false;
    if (occupiedSet.has(`${cx},${cy}`)) return false;
    if (isTileInsideReservedMonumentOrZone(mapKey, mapObj, cx, cy)) return false;
    const ch = rows[cy] ? rows[cy].charAt(cx) : '';
    if (requireGrass) {
      if (ch !== 'G') return false;
    } else if (!isNpcTileWalkableForEntity(mapObj, npc, cx, cy)) {
      return false;
    }
    if (minDist > 1) {
      for (let i = 0; i < occupiedCoords.length; i++) {
        const oc = occupiedCoords[i];
        if (Math.abs(oc.x - cx) + Math.abs(oc.y - cy) < minDist) return false;
      }
    }
    return true;
  };

  // Keep current position if already clean, non-overlapping, and outside monuments/portals
  if (isValidSpot(prefX, prefY, 1, preferGreenGrass)) {
    return { x: prefX, y: prefY };
  }

  // Pass 1: Nearest walkable tile with >= 2 Manhattan spacing (clean, uncluttered layout!)
  // Pass 2: Nearest free walkable tile (if map has tight paths)
  const passes = preferGreenGrass
    ? [[2, true], [1, true], [2, false], [1, false]]
    : [[2, false], [1, false]];

  for (const [minDist, reqGrass] of passes) {
    let best = null;
    let bestScore = Infinity;
    for (let r = 2; r < maxR - 2; r++) {
      for (let c = 2; c < maxC - 2; c++) {
        if (!isValidSpot(c, r, minDist, reqGrass)) continue;
        const dist = Math.hypot(c - prefX, r - prefY);
        const tileCh = rows[r] ? rows[r].charAt(c) : '.';
        // Gently favor main paths ('P') & open plazas ('.') for human NPCs/Chefs
        const tileBonus = (!npc.isMonster && (tileCh === 'P' || tileCh === '.')) ? -0.45 : 0;
        const score = dist + tileBonus;
        if (score < bestScore) {
          bestScore = score;
          best = { x: c, y: r };
        }
      }
    }
    if (best) return best;
  }

  return { x: prefX, y: prefY };
}

function organizeAllWorldMapEntities() {
  if (typeof WORLD_MAPS === 'undefined' || !WORLD_MAPS) return;

  // Helper to resolve WORLD_MAPS entry even if key casing differs
  const mapLookup = {};
  Object.keys(WORLD_MAPS).forEach(k => { mapLookup[String(k).toUpperCase()] = WORLD_MAPS[k]; });

  // 1. Register Country Chefs for ALL 63 non-Antarctica countries (skips if map already has any chef!)
  Object.keys(COUNTRY_CHEF_NPCS).forEach(mapKey => {
    const keyUp = String(mapKey).toUpperCase();
    if (ANTARCTICA_NO_CHEF_MAPS.has(keyUp)) return;
    const mapObj = WORLD_MAPS[mapKey] || mapLookup[keyUp];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    const chef = COUNTRY_CHEF_NPCS[mapKey];
    const hasCountryChefAlready = mapObj.npcs.some(n => n && (n.id === chef.id || isCountryChefEntity(n)));
    if (!hasCountryChefAlready) {
      mapObj.npcs.push({ ...chef, healsParty: true });
    }
  });

  // 2. Register Remaining Overworld Legendaries, Ultra Beasts & Paradox Pokémon
  Object.keys(REMAINING_OVERWORLD_LEGENDARIES_BY_MAP).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    REMAINING_OVERWORLD_LEGENDARIES_BY_MAP[mapKey].forEach(leg => {
      const cleanMonId = leg.monsterId.toLowerCase();
      const npcId = 'overworld_' + cleanMonId;
      if (mapObj.npcs.some(n => n && (n.id === npcId || (n.monsterId && n.monsterId.toLowerCase() === cleanMonId)))) {
        return;
      }
      const isUB = (typeof ULTRA_BEAST_IDS !== 'undefined') && ULTRA_BEAST_IDS.has(cleanMonId);
      const isParadox = (typeof PARADOX_MONSTER_IDS !== 'undefined') && PARADOX_MONSTER_IDS.has(cleanMonId);
      mapObj.npcs.push({
        id: npcId,
        name: leg.name,
        topic: isUB
          ? 'ULTRA BEAST • RESPAWNS ON RE-ENTRY'
          : (isParadox ? 'PARADOX POKéMON • RESPAWNS ON RE-ENTRY' : 'LEGENDARY POKéMON • PRESS SPACE TO CHALLENGE'),
        x: leg.x,
        y: leg.y,
        isMonster: true,
        monsterId: cleanMonId,
        isLegendary: true,
        isUltraBeast: isUB,
        isParadox: isParadox,
        _preferGreenGrass: Boolean(leg.spawnOnGreenGrass),
        fact: `${leg.name}: ${leg.fact}`
      });
    });
  });

  // 3. Register Friendly Fun-Fact Overworld Pokémon (skip if same species already exists on map)
  Object.keys(FUN_FACT_OVERWORLD_POKEMON_BY_MAP).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    FUN_FACT_OVERWORLD_POKEMON_BY_MAP[mapKey].forEach(item => {
      const cleanMon = String(item.monsterId || '').toLowerCase();
      const npcId = 'funfact_' + mapKey.toLowerCase() + '_' + cleanMon;
      const alreadyHas = mapObj.npcs.some(n =>
        n && (n.id === npcId || (n.monsterId && String(n.monsterId).toLowerCase() === cleanMon))
      );
      if (alreadyHas) return;
      mapObj.npcs.push({
        id: npcId,
        name: item.name,
        topic: 'FUN FACT POKEMON • FRIENDLY',
        x: item.x,
        y: item.y,
        isMonster: true,
        monsterId: cleanMon,
        isLegendary: false,
        canRoam: true,
        fact: item.fact
      });
    });
  });

  // 4. Clean pass across ALL maps:
  //    - Enforce ZERO chefs in Antarctica
  //    - Deduplicate duplicate NPC IDs or duplicate monsterId entries
  //    - Guarantee ZERO coordinate overlaps & clear of all monuments, portals, exits, and walls!
  Object.keys(WORLD_MAPS).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    const keyUp = String(mapKey).toUpperCase();

    if (Array.isArray(mapObj.npcs)) {
      const seenIds = new Set();
      const seenMonsters = new Set();
      mapObj.npcs = mapObj.npcs.filter(npc => {
        if (!npc) return false;
        // Rule 1: Antarctica will NOT have chefs!
        if (ANTARCTICA_NO_CHEF_MAPS.has(keyUp) && isNpcChefEntity(npc)) return false;
        const nid = String(npc.id || '').toLowerCase();
        if (nid && seenIds.has(nid)) return false;
        if (nid) seenIds.add(nid);
        if (npc.isMonster && npc.monsterId) {
          const mid = String(npc.monsterId).toLowerCase();
          if (seenMonsters.has(mid)) return false;
          seenMonsters.add(mid);
        }
        return true;
      });
    }

    const occupiedSet = new Set();
    const occupiedCoords = [];

    const placeEntityList = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach(npc => {
        if (!npc) return;
        if (isNpcChefEntity(npc)) npc.healsParty = true;
        const spot = findOrganizedNonOverlappingTile(keyUp, mapObj, npc, occupiedSet, occupiedCoords);
        if (spot.x !== npc.x || spot.y !== npc.y) {
          npc.x = spot.x;
          npc.y = spot.y;
          if (npc.homeX !== undefined) npc.homeX = spot.x;
          if (npc.homeY !== undefined) npc.homeY = spot.y;
          if (typeof TILE_SIZE !== 'undefined') {
            if (npc.pixelX !== undefined) npc.pixelX = spot.x * TILE_SIZE;
            if (npc.pixelY !== undefined) npc.pixelY = spot.y * TILE_SIZE;
          }
        }
        occupiedSet.add(`${npc.x},${npc.y}`);
        occupiedCoords.push({ x: npc.x, y: npc.y });
      });
    };

    placeEntityList(mapObj.npcs);
    placeEntityList(mapObj.pokeNpcs);
  });
}

// Expose globally & run at script parse, DOMContentLoaded, and window load (once all monument files are ready!)
if (typeof window !== 'undefined') window.organizeAllWorldMapEntities = organizeAllWorldMapEntities;
try { organizeAllWorldMapEntities(); } catch (e) { console.warn('[world-extras] early organize:', e); }
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('DOMContentLoaded', () => {
    try { organizeAllWorldMapEntities(); } catch (e) {}
  });
  window.addEventListener('load', () => {
    setTimeout(() => { try { organizeAllWorldMapEntities(); } catch (e) {} }, 180);
  });
}