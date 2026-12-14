/********************************************************************
 * visuals-landmarks.js
 * Category: World Landmarks, Buildings & Transport (30 entries)
 * Auto-registers into VISUAL_QUESTIONS & VISUAL_CATEGORIES
 ********************************************************************/

const LANDMARKS_VISUAL_QUESTIONS = [
  // 1. House
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['House', 'Castle', 'Tent', 'Barn'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#78350f', b: '#0f172a', s: '#38bdf8', t: '#cbd5e1' }, grid: [".......bb.......","......bddb......",".....bddddb.....","....bdddddddb...","...bddddddddb...","..bdddddddddddb.",".bbbbbbbbbbbbbb.","..bppppppppppb..","..bppssppppspb..","..bppssppppspb..","..bppppbllpppb..","..bppppbllpppb..","..bppppbllpppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 2. Tent
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Tent', 'Mountain', 'Triangle', 'House'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fde68a', b: '#0f172a', s: '#1e293b', t: '#ea580c' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","...bppppppppb...","...bppppppppb...","..bppppbbppppb..",".bppppbssbppppb.",".bpppbbssbbpppb.","bppppbssssbppppb","bddddbssssbddddb","bbbbbbbbbbbbbbbb","................","................"] } },
  // 3. Castle
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Castle', 'House', 'Crown', 'Tower'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#78350f', t: '#ef4444' }, grid: ["..bb..bbbb..bb..","..bpb.bppb.bpb..","..bppbppppbppb..","..bppppppppppb..","..bplpppppppdb..","..bpppppppppdb..","..bpppppppppdb..","..bppppbbpppdb..","..bpppbssbppdb..","..bpppbssbppdb..","..bpppbssbppdb..","..bdddbssbdddb..","..bbbbbbbbbbbb..","................","................","................"] } },
  // 4. Car
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Car', 'Bus', 'Train', 'Boat'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#94a3b8' }, grid: ["................","................","................","....bbbbbbbb....","...bllllllllb...","..bllppppppplb..",".bbbbbbbbbbbbbb.","bppppppppppppppb","bsppppppppppppsb","bddddddddddddddd",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................"] } },
  // 5. Bus
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Bus', 'Car', 'Train', 'Truck'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................","................",".bbbbbbbbbbbbbb.","bppppppppppppppb","bpllbpllbpllbppb","bpllbpllbpllbppb","bppppppppppppppb","bppppppppppppppb","bddddddddddddddd",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................","................"] } },
  // 6. Airplane
  { type: 'FLYING', difficulty: 1, q: 'What is this?', options: ['Airplane', 'Bird', 'Rocket', 'Kite'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#94a3b8', t: '#ef4444' }, grid: [".......bb.......","......bppb......","......bllb......","......bppb......",".....bppppb.....",".bbbbbppppbbbbb.","bppppppppppppppb","bddddppppppddddb",".bbbbbppppbbbbb.","......bppb......","......bppb......","....bbppppbb....","....bdddddddb...",".....bbbbbb.....","................","................"] } },
  // 7. Rocket
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Rocket', 'Pencil', 'Airplane', 'Candle'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: [".......bb.......","......bddb......",".....bddddb.....","....bdddddddb...","....bppppppb....","....bppbbppb....","....bppllpbb....","....bppbbppb....","...bbppppppbb...","..bddbppppbddb..","..bddbppppbddb..","..bbb.bbbb.bbb..","......bttb......","......bssb......",".......ss.......","................"] } },
  // 8. Sailboat
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Sailboat', 'Whale', 'Hat', 'Tent'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#78350f', l: '#38bdf8', b: '#0f172a', s: '#ef4444', t: '#cbd5e1' }, grid: [".......bb.......","......bppb......","......bpppb.....",".....bpppppb....",".....bppppppb...","....bppppppppb..","....bpppppppppb.","....bbbbbbbbbbb.",".......bb.......",".bbbbbbbbbbbbbb.","..bdddddddddddb.","...bdddddddddb..","llllbbbbbbbbllll","llllllllllllllll","................","................"] } },
  // 9. Bicycle
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Bicycle', 'Glasses', 'Car', 'Motorcycle'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#cbd5e1', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["................","................","................","....bb....bbb...","....b.....b.....","....ppppppp.....","...p..p..p......",".bbbb.p.p.bbbb..","blllb.pp..blllb.","blblb..p..blblb.","blllb.....blllb.",".bbbb.....bbbb..","................","................","................","................"] } },
  // 10. Eiffel Tower
  { type: 'STEEL', difficulty: 2, q: 'Which famous world landmark is this?', options: ['Eiffel Tower', 'Big Ben', 'Lighthouse', 'Rocket'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: [".......bb.......",".......bp.......","......bppb......","......bppb......",".....bplpdb.....",".....bplpdb.....","....bbddddbb....","....bplpppdb....","...bplppppddb...","...bbbbbbbbbb...","..bplpbbbbpddb..","..bppb....bddb..",".bplb......bddb.",".bpb........bdb.","bttb........bttb","tttttttttttttttt"] } },
  // 11. Great Pyramid
  { type: 'GROUND', difficulty: 2, q: 'Which ancient world wonder is this?', options: ['Great Pyramid', 'Volcano', 'Tent', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#d97706' }, grid: ["................","..ss............","..ss............",".......bb.......","......blpb......",".....bllpdb.....","....bllppddb....","...bllpppdddb...","..bllppppddddb..",".bllpppppdddddb.","bllppppppddddddb","bllppppppddddddb","bttttttttttttttb","tttttttttttttttt","tttttttttttttttt","................"] } },
  // 12. Taj Mahal
  { type: 'FAIRY', difficulty: 2, q: 'Which world landmark is shown here?', options: ['Taj Mahal', 'Castle', 'Pagoda', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: [".......tt.......","......bllb......",".....bllllb.....","....bllllppb....",".t..bppppddb..t.",".b..bppppddb..b.",".p.bbbbbbbbbb.p.",".p.bplppppddb.p.",".p.bplpbbpddb.p.",".p.bppbssbddb.p.",".p.bppbssbddb.p.","bbbbbbbbbbbbbbbb","bppppppddppppppb","ssssssssssssssss","ssssssssssssssss","................"] } },
  // 13. Torii Gate
  { type: 'FIRE', difficulty: 2, q: 'Which traditional Japanese gate is this?', options: ['Torii Gate', 'Bridge', 'Arch', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#f87171', b: '#0f172a', s: '#1e293b', t: '#facc15' }, grid: ["................","bsbbbbbbbbbbbbsb","bssssssssssssssb",".bppppppppppppb.","..bbbppbtppbbb..","....bppbppb.....","..bbbbbbbbbbbb..","..bppppppppppb..","..bbbppbppbbbb..","....bppbppb.....","....bppbppb.....","....bppbppb.....","....bppbppb.....","...bsssssssb....","...bssb.bssb....","................"] } },
  // 14. Pagoda
  { type: 'DRAGON', difficulty: 2, q: 'What traditional East Asian tower is this?', options: ['Pagoda', 'Lighthouse', 'Castle', 'Windmill'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1e293b', l: '#facc15', b: '#0f172a', s: '#f8fafc', t: '#991b1b' }, grid: [".......ll.......","......bllb......","....bbddddbb....","...bddddddddb...",".....bssssb.....","...bbddddddbb...","..bdddddddddddb.","....bppppppb....","..bbddddddddbb..",".bddddddddddddb.","...bppppppppb...",".bbddddddddddbb.","bddddddddddddddb","..bpppbbbbpppb..","..btttbssbtttb..","..bbbbbbbbbbbb.."] } },
  // 15. Big Ben
  { type: 'STEEL', difficulty: 2, q: 'Which famous London landmark is this?', options: ['Big Ben', 'Eiffel Tower', 'Pagoda', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fef08a', b: '#0f172a', s: '#f8fafc', t: '#475569' }, grid: [".......bb.......","......bttb......",".....bttttb.....","....bttttttb....","....bbbbbbbb....","....bplllpdb....","....bplslpdb....","....bplbbpdb....","....bplllpdb....","....bbbbbbbb....","....bpdpdpdb....","....bpdpdpdb....","....bpdpdpdb....","....bpdpdpdb....","....bddddddb....","....bbbbbbbb...."] } },
  // 16. Moai Statue
  { type: 'ROCK', difficulty: 2, q: 'Which carved stone statue from Easter Island is this?', options: ['Moai Statue', 'Sphinx', 'Totem Pole', 'Knight'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#64748b', t: '#16a34a' }, grid: ["....bbbbbbbb....","...bllllllllb...","...bppppppppb...","...bddddddddb...","...bddbppbddb...","...bpppplppdb...","...bpppplppdb...","...bpppplppdb...","...bpppplppdb...","...bppddddpdb...","...bppppppppb...","...bpppddppdb...","....bdddddddb...","...bttttttttb...","..tttttttttttt..","................"] } },
  // 17. Liberty Torch
  { type: 'FIRE', difficulty: 2, q: 'Which famous monument feature is depicted here?', options: ['Liberty Torch', 'Lighthouse', 'Candle', 'Volcano'], answer: 0,
    pixelArt: { palette: { p: '#14b8a6', d: '#0f766e', l: '#fde047', b: '#0f172a', s: '#f97316', t: '#ef4444' }, grid: [".......ll.......","......lssl......",".....lsttsl.....",".....lssssl.....","......llll......","...bbbbbbbbbb...","...bppppppppb...","....bpddddpb....",".....bppppb.....",".....bpddpb.....",".....bppppb.....",".....bpddpb.....","....bppppppb....","....bpddddpb....","....bbbbbbbb....","................"] } },
  // 18. Step Pyramid
  { type: 'ROCK', difficulty: 2, q: 'What ancient Mesoamerican structure is this?', options: ['Step Pyramid', 'Castle', 'Pagoda', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#d6d3d1', d: '#78716c', l: '#f5f5f4', b: '#0f172a', s: '#44403c', t: '#15803d' }, grid: ["................","................",".....bbbbbb.....",".....bpbbpb.....","....bbbbbbbb....","...bpppddpppb...","...bpppsspppb...","..bppppddppppb..",".bpppppsspppppb.",".bpppppddpppppb.","bppppppssppppppb","bddddddssddddddb","bbbbbbbbbbbbbbbb","tttttttssstttttt","tttttttttttttttt","................"] } },
  // 19. Lighthouse
  { type: 'WATER', difficulty: 1, q: 'What coastal building guides ships at night?', options: ['Lighthouse', 'Windmill', 'Rocket', 'Castle'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#64748b' }, grid: [".......bb.......","......bddb......","..ll.bbbbbb.ll..","llll.bllllb.llll","..ll.bllllb.ll..",".....bbbbbb.....",".....bddddb.....",".....bppppb.....","....bdddddddb...","....bppppppb....","....bdddddddb...","...bppppppppb...","...bddddddddb...","..bttttttttttb..","ssssssssssssssss","................"] } },
  // 20. Watchtower
  { type: 'ROCK', difficulty: 2, q: 'Which famous fortification tower is this?', options: ['Watchtower', 'House', 'Windmill', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#a8a29e', d: '#57534e', l: '#d6d3d1', b: '#0f172a', s: '#16a34a', t: '#78716c' }, grid: ["................","..bb..bbbb..bb..","..bpb.bppb.bpb..","..bppbppppbppb..","..bplpppppppdb..","..bppbppppbppb..","..bpppppppppdb..","bbbbppppppppbbbb","bplpppppppppppdb","bppppppbbpppppdb","bdddddbttbdddddb","bdddddbttbdddddb","bbbbbbbbbbbbbbbb","ssssssssssssssss","ssssssssssssssss","................"] } },
  // 21. Opera House
  { type: 'WATER', difficulty: 2, q: 'Which famous harbor landmark has white sail-shaped roofs?', options: ['Opera House', 'Sailboat', 'Tent', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#0284c7', t: '#38bdf8' }, grid: ["................","................","......bb........",".....bllb.......","....bllppb..bb..","...bllppdb.bllb.","..bllppddbllppb.",".bllppddbllppdb.","bllppddbllppddbb","bpppddbpppddppdb","bbbbbbbbbbbbbbbb","bddddddddddddddd","ssssssssssssssss","sttsttsttsttstts","ssssssssssssssss","................"] } },
  // 22. Anchor
  { type: 'STEEL', difficulty: 1, q: 'What heavy metal object keeps a ship from drifting away?', options: ['Anchor', 'Hook', 'Key', 'Cross'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#334155', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["......bbbb......",".....bpbbpb.....","......bbbb......","...bbbbppbbbb...","...bppppppppb...","...bbbbppbbbb...","......bppb......","......bppb......",".bb...bppb...bb.","bppb..bppb..bppb",".bppb.bppb.bppb.","..bppbbppbbppb..","...bppppppppb...","....bdddddddb...","......bbbb......","................"] } },
  // 23. Train
  { type: 'STEEL', difficulty: 1, q: 'What rail vehicle travels along iron tracks?', options: ['Train', 'Bus', 'Car', 'Submarine'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#dc2626', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#94a3b8' }, grid: ["....ll..........","...llll.........","....bb..........","....bpb...bbbbb.","....bpb..bdddddb","...bppb..bdllldb","..bbbbbbbbdddddb",".bppppppppdddddb",".bppppppppdddddb","bsdddddddddddddb",".bbbbbbbbbbbbbb.","..bttb.bttb.bttb","...bb...bb...bb.","................","................","................"] } },
  // 24. Submarine
  { type: 'WATER', difficulty: 1, q: 'What underwater vessel explores the deep sea?', options: ['Submarine', 'Sailboat', 'Airplane', 'Bus'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................",".......bbb......",".......bpb......","......bppb......",".....bbbbbb.....",".....bppppb.....","..bbbbbbbbbbbb..",".bppppppppppppbb","bppbllpbllpbppbt","bppbllpbllpbppbt",".bddddddddddddbb","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 25. Hot Air Balloon
  { type: 'FLYING', difficulty: 1, q: 'What aircraft floats in the sky using heated air?', options: ['Hot Air Balloon', 'Umbrella', 'Rocket', 'Kite'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#3b82f6', l: '#facc15', b: '#0f172a', s: '#78350f', t: '#b45309' }, grid: ["....bbbbbbbb....","..bbppdllpppbb..",".bppddllllppddb.","bppddllllppddppb","bppddllllppddppb","bppddllllppddppb",".bppddllllppddb.","..bppddllppddb..","...bbppddppbb...",".....bbbbbb.....",".....b....b.....",".....bbbbbb.....",".....bssttb.....",".....bssttb.....","......bbbb......","................"] } },
  // 26. Helicopter
  { type: 'FLYING', difficulty: 1, q: 'What aircraft uses spinning top blades to hover?', options: ['Helicopter', 'Airplane', 'Rocket', 'Submarine'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#38bdf8', b: '#0f172a', s: '#cbd5e1', t: '#475569' }, grid: ["................","..bbbbbbbbbbbb..",".......bb.......","....bbbbbbbb....","...bllppppppb...","..blllppppppbbbb","..blllpppppppppb","..bddddddddbbbbb","...bbbbbbbb.....",".....b..b.......","...bbbbbbbb.....","................","................","................","................","................"] } },
  // 27. Windmill
  { type: 'FLYING', difficulty: 1, q: 'What classic structure harnesses wind energy with spinning blades?', options: ['Windmill', 'Lighthouse', 'Castle', 'Tree'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#dc2626', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#22c55e' }, grid: ["..bb........bb..",".bssb......bssb.","..bssb....bssb..","...bssbbbbssb...","....bbddddbb....",".....bddddb.....","....bssbbssb....","...bssbppbssb...","..bssbppppbssb..",".bssbppppppbssb.","..bb.bppppb.bb..","....bppbsspb....","....bppbsspb....","...tttttttttt...","................","................"] } },
  // 28. Igloo
  { type: 'ICE', difficulty: 1, q: 'What dome-shaped shelter is built from blocks of compacted snow?', options: ['Igloo', 'Tent', 'House', 'Castle'], answer: 0,
    pixelArt: { palette: { p: '#e0f2fe', d: '#7dd3fc', l: '#ffffff', b: '#0f172a', s: '#1e293b', t: '#38bdf8' }, grid: ["................","................","................",".....bbbbbb.....","...bbllppddbb...","..bllppdppddpb..",".bllbbbbbbbbddb.",".bppdppdppdppdb.","bppppppbbbbppddb","bddddpbssssbpddb","bpppppbssssbpddb","bdddddbssssbdddb","bbbbbbbbbbbbbbbb","tttttttttttttttt","................","................"] } },
  // 29. Yurt
  { type: 'GROUND', difficulty: 2, q: 'What portable round felt tent is used by nomads across the steppe?', options: ['Yurt', 'Igloo', 'Castle', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","......bbbb......",".....bllllb.....","...bbppppppbb...","..bppppppppppb..",".bllllllllllllb.",".bppppppppppppb.",".bppppbllbppppb.",".bppppblsbppppb.",".bddddbllbddddb.",".bbbbbbbbbbbbbb.","tttttttttttttttt","tttttttttttttttt","................","................"] } },
  // 30. Traffic Light
  { type: 'ELECTRIC', difficulty: 1, q: 'What street signal uses red, yellow, and green lights?', options: ['Traffic Light', 'Lighthouse', 'Battery', 'Camera'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#475569' }, grid: [".....bbbbbb.....","....bppppppb....","....bpddddpb....","....bpddddpb....","....bppppppb....","....bpllllpb....","....bpllllpb....","....bppppppb....","....bpsssspb....","....bpsssspb....","....bppppppb....",".....bbbbbb.....","......bttb......","......bttb......","......bttb......","......bbbb......"] } },
];

if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) {
  VISUAL_QUESTIONS.push(...LANDMARKS_VISUAL_QUESTIONS);
}
if (typeof VISUAL_CATEGORIES !== 'undefined') {
  VISUAL_CATEGORIES['landmarks'] = LANDMARKS_VISUAL_QUESTIONS;
}
