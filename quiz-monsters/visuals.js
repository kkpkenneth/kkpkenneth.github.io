/********************************************************************
 * visuals.js
 * Shared 16x16 Visual Vocabulary Clue Bank (1146 VISUAL_QUESTIONS)
 * - Shared across all 8 world regions (zero region exclusivity)
 * - Uniform formatting, 16x16 grid validation & sequential numbering
 ********************************************************************/

const VISUAL_QUESTIONS = [
  // 1. Apple
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Apple', 'Banana', 'Grapes', 'Carrot'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: [".......bb.......","......btbssss...",".....btbsssss...","...bbbbbssss....","..bppppppbbb....",".bpllpppppppb...","bplllppppppppb..","bplppppppppppdb.","bppppppppppppddb","bppppppppppppddb","bpppppppppppdddb",".bppppppppppdddb",".bddddddddddddb.","..bdddddddddddb.","...bbbb..bbbb...","................"] } },
  // 2. Banana
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Banana', 'Lemon', 'Cheese', 'Corn'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#cca714', l: '#a16207', b: '#a16207', s: '#14532d', t: '#166534' }, grid: ["................","................","................","......llll......",".......lllll....",".......pbdllll..","......ppdpdplll.",".....ppddppbll..","....ppddpppdp...",".ppppddpppddp...","..ppddppppdpp...","..dddppppdpp....","...ppppddpp.....","....pddpppp.....","......pppp......","................"] } },
  // 3. Watermelon
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Watermelon', 'Strawberry', 'Tomato', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#e11d48', l: '#bbf7d0', b: '#0f172a', s: '#16a34a', t: '#ffffff' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bpbppppb....","...bpppppbppb...","..bpppbppppppb..",".bpppppppbpppdb.","bpppbppppppppddb","bllllllllllllllb",".bssssssssssssb.","..bssssssssssb..","...bbbbbbbbbb...","................","................","................"] } },
  // 4. Pizza
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Pizza', 'Sandwich', 'Taco', 'Pancake'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#d97706', l: '#fef08a', b: '#0f172a', s: '#dc2626', t: '#b45309' }, grid: ["....bbbbbbbb....","...bddddddddb...","..bdddddddddddb.","..bpppppppppppb.","...bpssbppppb...","...bpssbpppb....","....bppppppb....","....bpppbppb....",".....bpppppb....",".....bppssbb....","......bpppb.....","......bppb......",".......bpb......",".......bb.......","................","................"] } },
  // 5. Hamburger
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Hamburger', 'Hot Dog', 'Donut', 'Muffin'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bpplpplpplpppb.","bppppppppppppppb","bbbbbbbbbbbbbbbb","bssssssssssssssb","bttttttttttttttb","bllllllllllllllb","bddddddddddddddb","bddddddddddddddb","bbbbbbbbbbbbbbbb",".bppppppppppppb.","..bbbbbbbbbbbb..","................","................","................"] } },
  // 6. Sushi
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Sushi', 'Dumpling', 'Bread', 'Omelette'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#fecdd3', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppplpppppppbb.","bpppplppbbbbpppb","bppppppbbbbbbppb",".bbbbbbbbbbbbppb","..bssssssbbbbssb","..bssssssbbbbssb","..bssssstbbbbssb","...bbbbbbbbbbbb.","................","................","................","................"] } },
  // 7. Ice Cream
  { type: 'ICE', difficulty: 1, q: 'What is this?', options: ['Ice Cream', 'Cupcake', 'Lollipop', 'Pudding'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#d97706', l: '#fbcfe8', b: '#0f172a', s: '#ef4444', t: '#b45309' }, grid: [".......bb.......","......bssb......","....bbppppbb....","...bppllllppb...","..bpppllllpppb..","..bppppppppppb..",".bppppppppppppb.","..bbbbbbbbbbbb..","...bddtddtddb...","....bddddddb....","....bddtdddb....",".....bddddb.....",".....bddtdb.....","......bddb......",".......bb.......","................"] } },
  // 8. Fried Egg
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Fried Egg', 'Pancake', 'Cheese', 'Cookie'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#e2e8f0', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#ffffff' }, grid: ["................","....bbbbbbb.....","..bbpppppppbb...",".bpppppppppppb..","bppppbbbbpppppb.","bpppblsslbpppppb","bppblsssssbppppb","bppbssssssbppppb","bpppblsslbppppdb",".bpppbbbbppppddb",".bppppppppppddb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................"] } },
  // 9. Carrot
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Carrot', 'Chili Pepper', 'Corn', 'Radish'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["..........bb.bb.",".........bssbssb",".........bssssb.","........bbttbb..","......bbppppb...",".....bppddppb...","....bppppppb....","...bppddppb.....","..bppppppb......","..bppddpb.......",".bpppppb........",".bppddb.........","bppppb..........","bppdb...........",".bbb............","................"] } },
  // 10. Strawberry
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Strawberry', 'Cherry', 'Apple', 'Tomato'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fef08a', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["......bbbb......","....bbssssbb....","...bssssssssb...","..bbbbssssbbbb..",".bppppbbbbppppb.","bpplppplppplpppb","bpppppppppppppdb","bpplppplppplppdb",".bpppppppppppdb.",".bpplppplpppddb.","..bpppppppppdb..","...bpplpppddb...","....bpppppdb....",".....bppddb.....","......bbbb......","................"] } },
  // 11. Grapes
  { type: 'POISON', difficulty: 1, q: 'What is this?', options: ['Grapes', 'Blueberries', 'Plums', 'Eggplant'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#d8b4fe', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: [".......bb.......","......bttbss....",".....bbbbsss....","...bbppbbppbb...","..bplppbbplppb..","..bppppbbppppb..","..bbppbbppbbpb..",".bplppbbplppbb..",".bppppbbppppb...","..bbppbbppbb....","...bplppbbplb...","...bppppbbppb...","....bbppbbpb....",".....bplppb.....","......bbbb......","................"] } },
  // 12. Pineapple
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Pineapple', 'Mango', 'Coconut', 'Durian'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#4ade80', b: '#0f172a', s: '#16a34a', t: '#fef08a' }, grid: [".....bb..bb.....","....bssbbssb....","...bslsssslss...","....bssssssb....","...bbbbbbbbbb...","..bppdpppdpppb..",".bppdpppdpppdppb",".bppppppppppppb.",".bpdpptdpppdpppb",".bppppppppppppb.",".bppdpppdpppdppb",".bppppppppppppb.","..bpdpptdpppdb..","...bbbbbbbbbb...","................","................"] } },
  // 13. Chili Pepper
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Chili Pepper', 'Carrot', 'Strawberry', 'Sausage'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#7f1d1d', l: '#fca5a5', b: '#0f172a', s: '#16a34a', t: '#15803d' }, grid: ["...........bb...","..........bssb..",".........bssssb.","........bbssssb.",".......bppbbbb..","......bpllppb...",".....bpllppdb...","....bppppppdb...","...bppppppdddb..","..bppppppddddb..",".bppppppddddb...","bppppppddddb....","bpppppddddb.....",".bbbbbbbb.......","................","................"] } },
  // 14. Cheese
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Cheese', 'Butter', 'Cake', 'Bread'], answer: 0,
    pixelArt: { palette: { p: '#fde047', d: '#eab308', l: '#fef9c3', b: '#0f172a', s: '#ca8a04', t: '#a16207' }, grid: ["................","........bbbb....","......bbppppb...","....bbpppppppb..","..bbppppssppppb.",".bppppppsspppppb","bbbbbbbbbbbbbbbb","bddddssddddddddb","bddddssddddssddb","bddddddddddssddb","bssddddddddddddb","bssddddddddddddb","bbbbbbbbbbbbbbbb","................","................","................"] } },
  // 15. Rice Ball
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Rice Ball', 'Sandwich', 'Dumpling', 'Tofu'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#1e293b', t: '#334155' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bpppbbbbbbpppb.","bppppbsssssbpppb","bppppbsssssbppdb","bpppdpbssssbpddb",".bdddbsssssbddb.","..bbbbbbbbbbbb..","................","................"] } },
  // 16. Donut
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Donut', 'Bagel', 'Cookie', 'Pancake'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#d97706', l: '#fde047', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppplppppspppb.","bppppppppppppppb","bppsppbbbbppplpb","bpppppbbbbpppppb","bdppppbbbbppppdb","bddppppppppppddb",".bddddppppddddb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................"] } },
  // 17. Noodle Bowl
  { type: 'DRAGON', difficulty: 1, q: 'What is this?', options: ['Noodle Bowl', 'Salad', 'Porridge', 'Fried Rice'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fde047', b: '#0f172a', s: '#f8fafc', t: '#22c55e' }, grid: ["................","...s...s...s....","..s...s...s.....","................",".bbbbbbbbbbbbbb.","blllssllllttlllb","bllssssllllttllb","bbbbbbbbbbbbbbbb","bppppppppppppppb","bpsssssssssssspb",".bppppppppppppb.","..bddddddddddb..","...bbbbbbbbbb...","....bbbbbbbb....","................","................"] } },
  // 18. Chicken Leg
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Chicken Leg', 'Steak', 'Sausage', 'Fish'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#f59e0b', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: ["................","....bbbbbb......","..bbppppppbb....",".bpplllpppppb...","bppllllppppppb..","bppppppppppppdb.","bppppppppppppddb",".bppppppppppddb.","..bbpppppppddbb.","....bbbbppppbb..","........bssb....",".........bssb...",".........bssbbb.","..........bssssb","..........bbbbbb","................"] } },
  // 19. Croissant
  { type: 'FLYING', difficulty: 1, q: 'What is this?', options: ['Croissant', 'Pretzel', 'Baguette', 'Waffle'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#fef3c7', t: '#78350f' }, grid: ["................","....bbbbbbbb....","..bbppllllpbb...",".bpppbllllbpppb.","bpppbddddddbpppb","bppb..bbbb..bppb","bddb........bddb",".bbb........bbb.","................","................","................","................","................","................","................","................"] } },
  // 20. Takoyaki
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Takoyaki', 'Meatball', 'Potato', 'Mushroom'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: [".......tt.......",".....bbllbb.....","...bbddddddbb...","..bddddddddddb..",".bddlsddddslddb.",".bdllddddddllddb","bppppddddddppppb","bppppppppppppppb","bppppppppppppppb","bppppppppppppppb",".bppppppppppppb.","..bbppppppppbb..","...bbbbbbbbbb...","................","................","................"] } },
  // 21. Cherries
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Cherries', 'Strawberries', 'Plums', 'Apples'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["........bbbb....",".......bssssb...","......bsb..bb...",".....bsb..bsb...","....bsb...bsb...","...bsb....bsb...","..bbbb...bbbb...",".bppppb.bppppb..","bplpppbbplppppb.","bpppppdbpppppdb.","bppppddbppppddb.",".bddddb..bddddb.","..bbbb....bbbb..","................","................","................"] } },
  // 22. Lemon
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Lemon', 'Orange', 'Potato', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#fde047', d: '#ca8a04', l: '#fef9c3', b: '#0f172a', s: '#22c55e', t: '#eab308' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bpplllllpppb..",".bpplllllpppppb.","bbppppppppppppbb","bpppppppppppppdb","bbpppppppppppddb",".bppppppppppddb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................","................","................","................"] } },
  // 23. Broccoli
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Broccoli', 'Cabbage', 'Spinach', 'Celery'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#4ade80', b: '#0f172a', s: '#86efac', t: '#a3e635' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppllpplllpppb.","bpplpppppppppddb","bppppppppppppddb","bpppddddddddppdb",".bbddddddddddbb.","...bbbssssbbb...",".....bssssb.....",".....bssssb.....",".....bssssb.....",".....bssssb.....","......bbbb......","................","................","................"] } },
  // 24. Corn
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Corn', 'Banana', 'Wheat', 'Pineapple'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["......bbbb......",".....bppdpb.....","....bplppdpb....","....bppdpplb....","...bplppdpppb...","...bppdpplppb...","..bbppdppdppbb..",".bssbppdppdbssb.",".bsssbppppbsssb.","..bsssbbbbsssb..","...bssssssssb...","....bbttttbb....","......bbbb......","................","................","................"] } },
  // 25. Mushroom
  { type: 'POISON', difficulty: 1, q: 'What is this?', options: ['Mushroom', 'Onion', 'Garlic', 'Turnip'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#f8fafc', b: '#0f172a', s: '#fde68a', t: '#d6d3d1' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bpplllppppllpb.","bppllllpppplllpb","bppppppppppppppb","bpppppplllpppppb","bdddddlllllddddb",".bbbbbbbbbbbbbb.","....bssssssb....","....bssssssb....","...bssssssttb...","...bssssssttb...","....bbbbbbbb....","................","................","................"] } },
  // 26. Bread
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Bread', 'Cheese', 'Cake', 'Steak'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fef3c7', b: '#0f172a', s: '#fde68a', t: '#78350f' }, grid: ["................","...bbbbbbbbbb...","..bppppppppppb..",".bppddddddddppb.","bpppllllllllpppb","bbllllllllllllbb",".bllllllllllllb.",".bllllllllllllb.",".blllllllllllssb",".bllllllllllssb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 27. Pretzel
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Pretzel', 'Croissant', 'Donut', 'Cookie'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#f8fafc', b: '#0f172a', s: '#d97706', t: '#fef08a' }, grid: ["..bbbb....bbbb..",".bppplb..bppppb.","bpppppb..bpppppb","bpbbbpb..bpbbbpb","bpppbpbbbbpbpppb",".bpppbppppbpppb.","..bbppplpppppbb.","...bppppppppb...","..bppbbppbbppb..","..bddddbbddddb..","...bbbb..bbbb...","................","................","................","................","................"] } },
  // 28. Taco
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Taco', 'Pizza', 'Burger', 'Burrito'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: ["................","................","....bbbbbbbb....","..bbssstttssbb..",".bsstttssstttsb.","bbddddddddddddbb","bppppppppppppppb","bppppllllllppppb","bpppppppppppppdb",".bppddddddddddpb","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 29. Hot Dog
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Hot Dog', 'Sandwich', 'Sausage', 'Taco'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#d97706', l: '#facc15', b: '#0f172a', s: '#fef3c7', t: '#991b1b' }, grid: ["................","................","...bbbbbbbbbb...","..bddddddddddb..",".bddddddddddddd.","bbppppppppppppbb","bpplllppplllpppb","bpppplllppplllpb","bbddddddddddddbb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 30. French Fries
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['French Fries', 'Popcorn', 'Noodles', 'Chips'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#eab308', t: '#fde047' }, grid: ["...bb.bb.bb.....","..bllbllbllb.bb.",".bbllbllbllbbllb","bllbllbllbllbllb","bllbllbllbllbllb","bbbbbbbbbbbbbbbb","bppppppppppppppb","bpppppplllpppppb","bpppppplllppppdb",".bpppppppppppdb.",".bppppppppppddb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................"] } },
  // 31. Steak
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Steak', 'Chicken', 'Bread', 'Pie'], answer: 0,
    pixelArt: { palette: { p: '#b91c1c', d: '#78350f', l: '#f8fafc', b: '#0f172a', s: '#fca5a5', t: '#451a03' }, grid: ["................","...bbbbbbbbbb...","..bllllllllllb..",".blpppppppppplb.","blppppsssspppplb","blpppsbllbsppplb","blpppsbllbsppplb",".blpppsssspppplb",".bddddddddddddb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................"] } },
  // 32. Shrimp
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Shrimp', 'Crab', 'Fish', 'Lobster'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#f8fafc', b: '#0f172a', s: '#fda4af', t: '#fef08a' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppddppppddppb.","bpppbpppppppbppb","bpppb..bbbbppppb",".bppb.....bddddb","..bbb....bppppb.",".........bddddb.","........bppppb..","....bb..bddddb..","...bppbbppppb...","...bddddddddb...","....bbbbbbbb....","................","................","................"] } },
  // 33. Crab
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Crab', 'Lobster', 'Spider', 'Shrimp'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fef08a', b: '#0f172a', s: '#fca5a5', t: '#ffffff' }, grid: [".bb..........bb.","bppb........bppb","bpppbb....bbpppb",".bpppbppppbpppb.","..bbppbpbbppbb..","...bppppppppb...","..bppppppppppb..",".bbpddddddddpbb.","bpb.bdddddddb.bp","bb...bb..bb...bb","................","................","................","................","................","................"] } },
  // 34. Fish
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Fish', 'Whale', 'Shark', 'Dolphin'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["................","......bbbb......","....bbssssbb..bb","..bbppppppppbbpb",".bpptbpppppppppb","bpppppppppppddpb","bppplllllllppdpb",".bddddddddddddbb","....bbddddbb..bb","......bbbb......","................","................","................","................","................","................"] } },
  // 35. Cupcake
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Cupcake', 'Ice Cream', 'Muffin', 'Cake'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#d97706', l: '#fbcfe8', b: '#0f172a', s: '#ef4444', t: '#fde68a' }, grid: [".......bb.......","......bssb......","....bbppppbb....","..bbppllllppbb..",".bppppllllppppb.",".bppppppppppppb.","..bbbbbbbbbbbb..","..bdtdtdtdtdtb..","...bdtdtdtdtb...","...bdtdtdtdtb...","....bdddddddb...","....bbbbbbbb....","................","................","................","................"] } },
  // 36. Cookie
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Cookie', 'Pancake', 'Donut', 'Potato'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#451a03', l: '#f59e0b', b: '#0f172a', s: '#92400e', t: '#fef3c7' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppddppppllppb.","bpppddppppddpppb","bpppppddpppppppb","bpplllppppddpppb","bppddpppppppppsb",".bppppddpppppsb.","..bbssssssssbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 37. Candy
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Candy', 'Bowtie', 'Cookie', 'Lollipop'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#f8fafc', b: '#0f172a', s: '#38bdf8', t: '#fde047' }, grid: ["................","................","bb....bbbb....bb","bsb..bppppb..bsb","bssbbppllppbbssb","bssssbppppbssssb","bssbbppddppbbssb","bsb..bddddb..bsb","bb....bbbb....bb","................","................","................","................","................","................","................"] } },
  // 38. Lollipop
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Lollipop', 'Ice Cream', 'Balloon', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#e11d48', l: '#ffffff', b: '#0f172a', s: '#fde047', t: '#cbd5e1' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppllllllllppb.","bpplppppppppllpb","bpplppllllppplpb","bpplpplsslppplpb","bpplpppllllpplpb",".bppllllllllppb.","..bbppppppppbb..","....bbbbbbbb....",".......bb.......",".......bb.......",".......bb.......",".......bb.......",".......bb.......","................"] } },
  // 39. Chocolate
  { type: 'DARK', difficulty: 1, q: 'What is this?', options: ['Chocolate', 'Waffle', 'Brick', 'Book'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#92400e', b: '#0f172a', s: '#ef4444', t: '#f8fafc' }, grid: ["...bbbbbbbbbb...","...bllbllbllb...","...bpdbpdbpdb...","...bbbbbbbbbb...","...bllbllbllb...","...bpdbpdbpdb...","...bbbbbbbbbb...","..bttttttttttb..","..bssssssssssb..","..bssssssssssb..","..bssssssssssb..","..bssssssssssb..","...bbbbbbbbbb...","................","................","................"] } },
  // 40. Pancakes
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Pancakes', 'Hamburger', 'Sandwich', 'Cake'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#78350f', t: '#f8fafc' }, grid: ["......bbbb......","....bbllllbb....","..bbssssssssbb..",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bddddddddddddb.","tttttttttttttttt",".bbbbbbbbbbbbbb.","................","................","................","................","................"] } },
  // 41. Waffle
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Waffle', 'Cookie', 'Toast', 'Cheese'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#fef3c7', t: '#78350f' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppppppllllppb.",".bpddppllllddpb.",".bpddppddppddpb.",".bppppppppppppb.",".bpddppddppddpb.",".bppppppppppppb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 42. Sandwich
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Sandwich', 'Cake', 'Toast', 'Burger'], answer: 0,
    pixelArt: { palette: { p: '#fef3c7', d: '#d97706', l: '#ffffff', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: ["................","..bbbbbbbbbbbb..",".bddddddddddddb.",".bppppppppppppb.","..bppppppppppb..","..bssssssssssb..","..bttttttttttb..","..bppppppppppb..",".bppppppppppppb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 43. Dumpling
  { type: 'DRAGON', difficulty: 1, q: 'What is this?', options: ['Dumpling', 'Garlic', 'Cloud', 'Egg'], answer: 0,
    pixelArt: { palette: { p: '#fef3c7', d: '#fde68a', l: '#fffbeb', b: '#0f172a', s: '#b45309', t: '#d97706' }, grid: ["................","................",".....bb..bb.....","...bbllbbllbb...","..blltllltlltb..",".bllptlllltpllb.",".bppppllllppppb.","bppppppppppppppb","bpppddddddddpppb","bddddddddddddddb",".bssssssssssssb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 44. Coffee
  { type: 'DARK', difficulty: 1, q: 'What is this?', options: ['Coffee', 'Soup', 'Juice', 'Milk'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#78350f', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["....s...s.......","...s...s........","................",".bbbbbbbbbbbb...","bllllllllllllbbb","bppppppppppppbpb","bppppppppppppbpb","bppppppppppppbbb",".bppppppppddpb..","..bdddddddddb...","...bbbbbbbbb....","bbbbbbbbbbbbbbbb","................","................","................","................"] } },
  // 45. Milk
  { type: 'ICE', difficulty: 1, q: 'What is this?', options: ['Milk', 'Juice', 'Water', 'Soda'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#0284c7', t: '#cbd5e1' }, grid: [".....bbbbbb.....","....bppppppb....","...bppddddppb...","..bbbbbbbbbbbb..","..bppppppppppb..","..bdddddddddddb.","..bdddddddddddb.","..bppppppppppb..","..bppddddddppb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 46. Orange Juice
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Orange Juice', 'Tea', 'Coffee', 'Soup'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#ea580c', l: '#e0f2fe', b: '#0f172a', s: '#ef4444', t: '#fde047' }, grid: ["..........sss...",".........ss.....","........ss......","...bbbbbbbbbb...","...bllllllllb...","...bppppppppb...","...bppptttppb...","...bppppppppb...","...bpppppppddb..","...bppppppdddb..","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  // 47. Bubble Tea
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Bubble Tea', 'Coffee', 'Smoothie', 'Soda'], answer: 0,
    pixelArt: { palette: { p: '#fde68a', d: '#d97706', l: '#fef3c7', b: '#0f172a', s: '#f472b6', t: '#451a03' }, grid: [".......bbb......",".......bsb......","...bbbbbsbbbbb..","..blllllllllllb.","...bpppppppppb..","...bpplllllppb..","...bpppppppppb..","...bptpbptpbpb..","...bpbptpbptpb..","...bttbttbttdb..","....bbbbbbbbb...","................","................","................","................","................"] } },
  // 48. Cake
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Cake', 'Pie', 'Pudding', 'Bread'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#f472b6', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#fbcfe8' }, grid: ["....l...l...l...","....s...s...s...","....b...b...b...","..bbbbbbbbbbbb..",".bppppppppppppb.",".bppddsddsddppb.",".bddddddddddddb.",".bttttttttttttb.",".bddddddddddddb.","bbbbbbbbbbbbbbbb","................","................","................","................","................","................"] } },
  // 49. Popcorn
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Popcorn', 'French Fries', 'Cupcake', 'Ice Cream'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f8fafc', l: '#fde047', b: '#0f172a', s: '#facc15', t: '#dc2626' }, grid: ["....bbbbbbbb....","..bbllllslllbb..",".bllllslllllllb.",".bbbbbbbbbbbbbb.","..bppddppddppb..","..bppddppddppb..","..bppddppddppb..","...bpddppddpb...","...bpddppddpb...","...bpddppddpb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 50. Avocado
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Avocado', 'Pear', 'Kiwi', 'Mango'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#14532d', l: '#bef264', b: '#0f172a', s: '#78350f', t: '#a16207' }, grid: ["......bbbb......","....bbddddbb....","...bdppppppdb...","..bdppllllppdb..","..bdpllllllppdb.",".bdppbbbbllllpdb",".bdpbsstssbllpdb",".bdpbsstssbllpdb",".bdppbbbbblllpdb","..bdpppppppppdb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  // 51. Red
  { type: 'FIRE', difficulty: 1, q: 'What color is this?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 52. Blue
  { type: 'WATER', difficulty: 1, q: 'What color is this?', options: ['Blue', 'Red', 'Yellow', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#3b82f6', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 53. Green
  { type: 'GRASS', difficulty: 1, q: 'What color is this?', options: ['Green', 'Purple', 'Red', 'Pink'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#16a34a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 54. Yellow
  { type: 'ELECTRIC', difficulty: 1, q: 'What color is this?', options: ['Yellow', 'Blue', 'Black', 'Purple'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#eab308', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 55. Orange
  { type: 'FIRE', difficulty: 1, q: 'What color is this?', options: ['Orange', 'Green', 'Blue', 'Gray'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 56. Purple
  { type: 'POISON', difficulty: 1, q: 'What color is this?', options: ['Purple', 'Yellow', 'Green', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#d8b4fe', b: '#0f172a', s: '#7e22ce', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 57. Pink
  { type: 'FAIRY', difficulty: 1, q: 'What color is this?', options: ['Pink', 'Brown', 'Green', 'Black'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#0f172a', s: '#ec4899', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 58. Brown
  { type: 'GROUND', difficulty: 1, q: 'What color is this?', options: ['Brown', 'Blue', 'Pink', 'White'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 59. Black
  { type: 'DARK', difficulty: 1, q: 'What color is this?', options: ['Black', 'White', 'Yellow', 'Pink'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#475569', b: '#64748b', s: '#0f172a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bssssssssssssb.",".bsllllsssssssb.",".bslllssssssssb.",".bslssssssssssb.",".bssssssssssssb.",".bssssssssssssb.",".bsssssssssssddb",".bssssssssssdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 60. White
  { type: 'NORMAL', difficulty: 1, q: 'What color is this?', options: ['White', 'Black', 'Red', 'Purple'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#cbd5e1', l: '#f8fafc', b: '#0f172a', s: '#e2e8f0', t: '#94a3b8' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 61. Gray
  { type: 'STEEL', difficulty: 1, q: 'What color is this?', options: ['Gray', 'Red', 'Green', 'Yellow'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#64748b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 62. Cyan
  { type: 'ICE', difficulty: 1, q: 'What color is this?', options: ['Cyan', 'Red', 'Brown', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#06b6d4', d: '#0e7490', l: '#a5f3fc', b: '#0f172a', s: '#22d3ee', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 63. Gold Coin
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Gold Coin', 'Silver Key', 'Red Apple', 'Blue Gem'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".bllppppppppllb.","blppbbbbbbbbpplb","blppbssssssbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbddddddbppdb",".blppbbbbbbppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................"] } },
  // 64. Rainbow
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Rainbow', 'Cloud', 'Lightning', 'Moon'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f97316', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#3b82f6' }, grid: ["................","....pppppppp....","..ppddddddddpp..",".pddllllllllldp.","pdlssssssssssldp","pdsttttttttttsdp","pdt..bbbbbb..tdp","dst..........tsd","................","................","................","................","................","................","................","................"] } },
  // 65. Paint Palette
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Paint Palette', 'Clock', 'Plate', 'Cookie'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#92400e', l: '#ef4444', b: '#0f172a', s: '#22c55e', t: '#3b82f6' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppplllppppppb.","bpppllllpppssppb","bpppppppppplsspb","bpppptttpppppppb","bpppplttppbbbppb",".bppppppppb.bppb","..bbpppppppbbbb.","....bbbbbbbb....","................","................","................","................","................","................"] } },
  // 66. Eye
  { type: 'PSYCHIC', difficulty: 1, q: 'What body part is this?', options: ['Eye', 'Ear', 'Nose', 'Mouth'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#1d4ed8', t: '#ffffff' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppllllssppppb.","bpplltbbsslppppb","bppllbbsbslppppb","bpplllssssppppdb",".bpppppppppppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 67. Ear
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Ear', 'Eye', 'Hand', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blpppppppplb..",".blppbbbbbbpplb.",".blppbddddbpplb.",".blppbdsbsbpplb.",".blppbbssbbpplb.","..blpppbpppppdb.","...bpppbbppppdb.","...bppddddppdb..","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 68. Nose
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Nose', 'Ear', 'Eye', 'Thumb'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".......bb.......","......bllb......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppllllppppb..",".bppppppppppppb.",".bppbbppppbbppb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................"] } },
  // 69. Mouth / Lips
  { type: 'FAIRY', difficulty: 1, q: 'What body part is this?', options: ['Mouth / Lips', 'Eye', 'Ear', 'Hand'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#ffffff', b: '#0f172a', s: '#fda4af', t: '#881337' }, grid: ["................","................","..bbbb....bbbb..",".bppppb..bppppb.","bppppppbbppppppb","bllllllllllllllb","bttttttttttttttb",".bppppppppppppb.","..bppddddddppb..","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................"] } },
  // 70. Tongue
  { type: 'POISON', difficulty: 1, q: 'What body part is this?', options: ['Tongue', 'Tooth', 'Knee', 'Finger'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#fda4af', b: '#0f172a', s: '#ffffff', t: '#9f1239' }, grid: ["................","..bbbbbbbbbbbb..",".bssssssssssssb.",".bttttttttttttb.","..bbppppppppbb..","...bpppddpppb...","...bpppddpppb...","...bpppddpppb...","...bpplddllpb...","....bppddppb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 71. Tooth
  { type: 'ROCK', difficulty: 1, q: 'What body part is this?', options: ['Tooth', 'Bone', 'Skull', 'Nail'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbbb....bbbb..",".bllllb..bllllb.","bppppppbbppppppb","bppppppppppppppb","bppppppppppppppb","bpppppppppppppdb",".bpppppppppppdb.",".bppppbbbbpppdb.","..bpppbbbbppdb..","..bpppb..bppdb..","...bppb..bpdb...","...bbb....bbb...","................","................","................","................"] } },
  // 72. Hand
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Hand', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bb.bb.bb....","...bppbppbppb...","...bppbppbppb.bb","bb.bppbppbppbbpb","bpbbppppppppbppb","bppbpppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bppppppppppdb.","..bdddddddddddb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  // 73. Fist
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Fist', 'Foot', 'Head', 'Elbow'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["................","...bbbbbbbbbb...","..bppbppbppbpb..",".bppbppbppbpppb.",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppbbbbpppppb.",".bppppppppppppb.","..bppppppppppdb.","...bdddddddddb..","....bdddddddb...","....bbbbbbbbb...","................","................","................","................"] } },
  // 74. Pointing Finger
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Pointing Finger', 'Foot', 'Nose', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["......bbbb......",".....bllllb.....",".....bppppb.....",".....bppppb.....",".....bppppbbbb..","...bbbppppbppb..","..bppbppppppppb.","..bpppppppppppb.","..bppppppppppdb.","...bppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  // 75. Thumbs Up
  { type: 'NORMAL', difficulty: 1, q: 'What gesture / body part is this?', options: ['Thumbs Up', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: [".....bbbb.......","....bllllb......","....bppppb......","....bppppb......","....bppppbbbbbb.","..bbbppppppppppb","..bpppppppppppbb","..bppppppppppppb","..bpppppppppppbb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  // 76. Foot
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Foot', 'Hand', 'Ear', 'Arm'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["....bbbb........","...bppppb.......","...bppppb.......","...bppppb.......","...bppppb.......","...bppppbbbb....","...bppppppppbb..","..bpppppppppppbb","..bpppppppppbppb","...bddddddddbbbb","....bbbbbbbb....","................","................","................","................","................"] } },
  // 77. Arm / Bicep
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Arm / Bicep', 'Leg', 'Neck', 'Back'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["...bbbb.........","..bppppb........","..bppppb........",".bpppppb..bbbb..",".bppppbb.bllllb.",".bpppb..bppppppb",".bppppbbpppppppb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................","................"] } },
  // 78. Leg
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Leg', 'Arm', 'Finger', 'Neck'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".....bbbbbb.....","....bppppppb....","....bppppppb....","....bppddppb....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....","....bppppppbb...","....bddddddddb..","....bbbbbbbbbb..","................","................","................","................","................"] } },
  // 79. Brain
  { type: 'PSYCHIC', difficulty: 1, q: 'What organ is this?', options: ['Brain', 'Heart', 'Lungs', 'Stomach'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#db2777', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppddppppddppb.","bpppllddpplllppb","bpppddppppddpppb","bppddppddppddppb","bppppddddddppppb",".bppppppppppppb.","..bbddddddddbb..","......bddddb....",".......bbbb.....","................","................","................","................","................"] } },
  // 80. Heart
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Heart', 'Brain', 'Apple', 'Strawberry'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbb....bbbb..",".bppppb..bppppb.","bplllppbbppppppb","bplllppppppppppb","bplppppppppppppb","bppppppppppppddb",".bppppppppppddb.","..bppppppppddb..","...bppppppddb...","....bppppddb....",".....bppddb.....","......bddb......",".......bb.......","................","................"] } },
  // 81. Lungs
  { type: 'FLYING', difficulty: 1, q: 'What organ is this?', options: ['Lungs', 'Heart', 'Brain', 'Liver'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#fecdd3', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: [".......bb.......",".......bsb......","...bbbbbsbbbbb..","..bppppbsbppppb.",".bpplppb.bpplppb","bppppppb.bpppppb","bppppppb.bpppppb","bpppppdb.bpddddb","bppdddb...bddddb",".bbbbb.....bbbbb","................","................","................","................","................","................"] } },
  // 82. Bone
  { type: 'GROUND', difficulty: 1, q: 'What body part is this?', options: ['Bone', 'Tooth', 'Stick', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbb......bbb..",".blllb....blllb.",".bppppbbbbppppb.","..bbppppppppbb..","....bppppppb....","....bppppppb....","....bppppppb....","....bppppppb....","..bbppppppppbb..",".bppppbbbbppppb.",".bddddb....bdddd",".bbbbb......bbbb","................","................","................","................"] } },
  // 83. Skull
  { type: 'GHOST', difficulty: 1, q: 'What is this?', options: ['Skull', 'Tooth', 'Egg', 'Helmet'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbppppbbpppb","bppbbbbppbbbbppb","bppppppppppppppb",".bpppppbbpppppb.","..bbppppppppbb..","...bpbbppbbpb...","...bddddddddb...","....bbbbbbbb....","................","................","................","................"] } },
  // 84. Hair
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Hair', 'Hat', 'Shoes', 'Gloves'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#fed7aa', t: '#d97706' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbbbbbbbpppb","bppbssssssssbppb","bppbssbppbssbppb","bppbssssssssbppb","bppbssttttssbppb",".bbbssssssssbbb.","....bbbbbbbb....","................","................","................","................","................"] } },
  // 85. Stomach
  { type: 'POISON', difficulty: 1, q: 'What organ is this?', options: ['Stomach', 'Brain', 'Eye', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#be185d', l: '#fecdd3', b: '#0f172a', s: '#f43f5e', t: '#fda4af' }, grid: [".....bbb........","....bpppb.......","....bpppb.......","....bpppb.bbbb..","...bppppbbppppb.","..bpplllpppppppb",".bpplllppppppppb",".bppppppppppppdb","..bppppppppppddb","...bddddddddddb.","....bbbbbbbppdb.","..........bbbb..","................","................","................","................"] } },
  // 86. Mustache
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Mustache', 'Eyebrow', 'Mouth', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#92400e', t: '#d97706' }, grid: ["................","................","................","................","...bbbb..bbbb...","..bllllbbllllb..",".bppppppppppppb.","bbppppppppppppbb","bdddddb..bdddddb",".bbbbb....bbbbb.","................","................","................","................","................","................"] } },
  // 87. Footprint
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Footprint', 'Handprint', 'Leaf', 'Shoe'], answer: 0,
    pixelArt: { palette: { p: '#475569', d: '#1e293b', l: '#94a3b8', b: '#0f172a', s: '#334155', t: '#cbd5e1' }, grid: ["...bb.bb.bb.....","..bppbpdbppb.bb.","...bb.bb.bb..bpb","....bbbbbbbb....","...bppppppppb...","...bppppppppb...","....bppppppb....","....bppddddb....","....bdddddddb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................"] } },
  // 88. Teardrop / Water Drop
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Teardrop / Water Drop', 'Fire', 'Leaf', 'Rock'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#7dd3fc', t: '#ffffff' }, grid: [".......bb.......","......bppb......",".....bppppb.....","....bplppppb....","...bpllpppppb...","...bpllpppppb...","..bpplppppppdb..","..bpppppppppddb.","..bpppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................"] } },
  // 89. Knee / Bent Leg
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Knee / Bent Leg', 'Hand', 'Ear', 'Eye'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["..bbbb..........",".bppppb.........",".bppppppbb......","..bpppppplbb....","...bppppppplb...","....bbbbppppb...",".......bppppb...",".......bppppb...","......bpppppb...","......bdddddb...","......bbbbbbb...","................","................","................","................","................"] } },
  // 90. Smile / Face
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Smile / Face', 'Hand', 'Foot', 'Heart'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blppbppppppbpppb","bpppbbppppbbpppb","bppppppppppppppb","bpppbppppppbpppb","bppppbbbbbbppppb",".bppppppppppppb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 91. Dog
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Dog', 'Cat', 'Cow', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bddddb..bddddb.",".bdppppbbppppdb.",".bdppbppppbppdb.","..bpppllllpppp..","...bpplbblppp...","....bppbsppb....","....bbbbbbbb....","...bssssssssb...","..bppppppppppb..","..bpp..bb..ppb..","..bbb..bb..bbb..","................","................","................","................"] } },
  // 92. Cat
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Cat', 'Dog', 'Mouse', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fef3c7', b: '#0f172a', s: '#f472b6', t: '#ffffff' }, grid: ["..bb........bb..",".bpsb......bspb.",".bppbbbbbbbbppb.",".bppppppppppppb.",".bppbppppppbppb.",".bppppssssppppb.","..bllllllllllb..","...bbbbbbbbbb...","...bppppppppb.bb","...bppppppppb.bp","...bpp....ppb.bp","...bbb....bbbb..","................","................","................","................"] } },
  // 93. Mouse
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Mouse', 'Cat', 'Bear', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f472b6', b: '#0f172a', s: '#cbd5e1', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bllllb..bllllb.",".blppppbbpppplb.","..bppppppppppb..","..bppbppppbppb..","...bpppsspppp...","....bppllppb..bb","...bppppppppb.bl","...bppppppppbbl.","....bb....bb....","................","................","................","................","................","................"] } },
  // 94. Rabbit
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Rabbit', 'Dog', 'Fox', 'Bear'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#f472b6', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["...bbb....bbb...","..bplpb..bplpb..","..bplpb..bplpb..","..bplpb..bplpb..","...bppbbbbppb...","..bppppppppppb..","..bppppssppppb..","..bppppllppppb..","...bppppppppb...","..bppppppppppb..","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  // 95. Fox
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Fox', 'Wolf', 'Cat', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#f8fafc', b: '#0f172a', s: '#1e293b', t: '#fde047' }, grid: ["..bb........bb..",".bssb......bssb.",".bpppbbbbbbpppb.",".bppppppppppppb.",".bppbppppppbppb.",".blllpppppppllb.","..bllllbbllllb..","...bllllllllb...","...bppppppppb.bb","...bppppppppbbll","...bss....ssb.bb","................","................","................","................","................"] } },
  // 96. Bear
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Bear', 'Lion', 'Pig', 'Monkey'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bppppb..bppppb.",".bpppppbbpppppb.",".bppppppppppppb.",".bppbppppppbppb.",".bppplllllllppb.","..bppllbllbppb..","...bllllllllb...","..bppppppppppb..","..bppppppppppb..","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  // 97. Panda
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Panda', 'Koala', 'Bear', 'Zebra'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#22c55e', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bddddb..bddddb.",".bddddbbbbddddb.",".bppppppppppppb.",".bpddbppppbddpb.",".bpddbppppbddpb.","..bppppbbppppb..","...bppppppppb...","..bdddddddddddb.","..bddppppppdddb.","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  // 98. Koala
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Koala', 'Panda', 'Monkey', 'Sloth'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#1e293b', t: '#22c55e' }, grid: [".bbbb......bbbb.","bllllb....bllllb","blpppbbbbbbppplb","blpppppppppppplb",".bppbssssssbppb.","..bppssssssppb..","..bppppppppppb..","...bllllllllb...","..bppppppppppb..","..bpp..bb..ppb..","...bb......bb...","................","................","................","................","................"] } },
  // 99. Lion
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Lion', 'Tiger', 'Bear', 'Fox'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#92400e', t: '#ffffff' }, grid: ["...bbbbbbbbbb...","..bssssssssssb..",".bssppppppppssb.","bsspbppppppbssb.","bssppllllllppssb","bsspppbppbpppssb",".bssssssssssssb.","..bbssssssssbb..","...bppppppppb...","...bpp....ppb...","...bbb....bbb...","................","................","................","................","................"] } },
  // 100. Tiger
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Tiger', 'Lion', 'Cheetah', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#f472b6', t: '#fde047' }, grid: ["..bbbb....bbbb..",".bppppbbbbppppb.",".bpddppppppddpb.",".bppppddddppppb.",".bpddbppppbddpb.",".blllpssssplllb.","..bllllllllllb..","...bppppppppb...","..bppddppddppb..","..bpp..bb..ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  // 101. Elephant
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Elephant', 'Rhino', 'Hippo', 'Cow'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#f472b6', t: '#cbd5e1' }, grid: [".bbbbbbbbbbbbbb.","bppppppppppppppb","bpssppbppbpppssb","bpsspppppppppssb","bpssppbppppbppsb",".bbbb.bllllb.bbb","......bppppb....","......bppppb....","......bppppbb...",".......bddddb...",".......bbbbbb...","................","................","................","................","................"] } },
  // 102. Giraffe
  { type: 'PSYCHIC', difficulty: 1, q: 'What animal is this?', options: ['Giraffe', 'Horse', 'Camel', 'Deer'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#92400e', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["...bb..bb.......","...bsbbssb......","..bpppppppb.....","..bppbppppb.....","...bppppbb......","....bppdb.......","....bdppb.......","....bppdbbbbb...","...bpppddppppb..","...bppddddpppb..","...bpp....pppb..","...bbb....bbbb..","................","................","................","................"] } },
  // 103. Zebra
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Zebra', 'Horse', 'Donkey', 'Cow'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#0f172a', l: '#cbd5e1', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["...bbbb.........","..bddddb........",".bppddppb.......",".bppbpddb.......","..bppddpbbbb....","..bddppddpppb...","..bppddppddpb...","..bpp....pppb...","..bdd....dddb...","..bbb....bbbb...","................","................","................","................","................","................"] } },
  // 104. Monkey
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Monkey', 'Bear', 'Dog', 'Sloth'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#f59e0b', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbppppppppbb..","bbppllbppbllppbb","blppllllllllppbl","bbppplllllllppbb","..bllllllllllb..","...bbbbbbbbbb...","...bppppppppb.bb","..bppppppppppbpb","...bpp....ppb.bb","...bbb....bbb...","................","................","................","................","................"] } },
  // 105. Cow
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Cow', 'Pig', 'Sheep', 'Horse'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#0f172a', l: '#f472b6', b: '#0f172a', s: '#fde047', t: '#cbd5e1' }, grid: ["..ss........ss..",".bssbbbbbbbbssb.",".bpppddddddpppb.",".bppppddddppppb.",".bppbppppppbppb.",".bllllllllllllb.",".bllbbllllbbllb.","..bllllllllllb..","...bbbbbbbbbb...","...bppddddppb...","...bbb....bbb...","................","................","................","................","................"] } },
  // 106. Pig
  { type: 'FAIRY', difficulty: 1, q: 'What animal is this?', options: ['Pig', 'Cow', 'Hamster', 'Hippo'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#0f172a', s: '#be185d', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bppddb..bddppb.",".bppppbbbbppppb.",".bppppppppppppb.",".bppbppppppbppb.",".bpppllllllppppb","..bpplbssblpppb.","..bpplllllllppb.","...bpppppppppb..","...bpp....pppb..","...bbb....bbbb..","................","................","................","................","................"] } },
  // 107. Sheep
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Sheep', 'Cloud', 'Goat', 'Dog'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["...bbbbbbbbbb...","..bppppppppppb..",".bppbbbbbbbbppb.","bppddddddddddppb","bppddpbppppbddpb","bppddddddddddppb",".bppddddddddppb.","..bppppppppppb..","...bdd....ddb...","...bbb....bbb...","................","................","................","................","................","................"] } },
  // 108. Horse
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Horse', 'Cow', 'Deer', 'Camel'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#78350f', t: '#fde68a' }, grid: ["...bbbb.........","..bppddb........",".bppplddb.......",".bppbppddb......","..bppppddbbbb...","...bpppddppppb..","..bpppppppppppb.","..bpppppppppppb.","..bpp......pppb.","..bdd......dddb.","..bbb......bbbb.","................","................","................","................","................"] } },
  // 109. Goat
  { type: 'ROCK', difficulty: 1, q: 'What animal is this?', options: ['Goat', 'Sheep', 'Cow', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#d6d3d1', d: '#57534e', l: '#f8fafc', b: '#0f172a', s: '#a16207', t: '#fde047' }, grid: ["..ss........ss..","..bssbbbbbbssb..","...bppppppppb...","...bppbppbppb...","....bppppppb....","....bllllllb....",".....bddddb.....","...bbppppppbb...","..bppppppppppb..","..bpp......ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  // 110. Deer
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Deer', 'Horse', 'Goat', 'Giraffe'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#ffffff' }, grid: [".ss..ss..ss..ss.","..ssss....ssss..","...bbbbbbbbbb...","..bppppppppppb..","..bppbppppbppb..","...bppllllppb...","....bppppppb....","...bppppppppb...","..bppptpptpppb..","..bpp......ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  // 111. Camel
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Camel', 'Horse', 'Giraffe', 'Llama'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["..bbbb..........",".bppppb..bbbb...",".bppbpbb.bppppb.","..bpppbb.bppppb.","...bpppbpppppppb","...bpppppppppppb","...bpppppppppppb","...bpp......pppb","...bpp......pppb","...bbb......bbbb","................","................","................","................","................","................"] } },
  // 112. Kangaroo
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Kangaroo', 'Rabbit', 'Deer', 'Fox'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fef3c7', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["...bb....bb.....","..bppbbbbppb....","..bppbppbppb....","...bppppppb.....","....bppppb......","...bppplllb.....","..bppplllllb.bb.","..bpppplllpbbpb.","...bpppppppppb..","...bdddd..ddbb..","..bbbbbb........","................","................","................","................","................"] } },
  // 113. Hippo
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Hippo', 'Rhino', 'Pig', 'Whale'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#0f172a', s: '#f8fafc', t: '#f472b6' }, grid: ["..bbb......bbb..",".bpppbbbbbbpppb.",".bppbppppppbppb.",".bllllllllllllb.","bllbppppppppbllb","bllllllllllllllb","blssllllllllsslb",".bbbbbbbbbbbbbb.","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................","................","................"] } },
  // 114. Rhino
  { type: 'ROCK', difficulty: 1, q: 'What animal is this?', options: ['Rhino', 'Hippo', 'Elephant', 'Bull'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#1e293b' }, grid: [".......bb.......","......bllb..bb..",".....blllb.bppb.","....bblllbbppppb","...bpppppppppppb","...bppbppppppppb","..bppppddddppppb","..bddddddddddddb","...bdd......ddb.","...bbb......bbb.","................","................","................","................","................","................"] } },
  // 115. Wolf
  { type: 'DARK', difficulty: 1, q: 'What animal is this?', options: ['Wolf', 'Fox', 'Cat', 'Bear'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#f8fafc' }, grid: ["..bb........bb..",".bddb......bddb.",".bpppbbbbbbpppb.",".bppbsbppbspppb.",".bpppllllllppppb","..bllllllllllb..","...bllllllllb...","..bppppppppppb..","..bpppddddppppb.","..bdd......dddb.","..bbb......bbbb.","................","................","................","................","................"] } },
  // 116. Squirrel
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Squirrel', 'Mouse', 'Rabbit', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#c2410c', d: '#7c2d12', l: '#fed7aa', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: [".........bbbb...","..bb..bb.bpppb..",".bppbbppb.bpppb.",".bppbppb..bpppb.","..bppppb..bpppb.","..bppllb.bppppb.","..bpplllbbppppb.","...bpppppppppb..","...bpp....ppbb..","...bbb....bbb...","................","................","................","................","................","................"] } },
  // 117. Hedgehog
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Hedgehog', 'Porcupine', 'Mouse', 'Turtle'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#b45309', t: '#ffffff' }, grid: ["................","....bb.bb.bb....","..bbppbpdbppbb..",".bppddppppddppb.","bppddppppppddppb","bllllllppppddppb","bllblllbppppddpb",".bllllllpppppdb.","..bbbbbbbbbbbb..","...bb......bb...","................","................","................","................","................","................"] } },
  // 118. Bat
  { type: 'DARK', difficulty: 1, q: 'What animal is this?', options: ['Bat', 'Crow', 'Owl', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#4c1d95', d: '#1e1b4b', l: '#a855f7', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["................","bb...bb..bb...bb","bpb..bppppb..bpb","bppbbpsbbspbbppb","bppppppppppppppb","bpddddppppddddpb",".b..bbddddbb..b.","......b..b......","................","................","................","................","................","................","................","................"] } },
  // 119. Owl
  { type: 'DARK', difficulty: 1, q: 'What bird is this?', options: ['Owl', 'Eagle', 'Duck', 'Parrot'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#ffffff' }, grid: ["..bbb......bbb..",".bddddbbbbddddb.",".bdlllllllllldb.",".bdllbppbllbldb.",".bdlllssllllldb.","..bppppppppppb..",".bppddddddddppb.",".bppdlllllldppb.","..bppppppppppb..","...bddddddddb...","....ss....ss....","................","................","................","................","................"] } },
  // 120. Eagle
  { type: 'FLYING', difficulty: 1, q: 'What bird is this?', options: ['Eagle', 'Duck', 'Chicken', 'Penguin'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#ca8a04' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blllbppblllb..","..blllsssslllb..",".bbbbbssssbbbbb.","bppppppppppppppb","bppppddddddppppb",".bb..bddddb..bb.",".....bddddb.....",".....ss..ss.....","................","................","................","................","................","................"] } },
  // 121. Duck
  { type: 'WATER', difficulty: 1, q: 'What bird is this?', options: ['Duck', 'Chicken', 'Penguin', 'Swan'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#22c55e' }, grid: ["....bbbbbb......","...bppppppb.....","..bppbppppb.....","..bpppppsssb....","...bppppbbbb....","..bbppppppppbb..",".bppppddddppppb.",".bppppddddppppb.","..bddddddddddb..","....ss....ss....","...sss....sss...","................","................","................","................","................"] } },
  // 122. Chicken / Rooster
  { type: 'NORMAL', difficulty: 1, q: 'What bird is this?', options: ['Chicken / Rooster', 'Duck', 'Owl', 'Crow'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: [".....bllb.......","....bllllb......","...bppppppb.....","...bppbpppb.....","...bpppppssb....","...bpppllbbb....","..bppppppppppb..",".bppppddddppppb.","..bdddddddddddb.","....ss....ss....","...sss....sss...","................","................","................","................","................"] } },
  // 123. Penguin
  { type: 'ICE', difficulty: 1, q: 'What bird is this?', options: ['Penguin', 'Duck', 'Owl', 'Seagull'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["....bbbbbbbb....","...bppppppppb...","..bpppbppbpppb..","..bppppssppppb..",".bppppllllppppb.","bppllllllllllppb","bppllllllllllppb",".bpllllllllllpb.","..bdddddddddddb.","...ttt....ttt...","................","................","................","................","................","................"] } },
  // 124. Japan
  { type: 'FIRE', difficulty: 1, q: 'Which country flag is this?', options: ['Japan', 'China', 'South Korea', 'Thailand'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppddddppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppddddppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 125. France
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['France', 'Italy', 'Russia', 'Netherlands'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 126. Italy
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Italy', 'France', 'Mexico', 'Ireland'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 127. Germany
  { type: 'STEEL', difficulty: 1, q: 'Which country flag is this?', options: ['Germany', 'Belgium', 'Spain', 'Austria'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#dc2626', l: '#facc15', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 128. Ireland
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Ireland', 'Italy', 'India', 'France'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#f97316', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 129. Belgium
  { type: 'DARK', difficulty: 1, q: 'Which country flag is this?', options: ['Belgium', 'Germany', 'France', 'Romania'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 130. Netherlands
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Netherlands', 'France', 'Russia', 'Poland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 131. Russia
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Russia', 'Netherlands', 'France', 'Ukraine'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#2563eb', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 132. Ukraine
  { type: 'ELECTRIC', difficulty: 1, q: 'Which country flag is this?', options: ['Ukraine', 'Sweden', 'Poland', 'Germany'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 133. Poland
  { type: 'NORMAL', difficulty: 1, q: 'Which country flag is this?', options: ['Poland', 'Indonesia', 'Austria', 'Japan'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 134. Indonesia
  { type: 'FIRE', difficulty: 1, q: 'Which country flag is this?', options: ['Indonesia', 'Poland', 'Singapore', 'Japan'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 135. Austria
  { type: 'ROCK', difficulty: 1, q: 'Which country flag is this?', options: ['Austria', 'Germany', 'Poland', 'Switzerland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 136. Hungary
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Hungary', 'Italy', 'Bulgaria', 'Mexico'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 137. Bulgaria
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Bulgaria', 'Hungary', 'Russia', 'Italy'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#16a34a', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 138. Estonia
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Estonia', 'Finland', 'Ukraine', 'Germany'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 139. Lithuania
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Lithuania', 'Germany', 'Colombia', 'Ghana'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#16a34a', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 140. Romania
  { type: 'ELECTRIC', difficulty: 1, q: 'Which country flag is this?', options: ['Romania', 'France', 'Belgium', 'Spain'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 141. Spain
  { type: 'FIRE', difficulty: 1, q: 'Which country flag is this?', options: ['Spain', 'Portugal', 'Germany', 'Italy'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 142. Portugal
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Portugal', 'Spain', 'Italy', 'Brazil'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#dc2626', l: '#facc15', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppppdddddddb.",".bpppppdddddddb.",".bppppllddddddb.",".bppppllddddddb.",".bppppllddddddb.",".bppppllddddddb.",".bpppppdddddddb.",".bpppppdddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 143. Sweden
  { type: 'ELECTRIC', difficulty: 1, q: 'Which country flag is this?', options: ['Sweden', 'Norway', 'Finland', 'Ukraine'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 144. Finland
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Finland', 'Sweden', 'Norway', 'Denmark'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 145. Denmark
  { type: 'FIRE', difficulty: 1, q: 'Which country flag is this?', options: ['Denmark', 'Sweden', 'Switzerland', 'Norway'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bppppdpppppppb.",".bppppdpppppppb.",".bppppdpppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 146. Norway
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Norway', 'Iceland', 'Sweden', 'Denmark'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bddddllddddddb.",".bllllllllllllb.",".bddddllddddddb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 147. Iceland
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Iceland', 'Norway', 'Finland', 'Sweden'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bddddllddddddb.",".bllllllllllllb.",".bddddllddddddb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bpppdlldpppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 148. Switzerland
  { type: 'ROCK', difficulty: 1, q: 'Which country flag is this?', options: ['Switzerland', 'Denmark', 'Austria', 'England'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 149. England
  { type: 'STEEL', difficulty: 1, q: 'Which country flag is this?', options: ['England', 'Switzerland', 'Denmark', 'France'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bddddddddddddb.",".bddddddddddddb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 150. United States
  { type: 'FLYING', difficulty: 1, q: 'Which country flag is this?', options: ['United States', 'Canada', 'United Kingdom', 'Australia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bddddppppppppb.",".bddldllllllllb.",".bddddppppppppb.",".bdlddllllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 151. Greece
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Greece', 'Finland', 'Argentina', 'Israel'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#2563eb', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bddldppppppppb.",".bllllplllllllb.",".bddldppppppppb.",".bddddllllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 152. Chile
  { type: 'ROCK', difficulty: 1, q: 'Which country flag is this?', options: ['Chile', 'United States', 'Peru', 'Cuba'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bddddllllllllb.",".bddldllllllllb.",".bddldllllllllb.",".bddddllllllllb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 153. Brazil
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Brazil', 'Argentina', 'Portugal', 'Colombia'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#facc15', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppddddppppb.",".bppdddlllddppb.",".bpddddllllddpb.",".bpddddllllddpb.",".bppdddlllddppb.",".bppppddddppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 154. Argentina
  { type: 'FLYING', difficulty: 1, q: 'Which country flag is this?', options: ['Argentina', 'Uruguay', 'Greece', 'Brazil'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#ffffff', l: '#facc15', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddlllddddb.",".bdddddlllddddb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 155. Colombia
  { type: 'ELECTRIC', difficulty: 1, q: 'Which country flag is this?', options: ['Colombia', 'Spain', 'Romania', 'Germany'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#1d4ed8', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 156. Peru
  { type: 'GROUND', difficulty: 1, q: 'Which country flag is this?', options: ['Peru', 'Canada', 'Austria', 'Poland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 157. Canada
  { type: 'ICE', difficulty: 1, q: 'Which country flag is this?', options: ['Canada', 'Peru', 'United States', 'Switzerland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppddddddpppb.",".bpppddppddpppb.",".bpppdppppdpppb.",".bpppdppppdpppb.",".bpppddppddpppb.",".bpppddddddpppb.",".bpppddppddpppb.",".bpppddddddpppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 158. Mexico
  { type: 'GROUND', difficulty: 1, q: 'Which country flag is this?', options: ['Mexico', 'Italy', 'Brazil', 'Spain'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#92400e', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 159. Bangladesh
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Bangladesh', 'Japan', 'Pakistan', 'India'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppddddpppppb.",".bppddddddppppb.",".bppddddddppppb.",".bppddddddppppb.",".bppddddddppppb.",".bpppddddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 160. Palau
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Palau', 'Japan', 'Ukraine', 'Sweden'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppddddpppppb.",".bppddddddppppb.",".bppddddddppppb.",".bppddddddppppb.",".bppddddddppppb.",".bpppddddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 161. India
  { type: 'PSYCHIC', difficulty: 1, q: 'Which country flag is this?', options: ['India', 'Ireland', 'Mexico', 'Thailand'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#1d4ed8', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 162. Nigeria
  { type: 'GRASS', difficulty: 1, q: 'Which country flag is this?', options: ['Nigeria', 'Ireland', 'Italy', 'Brazil'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 163. Egypt
  { type: 'GROUND', difficulty: 1, q: 'Which country flag is this?', options: ['Egypt', 'Germany', 'Yemen', 'Iraq'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1e293b', b: '#0f172a', s: '#facc15', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 164. Thailand
  { type: 'FIGHTING', difficulty: 1, q: 'Which country flag is this?', options: ['Thailand', 'Costa Rica', 'Netherlands', 'France'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bddddddddddddb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 165. Czechia
  { type: 'STEEL', difficulty: 1, q: 'Which country flag is this?', options: ['Czechia', 'Poland', 'Philippines', 'Russia'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".blpppppppppppb.",".bllppppppppppb.",".blllpppppppppb.",".bllllppppppppb.",".bllllddddddddb.",".bllldddddddddb.",".bllddddddddddb.",".bldddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 166. Philippines
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Philippines', 'Czechia', 'Thailand', 'Malaysia'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".blpppppppppppb.",".bllppppppppppb.",".blslpppppppppb.",".blsslppppppppb.",".blsslddddddddb.",".blsldddddddddb.",".bllddddddddddb.",".bldddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 167. Bahamas
  { type: 'WATER', difficulty: 1, q: 'Which country flag is this?', options: ['Bahamas', 'Jamaica', 'Cuba', 'Barbados'], answer: 0,
    pixelArt: { palette: { p: '#06b6d4', d: '#facc15', l: '#1e293b', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".blpppppppppppb.",".bllppppppppppb.",".blllpppppppppb.",".bllllddddddddb.",".bllllddddddddb.",".blllpppppppppb.",".bllppppppppppb.",".blpppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 168. Tanzania
  { type: 'GROUND', difficulty: 1, q: 'Which country flag is this?', options: ['Tanzania', 'Brazil', 'Kenya', 'South Africa'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#2563eb', l: '#1e293b', b: '#0f172a', s: '#facc15', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpppppppppsllb.",".bppppppppsllsb.",".bpppppppsllsdb.",".bppppppsllsddb.",".bppppsllsddddb.",".bppsllsddddddb.",".bpllsddddddddb.",".bllsdddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 169. Trinidad & Tobago
  { type: 'FIRE', difficulty: 1, q: 'Which country flag is this?', options: ['Trinidad & Tobago', 'Jamaica', 'Japan', 'Poland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#dc2626', l: '#1e293b', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bllsdddddddddb.",".bsllsddddddddb.",".bpsllsdddddddb.",".bppsllsddddddb.",".bpppsllsdddddb.",".bppppllsdddddb.",".bpppppsllsdddb.",".bppppppsllsddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 170. Vietnam
  { type: 'DRAGON', difficulty: 1, q: 'Which country flag is this?', options: ['Vietnam', 'China', 'Japan', 'Turkey'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppddddddpppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppddppddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 171. China
  { type: 'DRAGON', difficulty: 1, q: 'Which country flag is this?', options: ['China', 'Vietnam', 'Japan', 'South Korea'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppdpppppppb.",".bpddppdppppppb.",".bpddppdppppppb.",".bppppdpppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 172. Luxembourg
  { type: 'FAIRY', difficulty: 1, q: 'Which country flag is this?', options: ['Luxembourg', 'Netherlands', 'France', 'Russia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#38bdf8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 173. Bolivia
  { type: 'ROCK', difficulty: 1, q: 'Which country flag is this?', options: ['Bolivia', 'Lithuania', 'Ghana', 'Peru'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 174. Circle
  { type: 'NORMAL', difficulty: 1, q: 'What shape is this?', options: ['Circle', 'Square', 'Triangle', 'Diamond'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1d4ed8', l: '#93c5fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppppppppppb..",".bppppppppppppb.",".bppppppppppppb.","bppppppppppppppb","bppppppppppppppb","bppppppppppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bppppppppppb..","...bbppppppbb...",".....bbbbbb.....","................"] } },
  // 175. Square
  { type: 'ROCK', difficulty: 1, q: 'What shape is this?', options: ['Square', 'Circle', 'Triangle', 'Pentagon'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 176. Rectangle
  { type: 'STEEL', difficulty: 1, q: 'What shape is this?', options: ['Rectangle', 'Square', 'Circle', 'Triangle'], answer: 0,
    pixelArt: { palette: { p: '#10b981', d: '#047857', l: '#6ee7b7', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................","................"] } },
  // 177. Triangle
  { type: 'ELECTRIC', difficulty: 1, q: 'What shape is this?', options: ['Triangle', 'Square', 'Circle', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................",".......bb.......","......bppb......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","....bppppppb....","...bppppppppb...","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................"] } },
  // 178. Diamond
  { type: 'ICE', difficulty: 1, q: 'What shape is this?', options: ['Diamond', 'Circle', 'Square', 'Heart'], answer: 0,
    pixelArt: { palette: { p: '#06b6d4', d: '#0e7490', l: '#a5f3fc', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bppppppppppppb.","..bppppppppppb..","...bppppppppb...","....bppppppb....",".....bppppb.....","......bppb......",".......bb.......","................"] } },
  // 179. Oval
  { type: 'FAIRY', difficulty: 1, q: 'What shape is this?', options: ['Oval', 'Circle', 'Square', 'Triangle'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.","bppppppppppppppb","bppppppppppppppb","bppppppppppppppb","bppppppppppppppb",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................","................"] } },
  // 180. Ring
  { type: 'PSYCHIC', difficulty: 1, q: 'What shape is this?', options: ['Ring', 'Square', 'Triangle', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#7e22ce', l: '#e9d5ff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppppppppppb..",".bppppbbbbppppb.",".bpppbb..bbpppb.","bpppbb....bbpppb","bpppbb....bbpppb","bpppbb....bbpppb","bpppbb....bbpppb",".bpppbb..bbpppb.",".bppppbbbbppppb.","..bppppppppppb..","...bbppppppbb...",".....bbbbbb.....","................"] } },
  // 181. Cross
  { type: 'FIGHTING', difficulty: 1, q: 'What shape is this?', options: ['Cross', 'Triangle', 'Circle', 'Diamond'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbppppbbbbb.",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bbbbbb.....","................"] } },
  // 182. Crescent
  { type: 'DARK', difficulty: 1, q: 'What shape is this?', options: ['Crescent', 'Circle', 'Square', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbbb.....","....bbpppppb....","...bppppppbb....","..bppppppb......",".bppppppb.......",".bpppppb........",".bpppppb........",".bpppppb........",".bppppppb.......","..bppppppb......","...bppppppbb....","....bbpppppb....","......bbbbb.....","................","................"] } },
  // 183. Star
  { type: 'FAIRY', difficulty: 1, q: 'What shape is this?', options: ['Star', 'Circle', 'Square', 'Hexagon'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......","......bppb......",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.","..bppppppppppb..","...bppppppppb...","....bppppppb....","...bppppppppb...","...bpppbbpppb...","..bpppbb..bppb..","..bppb....bppb..","..bbb......bbb..","................"] } },
  // 184. 1:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['1:00', '2:00', '3:00', '6:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppsppplpppb","bppppppspplppppb","bppppppsplpppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 185. 2:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['2:00', '3:00', '4:00', '8:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppsppplpppb","bppppppspllppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 186. 3:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['3:00', '9:00', '6:00', '12:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbllllpppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 187. 4:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['4:00', '5:00', '2:00', '10:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppppppllppppb",".bppppppppplppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 188. 5:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['5:00', '4:00', '7:00', '11:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppppplppppppb",".bppppppplppppb.",".bpppppppplpppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 189. 6:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['6:00', '12:00', '3:00', '9:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bpppppplpppppppb",".bppppplppppppb.",".bppppplppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 190. 7:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['7:00', '5:00', '8:00', '1:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppplppppppppb",".bpppplpppppppb.",".bppplppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 191. 8:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['8:00', '7:00', '10:00', '4:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppllppppppppb",".bpplpppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 192. 9:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['9:00', '3:00', '6:00', '12:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppplllbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 193. 10:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['10:00', '11:00', '8:00', '2:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bpplpppspppppppb","bppplppspppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 194. 11:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['11:00', '10:00', '1:00', '5:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bpppplpspppppppb","bppppplspppppppb","bppppplspppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 195. 12:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['12:00', '6:00', '3:00', '9:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppplppppppb","bppppppplppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 196. 1
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['1', '2', '3', '5'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpppplllpppb..","..bpppplllpppb..","..bpppplllpppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 197. 2
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['2', '1', '3', '4'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbpppppppb..","..bpbbpppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpppppppbbpb..","..bpppppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 198. 3
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['3', '2', '5', '6'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbpppppppb..","..bpbbpppppppb..","..bppppppppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppppb..","..bpppppppbbpb..","..bpppppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 199. 4
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['4', '2', '5', '6'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 200. 5
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['5', '4', '6', '3'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 201. 6
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['6', '4', '5', '3'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 202. Addition (+)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Addition (+)', 'Subtraction (-)', 'Division (÷)', 'Equals (=)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......bbbb......","......bppb......","......bppb......","......bppb......","..bbbbbppbbbbb..","..bppppppppppb..","..bppppppppppb..","..bbbbbppbbbbb..","......bppb......","......bppb......","......bppb......","......bbbb......","................","................"] } },
  // 203. Subtraction (-)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Subtraction (-)', 'Addition (+)', 'Multiplication (×)', 'Equals (=)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................","................","................","................","................"] } },
  // 204. Multiplication (×)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Multiplication (×)', 'Addition (+)', 'Division (÷)', 'Subtraction (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbb......bbb..","..bppb....bppb..","...bppb..bppb...","....bppbbppb....",".....bppppb.....","......bppb......","......bppb......",".....bppppb.....","....bppbbppb....","...bppb..bppb...","..bppb....bppb..","..bbb......bbb..","................","................"] } },
  // 205. Division (÷)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Division (÷)', 'Multiplication (×)', 'Addition (+)', 'Equals (=)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......bbbb......","......bppb......","......bppb......","......bbbb......","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","......bbbb......","......bppb......","......bppb......","......bbbb......","................","................"] } },
  // 206. Equals (=)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Equals (=)', 'Subtraction (-)', 'Addition (+)', 'Greater Than (>)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................","................"] } },
  // 207. Percent (%)
  { type: 'PSYCHIC', difficulty: 1, q: 'What symbol is this?', options: ['Percent (%)', 'Division (÷)', 'Equals (=)', 'Plus (+)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbb.....bbb..","..bppb....bppb..","..bppb...bppb...","..bbbb..bppb....",".......bppb.....","......bppb......",".....bppb.......","....bppb..bbbb..","...bppb...bppb..","..bppb....bppb..","..bbb.....bbbb..","................","................","................"] } },
  // 208. Greater Than (>)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Greater Than (>)', 'Less Than (<)', 'Equals (=)', 'Plus (+)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","...bbb..........","...bppb.........","....bppb........",".....bppb.......","......bppb......",".......bppb.....","......bppb......",".....bppb.......","....bppb........","...bppb.........","...bbb..........","................","................","................"] } },
  // 209. Less Than (<)
  { type: 'PSYCHIC', difficulty: 1, q: 'What math symbol is this?', options: ['Less Than (<)', 'Greater Than (>)', 'Equals (=)', 'Minus (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..........bbb...",".........bppb...","........bppb....",".......bppb.....","......bppb......",".....bppb.......","......bppb......",".......bppb.....","........bppb....",".........bppb...","..........bbb...","................","................","................"] } },
  // 210. Question Mark (?)
  { type: 'PSYCHIC', difficulty: 1, q: 'What symbol is this?', options: ['Question Mark (?)', 'Exclamation (!)', 'Percent (%)', 'Number (#)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....bbbbbbbb....","...bppppppppb...","...bppb..bppb...","...bbb...bppb...","........bppb....",".......bppb.....","......bppb......","......bppb......","......bbbb......","................","......bbbb......","......bppb......","......bppb......","......bbbb......","................"] } },
  // 211. Exclamation Mark (!)
  { type: 'PSYCHIC', difficulty: 1, q: 'What symbol is this?', options: ['Exclamation Mark (!)', 'Question Mark (?)', 'Plus (+)', 'Minus (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbb......","......bppb......","......bppb......","......bppb......","......bppb......","......bppb......","......bppb......","......bppb......","......bbbb......","................","......bbbb......","......bppb......","......bppb......","......bbbb......","................"] } },
  // 212. Spade
  { type: 'DARK', difficulty: 1, q: 'What playing card suit is this?', options: ['Spade', 'Heart', 'Club', 'Diamond'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#475569', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bppppppppppppb.","..bpppbbbbpppb..","...bbb.bppb.bb..","......bppb......",".....bppppb.....",".....bbbbbb.....","................","................"] } },
  // 213. Club
  { type: 'DARK', difficulty: 1, q: 'What playing card suit is this?', options: ['Club', 'Spade', 'Heart', 'Diamond'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#475569', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....","....bppppppb....","....bppppppb....",".....bppppb.....",".bbbbbppppbbbbb.","bppppppppppppppb","bppppppppppppppb",".bbbbbbppbbbbbb.","......bppb......","......bppb......",".....bppppb.....",".....bbbbbb.....","................","................","................"] } },
  // 214. Up
  { type: 'FLYING', difficulty: 1, q: 'What direction does this arrow point?', options: ['Up', 'Down', 'Left', 'Right'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bbbbbppppbbbbb.",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bbbbbb.....","................","................"] } },
  // 215. Down
  { type: 'GROUND', difficulty: 1, q: 'What direction does this arrow point?', options: ['Down', 'Up', 'Left', 'Right'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.","..bppppppppppb..","...bppppppppb...","....bppppppb....",".....bppppb.....","......bppb......",".......bb.......","................","................"] } },
  // 216. Left
  { type: 'ELECTRIC', difficulty: 1, q: 'What direction does this arrow point?', options: ['Left', 'Right', 'Up', 'Down'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1d4ed8', l: '#93c5fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......bb........",".....bppb.......","....bpppb.......","...bppppbbbbbbb.","..bpppppppppppb.",".bppppppppppppb.",".bppppppppppppb.","..bpppppppppppb.","...bppppbbbbbbb.","....bpppb.......",".....bppb.......","......bb........","................","................"] } },
  // 217. Right
  { type: 'ELECTRIC', difficulty: 1, q: 'What direction does this arrow point?', options: ['Right', 'Left', 'Up', 'Down'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","........bb......",".......bppb.....",".......bpppb....",".bbbbbbbppppb...",".bpppppppppppb..",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppb..",".bbbbbbbppppb...",".......bpppb....",".......bppb.....","........bb......","................","................"] } },
  // 218. Checkmark
  { type: 'GRASS', difficulty: 1, q: 'What icon is this?', options: ['Checkmark', 'Cross (X)', 'Arrow', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","............bbb.","...........bppb.","..........bppb..",".........bppb...","........bppb....",".bbb...bppb.....",".bppb.bppb......","..bppbppb.......","...bpppb........","....bppb........",".....bb.........","................","................","................"] } },
  // 219. Cross (X)
  { type: 'FIRE', difficulty: 1, q: 'What icon is this?', options: ['Cross (X)', 'Checkmark', 'Plus (+)', 'Circle'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbb......bbb..","..bppb....bppb..","...bppb..bppb...","....bppbbppb....",".....bppppb.....","......bppb......","......bppb......",".....bppppb.....","....bppbbppb....","...bppb..bppb...","..bppb....bppb..","..bbb......bbb..","................","................"] } },
  // 220. Play
  { type: 'ELECTRIC', difficulty: 1, q: 'What media icon is this?', options: ['Play', 'Pause', 'Stop', 'Rewind'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","...bbb..........","...bppb.........","...bppppb.......","...bppppppb.....","...bppppppppb...","...bppppppppppb.","...bppppppppppb.","...bppppppppb...","...bppppppb.....","...bppppb.......","...bppb.........","...bbb..........","................","................"] } },
  // 221. Pause
  { type: 'STEEL', difficulty: 1, q: 'What media icon is this?', options: ['Pause', 'Play', 'Stop', 'Fast Forward'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","...bbbb..bbbb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bbbb..bbbb...","................","................"] } },
  // 222. Stop
  { type: 'FIRE', difficulty: 1, q: 'What media icon is this?', options: ['Stop', 'Play', 'Pause', 'Record'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","...bbbbbbbbbb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bbbbbbbbbb...","................","................","................"] } },
  // 223. Wi-Fi
  { type: 'ELECTRIC', difficulty: 1, q: 'What icon is this?', options: ['Wi-Fi', 'Battery', 'Bluetooth', 'Volume'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppb......bppb.",".bbb..bbbb..bbb.","....bbppppbb....","...bppb..bppb...","...bbb....bbb...","......bbbb......",".....bppppb.....",".....bbbbbb.....","......bbbb......","......bppb......","......bbbb......","................"] } },
  // 224. Sun
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Sun', 'Moon', 'Star', 'Cloud'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#f97316', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#eab308' }, grid: [".......dd.......","..d....dd....d..","...d..bbbb..d...","....bbppppbb....","...bpllllpppb...","..bplllppppppb..","ddbplppppppppbdd","ddbppppppppppbdd","..bppppppppppb..","...bppppppppb...","....bbppppbb....","...d..bbbb..d...","..d....dd....d..",".......dd.......","................","................"] } },
  // 225. Cloud
  { type: 'FLYING', difficulty: 1, q: 'What is this?', options: ['Cloud', 'Snowman', 'Sheep', 'Rock'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["................","................","......bbbb......","....bbllllbb....","...bllppppppb...","..bppppppppppb..",".bbppppppppppbb.","bppppppppppppppb","bppppppppppppddb","bpppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 226. Rain Cloud
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Rain Cloud', 'Sun', 'Volcano', 'Rainbow'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#38bdf8', t: '#0284c7' }, grid: ["................","......bbbb......","....bbllllbb....","...bllppppppb...",".bbppppppppppbb.","bppppppppppppppb","bpppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","...ss..ss..ss...","...ss..ss..ss...","..ss..ss..ss....","..ss..ss..ss....","................","................"] } },
  // 227. Lightning Bolt
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Lightning Bolt', 'Arrow', 'Sword', 'Fire'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef9c3', b: '#0f172a', s: '#ffffff', t: '#eab308' }, grid: ["........bbbb....",".......bllpb....","......bllppb....",".....bllpppb....","....bllppppb....","...bpppppppbbb..","...bppppppppppb.","....bbbbbbpppb..","........bpppb...",".......bpppb....","......bppdb.....",".....bppdb......","....bppdb.......","....bddb........","....bbb.........","................"] } },
  // 228. Snowflake
  { type: 'ICE', difficulty: 1, q: 'What is this?', options: ['Snowflake', 'Star', 'Flower', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#ffffff', t: '#7dd3fc' }, grid: [".......pp.......","..p....pp....p..","...p..lttl..p...","....p..pp..p....","..p..p.pp.p..p..","...pp..pp..pp...","..lttppppppttl..","ppppppplllpppppp","..lttppppppttl..","...pp..pp..pp...","..p..p.pp.p..p..","....p..pp..p....","...p..lttl..p...","..p....pp....p..",".......pp.......","................"] } },
  // 229. Fire / Flame
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Fire / Flame', 'Water Drop', 'Leaf', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f97316', l: '#facc15', b: '#0f172a', s: '#fef08a', t: '#b91c1c' }, grid: [".......bb.......","......bppb......",".....bppppb.....","....bpppddpb....","...bpppddddpb...","...bppddllldpb..","..bppddllllldpb.","..bppddllssldpb.","..bppddllssldpb.","..bppddllllldpb.","...bppdddddpdb..","...bpppddddppb..","....bbppppppbb..","......bbbbbb....","................","................"] } },
  // 230. Mountain
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Mountain', 'Volcano', 'Tent', 'Pyramid'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#334155', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["................",".......bb.......","......bllb......",".....bllllb.....",".....bllllb.....","....bllssllb....","...bllppppllb...","...bppppppppb...","..bppppppppddb..",".bppppppppppddb.",".bppppppppppdddb","bpppppppppppdddb","bddddddddddddddd","bbbbbbbbbbbbbbbb","................","................"] } },
  // 231. Volcano
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Volcano', 'Mountain', 'Tree', 'Tent'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#451a03' }, grid: [".....dd..dd.....","....dls..sld....",".....ddllld.....",".....bddddb.....","....bpdssdpb....","....bppddppb....","...bppppppppb...","...bpppddpppb...","..bppppppppptb..",".bppppppppppptb.",".bpppppppppppttb","bppppppppppppttb","bttttttttttttttb","bbbbbbbbbbbbbbbb","................","................"] } },
  // 232. Pine Tree
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Pine Tree', 'Cactus', 'Mushroom', 'Broccoli'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#4ade80', b: '#0f172a', s: '#78350f', t: '#451a03' }, grid: [".......bb.......","......bppb......",".....bplppb.....","....bplpppdb....",".....bbppbb.....","....bplpppdb....","...bplppppddb...","..bplppppppddb..","....bbbppbbb....","...bplppppddb...","..bplppppppddb..",".bddddddddddddb.","..bbbbssssbbbb..","......bsstb.....","......bsstb.....","......bbbb......"] } },
  // 233. Cactus
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Cactus', 'Tree', 'Carrot', 'Broccoli'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#facc15', t: '#14532d' }, grid: ["......bbbb......",".....bplpdb.....",".....bplpdb..bb.","..bb.bplpdb.bppb",".bppb.bplpdbbppb",".bppb.bplpdbbppb",".bppbbbplpdbbppb","..bppppplpppdb..","...bbbbplpdbbb..","......bplpdb....","......bplpdb....","......bplpdb....","......bplpdb....",".....bbdddbbb...","................","................"] } },
  // 234. Flower
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Flower', 'Sun', 'Star', 'Butterfly'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".....bbbbbb.....","....bppppppb....","..bbbppppppbbb..",".bppppbbbbppppb.",".bpppblsslbpppb.",".bpppblsslbpppb.","..bbbpbssbpbbb..","....bppppppb....",".....bbssbb.....",".......bsb......","....bb.bsb.bb...","...bssbbsbbssb..","....bbbbsbbbb...",".......bsb......",".......bbb......","................"] } },
  // 235. Leaf
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Leaf', 'Feather', 'Fish', 'Water Drop'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#4ade80', t: '#14532d' }, grid: [".........bbbbb..",".......bbplllpb.","......bplllpppb.",".....bplllpdppb.","....bplllpdpppb.","...bplllpdppppb.","...bpllpdppppdb.","..bpllpdppppddb.","..bplpdppppdddb.","..bpppddddddddb.","..bbpddddddddb..",".bddbbbbbbbbb...","bddb............","bbb.............","................","................"] } },
  // 236. Crown
  { type: 'DRAGON', difficulty: 1, q: 'What is this?', options: ['Crown', 'Hat', 'Castle', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#38bdf8' }, grid: ["................","................",".bb....bb....bb.","bppb..bppb..bppb","bppb..bppb..bppb","bppbbbbppbbbbppb","bppppppppppppppb","bplpppppppppppdb","bpppsppptpppsppb","bppppppppppppddb","bddddddddddddddd",".bbbbbbbbbbbbbb.","................","................","................","................"] } },
  // 237. Key
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Key', 'Sword', 'Spoon', 'Wrench'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ca8a04' }, grid: ["................","................","................","..bbbb..........",".bllllb.........","bpbbppbbbbbbbbb.","bpbbpppppppppppb","bpbbppbbbbbbpppb",".bddddb...bpbppb","..bbbb....bpbppb","..........bb.bb.","................","................","................","................","................"] } },
  // 238. Padlock
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Padlock', 'Bag', 'House', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#fef08a' }, grid: [".....bbbbbb.....","....bllllllb....","...bllbbbbllb...","...blb....blb...","...blb....blb...","..bbbbbbbbbbbb..","..bppppppppppb..","..bptttttppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppddb..","..bdddddddddddb.","..bbbbbbbbbbbb..","................","................"] } },
  // 239. Sword
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Sword', 'Key', 'Pencil', 'Arrow'], answer: 0,
    pixelArt: { palette: { p: '#cbd5e1', d: '#64748b', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#78350f' }, grid: [".......bb.......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","...bbbbbbbbbb...","...bssssssssb...","...bbbbttbbbb...","......bttb......","......bttb......","......bssb......",".......bb......."] } },
  // 240. Shield
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Shield', 'Heart', 'Badge', 'Plate'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1e3a8a', l: '#facc15', b: '#0f172a', s: '#93c5fd', t: '#ffffff' }, grid: ["..bbbbbbbbbbbb..",".bllllllllllllb.",".blpppppppppplb.",".blpppllllppplb.",".blpppppppppplb.",".blppllllllpllb.",".blpppppppppplb.","..blppppppppdb..","..blppppppppdb..","...blppppppdb...","....blppppdb....",".....blppdb.....","......bldb......",".......bb.......","................","................"] } },
  // 241. Book
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Book', 'Brick', 'Chocolate', 'Phone'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#93c5fd' }, grid: ["..bbbbbbbbbbbb..",".bdpppppppppppb.",".bdpppssssppppb.",".bdpppssssppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdbbbbbbbbbbbb.",".bdlllllllllllb.",".bdlllllllllllb.","..bbbbbbbbbbbb..","................","................"] } },
  // 242. Pencil
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Pencil', 'Candle', 'Rocket', 'Carrot'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#f472b6', b: '#0f172a', s: '#fed7aa', t: '#94a3b8' }, grid: [".....bbbbbb.....",".....bllllb.....",".....bllllb.....",".....bttttb.....",".....bppppb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bssssb.....","......bssb......","......bppb......",".......bb.......",".......bb.......","................"] } },
  // 243. Hammer
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Hammer', 'Wrench', 'Axe', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#78350f', t: '#451a03' }, grid: ["................","..bbbbbbbbbbbb..",".bllllllllllllb.",".bppppppppppppb.",".bddddddddddddb.","..bbbbbssbbbbb..","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bbbb......","................"] } },
  // 244. Umbrella
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Umbrella', 'Mushroom', 'Tree', 'Parachute'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: [".......bb.......","....bbbbbbbb....","..bbplppppppbb..",".bplppppppppddb.","bplppppppppppddb","bppppppppppppddb","bbbbbbbbbbbbbbbb",".......bsb......",".......bsb......",".......bsb......",".......bsb......",".......bsb......",".......bsb..bb..",".......bssbbsb..","........bbbbb...","................"] } },
  // 245. Glasses
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Glasses', 'Binoculars', 'Bicycle', 'Eyes'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#38bdf8', b: '#0f172a', s: '#e0f2fe', t: '#94a3b8' }, grid: ["................","................","................","................","................",".bbbbbb..bbbbbb.","bpslllpbbpslllp.","bpllllpbbpllllp.","bpllllp..bplllp.",".bbbbbb..bbbbbb.","................","................","................","................","................","................"] } },
  // 246. Smartphone
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Smartphone', 'Book', 'Door', 'TV'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#38bdf8', l: '#bae6fd', b: '#0f172a', s: '#f8fafc', t: '#475569' }, grid: ["....bbbbbbbb....","...bppppppppb...","...bpbddddbpb...","...bpbdlllbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbbbbbbpb...","...bpppsspppb...","....bbbbbbbb....","................","................"] } },
  // 247. Laptop
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Laptop', 'TV', 'Book', 'Briefcase'], answer: 0,
    pixelArt: { palette: { p: '#475569', d: '#38bdf8', l: '#cbd5e1', b: '#0f172a', s: '#e0f2fe', t: '#1e293b' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpddddddddpb..","..bpdssdddddpb..","..bpddddddddpb..","..bpddddddddpb..","..bppppppppppb..",".bbbbbbbbbbbbbb.","bllllllllllllllb","bttttttttttttttb",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 248. Camera
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Camera', 'TV', 'Radio', 'Car'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#1e293b', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#ef4444' }, grid: ["................","................",".....bbbbbb.....","....bppppppb....",".bbbbbbbbbbbbbb.","bpppppppppppttpb","bppppbbbbppppppb","bpppbllllbpppppb","bpppblsslbpppppb","bpppbllllbppppdb","bppppbbbbppppddb","bddddddddddddddd",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 249. Lightbulb
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Lightbulb', 'Balloon', 'Egg', 'Pear'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef9c3', b: '#0f172a', s: '#94a3b8', t: '#475569' }, grid: [".....bbbbbb.....","...bbppppppbb...","..bplllppppppb..",".bpllllpppppppb.",".bplppppppppppb.",".bpppppppppppdb.","..bppppppppddb..","...bppppppddb...","....bppppddb....","....bbbbbbbb....","....bssssssb....","....bttttttb....","....bssssssb....",".....bbbbbb.....","................","................"] } },
  // 250. Battery
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Battery', 'Bottle', 'Can', 'Flashlight'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#94a3b8', t: '#f8fafc' }, grid: [".....bbbbbb.....",".....bssssb.....","...bbbbbbbbbb...","...bssssssssb...","...bppppppppb...","...bplllppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bddddddddb...","...bddddddddb...","...bssssssssb...","...bbbbbbbbbb...","................","................"] } },
  // 251. Magnet
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Magnet', 'Horseshoe', 'Rainbow', 'Cup'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#cbd5e1', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................","..bbbb....bbbb..","..bllb....bllb..","..bllb....bllb..","..bbbb....bbbb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bpppbbbbpppb..","..bppppppppppb..","...bppppppppb...","....bdddddddb...",".....bbbbbbb....","................","................"] } },
  // 252. Trophy
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Trophy', 'Cup', 'Crown', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ca8a04' }, grid: ["..bbbbbbbbbbbb..",".bbppppppppppbb.","bpbplllppppppbpb","bpbplppppppppbpb",".bbbppppppppbbb.","...bppppppppb...","....bppppddb....",".....bppddb.....","......bddb......","......bddb......",".....bddddb.....","....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","................","................"] } },
  // 253. Gift Box
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Gift Box', 'Cake', 'House', 'Dice'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#fef08a', t: '#ffffff' }, grid: ["....bbb..bbb....","...blllbblssb...","....bbbllbbb....","..bbbbbbbbbbbb..","..bpppplllpppb..","..bbbbbbbbbbbb..","...bppplllppb...","...bppplllppb...","...bllllllllb...","...bppplllppb...","...bppplllppb...","...bdddttdddb...","...bbbbbbbbbb...","................","................","................"] } },
  // 254. House
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['House', 'Castle', 'Tent', 'Barn'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#78350f', b: '#0f172a', s: '#38bdf8', t: '#cbd5e1' }, grid: [".......bb.......","......bddb......",".....bddddb.....","....bdddddddb...","...bddddddddb...","..bdddddddddddb.",".bbbbbbbbbbbbbb.","..bppppppppppb..","..bppssppppspb..","..bppssppppspb..","..bppppbllpppb..","..bppppbllpppb..","..bppppbllpppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 255. Tent
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Tent', 'Mountain', 'Triangle', 'House'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fde68a', b: '#0f172a', s: '#1e293b', t: '#ea580c' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","...bppppppppb...","...bppppppppb...","..bppppbbppppb..",".bppppbssbppppb.",".bpppbbssbbpppb.","bppppbssssbppppb","bddddbssssbddddb","bbbbbbbbbbbbbbbb","................","................"] } },
  // 256. Castle
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Castle', 'House', 'Crown', 'Tower'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#78350f', t: '#ef4444' }, grid: ["..bb..bbbb..bb..","..bpb.bppb.bpb..","..bppbppppbppb..","..bppppppppppb..","..bplpppppppdb..","..bpppppppppdb..","..bpppppppppdb..","..bppppbbpppdb..","..bpppbssbppdb..","..bpppbssbppdb..","..bpppbssbppdb..","..bdddbssbdddb..","..bbbbbbbbbbbb..","................","................","................"] } },
  // 257. Car
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Car', 'Bus', 'Train', 'Boat'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#94a3b8' }, grid: ["................","................","................","....bbbbbbbb....","...bllllllllb...","..bllppppppplb..",".bbbbbbbbbbbbbb.","bppppppppppppppb","bsppppppppppppsb","bddddddddddddddd",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................"] } },
  // 258. Bus
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Bus', 'Car', 'Train', 'Truck'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................","................",".bbbbbbbbbbbbbb.","bppppppppppppppb","bpllbpllbpllbppb","bpllbpllbpllbppb","bppppppppppppppb","bppppppppppppppb","bddddddddddddddd",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................","................"] } },
  // 259. Airplane
  { type: 'FLYING', difficulty: 1, q: 'What is this?', options: ['Airplane', 'Bird', 'Rocket', 'Kite'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#94a3b8', t: '#ef4444' }, grid: [".......bb.......","......bppb......","......bllb......","......bppb......",".....bppppb.....",".bbbbbppppbbbbb.","bppppppppppppppb","bddddppppppddddb",".bbbbbppppbbbbb.","......bppb......","......bppb......","....bbppppbb....","....bdddddddb...",".....bbbbbb.....","................","................"] } },
  // 260. Rocket
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Rocket', 'Pencil', 'Airplane', 'Candle'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: [".......bb.......","......bddb......",".....bddddb.....","....bdddddddb...","....bppppppb....","....bppbbppb....","....bppllpbb....","....bppbbppb....","...bbppppppbb...","..bddbppppbddb..","..bddbppppbddb..","..bbb.bbbb.bbb..","......bttb......","......bssb......",".......ss.......","................"] } },
  // 261. Sailboat
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Sailboat', 'Whale', 'Hat', 'Tent'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#78350f', l: '#38bdf8', b: '#0f172a', s: '#ef4444', t: '#cbd5e1' }, grid: [".......bb.......","......bppb......","......bpppb.....",".....bpppppb....",".....bppppppb...","....bppppppppb..","....bpppppppppb.","....bbbbbbbbbbb.",".......bb.......",".bbbbbbbbbbbbbb.","..bdddddddddddb.","...bdddddddddb..","llllbbbbbbbbllll","llllllllllllllll","................","................"] } },
  // 262. Bicycle
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Bicycle', 'Glasses', 'Car', 'Motorcycle'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#cbd5e1', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["................","................","................","....bb....bbb...","....b.....b.....","....ppppppp.....","...p..p..p......",".bbbb.p.p.bbbb..","blllb.pp..blllb.","blblb..p..blblb.","blllb.....blllb.",".bbbb.....bbbb..","................","................","................","................"] } },
  // 263. Guitar
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Guitar', 'Violin', 'Spoon', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#1e293b', t: '#b45309' }, grid: ["......bbbb......","......bppb......",".......bb.......",".......bd.......",".......bd.......",".......bd.......",".....bbbbbb.....","....bppppppb....","....bppbsspb....","...bpppbsbppb...","...bppppppppb...","...bppppppppb...","....bdddddddb...",".....bbbbbbb....","................","................"] } },
  // 264. Drum
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Drum', 'Hat', 'Cake', 'Bucket'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["................","..bb........bb..","...bb......bb...","....bbbbbbbb....","..bbllllllllbb..",".bllllllllllllb.",".bbbbbbbbbbbbbb.",".bppspppspppspb.",".bpppspppsppppb.",".bppspppspppspb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 265. Bell
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Bell', 'Trophy', 'Hat', 'Lamp'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#b45309', t: '#ffffff' }, grid: [".......bb.......","......bppb......","....bbppppbb....","...bplppppppb...","...bplppppppb...","..bplppppppppb..","..bplppppppppb..","..bppppppppddb..",".bppppppppppddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","......bppb......","......bbbb......","................","................","................"] } },
  // 266. Candle
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Candle', 'Pencil', 'Rocket', 'Chalk'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#ef4444' }, grid: [".......bb.......","......bttb......","......bslb......","......bllb......",".......bb.......",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bddddb.....","....bbbbbbbb....","................","................"] } },
  // 267. Balloon
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Balloon', 'Lollipop', 'Lightbulb', 'Apple'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#f8fafc', t: '#db2777' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bplllppppppppb.",".bpllpppppppppb.",".bplpppppppppdb.",".bppppppppppddb.","..bppppppppddb..","...bppppppddb...","....bbddddbb....","......bppb......",".......bb.......","........b.......",".......b........","........b.......","................","................"] } },
  // 268. Backpack
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Backpack', 'Padlock', 'House', 'Chair'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#60a5fa', b: '#0f172a', s: '#facc15', t: '#93c5fd' }, grid: [".....bbbbbb.....",".....bppppb.....","...bbbbbbbbbb...","..bppppppppppb..","..bplllppppppb..","..bppppppppppb..","..bppppppppppb..","..bppbbbbbbppb..","..bppbssssbppb..","..bppbppppbppb..","..bppbppppbppb..","..bdddddddddddb.","..bbbbbbbbbbbb..","................","................","................"] } },
  // 269. Top Hat
  { type: 'DARK', difficulty: 1, q: 'What is this?', options: ['Top Hat', 'Bucket', 'Drum', 'Pot'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#475569', b: '#0f172a', s: '#ef4444', t: '#64748b' }, grid: ["................","................","....bbbbbbbb....","....bplppppb....","....bplppppb....","....bplppppb....","....bplppppb....","....bplppppb....","....bssssssb....",".bbbbbbbbbbbbbb.",".bppppppppppppb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 270. T-Shirt
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['T-Shirt', 'Sweater', 'Pants', 'Hat'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#7dd3fc' }, grid: ["................","...bbbb..bbbb...","..bppppbbppppb..",".bppppppppppppb.","bppppppppppppppb","bpppbbppppbbpppb",".bbb.bppppb.bbb.",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bddddb.....",".....bbbbbb.....","................","................","................"] } },
  // 271. Pants
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Pants', 'Shorts', 'Shirt', 'Socks'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#1e3a8a', l: '#60a5fa', b: '#0f172a', s: '#facc15', t: '#3b82f6' }, grid: ["................","...bbbbbbbbbb...","...bpppbbpppb...","...bppppppppb...","...bppppppppb...","...bpppbbpppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bddb..bddb...","...bbbb..bbbb...","................","................","................"] } },
  // 272. Boot
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Boot', 'Sock', 'Foot', 'Glove'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#d97706', t: '#1e293b' }, grid: ["................","...bbbbbb.......","...bplppb.......","...bplppb.......","...bplppb.......","...bplppb.......","...bplppb.......","...bplppbbbb....","...bppppppppbb..","...bppppppppppb.","...bdddddddddddb","...btttttttttttb","...bbbbbbbbbbbb.","................","................","................"] } },
  // 273. Gem / Diamond
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Gem / Diamond', 'Heart', 'Star', 'Shield'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#ffffff', t: '#7dd3fc' }, grid: ["................","................","....bbbbbbbb....","...bllllllllb...","..bllssppppppb..",".bllppppppppddb.","..bppppppppddb..","...bppppppddb...","....bppppddb....",".....bppddb.....","......bddb......",".......bb.......","................","................","................","................"] } },
  // 274. Whale
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Whale', 'Fish', 'Shark', 'Dolphin'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#f8fafc', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: ["................","....s..s........",".....ss.........","....bbbbbb......","..bbppppppbb....",".bppppppppppb.bb","bppbppppppppbbpb","bppppppppppppppb","bllllllllllllppb",".bllllllllllppb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 275. Shark
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Shark', 'Whale', 'Fish', 'Seal'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#334155', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["................","......bb........",".....bppb.......",".....bpppb......","...bbppppbb...bb","..bppppppppbbbpb",".bppbppppppppppb","bppppppppppppppb","bllllllllllllppb",".bbbbbbbbbbbbbb.","................","................","................","................","................","................"] } },
  // 276. Octopus
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Octopus', 'Jellyfish', 'Crab', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#ffffff', t: '#f472b6' }, grid: ["....bbbbbbbb....","...bppppppppb...","..bplppppppppb..","..bppppppppppb..","..bppbppppbppb..","..bppppppppppb..","...bddddddddb...",".bbbppppppppbbb.","bppb.bppb.bppb.b","bpb..bppb..bpb..","bb...bppb...bb..",".....bbbb.......","................","................","................","................"] } },
  // 277. Jellyfish
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Jellyfish', 'Octopus', 'Mushroom', 'Umbrella'], answer: 0,
    pixelArt: { palette: { p: '#c084fc', d: '#9333ea', l: '#f3e8ff', b: '#0f172a', s: '#e9d5ff', t: '#a855f7' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bplllppppppppb.",".bppppppppppppb.",".bddddddddddddb.","..bbbbbbbbbbbb..","...bp..bp..bp...","...bp..bp..bp...","..bp...bp...bp..","...bp..bp..bp...","...bp...bp..bp..","....b...b...b...","................","................","................","................"] } },
  // 278. Turtle
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Turtle', 'Frog', 'Crab', 'Snail'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#86efac', b: '#0f172a', s: '#78350f', t: '#a16207' }, grid: ["................","................","....bbbbbbbb....","..bbssssssssbb..",".bsstsssssstssb.",".bssssssssssssb.","bssssssssssssbbb","bddddddddddddppb",".bbbbbbbbbbbbppb","..bppb....bppb..","..bbbb....bbbb..","................","................","................","................","................"] } },
  // 279. Frog
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Frog', 'Turtle', 'Lizard', 'Duck'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#f472b6' }, grid: ["..bbbb....bbbb..",".bsbpb....bsbpb.",".bppppbbbbppppb.","bppppppppppppppb","bpppbbbbbbbbpppb","bppppppppppppppb",".bppppllllppppb.","..bppppppppppb..",".bbdddd..ddddbb.",".bbbbbb..bbbbbb.","................","................","................","................","................","................"] } },
  // 280. Snake
  { type: 'POISON', difficulty: 1, q: 'What animal is this?', options: ['Snake', 'Worm', 'Lizard', 'Eel'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ef4444', t: '#facc15' }, grid: ["................","...bbbbbb.......",".ssbpbpppb......","...bpppppb......","....bbbbppb.....",".......bppb.....","...bbbbbppb.....","..bpppppppb.....","..bppb.bbb......","..bppb..........","..bppppppppbb...","...bddddddddb...","....bbbbbbbb....","................","................","................"] } },
  // 281. Butterfly
  { type: 'BUG', difficulty: 1, q: 'What insect is this?', options: ['Butterfly', 'Bee', 'Moth', 'Bird'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: [".....b....b.....","..bbbb.bb.bbbb..",".bppppbppbppppb.","bplpppbppbppplpb","bpppppbppbpppppb",".bddddbppbddddb.","..bbbb.bb.bbbb..",".bppppbppbppppb.",".bppspbppbpsppb.","..bbbb.bb.bbbb..",".......bb.......","................","................","................","................","................"] } },
  // 282. Bee
  { type: 'BUG', difficulty: 1, q: 'What insect is this?', options: ['Bee', 'Butterfly', 'Ant', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#0f172a', l: '#e0f2fe', b: '#0f172a', s: '#ffffff', t: '#ca8a04' }, grid: ["................","....bbbb.bbbb...","...bllllbllllb..","...bllllbllllb..","....bbbbbbbbb...","..bbppddppddpbb.",".bpbppddppddpppb","bpppddppddppddpb",".bppppddppddppb.","..bbbbbbbbbbbb..","................","................","................","................","................","................"] } },
  // 283. Ladybug
  { type: 'BUG', difficulty: 1, q: 'What insect is this?', options: ['Ladybug', 'Beetle', 'Ant', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#1e293b', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#b91c1c' }, grid: [".....b....b.....","....bbbbbbbb....","...bddddddddb...","..bbbbbbbbbbbb..",".bppppdbbdppppb.","bppbppdbbdppbppb","bpppppdbbdpppppb","bppbppdbbdppbppb",".bppppdbbdppppb.","..btttdbbdtttb..","...bbbbbbbbbb...","................","................","................","................","................"] } },
  // 284. Spider
  { type: 'BUG', difficulty: 1, q: 'What creature is this?', options: ['Spider', 'Ant', 'Crab', 'Beetle'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#ef4444', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["................","..b..........b..",".b..bbbbbbbb..b.","b..bppppppppb..b","...bpplpplppb...","bb.bppppppppb.bb","...bppppppppb...",".b..bdddddddb..b","b....bbbbbb....b","..b..........b..","................","................","................","................","................","................"] } },
  // 285. Snail
  { type: 'BUG', difficulty: 1, q: 'What creature is this?', options: ['Snail', 'Turtle', 'Worm', 'Crab'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#fef3c7', t: '#78350f' }, grid: ["................","................","....bbbbbb......","...bppppppb.....","..bppbbbbppb..b.","..bppbpppbpb.b..","..bppbpbpppb.b..","..bpppbbbbpb.bb.","..bppppppppblllb",".bbddddddddllllb","bllllllllllllllb",".bbbbbbbbbbbbbb.","................","................","................","................"] } },
  // 286. Starfish
  { type: 'WATER', difficulty: 1, q: 'What sea creature is this?', options: ['Starfish', 'Star', 'Octopus', 'Crab'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fed7aa', b: '#0f172a', s: '#ffffff', t: '#ea580c' }, grid: [".......bb.......","......bppb......","......bppb......",".....bplppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.","..bpppbbbbpppb..","...bppppppppb...","....bppppppb....","...bppppppppb...","...bpppbbpppb...","..bpppbb..bppb..","..bppb....bppb..","..bbb......bbb..","................","................"] } },
  // 287. Dolphin
  { type: 'WATER', difficulty: 1, q: 'What sea animal is this?', options: ['Dolphin', 'Shark', 'Whale', 'Fish'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#7dd3fc', t: '#ffffff' }, grid: ["................","......bbb.......",".....bppb.......","...bbppppbb.....",".bbppppppppbb...","bppbpppppppppbbb","bppppppppppppppb",".bllllllllllppb.","..bbbbbbbbbb..bb","................","................","................","................","................","................","................"] } },
  // 288. Flamingo
  { type: 'FLYING', difficulty: 1, q: 'What bird is this?', options: ['Flamingo', 'Duck', 'Swan', 'Parrot'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#0f172a', s: '#1e293b', t: '#ffffff' }, grid: [".......bbbb.....","......bppppb....","......bppbsb....","......bppb......","......bppb......","...bbbbppb......","..bpppppppb.....","..bpppddddb.....","...bbbbbbb......","......bpb.......","......bpb.......","......bpb.......",".....bbpb.......","......bbb.......","................","................"] } },
  // 289. Parrot
  { type: 'FLYING', difficulty: 1, q: 'What bird is this?', options: ['Parrot', 'Eagle', 'Duck', 'Owl'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#22c55e', l: '#facc15', b: '#0f172a', s: '#3b82f6', t: '#ffffff' }, grid: [".....bbbbbb.....","....bppppppb....","....bpppbppb....","....bpppppllb...","....bppppbbbb...","...bppppddpb....","...bpppddssb....","...bpppddssb....","....bppppddb....",".....bddddb.....","......bllb......","......bbbb......","................","................","................","................"] } },
  // 290. Swan
  { type: 'WATER', difficulty: 1, q: 'What bird is this?', options: ['Swan', 'Duck', 'Flamingo', 'Goose'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#f97316', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: ["........bbbb....",".......bppppb...",".......bpppllb..",".......bppb.....",".......bppb.....","..bbbbbbppb.....",".bpppppppppb....",".bppppddddpb....","..bddddddddb....","ssbbbbbbbbbbssss","ssssssssssssssss","................","................","................","................","................"] } },
  // 291. Ant
  { type: 'BUG', difficulty: 1, q: 'What insect is this?', options: ['Ant', 'Spider', 'Bee', 'Beetle'], answer: 0,
    pixelArt: { palette: { p: '#991b1b', d: '#450a0a', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#7f1d1d' }, grid: ["................","................","..b..b..........","...bb...........","..bbbb..bbb.bbbb",".bppppbbpppbpppb",".bppbpbppppbpppb","..bbbb..bbb.bbbb","..b..b..b.b.b..b",".b...b..b.b..b..","................","................","................","................","................","................"] } },
  // 292. Shell
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Shell', 'Rock', 'Crab', 'Pearl'], answer: 0,
    pixelArt: { palette: { p: '#fbcfe8', d: '#f472b6', l: '#ffffff', b: '#0f172a', s: '#db2777', t: '#f8fafc' }, grid: ["................","....bbbbbbbb....","..bbppdppdppbb..",".bplppdppdppplb.",".bppdppdppdpppb.",".bppdppdppdpppb.","..bpdppdppdppb..","...bppppppppb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................","................"] } },
  // 293. Caterpillar
  { type: 'BUG', difficulty: 1, q: 'What insect is this?', options: ['Caterpillar', 'Snake', 'Worm', 'Snail'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#4d7c0f', l: '#bef264', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["................","................","................","............b.b.","..bbbb..bbbbbbb.",".bppppbbpppbpppb",".bppppbppppbpbpb","..bbbb..bbbbbbb.","..b..b..b..b..b.","................","................","................","................","................","................","................"] } },
  // 294. Pear
  { type: 'GRASS', difficulty: 1, q: 'What fruit is this?', options: ['Pear', 'Apple', 'Avocado', 'Lemon'], answer: 0,
    pixelArt: { palette: { p: '#a3e635', d: '#65a30d', l: '#d9f99d', b: '#0f172a', s: '#78350f', t: '#22c55e' }, grid: [".......bb.......","......bsbtt.....","......bbbb......",".....bppppb.....","....bplppppb....","....bplppppb....","...bplpppppdb...","..bplppppppddb..","..bppppppppddb..","..bppppppppddb..","...bddddddddb...","....bbbbbbbb....","................","................","................","................"] } },
  // 295. Peach
  { type: 'FAIRY', difficulty: 1, q: 'What fruit is this?', options: ['Peach', 'Apple', 'Orange', 'Tomato'], answer: 0,
    pixelArt: { palette: { p: '#fb923c', d: '#f43f5e', l: '#fed7aa', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".......bbbb.....","......bssssb....","...bbbbbbbbbb...","..bplppppddddb..",".bplppppppddddb.",".bppppppppddddb.",".bppppppppddddb.","..bppppppddddb..","...bppppddddb...","....bppddddb....",".....bddddb.....","......bbbb......","................","................","................","................"] } },
  // 296. Orange
  { type: 'FIRE', difficulty: 1, q: 'What fruit is this?', options: ['Orange', 'Lemon', 'Apple', 'Pumpkin'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#ea580c', l: '#fdba74', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".......bbbb.....","......bssssb....","....bbbbbbbb....","..bbplppppppbb..",".bplllppppppppb.",".bplpppppppppdb.",".bppppppppppddb.",".bppppppppppddb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................"] } },
  // 297. Kiwi
  { type: 'GRASS', difficulty: 1, q: 'What fruit is this?', options: ['Kiwi', 'Avocado', 'Potato', 'Coconut'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#78350f', l: '#d9f99d', b: '#0f172a', s: '#1e293b', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbddddddddbb..",".bddppppppppddb.","bdpppspppppsppdb","bdppppplllppppdb","bdpppsplllpsppdb","bdppppplllppppdb","bdpppspppppsppdb",".bddppppppppddb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 298. Mango
  { type: 'FIRE', difficulty: 1, q: 'What fruit is this?', options: ['Mango', 'Banana', 'Lemon', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ef4444', l: '#fef08a', b: '#0f172a', s: '#22c55e', t: '#f97316' }, grid: [".......bb.......","......bsb.......","....bbbbbb......","...bddddddbb....","..bddttttpppb...","..btttpppppppb..","..bttppppppppb..","..bppppppppppb..","...bppppppppb...","....bppppppb....",".....bbbbbb.....","................","................","................","................","................"] } },
  // 299. Coconut
  { type: 'GROUND', difficulty: 1, q: 'What fruit is this?', options: ['Coconut', 'Potato', 'Kiwi', 'Rock'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#92400e' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppbllllllbppb.","bppblsssssslbppb","bppblsssssslbppb","bppblsssssslbppb","bppblsssssslbppb",".bppbllllllbppb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................","................"] } },
  // 300. Tomato
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Tomato', 'Apple', 'Strawberry', 'Cherry'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".....bbbbbb.....","....bssssssb....","..bbbssssssbbb..",".bplppppppppppb.","bplllpppppppppdb","bplppppppppppddb","bppppppppppppddb",".bppppppppppddb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 301. Eggplant
  { type: 'POISON', difficulty: 1, q: 'What vegetable is this?', options: ['Eggplant', 'Grapes', 'Plum', 'Turnip'], answer: 0,
    pixelArt: { palette: { p: '#7e22ce', d: '#581c87', l: '#c084fc', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["......bbbb......",".....bssssb.....","....bssssssb....","....bbppppbb....","....bplppppb....","...bplpppppdb...","...bppppppddb...","..bppppppppddb..","..bppppppppddb..","...bddddddddb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 302. Onion
  { type: 'GROUND', difficulty: 1, q: 'What vegetable is this?', options: ['Onion', 'Garlic', 'Turnip', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#22c55e', t: '#b45309' }, grid: [".......bb.......","......bssb......","......bssb......",".....bppppb.....","...bbplppppbb...","..bplppppppddb..",".bplppppppppddb.",".bppppppppppddb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 303. Garlic
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Garlic', 'Onion', 'Dumpling', 'Mushroom'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: [".......bb.......","......bppb......","......bppb......",".....bppppb.....","...bbppdpppbb...","..bpppdpdppppb..",".bppppdpdppppdb.",".bppppdpdppppdb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 304. Potato
  { type: 'GROUND', difficulty: 1, q: 'What vegetable is this?', options: ['Potato', 'Rock', 'Cookie', 'Coconut'], answer: 0,
    pixelArt: { palette: { p: '#ca8a04', d: '#854d0e', l: '#fef08a', b: '#0f172a', s: '#a16207', t: '#713f12' }, grid: ["................","................","...bbbbbbbbbb...","..bplppppppppb..",".bplppppdppppdb.",".bppppppppppddb.",".bpppddppppppdb.","..bppppppddppdb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................","................","................"] } },
  // 305. Pumpkin
  { type: 'GHOST', difficulty: 1, q: 'What is this?', options: ['Pumpkin', 'Orange', 'Tomato', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#16a34a', t: '#15803d' }, grid: ["......bbbb......","......bssb......","..bbbbbbbbbbbb..",".bppdppdppdpppb.","bplpdppdppdpppdb","bplpdppdppdppddb","bpppdppdppdppddb",".bppdppdppdppdb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 306. Pea Pod
  { type: 'GRASS', difficulty: 1, q: 'What vegetable is this?', options: ['Pea Pod', 'Banana', 'Chili Pepper', 'Bean'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#4ade80', t: '#14532d' }, grid: ["................","..........bbbb..","........bbplpb..",".......bplllpb..",".....bbpppppb...","....bplllppb....","...bppppppb.....",".bbplllppb......","bppppppdb.......",".bdddddb........","..bbbbb.........","................","................","................","................","................"] } },
  // 307. Peanut
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Peanut', 'Potato', 'Bone', 'Bread'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#b45309', t: '#78350f' }, grid: [".....bbbbbb.....","....bplppppb....","....bpppppdb....",".....bppppb.....",".....bppppb.....","....bplppppb....","...bplppppddb...","...bppppppddb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................","................"] } },
  // 308. Pie
  { type: 'NORMAL', difficulty: 1, q: 'What food is this?', options: ['Pie', 'Cake', 'Pizza', 'Bread'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#ef4444', t: '#cbd5e1' }, grid: ["................","................","....bbbbbbbb....","..bbplplplplbb..",".bppppppppppppb.",".bssssssssssssb.","bbbbbbbbbbbbbbbb",".bttttttttttttb.","..bttttttttttb..","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 309. Pudding
  { type: 'FAIRY', difficulty: 1, q: 'What dessert is this?', options: ['Pudding', 'Cupcake', 'Cake', 'Cheese'], answer: 0,
    pixelArt: { palette: { p: '#fde047', d: '#78350f', l: '#fef9c3', b: '#0f172a', s: '#f8fafc', t: '#ca8a04' }, grid: ["................",".....bbbbbb.....","....bdddddddb...","...bddddddddb...","...bplppppppb...","..bplppppppppb..","..bppppppppppb..",".bppppppppppppb.","ssssssssssssssss",".bbbbbbbbbbbbbb.","................","................","................","................","................","................"] } },
  // 310. Soup
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Soup', 'Coffee', 'Ramen', 'Salad'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f97316', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["....l...l.......","...l...l........","................",".bbbbbbbbbbbbbb.","bddddssddddddddb","bbbbbbbbbbbbbbbb","bppppppppppppppb",".bppppppppppppb.","..bppppppppppb..","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 311. Salad
  { type: 'GRASS', difficulty: 1, q: 'What food is this?', options: ['Salad', 'Broccoli', 'Soup', 'Ramen'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#ef4444', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["................","....bbbbbbbb....","..bbppdpppppbb..",".bpppsppppdpppb.","bbbbbbbbbbbbbbbb","bllllllllllllllb",".bllllllllllllb.","..bttttttttttb..","...bbbbbbbbbb...","................","................","................","................","................","................","................"] } },
  // 312. Green Tea
  { type: 'GRASS', difficulty: 1, q: 'What drink is this?', options: ['Green Tea', 'Coffee', 'Milk', 'Juice'], answer: 0,
    pixelArt: { palette: { p: '#86efac', d: '#15803d', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#ffffff' }, grid: [".....l...l......","....l...l.......","................","...bbbbbbbbbb...","...bppppppppb...","...bllllllllb...","...bllllllllb...","...bllllllllb...","...blllllllsb...","...bssssssssb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 313. Soda Can
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Soda Can', 'Battery', 'Milk', 'Coffee'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bllllllllb...","...bllllllllb...","...bppppppppb...","...bppppppppb...","...bddddddddb...","...bssssssssb...","....bbbbbbbb....","................","................","................","................"] } },
  // 314. Honey
  { type: 'BUG', difficulty: 1, q: 'What is this?', options: ['Honey', 'Jam', 'Milk', 'Cup'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","..bppppppppppb..","..bplllppppppb..","..bppppppppddb..","..bppppppppddb..","..bppppppppddb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 315. Jam
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Jam', 'Honey', 'Soda', 'Ketchup'], answer: 0,
    pixelArt: { palette: { p: '#e11d48', d: '#9f1239', l: '#fda4af', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","..bppppppppppb..","..bplllppppppb..","..bppppppppddb..","..bppppppppddb..","..bppppppppddb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 316. Butter
  { type: 'NORMAL', difficulty: 1, q: 'What food is this?', options: ['Butter', 'Cheese', 'Bread', 'Soap'], answer: 0,
    pixelArt: { palette: { p: '#fef08a', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#eab308' }, grid: ["................","................","................","...bbbbbbbbbb...","..bllllllllllb..","..bppppppppppb..","..bppppppppppb..","..bdddddddddddb.",".bbbbbbbbbbbbbb.","bssssssssssssssb",".bbbbbbbbbbbbbb.","................","................","................","................","................"] } },
  // 317. Salt Shaker
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Salt Shaker', 'Milk', 'Bottle', 'Candle'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#64748b' }, grid: [".....bbbbbb.....","....bsbsbsbb....","....bssssssb....","...bbbbbbbbbb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bddddddddb...","...bddddddddb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 318. Burrito
  { type: 'GROUND', difficulty: 1, q: 'What food is this?', options: ['Burrito', 'Taco', 'Sandwich', 'Hot Dog'], answer: 0,
    pixelArt: { palette: { p: '#fde68a', d: '#d97706', l: '#fef3c7', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: ["................","................","................","..bbbbbbbbbbbb..",".bstppppppppppb.",".bstplllllppppb.",".bstppppppppddb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................","................"] } },
  // 319. Blueberries
  { type: 'WATER', difficulty: 1, q: 'What fruit is this?', options: ['Blueberries', 'Grapes', 'Cherries', 'Peas'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#22c55e', t: '#ffffff' }, grid: ["................",".....bbbb.......","....bplppb......","....bppppb......","..bbbbbbbbbb....",".bplppb.bplppb..",".bppppb.bppppb..",".bddddb.bddddb..","..bbbb...bbbb...","................","................","................","................","................","................","................"] } },
  // 320. Plum
  { type: 'POISON', difficulty: 1, q: 'What fruit is this?', options: ['Plum', 'Peach', 'Apple', 'Eggplant'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#d8b4fe', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: [".......bb.......","......btbss.....","....bbbbbbbb....","...bplppppppb...","..bplllppppddb..","..bplppppppddb..","..bppppppppddb..","...bddddddddb...","....bbbbbbbb....","................","................","................","................","................","................","................"] } },
  // 321. Radish
  { type: 'GROUND', difficulty: 1, q: 'What vegetable is this?', options: ['Radish', 'Carrot', 'Turnip', 'Onion'], answer: 0,
    pixelArt: { palette: { p: '#e11d48', d: '#9f1239', l: '#f8fafc', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".....bb..bb.....","....bssbbssb....",".....bssssb.....","....bbbbbbbb....","...bppppppppb...","..bppppppppddb..","..bppppppppddb..","...bllllllllb...","....bllllllb....",".....bllllb.....","......bllb......",".......bb.......","................","................","................","................"] } },
  // 322. Green Apple
  { type: 'GRASS', difficulty: 1, q: 'What fruit is this?', options: ['Green Apple', 'Pear', 'Kiwi', 'Lime'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#78350f', t: '#16a34a' }, grid: [".......bb.......","......bsb.......","...bbbbbbbbbb...","..bplppppppppb..",".bplllppppppddb.",".bplppppppppddb.",".bppppppppppddb.","..bdddddddddddb.","...bbbb..bbbb...","................","................","................","................","................","................","................"] } },
  // 323. Melon
  { type: 'GRASS', difficulty: 1, q: 'What fruit is this?', options: ['Melon', 'Watermelon', 'Kiwi', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#86efac', d: '#16a34a', l: '#bbf7d0', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: ["......tttt......",".......tt.......","....bbbbbbbb....","..bbppdppdppbb..",".bppdppdppdpppb.",".bpdppdppdppdpb.",".bppdppdppdpppb.","..bbpdppdppdbb..","....bbbbbbbb....","................","................","................","................","................","................","................"] } },
  // 324. Eiffel Tower
  { type: 'STEEL', difficulty: 2, q: 'Which famous world landmark is this?', options: ['Eiffel Tower', 'Big Ben', 'Lighthouse', 'Rocket'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: [".......bb.......",".......bp.......","......bppb......","......bppb......",".....bplpdb.....",".....bplpdb.....","....bbddddbb....","....bplpppdb....","...bplppppddb...","...bbbbbbbbbb...","..bplpbbbbpddb..","..bppb....bddb..",".bplb......bddb.",".bpb........bdb.","bttb........bttb","tttttttttttttttt"] } },
  // 325. Great Pyramid
  { type: 'GROUND', difficulty: 2, q: 'Which ancient world wonder is this?', options: ['Great Pyramid', 'Volcano', 'Tent', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#d97706' }, grid: ["................","..ss............","..ss............",".......bb.......","......blpb......",".....bllpdb.....","....bllppddb....","...bllpppdddb...","..bllppppddddb..",".bllpppppdddddb.","bllppppppddddddb","bllppppppddddddb","bttttttttttttttb","tttttttttttttttt","tttttttttttttttt","................"] } },
  // 326. Taj Mahal
  { type: 'FAIRY', difficulty: 2, q: 'Which world landmark is shown here?', options: ['Taj Mahal', 'Castle', 'Pagoda', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: [".......tt.......","......bllb......",".....bllllb.....","....bllllppb....",".t..bppppddb..t.",".b..bppppddb..b.",".p.bbbbbbbbbb.p.",".p.bplppppddb.p.",".p.bplpbbpddb.p.",".p.bppbssbddb.p.",".p.bppbssbddb.p.","bbbbbbbbbbbbbbbb","bppppppddppppppb","ssssssssssssssss","ssssssssssssssss","................"] } },
  // 327. Torii Gate
  { type: 'FIRE', difficulty: 2, q: 'Which traditional Japanese gate is this?', options: ['Torii Gate', 'Bridge', 'Arch', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#f87171', b: '#0f172a', s: '#1e293b', t: '#facc15' }, grid: ["................","bsbbbbbbbbbbbbsb","bssssssssssssssb",".bppppppppppppb.","..bbbppbtppbbb..","....bppbppb.....","..bbbbbbbbbbbb..","..bppppppppppb..","..bbbppbppbbbb..","....bppbppb.....","....bppbppb.....","....bppbppb.....","....bppbppb.....","...bsssssssb....","...bssb.bssb....","................"] } },
  // 328. Pagoda
  { type: 'DRAGON', difficulty: 2, q: 'What traditional East Asian tower is this?', options: ['Pagoda', 'Lighthouse', 'Castle', 'Windmill'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1e293b', l: '#facc15', b: '#0f172a', s: '#f8fafc', t: '#991b1b' }, grid: [".......ll.......","......bllb......","....bbddddbb....","...bddddddddb...",".....bssssb.....","...bbddddddbb...","..bdddddddddddb.","....bppppppb....","..bbddddddddbb..",".bddddddddddddb.","...bppppppppb...",".bbddddddddddbb.","bddddddddddddddb","..bpppbbbbpppb..","..btttbssbtttb..","..bbbbbbbbbbbb.."] } },
  // 329. Big Ben
  { type: 'STEEL', difficulty: 2, q: 'Which famous London landmark is this?', options: ['Big Ben', 'Eiffel Tower', 'Pagoda', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fef08a', b: '#0f172a', s: '#f8fafc', t: '#475569' }, grid: [".......bb.......","......bttb......",".....bttttb.....","....bttttttb....","....bbbbbbbb....","....bplllpdb....","....bplslpdb....","....bplbbpdb....","....bplllpdb....","....bbbbbbbb....","....bpdpdpdb....","....bpdpdpdb....","....bpdpdpdb....","....bpdpdpdb....","....bddddddb....","....bbbbbbbb...."] } },
  // 330. Moai Statue
  { type: 'ROCK', difficulty: 2, q: 'Which carved stone statue from Easter Island is this?', options: ['Moai Statue', 'Sphinx', 'Totem Pole', 'Knight'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#64748b', t: '#16a34a' }, grid: ["....bbbbbbbb....","...bllllllllb...","...bppppppppb...","...bddddddddb...","...bddbppbddb...","...bpppplppdb...","...bpppplppdb...","...bpppplppdb...","...bpppplppdb...","...bppddddpdb...","...bppppppppb...","...bpppddppdb...","....bdddddddb...","...bttttttttb...","..tttttttttttt..","................"] } },
  // 331. Liberty Torch
  { type: 'FIRE', difficulty: 2, q: 'Which famous monument feature is depicted here?', options: ['Liberty Torch', 'Lighthouse', 'Candle', 'Volcano'], answer: 0,
    pixelArt: { palette: { p: '#14b8a6', d: '#0f766e', l: '#fde047', b: '#0f172a', s: '#f97316', t: '#ef4444' }, grid: [".......ll.......","......lssl......",".....lsttsl.....",".....lssssl.....","......llll......","...bbbbbbbbbb...","...bppppppppb...","....bpddddpb....",".....bppppb.....",".....bpddpb.....",".....bppppb.....",".....bpddpb.....","....bppppppb....","....bpddddpb....","....bbbbbbbb....","................"] } },
  // 332. Step Pyramid
  { type: 'ROCK', difficulty: 2, q: 'What ancient Mesoamerican structure is this?', options: ['Step Pyramid', 'Castle', 'Pagoda', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#d6d3d1', d: '#78716c', l: '#f5f5f4', b: '#0f172a', s: '#44403c', t: '#15803d' }, grid: ["................","................",".....bbbbbb.....",".....bpbbpb.....","....bbbbbbbb....","...bpppddpppb...","...bpppsspppb...","..bppppddppppb..",".bpppppsspppppb.",".bpppppddpppppb.","bppppppssppppppb","bddddddssddddddb","bbbbbbbbbbbbbbbb","tttttttssstttttt","tttttttttttttttt","................"] } },
  // 333. Lighthouse
  { type: 'WATER', difficulty: 1, q: 'What coastal building guides ships at night?', options: ['Lighthouse', 'Windmill', 'Rocket', 'Castle'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#64748b' }, grid: [".......bb.......","......bddb......","..ll.bbbbbb.ll..","llll.bllllb.llll","..ll.bllllb.ll..",".....bbbbbb.....",".....bddddb.....",".....bppppb.....","....bdddddddb...","....bppppppb....","....bdddddddb...","...bppppppppb...","...bddddddddb...","..bttttttttttb..","ssssssssssssssss","................"] } },
  // 334. Watchtower
  { type: 'ROCK', difficulty: 2, q: 'Which famous fortification tower is this?', options: ['Watchtower', 'House', 'Windmill', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#a8a29e', d: '#57534e', l: '#d6d3d1', b: '#0f172a', s: '#16a34a', t: '#78716c' }, grid: ["................","..bb..bbbb..bb..","..bpb.bppb.bpb..","..bppbppppbppb..","..bplpppppppdb..","..bppbppppbppb..","..bpppppppppdb..","bbbbppppppppbbbb","bplpppppppppppdb","bppppppbbpppppdb","bdddddbttbdddddb","bdddddbttbdddddb","bbbbbbbbbbbbbbbb","ssssssssssssssss","ssssssssssssssss","................"] } },
  // 335. Opera House
  { type: 'WATER', difficulty: 2, q: 'Which famous harbor landmark has white sail-shaped roofs?', options: ['Opera House', 'Sailboat', 'Tent', 'Igloo'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#0284c7', t: '#38bdf8' }, grid: ["................","................","......bb........",".....bllb.......","....bllppb..bb..","...bllppdb.bllb.","..bllppddbllppb.",".bllppddbllppdb.","bllppddbllppddbb","bpppddbpppddppdb","bbbbbbbbbbbbbbbb","bddddddddddddddd","ssssssssssssssss","sttsttsttsttstts","ssssssssssssssss","................"] } },
  // 336. Earth
  { type: 'WATER', difficulty: 1, q: 'Which planet is shown in this pixel art?', options: ['Earth', 'Mars', 'Saturn', 'Moon'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#22c55e', b: '#0f172a', s: '#86efac', t: '#f8fafc' }, grid: ["................",".....bbbbbb.....","...bbttttttbb...","..bppplllppppb..",".bppppllllppppb.",".bplllppllppppb.","bplllppplllppppb","bplpppppllllppdb","bppppppplllppddb","bpppppppplpppddb",".bppplllppppddb.",".bpppplllppdddb.","..bppppppddddb..","...bbttttttbb...",".....bbbbbb.....","................"] } },
  // 337. Saturn
  { type: 'PSYCHIC', difficulty: 1, q: 'Which ringed planet is this?', options: ['Saturn', 'Earth', 'Mars', 'Mercury'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde68a', b: '#0f172a', s: '#d97706', t: '#fef3c7' }, grid: ["................","................",".....bbbbbb.....","....bplllppb....","...bppppppdb..bb","...bppppppdbbttb","..bbppppppdbttb.",".bttbppppbbttb..","btttbppbbtttb...","bttbtttttbbb....",".bbttbddddb.....","...bbbbbbb......","................","................","................","................"] } },
  // 338. Mars
  { type: 'FIRE', difficulty: 1, q: 'Which red planet is this?', options: ['Mars', 'Earth', 'Neptune', 'Saturn'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#b91c1c', t: '#f8fafc' }, grid: ["................",".....bbbbbb.....","...bbttttttbb...","..bplllppppppb..",".bplllppssppppb.",".bplpppsssppppb.","bpppppppssppppdb","bpppddppppppdddb","bppddddpppppdddb","bpppddppppppdddb",".bpppppppsspddb.",".bpppppppsddddb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................"] } },
  // 339. Comet
  { type: 'ICE', difficulty: 1, q: 'What icy space object has a glowing tail?', options: ['Comet', 'Planet', 'Moon', 'Satellite'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["............ll..","..........llpp..","........llppdd..",".......lppdd....",".....llppdd.....","....lppdd.......","...lppdd........","..bbbbp.........",".bllllb.........","bltttslb........","bltssslb........",".bllllb.........","..bbbb..........","................","................","................"] } },
  // 340. Telescope
  { type: 'STEEL', difficulty: 1, q: 'What instrument is used to observe distant stars and planets?', options: ['Telescope', 'Microscope', 'Camera', 'Compass'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#475569', l: '#38bdf8', b: '#0f172a', s: '#94a3b8', t: '#cbd5e1' }, grid: ["................","..........bbb...","........bblllb..","......bbpplllb..","....bbppppplb...","..bbppppppdb....",".bddddppddb.....","..bbddddbb......",".....bbbb.......",".....bddb.......","....bd..db......","...bd.bd.db.....","..bd..bd..db....",".bb...bb...bb...","................","................"] } },
  // 341. Satellite
  { type: 'ELECTRIC', difficulty: 2, q: 'What orbits Earth to relay GPS and communication signals?', options: ['Satellite', 'Airplane', 'Submarine', 'Windmill'], answer: 0,
    pixelArt: { palette: { p: '#cbd5e1', d: '#475569', l: '#38bdf8', b: '#0f172a', s: '#1d4ed8', t: '#facc15' }, grid: ["................",".......tt.......",".......bb.......","......bppb......","bbbbbbppppbbbbbb","blslsbppppbslslb","bslsbbpttpbblslb","blslsbppppbslslb","bslsbbddddbblslb","bbbbbbddddbbbbbb","......bbbb......",".......bb.......","......bttb......","................","................","................"] } },
  // 342. UFO
  { type: 'PSYCHIC', difficulty: 1, q: 'What sci-fi flying craft is shown here?', options: ['UFO', 'Airplane', 'Submarine', 'Hat'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#38bdf8', b: '#0f172a', s: '#4ade80', t: '#facc15' }, grid: ["................","................",".....bbbbbb.....","....bllllllb....","...bllssllllb...","..bbbbbbbbbbbb..",".bppppppppppppb.","bptppptppptppptb","bddddddddddddddd",".bbbbbbbbbbbbbb.","....ss....ss....","...ssss..ssss...","..ss........ss..","................","................","................"] } },
  // 343. Space Helmet
  { type: 'NORMAL', difficulty: 1, q: 'What protective gear does an astronaut wear in space?', options: ['Space Helmet', 'Crown', 'Top Hat', 'TV'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#f59e0b', b: '#0f172a', s: '#fef08a', t: '#ef4444' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bppbllllllbppb.","bppbllssllllbppb","bppbllslllllbppb","bppbllllllllbppb","bppbllllllllbppb",".bppbllllllbppb.",".bpppbbbbbbpppb.","..bdddddddddddb.","..btttttttttttb.","...bbbbbbbbbb...","................","................"] } },
  // 344. Compass
  { type: 'GROUND', difficulty: 1, q: 'What navigation tool points toward magnetic North?', options: ['Compass', 'Clock', 'Thermometer', 'Coin'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#3b82f6', t: '#facc15' }, grid: ["......bbbb......",".....bttttb.....","....bbbbbbbb....","..bbttttttttbb..",".bttppppppppttb.",".btppppbppppptb.","btppppbllppppptb","btpppbllllpppptb","btppppbllppppptb","btppppbssppppptb",".btpppbsspppptb.",".bttpppsspppttb.","..bbttttttttbb..","....bbbbbbbb....","................","................"] } },
  // 345. Map
  { type: 'GROUND', difficulty: 1, q: 'What paper guide shows roads, oceans, and locations?', options: ['Map', 'Book', 'Flag', 'Newspaper'], answer: 0,
    pixelArt: { palette: { p: '#fde68a', d: '#d97706', l: '#fef3c7', b: '#0f172a', s: '#ef4444', t: '#22c55e' }, grid: ["................","..bbbbbbbbbbbb..",".bddddddddddddb.","..bppppppppppb..","..bptttppppppb..","..bptttpppbppb..","..bpppppppbppb..","..bpppbbbbbppb..","..bpppbpppsspb..","..bpppbpppsspb..","..bppppppppppb..",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................"] } },
  // 346. Magnifying Glass
  { type: 'PSYCHIC', difficulty: 1, q: 'What lens tool makes tiny details appear larger?', options: ['Magnifying Glass', 'Lollipop', 'Spoon', 'Mirror'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#78350f', t: '#94a3b8' }, grid: ["................","....bbbbbb......","..bbttttttbb....",".bttllllppttb...",".btllpppppptb...",".btlppppppptb...",".btppppppddtb...","..bttppppddbb...","...bbttttttbb...",".....bbbb.bssb..","...........bssb.","............bssb",".............bbb","................","................","................"] } },
  // 347. Microscope
  { type: 'BUG', difficulty: 2, q: 'What laboratory instrument is used to view single-celled microbes?', options: ['Microscope', 'Telescope', 'Camera', 'Lamp'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#475569', l: '#38bdf8', b: '#0f172a', s: '#94a3b8', t: '#1e293b' }, grid: ["................","......bbbb......","......bttb......",".....bppppb.....",".....bppppbb....",".....bppppbpb...",".....bllllbpb...","......bbbb.bpb..","...........bpb..","...bbbbbbb.bpb..","...bsssssb.bpb..","........bbbbpb..","....bbbbbbbbbb..","...bdddddddddddb","...bbbbbbbbbbbb.","................"] } },
  // 348. Flask
  { type: 'POISON', difficulty: 1, q: 'What glass container is used to mix chemicals in a lab?', options: ['Flask', 'Bottle', 'Lightbulb', 'Vase'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#e0f2fe', b: '#0f172a', s: '#86efac', t: '#ffffff' }, grid: [".....bbbbbb.....",".....bllllb.....","......bllb......","......bllb......",".....bllllb.....","....bllllllb....","...bllssllllb...","..bllssssllllb..","..bppppppppppb..",".bpppsspppppddb.",".bppppppppppddb.",".bpppppsppppddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................"] } },
  // 349. Test Tube
  { type: 'POISON', difficulty: 1, q: 'What slender glass tube holds liquid samples in science experiments?', options: ['Test Tube', 'Pencil', 'Candle', 'Thermometer'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#6b21a8', l: '#e0f2fe', b: '#0f172a', s: '#e9d5ff', t: '#ffffff' }, grid: [".....bbbbbb.....",".....bllllb.....","......bllb......","......bllb......","......bllb......","......bllb......","......bssb......","......bppb......","......bppb......","......bppb......","......bpdb......","......bpdb......","......bddb......",".......bb.......","................","................"] } },
  // 350. DNA
  { type: 'PSYCHIC', difficulty: 2, q: 'What molecule carries genetic instructions in living organisms?', options: ['DNA', 'Water', 'Salt', 'Oxygen'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#ec4899', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#ffffff' }, grid: ["....bb....bb....","....bplllldb....",".....bpddpb.....","......bppb......",".....bdsspb.....","....bdllllpb....","....bdsssspb....",".....bdpppb.....","......bddb......",".....bplldb.....","....bplssldb....","....bplllldb....",".....bpddpb.....","......bppb......",".....bdsspb.....","....bb....bb...."] } },
  // 351. Atom
  { type: 'ELECTRIC', difficulty: 2, q: 'What basic unit of matter has a nucleus orbited by electrons?', options: ['Atom', 'Planet', 'Flower', 'Snowflake'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["......pppp......","....pp....pp....","...p..s.....p...","..p..........p..",".p....bbbb....p.","p....bllllb....p","p....bllllb....p","p....bllllb....p","p....bllllb....p",".p....bbbb....p.","..p..........p..","...p.....s..p...","....pp....pp....","......pppp......","................","................"] } },
  // 352. Thermometer
  { type: 'ICE', difficulty: 1, q: 'What instrument measures temperature?', options: ['Thermometer', 'Compass', 'Ruler', 'Clock'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["......bbbb......",".....bllllb.....",".....bllssb.....",".....bllllb.....",".....blppsb.....",".....blpppb.....",".....blppsb.....",".....blpppb.....",".....blppsb.....","....bbppppbb....","...bppppppddb...","...bppppppddb...","...bddddddddb...","....bbbbbbbb....","................","................"] } },
  // 353. Anchor
  { type: 'STEEL', difficulty: 1, q: 'What heavy metal object keeps a ship from drifting away?', options: ['Anchor', 'Hook', 'Key', 'Cross'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#334155', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["......bbbb......",".....bpbbpb.....","......bbbb......","...bbbbppbbbb...","...bppppppppb...","...bbbbppbbbb...","......bppb......","......bppb......",".bb...bppb...bb.","bppb..bppb..bppb",".bppb.bppb.bppb.","..bppbbppbbppb..","...bppppppppb...","....bdddddddb...","......bbbb......","................"] } },
  // 354. Soccer / Football
  { type: 'FIGHTING', difficulty: 1, q: 'Which sport uses this black-and-white ball?', options: ['Soccer / Football', 'Basketball', 'Baseball', 'Tennis'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppddddddppb..",".bpppddddddpppb.",".bddppppppppddb.","bdddpppddpppdddb","bdddppddddppdddb","bppppppddppppppb","bppppppppppppppb",".bppddppppddppb.",".bpdddppppdddpb.","..bssssssssssb..","...bbssssssbb...",".....bbbbbb.....","................"] } },
  // 355. Basketball
  { type: 'FIRE', difficulty: 1, q: 'What sports ball is this?', options: ['Basketball', 'Soccer Ball', 'Orange', 'Pumpkin'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#ea580c', t: '#1e293b' }, grid: ["................",".....bbbbbb.....","...bbppbbppbb...","..bplppbppplpb..",".bplpppbppppddb.",".bppbppbppbppdb.","bppbpppbpppbppdb","bbbbbbbbbbbbbbbb","bppbpppbpppbppdb","bppbpppbpppbppdb",".bpppppbppppddb.",".bddddpbppddddb.","..bddddbbddddb..","...bbddddddbb...",".....bbbbbb.....","................"] } },
  // 356. Baseball
  { type: 'NORMAL', difficulty: 1, q: 'What sports ball has red stitching?', options: ['Baseball', 'Tennis Ball', 'Soccer Ball', 'Golf Ball'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#ef4444', t: '#dc2626' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppsppppsppb..",".bpppsppppspppb.",".bpppsppppspppb.","bppppppppppppppb","bpppplllllpppppb","bppppppppppppppb","bpppddppppddpppb",".bpppsppppsppdb.",".bpppsppppspddb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................"] } },
  // 357. Tennis Racket
  { type: 'GRASS', difficulty: 1, q: 'What sports equipment is used to hit a yellow ball over a net?', options: ['Tennis Racket', 'Baseball Bat', 'Guitar', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#78350f' }, grid: ["......bbbbbb....","....bbppppppbb..","...bplslslslppb.","...bpslslslslpb.","...bplslslslppb.","...bpslslslslpb.","...bplslslslppb.","....bbppppppbb..",".....bbppppbb...","......bppppb....","......bttb......",".....bttb.......","....bttb........","...bttb.........","...bbb..........","................"] } },
  // 358. Piano
  { type: 'NORMAL', difficulty: 1, q: 'What musical instrument has black and white keys?', options: ['Piano', 'Guitar', 'Drum', 'Trumpet'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#334155' }, grid: ["................","................",".bbbbbbbbbbbbbb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bppppppppppppb.",".bppppppppppppb.",".bssssssssssssb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 359. Musical Note
  { type: 'FAIRY', difficulty: 1, q: 'What symbol represents a sound in sheet music?', options: ['Musical Note', 'Question Mark', 'Flag', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#f472b6', t: '#ffffff' }, grid: ["................",".....bbbbbbbb...",".....bppppppb...",".....bppppppb...",".....bppb..bb...",".....bppb..bpb..",".....bppb..bpb..",".....bppb..bpb..","..bbbbppb..bpb..",".bplppppb.bbbb..",".bppppppb.bplpb.","..bddddb..bpppb.","...bbbb....bbb..","................","................","................"] } },
  // 360. Headphones
  { type: 'ELECTRIC', difficulty: 1, q: 'What device lets you listen to music privately?', options: ['Headphones', 'Glasses', 'Magnet', 'Crown'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#1e293b', t: '#cbd5e1' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppb......bppb.",".bpb........bpb.","bppb........bppb","bpb..........bpb","bppb........bppb","bttbb......bbttb","bptsb......bstpb","bptsb......bstpb","bptsb......bstpb","bptsb......bstpb",".bbbb......bbbb.","................","................"] } },
  // 361. Paper Lantern
  { type: 'FIRE', difficulty: 1, q: 'What glowing paper decoration is hung at festivals across Asia?', options: ['Paper Lantern', 'Balloon', 'Pumpkin', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#fca5a5', t: '#ca8a04' }, grid: [".......bb.......",".....bbbbbb.....",".....bllllb.....","...bbbbbbbbbb...","..bppppppppppb..",".bppdppppppdppb.",".bplppppppppddb.",".bppppplllppddb.",".bppdppppppdppb.","..bdddddddddddb.","...bbbbbbbbbb...",".....bllllb.....",".....bbbbbb.....","......l..l......","......t..t......","................"] } },
  // 362. Boomerang
  { type: 'FLYING', difficulty: 2, q: 'Which curved throwing tool is traditionally associated with Australia?', options: ['Boomerang', 'Banana', 'Arrow', 'Sword'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#f8fafc' }, grid: ["................",".........bbbb...",".......bbplpb...","......bppsppb...",".....bplppdb....","....bppppdb.....","...bptppdb......","...bppppb.......","....bppppb......",".....bplppb.....","......bppsppb...",".......bbplpb...",".........bbbb...","................","................","................"] } },
  // 363. Knight
  { type: 'DARK', difficulty: 2, q: 'Which chess piece moves in an L-shape?', options: ['Knight', 'Rook', 'Bishop', 'Pawn'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#475569' }, grid: [".....bbbb.......","....bplppb......","...bplppppb.....","..bppbpppppb....","..bppppppppb....","...bbbbppppb....","......bppppb....",".....bplppdb....","....bplppddb....","....bppppddb....","....bddddddb....","...bbbbbbbbbb...","..bssssssssssb..","..bbbbbbbbbbbb..","................","................"] } },
  // 364. Train
  { type: 'STEEL', difficulty: 1, q: 'What rail vehicle travels along iron tracks?', options: ['Train', 'Bus', 'Car', 'Submarine'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#dc2626', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#94a3b8' }, grid: ["....ll..........","...llll.........","....bb..........","....bpb...bbbbb.","....bpb..bdddddb","...bppb..bdllldb","..bbbbbbbbdddddb",".bppppppppdddddb",".bppppppppdddddb","bsdddddddddddddb",".bbbbbbbbbbbbbb.","..bttb.bttb.bttb","...bb...bb...bb.","................","................","................"] } },
  // 365. Submarine
  { type: 'WATER', difficulty: 1, q: 'What underwater vessel explores the deep sea?', options: ['Submarine', 'Sailboat', 'Airplane', 'Bus'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................",".......bbb......",".......bpb......","......bppb......",".....bbbbbb.....",".....bppppb.....","..bbbbbbbbbbbb..",".bppppppppppppbb","bppbllpbllpbppbt","bppbllpbllpbppbt",".bddddddddddddbb","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 366. Hot Air Balloon
  { type: 'FLYING', difficulty: 1, q: 'What aircraft floats in the sky using heated air?', options: ['Hot Air Balloon', 'Umbrella', 'Rocket', 'Kite'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#3b82f6', l: '#facc15', b: '#0f172a', s: '#78350f', t: '#b45309' }, grid: ["....bbbbbbbb....","..bbppdllpppbb..",".bppddllllppddb.","bppddllllppddppb","bppddllllppddppb","bppddllllppddppb",".bppddllllppddb.","..bppddllppddb..","...bbppddppbb...",".....bbbbbb.....",".....b....b.....",".....bbbbbb.....",".....bssttb.....",".....bssttb.....","......bbbb......","................"] } },
  // 367. Helicopter
  { type: 'FLYING', difficulty: 1, q: 'What aircraft uses spinning top blades to hover?', options: ['Helicopter', 'Airplane', 'Rocket', 'Submarine'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#38bdf8', b: '#0f172a', s: '#cbd5e1', t: '#475569' }, grid: ["................","..bbbbbbbbbbbb..",".......bb.......","....bbbbbbbb....","...bllppppppb...","..blllppppppbbbb","..blllpppppppppb","..bddddddddbbbbb","...bbbbbbbb.....",".....b..b.......","...bbbbbbbb.....","................","................","................","................","................"] } },
  // 368. Windmill
  { type: 'FLYING', difficulty: 1, q: 'What classic structure harnesses wind energy with spinning blades?', options: ['Windmill', 'Lighthouse', 'Castle', 'Tree'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#dc2626', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#22c55e' }, grid: ["..bb........bb..",".bssb......bssb.","..bssb....bssb..","...bssbbbbssb...","....bbddddbb....",".....bddddb.....","....bssbbssb....","...bssbppbssb...","..bssbppppbssb..",".bssbppppppbssb.","..bb.bppppb.bb..","....bppbsspb....","....bppbsspb....","...tttttttttt...","................","................"] } },
  // 369. Igloo
  { type: 'ICE', difficulty: 1, q: 'What dome-shaped shelter is built from blocks of compacted snow?', options: ['Igloo', 'Tent', 'House', 'Castle'], answer: 0,
    pixelArt: { palette: { p: '#e0f2fe', d: '#7dd3fc', l: '#ffffff', b: '#0f172a', s: '#1e293b', t: '#38bdf8' }, grid: ["................","................","................",".....bbbbbb.....","...bbllppddbb...","..bllppdppddpb..",".bllbbbbbbbbddb.",".bppdppdppdppdb.","bppppppbbbbppddb","bddddpbssssbpddb","bpppppbssssbpddb","bdddddbssssbdddb","bbbbbbbbbbbbbbbb","tttttttttttttttt","................","................"] } },
  // 370. Yurt
  { type: 'GROUND', difficulty: 2, q: 'What portable round felt tent is used by nomads across the steppe?', options: ['Yurt', 'Igloo', 'Castle', 'Lighthouse'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","......bbbb......",".....bllllb.....","...bbppppppbb...","..bppppppppppb..",".bllllllllllllb.",".bppppppppppppb.",".bppppbllbppppb.",".bppppblsbppppb.",".bddddbllbddddb.",".bbbbbbbbbbbbbb.","tttttttttttttttt","tttttttttttttttt","................","................"] } },
  // 371. Traffic Light
  { type: 'ELECTRIC', difficulty: 1, q: 'What street signal uses red, yellow, and green lights?', options: ['Traffic Light', 'Lighthouse', 'Battery', 'Camera'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#475569' }, grid: [".....bbbbbb.....","....bppppppb....","....bpddddpb....","....bpddddpb....","....bppppppb....","....bpllllpb....","....bpllllpb....","....bppppppb....","....bpsssspb....","....bpsssspb....","....bppppppb....",".....bbbbbb.....","......bttb......","......bttb......","......bttb......","......bbbb......"] } },
  // 372. Maple Leaf
  { type: 'GRASS', difficulty: 1, q: 'Which iconic autumn leaf is shown in this pixel art?', options: ['Maple Leaf', 'Clover', 'Pine Tree', 'Flower'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#f87171', b: '#0f172a', s: '#78350f', t: '#ef4444' }, grid: [".......bb.......","......bppb......",".....bplppb.....","..bb.bppppb.bb..",".bppbppppppbppb.","bppppppppppppppb",".bppppppppppppb.","..bppppppppppb..",".bppppppppppppb.","..bdddddddddddb.","....bbbssbbb....",".......bsb......",".......bsb......",".......bsb......","......bsss......","................"] } },
  // 373. Amber
  { type: 'BUG', difficulty: 2, q: 'What fossilized tree resin preserves ancient insects inside?', options: ['Amber', 'Diamond', 'Emerald', 'Obsidian'], answer: 0,
    pixelArt: { palette: { p: '#fbbf24', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#1e293b', t: '#d97706' }, grid: ["................",".....bbbbbb.....","...bbttttttbb...","..btplllpppptb..",".btpllppppppptb.",".btppppsspppptb.",".btpppssssppptb.",".btppppsspppptb.",".btppps..sppptb.",".btppppppppddtb.","..btppppppddtb..","...bbddddddbb...",".....bbbbbb.....","................","................","................"] } },
  // 374. Crimson
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Crimson', 'Scarlet', 'Burgundy', 'Magenta'], answer: 0,
    pixelArt: { palette: { p: '#dc143c', d: '#991b1b', l: '#fda4af', b: '#0f172a', s: '#be123c', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 375. Scarlet
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Scarlet', 'Maroon', 'Coral', 'Crimson'], answer: 0,
    pixelArt: { palette: { p: '#ff2400', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 376. Maroon
  { type: 'DARK', difficulty: 2, q: 'What color is this?', options: ['Maroon', 'Crimson', 'Brown', 'Plum'], answer: 0,
    pixelArt: { palette: { p: '#800000', d: '#450a0a', l: '#b91c1c', b: '#0f172a', s: '#6b0000', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 377. Burgundy
  { type: 'POISON', difficulty: 2, q: 'What color is this?', options: ['Burgundy', 'Magenta', 'Scarlet', 'Rust'], answer: 0,
    pixelArt: { palette: { p: '#800020', d: '#4c0519', l: '#be123c', b: '#0f172a', s: '#66001a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 378. Vermilion
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Vermilion', 'Burgundy', 'Amber', 'Salmon'], answer: 0,
    pixelArt: { palette: { p: '#e34234', d: '#9a241a', l: '#fca5a5', b: '#0f172a', s: '#c93326', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 379. Ruby
  { type: 'ROCK', difficulty: 2, q: 'What color is this?', options: ['Ruby', 'Amber', 'Garnet', 'Coral'], answer: 0,
    pixelArt: { palette: { p: '#e0115f', d: '#9d174d', l: '#f9a8d4', b: '#0f172a', s: '#be185d', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 380. Terracotta
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Terracotta', 'Ochre', 'Maroon', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#e2725b', d: '#9a3412', l: '#fdba74', b: '#0f172a', s: '#c25742', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 381. Magenta
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Magenta', 'Lavender', 'Coral', 'Burgundy'], answer: 0,
    pixelArt: { palette: { p: '#ff00ff', d: '#a21caf', l: '#f5d0fe', b: '#0f172a', s: '#d946ef', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 382. Fuchsia
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Fuchsia', 'Rose', 'Indigo', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#ff00a8', d: '#9d174d', l: '#fbcfe8', b: '#0f172a', s: '#db2777', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 383. Coral
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Coral', 'Teal', 'Lavender', 'Maroon'], answer: 0,
    pixelArt: { palette: { p: '#ff7f50', d: '#c2410c', l: '#fed7aa', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 384. Salmon
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Salmon', 'Crimson', 'Gold', 'Mauve'], answer: 0,
    pixelArt: { palette: { p: '#fa8072', d: '#c2410c', l: '#fecaca', b: '#0f172a', s: '#ef6a5b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 385. Rose
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Rose', 'Plum', 'Amber', 'Sage'], answer: 0,
    pixelArt: { palette: { p: '#ff007f', d: '#9d174d', l: '#f9a8d4', b: '#0f172a', s: '#e11d48', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 386. Peach
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Peach', 'Lemon', 'Coral', 'Beige'], answer: 0,
    pixelArt: { palette: { p: '#ffcba4', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#f5a87a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 387. Amber
  { type: 'ELECTRIC', difficulty: 2, q: 'What color is this?', options: ['Amber', 'Olive', 'Crimson', 'Silver'], answer: 0,
    pixelArt: { palette: { p: '#ffbf00', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#d97706', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 388. Gold
  { type: 'ELECTRIC', difficulty: 2, q: 'What color is this?', options: ['Gold', 'Bronze', 'Cream', 'Lime'], answer: 0,
    pixelArt: { palette: { p: '#ffd700', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#eab308', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 389. Ochre
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Ochre', 'Teal', 'Ruby', 'Ivory'], answer: 0,
    pixelArt: { palette: { p: '#cc7722', d: '#854d0e', l: '#fcd34d', b: '#0f172a', s: '#a85f18', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 390. Tangerine
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Tangerine', 'Mustard', 'Crimson', 'Beige'], answer: 0,
    pixelArt: { palette: { p: '#f28500', d: '#b45309', l: '#fed7aa', b: '#0f172a', s: '#d97000', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 391. Mustard
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Mustard', 'Chartreuse', 'Gold', 'Khaki'], answer: 0,
    pixelArt: { palette: { p: '#e1ad01', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#ca8a04', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 392. Lemon
  { type: 'ELECTRIC', difficulty: 2, q: 'What color is this?', options: ['Lemon', 'Amber', 'Lime', 'Cream'], answer: 0,
    pixelArt: { palette: { p: '#fff44f', d: '#ca8a04', l: '#fefce8', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 393. Apricot
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Apricot', 'Terracotta', 'Mustard', 'Rose'], answer: 0,
    pixelArt: { palette: { p: '#fbceb1', d: '#c27849', l: '#fff1e6', b: '#0f172a', s: '#e6ad8a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 394. Lime
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Lime', 'Emerald', 'Olive', 'Teal'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#4d7c0f', l: '#d9f99d', b: '#0f172a', s: '#65a30d', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 395. Emerald
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Emerald', 'Mint', 'Olive', 'Turquoise'], answer: 0,
    pixelArt: { palette: { p: '#10b981', d: '#047857', l: '#a7f3d0', b: '#0f172a', s: '#059669', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 396. Jade
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Jade', 'Chartreuse', 'Navy', 'Moss'], answer: 0,
    pixelArt: { palette: { p: '#00a86b', d: '#065f46', l: '#6ee7b7', b: '#0f172a', s: '#008755', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 397. Olive
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Olive', 'Mint', 'Emerald', 'Teal'], answer: 0,
    pixelArt: { palette: { p: '#808000', d: '#4d4d00', l: '#c4c45a', b: '#0f172a', s: '#666600', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 398. Mint
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Mint', 'Olive', 'Forest', 'Sky Blue'], answer: 0,
    pixelArt: { palette: { p: '#98ff98', d: '#34d399', l: '#dcfce7', b: '#0f172a', s: '#6ee7b7', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 399. Chartreuse
  { type: 'BUG', difficulty: 3, q: 'What color is this?', options: ['Chartreuse', 'Emerald', 'Sage', 'Mustard'], answer: 0,
    pixelArt: { palette: { p: '#dfff00', d: '#84cc16', l: '#f7fee7', b: '#0f172a', s: '#bef264', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 400. Sage
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Sage', 'Lime', 'Turquoise', 'Khaki'], answer: 0,
    pixelArt: { palette: { p: '#9caf88', d: '#5f7350', l: '#d9e3cf', b: '#0f172a', s: '#7d926a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 401. Forest Green
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Forest Green', 'Mint', 'Lime', 'Cyan'], answer: 0,
    pixelArt: { palette: { p: '#228b22', d: '#14532d', l: '#86efac', b: '#0f172a', s: '#166534', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 402. Teal
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Teal', 'Navy', 'Lime', 'Indigo'], answer: 0,
    pixelArt: { palette: { p: '#008080', d: '#115e59', l: '#5eead4', b: '#0f172a', s: '#0d9488', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 403. Turquoise
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Turquoise', 'Cobalt', 'Emerald', 'Lavender'], answer: 0,
    pixelArt: { palette: { p: '#40e0d0', d: '#0d9488', l: '#ccfbf1', b: '#0f172a', s: '#2dd4bf', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 404. Aquamarine
  { type: 'ICE', difficulty: 2, q: 'What color is this?', options: ['Aquamarine', 'Navy', 'Olive', 'Slate'], answer: 0,
    pixelArt: { palette: { p: '#7fffd4', d: '#14b8a6', l: '#f0fdfa', b: '#0f172a', s: '#5eead4', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 405. Sky Blue
  { type: 'FLYING', difficulty: 2, q: 'What color is this?', options: ['Sky Blue', 'Navy', 'Teal', 'Indigo'], answer: 0,
    pixelArt: { palette: { p: '#87ceeb', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 406. Azure
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Azure', 'Maroon', 'Aquamarine', 'Teal'], answer: 0,
    pixelArt: { palette: { p: '#007fff', d: '#1d4ed8', l: '#93c5fd', b: '#0f172a', s: '#2563eb', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 407. Cobalt
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Cobalt', 'Turquoise', 'Lavender', 'Slate'], answer: 0,
    pixelArt: { palette: { p: '#0047ab', d: '#1e3a8a', l: '#60a5fa', b: '#0f172a', s: '#1d4ed8', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 408. Navy
  { type: 'WATER', difficulty: 2, q: 'What color is this?', options: ['Navy', 'Sky Blue', 'Turquoise', 'Periwinkle'], answer: 0,
    pixelArt: { palette: { p: '#000080', d: '#020617', l: '#3b82f6', b: '#0f172a', s: '#1e1b4b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 409. Cerulean
  { type: 'WATER', difficulty: 3, q: 'What color is this?', options: ['Cerulean', 'Indigo', 'Emerald', 'Charcoal'], answer: 0,
    pixelArt: { palette: { p: '#007ba7', d: '#075985', l: '#7dd3fc', b: '#0f172a', s: '#0284c7', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 410. Sapphire
  { type: 'DRAGON', difficulty: 2, q: 'What color is this?', options: ['Sapphire', 'Ruby', 'Aquamarine', 'Violet'], answer: 0,
    pixelArt: { palette: { p: '#0f52ba', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#1d4ed8', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 411. Indigo
  { type: 'PSYCHIC', difficulty: 2, q: 'What color is this?', options: ['Indigo', 'Lavender', 'Teal', 'Magenta'], answer: 0,
    pixelArt: { palette: { p: '#4b0082', d: '#2e1065', l: '#a855f7', b: '#0f172a', s: '#3b0764', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 412. Violet
  { type: 'PSYCHIC', difficulty: 2, q: 'What color is this?', options: ['Violet', 'Crimson', 'Cobalt', 'Peach'], answer: 0,
    pixelArt: { palette: { p: '#8f00ff', d: '#581c87', l: '#d8b4fe', b: '#0f172a', s: '#7e22ce', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 413. Lavender
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Lavender', 'Indigo', 'Burgundy', 'Mint'], answer: 0,
    pixelArt: { palette: { p: '#c8a2c8', d: '#9333ea', l: '#f3e8ff', b: '#0f172a', s: '#b57edc', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 414. Lilac
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Lilac', 'Plum', 'Sky Blue', 'Coral'], answer: 0,
    pixelArt: { palette: { p: '#dcd0ff', d: '#a855f7', l: '#f5f3ff', b: '#0f172a', s: '#c4b5fd', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 415. Plum
  { type: 'POISON', difficulty: 2, q: 'What color is this?', options: ['Plum', 'Lilac', 'Olive', 'Rust'], answer: 0,
    pixelArt: { palette: { p: '#8e4585', d: '#581c52', l: '#e9b8e2', b: '#0f172a', s: '#702963', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 416. Mauve
  { type: 'GHOST', difficulty: 3, q: 'What color is this?', options: ['Mauve', 'Scarlet', 'Gold', 'Cobalt'], answer: 0,
    pixelArt: { palette: { p: '#e0b0ff', d: '#9333ea', l: '#fae8ff', b: '#0f172a', s: '#c084fc', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 417. Beige
  { type: 'NORMAL', difficulty: 2, q: 'What color is this?', options: ['Beige', 'Charcoal', 'Navy', 'Crimson'], answer: 0,
    pixelArt: { palette: { p: '#f5f5dc', d: '#c2b280', l: '#fffff0', b: '#0f172a', s: '#e6dec3', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 418. Ivory
  { type: 'NORMAL', difficulty: 2, q: 'What color is this?', options: ['Ivory', 'Silver', 'Beige', 'Taupe'], answer: 0,
    pixelArt: { palette: { p: '#fffff0', d: '#d6d3b8', l: '#ffffff', b: '#0f172a', s: '#f5f5dc', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 419. Khaki
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Khaki', 'Olive', 'Bronze', 'Cream'], answer: 0,
    pixelArt: { palette: { p: '#c3b091', d: '#8a795d', l: '#e8dcc5', b: '#0f172a', s: '#a89678', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 420. Tan
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Tan', 'Maroon', 'Gold', 'Slate'], answer: 0,
    pixelArt: { palette: { p: '#d2b48c', d: '#9c7c54', l: '#f3e5cf', b: '#0f172a', s: '#b8966b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 421. Bronze
  { type: 'ROCK', difficulty: 2, q: 'What color is this?', options: ['Bronze', 'Silver', 'Gold', 'Maroon'], answer: 0,
    pixelArt: { palette: { p: '#cd7f32', d: '#7c4716', l: '#f2b880', b: '#0f172a', s: '#a66220', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 422. Silver
  { type: 'STEEL', difficulty: 2, q: 'What color is this?', options: ['Silver', 'Gold', 'Charcoal', 'Ivory'], answer: 0,
    pixelArt: { palette: { p: '#c0c0c0', d: '#64748b', l: '#f1f5f9', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 423. Charcoal
  { type: 'DARK', difficulty: 2, q: 'What color is this?', options: ['Charcoal', 'Silver', 'Beige', 'Navy'], answer: 0,
    pixelArt: { palette: { p: '#36454f', d: '#0f172a', l: '#64748b', b: '#0f172a', s: '#1e293b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 424. Periwinkle
  { type: 'PSYCHIC', difficulty: 2, q: 'What color is this?', options: ['Periwinkle', 'Crimson', 'Olive', 'Amber'], answer: 0,
    pixelArt: { palette: { p: '#ccccff', d: '#818cf8', l: '#eef2ff', b: '#0f172a', s: '#a5b4fc', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 425. Viridian
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Viridian', 'Coral', 'Gold', 'Maroon'], answer: 0,
    pixelArt: { palette: { p: '#40826d', d: '#1f4d3f', l: '#86efac', b: '#0f172a', s: '#2e6b58', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 426. Cerise
  { type: 'FAIRY', difficulty: 2, q: 'What color is this?', options: ['Cerise', 'Navy', 'Khaki', 'Sage'], answer: 0,
    pixelArt: { palette: { p: '#de3163', d: '#9f1239', l: '#fda4af', b: '#0f172a', s: '#be123c', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 427. Sienna
  { type: 'GROUND', difficulty: 2, q: 'What color is this?', options: ['Sienna', 'Cyan', 'Lilac', 'Mint'], answer: 0,
    pixelArt: { palette: { p: '#a0522d', d: '#5c2c16', l: '#d97706', b: '#0f172a', s: '#803d1f', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 428. Taupe
  { type: 'NORMAL', difficulty: 2, q: 'What color is this?', options: ['Taupe', 'Scarlet', 'Lime', 'Cobalt'], answer: 0,
    pixelArt: { palette: { p: '#8b8589', d: '#57534e', l: '#d6d3d1', b: '#0f172a', s: '#736c70', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 429. Saffron
  { type: 'ELECTRIC', difficulty: 2, q: 'What color is this?', options: ['Saffron', 'Indigo', 'Teal', 'Plum'], answer: 0,
    pixelArt: { palette: { p: '#f4c430', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#eab308', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 430. Aubergine
  { type: 'POISON', difficulty: 2, q: 'What color is this?', options: ['Aubergine', 'Peach', 'Sky Blue', 'Lemon'], answer: 0,
    pixelArt: { palette: { p: '#472c4c', d: '#241229', l: '#9333ea', b: '#0f172a', s: '#351f3a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 431. Celadon
  { type: 'GRASS', difficulty: 2, q: 'What color is this?', options: ['Celadon', 'Crimson', 'Charcoal', 'Bronze'], answer: 0,
    pixelArt: { palette: { p: '#ace1af', d: '#4ade80', l: '#dcfce7', b: '#0f172a', s: '#86efac', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 432. Cinnabar
  { type: 'FIRE', difficulty: 2, q: 'What color is this?', options: ['Cinnabar', 'Azure', 'Mint', 'Lavender'], answer: 0,
    pixelArt: { palette: { p: '#e34234', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 433. Slate
  { type: 'STEEL', difficulty: 2, q: 'What color is this?', options: ['Slate', 'Amber', 'Rose', 'Lime'], answer: 0,
    pixelArt: { palette: { p: '#708090', d: '#334155', l: '#cbd5e1', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppddb.",".bpppppppppdddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 434. Platypus
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Platypus', 'Duck', 'Beaver', 'Otter'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f59e0b', b: '#0f172a', s: '#334155', t: '#ffffff' }, grid: ["................","................","....bbbbbbbb....","...bppppppppb...","sssbppbppppppb..","sssbppppppppppb.","...bppppppppddbb","..bdddddddddddb.","...bb......bb...","................","................","................","................","................","................","................"] } },
  // 435. Axolotl
  { type: 'WATER', difficulty: 1, q: 'What amphibian is this?', options: ['Axolotl', 'Frog', 'Fish', 'Lizard'], answer: 0,
    pixelArt: { palette: { p: '#fbcfe8', d: '#f472b6', l: '#ffffff', b: '#0f172a', s: '#ec4899', t: '#be185d' }, grid: ["..s..........s..",".ssb.bbbbbb.bss.","..sbbppppppbbs..",".ssbppbppbppbss.","...bppppppppb...","....bppppppb....","...bppppppppb...","...bppddddppb...","....bb....bb....","................","................","................","................","................","................","................"] } },
  // 436. Capybara
  { type: 'NORMAL', difficulty: 1, q: 'What large South American rodent is this?', options: ['Capybara', 'Bear', 'Dog', 'Hippo'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["................","................","..bbbb..........",".bppppbbbbbb....",".bppbpppppppb...",".bpppppppppppb..","..bppppppppppb..","..bppppddddppb..","..bdd......ddb..","..bbb......bbb..","................","................","................","................","................","................"] } },
  // 437. Toucan
  { type: 'FLYING', difficulty: 1, q: 'What tropical bird is this?', options: ['Toucan', 'Parrot', 'Eagle', 'Duck'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#ef4444' }, grid: ["....bbbbbb......","...bppppppb.....","...bppblllssst..","...bppppllssst..","...bppppbbbbbb..","..bppppppppb....","..bppppddddb....","...bdddddddb....","....ll..ll......","................","................","................","................","................","................","................"] } },
  // 438. Chameleon
  { type: 'GRASS', difficulty: 1, q: 'What color-changing reptile is this?', options: ['Chameleon', 'Frog', 'Snake', 'Turtle'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#facc15', t: '#78350f' }, grid: ["................","..........bbb...",".........bplpb..","........bplpppb.",".....bbbppbsbppb","...bbplppppppppb","..bplpppsspppdb.",".bplpppsspppddb.",".bpppddddbbddb..",".bppb....bppb...","bppb.bbbbbbbbbbb","bpb..btttttttttb","bppb.bbbbbbbbbbb",".bppb...........","..bbb...........","................"] } },
  // 439. Red Panda
  { type: 'FIRE', difficulty: 1, q: 'What fluffy mountain mammal is this?', options: ['Red Panda', 'Fox', 'Raccoon', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#7c2d12', l: '#f8fafc', b: '#0f172a', s: '#1e293b', t: '#fed7aa' }, grid: ["..bb........bb..",".bllb......bllb.",".bpppbbbbbbpppb.",".bppbllllllbppb.",".bppppppppppppb.","..bssssssssssb..","..bppppppppppb.b","..bpppddddpppbpd","..bss......ssb.b","................","................","................","................","................","................","................"] } },
  // 440. Narwhal
  { type: 'ICE', difficulty: 1, q: 'What Arctic whale has a long spiral tusk?', options: ['Narwhal', 'Dolphin', 'Shark', 'Seal'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#fde047', t: '#ffffff' }, grid: ["................","................","sssss.bbbbbb....","....sbbpppppb.bb",".....bppbppppbpb",".....bpppppppppb","......bllllllppb",".......bbbbbb.bb","................","................","................","................","................","................","................","................"] } },
  // 441. Seahorse
  { type: 'WATER', difficulty: 1, q: 'What tiny ocean fish swims upright?', options: ['Seahorse', 'Shrimp', 'Fish', 'Eel'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#fef08a', t: '#ffffff' }, grid: [".....bbbb.......","....bppppb......","..bbbpbpppb.....","..bbbbppppb.....","......bplpb.....",".....bplppb.....",".....bplpdb.....","......bppb......",".......bppb.....","......bppb......",".....bppb.......","......bbb.......","................","................","................","................"] } },
  // 442. Walrus
  { type: 'ICE', difficulty: 1, q: 'What whiskered Arctic marine mammal has long ivory tusks?', options: ['Walrus', 'Seal', 'Hippo', 'Whale'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#92400e', t: '#cbd5e1' }, grid: ["................","....bbbbbbbb....","...bppppppppb...","..bppbppppbppb..","..bppppppppppb..","..bpplppppplpb..","..bpplppppplpb..","..bpplppppplpb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 443. Peacock
  { type: 'FLYING', difficulty: 1, q: 'What bird displays colorful iridescent tail feathers?', options: ['Peacock', 'Parrot', 'Flamingo', 'Eagle'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#1e3a8a', l: '#22c55e', b: '#0f172a', s: '#facc15', t: '#38bdf8' }, grid: ["..ll.ll.ll.ll...",".lsl.lsl.lsl.l..","lttl.lttl.lttl..",".llllbbbbllll...","..ll.bppb.ll....",".....bppb.......","....bppppb......","....bddddb......",".....s..s.......","................","................","................","................","................","................","................"] } },
  // 444. Cinnamon
  { type: 'FIRE', difficulty: 2, q: 'What aromatic rolled bark spice is this?', options: ['Cinnamon', 'Ginger', 'Turmeric', 'Clove'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#78350f', t: '#fef3c7' }, grid: ["................","..........bbbb..","........bbplpb..",".......bplppdb..","......bplppdb...",".....bplppdb....","....bplppdb.....","...bplppdb......","..bplppdb.......","..bddddb........","...bbbb.........","................","................","................","................","................"] } },
  // 445. Star Anise
  { type: 'FIRE', difficulty: 2, q: 'What star-shaped spice is used in Chinese five-spice and Pho?', options: ['Star Anise', 'Cinnamon', 'Peppercorn', 'Saffron'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#d97706', t: '#fef3c7' }, grid: [".......bb.......","......bppb......","..bb..bppb..bb..",".bppb.bppb.bppb.","..bppbppppbppb..","...bpppddpppb...","..bppbppppbppb..",".bppb.bppb.bppb.","..bb..bppb..bb..","......bppb......",".......bb.......","................","................","................","................","................"] } },
  // 446. Turmeric
  { type: 'GROUND', difficulty: 2, q: 'What bright golden-yellow root spice gives curry its color?', options: ['Turmeric', 'Ginger', 'Carrot', 'Garlic'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#ea580c', t: '#fef08a' }, grid: ["................","......bbbb......",".....bplppb.....","...bbppppppbb...","..bplppddppppb..","..bppppppppddb..","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................","................","................","................"] } },
  // 447. Ginger
  { type: 'GROUND', difficulty: 2, q: 'What knobby aromatic rhizome spice is this?', options: ['Ginger', 'Potato', 'Peanut', 'Garlic'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#92400e', l: '#fef3c7', b: '#0f172a', s: '#b45309', t: '#fde68a' }, grid: ["................",".....bbbb.......","....bplppb.bbb..","...bppppppbpppb.","..bplppppppppdb.","..bppppppppdddb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................","................","................","................","................"] } },
  // 448. Bell Pepper
  { type: 'GRASS', difficulty: 1, q: 'What crunchy vegetable is this?', options: ['Bell Pepper', 'Tomato', 'Apple', 'Chili'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["......bbbb......","......bssb......","...bbbbbbbbbb...","..bplppddppppb..","..bplppddppddb..","..bppppddppddb..","..bppppddppddb..","..bppppddppddb..","...bddddddddb...","....bbbbbbbb....","................","................","................","................","................","................"] } },
  // 449. Asparagus
  { type: 'GRASS', difficulty: 1, q: 'What tall green spear vegetable is this?', options: ['Asparagus', 'Broccoli', 'Celery', 'Pea Pod'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#4ade80', t: '#14532d' }, grid: [".......bb.......","......bppb......",".....bplpdb.....","......bppb......","......bplb......","......bpdb......","......bplb......","......bpdb......","......bplb......","......bpdb......","......bplb......","......bddb......","......bbbb......","................","................","................"] } },
  // 450. Bok Choy
  { type: 'GRASS', difficulty: 1, q: 'What leafy Asian cabbage with white stalks is this?', options: ['Bok Choy', 'Broccoli', 'Spinach', 'Lettuce'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#86efac' }, grid: ["....bbbbbbbb....","...bppppppppb...","..bppptttppppb..","..bppppppppddb..","...bbppppppbb...","....bllllllb....","....bllssllb....","....bllssllb....",".....bllllb.....","......bbbb......","................","................","................","................","................","................"] } },
  // 451. Sweet Potato
  { type: 'GROUND', difficulty: 1, q: 'What orange-fleshed root vegetable is this?', options: ['Sweet Potato', 'Carrot', 'Onion', 'Turnip'], answer: 0,
    pixelArt: { palette: { p: '#9a3412', d: '#7c2d12', l: '#f97316', b: '#0f172a', s: '#fdba74', t: '#431407' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bpppppllllpppb.","bpppppllllllppdb",".bpppppllllppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................","................","................"] } },
  // 452. Paella
  { type: 'FIRE', difficulty: 2, q: 'What traditional Spanish saffron rice dish cooked in a wide pan is this?', options: ['Paella', 'Pizza', 'Soup', 'Salad'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#ef4444', b: '#0f172a', s: '#22c55e', t: '#475569' }, grid: ["................","................","..bbbbbbbbbbbb..",".bttttttttttttb.","bttppplppspppttb","bttppppppppppttb","bttpppsppplppttb",".bttttttttttttb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................"] } },
  // 453. Dim Sum
  { type: 'DRAGON', difficulty: 2, q: 'What traditional Cantonese bamboo-steamer dumplings are these?', options: ['Dim Sum', 'Sushi', 'Tacos', 'Cookies'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#fde68a' }, grid: ["................","...bbbbbbbbbb...","..bppppppppppb..",".bpbllbppllbppb.",".bpbllbppllbppb.",".bppppppppppppb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................","................"] } },
  // 454. Pho
  { type: 'WATER', difficulty: 2, q: 'What traditional Vietnamese noodle soup with herbs is this?', options: ['Pho', 'Paella', 'Poutine', 'Salad'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#fde68a', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: [".....l...l......","....l...l.......",".bbbbbbbbbbbbbb.","blllssllttlllllb","bbbbbbbbbbbbbbbb","bppppppppppppppb",".bppppppppppppb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................","................"] } },
  // 455. Bibimbap
  { type: 'ELECTRIC', difficulty: 2, q: 'What traditional Korean mixed rice bowl topped with a fried egg is this?', options: ['Bibimbap', 'Ramen', 'Paella', 'Sushi'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#ef4444' }, grid: ["................","....bbbbbbbb....","..bbtttlltttbb..",".bttttllllttttb.",".btttllsslltttb.","bbbbbbbbbbbbbbbb","bppppppppppppppb",".bppppppppppppb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 456. Poutine
  { type: 'ICE', difficulty: 2, q: 'What traditional Canadian dish of fries, cheese curds, and gravy is this?', options: ['Poutine', 'Nachos', 'Ramen', 'Salad'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#78350f', l: '#f8fafc', b: '#0f172a', s: '#dc2626', t: '#92400e' }, grid: ["................","....bbbbbbbb....","..bbpplddllpbb..",".bppddllppddppb.","bbbbbbbbbbbbbbbb","bssssssssssssssb",".bssssssssssssb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................","................"] } },
  // 457. Ceviche
  { type: 'WATER', difficulty: 2, q: 'What traditional Peruvian citrus-cured fish dish is this?', options: ['Ceviche', 'Sushi', 'Paella', 'Taco'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#fb7185', b: '#0f172a', s: '#22c55e', t: '#9333ea' }, grid: ["................","...bbbbbbbbbb...","..bplltsstllpb..",".bpllltsstlllpb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................","................","................","................"] } },
  // 458. Animal Cell
  { type: 'GRASS', difficulty: 2, q: 'What basic unit of life with a nucleus and flexible membrane is this?', options: ['Animal Cell', 'Plant Cell', 'Atom', 'Virus'], answer: 0,
    pixelArt: { palette: { p: '#fbcfe8', d: '#ec4899', l: '#9333ea', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbddddddddbb..",".bddppppppppddb.","bdppppblllbpppdb","bdpppbllllbpppdb","bdpppbllllbptpdb","bdppsppbbbppppdb",".bddppppppppddb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 459. Plant Cell
  { type: 'GRASS', difficulty: 2, q: 'What rigid-walled cell with green chloroplasts and a large vacuole is this?', options: ['Plant Cell', 'Animal Cell', 'Red Blood Cell', 'Neuron'], answer: 0,
    pixelArt: { palette: { p: '#86efac', d: '#15803d', l: '#38bdf8', b: '#0f172a', s: '#9333ea', t: '#16a34a' }, grid: ["..bbbbbbbbbbbb..","..bdddddddddddb.","..bdptpppppdtdb.","..bdppllllppddb.","..bdppllllpssdb.","..bdppllllpssdb.","..bdptppppppddb.","..bdddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................"] } },
  // 460. Red Blood Cell
  { type: 'FIGHTING', difficulty: 2, q: 'What oxygen-carrying disc-shaped blood cell is this?', options: ['Red Blood Cell', 'White Blood Cell', 'Plant Cell', 'Neuron'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#b91c1c', t: '#ffffff' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppddddddddppb.","bpppddddddddpppb","bpppddddddddpppb",".bppddddddddppb.","..bbppppppppbb..","....bbbbbbbb....","................","................","................","................","................","................","................"] } },
  // 461. Neuron
  { type: 'PSYCHIC', difficulty: 2, q: 'What nerve cell transmits electrical signals in the brain?', options: ['Neuron', 'Red Blood Cell', 'Plant Cell', 'Muscle Fiber'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#facc15', b: '#0f172a', s: '#e0f2fe', t: '#ffffff' }, grid: ["..b...b.........","...bp.pb........","..bpppppb.......","..bpplppb.......","...bppppbbbbbbb.","..b...b....p..p.","...........b..b.","................","................","................","................","................","................","................","................","................"] } },
  // 462. Muscle Tissue
  { type: 'FIGHTING', difficulty: 2, q: 'What striated biological tissue contracts to move bones?', options: ['Muscle Tissue', 'Plant Tissue', 'Bone Tissue', 'Fat Tissue'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#4c1d95', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..","..bplpdplpdplpb.","..bplpsplpdplpb.","..bbbbbbbbbbbb..","..bplpdplpsplpb.","..bplpdplpdplpb.","..bbbbbbbbbbbb..","................","................","................","................","................","................","................","................"] } },
  // 463. Xylem Tissue
  { type: 'GRASS', difficulty: 2, q: 'What vascular plant tissue transports water upward from roots?', options: ['Xylem Tissue', 'Muscle Tissue', 'Nerve Tissue', 'Skin Tissue'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#15803d', l: '#bae6fd', b: '#0f172a', s: '#22c55e', t: '#ffffff' }, grid: ["...bbbb..bbbb...","...bdsb..bdsb...","...bdpb..bdpb...","...bdlb..bdlb...","...bdpb..bdpb...","...bdlb..bdlb...","...bdpb..bdpb...","...bdlb..bdlb...","...bdpb..bdpb...","...bbbb..bbbb...","................","................","................","................","................","................"] } },
  // 464. United Kingdom
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['United Kingdom', 'Australia', 'New Zealand', 'Iceland'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpplppddpplppb.",".bpplppddpplppb.",".blllllddlllllb.",".bddddddddddddb.",".bddddddddddddb.",".blllllddlllllb.",".bpplppddpplppb.",".bpplppddpplppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 465. South Korea
  { type: 'PSYCHIC', difficulty: 2, q: 'Which country flag is this?', options: ['South Korea', 'Japan', 'Taiwan', 'Thailand'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#1d4ed8', b: '#0f172a', s: '#1e293b', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpspppppplpspb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppllllppppb.",".bpppppllpppppb.",".bpspppppplpspb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 466. Australia
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Australia', 'New Zealand', 'United Kingdom', 'Fiji'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdldldpppppppb.",".blllllpppppppb.",".bdldldpppppppb.",".bdldldpppppppb.",".bppppppppppppb.",".bppppppppspppb.",".bppppppppspppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 467. New Zealand
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['New Zealand', 'Australia', 'United Kingdom', 'Samoa'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ef4444', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdldldpppppppb.",".blllllpppppppb.",".bdldldpppppppb.",".bdldldpppppppb.",".bppppppppppppb.",".bppppppppspppb.",".bppppppppspppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 468. South Africa
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['South Africa', 'Kenya', 'Tanzania', 'Jamaica'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#1e293b', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bsslpppppppppb.",".bssslppppppppb.",".bssslltttttttb.",".bttttttttttttb.",".bttttttttttttb.",".bssslltttttttb.",".bssslddddddddb.",".bssldddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 469. Turkey
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Turkey', 'Tunisia', 'Pakistan', 'Morocco'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppddppppppb.",".bpppdppppppppb.",".bpppdppspppppb.",".bpppdppspppppb.",".bpppdppppppppb.",".bppppddppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 470. Pakistan
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Pakistan', 'Turkey', 'Saudi Arabia', 'Bangladesh'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#ffffff', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddpppppppppb.",".bdddppplllpppb.",".bdddpplpplpppb.",".bdddpplpplpppb.",".bdddpplpplpppb.",".bdddpplpplpppb.",".bdddppplllpppb.",".bdddpppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 471. Saudi Arabia
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Saudi Arabia', 'Pakistan', 'Nigeria', 'Brazil'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 472. Israel
  { type: 'PSYCHIC', difficulty: 2, q: 'Which country flag is this?', options: ['Israel', 'Greece', 'Argentina', 'Finland'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#1d4ed8', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bppppddppppppb.",".bppppddppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 473. Singapore
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Singapore', 'Indonesia', 'Poland', 'Malaysia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppllppppppppb.",".bppllppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 474. Malaysia
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Malaysia', 'United States', 'Thailand', 'Philippines'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddddpppppppb.",".bdddddlllllllb.",".bdddddpppppppb.",".bdddddlllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bppppppppppppb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 475. Taiwan
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Taiwan', 'Chile', 'Samoa', 'China'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddddpppppppb.",".bddlddpppppppb.",".bddlddpppppppb.",".bdddddpppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 476. Hong Kong
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Hong Kong', 'China', 'Vietnam', 'Turkey'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 477. Jamaica
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Jamaica', 'South Africa', 'Brazil', 'Bahamas'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#facc15', l: '#1e293b', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpddpppppppddb.",".bppddpppppddpb.",".bpppddpppddppb.",".bppppddpddpppb.",".bpppppdddppppb.",".bpppppdddppppb.",".bppppddpddpppb.",".bpppddpppddppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 478. Cuba
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Cuba', 'Puerto Rico', 'Chile', 'Czechia'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".blpppppppppppb.",".bllppppppppppb.",".blllpppppppppb.",".bllllppppppppb.",".bllllddddddddb.",".bllldddddddddb.",".bllddddddddddb.",".bldddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 479. Kenya
  { type: 'FIGHTING', difficulty: 2, q: 'Which country flag is this?', options: ['Kenya', 'South Africa', 'Uganda', 'Ghana'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#dc2626', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 480. Ghana
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Ghana', 'Bolivia', 'Ethiopia', 'Senegal'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#16a34a', b: '#0f172a', s: '#1e293b', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 481. Ethiopia
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Ethiopia', 'Ghana', 'Bolivia', 'Cameroon'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#2563eb', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 482. Morocco
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Morocco', 'Turkey', 'Vietnam', 'China'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#16a34a', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 483. Algeria
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Algeria', 'Pakistan', 'Nigeria', 'Turkey'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppddddddb.",".bppppppddddddb.",".bppppppddddddb.",".bppppplldddddb.",".bppppplldddddb.",".bppppppddddddb.",".bppppppddddddb.",".bppppppddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 484. Tunisia
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Tunisia', 'Turkey', 'Japan', 'Switzerland'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 485. Senegal
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Senegal', 'Mali', 'Cameroon', 'Guinea'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#16a34a', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 486. Cameroon
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Cameroon', 'Senegal', 'Ghana', 'Mali'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#dc2626', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 487. Ivory Coast
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Ivory Coast', 'Ireland', 'Italy', 'India'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 488. Madagascar
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Madagascar', 'Poland', 'Indonesia', 'Italy'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bddddppppppppb.",".bddddppppppppb.",".bddddppppppppb.",".bddddppppppppb.",".bddddllllllllb.",".bddddllllllllb.",".bddddllllllllb.",".bddddllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 489. Croatia
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Croatia', 'Netherlands', 'Russia', 'Serbia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#ef4444', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 490. Serbia
  { type: 'ROCK', difficulty: 2, q: 'Which country flag is this?', options: ['Serbia', 'Russia', 'Slovakia', 'Netherlands'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 491. Slovakia
  { type: 'ICE', difficulty: 2, q: 'Which country flag is this?', options: ['Slovakia', 'Russia', 'Slovenia', 'Czechia'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#1d4ed8', l: '#dc2626', b: '#0f172a', s: '#dc2626', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 492. Slovenia
  { type: 'ICE', difficulty: 2, q: 'Which country flag is this?', options: ['Slovenia', 'Russia', 'Slovakia', 'Croatia'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#2563eb', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 493. Latvia
  { type: 'DARK', difficulty: 2, q: 'Which country flag is this?', options: ['Latvia', 'Austria', 'Poland', 'Denmark'], answer: 0,
    pixelArt: { palette: { p: '#7f1d1d', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 494. Scotland
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Scotland', 'England', 'Iceland', 'Greece'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpddpppppppddb.",".bppddpppppddpb.",".bpppddpppddppb.",".bppppddpddpppb.",".bpppppdddppppb.",".bpppppdddppppb.",".bppppddpddpppb.",".bpppddpppddppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 495. Wales
  { type: 'DRAGON', difficulty: 2, q: 'Which country flag is this?', options: ['Wales', 'England', 'Ireland', 'Bulgaria'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#16a34a', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppllllppppb.",".bppppllllppppb.",".bddddllllddddb.",".bddddllllddddb.",".bddddddddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 496. Cambodia
  { type: 'ROCK', difficulty: 2, q: 'Which country flag is this?', options: ['Cambodia', 'Thailand', 'Laos', 'Vietnam'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddllllldddb.",".bddddllllldddb.",".bddddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 497. Laos
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Laos', 'Thailand', 'Cambodia', 'Japan'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddllllldddb.",".bddddllllldddb.",".bddddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 498. Myanmar
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Myanmar', 'Lithuania', 'Ghana', 'Vietnam'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#16a34a', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 499. Nepal
  { type: 'ROCK', difficulty: 2, q: 'Which country flag is this?', options: ['Nepal', 'India', 'Bhutan', 'Bangladesh'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppplllllllllb.",".bppppllllllllb.",".bppppplllllllb.",".bppppppllllllb.",".bppppppllllllb.",".bppppppplllllb.",".bppppppppllllb.",".bppppppppplllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 500. Sri Lanka
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Sri Lanka', 'India', 'Spain', 'Portugal'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#7f1d1d', l: '#1d4ed8', b: '#0f172a', s: '#f97316', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bttssddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 501. Mongolia
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Mongolia', 'Russia', 'China', 'Kazakhstan'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#2563eb', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 502. Kazakhstan
  { type: 'FLYING', difficulty: 2, q: 'Which country flag is this?', options: ['Kazakhstan', 'Ukraine', 'Palau', 'Sweden'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#facc15', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 503. Iran
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Iran', 'Hungary', 'Italy', 'Mexico'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#dc2626', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 504. Iraq
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Iraq', 'Egypt', 'Yemen', 'Jordan'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1e293b', b: '#0f172a', s: '#16a34a', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 505. United Arab Emirates
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['United Arab Emirates', 'Jordan', 'Kuwait', 'Egypt'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#1e293b', b: '#0f172a', s: '#dc2626', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bssspppppppppb.",".bssspppppppppb.",".bssspppppppppb.",".bsssdddddddddb.",".bsssdddddddddb.",".bssslllllllllb.",".bssslllllllllb.",".bssslllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 506. Jordan
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Jordan', 'United Arab Emirates', 'Egypt', 'Iraq'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#ffffff', l: '#16a34a', b: '#0f172a', s: '#dc2626', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bspppppppppppb.",".bssppppppppppb.",".bssspppppppppb.",".bssssddddddddb.",".bssssddddddddb.",".bssslllllllllb.",".bssllllllllllb.",".bslllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 507. Lebanon
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Lebanon', 'Austria', 'Canada', 'Peru'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#16a34a', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddssddddddb.",".bddddssddddddb.",".bddddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 508. Venezuela
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Venezuela', 'Colombia', 'Ecuador', 'Romania'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#1d4ed8', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 509. Ecuador
  { type: 'ELECTRIC', difficulty: 2, q: 'Which country flag is this?', options: ['Ecuador', 'Colombia', 'Venezuela', 'Spain'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#1d4ed8', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 510. Uruguay
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Uruguay', 'Argentina', 'Greece', 'United States'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#ffffff', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddddpppppppb.",".bddlddpppppppb.",".bddlddpppppppb.",".bdddddpppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 511. Paraguay
  { type: 'NORMAL', difficulty: 2, q: 'Which country flag is this?', options: ['Paraguay', 'Netherlands', 'Croatia', 'France'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 512. Costa Rica
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Costa Rica', 'Thailand', 'France', 'Netherlands'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bddddddddddddb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 513. Panama
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Panama', 'Chile', 'Dominican Republic', 'Cuba'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppddddddb.",".bppppppddddddb.",".bppppppddddddb.",".bppppppddddddb.",".bllllllppppppb.",".bllllllppppppb.",".bllllllppppppb.",".bllllllppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 514. Period (.)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Period (.)', 'Comma (,)', 'Colon (:)', 'Hyphen (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","................","................","................",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bddddb.....",".....bbbbbb.....","................"] } },
  // 515. Comma (,)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Comma (,)', 'Period (.)', 'Apostrophe (\')', 'Semicolon (;)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","......bbbbbb....","......bppppb....","......bppppb....","......bppppb....","......bbbppb....",".......bppb.....","......bppb......",".....bppb.......",".....bbb........","................"] } },
  // 516. Colon (:)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Colon (:)', 'Semicolon (;)', 'Period (.)', 'Equals (=)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......bbbb......","......bppb......","......bppb......","......bbbb......","................","................","................","......bbbb......","......bppb......","......bppb......","......bbbb......","................","................","................"] } },
  // 517. Semicolon (;)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Semicolon (;)', 'Colon (:)', 'Comma (,)', 'Exclamation (!)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbb......","......bppb......","......bppb......","......bbbb......","................","................","......bbbb......","......bppb......","......bppb......",".......bppb.....","......bppb......",".....bppb.......",".....bbb........","................","................"] } },
  // 518. Apostrophe (')
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Apostrophe (\')', 'Comma (,)', 'Period (.)', 'Hyphen (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbb......","......bppb......","......bppb......","......bppb......",".....bppb.......",".....bbb........","................","................","................","................","................","................","................","................","................"] } },
  // 519. Quotation Marks ("")
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Quotation Marks ("")', 'Apostrophe (\')', 'Parentheses (())', 'Colon (:)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","...bbbb..bbbb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","..bppb..bppb....","..bbb...bbb.....","................","................","................","................","................","................","................","................","................"] } },
  // 520. Hyphen (-)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Hyphen (-)', 'Underscore (_)', 'Equals (=)', 'Slash (/)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","...bbbbbbbbbb...","...bppppppppb...","...bddddddddb...","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 521. Parentheses ( )
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Parentheses ( )', 'Square Brackets [ ]', 'Curly Braces { }', 'Quotation Marks'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....bbb..bbb....","...bppb..bppb...","..bppb....bppb..",".bppb......bppb.",".bppb......bppb.",".bppb......bppb.",".bppb......bppb.",".bppb......bppb.",".bppb......bppb.","..bppb....bppb..","...bppb..bppb...","....bbb..bbb....","................","................","................"] } },
  // 522. Square Brackets [ ]
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Square Brackets [ ]', 'Parentheses ( )', 'Curly Braces { }', 'Quotes ""'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..bbbbb..bbbbb..","..bpppb..bpppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bpppb..bpppb..","..bbbbb..bbbbb..","................","................","................"] } },
  // 523. Curly Braces { }
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Curly Braces { }', 'Square Brackets [ ]', 'Parentheses ( )', 'Angle Brackets'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","...bbbb..bbbb...","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..",".bppb......bppb.",".bppb......bppb.","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","...bbbb..bbbb...","................","................","................","................"] } },
  // 524. Forward Slash (/)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Forward Slash (/)', 'Backslash (\\)', 'Hyphen (-)', 'Exclamation (!)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","...........bbb..","..........bppb..",".........bppb...","........bppb....",".......bppb.....","......bppb......",".....bppb.......","....bppb........","...bppb.........","..bppb..........","..bbb...........","................","................","................","................"] } },
  // 525. Backslash (\)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Backslash (\\)', 'Forward Slash (/)', 'Hyphen (-)', 'Colon (:)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..bbb...........","..bppb..........","...bppb.........","....bppb........",".....bppb.......","......bppb......",".......bppb.....","........bppb....",".........bppb...","..........bppb..","...........bbb..","................","................","................","................"] } },
  // 526. Ellipsis (...)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Ellipsis (...)', 'Colon (:)', 'Period (.)', 'Hyphen (-)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","................","................","................",".bbbb.bbbb.bbbb.",".bppb.bppb.bppb.",".bppb.bppb.bppb.",".bbbb.bbbb.bbbb.","................","................","................"] } },
  // 527. Ampersand (&)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Ampersand (&)', 'At Sign (@)', 'Hashtag (#)', 'Percent (%)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....bbbbbb......","...bppppppb.....","...bppb.bppb....","....bpppppb.....","...bppppbb......","..bppb.bppb..bb.","..bppb..bppb.bpb","..bppb...bppbpb.","..bpppppppbppb..","...bbbbbbb.bppb.","...........bbb..","................","................","................","................"] } },
  // 528. At Sign (@)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['At Sign (@)', 'Ampersand (&)', 'Hashtag (#)', 'Copyright (©)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","...bbbbbbbbbb...","..bppppppppppb..",".bppb......bppb.",".bppb.bbbb.bppb.",".bppb.bppb.bppb.",".bppb.bppb.bppb.",".bppb.bbbb.bppb.",".bppb..bbbbppb..",".bppb...........","..bppppppppppb..","...bbbbbbbbbb...","................","................","................","................"] } },
  // 529. Hashtag (#)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Hashtag (#)', 'At Sign (@)', 'Ampersand (&)', 'Plus (+)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....bb....bb....","....bpb...bpb...","..bbbbbbbbbbbb..","..bppppppppppb..","..bbbbbbbbbbbb..","...bpb...bpb....","...bpb...bpb....",".bbbbbbbbbbbb...",".bppppppppppb...",".bbbbbbbbbbbb...","..bpb...bpb.....","..bb....bb......","................","................","................"] } },
  // 530. Asterisk (*)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Asterisk (*)', 'Plus (+)', 'Hashtag (#)', 'Period (.)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbb......","..bb..bppb..bb..","..bppbppppbppb..","...bppppppppb...","....bppppppb....","...bppppppppb...","..bppbppppbppb..","..bb..bppb..bb..","......bbbb......","................","................","................","................","................","................"] } },
  // 531. Underscore (_)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Underscore (_)', 'Hyphen (-)', 'Equals (=)', 'Period (.)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","................","................","................","................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................"] } },
  // 532. Tilde (~)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Tilde (~)', 'Hyphen (-)', 'Equals (=)', 'Slash (/)'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","................","................","..bbbb..........",".bppppbb.....bb.",".bppb..bppb.bppb",".bbb....bpppppb.",".........bbbbb..","................","................","................","................","................","................"] } },
  // 533. Dollar Sign ($)
  { type: 'PSYCHIC', difficulty: 1, q: 'What punctuation mark is this?', options: ['Dollar Sign ($)', 'Ampersand (&)', 'Percent (%)', 'Hashtag (#)'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbb......","...bbbbppbbbb...","..bppppppppppb..","..bppb.bppb.....","..bppppppppb....","...bbbbppppppb..",".......bppb.bpb.","..bbbbpppppppb..","..bppppppppppb..","...bbbbppbbbb...","......bbbb......","................","................","................","................"] } },
  // 534. Apple
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Apple', 'Samsung', 'Microsoft', 'Google'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#22c55e', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppplppppb.",".bppppplppppppb.",".bpppddddddpppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddppppb.",".bppddddddppppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bpppddddddpppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 535. Google
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Google', 'Microsoft', 'Apple', 'Amazon'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#2563eb', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppplllllppppb.",".bppllpppllpppb.",".bppspppppppppb.",".bppspppppppppb.",".bpstpppddddppb.",".bpstpppddddppb.",".bppttpppppddpb.",".bppttpppppddpb.",".bppptttttddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 536. Microsoft
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Microsoft', 'Google', 'Apple', 'IBM'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#ef4444', l: '#22c55e', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddpddddpb.",".bppddddpddddpb.",".bppddddpddddpb.",".bppppppppppppb.",".bppllllpsssspb.",".bppllllpsssspb.",".bppllllpsssspb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 537. Amazon
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Amazon', 'eBay', 'FedEx', 'UPS'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#f97316', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpppllllllpppb.",".bppllppppllppb.",".bppllppppllppb.",".bppllppppllppb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 538. Nike
  { type: 'FIGHTING', difficulty: 2, q: 'Which brand logo is this?', options: ['Nike', 'Adidas', 'Puma', 'Reebok'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#ffffff', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppdddpb.",".bppppppddddppb.",".bppddppddddppb.",".bppdddddddpppb.",".bpppddddpppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 539. Adidas
  { type: 'FIGHTING', difficulty: 2, q: 'Which brand logo is this?', options: ['Adidas', 'Nike', 'Puma', 'Under Armour'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#0f172a', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppddppb.",".bppppppppddppb.",".bpppppddpddppb.",".bpppppddpddppb.",".bppddpddpddppb.",".bppddpddpddppb.",".bppddpddpddppb.",".bppddpddpddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 540. McDonald's
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['McDonald\'s', 'Burger King', 'KFC', 'Subway'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppdddppdddppb.",".bpddpddpddpdpb.",".bpddpddpddpdpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 541. Starbucks
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['Starbucks', 'Dunkin\'', 'Costa Coffee', 'Tim Hortons'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#ffffff', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppddddddpppb.",".bppddppppddppb.",".bpddppllppddpb.",".bpddppllppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppddppppddppb.",".bpppddddddpppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 542. Coca-Cola
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Coca-Cola', 'Pepsi', 'Sprite', 'Fanta'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddddb.",".bpddddpppppppb.",".bpddddpppppppb.",".bpddddpppppppb.",".bpddddpppppppb.",".bppddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 543. Pepsi
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['Pepsi', 'Coca-Cola', 'Sprite', 'Red Bull'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bppllllllllppb.",".bppllllllllppb.",".bpppllllllpppb.",".bpppllllllpppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 544. Netflix
  { type: 'DARK', difficulty: 2, q: 'Which brand logo is this?', options: ['Netflix', 'YouTube', 'Disney+', 'Hulu'], answer: 0,
    pixelArt: { palette: { p: '#0f172a', d: '#dc2626', l: '#991b1b', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppddppppddppb.",".bppddppppddppb.",".bppdddpppddppb.",".bppdddpppddppb.",".bppddpddpddppb.",".bppddpddpddppb.",".bppddpppdddppb.",".bppddpppdddppb.",".bppddppppddppb.",".bppddppppddppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 545. YouTube
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['YouTube', 'Netflix', 'Twitch', 'TikTok'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppddppppppb.",".bppppddddppppb.",".bppppddddddppb.",".bppppddddddppb.",".bppppddddddppb.",".bppppddddddppb.",".bppppddddppppb.",".bppppddppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 546. Spotify
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['Spotify', 'Apple Music', 'SoundCloud', 'YouTube'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#0f172a', l: '#22c55e', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppppddddppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 547. Tesla
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Tesla', 'BMW', 'Mercedes', 'Toyota'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 548. BMW
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['BMW', 'Mercedes', 'Audi', 'Volkswagen'], answer: 0,
    pixelArt: { palette: { p: '#0f172a', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddllllppb.",".bppddddllllppb.",".bppddddllllppb.",".bppddddllllppb.",".bppllllddddppb.",".bppllllddddppb.",".bppllllddddppb.",".bppllllddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 549. Mercedes-Benz
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Mercedes-Benz', 'BMW', 'Audi', 'Toyota'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#e2e8f0', l: '#94a3b8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bpppddppddpppb.",".bppddppppddppb.",".bppddppppddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 550. Audi
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Audi', 'BMW', 'Toyota', 'Honda'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpddddddddddpb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bpddddddddddpb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 551. Toyota
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Toyota', 'Honda', 'Nissan', 'Ford'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#94a3b8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 552. Honda
  { type: 'STEEL', difficulty: 2, q: 'Which brand logo is this?', options: ['Honda', 'Toyota', 'Hyundai', 'Ford'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddppppddppb.",".bppddppppddppb.",".bppddppppddppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddppppddppb.",".bppddppppddppb.",".bppddppppddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 553. Ford
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['Ford', 'Chevrolet', 'Toyota', 'BMW'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#93c5fd', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpddddddddddpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpdpddddddpdpb.",".bpdpddddddpdpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpddddddddddpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bbbbbbbbbbbbbb.","................"] } },
  // 554. Ferrari
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Ferrari', 'Lamborghini', 'Porsche', 'Tesla'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#0f172a', l: '#dc2626', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bllllllllllllb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppddppddpppb.",".bpppddppddpppb.",".bpppddppddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 555. PlayStation
  { type: 'PSYCHIC', difficulty: 2, q: 'Which brand logo is this?', options: ['PlayStation', 'Xbox', 'Nintendo', 'Sega'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddppddppb.",".bppppddppddppb.",".bppppddddppppb.",".bppppppppppppb.",".bppddddddddddb.",".bppddddddddddb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 556. Xbox
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['Xbox', 'PlayStation', 'Nintendo', 'Steam'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#86efac', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddppppddppb.",".bpppddppddpppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppddppddpppb.",".bppddppppddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 557. Nintendo
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Nintendo', 'PlayStation', 'Xbox', 'Sega'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#fca5a5', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bpddppppppddpb.",".bpdppddddppdpb.",".bpdppddddppdpb.",".bpdppddddppdpb.",".bpdppddddppdpb.",".bpddppppppddpb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 558. LEGO
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['LEGO', 'Playmobil', 'Mattel', 'Hasbro'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bllllllllllllb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................"] } },
  // 559. IKEA
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['IKEA', 'Target', 'Walmart', 'Costco'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bppddddddddppb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 560. Target
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Target', 'Walmart', 'IKEA', 'Kmart'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#fca5a5', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppddddddddppb.",".bpddppppppddpb.",".bpddppppppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppppppddpb.",".bpddppppppddpb.",".bppddddddddppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 561. Walmart
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Walmart', 'Target', 'Amazon', 'Costco'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppddppppddppb.",".bpppddppddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppddppddpppb.",".bppddppppddppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 562. Samsung
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['Samsung', 'Apple', 'Sony', 'LG'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#ffffff', l: '#93c5fd', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bppddppppppppb.",".bppddppppppppb.",".bppddddddddppb.",".bppppppppddppb.",".bppppppppddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 563. Sony
  { type: 'DARK', difficulty: 2, q: 'Which brand logo is this?', options: ['Sony', 'Samsung', 'LG', 'Panasonic'], answer: 0,
    pixelArt: { palette: { p: '#0f172a', d: '#ffffff', l: '#94a3b8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bppddppppppppb.",".bppddppppppppb.",".bppddddddddppb.",".bppppppppddppb.",".bppppppppddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 564. Intel
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Intel', 'AMD', 'NVIDIA', 'IBM'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#ffffff', l: '#bae6fd', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 565. NVIDIA
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['NVIDIA', 'AMD', 'Intel', 'ASUS'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#0f172a', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bpddppppppddpb.",".bppppppppppppb.",".bpddpddddpddpb.",".bpddpddddpddpb.",".bppppppppppppb.",".bpddppppppddpb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 566. Instagram
  { type: 'FAIRY', difficulty: 2, q: 'Which brand logo is this?', options: ['Instagram', 'TikTok', 'Snapchat', 'Facebook'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#ffffff', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bpdppppppppdpb.",".bpddddddddddpb.",".bpdppppppppdpb.",".bpdppppppdddpb.",".bpdppppppppdpb.",".bpdpppddpppdpb.",".bpdpppddpppdpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpddddddddddpb.",".bpdppppppppdpb.",".bbbbbbbbbbbbbb.","................"] } },
  // 567. Facebook
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['Facebook', 'Instagram', 'LinkedIn', 'X / Twitter'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#ffffff', l: '#93c5fd', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppdddddppb.",".bpppppdddddppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 568. WhatsApp
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['WhatsApp', 'Telegram', 'WeChat', 'LINE'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#ffffff', l: '#dcfce7', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bpddppppppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppppppddpb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 569. TikTok
  { type: 'DARK', difficulty: 2, q: 'Which brand logo is this?', options: ['TikTok', 'YouTube', 'Instagram', 'Snapchat'], answer: 0,
    pixelArt: { palette: { p: '#0f172a', d: '#ffffff', l: '#ec4899', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppddllppb.",".bppppppddllppb.",".bppppppddppppb.",".bppppppddppppb.",".bppppppddppppb.",".bppppppddppppb.",".bpppdddddppppb.",".bpppdddddppppb.",".bpppdddddppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 570. Snapchat
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Snapchat', 'WhatsApp', 'Instagram', 'Discord'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ffffff', l: '#0f172a', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 571. Discord
  { type: 'PSYCHIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Discord', 'Slack', 'Twitch', 'Skype'], answer: 0,
    pixelArt: { palette: { p: '#6366f1', d: '#ffffff', l: '#c7d2fe', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppddddddddppb.",".bppddddddddppb.",".bpddpddddpddpb.",".bpddpddddpddpb.",".bpddpddddpddpb.",".bpddpddddpddpb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 572. Twitch
  { type: 'PSYCHIC', difficulty: 2, q: 'Which brand logo is this?', options: ['Twitch', 'YouTube', 'Discord', 'Kick'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#ffffff', l: '#e9d5ff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpddddddddddpb.",".bpddppppppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppppppddpb.",".bpddppppppddpb.",".bpddddddddddpb.",".bpppddpppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 573. Mastercard
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Mastercard', 'Visa', 'PayPal', 'American Express'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#ef4444', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppdddsslllppb.",".bppdddsslllppb.",".bppdddsslllppb.",".bppdddsslllppb.",".bppdddsslllppb.",".bppdddsslllppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 574. Visa
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['Visa', 'Mastercard', 'PayPal', 'Stripe'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#1d4ed8', l: '#facc15', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bddddddddddddb.",".bddddddddddddb.",".bppppppppppppb.",".bppddppppddppb.",".bppddppppddppb.",".bppddppppddppb.",".bpppddppddpppb.",".bpppddppddpppb.",".bppppddddppppb.",".bppppppppppppb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................"] } },
  // 575. PayPal
  { type: 'WATER', difficulty: 2, q: 'Which brand logo is this?', options: ['PayPal', 'Visa', 'Mastercard', 'Venmo'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpppddddddpppb.",".bpppddppddpppb.",".bpppddppddpppb.",".bpppddddddpppb.",".bpppddpppppppb.",".bpppddpppppppb.",".bpppddpppppppb.",".bpppddpppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 576. FedEx
  { type: 'PSYCHIC', difficulty: 2, q: 'Which brand logo is this?', options: ['FedEx', 'UPS', 'DHL', 'Amazon'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#6b21a8', l: '#f97316', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpdddddlllllpb.",".bpdddddlllllpb.",".bpdddddlllllpb.",".bpdddddlllllpb.",".bpdddddlllllpb.",".bpdddddlllllpb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 577. DHL
  { type: 'ELECTRIC', difficulty: 2, q: 'Which brand logo is this?', options: ['DHL', 'FedEx', 'UPS', 'USPS'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#dc2626', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpddddddddddpb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 578. UPS
  { type: 'GROUND', difficulty: 2, q: 'Which brand logo is this?', options: ['UPS', 'FedEx', 'DHL', 'Amazon'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#facc15', l: '#fde047', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpddddddddddpb.",".bpddddddddddpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bpdppppppppdpb.",".bppdppppppdppb.",".bppdppppppdppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 579. Shell
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Shell', 'BP', 'Chevron', 'Exxon'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#dc2626', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppdppddppdppb.",".bppdppddppdppb.",".bppdppddppdppb.",".bppdppddppdppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 580. Rolex
  { type: 'GRASS', difficulty: 2, q: 'Which brand logo is this?', options: ['Rolex', 'Omega', 'Seiko', 'Casio'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#facc15', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 581. Chanel
  { type: 'DARK', difficulty: 2, q: 'Which brand logo is this?', options: ['Chanel', 'Gucci', 'Louis Vuitton', 'Prada'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppdddppdddppb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppdddppdddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 582. Disney
  { type: 'FAIRY', difficulty: 2, q: 'Which brand logo is this?', options: ['Disney', 'Pixar', 'Netflix', 'Warner Bros'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#facc15', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppddpppppb.",".bpppppddpppppb.",".bppppddddppppb.",".bppppddddppppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppddddddddppb.",".bppddddddddppb.",".bppddddddddppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 583. Red Bull
  { type: 'FIRE', difficulty: 2, q: 'Which brand logo is this?', options: ['Red Bull', 'Monster Energy', 'Pepsi', 'Gatorade'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#dc2626', l: '#1d4ed8', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppddddppppb.",".bppppddddppppb.",".bppppppppppppb.",".bpddddppppddpb.",".bpddddppppddpb.",".bpddddppppddpb.",".bppddppppddppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................"] } },
  // 584. Tornado
  { type: 'FLYING', difficulty: 1, q: 'What weather phenomenon is this?', options: ['Tornado', 'Rainbow', 'Fog', 'Snowflake'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#e2e8f0', b: '#0f172a', s: '#cbd5e1', t: '#38bdf8' }, grid: ["................",".bbbbbbbbbbbbbb.","bllllllllllllllb","bppppppppppppddb",".bbbbbbbbbbbbbb.","..bllllllllllb..","..bppppppppddb..","...bbbbbbbbbb...","....bllllllb....","....bppppddb....",".....bbbbbb.....","......bllb......","......bpdb......",".......bb.......","......bp........","................"] } },
  // 585. Hurricane / Cyclone
  { type: 'WATER', difficulty: 2, q: 'What rotating storm system is this?', options: ['Hurricane / Cyclone', 'Tornado', 'Blizzard', 'Fog'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#1e3a8a' }, grid: ["................",".....bbbbbb.....","...bbllllllbb...","..bllppppppbbb..",".bllppbbbbbb....",".bllpb.bbbbbbb..","bllpp.bllpppllb.","bllpp.blpbbpplb.","bllpp.blpbbpplb.",".bllppblppppplb.","..bbbbbb.bpllb..","....bbbbbbpplb..","..bbbppppppllb..","...bbllllllbb...",".....bbbbbb.....","................"] } },
  // 586. Hail
  { type: 'ICE', difficulty: 1, q: 'What icy precipitation is falling from this cloud?', options: ['Hail', 'Rain', 'Heatwave', 'Fog'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#bae6fd', t: '#38bdf8' }, grid: ["................",".....bbbbbb.....","...bbllllllbb...","..bllppppppddb..",".bppppppppppddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","..bb...bb...bb..",".bllb.bllb.bllb.","..bb...bb...bb..","................","....bb....bb....","...bllb..bllb...","....bb....bb....","................"] } },
  // 587. Fog / Mist
  { type: 'GHOST', difficulty: 1, q: 'What low-visibility weather condition is this?', options: ['Fog / Mist', 'Tornado', 'Lightning', 'Hail'], answer: 0,
    pixelArt: { palette: { p: '#cbd5e1', d: '#94a3b8', l: '#f8fafc', b: '#0f172a', s: '#64748b', t: '#e2e8f0' }, grid: ["................","................","..llllllllllll..","..pppppppppppp..","................",".llllllllllllll.",".dddddddddddddd.","................","...llllllllll...","...pppppppppp...","................",".llllllllllllll.",".dddddddddddddd.","................","................","................"] } },
  // 588. Wind / Gust
  { type: 'FLYING', difficulty: 1, q: 'What weather element is shown here?', options: ['Wind / Gust', 'Rain', 'Snow', 'Heatwave'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#bae6fd', t: '#ffffff' }, grid: ["................","................",".........bbbb...","........bllllb..","..bbbbbbbppppb..","..bllllllllbb...","..bbbbbbbbbb....",".............bb.",".bbbbbbbbbb.bllb",".bllllllllllbppb",".bbbbbbbbbbbbbb.",".......bbbb.....","..bbbbbbpppb....","..bllllllbb.....","..bbbbbbbb......","................"] } },
  // 589. Partly Cloudy
  { type: 'ELECTRIC', difficulty: 1, q: 'What sky condition is shown here?', options: ['Partly Cloudy', 'Blizzard', 'Tornado', 'Night'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#f97316', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#fef08a' }, grid: [".....d..........","..d..d..d.......","...bbbbb........","..bpppppbb......",".bptttppppb.....",".bppppbbbbbb....",".bpppblsssslb...","..bbblsssssslb..","..blllllllllllb.",".blllllllllllllb",".bllllllllllsslb","..bsssssssssssb.","...bbbbbbbbbbb..","................","................","................"] } },
  // 590. Blizzard
  { type: 'ICE', difficulty: 2, q: 'What severe winter storm combines heavy snow and wind?', options: ['Blizzard', 'Heatwave', 'Rainbow', 'Drought'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#ffffff', b: '#0f172a', s: '#bae6fd', t: '#64748b' }, grid: ["................","....bbbbbbbb....","..bbllllllllbb..",".bllssssssssddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","..l..ss...l..ss.",".l..ss...l..ss..","..l..ss...l..ss.",".l..ss...l..ss..","..l..ss...l..ss.",".l..ss...l..ss..","................","................","................","................"] } },
  // 591. Heatwave
  { type: 'FIRE', difficulty: 2, q: 'What extreme hot weather condition is this?', options: ['Heatwave', 'Blizzard', 'Fog', 'Hail'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#fef08a' }, grid: ["......bbbb......","....bbllllbb....","...bllttttllb...","...bllttttllb...","....bbllllbb....","......bbbb......","................","..p....s....p...",".p....s....p....","..p....s....p...","...p....s....p..","..p....s....p...",".p....s....p....","..p....s....p...","................","................"] } },
  // 592. Sunflower
  { type: 'GRASS', difficulty: 1, q: 'What flower is this?', options: ['Sunflower', 'Rose', 'Tulip', 'Daisy'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#78350f', l: '#fef08a', b: '#0f172a', s: '#22c55e', t: '#451a03' }, grid: [".....pp..pp.....","...ppplllppp....","..pplbddddblpp..",".pppbddttddbppl.",".pppbdtddtdbppp.","..ppbddddddbppl.","...ppplllppp....",".....ppbbpp.....",".......bsb......","....bb.bsb.bb...","...bssbbsbbssb..","....bbbbsbbbb...",".......bsb......",".......bsb......",".......bbb......","................"] } },
  // 593. Rose
  { type: 'FAIRY', difficulty: 1, q: 'What flower is this?', options: ['Rose', 'Sunflower', 'Lavender', 'Daisy'], answer: 0,
    pixelArt: { palette: { p: '#e11d48', d: '#9f1239', l: '#fda4af', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".....bbbbbb.....","....bplppdpb....","...bplbppbppb...","...bppbllppdb...","...bpppddppdb...","....bppppddb....",".....bddddb.....","......bssb......",".......bsb......","....bb.bsb.bb...","...bssbbsbbssb..","....bbbbsbbbb...",".......bsb......",".......bsb......",".......bbb......","................"] } },
  // 594. Tulip
  { type: 'FAIRY', difficulty: 1, q: 'What flower is this?', options: ['Tulip', 'Rose', 'Lotus', 'Sunflower'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#fecdd3', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["................","...bb..bb..bb...","..bppb.bppbppb..","..bplpbppbpddb..","..bplppppppddb..","..bppppppppddb..","...bppppppddb...","....bbddddbb....",".......bsb......","....bb.bsb.bb...","...bssbbsbbssb..","....bbbbsbbbb...",".......bsb......",".......bsb......",".......bbb......","................"] } },
  // 595. Cherry Blossom (Sakura)
  { type: 'FAIRY', difficulty: 1, q: 'What pink spring blossom is this?', options: ['Cherry Blossom (Sakura)', 'Sunflower', 'Lavender', 'Poppy'], answer: 0,
    pixelArt: { palette: { p: '#fbcfe8', d: '#f472b6', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#db2777' }, grid: [".....bb..bb.....","....bppb.bppb...","..bbppppppppbb..",".bppppplllppppb.",".bpppplssslpppb.","..bpppplllpppb..","..bppppppppppb..","...bpppbbpppb...","...bppb..bppb...","....bb....bb....","................","................","................","................","................","................"] } },
  // 596. Lotus
  { type: 'WATER', difficulty: 2, q: 'What aquatic flower blooms on ponds?', options: ['Lotus', 'Cactus', 'Sunflower', 'Lavender'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: ["................",".......bb.......","......bppb......","...bb.bplb.bb...","..bppbbplbbppb..",".bplppbplbppddb.",".bppppppppppddb.","..bddddddddddb..",".bbssssssssssbb.","bssssssssssssssb",".bttttttttttttb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 597. Lavender
  { type: 'POISON', difficulty: 2, q: 'What fragrant purple flower spike is this?', options: ['Lavender', 'Rose', 'Sunflower', 'Daisy'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".......bb.......","......bplb......",".....bplpdb.....","......bppb......",".....bplpdb.....",".....bplpdb.....","......bppb......",".....bplpdb.....","......bssb......","......bsb.......","....bbbsbbb.....","...bssbsbssb....","......bsb.......","......bsb.......","......bbb.......","................"] } },
  // 598. Daisy
  { type: 'NORMAL', difficulty: 1, q: 'What white-petaled flower with a yellow center is this?', options: ['Daisy', 'Rose', 'Tulip', 'Lavender'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#cbd5e1', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#15803d' }, grid: [".....bbbbbb.....","....bppppppb....","..bbbppppppbbb..",".bppppbbbbppppb.",".bpppblsslbpppb.",".bpppblsslbpppb.","..bbbpbssbpbbb..","....bppppppb....",".....bbssbb.....",".......bsb......","....bb.bsb.bb...","...bssbbsbbssb..","....bbbbsbbbb...",".......bsb......",".......bbb......","................"] } },
  // 599. Hibiscus
  { type: 'FIRE', difficulty: 2, q: 'What tropical red flower is this?', options: ['Hibiscus', 'Daisy', 'Lavender', 'Tulip'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#fca5a5' }, grid: ["....bbb..bbb....","...bpppb.bppb...","..bppppbbppppb..",".bppppplllppppb.",".bpppplllllpppb.","..bpppplllppdb..","..bppppppppddb..","...bpppbbppdb...","....bbb..bbb....",".......bsb......",".....bbbsb......","....bssbsb......",".......bsb......",".......bbb......","................","................"] } },
  // 600. Poppy
  { type: 'FIRE', difficulty: 2, q: 'What bright red flower with a dark center is this?', options: ['Poppy', 'Sunflower', 'Lotus', 'Daisy'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#f87171', b: '#0f172a', s: '#22c55e', t: '#1e293b' }, grid: ["....bbbbbbbb....","...bplppppppb...","..bplppbbppppb..","..bpppbbbbppdb..","..bpppbbbbppdb..","..bppppbbppddb..","...bppppppddb...","....bbddddbb....",".......bsb......",".......bsb......",".....bbbsb......","....bssbsb......",".......bsb......",".......bbb......","................","................"] } },
  // 601. Orchid
  { type: 'PSYCHIC', difficulty: 2, q: 'What exotic symmetrical flower is this?', options: ['Orchid', 'Sunflower', 'Daisy', 'Poppy'], answer: 0,
    pixelArt: { palette: { p: '#d946ef', d: '#86198f', l: '#f5d0fe', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: [".....bbbbbb.....","....bplppdpb....","..bbbppppppbbb..",".bplppbssbppddb.",".bppppbppbppddb.","..bbbppppppbbb..","....bplppdpb....",".....bbttbb.....",".......btb......",".......btb......",".....bbbtb......","....bttbtb......",".......btb......",".......bbb......","................","................"] } },
  // 602. Qian (Heaven)
  { type: 'DRAGON', difficulty: 2, q: 'Which Ba Gua trigram represents Heaven?', options: ['Qian (Heaven)', 'Kun (Earth)', 'Kan (Water)', 'Li (Fire)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","................"] } },
  // 603. Kun (Earth)
  { type: 'GROUND', difficulty: 2, q: 'Which Ba Gua trigram represents Earth?', options: ['Kun (Earth)', 'Qian (Heaven)', 'Gen (Mountain)', 'Dui (Lake)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","................"] } },
  // 604. Zhen (Thunder)
  { type: 'ELECTRIC', difficulty: 2, q: 'Which Ba Gua trigram represents Thunder?', options: ['Zhen (Thunder)', 'Xun (Wind)', 'Kan (Water)', 'Li (Fire)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","................"] } },
  // 605. Xun (Wind)
  { type: 'FLYING', difficulty: 2, q: 'Which Ba Gua trigram represents Wind?', options: ['Xun (Wind)', 'Zhen (Thunder)', 'Dui (Lake)', 'Gen (Mountain)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","................"] } },
  // 606. Kan (Water)
  { type: 'WATER', difficulty: 2, q: 'Which Ba Gua trigram represents Water?', options: ['Kan (Water)', 'Li (Fire)', 'Qian (Heaven)', 'Kun (Earth)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","................"] } },
  // 607. Li (Fire)
  { type: 'FIRE', difficulty: 2, q: 'Which Ba Gua trigram represents Fire?', options: ['Li (Fire)', 'Kan (Water)', 'Zhen (Thunder)', 'Xun (Wind)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","................"] } },
  // 608. Gen (Mountain)
  { type: 'ROCK', difficulty: 2, q: 'Which Ba Gua trigram represents Mountain?', options: ['Gen (Mountain)', 'Dui (Lake)', 'Kun (Earth)', 'Zhen (Thunder)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","................"] } },
  // 609. Dui (Lake)
  { type: 'WATER', difficulty: 2, q: 'Which Ba Gua trigram represents Lake / Marsh?', options: ['Dui (Lake)', 'Gen (Mountain)', 'Xun (Wind)', 'Qian (Heaven)'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ef4444' }, grid: ["................","................","................","..ppppp..ppppp..","..ddddd..ddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","..pppppppppppp..","..dddddddddddd..","................","................","................"] } },
  // 610. Orion
  { type: 'PSYCHIC', difficulty: 2, q: 'Which constellation features a famous 3-star belt?', options: ['Orion', 'Big Dipper', 'Cassiopeia', 'Scorpius'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","....l...........","....d......l....",".....d.....d....",".....d....d.....","......d...d.....","......ldldl.....","......d...d.....",".....d.....d....",".....d.....d....",".....d......d...","....d.......l...","....l...........","................","................"] } },
  // 611. Big Dipper
  { type: 'ICE', difficulty: 2, q: 'Which famous star pattern in Ursa Major looks like a ladle?', options: ['Big Dipper', 'Orion', 'Cassiopeia', 'Southern Cross'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","................","................","................","..ld............","....dl.....ddl..","......d..ld..d..",".......l.d...d..","........dd...d..",".........ldddl..","................","................","................","................","................"] } },
  // 612. Cassiopeia
  { type: 'FAIRY', difficulty: 2, q: 'Which northern constellation forms a distinct W shape?', options: ['Cassiopeia', 'Orion', 'Big Dipper', 'Leo'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","................","................","................","..l...........l.","..d...........d.","...d....l....d..","....d..d.d..d...","....d.d...d.d...","....d.d...d.d...",".....l.....l....","................","................","................","................"] } },
  // 613. Scorpius
  { type: 'POISON', difficulty: 2, q: 'Which zodiac constellation has a curved scorpion tail?', options: ['Scorpius', 'Orion', 'Cassiopeia', 'Cygnus'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","................","...l............","....d...........","....ld..........",".....dld........","...ld...l.......",".........d......","..........l.....","..........d.....","...........d....",".......ld.dl....",".........l......","................","................"] } },
  // 614. Southern Cross (Crux)
  { type: 'WATER', difficulty: 2, q: 'Which southern-sky constellation forms a bright cross?', options: ['Southern Cross (Crux)', 'Cassiopeia', 'Big Dipper', 'Scorpius'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","........l.......","........d.......","........d.......","........d.......","........d.......","....ldddddddl...","........d.......","........d.......","........d.......","........d.......","........d.......","........l.......","................","................"] } },
  // 615. Leo
  { type: 'FIRE', difficulty: 2, q: 'Which zodiac constellation represents a lion with a sickle mane?', options: ['Leo', 'Scorpius', 'Gemini', 'Orion'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","................",".....l..........","....d...........","...l............","....ddldd.......","....l.d..dld....","......d.....ddl.","......d......d..","......ldddddl...","................","................","................","................","................"] } },
  // 616. Cygnus
  { type: 'FLYING', difficulty: 2, q: 'Which constellation is also called the Northern Cross (the Swan)?', options: ['Cygnus', 'Orion', 'Big Dipper', 'Cassiopeia'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................","........l.......","........d.......","........d.......","........d.......","........d.......","...lddddlddddl..","........d.......","........d.......","........d.......","........d.......","........d.......","........l.......","................","................"] } },
  // 617. Gemini
  { type: 'PSYCHIC', difficulty: 2, q: 'Which zodiac constellation represents the Twins (Castor & Pollux)?', options: ['Gemini', 'Leo', 'Scorpius', 'Orion'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#93c5fd', t: '#facc15' }, grid: ["................","................",".....ldddddl....",".....d.....d....",".....d.....d....",".....d.....d....",".....d.....d....",".....ldddddl....",".....d.....d....",".....d.....d....","....d.......d...","....d.......d...","....d.......d...","....l.......l...","................","................"] } },
  // 618. Black Peppercorn
  { type: 'DARK', difficulty: 2, q: 'What dark round spice is ground into black pepper?', options: ['Black Peppercorn', 'Clove', 'Nutmeg', 'Cardamom'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#020617', s: '#475569', t: '#cbd5e1' }, grid: ["................",".....bbbb.......","....bplpdb......","....bppppb..bbb.",".....bbbb..bplpb","..bbbb.....bppdb",".bplpdb.....bbb.",".bppppb..bbbb...","..bbbb..bplpdb..","........bppppb..","....bbb..bbbb...","...bplpb........","...bppdb........","....bbb.........","................","................"] } },
  // 619. Clove
  { type: 'FIRE', difficulty: 2, q: 'What nail-shaped aromatic dried flower bud spice is this?', options: ['Clove', 'Cinnamon', 'Ginger', 'Bay Leaf'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#d97706', t: '#fef3c7' }, grid: ["......bbbb......",".....bplpdb.....","....bppppddb....",".....bddddb.....","......bppb......","......bppb......","......bppb......","......bppb......","......bpdb......","......bpdb......","......bddb......",".......bb.......","................","................","................","................"] } },
  // 620. Saffron
  { type: 'FIRE', difficulty: 2, q: 'What crimson thread spice from crocus flowers is the world\'s most expensive?', options: ['Saffron', 'Turmeric', 'Paprika', 'Cinnamon'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#f97316', b: '#0f172a', s: '#facc15', t: '#fef08a' }, grid: ["................","....p....p......","...pl...pl..p...","...pd...pd.pl...","....p...p..pd...","....pl.pl..p....",".....pdp..pl....",".....ppp..pd....","....plpdp.p.....","...pl..pdpl.....","...p....ppp.....","................","................","................","................","................"] } },
  // 621. Cardamom
  { type: 'GRASS', difficulty: 2, q: 'What green aromatic seed pod spice is used in chai and curry?', options: ['Cardamom', 'Bay Leaf', 'Clove', 'Nutmeg'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#4d7c0f', l: '#d9f99d', b: '#0f172a', s: '#a3e635', t: '#365314' }, grid: ["................",".......bb.......","......bppb......",".....bplpdb.....","....bplppddb....","....bplppddb....","....bplppddb....","....bplppddb....",".....bpppddb....","......bddddb....",".......bbbb.....","................","................","................","................","................"] } },
  // 622. Nutmeg
  { type: 'GROUND', difficulty: 2, q: 'What oval brown seed spice is grated into desserts and eggnog?', options: ['Nutmeg', 'Clove', 'Cardamom', 'Ginger'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#b45309', t: '#fde68a' }, grid: ["................",".....bbbbbb.....","...bbplppppbb...","..bplppddppddb..","..bppppddppddb..","..bppddppddddb..","..bppppddppddb..","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................","................","................"] } },
  // 623. Vanilla Bean
  { type: 'DARK', difficulty: 2, q: 'What long dark aromatic pod gives ice cream its classic flavor?', options: ['Vanilla Bean', 'Cinnamon', 'Chili', 'Clove'], answer: 0,
    pixelArt: { palette: { p: '#451a03', d: '#1c1917', l: '#92400e', b: '#0f172a', s: '#78350f', t: '#fef3c7' }, grid: ["............bbb.","...........bplb.","..........bplb..",".........bplb...","........bplb....",".......bplb.....","......bplb......",".....bplb.......","....bplb........","...bplb.........","..bplb..........","..bddb..........","...bb...........","................","................","................"] } },
  // 624. Bay Leaf
  { type: 'GRASS', difficulty: 2, q: 'What dried aromatic leaf is simmered in soups and stews?', options: ['Bay Leaf', 'Cardamom', 'Cinnamon', 'Saffron'], answer: 0,
    pixelArt: { palette: { p: '#65a30d', d: '#3f6212', l: '#a3e635', b: '#0f172a', s: '#84cc16', t: '#14532d' }, grid: ["..........bbbb..","........bbplpb..",".......bplppdb..","......bpldppdb..",".....bpldppddb..","....bpldppddb...","...bpldppddb....","...bppddddd.....","...bdddddb......","..bsbbbb........",".bsb............","................","................","................","................","................"] } },
  // 625. Chili Flakes
  { type: 'FIRE', difficulty: 2, q: 'What crushed red spice adds heat to pizza and noodles?', options: ['Chili Flakes', 'Black Pepper', 'Turmeric', 'Salt'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fde047', b: '#0f172a', s: '#dc2626', t: '#f97316' }, grid: ["................","....bb....bb....","...bplb..bppb...","....bb....bb....","..bb...bb...bb..",".bppb.bplb.bppb.","..bb...bb...bb..","....bb....bb....","...bplb..bppb...","....bb....bb....","......bb........",".....bppb.......","......bb........","................","................","................"] } },
  // 626. Soy Sauce
  { type: 'DARK', difficulty: 1, q: 'What dark salty fermented sauce is served with sushi and dim sum?', options: ['Soy Sauce', 'Ketchup', 'Mustard', 'Mayonnaise'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#ef4444', b: '#0f172a', s: '#f8fafc', t: '#78350f' }, grid: [".....bbbbbb.....",".....bllllb.....",".....bbbbbb.....","......bppb......",".....bppppb.....","....bppppppb....","....bpsssspb....","....bpsssspb....","....bppppppb....","....bdddddddb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 627. Ketchup
  { type: 'FIRE', difficulty: 1, q: 'What sweet red tomato condiment is served with fries?', options: ['Ketchup', 'Mustard', 'Soy Sauce', 'Wasabi'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#22c55e', t: '#fca5a5' }, grid: ["......bbbb......","......bllb......",".....bbbbbb.....",".....bppppb.....","....bptppddb....","....bpllllpb....","....bplssldb....","....bpllllpb....","....bptppddb....","....bppppddb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 628. Mustard
  { type: 'ELECTRIC', difficulty: 1, q: 'What bright yellow tangy condiment goes on hot dogs?', options: ['Mustard', 'Ketchup', 'Soy Sauce', 'BBQ Sauce'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["......bbbb......","......bppb......",".....bbbbbb.....",".....bppppb.....","....bplppddb....","....bpttttpb....","....bptssddb....","....bpttttpb....","....bplppddb....","....bppppddb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 629. Hot Sauce (Sriracha)
  { type: 'FIRE', difficulty: 1, q: 'What spicy red chili bottle with a green cap is this?', options: ['Hot Sauce (Sriracha)', 'Ketchup', 'Soy Sauce', 'Mayonnaise'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#22c55e', b: '#0f172a', s: '#f8fafc', t: '#facc15' }, grid: [".......bb.......","......bllb......",".....bllllb.....",".....bbbbbb.....","....bppppppb....","....bppddppb....","....bpsssspb....","....bpsssspb....","....bppppddb....","....bppppddb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 630. Mayonnaise
  { type: 'NORMAL', difficulty: 1, q: 'What creamy white condiment is made from eggs and oil?', options: ['Mayonnaise', 'Mustard', 'Soy Sauce', 'Hot Sauce'], answer: 0,
    pixelArt: { palette: { p: '#fef9c3', d: '#e2e8f0', l: '#2563eb', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: [".....bbbbbb.....",".....bllllb.....","....bbbbbbbb....","...bppppppppb...","...bppllllppb...","...bpplssllpb...","...bppllllppb...","...bppppppddb...","...bddddddddb...","....bbbbbbbb....","................","................","................","................","................","................"] } },
  // 631. BBQ Sauce
  { type: 'GROUND', difficulty: 1, q: 'What smoky brown grilling sauce is this?', options: ['BBQ Sauce', 'Mayonnaise', 'Wasabi', 'Mustard'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f97316', b: '#0f172a', s: '#facc15', t: '#f8fafc' }, grid: [".....bbbbbb.....",".....bddddb.....",".....bbbbbb.....","....bppppppb....","....bpllllpb....","....bplssldb....","....bpllllpb....","....bppppddb....","....bppppddb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................"] } },
  // 632. Pesto
  { type: 'GRASS', difficulty: 2, q: 'What green Italian basil, pine nut, and olive oil sauce is this?', options: ['Pesto', 'Ketchup', 'Soy Sauce', 'BBQ Sauce'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#86efac', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","..bppppppppppb..","..bplplppplpdb..","..bppppppppddb..","..bplppplppddb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................","................"] } },
  // 633. Wasabi
  { type: 'GRASS', difficulty: 2, q: 'What spicy green Japanese horseradish paste is served with sushi?', options: ['Wasabi', 'Pesto', 'Mustard', 'Mayonnaise'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#4d7c0f', l: '#d9f99d', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: ["................","................",".......bb.......","......bplb......",".....bplpdb.....","....bplppddb....","...bplppppddb...",".bbppppppppddbb.","bssssssssssssssb",".bttttttttttttb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 634. Stop Sign
  { type: 'FIRE', difficulty: 1, q: 'What road sign is this?', options: ['Stop Sign', 'Yield Sign', 'One Way', 'Speed Limit'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blpppppppplb..",".blpppppppppplb.",".blpppppppppplb.",".blplplllplpplb.",".blpppppppppplb.",".blpppppppppplb.","..blpppppppplb..","...bllllllllb...","....bbbbbbbb....",".......bb.......",".......bs.......",".......bs.......",".......bb.......","................"] } },
  // 635. Yield Sign
  { type: 'FIRE', difficulty: 1, q: 'What inverted-triangle road sign means give way?', options: ['Yield Sign', 'Stop Sign', 'No Entry', 'One Way'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: [".bbbbbbbbbbbbbb.",".bppppppppppppb.","..bpplllllllppb.","...bpplllllppb..","....bpplllppb...",".....bpplppb....","......bpppbb....",".......bppb.....","........bb......",".......bsb......",".......bsb......",".......bsb......",".......bbb......","................","................","................"] } },
  // 636. No Entry
  { type: 'FIRE', difficulty: 1, q: 'What red circle sign with a white bar means do not enter?', options: ['No Entry', 'Stop Sign', 'Yield Sign', 'Speed Limit'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bppppppppppppb.",".bppllllllllppb.",".bppllllllllppb.",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....",".......bs.......",".......bs.......",".......bs.......",".......bb.......","................","................"] } },
  // 637. Speed Limit
  { type: 'STEEL', difficulty: 1, q: 'What circular road sign shows the maximum allowed speed?', options: ['Speed Limit', 'No Entry', 'Stop Sign', 'Yield Sign'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#0f172a', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","..bbddddddddbb..",".bddppppppppddb.",".bdpppllpplppdb.",".bdppplppplppdb.",".bdpppllpplppdb.",".bdppppplplppdb.",".bdpppllpplppdb.","..bbddddddddbb..","....bbbbbbbb....",".......bs.......",".......bs.......",".......bs.......",".......bb.......","................","................"] } },
  // 638. Pedestrian Crossing
  { type: 'ELECTRIC', difficulty: 1, q: 'What yellow diamond sign warns of people walking across?', options: ['Pedestrian Crossing', 'Stop Sign', 'Railway Crossing', 'No Entry'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#0f172a', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: [".......bb.......","......bppb......",".....bppppb.....","....bppbbppb....","...bpppbbpppb...","..bpppbbbbpppb..",".bpppbbppbbpppb.","..bpppbbbbpppb..","...bppbpbbppb...","....bppb.bpb....",".....bppppb.....","......bppb......",".......bb.......",".......bs.......",".......bs.......",".......bb......."] } },
  // 639. One Way
  { type: 'WATER', difficulty: 1, q: 'What blue rectangular arrow sign directs traffic in a single direction?', options: ['One Way', 'Stop Sign', 'Yield Sign', 'No Entry'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppplppppb.",".bpppppppplpppb.",".bppllllllllppb.",".bppllllllllppb.",".bpppppppplpppb.",".bppppppplppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.",".......bs.......",".......bs.......",".......bb.......","................"] } },
  // 640. Turn Left
  { type: 'WATER', difficulty: 1, q: 'What road sign instructs drivers to turn left?', options: ['Turn Left', 'Turn Right', 'Stop Sign', 'Yield Sign'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppplpppppppb.",".bppplllllllppb.",".bpppplppplpppb.",".bpppppppplpppb.",".bpppppppplpppb.","..bbppppppppbb..","....bbbbbbbb....",".......bs.......",".......bs.......",".......bs.......",".......bb.......","................","................"] } },
  // 641. Railway Crossing
  { type: 'ELECTRIC', difficulty: 2, q: 'What X-shaped warning sign marks train tracks ahead?', options: ['Railway Crossing', 'Stop Sign', 'One Way', 'Yield Sign'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#0f172a', b: '#0f172a', s: '#ffffff', t: '#94a3b8' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppbppppppbppb.",".bpppbppppbpppb.",".bppppbppbppppb.",".bpppppbbpppppb.",".bppppbppbppppb.",".bpppbppppbpppb.","..bbppppppppbb..","....bbbbbbbb....",".......bs.......",".......bs.......",".......bs.......",".......bb.......","................","................"] } },
  // 642. Botswana
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Botswana', 'Estonia', 'Argentina', 'Finland'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bllllllllllllb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 643. Namibia
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Namibia', 'Tanzania', 'South Africa', 'Botswana'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#dc2626', l: '#16a34a', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bpsppppppptddb.",".bpspppppptddtb.",".bppppppptddtlb.",".bpppppptddtllb.",".bppppptddtlllb.",".bpppptddtllllb.",".bppptddtlllllb.",".bpptddtllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 644. Seychelles
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Seychelles', 'Mauritius', 'Jamaica', 'South Africa'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#facc15', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#16a34a' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppdddlllllllb.",".bppddllllllllb.",".bppddllllllllb.",".bpddllllllsssb.",".bpddllllsssssb.",".bpdlllsssstttb.",".bpdllssttttttb.",".bpdstttttttttb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 645. Mauritius
  { type: 'GRASS', difficulty: 2, q: 'Which country flag is this?', options: ['Mauritius', 'Seychelles', 'Colombia', 'Germany'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#facc15', b: '#0f172a', s: '#16a34a', t: '#ffffff' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bssssssssssssb.",".bssssssssssssb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 646. Qatar
  { type: 'DARK', difficulty: 2, q: 'Which country flag is this?', options: ['Qatar', 'Bahrain', 'Latvia', 'Austria'], answer: 0,
    pixelArt: { palette: { p: '#881337', d: '#ffffff', l: '#881337', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 647. Bahrain
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Bahrain', 'Qatar', 'Poland', 'Indonesia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bdddpppppppppb.",".bddddppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 648. Kuwait
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Kuwait', 'United Arab Emirates', 'Jordan', 'Iraq'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#ffffff', l: '#dc2626', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bspppppppppppb.",".bssppppppppppb.",".bssspppppppppb.",".bsssdddddddddb.",".bsssdddddddddb.",".bssslllllllllb.",".bssllllllllllb.",".bslllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 649. Oman
  { type: 'ROCK', difficulty: 2, q: 'Which country flag is this?', options: ['Oman', 'United Arab Emirates', 'Madagascar', 'Iran'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#16a34a', b: '#0f172a', s: '#dc2626', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bdddpppppppppb.",".bdddpppppppppb.",".bdddpppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bdddlllllllllb.",".bdddlllllllllb.",".bdddlllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 650. Georgia
  { type: 'NORMAL', difficulty: 2, q: 'Which country flag is this?', options: ['Georgia', 'England', 'Switzerland', 'Denmark'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#dc2626', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppdddpppppb.",".bpdpdddddpdppb.",".bppppdddpppppb.",".bddddddddddddb.",".bddddddddddddb.",".bppppdddpppppb.",".bpdpdddddpdppb.",".bppppdddpppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 651. Armenia
  { type: 'FIRE', difficulty: 2, q: 'Which country flag is this?', options: ['Armenia', 'Colombia', 'Germany', 'Russia'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#1d4ed8', l: '#f97316', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bddddddddddddb.",".bddddddddddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 652. Azerbaijan
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Azerbaijan', 'Turkey', 'Uzbekistan', 'Iran'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#dc2626', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bdddddssdddddb.",".bdddddssdddddb.",".bllllllllllllb.",".bllllllllllllb.",".bllllllllllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 653. Cyprus
  { type: 'GROUND', difficulty: 2, q: 'Which country flag is this?', options: ['Cyprus', 'Japan', 'South Korea', 'Israel'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#d97706', l: '#16a34a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppppppddpppb.",".bpppddddddpppb.",".bpppddddddpppb.",".bppppddddppppb.",".bppppplllppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 654. Greenland
  { type: 'ICE', difficulty: 2, q: 'Which country flag is this?', options: ['Greenland', 'Poland', 'Indonesia', 'Japan'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppddpppppppb.",".bppddddppppppb.",".bppddddppppppb.",".bddppppddddddb.",".bddppppddddddb.",".bdddppdddddddb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 655. Fiji
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Fiji', 'Australia', 'New Zealand', 'Tuvalu'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#1d4ed8', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bsldldpppppppb.",".blllllpppppppb.",".bsldldpppttppb.",".bsldldpppttppb.",".bppppppppttppb.",".bppppppppttppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 656. Barbados
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Barbados', 'Bahamas', 'Romania', 'Ukraine'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#facc15', l: '#1d4ed8', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppddddllllb.",".bppppddddllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppdssdllllb.",".bppppddddllllb.",".bppppddddllllb.",".bppppddddllllb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 657. Dominican Republic
  { type: 'WATER', difficulty: 2, q: 'Which country flag is this?', options: ['Dominican Republic', 'Panama', 'Cuba', 'Chile'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#16a34a', t: '#facc15' }, grid: ["................","................","................",".bbbbbbbbbbbbbb.",".bppppplldddddb.",".bppppplldddddb.",".bppppplldddddb.",".blllllsllllllb.",".blllllsllllllb.",".bdddddllpppppb.",".bdddddllpppppb.",".bdddddllpppppb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 658. Kimono
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Kimono', 'Scottish Kilt', 'Ao Dai', 'Thobe'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#be185d' }, grid: ["................","....pppppppp....","...ppplllpppp...","..pppppplppppp..","..pppppplppppp..","..pppssssssppp..","...ppptttppppp..","...ppppppppppp..","...ppppppppppp..","...ppppppppppp..","...ddddddddddd..","...ddddddddddd..","...ddddddddddd..","....lll...lll...","................","................"] } },
  // 659. Hanfu
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Hanfu', 'Serape Poncho', 'Dirndl', 'Greek Toga'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fef08a', b: '#0f172a', s: '#10b981', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 660. Hanbok
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Hanbok', 'Dashiki', 'Lederhosen', 'Inuit Parka'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#ffffff', b: '#0f172a', s: '#f472b6', t: '#e11d48' }, grid: ["................","....ppplppp.....","...pppplpppp....","....pppsppp.....","....pppsppp.....","...ppppppppp....","..ppppppppppp...","..ppptttttppp...",".ppppppppppppp..",".ddddddddddddd..","ddddddddddddddd.","ddddtttttttdddd.","....bbb.bbb.....","................","................","................"] } },
  // 661. Scottish Kilt
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Scottish Kilt', 'Sherwani', 'Flamenco Dress', 'Lab Coat'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#dc2626', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#1e293b' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 662. Serape Poncho
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Serape Poncho', 'Ao Dai', 'Thobe', 'Business Suit'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#451a03', l: '#fef3c7', b: '#0f172a', s: '#facc15', t: '#14b8a6' }, grid: ["................",".....ppppp......","....ppppppp.....","...psssssssp....","..ptttttttttp...",".ppppppppppppp..",".plllllllllllp..","..ddddddddddd...","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................","................"] } },
  // 663. Dashiki
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Dashiki', 'Dirndl', 'Greek Toga', 'Chef Apron'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#15803d', l: '#fef08a', b: '#0f172a', s: '#dc2626', t: '#facc15' }, grid: ["................",".....ppppp......","....ppppppp.....","...psssssssp....","..ptttttttttp...",".ppppppppppppp..",".plllllllllllp..","..ddddddddddd...","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................","................"] } },
  // 664. Sherwani
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Sherwani', 'Lederhosen', 'Inuit Parka', 'Police Uniform'], answer: 0,
    pixelArt: { palette: { p: '#6b21a8', d: '#581c87', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#fde047' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 665. Ao Dai
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Ao Dai', 'Flamenco Dress', 'Lab Coat', 'Firefighter Gear'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#f8fafc', l: '#ffffff', b: '#0f172a', s: '#fde047', t: '#e11d48' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 666. Dirndl
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Dirndl', 'Thobe', 'Business Suit', 'Spacesuit'], answer: 0,
    pixelArt: { palette: { p: '#15803d', d: '#166534', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#ef4444' }, grid: ["................","....ppplppp.....","...pppplpppp....","....pppsppp.....","....pppsppp.....","...ppppppppp....","..ppppppppppp...","..ppptttttppp...",".ppppppppppppp..",".ddddddddddddd..","ddddddddddddddd.","ddddtttttttdddd.","....bbb.bbb.....","................","................","................"] } },
  // 667. Lederhosen
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Lederhosen', 'Greek Toga', 'Chef Apron', 'Wizard Robe'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#16a34a' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 668. Flamenco Dress
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Flamenco Dress', 'Inuit Parka', 'Police Uniform', 'Racing Suit'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#b91c1c' }, grid: ["................","....ppplppp.....","...pppplpppp....","....pppsppp.....","....pppsppp.....","...ppppppppp....","..ppppppppppp...","..ppptttttppp...",".ppppppppppppp..",".ddddddddddddd..","ddddddddddddddd.","ddddtttttttdddd.","....bbb.bbb.....","................","................","................"] } },
  // 669. Thobe
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Thobe', 'Lab Coat', 'Firefighter Gear', 'Sailor Uniform'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#e2e8f0', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#dc2626' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 670. Greek Toga
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Greek Toga', 'Business Suit', 'Spacesuit', 'Graduation Gown'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#2563eb' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 671. Inuit Parka
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Inuit Parka', 'Chef Apron', 'Wizard Robe', 'Kimono'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#1e3a8a', l: '#f8fafc', b: '#0f172a', s: '#fef3c7', t: '#38bdf8' }, grid: ["................",".....ppppp......","....ppppppp.....","...psssssssp....","..ptttttttttp...",".ppppppppppppp..",".plllllllllllp..","..ddddddddddd...","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................","................"] } },
  // 672. Lab Coat
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Lab Coat', 'Police Uniform', 'Racing Suit', 'Hanfu'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#dc2626' }, grid: ["................","....ppplppp.....","...pppltlppp....","..ppppltlpppp...","..ppppltlpppp...","..pppppsppppp...","...ppppppppp....","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................"] } },
  // 673. Business Suit
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Business Suit', 'Firefighter Gear', 'Sailor Uniform', 'Hanbok'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#dc2626' }, grid: ["................","....ppplppp.....","...pppltlppp....","..ppppltlpppp...","..ppppltlpppp...","..pppppsppppp...","...ppppppppp....","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................"] } },
  // 674. Chef Apron
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Chef Apron', 'Spacesuit', 'Graduation Gown', 'Scottish Kilt'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#1e293b', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#dc2626' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 675. Police Uniform
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Police Uniform', 'Wizard Robe', 'Kimono', 'Serape Poncho'], answer: 0,
    pixelArt: { palette: { p: '#1d4ed8', d: '#1e3a8a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#60a5fa' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 676. Firefighter Gear
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Firefighter Gear', 'Racing Suit', 'Hanfu', 'Dashiki'], answer: 0,
    pixelArt: { palette: { p: '#991b1b', d: '#450a0a', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 677. Spacesuit
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Spacesuit', 'Sailor Uniform', 'Hanbok', 'Sherwani'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#f97316' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 678. Wizard Robe
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Wizard Robe', 'Graduation Gown', 'Scottish Kilt', 'Ao Dai'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#0f172a', l: '#dbeafe', b: '#0f172a', s: '#facc15', t: '#38bdf8' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 679. Racing Suit
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Racing Suit', 'Kimono', 'Serape Poncho', 'Dirndl'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#0f172a' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 680. Sailor Uniform
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Sailor Uniform', 'Hanfu', 'Dashiki', 'Lederhosen'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1d4ed8', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#ef4444' }, grid: ["................","....ppppppp.....","...ppspppspp....","..ppppppppppp...","..pppppsppppp...","..bbbbbsbbbbb...","...ppppppppp....","....ddddddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....ddd.ddd.....","....bbb.bbb.....","................","................","................"] } },
  // 681. Graduation Gown
  { type: 'FAIRY', difficulty: 2, q: 'What traditional outfit or uniform is shown?', options: ['Graduation Gown', 'Hanbok', 'Sherwani', 'Flamenco Dress'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#2563eb' }, grid: ["................",".....pppppp.....","....ppplpppp....","...pppplppppp...","..pppppssppppp..","..pppppssppppp..","..pppppssppppp..","...ppppsspppp...","...ppppsspppp...","...ddddssdddd...","...ddddssdddd...","...ddddttdddd...","...ddddttdddd...","....bbb..bbb....","................","................"] } },
  // 682. Bacteria
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bacteria', 'Fungi', 'Sponge', 'Tardigrade'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#fde047', t: '#4ade80' }, grid: ["................","................","................","...t..t..t......","..bbbbbbbb......",".bplllppppbb..l.","bplpssppppdbll.l","bpppssppppddbl..","bpppppppsppdb.ll",".bddddddddbb....","..bbbbbbbb...ll.","...t..t..t..l...","................","................","................","................"] } },
  // 683. Amoeba
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Amoeba', 'Sponge', 'Tardigrade', 'Bacteria'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#9333ea', t: '#e0f2fe' }, grid: ["......bbb.......",".....bplpb......",".....bpppb..bbb.","..bbbbpppb.bplpb",".bplppppppbbpppb",".bppptttppppppdb","..bptllltpppbddb","...bptttppbssb..","..bppppppbsssb..",".bplppppppbsdb..",".bpppddddppddb..","..bbb.bddddddbb.","......bppb.bplpb","......bppb..bbb.",".......bb.......","................"] } },
  // 684. Fungi
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fungi', 'Tardigrade', 'Bacteria', 'Amoeba'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#f8fafc', b: '#0f172a', s: '#fde68a', t: '#d6d3d1' }, grid: ["....bbbbbb......","..bbplppplbb....",".bplpppppppdb...","bppppplppppddb..","bddddddddddddd..",".bbbssssssbbb...","....bssssb.bbbb.","....bssttb.bplpb","....bssttb.bppdb","....bssttb.bbbb.","....bssttb.bstb.","...bssssstb.btb.","..btttttttttttb.","..bbbbbbbbbbbbb.","................","................"] } },
  // 685. Sponge
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sponge', 'Bacteria', 'Amoeba', 'Fungi'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#64748b' }, grid: ["......bbbb......",".....bssssb.....",".....bplpdb.....","..bbbbpppdb.....",".bssssbpldb.bbb.",".bplpdbppdbbsssb",".bpppdbpddbplpdb",".bpdddbppdbppddb",".bplpdbpddbppddb",".bppddbppdbpdddb","..bpppppppppddb.","..bdddddddddddb.",".btttttttttttttb","bttttttttttttttb","bbbbbbbbbbbbbbbb","................"] } },
  // 686. Sea jelly
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea jelly', 'Clown Anemonefish', 'Skunk Anemonefish', 'Sea anemone'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#f472b6', t: '#fbcfe8' }, grid: ["................","....bbbbbbbb....","..bbllppppppbb..",".bllppppppppddb.","bllpppsssspppddb","bppppssllssppddb","bppppppppppppddb","bdddddddddddddd.",".bbtsbbtsbbtsbb.","..bsb..bsb..bsb.","..btb.bsb...btb.","...bsb.btb..bsb.","..btb...bsb..btb","..bsb...btb..bsb","...b.....b....b.","................"] } },
  // 687. Sea anemone
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea anemone', 'Saddleback Anemonefish', 'Maroon Anemonefish', 'Sea pen'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be123c', l: '#fda4af', b: '#0f172a', s: '#2dd4bf', t: '#99f6e4' }, grid: ["..t...t..t...t..",".bsb.bsbbsb.bsb.","t.bsbbsbbsbbsb.t","bsbbsbbsbbsbbsbb",".bsbbsbbsbbsbsb.","..bbbbbbbbbbbb..","..bplppppppddb..","...bplppppddb...","...bppppppddb...","...bplppppddb...","...bppppppddb...","..bppppppppddb..","..bdddddddddddb.",".bbbbbbbbbbbbbb.","................","................"] } },
  // 688. Sea pen
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea pen', 'Skunk Anemonefish', 'Sea jelly', 'Coral'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fed7aa', b: '#0f172a', s: '#fb7185', t: '#fde68a' }, grid: [".......bb.......","......bllb......","....bbpllpbb....","...bsspddpssb...","..bllppddppllb..","...bbppddppbb...","..bsspddddpssb..","..bllpddddpllb..","...bbpddddpbb...","....bspddpsb....",".....bbddbb.....","......bddb......","......bddb......","..ttttbddbtttt..",".tttttttttttttt.","................"] } },
  // 689. Coral
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Coral', 'Maroon Anemonefish', 'Sea anemone', 'Sea squirt'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#ffe4e6', b: '#0f172a', s: '#f97316', t: '#64748b' }, grid: ["..bb........bb..",".bllb..bb..bllb.",".bppb.bllb.bppb.","..bppbbppb.bppb.","bllbpppppbbppb..","bppbppddpppppbb.",".bbbppddppppllb.","...bpppddppppb..","....bpppddppb...","....bppppddb....",".....bpppddb....","....bppppdddb...","..bbttttttttbb..",".bttttttttttttb.",".bbbbbbbbbbbbbb.","................"] } },
  // 690. Sea star
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea star', 'Sea cucumber', 'Sea urchin', 'Brittle star'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#fdba74' }, grid: [".......bb.......","......bppb......","......bplb......",".....bpplpb.....",".bbbbbppplbbbbb.","bplllpppsppplldb",".bpppppslspppdb.","..bbpppsssppbb..","...bpppplppdb...","...bpppddppdb...","..bppplbbplddb..","..bpplb..bpldb..",".bppb......bddb.",".bbb........bbb.","................","................"] } },
  // 691. Sea cucumber
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea cucumber', 'Sea urchin', 'Brittle star', 'Sea star'], answer: 0,
    pixelArt: { palette: { p: '#4d7c0f', d: '#365314', l: '#a3e635', b: '#0f172a', s: '#facc15', t: '#fde68a' }, grid: ["................","................","................","................",".....l..l..l....","...bbbbbbbbbbb..","ss.bplpplpplppb.","sbsbppppppppppdb","ss.bppplpplppddb","...bppppppppdddb","....bdddddddddb.","....bbbbbbbbbbb.",".tttttttttttttt.","tttttttttttttttt","................","................"] } },
  // 692. Sea urchin
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea urchin', 'Brittle star', 'Sea star', 'Sea cucumber'], answer: 0,
    pixelArt: { palette: { p: '#7e22ce', d: '#3b0764', l: '#d8b4fe', b: '#0f172a', s: '#a855f7', t: '#581c87' }, grid: [".......b........","..b....b....b...","...b...s...b....","....b.bsb.b.....",".b..bbpppbb..b..","..bsbplpppdbb...","...bplppppddb...","bbsbppppppddbsbb","...bpppddppdb...","..bsbddddddbsb..",".b..bbdddbb..b..","....b.bsb.b.....","...b...s...b....","..b....b....b...",".......b........","................"] } },
  // 693. Brittle star
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Brittle star', 'Sea star', 'Sea cucumber', 'Sea urchin'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef08a', b: '#0f172a', s: '#b45309', t: '#f59e0b' }, grid: [".......lp.......",".......pd.......",".lp....lp....pl.","..pd...pd...dp..","...lp.bbbb.pl...","....pbplldb.....","....bppsspb.....","....bdddddb.....","...pl.bbbb.lp...","..dp.......pd...",".pl...pl....lp..",".....dp......pd.","....pl........l.","....d...........","................","................"] } },
  // 694. Sea squirt
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea squirt', 'Tomato Anemonefish', 'Clown Anemonefish', 'Skunk Anemonefish'], answer: 0,
    pixelArt: { palette: { p: '#6366f1', d: '#3730a3', l: '#c7d2fe', b: '#0f172a', s: '#38bdf8', t: '#64748b' }, grid: ["................","....bbb..bbb....","...bsbsbbbsbs...","...bplb..bplb...","...bppb..bppb...","...bpppbbpppb...","..bplppppppddb..","..bplpppsppddb..","..bpppppsppddb..","..bppppppppddb..","..bpppddddppdb..","...bddddddddb...","..bttttttttttb..",".bttttttttttttb.",".bbbbbbbbbbbbbb.","................"] } },
  // 695. Flatworm
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flatworm', 'Caecilian', 'Earthworm', 'Leech'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#facc15', b: '#0f172a', s: '#60a5fa', t: '#ffffff' }, grid: ["................","......bbbb......","....bbllllbb....","...bllppppbllb..","..bllptbptppllb.","..blppsssspppdb.",".bllpppsspppdllb",".blpppsssspppdlb","..bllppsspppdlb.","...blppppppdllb.","..bllppddppplb..","...blppddppdlb..","....bllppdllb...",".....bblllbb....",".......bbb......","................"] } },
  // 696. Earthworm
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Earthworm', 'Flatworm', 'Leech', 'Caecilian'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#fde68a', t: '#78350f' }, grid: ["................","................","...bbbbbb.......","..bplpdppbb.....","..bppppppddb....","...bbbbppddb....","......bssssb....","......bssssb....",".....bplppdb....","....bplppdb.....","...bplpdppbbbb..","...bppppplpdppb.","....bbddddddddb.",".ttttttbbbbbbbtt","tttttttttttttttt","................"] } },
  // 697. Leech
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leech', 'Earthworm', 'Caecilian', 'Flatworm'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#1e293b', l: '#f59e0b', b: '#0f172a', s: '#ef4444', t: '#64748b' }, grid: ["................","................","....bbbb........","...bsddbb.......","...bplppdb......","....bplppdb.....","....bplppddb....",".....bplppddb...","......bplppddb..","......bplppddb..",".....bplppddbb..","....bplppddbsb..","....bdddddbssb..",".....bbbbbbbb...","................","................"] } },
  // 698. Snail
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Snail', 'Whelk', 'Clam', 'Oyster'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fde68a', b: '#0f172a', s: '#fef3c7', t: '#b45309' }, grid: ["................","................","....bbbbbb......","..bbplppptbb....",".bplpbbbbptdb...",".bppbtplpbpdb.b.",".bppbtbppbpd.b..",".bptpbpppbpdb.b.",".bptppbbbppdbbb.","..bptppppppbsllb",".bbddddddddssslb","bssssssssssssssb",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 699. Clam
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Clam', 'Conch', 'Abalone', 'Mussel'], answer: 0,
    pixelArt: { palette: { p: '#e7e5e4', d: '#a8a29e', l: '#ffffff', b: '#0f172a', s: '#fb7185', t: '#78716c' }, grid: ["................","................","....bbbbbbbb....","..bbllppppddbb..",".bllppdppdppddb.","bllppdppppdppddb","bppppdppppdppddb","bdddddddddddddtt","bbssssssssssssbb","bdddddddddddddtt",".bttttttttttttb.","..bbttttttttbb..","....bbbbbbbb....","................","................","................"] } },
  // 700. Abalone
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Abalone', 'Snail', 'Oyster', 'Razor shell'], answer: 0,
    pixelArt: { palette: { p: '#14b8a6', d: '#0f766e', l: '#a5f3fc', b: '#0f172a', s: '#c084fc', t: '#78716c' }, grid: ["................","................","....bbbbbbbb....","..bbttttttttbb..",".bttbppppppbbtb.","bttbplllssppbbtb","btbplllssppddbtb","btbpllssppdddbtb","btbplssppddddbtb",".btbppddddddbbtb",".bttbddddddbbtb.","..bttbbbbbbttb..","...bttttttttb...","....bbbbbbbb....","................","................"] } },
  // 701. Oyster
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Oyster', 'Clam', 'Mussel', 'Scallop'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#fbcfe8', t: '#cbd5e1' }, grid: ["................",".....bbbbbb.....","...bbppddppbb...","..bppddppddppb..",".bddddbbbbddddb.",".bddbbssssbbddb.","bttbsbllllbsbttb","bttbsblltlbsbttb","bttbsbllllbsbttb",".bttbbssssbbttb.",".bttttbbbbttttb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................","................"] } },
  // 702. Mussel
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mussel', 'Abalone', 'Razor shell', 'Barnacle'], answer: 0,
    pixelArt: { palette: { p: '#1e3a8a', d: '#0f172a', l: '#60a5fa', b: '#020617', s: '#f97316', t: '#fde047' }, grid: ["................","................","......bbbbbb....","....bbplppppbb..","...bplppddppddb.","..bplppbbbbppdb.",".bplppbssstbpdb.",".bpppbsssttbddb.",".bpppbsstttbddb.","..bpppbsstbddb..","...bpppbbdddb...","....bdddddddb...",".....bbbbbbb....","................","................","................"] } },
  // 703. Razor shell
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Razor shell', 'Oyster', 'Scallop', 'Periwinkle'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#92400e', l: '#fef3c7', b: '#0f172a', s: '#f8fafc', t: '#b45309' }, grid: ["................","................","................","................","................",".bbbbbbbbbbbb...","bllllllllllllbb.","bppppppppppppbsb","bttttttttttttbsb","bddddddddddddbb.",".bbbbbbbbbbbb...","................","................","................","................","................"] } },
  // 704. Scallop
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Scallop', 'Mussel', 'Barnacle', 'Whelk'], answer: 0,
    pixelArt: { palette: { p: '#fb923c', d: '#c2410c', l: '#fed7aa', b: '#0f172a', s: '#f97316', t: '#ea580c' }, grid: ["................","....bbbbbbbb....","..bbplppplppbb..",".bplpdplpdplpdb.","bplppdplpdplppdb","bppdpdppdpdpdpdb","bppdpdppdpdpdpdb",".bpdpdppdpdpddb.",".bbpdpddpdpddbb.","..bbppddddppbb..","...bbppddppbb...","..bbbddddddbbb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................"] } },
  // 705. Squid
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Squid', 'Octopus', 'Cuttlefish', 'Giant Pacific Octopus'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#ffe4e6', b: '#0f172a', s: '#ffffff', t: '#be123c' }, grid: [".......bb.......","......bppb......",".....bplpdb.....","....bplppddb....","...bplppppddb...","....bbppppbb....",".....bplpdb.....",".....bplpdb.....","....bpsbpspb....","....bpbppdpb....","....bbddddbb....","...bpb.bb.bpb...","..bpb.bppb.bpb..","..bpb.bppb.bpb..",".bppb..bb..bppb.","..bb........bb.."] } },
  // 706. Octopus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Octopus', 'Cuttlefish', 'Giant Pacific Octopus', 'Galapagos Octopus'], answer: 0,
    pixelArt: { palette: { p: '#e11d48', d: '#9f1239', l: '#fda4af', b: '#0f172a', s: '#fef08a', t: '#ffffff' }, grid: ["....bbbbbbbb....","...bplppppddb...","..bplppppppddb..","..bppppppppddb..","..bptbppppbtdb..","..bppbppppbpdb..","...bppppppddb...","..bbddddddddbb..",".bppbppbbppbppb.","bppb.bppb.bppb.b","bsb..bppb..bsb..",".bb..bsbb..bb...",".....bppb.......","......bb........","................","................"] } },
  // 707. Cuttlefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cuttlefish', 'Giant Pacific Octopus', 'Galapagos Octopus', 'Wunderpus'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#facc15', t: '#38bdf8' }, grid: ["................","................",".....bbbbbb.....","...bbtppppbb....","..bttpldplpbb...",".bttppdpldppbb..",".bttpldpldppddb.",".bttppdpldppbsbb",".bttpldpldppbsbb","..bttppdpldppbb.","...bbtppppppbbb.",".....bbbbbbb....","................","................","................","................"] } },
  // 708. Tardigrade
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tardigrade', 'Sponge', 'Bacteria', 'Amoeba'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#e2e8f0', b: '#0f172a', s: '#cbd5e1', t: '#38bdf8' }, grid: ["................","................","................","................","...bbbbbbbbbb...","..bplpsplpsplb..",".bplppdppdppddb.","bttpppdppdpppddb","bttpppdppdpppddb",".bddddddddddddb.","..bpb.bpb.bpbpb.","..bbb.bbb.bbbbb.","................","................","................","................"] } },
  // 709. Spider
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spider', 'Termite', 'Spider Monkey', 'Scorpion'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#ef4444', b: '#0f172a', s: '#475569', t: '#facc15' }, grid: ["................","..b..........b..",".b.b..bbbb..b.b.","b...bbpsspbb...b","..bb.bpplpb.bb..",".b..bbppppbb..b.","b....bbppbb....b","..bb..bppb..bb..",".b..bbpddpbb..b.","b..b.bddddb.b..b","..b...bbbb...b..",".b............b.","................","................","................","................"] } },
  // 710. Scorpion
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Scorpion', 'Spider Monkey', 'Spider', 'Daddy long legs'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#ef4444', t: '#facc15' }, grid: ["................","........bbbb....",".......bssppb...","........bbppb...","..bb......bppb..",".bppb.....bppb..","bpbbp.bbbbppdb..",".bppbppplppdb...","..bbbppppppdb...","....bdddddddb...","...b.b.b.b.b....","..b..b.b.b..b...","................","................","................","................"] } },
  // 711. Daddy long legs
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Daddy long legs', 'Spider', 'Scorpion', 'Mite'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fde68a', b: '#0f172a', s: '#92400e', t: '#451a03' }, grid: ["................","..b..........b..",".b.b........b.b.",".b..b......b..b.","b...b.bbbb.b...b","b....bplpdb....b","b..bbbppppbbb..b","b.b..bddddb..b.b","b.b..b.bb.b..b.b","b.b.b......b.b.b","b.b.b......b.b.b","b...b......b...b","....b......b....","...b........b...","................","................"] } },
  // 712. Mite
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mite', 'Scorpion', 'Daddy long legs', 'Termite'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#facc15' }, grid: ["................","......b..b......","...b..bppb..b...","....b.bppb.b....","..b.bbplppbb.b..","...bbplppppbb...","..b.bplpppd.b...",".b..bppppddb..b.","...bbppppddbb...","..b.bpppdddb.b..",".b...bddddb...b.","....b.bbbb.b....","...b........b...","................","................","................"] } },
  // 713. Crab
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Crab', 'Isopod', 'Horseshoe crab', 'Yeti Crab'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#0f172a', s: '#f97316', t: '#fef08a' }, grid: ["................",".bbb........bbb.","bplpb......bplpb","bpbpb.b..b.bpbpb",".bppbbtbbtbbppb.","..bbplppppppbb..","..bplppppppddb..",".bppppppppppddb.","b.bppppppppddb.b","b..bddddddddb..b",".b.b.bbbbbb.b.b.","b.b..........b.b",".b............b.","................","................","................"] } },
  // 714. Shrimp
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Shrimp', 'Horseshoe crab', 'Yeti Crab', 'Crab'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#ffe4e6', b: '#0f172a', s: '#f97316', t: '#fda4af' }, grid: ["......llll......","....ll....ll....","...l..bbbbbb....","..l..bplppddb...","....bpbppppddb..","....bppppppddb..",".....bbbpppddb..","......t.bpppddb.",".....t..bpppddb.",".......bpppddb..","...bbb.bppddb...","..bssbbppddb....","..bssssddbb.....","...bbbbbb.......","................","................"] } },
  // 715. Lobster
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lobster', 'Yeti Crab', 'Crab', 'Shrimp'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#7f1d1d', l: '#f87171', b: '#0f172a', s: '#ef4444', t: '#facc15' }, grid: [".bbb........bbb.","bplpb......bplpb","bplpb.b..b.bplpb","bpbpb..bb..bpbpb",".bppb.bppb.bppb.","..bbb.bppb.bbb..","...bbbpplpbbb...","....bplppddb....","...bbpddddpbb...","..b..bplpdb..b..","..b..bddddb..b..",".....bplpdb.....","....bbddddbb....","...bppbppbppb...","...bbbbbbbbbb...","................"] } },
  // 716. Prawn
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Prawn', 'Crab', 'Shrimp', 'Lobster'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#92400e', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#b45309' }, grid: ["................","................","....llllll......","..ll......ll....",".l..........bbb.",".....bbbbbbbplpb","...bbpdpdpdpbbpb","..bplpdpdpdppddb",".bssbpdpdpddbbb.","bsssbbddddbb....",".bbb..t.t.t.....",".....t.t.t......","................","................","................","................"] } },
  // 717. Crayfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Crayfish', 'Shrimp', 'Lobster', 'Prawn'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#f59e0b', b: '#0f172a', s: '#dc2626', t: '#fde68a' }, grid: ["..bb........bb..",".bsb........bsb.",".bppb.b..b.bppb.","..bpb..bb..bpb..","..bpb.bppb.bpb..","...bbbplpdbbb...","....bplppddb....","..bbbpddddpbbb..",".b...bplpdb...b.","....bbddddbb....","...b.bplpdb.b...",".....bddddb.....","....bplppddb....","...bppbppbppb...","...bbbbbbbbbb...","................"] } },
  // 718. Barnacle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Barnacle', 'Whelk', 'Snail', 'Abalone'], answer: 0,
    pixelArt: { palette: { p: '#e2e8f0', d: '#64748b', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#475569' }, grid: ["................","......s.s.......",".....ssbss......",".....bllpb......","....bplppdb.....","..bbbplppdbbbb..",".bllpbppppbllpb.",".bplpbppppbplpb.","bplppbppppbplpdb","bpppdpddddbpppdd","bppppddddddpppdd","bddddddddddddddd","bttttttttttttttb","bttttttttttttttb","bbbbbbbbbbbbbbbb","................"] } },
  // 719. Isopod
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Isopod', 'Prawn', 'Crayfish', 'Horseshoe crab'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#e2e8f0', b: '#0f172a', s: '#64748b', t: '#cbd5e1' }, grid: ["................","................","................","....bbbbbbbb....","..bbplppppddbb..",".bplpdplpdplpdb.","bplppdplpdplppdb","bppdpdppdpdpdpdb","bppdpdppdpdpdpbb","bdddddddddddddbs",".bbbbbbbbbbbbbb.","..b.b.b.b.b.b.b.","................","................","................","................"] } },
  // 720. Horseshoe crab
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Horseshoe crab', 'Crayfish', 'Isopod', 'Yeti Crab'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#78350f', t: '#b45309' }, grid: ["....bbbbbbbb....","..bbplppppppbb..",".bplppppppppddb.","bplppbbppbbppddb","bppppppppppppddb","bppppppddppppddb","bpppddddddddppdb",".bbpddddddddpbb.","..bbppppppppbb..","...bpppddppdb...","....bdddddddb...",".....bbddbb.....",".......bd.......",".......bd.......",".......bd.......",".......bb......."] } },
  // 721. Millipede
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Millipede', 'Springtail', 'Earwig', 'Ant'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f59e0b', b: '#0f172a', s: '#b45309', t: '#fde68a' }, grid: ["................","....bbbbbbbb....","..bbpldpldplbb..",".bpldppbbppdplb.",".bppdbplpbppddb.","bplpbbpdpbbplpdb","bppdbpbbbppbpddb","bplpbppdppbbplpb",".bppdbbppdbpddb.",".bpldppbbppdplb.","..bbddddddddbb..","...t.t.bbbbbb...","................","................","................","................"] } },
  // 722. Centipede
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Centipede', 'Bristletail', 'Ice Bug', 'Bee'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#7f1d1d', l: '#facc15', b: '#0f172a', s: '#1e293b', t: '#ef4444' }, grid: ["................","..l..l..........","...bbbbb........","..bptppdb.......",".l.bssddb.l.....","....bptpdb.l....","...l.bssddb.....","......bptpdb.l..",".....l.bssddb...","......bptpdb.l..","....l.bssddb....","...l.bptpdb.l...","....bssddb......","...l.bbbb.l.....","................","................"] } },
  // 723. Springtail
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Springtail', 'Silverfish', 'Weevil', 'Wasp'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#0f172a', s: '#38bdf8', t: '#c084fc' }, grid: ["................","................","................","............b.b.","...........b.b..","...bbbbbb.bbbb..","..bplppppbbplpb.",".bplppppppppbpb.",".bpppppppppppdb.","..bddddddddddbb.","..b..b.b..b..b..",".bb..b.b..b.....","bss.............",".bb.............","................","................"] } },
  // 724. Bristletail
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bristletail', 'Mayfly', 'Firefly', 'Lice'], answer: 0,
    pixelArt: { palette: { p: '#a16207', d: '#713f12', l: '#fde68a', b: '#0f172a', s: '#94a3b8', t: '#ca8a04' }, grid: ["................","................","................","..........s.....",".........s..s...",".....bbbbbbb....","...bbplpppdppbb.","..bplppdpdpdbbpb",".bpppdpdpdpddb..","ssbbddddddddb...","s...b.b..b.b....","ss..............","................","................","................","................"] } },
  // 725. Periwinkle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Periwinkle', 'Razor shell', 'Barnacle', 'Conch'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppd...","..plpspspspspd..","..ppspspspsppd..","..pppspspspppd..","...pppspspppd...","....pppppppd....",".....dddddd.....","....tttttttt....","................","................","................","................","................"] } },
  // 726. Whelk
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Whelk', 'Scallop', 'Periwinkle', 'Snail'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppd...","..plpspspspspd..","..ppspspspsppd..","..pppspspspppd..","...pppspspppd...","....pppppppd....",".....dddddd.....","....tttttttt....","................","................","................","................","................"] } },
  // 727. Conch
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Conch', 'Barnacle', 'Whelk', 'Clam'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppd...","..plpspspspspd..","..ppspspspsppd..","..pppspspspppd..","...pppspspppd...","....pppppppd....",".....dddddd.....","....tttttttt....","................","................","................","................","................"] } },
  // 728. Giant Pacific Octopus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Giant Pacific Octopus', 'Veined Octopus', 'Squid', 'Octopus'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................",".....pppppp.....","....plllllpp....","...plpppppppd...","...ppbppspbpd...","...pppppppppd...","....ppddddpp....","..pp.pp..pp.pp..",".pp..pp..pp..pp.",".p...p....p...p.","..p..p....p..p..","................","................","................","................","................"] } },
  // 729. Galapagos Octopus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Galapagos Octopus', 'Squid', 'Octopus', 'Cuttlefish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".....pppppp.....","....plllllpp....","...plpppppppd...","...ppbppspbpd...","...pppppppppd...","....ppddddpp....","..pp.pp..pp.pp..",".pp..pp..pp..pp.",".p...p....p...p.","..p..p....p..p..","................","................","................","................","................"] } },
  // 730. Wunderpus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wunderpus', 'Octopus', 'Cuttlefish', 'Giant Pacific Octopus'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................",".....pppppp.....","....plllllpp....","...plpppppppd...","...ppbppspbpd...","...pppppppppd...","....ppddddpp....","..pp.pp..pp.pp..",".pp..pp..pp..pp.",".p...p....p...p.","..p..p....p..p..","................","................","................","................","................"] } },
  // 731. Veined Octopus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Veined Octopus', 'Cuttlefish', 'Giant Pacific Octopus', 'Galapagos Octopus'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".....pppppp.....","....plllllpp....","...plpppppppd...","...ppbppspbpd...","...pppppppppd...","....ppddddpp....","..pp.pp..pp.pp..",".pp..pp..pp..pp.",".p...p....p...p.","..p..p....p..p..","................","................","................","................","................"] } },
  // 732. Yeti Crab
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Yeti Crab', 'Lobster', 'Prawn', 'Crayfish'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................","..tt........tt..",".ttt........ttt.",".tt..pppppp..tt.","..t.plllllpp.t..","...ppbppspbpp...","..dppppppppppd..",".d..pppppppp..d.",".d...dddddd...d.","..d..d....d..d..","................","................","................","................","................","................"] } },
  // 733. Silverfish
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Silverfish', 'Earwig', 'Ant', 'Coelacanth'], answer: 0,
    pixelArt: { palette: { p: '#cbd5e1', d: '#64748b', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#94a3b8' }, grid: ["................","................","................","...........l.l..","..........l...l.","......bbbbbb....","....bbplppplbb..","..bbplppdpdpbpb.","ssbplppdpdpddbb.","ss.bbddddddbb...","s....b.b..b.b...","................","................","................","................","................"] } },
  // 734. Mayfly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mayfly', 'Ice Bug', 'Bee', 'Pheasant'], answer: 0,
    pixelArt: { palette: { p: '#e0f2fe', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#d97706', t: '#92400e' }, grid: ["................","......bbb.......",".....bplpb......","....bplppdb.....","....bplppdb.....",".....bplpdb.....","......bppb......",".....bbppbbb....","....bsssssssb...","..ssbtttttbsb...",".s...b.b..b.....","s...............","................","................","................","................"] } },
  // 735. Dragonfly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dragonfly', 'Weevil', 'Wasp', 'Rockhopper Penguin'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 736. Damselfly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Damselfly', 'Firefly', 'Lice', 'Cormorant'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 737. Stick Insect
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Stick Insect', 'Scarab Beetle', 'Aphid', 'Anteater'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 738. Leaf Insect
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leaf Insect', 'Stag Beetle', 'Cicada', 'Giant Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 739. Stonefly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Stonefly', 'Dung Beetle', 'Water Strider', 'Elephant Shrew'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 740. Grasshopper
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Grasshopper', 'Fly', 'Stink Bug', 'Flying Lemur'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 741. Cricket
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cricket', 'Mosquito', 'Assassin Bug', 'Giant Panda'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 742. Cockroach
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cockroach', 'Flea', 'Bed Bug', 'Elephant Seal'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 743. Termite
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Termite', 'Daddy long legs', 'Mite', 'Spider Monkey'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..d..........d..",".d..d..pp..d..d.",".d...dplpd...d..","..d..ppbbpp..d..","...dppppppppd...","..d..pppppp..d..",".d..dppddppd..d.",".d.d..pppp..d.d.","..d....dd....d..","................","................","................","................","................","................"] } },
  // 744. Earwig
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Earwig', 'Moth', 'Butterflyfish', 'African Elephant'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 745. Ice Bug
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ice Bug', 'Ant', 'Coelacanth', 'Asiatic Elephant'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 746. Weevil
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Weevil', 'Bee', 'Pheasant', 'Millipede'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 747. Firefly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Firefly', 'Wasp', 'Rockhopper Penguin', 'Centipede'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 748. Scarab Beetle
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Scarab Beetle', 'Lice', 'Cormorant', 'Springtail'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 749. Stag Beetle
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Stag Beetle', 'Aphid', 'Anteater', 'Bristletail'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 750. Dung Beetle
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dung Beetle', 'Cicada', 'Giant Pangolin', 'Silverfish'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 751. Fly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fly', 'Water Strider', 'Elephant Shrew', 'Mayfly'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 752. Mosquito
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mosquito', 'Stink Bug', 'Flying Lemur', 'Dragonfly'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 753. Flea
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flea', 'Assassin Bug', 'Giant Panda', 'Damselfly'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 754. Butterfly
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Butterfly', 'Bed Bug', 'Elephant Seal', 'Stick Insect'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 755. Moth
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Moth', 'Manta Ray', 'Antelope', 'Leaf Insect'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 756. Ant
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ant', 'Butterflyfish', 'African Elephant', 'Stonefly'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 757. Bee
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bee', 'Coelacanth', 'Asiatic Elephant', 'Grasshopper'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 758. Wasp
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wasp', 'Pheasant', 'Millipede', 'Cricket'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 759. Lice
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lice', 'Rockhopper Penguin', 'Centipede', 'Cockroach'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 760. Aphid
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Aphid', 'Cormorant', 'Springtail', 'Earwig'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 761. Cicada
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cicada', 'Anteater', 'Bristletail', 'Ice Bug'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 762. Water Strider
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Water Strider', 'Giant Pangolin', 'Silverfish', 'Weevil'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 763. Stink Bug
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Stink Bug', 'Elephant Shrew', 'Mayfly', 'Firefly'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 764. Assassin Bug
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Assassin Bug', 'Flying Lemur', 'Dragonfly', 'Scarab Beetle'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 765. Bed Bug
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bed Bug', 'Giant Panda', 'Damselfly', 'Stag Beetle'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 766. Hagfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hagfish', 'Perch', 'Triggerfish', 'Carp'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 767. Lamprey
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lamprey', 'Moonfish', 'Sunfish', 'Minnow'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 768. Great White Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Great White Shark', 'Thresher Shark', 'Nurse Shark', 'Spotted Stingray'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 769. Tiger Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tiger Shark', 'Blacktip Reef Shark', 'Megamouth Shark', 'Sawfish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 770. Bull Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bull Shark', 'Whitetip Reef Shark', 'Basking Shark', 'Gray Wolf'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 771. Mako Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mako Shark', 'Bamboo Shark', 'Whale Shark', 'Gray Whale'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 772. Hammerhead Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hammerhead Shark', 'Nurse Shark', 'Spotted Stingray', 'Great White Shark'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 773. Zebra Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Zebra Shark', 'Megamouth Shark', 'Sawfish', 'Tiger Shark'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 774. Thresher Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Thresher Shark', 'Basking Shark', 'Gray Wolf', 'Bull Shark'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 775. Blacktip Reef Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Blacktip Reef Shark', 'Whale Shark', 'Gray Whale', 'Mako Shark'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 776. Whitetip Reef Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Whitetip Reef Shark', 'Spotted Stingray', 'Great White Shark', 'Hammerhead Shark'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 777. Bamboo Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bamboo Shark', 'Sawfish', 'Tiger Shark', 'Zebra Shark'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 778. Wobbegong
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wobbegong', 'Otter', 'Arabian Camel', 'Two-toed Sloth'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 779. Nurse Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Nurse Shark', 'Gray Whale', 'Mako Shark', 'Blacktip Reef Shark'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 780. Megamouth Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Megamouth Shark', 'Great White Shark', 'Hammerhead Shark', 'Whitetip Reef Shark'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 781. Basking Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Basking Shark', 'Tiger Shark', 'Zebra Shark', 'Bamboo Shark'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 782. Whale Shark
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Whale Shark', 'Bull Shark', 'Thresher Shark', 'Nurse Shark'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 783. Manta Ray
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Manta Ray', 'Cockroach', 'Moth', 'Coelacanth'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 784. Spotted Stingray
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spotted Stingray', 'Hammerhead Shark', 'Whitetip Reef Shark', 'Basking Shark'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 785. Sawfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sawfish', 'Zebra Shark', 'Bamboo Shark', 'Whale Shark'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 786. Gar
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gar', 'Kangaroo', 'Herring', 'Barracuda'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 787. Bowfin
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bowfin', 'Tree Kangaroo', 'Sardine', 'Flounder'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 788. Sturgeon
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sturgeon', 'Fishing Cat', 'Anchovy', 'Sole'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 789. Paddlefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Paddlefish', 'Hagfish', 'Salmon', 'Halibut'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 790. Eel
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Eel', 'Lamprey', 'Trout', 'Cichlid'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 791. Arapaima
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Arapaima', 'Gar', 'Pike', 'Damselfish'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 792. Carp
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Carp', 'Bowfin', 'Dragonfish', 'Mullet'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 793. Minnow
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Minnow', 'Sturgeon', 'Lizardfish', 'Parrotfish'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 794. Piranha
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Piranha', 'Paddlefish', 'Cod', 'Gramma'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 795. Electric Eel
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Electric Eel', 'Eel', 'Goby', 'Wrasse'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 796. Catfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Catfish', 'Arapaima', 'Cardinalfish', 'Seabass'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 797. Herring
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Herring', 'Carp', 'Tuna', 'Perch'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 798. Sardine
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sardine', 'Minnow', 'Mackerel', 'Moonfish'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 799. Anchovy
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Anchovy', 'Piranha', 'Seahorse', 'Blue Tang'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 800. Salmon
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Salmon', 'Electric Eel', 'Seadragon', 'Yellow Tang'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 801. Trout
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Trout', 'Catfish', 'Barracuda', 'Moorish Idol'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 802. Pike
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pike', 'Herring', 'Flounder', 'Unicornfish'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 803. Dragonfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dragonfish', 'Sardine', 'Sole', 'Angelfish'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 804. Lizardfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lizardfish', 'Anchovy', 'Halibut', 'Rabbitfish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 805. Cod
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cod', 'Salmon', 'Cichlid', 'Anglerfish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 806. Goby
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Goby', 'Trout', 'Damselfish', 'Frogfish'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 807. Cardinalfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cardinalfish', 'Pike', 'Mullet', 'Batfish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 808. Tuna
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tuna', 'Dragonfish', 'Parrotfish', 'Pufferfish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 809. Mackerel
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mackerel', 'Lizardfish', 'Gramma', 'Porcupinefish'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 810. Seahorse
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Seahorse', 'Cod', 'Wrasse', 'Boxfish'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 811. Seadragon
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Seadragon', 'Goby', 'Seabass', 'Filefish'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 812. Barracuda
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Barracuda', 'Cardinalfish', 'Perch', 'Triggerfish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 813. Flounder
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flounder', 'Tuna', 'Moonfish', 'Sunfish'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 814. Sole
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sole', 'Mackerel', 'Blue Tang', 'Lungfish'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 815. Halibut
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Halibut', 'Seahorse', 'Yellow Tang', 'Crocodile'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 816. Cichlid
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cichlid', 'Seadragon', 'Moorish Idol', 'Kingfisher'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 817. Damselfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Damselfish', 'Barracuda', 'Unicornfish', 'Kangaroo'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 818. Tomato Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tomato Anemonefish', 'Skunk Anemonefish', 'Sea jelly', 'Sea pen'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 819. Two-band Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Two-band Anemonefish', 'Maroon Anemonefish', 'Sea anemone', 'Coral'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 820. Clown Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Clown Anemonefish', 'Sea jelly', 'Sea pen', 'Sea squirt'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 821. Saddleback Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Saddleback Anemonefish', 'Sea anemone', 'Coral', 'Tomato Anemonefish'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 822. Skunk Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Skunk Anemonefish', 'Sea pen', 'Sea squirt', 'Two-band Anemonefish'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 823. Maroon Anemonefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Maroon Anemonefish', 'Coral', 'Tomato Anemonefish', 'Clown Anemonefish'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","....pppppp......","...plllllpp.....","..plppppppdd....","..ppppppppdd....","..ppppppppdd....","...dddddddd.....","...s..s..s.s....","..s..s..s...s...","...s..s..s.s....","..s...s...s.....","...s..s..s......","................","................","................","................"] } },
  // 824. Mullet
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mullet', 'Gramma', 'Porcupinefish', 'Sturgeon'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 825. Parrotfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Parrotfish', 'Wrasse', 'Boxfish', 'Paddlefish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 826. Gramma
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gramma', 'Seabass', 'Filefish', 'Eel'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 827. Wrasse
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wrasse', 'Perch', 'Triggerfish', 'Arapaima'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 828. Seabass
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Seabass', 'Moonfish', 'Sunfish', 'Carp'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 829. Perch
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Perch', 'Blue Tang', 'Lungfish', 'Minnow'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 830. Butterflyfish
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Butterflyfish', 'Stonefly', 'Mosquito', 'Assassin Bug'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 831. Moonfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Moonfish', 'Moorish Idol', 'Kingfisher', 'Electric Eel'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 832. Blue Tang
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Blue Tang', 'Unicornfish', 'Kangaroo', 'Catfish'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 833. Yellow Tang
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Yellow Tang', 'Angelfish', 'Tree Kangaroo', 'Herring'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 834. Moorish Idol
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Moorish Idol', 'Rabbitfish', 'Fishing Cat', 'Sardine'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 835. Unicornfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Unicornfish', 'Anglerfish', 'Hagfish', 'Anchovy'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 836. Angelfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Angelfish', 'Frogfish', 'Lamprey', 'Salmon'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 837. Rabbitfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Rabbitfish', 'Batfish', 'Gar', 'Trout'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 838. Anglerfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Anglerfish', 'Pufferfish', 'Bowfin', 'Pike'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 839. Frogfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Frogfish', 'Porcupinefish', 'Sturgeon', 'Dragonfish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 840. Batfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Batfish', 'Boxfish', 'Paddlefish', 'Lizardfish'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 841. Pufferfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pufferfish', 'Filefish', 'Eel', 'Cod'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 842. Porcupinefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Porcupinefish', 'Triggerfish', 'Arapaima', 'Goby'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 843. Boxfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Boxfish', 'Sunfish', 'Carp', 'Cardinalfish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 844. Filefish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Filefish', 'Lungfish', 'Minnow', 'Tuna'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 845. Triggerfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Triggerfish', 'Crocodile', 'Piranha', 'Mackerel'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 846. Sunfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sunfish', 'Kingfisher', 'Electric Eel', 'Seahorse'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 847. Lungfish
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lungfish', 'Kangaroo', 'Catfish', 'Seadragon'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 848. Coelacanth
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Coelacanth', 'Wasp', 'Cormorant', 'Springtail'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 849. Frog
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Frog', 'Krait', 'Polar Bear', 'Silverfish'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....pp....pp....","...pbbp..pbbp...","...pppppppppp...","..plllllllllpp..","..pppppppppppd..",".pp.plllllp.ppd.",".p..ppppppp..pd.","tt..dd...dd..tt.","................","................","................","................","................","................","................"] } },
  // 850. Toad
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Toad', 'Sea Snake', 'Sloth Bear', 'Mayfly'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....pp....pp....","...pbbp..pbbp...","...pppppppppp...","..plllllllllpp..","..pppppppppppd..",".pp.plllllp.ppd.",".p..ppppppp..pd.","tt..dd...dd..tt.","................","................","................","................","................","................","................"] } },
  // 851. Salamander
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Salamander', 'Gecko', 'Iguana', 'Gila Monster'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..ppp...........",".plbpp..........",".pppppp.........","...pppsppppp....","....pppspppppp..","...d.pppsppd.pp.","..d...dddddd..pp",".....d.....d...p","................","................","................","................","................","................"] } },
  // 852. Newt
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Newt', 'Agama', 'Anole', 'Water Monitor'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","..ppp...........",".plbpp..........",".pppppp.........","...pppsppppp....","....pppspppppp..","...d.pppsppd.pp.","..d...dddddd..pp",".....d.....d...p","................","................","................","................","................","................"] } },
  // 853. Caecilian
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Caecilian', 'Earthworm', 'Leech', 'Flatworm'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","...pppp.........","..plpppd........","..pspppd........","...pppspp.......","....pppspp......",".....pppspp.....","......pppspp....",".......pppspp...","........pppd....","................","................","................","................"] } },
  // 854. Green Sea Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Green Sea Turtle', 'Galapagos Tortoise', 'Hawksbill Turtle', 'Loggerhead Turtle'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 855. Hawksbill Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hawksbill Turtle', 'Green Sea Turtle', 'Loggerhead Turtle', 'Olive Ridley Turtle'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 856. Loggerhead Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Loggerhead Turtle', 'Hawksbill Turtle', 'Olive Ridley Turtle', 'Flatback Turtle'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 857. Olive Ridley Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Olive Ridley Turtle', 'Loggerhead Turtle', 'Flatback Turtle', 'Leatherback Turtle'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 858. Flatback Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flatback Turtle', 'Olive Ridley Turtle', 'Leatherback Turtle', 'Galapagos Tortoise'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 859. Leatherback Turtle
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leatherback Turtle', 'Flatback Turtle', 'Galapagos Tortoise', 'Green Sea Turtle'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 860. Galapagos Tortoise
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Galapagos Tortoise', 'Leatherback Turtle', 'Green Sea Turtle', 'Hawksbill Turtle'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................",".....dddddd.....","...ddpspspsdd...","..ddpspspspsdd..","..ddppppppppdd..",".tttttttttttttt.",".ttbttttttttttt.","..tt.dd..dd.tt..",".....dd..dd.....","................","................","................","................","................","................"] } },
  // 861. Crocodile
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Crocodile', 'Electric Eel', 'Seahorse', 'Blue Tang'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 862. Alligator
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Alligator', 'Newt', 'Agama', 'Anole'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","................","..ppp...........",".plbpp..........",".pppppp.........","...pppsppppp....","....pppspppppp..","...d.pppsppd.pp.","..d...dddddd..pp",".....d.....d...p","................","................","................","................","................","................"] } },
  // 863. Caiman
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Caiman', 'Alligator', 'Chameleon', 'Lizard'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","................","..ppp...........",".plbpp..........",".pppppp.........","...pppsppppp....","....pppspppppp..","...d.pppsppd.pp.","..d...dddddd..pp",".....d.....d...p","................","................","................","................","................","................"] } },
  // 864. Ostrich
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ostrich', 'Vulture', 'Thrush', 'Peacock'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 865. Cassowary
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cassowary', 'Owl', 'Laughing Thrush', 'Turkey'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 866. Emu
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Emu', 'Robin', 'Lemur', 'Auk'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 867. Kiwi
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Kiwi', 'Sparrow', 'Mongoose', 'Skua'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 868. Duck
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Duck', 'Crow', 'Ostrich', 'Gull'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 869. Goose
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Goose', 'Raven', 'Cassowary', 'Tern'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 870. Mute Swan
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mute Swan', 'Jay', 'Emu', 'Sandpiper'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 871. Black Swan
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Black Swan', 'Warbler', 'Kiwi', 'Snipe'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 872. Megapode
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Megapode', 'Lark', 'Duck', 'Plover'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 873. Curassow
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Curassow', 'Swallow', 'Goose', 'Avocet'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 874. Chicken
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chicken', 'Martin', 'Mute Swan', 'Crane'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 875. Fowl
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fowl', 'Bulbul', 'Black Swan', 'Cuckoo'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 876. Grouse
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Grouse', 'Wren', 'Megapode', 'Albatross'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 877. Partridge
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Partridge', 'Finch', 'Curassow', 'Petrel'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 878. Quail
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Quail', 'Flowerpecker', 'Chicken', 'Stork'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 879. Pheasant
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pheasant', 'Leaf Insect', 'Fly', 'Stink Bug'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 880. Peacock
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Peacock', 'Pipit', 'Grouse', 'Heron'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 881. Turkey
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Turkey', 'Wagtail', 'Partridge', 'Booby'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 882. Auk
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Auk', 'Thrush', 'Quail', 'Frigatebird'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 883. Skua
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Skua', 'Laughing Thrush', 'Peacock', 'Spoonbill'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 884. Gull
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gull', 'Lemur', 'Turkey', 'Ibis'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 885. Tern
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tern', 'Mongoose', 'Auk', 'Loon'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 886. Sandpiper
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sandpiper', 'Ostrich', 'Skua', 'Hoatzin'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 887. Snipe
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Snipe', 'Cassowary', 'Gull', 'Pigeon'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 888. Plover
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Plover', 'Emu', 'Tern', 'Dove'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 889. Avocet
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Avocet', 'Kiwi', 'Sandpiper', 'Hummingbird'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 890. Crane
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Crane', 'Duck', 'Snipe', 'Swift'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 891. Cuckoo
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cuckoo', 'Goose', 'Plover', 'Nightjar'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 892. Albatross
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Albatross', 'Mute Swan', 'Avocet', 'Grebe'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 893. Petrel
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Petrel', 'Black Swan', 'Crane', 'Flamingo'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 894. Emperor Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Emperor Penguin', 'Gentoo Penguin', 'Chinstrap Penguin', 'Royal Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 895. King Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['King Penguin', 'Adelie Penguin', 'Yellow-eyed Penguin', 'Macaroni Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 896. Blue Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Blue Penguin', 'Chinstrap Penguin', 'Royal Penguin', 'Emperor Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 897. African Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['African Penguin', 'Yellow-eyed Penguin', 'Macaroni Penguin', 'King Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 898. Galapagos Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Galapagos Penguin', 'Royal Penguin', 'Emperor Penguin', 'Blue Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 899. Magellanic Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Magellanic Penguin', 'Macaroni Penguin', 'King Penguin', 'African Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 900. Gentoo Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gentoo Penguin', 'Emperor Penguin', 'Blue Penguin', 'Galapagos Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 901. Adelie Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Adelie Penguin', 'King Penguin', 'African Penguin', 'Magellanic Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 902. Chinstrap Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chinstrap Penguin', 'Blue Penguin', 'Galapagos Penguin', 'Gentoo Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 903. Yellow-eyed Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Yellow-eyed Penguin', 'African Penguin', 'Magellanic Penguin', 'Adelie Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 904. Rockhopper Penguin
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Rockhopper Penguin', 'Assassin Bug', 'Elephant Seal', 'Stick Insect'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 905. Royal Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Royal Penguin', 'Magellanic Penguin', 'Adelie Penguin', 'Yellow-eyed Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 906. Macaroni Penguin
  { type: 'ICE', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Macaroni Penguin', 'Gentoo Penguin', 'Chinstrap Penguin', 'Royal Penguin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","......dddd......",".....ddbbdd.....","....ttdddddd....",".....ddlllddd...","....ddllllldd...","....ddllllldd...","....ddllllldd...","....ddllllldd...",".....ddllldd....","......tt.tt.....",".....ttt.ttt....","................","................","................","................"] } },
  // 907. Stork
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Stork', 'Sandpiper', 'Hummingbird', 'Raven'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 908. Pelican
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pelican', 'Snipe', 'Swift', 'Jay'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 909. Cormorant
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cormorant', 'Pheasant', 'Centipede', 'Cockroach'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 910. Heron
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Heron', 'Avocet', 'Grebe', 'Lark'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 911. Booby
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Booby', 'Crane', 'Flamingo', 'Swallow'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 912. Frigatebird
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Frigatebird', 'Cuckoo', 'Parrot', 'Martin'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 913. Spoonbill
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spoonbill', 'Albatross', 'Falcon', 'Bulbul'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 914. Ibis
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ibis', 'Petrel', 'Woodpecker', 'Wren'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 915. Loon
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Loon', 'Stork', 'Hornbill', 'Finch'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 916. Hoatzin
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hoatzin', 'Pelican', 'Hoopoe', 'Flowerpecker'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 917. Pigeon
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pigeon', 'Heron', 'Trogon', 'Sunbird'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 918. Dove
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dove', 'Booby', 'Eagle', 'Pipit'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 919. Hummingbird
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hummingbird', 'Frigatebird', 'Hawk', 'Wagtail'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 920. Swift
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Swift', 'Spoonbill', 'Vulture', 'Thrush'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 921. Nightjar
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Nightjar', 'Ibis', 'Owl', 'Laughing Thrush'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 922. Grebe
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Grebe', 'Loon', 'Robin', 'Lemur'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 923. Flamingo
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flamingo', 'Hoatzin', 'Sparrow', 'Mongoose'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#fb7185', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 924. Parrot
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Parrot', 'Pigeon', 'Crow', 'Ostrich'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 925. Falcon
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Falcon', 'Dove', 'Raven', 'Cassowary'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 926. Kingfisher
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Kingfisher', 'Anchovy', 'Sole', 'Angelfish'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 927. Woodpecker
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Woodpecker', 'Swift', 'Warbler', 'Kiwi'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 928. Hornbill
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hornbill', 'Nightjar', 'Lark', 'Duck'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 929. Hoopoe
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hoopoe', 'Grebe', 'Swallow', 'Goose'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 930. Trogon
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Trogon', 'Flamingo', 'Martin', 'Mute Swan'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 931. Eagle
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Eagle', 'Parrot', 'Bulbul', 'Black Swan'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 932. Hawk
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hawk', 'Falcon', 'Wren', 'Megapode'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 933. Vulture
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Vulture', 'Woodpecker', 'Finch', 'Curassow'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 934. Owl
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Owl', 'Hornbill', 'Flowerpecker', 'Chicken'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 935. Robin
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Robin', 'Hoopoe', 'Sunbird', 'Fowl'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 936. Sparrow
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sparrow', 'Trogon', 'Pipit', 'Grouse'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 937. Crow
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Crow', 'Eagle', 'Wagtail', 'Partridge'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 938. Raven
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Raven', 'Hawk', 'Thrush', 'Quail'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 939. Jay
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Jay', 'Vulture', 'Laughing Thrush', 'Peacock'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 940. Warbler
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Warbler', 'Owl', 'Lemur', 'Turkey'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 941. Lark
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lark', 'Robin', 'Mongoose', 'Auk'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 942. Swallow
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Swallow', 'Sparrow', 'Ostrich', 'Skua'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 943. Martin
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Martin', 'Crow', 'Cassowary', 'Gull'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 944. Bulbul
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bulbul', 'Raven', 'Emu', 'Tern'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 945. Wren
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wren', 'Jay', 'Kiwi', 'Sandpiper'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 946. Finch
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Finch', 'Warbler', 'Duck', 'Snipe'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 947. Flowerpecker
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flowerpecker', 'Lark', 'Goose', 'Plover'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 948. Sunbird
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sunbird', 'Swallow', 'Mute Swan', 'Avocet'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 949. Pipit
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pipit', 'Martin', 'Black Swan', 'Crane'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 950. Wagtail
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wagtail', 'Bulbul', 'Megapode', 'Cuckoo'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 951. Thrush
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Thrush', 'Wren', 'Curassow', 'Albatross'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 952. Laughing Thrush
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Laughing Thrush', 'Finch', 'Chicken', 'Petrel'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 953. Gecko
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gecko', 'Newt', 'Agama', 'Anole'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#4d7c0f', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#3f6212' }, grid: ["......bbbb......","....bbppppbb....","...bplbppbplb...",".bb.bppppppb.bb.","bppb.bppppb.bppb",".bb.bbpsspbb.bb.","....bplppplb....","....bppppppb....","....bppssppb....",".bb.bplppplb.bb.","bppb.bddddb.bppb",".bb...bddb...bb.","......bppb......",".....bppspb.....","......bppb......",".......bb......."] } },
  // 954. Agama
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Agama', 'Alligator', 'Chameleon', 'Lizard'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#f97316', b: '#0f172a', s: '#ef4444', t: '#94a3b8' }, grid: ["................",".........bbbb...","........bssssb..",".......bssbllsb.",".......bllllssb.","........bllllb..","......bbbppppb..",".....bpppppppb..","....bpppddddpb..","...bpppb..bppb..","..bpppb...bppb..",".bppdb...bbttbb.","bppdb..bbttttttb","bbbb..bttttttttb","......bbbbbbbbbb","................"] } },
  // 955. Chameleon
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chameleon', 'Caiman', 'Iguana', 'Gila Monster'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#facc15', t: '#78350f' }, grid: ["................","..........bbb...",".........bplpb..","........bplpppb.",".....bbbppbsbppb","...bbplppppppppb","..bplpppsspppdb.",".bplpppsspppddb.",".bpppddddbbddb..",".bppb....bppb...","bppb.bbbbbbbbbbb","bpb..btttttttttb","bppb.bbbbbbbbbbb",".bppb...........","..bbb...........","................"] } },
  // 956. Iguana
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Iguana', 'Gecko', 'Anole', 'Water Monitor'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#4ade80', b: '#0f172a', s: '#a3e635', t: '#0f172a' }, grid: ["................",".........s.s....",".......s.bbbb...",".....s.bbppppb..","....s.bpppbbppb.",".....bplppppppb.","....bplppddppbb.","...bplpppddppb..","..bpppddpppbsb..",".bpppddppppbb...","bpppbbppppppb...","bppb..bpb..bpb..","bddb..bbb..bbb..",".bb.............","................","................"] } },
  // 957. Anole
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Anole', 'Agama', 'Lizard', 'Komodo Dragon'], answer: 0,
    pixelArt: { palette: { p: '#4ade80', d: '#15803d', l: '#bbf7d0', b: '#0f172a', s: '#ef4444', t: '#b91c1c' }, grid: ["................","................","..........bbbb..","........bbplppb.",".......bplppbbpb","......bplppppppb",".....bplppbbbbb.","....bplppbssttb.","...bplppbsstttb.","..bplpppbbsstb..",".bplpppdb.bbbb..","bplppdb..bppb...","bddddb...bbbb...",".bbbb...........","................","................"] } },
  // 958. Lizard
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lizard', 'Chameleon', 'Gila Monster', 'Skink'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fde68a', b: '#0f172a', s: '#92400e', t: '#fef3c7' }, grid: ["................","................","................","..........bbbb..","........bbppppb.",".......bplppbbpb",".....bbplllppppb","...bbppllllppdb.","..bpplllpppddbb.",".bppddppppddb...","bppb.bpb..bpb...","bddb.bpb..bpb...",".bb..bbb..bbb...","................","................","................"] } },
  // 959. Gila Monster
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gila Monster', 'Iguana', 'Water Monitor', 'Salamander'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#1e293b', l: '#fdba74', b: '#0f172a', s: '#ea580c', t: '#334155' }, grid: ["................","................","................","..........bbbb..",".........bddddb.","....bbbbbddbdddb","..bbppddppddppdb",".bddppddppddppdb","bpppddppddppddpb","bdddppddppddppdb",".bbbddppppddbbb.","...bddb..bddb...","...bbbb..bbbb...","................","................","................"] } },
  // 960. Water Monitor
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Water Monitor', 'Anole', 'Komodo Dragon', 'Newt'], answer: 0,
    pixelArt: { palette: { p: '#3f6212', d: '#1a2e05', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#0284c7' }, grid: ["................","................","...........bbbb.","..........bppppb",".........bppbppb","........bppppbb.","....bbbbplpppb..","..bbppplppplpb..",".bplppplppplpb..","bpppddppppppdb..","ssbbddddddddbbss","stttttttttttttts","sstttsstttssttss","................","................","................"] } },
  // 961. Komodo Dragon
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Komodo Dragon', 'Lizard', 'Skink', 'Alligator'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#a8a29e', b: '#0f172a', s: '#facc15', t: '#57534e' }, grid: ["................","................",".........bbbb...","........bplppb..",".......bplpbppbs","....bbbbplppppbs","..bbplllppppddb.",".bplppppppppddb.","bpppddddppppddb.","bppdbpppddddppb.","bddb.bppb..bppb.",".bb..bddb..bddb.",".....bbbb..bbbb.","................","................","................"] } },
  // 962. Skink
  { type: 'DRAGON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Skink', 'Gila Monster', 'Salamander', 'Caiman'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#fde047', b: '#0f172a', s: '#2563eb', t: '#60a5fa' }, grid: ["................","................","................","...........bbb..",".........bbplpb.",".......bbplpbbpb",".....bbplllppppb","...bbssplllpppb.","..bssttppppppbb.",".bssttbbppppb...","bsstb..bpb.bpb..","bstb...bbb.bbb..",".bb.............","................","................","................"] } },
  // 963. Boa
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Boa', 'Sea Snake', 'Viper', 'Blind Snake'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#b91c1c', t: '#92400e' }, grid: ["................",".....bbbbbb.....","....bplppddb....","...bppbppddpb...","....bbbbppdb....","...bbddppppbb...","..bppddppddppb..",".bpppddppddpppb.",".bppbbbbbbbbppb.",".bppbppddppbppb.","..bpppddppddpb..","..bssssppddppb..","...bbssssssbb...",".....bbbbbb.....","................","................"] } },
  // 964. Cobra
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cobra', 'Python', 'Rattlesnake', 'Jerboa'], answer: 0,
    pixelArt: { palette: { p: '#a16207', d: '#451a03', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#ca8a04' }, grid: [".....bbbbbb.....","....bppppppb....","...bppbpbbppb...","..bpppplllpppb..",".bppdlplllpldpb.",".bppdlplllpldpb.","..bpppplllpppb..","...bbpplllpbb...",".....bplllb.....","...bbbplllbbb...","..bppppplppppb..",".bpppddddddpppb.",".bppddddddddppb.","..bbbbbbbbbbbb..","................","................"] } },
  // 965. Mamba
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mamba', 'Viper', 'Blind Snake', 'Wild Boar'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#14532d', l: '#86efac', b: '#0f172a', s: '#1e293b', t: '#ef4444' }, grid: ["................","........bbbb....",".......bplppb...","......bplpbssb..","......bpppbsstb.","......bplpbbbb..",".....bplpdb.....","....bplppdb.....","....bpppddb.....",".....bbppddb....","...bbbpppddb....","..bplppppddb....",".bppppddddb.....","..bbbbbbbb......","................","................"] } },
  // 966. Krait
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Krait', 'Rattlesnake', 'Jerboa', 'Boa'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#1e293b', l: '#fef08a', b: '#0f172a', s: '#eab308', t: '#ef4444' }, grid: ["................","................","....bbbbbb......","...bddbdddb.....","..tbdpddddb.....","...bbbppddb.....",".....bddppb.....","....bddppddb....","...bddppddppb...","..bddppddppddb..",".bddppddppddppb.",".bppddppddppddb.","..bbbbbbbbbbbb..","................","................","................"] } },
  // 967. Sea Snake
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea Snake', 'Blind Snake', 'Wild Boar', 'Cobra'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#1e293b', l: '#e2e8f0', b: '#0f172a', s: '#38bdf8', t: '#0284c7' }, grid: ["................","................","................","..........bbbb..",".........bddppb.","........bddbppb.","....bbbbppddbb..","..bbddppddppb...",".bppddppddpb....","bdddppddppb.....","bdddppdbbb..ssss",".bbbbbb..sstttts","ssssssstttttttts","stttttttttttttts","................","................"] } },
  // 968. Python
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Python', 'Jerboa', 'Boa', 'Mamba'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 969. Viper
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Viper', 'Wild Boar', 'Cobra', 'Krait'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 970. Rattlesnake
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Rattlesnake', 'Boa', 'Mamba', 'Sea Snake'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 971. Blind Snake
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Blind Snake', 'Cobra', 'Krait', 'Python'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 972. Platypus
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Platypus', 'Chipmunk', 'Meerkat', 'Mouse Deer'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 973. Echidna
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Echidna', 'Marmot', 'Weasel', 'Hippopotamus'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 974. Kangaroo
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Kangaroo', 'Gar', 'Trout', 'Cichlid'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 975. Koala
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Koala', 'Badger', 'Wombat', 'American Black Bear'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 976. Wombat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wombat', 'Wolverine', 'Brown Bear', 'Asiatic Black Bear'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 977. Tasmanian Devil
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tasmanian Devil', 'Beaver', 'Raccoon', 'Llama'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 978. Opossum
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Opossum', 'Bilby', 'Kinkajou', 'Vicuna'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 979. Anteater
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Anteater', 'Leaf Insect', 'Fly', 'Stink Bug'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 980. Tamandua
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tamandua', 'Fruit Bat', 'Warthog', 'Aardvark'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 981. Two-toed Sloth
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Two-toed Sloth', 'Vampire Bat', 'Wild Goat', 'Wild Horse'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 982. Three-toed Sloth
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Three-toed Sloth', 'Colugo', 'Wild Sheep', 'Zebra'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 983. Armadillo
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Armadillo', 'Shrew', 'Musk Deer', 'Donkey'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 984. Chinese Pangolin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chinese Pangolin', 'Hedgehog', 'Moose', 'Tapir'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 985. Giant Pangolin
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Giant Pangolin', 'Ice Bug', 'Bee', 'Pheasant'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 986. Cape Pangolin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cape Pangolin', 'Golden Mole', 'Deer', 'Wobbegong'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 987. African Tree Pangolin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['African Tree Pangolin', 'Mole', 'Giraffe', 'Platypus'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 988. Four-toed Pangolin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Four-toed Pangolin', 'Civet', 'Okapi', 'Echidna'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 989. Indian Pangolin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Indian Pangolin', 'Meerkat', 'Mouse Deer', 'Tasmanian Devil'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 990. Rabbit
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Rabbit', 'Weasel', 'Hippopotamus', 'Opossum'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 991. Hare
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hare', 'Otter', 'Arabian Camel', 'Tamandua'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 992. Pika
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pika', 'Ferret', 'Bactrian Camel', 'Two-toed Sloth'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 993. Jerboa
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Jerboa', 'Krait', 'Python', 'Rattlesnake'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 994. Mouse
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mouse', 'Raccoon', 'Llama', 'Armadillo'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 995. Rat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Rat', 'Kinkajou', 'Vicuna', 'Chinese Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 996. Gerbil
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gerbil', 'Pig', 'Guanaco', 'Cape Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 997. Hamster
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hamster', 'Warthog', 'Aardvark', 'African Tree Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 998. Vole
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Vole', 'Wild Goat', 'Wild Horse', 'Four-toed Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 999. Dormouse
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dormouse', 'Wild Sheep', 'Zebra', 'Indian Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1000. Squirrel
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Squirrel', 'Musk Deer', 'Donkey', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1001. Chipmunk
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chipmunk', 'Moose', 'Tapir', 'Hare'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1002. Marmot
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Marmot', 'Reindeer', 'Hyrax', 'Pika'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1003. Prairie Dog
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Prairie Dog', 'Aardwolf', 'Dingo', 'Clouded Leopard'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1004. Porcupine
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Porcupine', 'Giraffe', 'Platypus', 'Rat'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1005. Chinchilla
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chinchilla', 'Okapi', 'Echidna', 'Gerbil'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1006. Guinea Pig
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Guinea Pig', 'Mouse Deer', 'Tasmanian Devil', 'Hamster'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1007. Beaver
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Beaver', 'Hippopotamus', 'Opossum', 'Vole'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1008. Elephant Shrew
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Elephant Shrew', 'Coelacanth', 'Millipede', 'Cricket'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1009. Proboscis Monkey
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Proboscis Monkey', 'Chimpanzee', 'Orangutan', 'Slow Loris'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1010. Macaque
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Macaque', 'Bonobo', 'Human', 'Tarsier'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1011. Mandrill
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mandrill', 'Gibbon', 'Aye Aye', 'Proboscis Monkey'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1012. Spider Monkey
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spider Monkey', 'Scorpion', 'Daddy long legs', 'Mite'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..d..........d..",".d..d..pp..d..d.",".d...dplpd...d..","..d..ppbbpp..d..","...dppppppppd...","..d..pppppp..d..",".d..dppddppd..d.",".d.d..pppp..d.d.","..d....dd....d..","................","................","................","................","................","................"] } },
  // 1013. Pygmy Marmoset
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pygmy Marmoset', 'Human', 'Tarsier', 'Mandrill'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1014. Tree Kangaroo
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tree Kangaroo', 'Yellow Tang', 'Crocodile', 'Electric Eel'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 1015. Bilby
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bilby', 'Wild Horse', 'Four-toed Pangolin', 'Beaver'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1016. Red Handed Tamarin
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Red Handed Tamarin', 'Tarsier', 'Mandrill', 'Chimpanzee'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1017. Gorilla
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gorilla', 'Proboscis Monkey', 'Pygmy Marmoset', 'Bonobo'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1018. Chimpanzee
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chimpanzee', 'Macaque', 'Red Handed Tamarin', 'Gibbon'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1019. Bonobo
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bonobo', 'Mandrill', 'Gorilla', 'Orangutan'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1020. Gibbon
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gibbon', 'Pygmy Marmoset', 'Chimpanzee', 'Human'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1021. Orangutan
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Orangutan', 'Red Handed Tamarin', 'Bonobo', 'Aye Aye'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1022. Human
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Human', 'Gorilla', 'Gibbon', 'Slow Loris'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1023. Lemur
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lemur', 'Martin', 'Black Swan', 'Crane'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 1024. Aye Aye
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Aye Aye', 'Bonobo', 'Human', 'Proboscis Monkey'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1025. Slow Loris
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Slow Loris', 'Gibbon', 'Aye Aye', 'Macaque'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1026. Tarsier
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tarsier', 'Orangutan', 'Slow Loris', 'Mandrill'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................",".....pppppp.....","....ppllllpp....","....plbllblp....","....ppllllpp....","...pppppppppp...","..pp.ppllpp.pp..",".pp..ppllpp..pp.",".p...pppppp...p.",".....pp..pp.....",".....pp..pp.....","....ddd..ddd....","................","................","................","................"] } },
  // 1027. Tree Shrew
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tree Shrew', 'Three-toed Sloth', 'Chipmunk', 'Weasel'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1028. Fruit Bat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fruit Bat', 'Armadillo', 'Marmot', 'Otter'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1029. Vampire Bat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Vampire Bat', 'Chinese Pangolin', 'Porcupine', 'Ferret'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1030. Colugo
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Colugo', 'Cape Pangolin', 'Chinchilla', 'Skunk'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1031. Flying Lemur
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Flying Lemur', 'Grasshopper', 'Flea', 'Bed Bug'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1032. Shrew
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Shrew', 'Four-toed Pangolin', 'Beaver', 'Kinkajou'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1033. Hedgehog
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hedgehog', 'Indian Pangolin', 'Bilby', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1034. Tenrec
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tenrec', 'Rabbit', 'Tree Shrew', 'Warthog'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1035. Golden Mole
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Golden Mole', 'Hare', 'Fruit Bat', 'Wild Goat'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1036. Mole
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mole', 'Pika', 'Vampire Bat', 'Wild Sheep'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1037. Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cat', 'Bobcat', 'Red Fox', 'Tiger'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1038. Lion
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Lion', 'Serval Cat', 'Arctic Fox', 'Leopard'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1039. Tiger
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tiger', 'Ocelot', 'Fennec Fox', 'Jaguar'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1040. Leopard
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leopard', 'Hyena', 'Jackal', 'Snow Leopard'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1041. Jaguar
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Jaguar', 'Aardwolf', 'Dingo', 'Clouded Leopard'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1042. Snow Leopard
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Snow Leopard', 'Domestic Dog', 'Bat-eared Fox', 'Puma'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1043. Clouded Leopard
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Clouded Leopard', 'African Wild Dog', 'Cattle', 'Cheetah'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1044. Puma
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Puma', 'Maned Wolf', 'Prairie Dog', 'African Lynx'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1045. Cheetah
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cheetah', 'Coyote', 'Cat', 'Asian Golden Cat'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1046. African Lynx
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['African Lynx', 'Red Fox', 'Lion', 'Chinese Mountain Cat'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1047. Asian Golden Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Asian Golden Cat', 'Arctic Fox', 'Tiger', 'Domestic Cat'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1048. Chinese Mountain Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chinese Mountain Cat', 'Fennec Fox', 'Leopard', 'Jungle Cat'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1049. Domestic Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Domestic Cat', 'Jackal', 'Jaguar', 'Pallas\'s Cat'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1050. Jungle Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Jungle Cat', 'Dingo', 'Snow Leopard', 'Sand Cat'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1051. Pallas's Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pallas\'s Cat', 'Bat-eared Fox', 'Clouded Leopard', 'Black-footed Cat'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1052. Sand Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sand Cat', 'Cattle', 'Puma', 'Wildcat'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1053. Black-footed Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Black-footed Cat', 'Prairie Dog', 'Cheetah', 'Leopard Cat'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1054. Wildcat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wildcat', 'Cat', 'African Lynx', 'Canadian Lynx'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1055. Fishing Cat
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fishing Cat', 'Goby', 'Wrasse', 'Boxfish'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................","......pppp......","....ppllllpp....","...plpppppppd..t","..plbpppsppppdtt","..plllppsppppdtt","...llllpppppd..t","....dddddddd....","......dddd......","................","................","................","................","................","................"] } },
  // 1056. Leopard Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leopard Cat', 'Tiger', 'Chinese Mountain Cat', 'Eurasian Lynx'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1057. Canadian Lynx
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Canadian Lynx', 'Leopard', 'Domestic Cat', 'Bobcat'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1058. Iberian Lynx
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Iberian Lynx', 'Jaguar', 'Jungle Cat', 'Serval Cat'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1059. Eurasian Lynx
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Eurasian Lynx', 'Snow Leopard', 'Pallas\'s Cat', 'Ocelot'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1060. Bobcat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bobcat', 'Clouded Leopard', 'Sand Cat', 'Hyena'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1061. Serval Cat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Serval Cat', 'Puma', 'Black-footed Cat', 'Aardwolf'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1062. Ocelot
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ocelot', 'Cheetah', 'Wildcat', 'Domestic Dog'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1063. Civet
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Civet', 'Ferret', 'Bactrian Camel', 'Two-toed Sloth'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1064. Mongoose
  { type: 'FLYING', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mongoose', 'Pelican', 'Hornbill', 'Finch'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","......pppp......",".....plbbpp.....","....ttpppppp....","......ppppppd...",".....plllppppd..","....plllpsspppd.",".....lllppppppdd","......ddddddd..d",".......t...t....","......tt..tt....","................","................","................","................","................"] } },
  // 1065. Meerkat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Meerkat', 'Raccoon', 'Llama', 'Armadillo'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1066. Hyena
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hyena', 'Domestic Cat', 'Eurasian Lynx', 'Red Fox'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1067. Aardwolf
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Aardwolf', 'Jungle Cat', 'Bobcat', 'Arctic Fox'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1068. Domestic Dog
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Domestic Dog', 'Pallas\'s Cat', 'Serval Cat', 'Fennec Fox'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1069. African Wild Dog
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['African Wild Dog', 'Sand Cat', 'Ocelot', 'Jackal'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1070. Gray Wolf
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gray Wolf', 'Tiger Shark', 'Zebra Shark', 'Bamboo Shark'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 1071. Maned Wolf
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Maned Wolf', 'Wildcat', 'Aardwolf', 'Bat-eared Fox'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1072. Coyote
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Coyote', 'Leopard Cat', 'Domestic Dog', 'Cattle'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1073. Red Fox
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Red Fox', 'Canadian Lynx', 'African Wild Dog', 'Prairie Dog'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1074. Arctic Fox
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Arctic Fox', 'Iberian Lynx', 'Maned Wolf', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1075. Fennec Fox
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Fennec Fox', 'Eurasian Lynx', 'Coyote', 'Lion'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1076. Jackal
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Jackal', 'Bobcat', 'Red Fox', 'Tiger'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1077. Brown Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Brown Bear', 'Wombat', 'Asiatic Black Bear', 'Polar Bear'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1078. American Black Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['American Black Bear', 'Brown Bear', 'Sun Bear', 'Sloth Bear'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1079. Asiatic Black Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Asiatic Black Bear', 'American Black Bear', 'Polar Bear', 'Spectacled Bear'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1080. Sun Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sun Bear', 'Asiatic Black Bear', 'Sloth Bear', 'Red Panda'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1081. Giant Panda
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Giant Panda', 'Grasshopper', 'Flea', 'Bed Bug'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1082. Polar Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Polar Bear', 'Sloth Bear', 'Red Panda', 'Wolverine'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1083. Sloth Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sloth Bear', 'Spectacled Bear', 'Badger', 'Koala'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1084. Spectacled Bear
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spectacled Bear', 'Red Panda', 'Wolverine', 'Wombat'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1085. Red Panda
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Red Panda', 'Badger', 'Koala', 'Brown Bear'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1086. Weasel
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Weasel', 'Wild Horse', 'Four-toed Pangolin', 'Beaver'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1087. Otter
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Otter', 'Zebra', 'Indian Pangolin', 'Bilby'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1088. Ferret
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Ferret', 'Donkey', 'Rabbit', 'Tree Shrew'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1089. Badger
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Badger', 'Brown Bear', 'Asiatic Black Bear', 'Polar Bear'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1090. Skunk
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Skunk', 'Hyrax', 'Pika', 'Vampire Bat'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1091. Wolverine
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wolverine', 'Asiatic Black Bear', 'Polar Bear', 'Spectacled Bear'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".pp..pp.........",".pppppp.........",".pbppbp.........",".ppppppp........",".ppplpppppppp...",".ppplppppppppd..",".ppppppppppppd..",".ppppppppppppd..",".ppp.pp..pp.pp..",".ddd.dd..dd.dd..","................","................","................","................","................"] } },
  // 1092. Raccoon
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Raccoon', 'Platypus', 'Rat', 'Shrew'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1093. Kinkajou
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Kinkajou', 'Echidna', 'Gerbil', 'Hedgehog'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1094. Elephant Seal
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Elephant Seal', 'Butterfly', 'Manta Ray', 'African Elephant'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1095. Monk Seal
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Monk Seal', 'Orca', 'Beluga', 'Spotted Seal'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1096. Dingo
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dingo', 'Jaguar', 'Jungle Cat', 'Bobcat'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1097. Bat-eared Fox
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bat-eared Fox', 'Snow Leopard', 'Pallas\'s Cat', 'Serval Cat'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#0f172a', t: '#facc15' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1098. Spotted Seal
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Spotted Seal', 'Porpoise', 'Dugong', 'Sea Lion'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1099. Leopard Seal
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Leopard Seal', 'Beluga', 'Monk Seal', 'Pacific Walrus'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1100. Harp Seal
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Harp Seal', 'Narwhal', 'Spotted Seal', 'Blue Whale'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1101. Sea Lion
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sea Lion', 'Manatee', 'Leopard Seal', 'Humpback Whale'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1102. Pacific Walrus
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pacific Walrus', 'Dugong', 'Harp Seal', 'Right Whale'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1103. Pig
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Pig', 'Four-toed Pangolin', 'Beaver', 'Raccoon'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1104. Wild Boar
  { type: 'POISON', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wild Boar', 'Sea Snake', 'Viper', 'Blind Snake'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","....pppp........","...plbppd.......","...pppppd.......","......pppspp....","........pppspp..",".....pppspppd...","...pppspppd.....","..pppsppd.......","...pppppspp.....",".....dddddd.....","................","................","................","................","................"] } },
  // 1105. Warthog
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Warthog', 'Rabbit', 'Tree Shrew', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1106. Cattle
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Cattle', 'Pallas\'s Cat', 'Serval Cat', 'Arctic Fox'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................",".p..p...........",".pppp...........",".pbpp...........",".ppppp..........","..pppspppppp..p.","..pppsppppppd.p.","..plllppppppdp..","..ppppppppppd...","..pp.pp..pp.p...","..pp.pp..pp.p...","..dd.dd..dd.d...","................","................","................","................"] } },
  // 1107. Wild Goat
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wild Goat', 'Pika', 'Vampire Bat', 'Wild Sheep'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1108. Antelope
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Antelope', 'Coelacanth', 'Millipede', 'Cricket'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1109. Wild Sheep
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wild Sheep', 'Rat', 'Shrew', 'Moose'], answer: 0,
    pixelArt: { palette: { p: '#16a34a', d: '#14532d', l: '#bbf7d0', b: '#0f172a', s: '#facc15', t: '#22c55e' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1110. Musk Deer
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Musk Deer', 'Gerbil', 'Hedgehog', 'Reindeer'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1111. Moose
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Moose', 'Hamster', 'Tenrec', 'Deer'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1112. Reindeer
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Reindeer', 'Vole', 'Golden Mole', 'Giraffe'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1113. Deer
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Deer', 'Dormouse', 'Mole', 'Okapi'], answer: 0,
    pixelArt: { palette: { p: '#78716c', d: '#44403c', l: '#e7e5e4', b: '#0f172a', s: '#a8a29e', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1114. Giraffe
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Giraffe', 'Squirrel', 'Civet', 'Mouse Deer'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#78350f', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1115. Okapi
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Okapi', 'Chipmunk', 'Meerkat', 'Hippopotamus'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1116. Mouse Deer
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Mouse Deer', 'Marmot', 'Weasel', 'Arabian Camel'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef9c3', b: '#0f172a', s: '#0f172a', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1117. Hippopotamus
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hippopotamus', 'Porcupine', 'Otter', 'Bactrian Camel'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1118. Arabian Camel
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Arabian Camel', 'Chinchilla', 'Ferret', 'Alpaca'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1119. Bactrian Camel
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bactrian Camel', 'Guinea Pig', 'Skunk', 'Llama'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1120. Alpaca
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Alpaca', 'Beaver', 'Raccoon', 'Vicuna'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1121. Llama
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Llama', 'Bilby', 'Kinkajou', 'Guanaco'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1122. Vicuna
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Vicuna', 'Tree Shrew', 'Pig', 'Aardvark'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1123. Guanaco
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Guanaco', 'Fruit Bat', 'Warthog', 'Wild Horse'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1124. Blue Whale
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Blue Whale', 'Sea Lion', 'Sperm Whale', 'Porpoise'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1125. Gray Whale
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Gray Whale', 'Zebra Shark', 'Bamboo Shark', 'Whale Shark'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................",".......p........","......ppp.......",".....ppppp......","..ppppppppppp...",".plllllppppppp.p","plbbpppppppppddp","pllllllllpppppdp","..llllllllllpp.p","....dd....dd....","................","................","................","................","................","................"] } },
  // 1126. Humpback Whale
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Humpback Whale', 'Blue Whale', 'Chinese White Dolphin', 'Narwhal'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1127. Right Whale
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Right Whale', 'Humpback Whale', 'Bottlenose Dolphin', 'Manatee'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1128. Sperm Whale
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Sperm Whale', 'Right Whale', 'Porpoise', 'Dugong'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1129. Orca
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Orca', 'Sperm Whale', 'Beluga', 'Monk Seal'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1130. Chinese White Dolphin
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Chinese White Dolphin', 'Orca', 'Narwhal', 'Spotted Seal'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1131. Bottlenose Dolphin
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Bottlenose Dolphin', 'Chinese White Dolphin', 'Manatee', 'Leopard Seal'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1132. Porpoise
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Porpoise', 'Bottlenose Dolphin', 'Dugong', 'Harp Seal'], answer: 0,
    pixelArt: { palette: { p: '#dc2626', d: '#991b1b', l: '#fecaca', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1133. Beluga
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Beluga', 'Porpoise', 'Monk Seal', 'Sea Lion'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1134. Narwhal
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Narwhal', 'Beluga', 'Spotted Seal', 'Pacific Walrus'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1135. Aardvark
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Aardvark', 'Ferret', 'Bactrian Camel', 'Three-toed Sloth'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1136. Wild Horse
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Wild Horse', 'Skunk', 'Alpaca', 'Armadillo'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1137. Zebra
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Zebra', 'Raccoon', 'Llama', 'Chinese Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#ffffff', b: '#0f172a', s: '#ffffff', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1138. Donkey
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Donkey', 'Kinkajou', 'Vicuna', 'Cape Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1139. Tapir
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Tapir', 'Pig', 'Guanaco', 'African Tree Pangolin'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#94a3b8', t: '#f59e0b' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1140. Black Rhinoceros
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Black Rhinoceros', 'Carp', 'Pelican', 'Aye Aye'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#0f172a', s: '#475569', t: '#f59e0b' }, grid: ["................","..pppppp........",".plllllpp.......",".plbppppppppp...",".pppppplpppppp..",".p..ppppppppppd.",".p..ppppppppppd.",".p..ppppppppppd.","....ppp..pp.pp..","....ppp..pp.pp..","....ddd..dd.dd..","................","................","................","................","................"] } },
  // 1141. White Rhinoceros
  { type: 'GROUND', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['White Rhinoceros', 'Minnow', 'Cormorant', 'Slow Loris'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#e2e8f0', t: '#38bdf8' }, grid: ["................","..pppppp........",".plllllpp.......",".plbppppppppp...",".pppppplpppppp..",".p..ppppppppppd.",".p..ppppppppppd.",".p..ppppppppppd.","....ppp..pp.pp..","....ppp..pp.pp..","....ddd..dd.dd..","................","................","................","................","................"] } },
  // 1142. Hyrax
  { type: 'NORMAL', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Hyrax', 'Wild Sheep', 'Zebra', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#e9d5ff', b: '#0f172a', s: '#f472b6', t: '#facc15' }, grid: ["................","..pp............",".plbpp..........",".pppppp.........","..ppppp.........","..pppsppppppp...","..pppspppppppd..","..plllpppppppd..","..pppppppppppd..","..pp.pp..pp.pp..","..pp.pp..pp.pp..","..dd.dd..dd.dd..","................","................","................","................"] } },
  // 1143. Manatee
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Manatee', 'Blue Whale', 'Orca', 'Beluga'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#fed7aa', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1144. Dugong
  { type: 'WATER', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Dugong', 'Humpback Whale', 'Chinese White Dolphin', 'Narwhal'], answer: 0,
    pixelArt: { palette: { p: '#0284c7', d: '#075985', l: '#bae6fd', b: '#0f172a', s: '#38bdf8', t: '#facc15' }, grid: ["................","................",".....pppppp.....","...pplllllppp...","..plpppppppppp..",".plbpppppppppp.p",".pllllllllllppdp","..llllllllllppdp","....dddddddd...p","................","................","................","................","................","................","................"] } },
  // 1145. African Elephant
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['African Elephant', 'Moth', 'Butterflyfish', 'Asiatic Elephant'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fce7f3', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
  // 1146. Asiatic Elephant
  { type: 'BUG', difficulty: 2, q: 'Which animal or organism is shown in this 16x16 graphic?', options: ['Asiatic Elephant', 'Ant', 'Coelacanth', 'Millipede'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#f59e0b' }, grid: ["................","....d......d....",".....d.pp.d.....","......pbbp......","..lll.pppp.lll..",".llllpsssspllll.","..lll.pppp.lll..",".....dppppd.....","....d..dd..d....","...d...dd...d...","................","................","................","................","................","................"] } },
];