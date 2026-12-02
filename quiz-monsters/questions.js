/********************************************************************
 * questions.js
 * Regional Trivia Question Banks:
 * 1. OG_REGION_QUESTIONS: Very easy questions across all 18 types
 * 2. EAST_ASIA_QUESTIONS: Chinese character (Hanzi) questions across all 18 types
 * (Original scientific trivia questions preserved in comments below)
 ********************************************************************/
const VISUAL_QUESTIONS = [
  // --- Food (50 QUESTIONS: #1 - #50) ---
  // 1. Apple
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Apple', 'Banana', 'Grapes', 'Carrot'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: [".......bb.......","......btbssss...",".....btbsssss...","...bbbbbssss....","..bppppppbbb....",".bpllpppppppb...","bplllppppppppb..","bplppppppppppdb.","bppppppppppppddb","bppppppppppppddb","bpppppppppppdddb",".bppppppppppdddb.",".bddddddddddddb.","..bdddddddddddb.","...bbbb..bbbb...","................"] } },
  // 2. Banana
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Banana', 'Lemon', 'Cheese', 'Corn'], answer: 0,
    pixelArt: { palette: {p:"#facc15",d:"#cca714",l:"#a16207",b:"#a16207",s:"#14532d",t:"#166534"}, grid: ["................","................","................","......llll......",".......lllll....",".......pbdllll..","......ppdpdplll.",".....ppddppbll..","....ppddpppdp...",".ppppddpppddp...","..ppddppppdpp...","..dddppppdpp....","...ppppddpp.....","....pddpppp.....","......pppp......","................"]} },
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
  // 15. Rice Ball (Onigiri)
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Rice Ball', 'Sandwich', 'Dumpling', 'Tofu'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#1e293b', t: '#334155' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bpppbbbbbbpppb.","bppppbsssssbpppb","bppppbsssssbppdb","bpppdpbssssbpddb",".bdddbsssssbddb.","..bbbbbbbbbbbb..","................","................"] } },
  // 16. Donut
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Donut', 'Bagel', 'Cookie', 'Pancake'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#d97706', l: '#fde047', b: '#0f172a', s: '#38bdf8', t: '#ffffff' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppplppppspppb.","bppppppppppppppb","bppsppbbbbppplpb","bpppppbbbbpppppb","bdppppbbbbppppdb","bddppppppppppddb",".bddddppppddddb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................"] } },
  // 17. Noodle Bowl (Ramen)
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
  // 26. Bread Loaf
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
  // 32. Shrimp (Prawn)
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Shrimp', 'Crab', 'Fish', 'Lobster'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#f8fafc', b: '#0f172a', s: '#fda4af', t: '#fef08a' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppddppppddppb.","bpppbpppppppbppb","bpppb..bbbbppppb",".bppb.....bddddb","..bbb....bppppb.",".........bddddb.","........bppppb..","....bb..bddddb..","...bppbbppppb...","...bddddddddb...","....bbbbbbbb....","................","................","................"] } },
  // 33. Crab
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Crab', 'Lobster', 'Spider', 'Shrimp'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#991b1b', l: '#fef08a', b: '#0f172a', s: '#fca5a5', t: '#ffffff' }, grid: [".bb..........bb.","bppb........bppb","bpppbb....bbpppb",".bpppbppppbpppb.","..bbppbpbbppbb..","...bppppppppb...","..bppppppppppb..",".bbpddddddddpbb.","bpb.bdddddddb.bp","bb...bb..bb...bb","................","................","................","................","................","................"] } },
  // 34. Fish
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Fish', 'Whale', 'Shark', 'Dolphin'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["................","......bbbb......","....bbssssbb..bb","..bbppppppppbbpb",".bpptbpppppppppb","bpppppppppppddpb","bppplllllllppdpb",".bddddddddddddbb","....bbddddbb..bb","......bbbb......","................","................","................","................","................","................"] } },
  // 35.Cupcake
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
  // 39. Chocolate Bar
  { type: 'DARK', difficulty: 1, q: 'What is this?', options: ['Chocolate', 'Waffle', 'Brick', 'Book'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#92400e', b: '#0f172a', s: '#ef4444', t: '#f8fafc' }, grid: ["...bbbbbbbbbb...","...bllbllbllb...","...bpdbpdbpdb...","...bbbbbbbbbb...","...bllbllbllb...","...bpdbpdbpdb...","...bbbbbbbbbb...","..bttttttttttb..","..bssssssssssb..","..bssssssssssb..","..bssssssssssb..","..bssssssssssb..","...bbbbbbbbbb...","................","................","................"] } },
  // 40. Pancake Stack
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Pancakes', 'Hamburger', 'Sandwich', 'Cake'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#78350f', t: '#f8fafc' }, grid: ["......bbbb......","....bbllllbb....","..bbssssssssbb..",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bddddddddddddb.",".bppppppppppppb.",".bddddddddddddb.","tttttttttttttttt",".bbbbbbbbbbbbbb.","................","................","................","................","................"] } },
  // 41. Waffle
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Waffle', 'Cookie', 'Toast', 'Cheese'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#fef3c7', t: '#78350f' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpddppddppddpb.",".bpddppddppddpb.",".bppppppllllppb.",".bpddppllllddpb.",".bpddppddppddpb.",".bppppppppppppb.",".bpddppddppddpb.",".bppppppppppppb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 42. Sandwich
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Sandwich', 'Cake', 'Toast', 'Burger'], answer: 0,
    pixelArt: { palette: { p: '#fef3c7', d: '#d97706', l: '#ffffff', b: '#0f172a', s: '#22c55e', t: '#ef4444' }, grid: ["................","..bbbbbbbbbbbb..",".bddddddddddddb.",".bppppppppppppb.","..bppppppppppb..","..bssssssssssb..","..bttttttttttb..","..bppppppppppb..",".bppppppppppppb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 43. Dumpling (Gyoza / Bao)
  { type: 'DRAGON', difficulty: 1, q: 'What is this?', options: ['Dumpling', 'Garlic', 'Cloud', 'Egg'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#fde68a', t: '#94a3b8' }, grid: ["................","................","......bbbb......","....bbppppbb....","..bbptpptppbb...",".bppllllllllppb.","bppllllllllllppb","bppppppppppppppb","bppppppppppppddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................","................"] } },
  // 44. Coffee Cup
  { type: 'DARK', difficulty: 1, q: 'What is this?', options: ['Coffee', 'Soup', 'Juice', 'Milk'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#78350f', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["....s...s.......","...s...s........","................",".bbbbbbbbbbbb...","bllllllllllllbbb","bppppppppppppbpb","bppppppppppppbpb","bppppppppppppbbb",".bppppppppddpb..","..bdddddddddb...","...bbbbbbbbb....","bbbbbbbbbbbbbbbb","................","................","................","................"] } },
  // 45. Milk Carton
  { type: 'ICE', difficulty: 1, q: 'What is this?', options: ['Milk', 'Juice', 'Water', 'Soda'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#38bdf8', l: '#ffffff', b: '#0f172a', s: '#0284c7', t: '#cbd5e1' }, grid: [".....bbbbbb.....","....bppppppb....","...bppddddppb...","..bbbbbbbbbbbb..","..bppppppppppb..","..bdddddddddddb.","..bdddddddddddb.","..bppppppppppb..","..bppddddddppb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 46. Orange Juice
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Orange Juice', 'Tea', 'Coffee', 'Soup'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#ea580c', l: '#e0f2fe', b: '#0f172a', s: '#ef4444', t: '#fde047' }, grid: ["..........sss...",".........ss.....","........ss......","...bbbbbbbbbb...","...bllllllllb...","...bppppppppb...","...bppptttppb...","...bppppppppb...","...bpppppppddb..","...bppppppdddb..","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  // 47. Bubble Tea (Boba)
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Bubble Tea', 'Coffee', 'Smoothie', 'Soda'], answer: 0,
    pixelArt: { palette: { p: '#fde68a', d: '#d97706', l: '#fef3c7', b: '#0f172a', s: '#f472b6', t: '#451a03' }, grid: [".......bbb......",".......bsb......","...bbbbbsbbbbb..","..blllllllllllb.","...bpppppppppb..","...bpplllllppb..","...bpppppppppb..","...bptpbptpbpb..","...bpbptpbptpb..","...bttbttbttdb..","....bbbbbbbbb...","................","................","................","................","................"] } },
  // 48. Birthday Cake
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Cake', 'Pie', 'Pudding', 'Bread'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#f472b6', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#fbcfe8' }, grid: ["....l...l...l...","....s...s...s...","....b...b...b...","..bbbbbbbbbbbb..",".bppppppppppppb.",".bppddsddsddppb.",".bddddddddddddb.",".bttttttttttttb.",".bddddddddddddb.","bbbbbbbbbbbbbbbb","................","................","................","................","................","................"] } },
  // 49. Popcorn
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Popcorn', 'French Fries', 'Cupcake', 'Ice Cream'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f8fafc', l: '#fde047', b: '#0f172a', s: '#facc15', t: '#dc2626' }, grid: ["....bbbbbbbb....","..bbllllslllbb..",".bllllslllllllb.",".bbbbbbbbbbbbbb.","..bppddppddppb..","..bppddppddppb..","..bppddppddppb..","...bpddppddpb...","...bpddppddpb...","...bpddppddpb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 50. Avocado
  { type: 'GRASS', difficulty: 1, q: 'What is this?', options: ['Avocado', 'Pear', 'Kiwi', 'Mango'], answer: 0,
    pixelArt: { palette: { p: '#84cc16', d: '#14532d', l: '#bef264', b: '#0f172a', s: '#78350f', t: '#a16207' }, grid: ["......bbbb......","....bbddddbb....","...bdppppppdb...","..bdppllllppdb..","..bdpllllllppdb.",".bdppbbbbllllpdb",".bdpbsstssbllpdb",".bdpbsstssbllpdb",".bdppbbbbblllpdb","..bdpppppppppdb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
    // --- COLORS (15 QUESTIONS: #51 - #65) ---
  { type: 'FIRE', difficulty: 1, q: 'What color is this?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'WATER', difficulty: 1, q: 'What color is this?', options: ['Blue', 'Red', 'Yellow', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#3b82f6', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'GRASS', difficulty: 1, q: 'What color is this?', options: ['Green', 'Purple', 'Red', 'Pink'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#16a34a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'ELECTRIC', difficulty: 1, q: 'What color is this?', options: ['Yellow', 'Blue', 'Black', 'Purple'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#eab308', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'FIRE', difficulty: 1, q: 'What color is this?', options: ['Orange', 'Green', 'Blue', 'Gray'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'POISON', difficulty: 1, q: 'What color is this?', options: ['Purple', 'Yellow', 'Green', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#9333ea', d: '#581c87', l: '#d8b4fe', b: '#0f172a', s: '#7e22ce', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'FAIRY', difficulty: 1, q: 'What color is this?', options: ['Pink', 'Brown', 'Green', 'Black'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#0f172a', s: '#ec4899', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What color is this?', options: ['Brown', 'Blue', 'Pink', 'White'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'DARK', difficulty: 1, q: 'What color is this?', options: ['Black', 'White', 'Yellow', 'Pink'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#020617', l: '#475569', b: '#64748b', s: '#0f172a', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bssssssssssssb.",".bsllllsssssssb.",".bslllssssssssb.",".bslssssssssssb.",".bssssssssssssb.",".bssssssssssssb.",".bsssssssssssddb",".bssssssssssdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What color is this?', options: ['White', 'Black', 'Red', 'Purple'], answer: 0,
    pixelArt: { palette: { p: '#ffffff', d: '#cbd5e1', l: '#f8fafc', b: '#0f172a', s: '#e2e8f0', t: '#94a3b8' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'STEEL', difficulty: 1, q: 'What color is this?', options: ['Gray', 'Red', 'Green', 'Yellow'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#64748b', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'ICE', difficulty: 1, q: 'What color is this?', options: ['Cyan', 'Red', 'Brown', 'Orange'], answer: 0,
    pixelArt: { palette: { p: '#06b6d4', d: '#0e7490', l: '#a5f3fc', b: '#0f172a', s: '#22d3ee', t: '#ffffff' }, grid: ["................","..bbbbbbbbbbbb..",".bppppppppppppb.",".bpllllpppppppb.",".bplllppppppppb.",".bplppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppddb",".bppppppppppdddb",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Gold Coin', 'Silver Key', 'Red Apple', 'Blue Gem'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".bllppppppppllb.","blppbbbbbbbbpplb","blppbssssssbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbddddddbppdb",".blppbbbbbbppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................"] } },
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Rainbow', 'Cloud', 'Lightning', 'Moon'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f97316', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#3b82f6' }, grid: ["................","....pppppppp....","..ppddddddddpp..",".pddllllllllldp.","pdlssssssssssldp","pdsttttttttttsdp","pdt..bbbbbb..tdp","dst..........tsd","................","................","................","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Paint Palette', 'Clock', 'Plate', 'Cookie'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#92400e', l: '#ef4444', b: '#0f172a', s: '#22c55e', t: '#3b82f6' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppplllppppppb.","bpppllllpppssppb","bpppppppppplsspb","bpppptttpppppppb","bpppplttppbbbppb",".bppppppppb.bppb","..bbpppppppbbbb.","....bbbbbbbb....","................","................","................","................","................","................"] } },

  // --- BODY PARTS (25 QUESTIONS: #66 - #90) ---
  { type: 'PSYCHIC', difficulty: 1, q: 'What body part is this?', options: ['Eye', 'Ear', 'Nose', 'Mouth'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#1d4ed8', t: '#ffffff' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppllllssppppb.","bpplltbbsslppppb","bppllbbsbslppppb","bpplllssssppppdb",".bpppppppppppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Ear', 'Eye', 'Hand', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blpppppppplb..",".blppbbbbbbpplb.",".blppbddddbpplb.",".blppbdsbsbpplb.",".blppbbssbbpplb.","..blpppbpppppdb.","...bpppbbppppdb.","...bppddddppdb..","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Nose', 'Ear', 'Eye', 'Thumb'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".......bb.......","......bllb......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppllllppppb..",".bppppppppppppb.",".bppbbppppbbppb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................"] } },
  { type: 'FAIRY', difficulty: 1, q: 'What body part is this?', options: ['Mouth / Lips', 'Eye', 'Ear', 'Hand'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#ffffff', b: '#0f172a', s: '#fda4af', t: '#881337' }, grid: ["................","................","..bbbb....bbbb..",".bppppb..bppppb.","bppppppbbppppppb","bllllllllllllllb","bttttttttttttttb",".bppppppppppppb.","..bppddddddppb..","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................"] } },
  { type: 'POISON', difficulty: 1, q: 'What body part is this?', options: ['Tongue', 'Tooth', 'Knee', 'Finger'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#fda4af', b: '#0f172a', s: '#ffffff', t: '#9f1239' }, grid: ["................","..bbbbbbbbbbbb..",".bssssssssssssb.",".bttttttttttttb.","..bbppppppppbb..","...bpppddpppb...","...bpppddpppb...","...bpppddpppb...","...bpplddllpb...","....bppddppb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  { type: 'ROCK', difficulty: 1, q: 'What body part is this?', options: ['Tooth', 'Bone', 'Skull', 'Nail'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbbb....bbbb..",".bllllb..bllllb.","bppppppbbppppppb","bppppppppppppppb","bppppppppppppppb","bpppppppppppppdb",".bpppppppppppdb.",".bppppbbbbpppdb.","..bpppbbbbppdb..","..bpppb..bppdb..","...bppb..bpdb...","...bbb....bbb...","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Hand', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bb.bb.bb....","...bppbppbppb...","...bppbppbppb.bb","bb.bppbppbppbbpb","bpbbppppppppbppb","bppbpppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bppppppppppdb.","..bdddddddddddb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Fist', 'Foot', 'Head', 'Elbow'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["................","...bbbbbbbbbb...","..bppbppbppbpb..",".bppbppbppbpppb.",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppbbbbpppppb.",".bppppppppppppb.","..bppppppppppdb.","...bdddddddddb..","....bdddddddb...","....bbbbbbbbb...","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Pointing Finger', 'Foot', 'Nose', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["......bbbb......",".....bllllb.....",".....bppppb.....",".....bppppb.....",".....bppppbbbb..","...bbbppppbppb..","..bppbppppppppb.","..bpppppppppppb.","..bppppppppppdb.","...bppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What gesture / body part is this?', options: ['Thumbs Up', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: [".....bbbb.......","....bllllb......","....bppppb......","....bppppb......","....bppppbbbbbb.","..bbbppppppppppb","..bpppppppppppbb","..bppppppppppppb","..bpppppppppppbb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Foot', 'Hand', 'Ear', 'Arm'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["....bbbb........","...bppppb.......","...bppppb.......","...bppppb.......","...bppppb.......","...bppppbbbb....","...bppppppppbb..","..bpppppppppppbb","..bpppppppppbppb","...bddddddddbbbb","....bbbbbbbb....","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Arm / Bicep', 'Leg', 'Neck', 'Back'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["...bbbb.........","..bppppb........","..bppppb........",".bpppppb..bbbb..",".bppppbb.bllllb.",".bpppb..bppppppb",".bppppbbpppppppb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Leg', 'Arm', 'Finger', 'Neck'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".....bbbbbb.....","....bppppppb....","....bppppppb....","....bppddppb....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....","....bppppppbb...","....bddddddddb..","....bbbbbbbbbb..","................","................","................","................","................"] } },
  { type: 'PSYCHIC', difficulty: 1, q: 'What organ is this?', options: ['Brain', 'Heart', 'Lungs', 'Stomach'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#db2777', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppddppppddppb.","bpppllddpplllppb","bpppddppppddpppb","bppddppddppddppb","bppppddddddppppb",".bppppppppppppb.","..bbddddddddbb..","......bddddb....",".......bbbb.....","................","................","................","................","................"] } },
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Heart', 'Brain', 'Apple', 'Strawberry'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbb....bbbb..",".bppppb..bppppb.","bplllppbbppppppb","bplllppppppppppb","bplppppppppppppb","bppppppppppppddb",".bppppppppppddb.","..bppppppppddb..","...bppppppddb...","....bppppddb....",".....bppddb.....","......bddb......",".......bb.......","................","................"] } },
  { type: 'FLYING', difficulty: 1, q: 'What organ is this?', options: ['Lungs', 'Heart', 'Brain', 'Liver'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#fecdd3', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: [".......bb.......",".......bsb......","...bbbbbsbbbbb..","..bppppbsbppppb.",".bpplppb.bpplppb","bppppppb.bpppppb","bppppppb.bpppppb","bpppppdb.bpddddb","bppdddb...bddddb",".bbbbb.....bbbbb","................","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What body part is this?', options: ['Bone', 'Tooth', 'Stick', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbb......bbb..",".blllb....blllb.",".bppppbbbbppppb.","..bbppppppppbb..","....bppppppb....","....bppppppb....","....bppppppb....","....bppppppb....","..bbppppppppbb..",".bppppbbbbppppb.",".bddddb....bdddd",".bbbbb......bbbb","................","................","................","................"] } },
  { type: 'GHOST', difficulty: 1, q: 'What is this?', options: ['Skull', 'Tooth', 'Egg', 'Helmet'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbppppbbpppb","bppbbbbppbbbbppb","bppppppppppppppb",".bpppppbbpppppb.","..bbppppppppbb..","...bpbbppbbpb...","...bddddddddb...","....bbbbbbbb....","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Hair', 'Hat', 'Shoes', 'Gloves'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#fed7aa', t: '#d97706' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbbbbbbbpppb","bppbssssssssbppb","bppbssbppbssbppb","bppbssssssssbppb","bppbssttttssbppb",".bbbssssssssbbb.","....bbbbbbbb....","................","................","................","................","................"] } },
  { type: 'POISON', difficulty: 1, q: 'What organ is this?', options: ['Stomach', 'Brain', 'Eye', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#be185d', l: '#fecdd3', b: '#0f172a', s: '#f43f5e', t: '#fda4af' }, grid: [".....bbb........","....bpppb.......","....bpppb.......","....bpppb.bbbb..","...bppppbbppppb.","..bpplllpppppppb",".bpplllppppppppb",".bppppppppppppdb","..bppppppppppddb","...bddddddddddb.","....bbbbbbbppdb.","..........bbbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Mustache', 'Eyebrow', 'Mouth', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#92400e', t: '#d97706' }, grid: ["................","................","................","................","...bbbb..bbbb...","..bllllbbllllb..",".bppppppppppppb.","bbppppppppppppbb","bdddddb..bdddddb",".bbbbb....bbbbb.","................","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Footprint', 'Handprint', 'Leaf', 'Shoe'], answer: 0,
    pixelArt: { palette: { p: '#475569', d: '#1e293b', l: '#94a3b8', b: '#0f172a', s: '#334155', t: '#cbd5e1' }, grid: ["...bb.bb.bb.....","..bppbpdbppb.bb.","...bb.bb.bb..bpb","....bbbbbbbb....","...bppppppppb...","...bppppppppb...","....bppppppb....","....bppddddb....","....bdddddddb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................"] } },
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Teardrop / Water Drop', 'Fire', 'Leaf', 'Rock'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#7dd3fc', t: '#ffffff' }, grid: [".......bb.......","......bppb......",".....bppppb.....","....bplppppb....","...bpllpppppb...","...bpllpppppb...","..bpplppppppdb..","..bpppppppppddb.","..bpppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Knee / Bent Leg', 'Hand', 'Ear', 'Eye'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["..bbbb..........",".bppppb.........",".bppppppbb......","..bpppppplbb....","...bppppppplb...","....bbbbppppb...",".......bppppb...",".......bppppb...","......bpppppb...","......bdddddb...","......bbbbbbb...","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Smile / Face', 'Hand', 'Foot', 'Heart'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blppbppppppbpppb","bpppbbppppbbpppb","bppppppppppppppb","bpppbppppppbpppb","bppppbbbbbbppppb",".bppppppppppppb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },

  // --- ANIMALS (60 QUESTIONS: #91 - #150) ---
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Dog', 'Cat', 'Cow', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bddddb..bddddb.",".bdppppbbppppdb.",".bdppbppppbppdb.","..bpppllllpppp..","...bpplbblppp...","....bppbsppb....","....bbbbbbbb....","...bssssssssb...","..bppppppppppb..","..bpp..bb..ppb..","..bbb..bb..bbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Cat', 'Dog', 'Mouse', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fef3c7', b: '#0f172a', s: '#f472b6', t: '#ffffff' }, grid: ["..bb........bb..",".bpsb......bspb.",".bppbbbbbbbbppb.",".bppppppppppppb.",".bppbppppppbppb.",".bppppssssppppb.","..bllllllllllb..","...bbbbbbbbbb...","...bppppppppb.bb","...bppppppppb.bp","...bpp....ppb.bp","...bbb....bbbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Mouse', 'Cat', 'Bear', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f472b6', b: '#0f172a', s: '#cbd5e1', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bllllb..bllllb.",".blppppbbpppplb.","..bppppppppppb..","..bppbppppbppb..","...bpppsspppp...","....bppllppb..bb","...bppppppppb.bl","...bppppppppbbl.","....bb....bb....","................","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Rabbit', 'Dog', 'Fox', 'Bear'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#f472b6', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["...bbb....bbb...","..bplpb..bplpb..","..bplpb..bplpb..","..bplpb..bplpb..","...bppbbbbppb...","..bppppppppppb..","..bppppssppppb..","..bppppllppppb..","...bppppppppb...","..bppppppppppb..","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Fox', 'Wolf', 'Cat', 'Rabbit'], answer: 0,
    pixelArt: { palette: { p: '#ea580c', d: '#9a3412', l: '#f8fafc', b: '#0f172a', s: '#1e293b', t: '#fde047' }, grid: ["..bb........bb..",".bssb......bssb.",".bpppbbbbbbpppb.",".bppppppppppppb.",".bppbppppppbppb.",".blllpppppppllb.","..bllllbbllllb..","...bllllllllb...","...bppppppppb.bb","...bppppppppbbll","...bss....ssb.bb","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Bear', 'Lion', 'Pig', 'Monkey'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bppppb..bppppb.",".bpppppbbpppppb.",".bppppppppppppb.",".bppbppppppbppb.",".bppplllllllppb.","..bppllbllbppb..","...bllllllllb...","..bppppppppppb..","..bppppppppppb..","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Panda', 'Koala', 'Bear', 'Zebra'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#22c55e', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bddddb..bddddb.",".bddddbbbbddddb.",".bppppppppppppb.",".bpddbppppbddpb.",".bpddbppppbddpb.","..bppppbbppppb..","...bppppppppb...","..bdddddddddddb.","..bddppppppdddb.","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................"] } },
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Koala', 'Panda', 'Monkey', 'Sloth'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#1e293b', t: '#22c55e' }, grid: [".bbbb......bbbb.","bllllb....bllllb","blpppbbbbbbppplb","blpppppppppppplb",".bppbssssssbppb.","..bppssssssppb..","..bppppppppppb..","...bllllllllb...","..bppppppppppb..","..bpp..bb..ppb..","...bb......bb...","................","................","................","................","................"] } },
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Lion', 'Tiger', 'Bear', 'Fox'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#92400e', t: '#ffffff' }, grid: ["...bbbbbbbbbb...","..bssssssssssb..",".bssppppppppssb.","bsspbppppppbssb.","bssppllllllppssb","bsspppbppbpppssb",".bssssssssssssb.","..bbssssssssbb..","...bppppppppb...","...bpp....ppb...","...bbb....bbb...","................","................","................","................","................"] } },
  { type: 'FIRE', difficulty: 1, q: 'What animal is this?', options: ['Tiger', 'Lion', 'Cheetah', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#f472b6', t: '#fde047' }, grid: ["..bbbb....bbbb..",".bppppbbbbppppb.",".bpddppppppddpb.",".bppppddddppppb.",".bpddbppppbddpb.",".blllpssssplllb.","..bllllllllllb..","...bppppppppb...","..bppddppddppb..","..bpp..bb..ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Elephant', 'Rhino', 'Hippo', 'Cow'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#f472b6', t: '#cbd5e1' }, grid: [".bbbbbbbbbbbbbb.","bppppppppppppppb","bpssppbppbpppssb","bpsspppppppppssb","bpssppbppppbppsb",".bbbb.bllllb.bbb","......bppppb....","......bppppb....","......bppppbb...",".......bddddb...",".......bbbbbb...","................","................","................","................","................"] } },
  { type: 'PSYCHIC', difficulty: 1, q: 'What animal is this?', options: ['Giraffe', 'Horse', 'Camel', 'Deer'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#92400e', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["...bb..bb.......","...bsbbssb......","..bpppppppb.....","..bppbppppb.....","...bppppbb......","....bppdb.......","....bdppb.......","....bppdbbbbb...","...bpppddppppb..","...bppddddpppb..","...bpp....pppb..","...bbb....bbbb..","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Zebra', 'Horse', 'Donkey', 'Cow'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#0f172a', l: '#cbd5e1', b: '#0f172a', s: '#475569', t: '#ffffff' }, grid: ["...bbbb.........","..bddddb........",".bppddppb.......",".bppbpddb.......","..bppddpbbbb....","..bddppddpppb...","..bppddppddpb...","..bpp....pppb...","..bdd....dddb...","..bbb....bbbb...","................","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Monkey', 'Bear', 'Dog', 'Sloth'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#f59e0b', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbppppppppbb..","bbppllbppbllppbb","blppllllllllppbl","bbppplllllllppbb","..bllllllllllb..","...bbbbbbbbbb...","...bppppppppb.bb","..bppppppppppbpb","...bpp....ppb.bb","...bbb....bbb...","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Cow', 'Pig', 'Sheep', 'Horse'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#0f172a', l: '#f472b6', b: '#0f172a', s: '#fde047', t: '#cbd5e1' }, grid: ["..ss........ss..",".bssbbbbbbbbssb.",".bpppddddddpppb.",".bppppddddppppb.",".bppbppppppbppb.",".bllllllllllllb.",".bllbbllllbbllb.","..bllllllllllb..","...bbbbbbbbbb...","...bppddddppb...","...bbb....bbb...","................","................","................","................","................"] } },
  { type: 'FAIRY', difficulty: 1, q: 'What animal is this?', options: ['Pig', 'Cow', 'Hamster', ' Hippo'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#0f172a', s: '#be185d', t: '#ffffff' }, grid: ["..bbbb....bbbb..",".bppddb..bddppb.",".bppppbbbbppppb.",".bppppppppppppb.",".bppbppppppbppb.",".bpppllllllppppb","..bpplbssblpppb.","..bpplllllllppb.","...bpppppppppb..","...bpp....pppb..","...bbb....bbbb..","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What animal is this?', options: ['Sheep', 'Cloud', 'Goat', 'Dog'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#ffffff' }, grid: ["...bbbbbbbbbb...","..bppppppppppb..",".bppbbbbbbbbppb.","bppddddddddddppb","bppddpbppppbddpb","bppddddddddddppb",".bppddddddddppb.","..bppppppppppb..","...bdd....ddb...","...bbb....bbb...","................","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Horse', 'Cow', 'Deer', 'Camel'], answer: 0,
    pixelArt: { palette: { p: '#b45309', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#78350f', t: '#fde68a' }, grid: ["...bbbb.........","..bppddb........",".bppplddb.......",".bppbppddb......","..bppppddbbbb...","...bpppddppppb..","..bpppppppppppb.","..bpppppppppppb.","..bpp......pppb.","..bdd......dddb.","..bbb......bbbb.","................","................","................","................","................"] } },
  { type: 'ROCK', difficulty: 1, q: 'What animal is this?', options: ['Goat', 'Sheep', 'Cow', 'Pig'], answer: 0,
    pixelArt: { palette: { p: '#d6d3d1', d: '#57534e', l: '#f8fafc', b: '#0f172a', s: '#a16207', t: '#fde047' }, grid: ["..ss........ss..","..bssbbbbbbssb..","...bppppppppb...","...bppbppbppb...","....bppppppb....","....bllllllb....",".....bddddb.....","...bbppppppbb...","..bppppppppppb..","..bpp......ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Deer', 'Horse', 'Goat', 'Giraffe'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#451a03', t: '#ffffff' }, grid: [".ss..ss..ss..ss.","..ssss....ssss..","...bbbbbbbbbb...","..bppppppppppb..","..bppbppppbppb..","...bppllllppb...","....bppppppb....","...bppppppppb...","..bppptpptpppb..","..bpp......ppb..","..bbb......bbb..","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Camel', 'Horse', 'Giraffe', 'Llama'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["..bbbb..........",".bppppb..bbbb...",".bppbpbb.bppppb.","..bpppbb.bppppb.","...bpppbpppppppb","...bpppppppppppb","...bpppppppppppb","...bpp......pppb","...bpp......pppb","...bbb......bbbb","................","................","................","................","................","................"] } },
  { type: 'FIGHTING', difficulty: 1, q: 'What animal is this?', options: ['Kangaroo', 'Rabbit', 'Deer', 'Fox'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#fef3c7', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["...bb....bb.....","..bppbbbbppb....","..bppbppbppb....","...bppppppb.....","....bppppb......","...bppplllb.....","..bppplllllb.bb.","..bpppplllpbbpb.","...bpppppppppb..","...bdddd..ddbb..","..bbbbbb........","................","................","................","................","................"] } },
  { type: 'WATER', difficulty: 1, q: 'What animal is this?', options: ['Hippo', 'Rhino', 'Pig', 'Whale'], answer: 0,
    pixelArt: { palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#0f172a', s: '#f8fafc', t: '#f472b6' }, grid: ["..bbb......bbb..",".bpppbbbbbbpppb.",".bppbppppppbppb.",".bllllllllllllb.","bllbppppppppbllb","bllllllllllllllb","blssllllllllsslb",".bbbbbbbbbbbbbb.","..bdddd..ddddb..","...bbbb..bbbb...","................","................","................","................","................","................"] } },
  { type: 'ROCK', difficulty: 1, q: 'What animal is this?', options: ['Rhino', 'Hippo', 'Elephant', 'Bull'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#1e293b' }, grid: [".......bb.......","......bllb..bb..",".....blllb.bppb.","....bblllbbppppb","...bpppppppppppb","...bppbppppppppb","..bppppddddppppb","..bddddddddddddb","...bdd......ddb.","...bbb......bbb.","................","................","................","................","................","................"] } },
  { type: 'DARK', difficulty: 1, q: 'What animal is this?', options: ['Wolf', 'Fox', 'Cat', 'Bear'], answer: 0,
    pixelArt: { palette: { p: '#64748b', d: '#1e293b', l: '#cbd5e1', b: '#0f172a', s: '#facc15', t: '#f8fafc' }, grid: ["..bb........bb..",".bddb......bddb.",".bpppbbbbbbpppb.",".bppbsbppbspppb.",".bpppllllllppppb","..bllllllllllb..","...bllllllllb...","..bppppppppppb..","..bpppddddppppb.","..bdd......dddb.","..bbb......bbbb.","................","................","................","................","................"] } },
  { type: 'GRASS', difficulty: 1, q: 'What animal is this?', options: ['Squirrel', 'Mouse', 'Rabbit', 'Cat'], answer: 0,
    pixelArt: { palette: { p: '#c2410c', d: '#7c2d12', l: '#fed7aa', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: [".........bbbb...","..bb..bb.bpppb..",".bppbbppb.bpppb.",".bppbppb..bpppb.","..bppppb..bpppb.","..bppllb.bppppb.","..bpplllbbppppb.","...bpppppppppb..","...bpp....ppbb..","...bbb....bbb...","................","................","................","................","................","................"] } },
  { type: 'GROUND', difficulty: 1, q: 'What animal is this?', options: ['Hedgehog', 'Porcupine', 'Mouse', 'Turtle'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#fde68a', b: '#0f172a', s: '#b45309', t: '#ffffff' }, grid: ["................","....bb.bb.bb....","..bbppbpdbppbb..",".bppddppppddppb.","bppddppppppddppb","bllllllppppddppb","bllblllbppppddpb",".bllllllpppppdb.","..bbbbbbbbbbbb..","...bb......bb...","................","................","................","................","................","................"] } },
  { type: 'DARK', difficulty: 1, q: 'What animal is this?', options: ['Bat', 'Crow', 'Owl', 'Spider'], answer: 0,
    pixelArt: { palette: { p: '#4c1d95', d: '#1e1b4b', l: '#a855f7', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["................","bb...bb..bb...bb","bpb..bppppb..bpb","bppbbpsbbspbbppb","bppppppppppppppb","bpddddppppddddpb",".b..bbddddbb..b.","......b..b......","................","................","................","................","................","................","................","................"] } },
  { type: 'DARK', difficulty: 1, q: 'What bird is this?', options: ['Owl', 'Eagle', 'Duck', 'Parrot'], answer: 0,
    pixelArt: { palette: { p: '#92400e', d: '#451a03', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#ffffff' }, grid: ["..bbb......bbb..",".bddddbbbbddddb.",".bdlllllllllldb.",".bdllbppbllbldb.",".bdlllssllllldb.","..bppppppppppb..",".bppddddddddppb.",".bppdlllllldppb.","..bppppppppppb..","...bddddddddb...","....ss....ss....","................","................","................","................","................"] } },
  { type: 'FLYING', difficulty: 1, q: 'What bird is this?', options: ['Eagle', 'Duck', 'Chicken', 'Penguin'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#ca8a04' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blllbppblllb..","..blllsssslllb..",".bbbbbssssbbbbb.","bppppppppppppppb","bppppddddddppppb",".bb..bddddb..bb.",".....bddddb.....",".....ss..ss.....","................","................","................","................","................","................"] } },
  { type: 'WATER', difficulty: 1, q: 'What bird is this?', options: ['Duck', 'Chicken', 'Penguin', 'Swan'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#f97316', t: '#22c55e' }, grid: ["....bbbbbb......","...bppppppb.....","..bppbppppb.....","..bpppppsssb....","...bppppbbbb....","..bbppppppppbb..",".bppppddddppppb.",".bppppddddppppb.","..bddddddddddb..","....ss....ss....","...sss....sss...","................","................","................","................","................"] } },
  { type: 'NORMAL', difficulty: 1, q: 'What bird is this?', options: ['Chicken / Rooster', 'Duck', 'Owl', 'Crow'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: [".....bllb.......","....bllllb......","...bppppppb.....","...bppbpppb.....","...bpppppssb....","...bpppllbbb....","..bppppppppppb..",".bppppddddppppb.","..bdddddddddddb.","....ss....ss....","...sss....sss...","................","................","................","................","................"] } },
  { type: 'ICE', difficulty: 1, q: 'What bird is this?', options: ['Penguin', 'Duck', 'Owl', 'Seagull'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#f97316' }, grid: ["....bbbbbbbb....","...bppppppppb...","..bpppbppbpppb..","..bppppssppppb..",".bppppllllppppb.","bppllllllllllppb","bppllllllllllppb",".bpllllllllllpb.","..bdddddddddddb.","...ttt....ttt...","................","................","................","................","................","................"] } },
    // --- WORLD FLAGS (50 QUESTIONS: #124 - #173) ---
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
  // Add more image/pixel-art questions here following the same structure
    // --- SHAPES, CLOCKS, DICE, MATH & ARROWS (50 QUESTIONS: #174 - #223) ---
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
  // 181. Cross / Plus
  { type: 'FIGHTING', difficulty: 1, q: 'What shape is this?', options: ['Cross', 'Triangle', 'Circle', 'Diamond'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bppppppppppppb.",".bbbbbppppbbbbb.",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bbbbbb.....","................"] } },
  // 182. Crescent Moon
  { type: 'DARK', difficulty: 1, q: 'What shape is this?', options: ['Crescent', 'Circle', 'Square', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","......bbbbb.....","....bbpppppb....","...bppppppbb....","..bppppppb......",".bppppppb.......",".bpppppb........",".bpppppb........",".bpppppb........",".bppppppb.......","..bppppppb......","...bppppppbb....","....bbpppppb....","......bbbbb.....","................","................"] } },
  // 183. Star
  { type: 'FAIRY', difficulty: 1, q: 'What shape is this?', options: ['Star', 'Circle', 'Square', 'Hexagon'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......","......bppb......",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.","..bppppppppppb..","...bppppppppb...","....bppppppb....","...bppppppppb...","...bpppbbpppb...","..bpppbb..bppb..","..bppb....bppb..","..bbb......bbb..","................"] } },
  // 184. Clock 1:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['1:00', '2:00', '3:00', '6:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppsppplpppb","bppppppspplppppb","bppppppsplpppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 185. Clock 2:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['2:00', '3:00', '4:00', '8:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppsppplpppb","bppppppspllppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 186. Clock 3:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['3:00', '9:00', '6:00', '12:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbllllpppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 187. Clock 4:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['4:00', '5:00', '2:00', '10:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppppppllppppb",".bppppppppplppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 188. Clock 5:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['5:00', '4:00', '7:00', '11:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppppplppppppb",".bppppppplppppb.",".bpppppppplpppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 189. Clock 6:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['6:00', '12:00', '3:00', '9:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bpppppplpppppppb",".bppppplppppppb.",".bppppplppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 190. Clock 7:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['7:00', '5:00', '8:00', '1:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppplppppppppb",".bpppplpppppppb.",".bppplppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 191. Clock 8:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['8:00', '7:00', '10:00', '4:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppppppbbppppppb","bppppllppppppppb",".bpplpppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 192. Clock 9:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['9:00', '3:00', '6:00', '12:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppspppppppb","bppppppspppppppb","bppplllbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 193. Clock 10:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['10:00', '11:00', '8:00', '2:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bpplpppspppppppb","bppplppspppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 194. Clock 11:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['11:00', '10:00', '1:00', '5:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bpppplpspppppppb","bppppplspppppppb","bppppplspppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 195. Clock 12:00
  { type: 'ELECTRIC', difficulty: 1, q: 'What time is shown on this clock?', options: ['12:00', '6:00', '3:00', '9:00'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#2563eb', t: '#facc15' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppppppppppppb.",".bpppppsppppppb.","bppppppspppppppb","bppppppplppppppb","bppppppplppppppb","bppppppbbppppppb","bppppppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bbppppppppbb..","....bbbbbbbb....","................","................"] } },
  // 196. Die 1
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['1', '2', '3', '5'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpppplllpppb..","..bpppplllpppb..","..bpppplllpppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 197. Die 2
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['2', '1', '3', '4'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbpppppppb..","..bpbbpppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpppppppbbpb..","..bpppppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 198. Die 3
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['3', '2', '5', '6'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbpppppppb..","..bpbbpppppppb..","..bppppppppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppppb..","..bpppppppbbpb..","..bpppppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 199. Die 4
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['4', '2', '5', '6'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 200. Die 5
  { type: 'NORMAL', difficulty: 1, q: 'What number is on this die?', options: ['5', '4', '6', '3'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppppb..","..bpbbppppbbpb..","..bpbbppppbbpb..","..bppppppppppb..","..bbbbbbbbbbbb..","................","................"] } },
  // 201. Die 6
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
  // 214. Up Arrow
  { type: 'FLYING', difficulty: 1, q: 'What direction does this arrow point?', options: ['Up', 'Down', 'Left', 'Right'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".......bb.......","......bppb......",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppppppppppb..",".bppppppppppppb.",".bbbbbppppbbbbb.",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bbbbbb.....","................","................"] } },
  // 215. Down Arrow
  { type: 'GROUND', difficulty: 1, q: 'What direction does this arrow point?', options: ['Down', 'Up', 'Left', 'Right'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".bbbbbppppbbbbb.",".bppppppppppppb.","..bppppppppppb..","...bppppppppb...","....bppppppb....",".....bppppb.....","......bppb......",".......bb.......","................","................"] } },
  // 216. Left Arrow
  { type: 'ELECTRIC', difficulty: 1, q: 'What direction does this arrow point?', options: ['Left', 'Right', 'Up', 'Down'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1d4ed8', l: '#93c5fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","......bb........",".....bppb.......","....bpppb.......","...bppppbbbbbbb.","..bpppppppppppb.",".bppppppppppppb.",".bppppppppppppb.","..bpppppppppppb.","...bppppbbbbbbb.","....bpppb.......",".....bppb.......","......bb........","................","................"] } },
  // 217. Right Arrow
  { type: 'ELECTRIC', difficulty: 1, q: 'What direction does this arrow point?', options: ['Right', 'Left', 'Up', 'Down'], answer: 0,
    pixelArt: { palette: { p: '#f59e0b', d: '#b45309', l: '#fde047', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","........bb......",".......bppb.....",".......bpppb....",".bbbbbbbppppb...",".bpppppppppppb..",".bppppppppppppb.",".bppppppppppppb.",".bpppppppppppb..",".bbbbbbbppppb...",".......bpppb....",".......bppb.....","........bb......","................","................"] } },
  // 218. Checkmark
  { type: 'GRASS', difficulty: 1, q: 'What icon is this?', options: ['Checkmark', 'Cross (X)', 'Arrow', 'Star'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","............bbb.","...........bppb.","..........bppb..",".........bppb...","........bppb....",".bbb...bppb.....",".bppb.bppb......","..bppbppb.......","...bpppb........","....bppb........",".....bb.........","................","................","................"] } },
  // 219. Cross (X)
  { type: 'FIRE', difficulty: 1, q: 'What icon is this?', options: ['Cross (X)', 'Checkmark', 'Plus (+)', 'Circle'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","..bbb......bbb..","..bppb....bppb..","...bppb..bppb...","....bppbbppb....",".....bppppb.....","......bppb......","......bppb......",".....bppppb.....","....bppbbppb....","...bppb..bppb...","..bppb....bppb..","..bbb......bbb..","................","................"] } },
  // 220. Play Button
  { type: 'ELECTRIC', difficulty: 1, q: 'What media icon is this?', options: ['Play', 'Pause', 'Stop', 'Rewind'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","...bbb..........","...bppb.........","...bppppb.......","...bppppppb.....","...bppppppppb...","...bppppppppppb.","...bppppppppppb.","...bppppppppb...","...bppppppb.....","...bppppb.......","...bppb.........","...bbb..........","................","................"] } },
  // 221. Pause Button
  { type: 'STEEL', difficulty: 1, q: 'What media icon is this?', options: ['Pause', 'Play', 'Stop', 'Fast Forward'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","...bbbb..bbbb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bppb..bppb...","...bbbb..bbbb...","................","................"] } },
  // 222. Stop Button
  { type: 'FIRE', difficulty: 1, q: 'What media icon is this?', options: ['Stop', 'Play', 'Pause', 'Record'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","................","...bbbbbbbbbb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bbbbbbbbbb...","................","................","................"] } },
  // 223. Wi-Fi Signal
  { type: 'ELECTRIC', difficulty: 1, q: 'What icon is this?', options: ['Wi-Fi', 'Battery', 'Bluetooth', 'Volume'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#bae6fd', b: '#0f172a', s: '#ffffff', t: '#facc15' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppb......bppb.",".bbb..bbbb..bbb.","....bbppppbb....","...bppb..bppb...","...bbb....bbb...","......bbbb......",".....bppppb.....",".....bbbbbb.....","......bbbb......","......bppb......","......bbbb......","................"] } },
    // --- NATURE, WEATHER, OBJECTS & VEHICLES (50 QUESTIONS: #224 - #273) ---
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
    pixelArt: { palette: { p: '#64748b', d: '#334155', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["................",".......bb.......","......bllb......",".....bllllb.....",".....bllllb.....","....bllssllb....","...bllppppllb...","...bppppppppb...","..bppppppppddb..",".bppppppppppddb.",".bppppppppppdddb","bpppppppppppdddb","bdddddddddddddddb","bbbbbbbbbbbbbbbb","................","................"] } },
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
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#38bdf8' }, grid: ["................","................",".bb....bb....bb.","bppb..bppb..bppb","bppb..bppb..bppb","bppbbbbppbbbbppb","bppppppppppppppb","bplpppppppppppdb","bpppsppptpppsppb","bppppppppppppddb","bdddddddddddddddb",".bbbbbbbbbbbbbb.","................","................","................","................"] } },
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
    pixelArt: { palette: { p: '#334155', d: '#1e293b', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#ef4444' }, grid: ["................","................",".....bbbbbb.....","....bppppppb....",".bbbbbbbbbbbbbb.","bpppppppppppttpb","bppppbbbbppppppb","bpppbllllbpppppb","bpppblsslbpppppb","bpppbllllbppppdb","bppppbbbbppppddb","bdddddddddddddddb",".bbbbbbbbbbbbbb.","................","................","................"] } },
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
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#38bdf8', b: '#0f172a', s: '#facc15', t: '#94a3b8' }, grid: ["................","................","................","....bbbbbbbb....","...bllllllllb...","..bllppppppplb..",".bbbbbbbbbbbbbb.","bppppppppppppppb","bsppppppppppppsb","bdddddddddddddddb",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................"] } },
  // 258. Bus
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Bus', 'Car', 'Train', 'Truck'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................","................",".bbbbbbbbbbbbbb.","bppppppppppppppb","bpllbpllbpllbppb","bpllbpllbpllbppb","bppppppppppppppb","bppppppppppppppb","bdddddddddddddddb",".bbttbbbbbbttbb.","..bttb....bttb..","...bb......bb...","................","................","................","................"] } },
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
    // --- MORE ANIMALS, SEA LIFE, BUGS & FOODS (50 QUESTIONS: #274 - #323) ---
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
  // 292. Clam / Shell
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
  // 310. Soup Bowl
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Soup', 'Coffee', 'Ramen', 'Salad'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#f97316', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["....l...l.......","...l...l........","................",".bbbbbbbbbbbbbb.","bddddssddddddddb","bbbbbbbbbbbbbbbb","bppppppppppppppb",".bppppppppppppb.","..bppppppppppb..","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 311. Salad Bowl
  { type: 'GRASS', difficulty: 1, q: 'What food is this?', options: ['Salad', 'Broccoli', 'Soup', 'Ramen'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#ef4444', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["................","....bbbbbbbb....","..bbppdpppppbb..",".bpppsppppdpppb.","bbbbbbbbbbbbbbbb","bllllllllllllllb",".bllllllllllllb.","..bttttttttttb..","...bbbbbbbbbb...","................","................","................","................","................","................","................"] } },
  // 312. Green Tea
  { type: 'GRASS', difficulty: 1, q: 'What drink is this?', options: ['Green Tea', 'Coffee', 'Milk', 'Juice'], answer: 0,
    pixelArt: { palette: { p: '#86efac', d: '#15803d', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#ffffff' }, grid: [".....l...l......","....l...l.......","................","...bbbbbbbbbb...","...bppppppppb...","...bllllllllb...","...bllllllllb...","...bllllllllb...","...blllllllsb...","...bssssssssb...","....bbbbbbbb....","................","................","................","................","................"] } },
  // 313. Soda Can
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Soda Can', 'Battery', 'Milk', 'Coffee'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bllllllllb...","...bllllllllb...","...bppppppppb...","...bppppppppb...","...bddddddddb...","...bssssssssb...","....bbbbbbbb....","................","................","................","................"] } },
  // 314. Honey Jar
  { type: 'BUG', difficulty: 1, q: 'What is this?', options: ['Honey', 'Jam', 'Milk', 'Cup'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: ["....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","..bppppppppppb..","..bplllppppppb..","..bppppppppddb..","..bppppppppddb..","..bppppppppddb..","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................","................","................"] } },
  // 315. Jam Jar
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
    pixelArt: { palette: { p: '#86efac', d: '#16a34a', l: '#bbf7d0', b: '#0f172a', s: '#22c55e', t: '#78350f' }, grid: ["......tttt......",".......tt.......","....bbbbbbbb....","..bbppdppdppbb..",".bppdppdppdpppb.",".bpdppdppdppdpb.",".bppdppdppdpppb.","..bbpdppdppdbb..","....bbbbbbbb....","................","................","................","................","................","................","................"] } }
];

const OG_REGION_QUESTIONS = [
  // --- NORMAL ---
  { type: 'NORMAL', difficulty: 1, q: 'How many legs does a pet dog have?', options: ['4', '2', '6', '8'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What sound does a house cat make?', options: ['Meow', 'Woof', 'Moo', 'Quack'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many days are in one week?', options: ['7', '5', '10', '12'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'In linguistics, what term describes a word that reads the same backward as forward?', options: ['Palindrome', 'Anagram', 'Homophone', 'Portmanteau'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of the following is a traditional primary color in paint and pigment mixing?', options: ['Red', 'Orange', 'Green', 'Purple'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many permanent teeth does an average healthy adult human have, including wisdom teeth?', options: ['32', '28', '30', '34'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'How many letters are in the modern English alphabet?', options: ['26', '24', '28', '25'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What literary term describes a word blending the sounds and meanings of two other words (e.g., "brunch")?', options: ['Portmanteau', 'Acronym', 'Euphemism', 'Idiom'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of these animals is commonly known as man\'s best friend?', options: ['Dog', 'Cat', 'Hamster', 'Parrot'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What figure of speech combines contradictory terms, such as "deafening silence"?', options: ['Oxymoron', 'Hyperbole', 'Metaphor', 'Onomatopoeia'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after January?', options: ['March', 'February', 'December', 'April'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after February?', options: ['April', 'January', 'March', 'May'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after March?', options: ['April', 'May', 'June', 'February'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after April?', options: ['June', 'March', 'July', 'May'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after May?', options: ['July', 'June', 'April', 'August'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after June?', options: ['May', 'August', 'July', 'September'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after July?', options: ['August', 'June', 'September', 'October'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after August?', options: ['October', 'November', 'July', 'September'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after September?', options: ['August', 'November', 'October', 'December'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after October?', options: ['December', 'November', 'September', 'January'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after November?', options: ['October', 'January', 'February', 'December'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after December?', options: ['January', 'February', 'November', 'March'], answer: 0 },

  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Monday?', options: ['Wednesday', 'Tuesday', 'Sunday', 'Thursday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Tuesday?', options: ['Thursday', 'Monday', 'Wednesday', 'Friday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Wednesday?', options: ['Tuesday', 'Friday', 'Saturday', 'Thursday'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Thursday?', options: ['Friday', 'Wednesday', 'Saturday', 'Monday'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Friday?', options: ['Sunday', 'Saturday', 'Thursday', 'Monday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Saturday?', options: ['Friday', 'Monday', 'Sunday', 'Tuesday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Sunday?', options: ['Tuesday', 'Saturday', 'Wednesday', 'Monday'], answer: 3 },

  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Spring?', options: ['Summer', 'Autumn', 'Winter', 'Fall'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Summer?', options: ['Winter', 'Spring', 'Autumn', 'Dry'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Autumn?', options: ['Spring', 'Summer', 'Monsoon', 'Winter'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Winter?', options: ['Summer', 'Spring', 'Autumn', 'Fall'], answer: 1 },

  // --- FIRE ---
  { type: 'FIRE', difficulty: 1, q: 'Is fire hot or cold?', options: ['Hot', 'Cold', 'Frozen', 'Wet'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What bright object in the sky gives us warmth during the day?', options: ['The Sun', 'The Moon', 'A Cloud', 'A Rainbow'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What do you use to put out a campfire?', options: ['Water', 'Paper', 'Dry leaves', 'Wood'], answer: 0 },

  // --- WATER ---
  { type: 'WATER', difficulty: 1, q: 'What animal lives and swims in the water?', options: ['Fish', 'Squirrel', 'Chicken', 'Camel'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What falls from clouds when it is raining?', options: ['Water', 'Sand', 'Rocks', 'Leaves'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What do we drink when we feel thirsty?', options: ['Water', 'Rocks', 'Sand', 'Paper'], answer: 0 },

  // --- GRASS ---
  { type: 'GRASS', difficulty: 1, q: 'What color is healthy grass on a lawn?', options: ['Green', 'Blue', 'Purple', 'Red'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What do plants need from the sky to grow?', options: ['Sunlight and rain', 'Toys', 'Shoes', 'rocks'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which part of a tree grows underground?', options: ['Roots', 'Leaves', 'Branches', 'Apples'], answer: 0 },

  // --- ELECTRIC ---
  { type: 'ELECTRIC', difficulty: 1, q: 'What bright flash appears in the sky during a thunderstorm?', options: ['Lightning', 'Snow', 'Fog', 'Rainbow'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What do you put inside a flashlight or TV remote to power it?', options: ['Batteries', 'Coins', 'Marbles', 'Cookies'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What do you flip on the wall to turn on a room light?', options: ['Light switch', 'Door handle', 'Window lock', 'Faucet'], answer: 0 },

  // --- ICE ---
  { type: 'ICE', difficulty: 1, q: 'What happens to water when it gets very, very cold?', options: ['It freezes into ice', 'It boils', 'It turns into fire', 'It disappears'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What cold white flakes fall from the sky in winter?', options: ['Snow', 'Sand', 'Leaves', 'Confetti'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What cold sweet treat do people eat on a cone in summer?', options: ['Ice cream', 'Hot soup', 'Toast', 'Oatmeal'], answer: 0 },

  // --- FIGHTING ---
  { type: 'FIGHTING', difficulty: 1, q: 'What part of your body do you use to kick a soccer ball?', options: ['Foot', 'Ear', 'Nose', 'Elbow'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Why do people exercise and play sports?', options: ['To stay strong and healthy', 'To fall asleep in class', 'To break their shoes', 'To get hungry'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What padded gear do boxers wear on their hands?', options: ['Boxing gloves', 'Mittens', 'Socks', 'Boots'], answer: 0 },

  // --- POISON ---
  { type: 'POISON', difficulty: 1, q: 'Should you ever eat wild mushrooms you find on the ground?', options: ['No, they can be poisonous', 'Yes, always', 'Only purple ones', 'Only at night'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Why should you wash your hands with soap before eating?', options: ['To wash away germs', 'To make your hands cold', 'To waste water', 'To paint your hands'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which slithering animal can sometimes have venomous fangs?', options: ['Snake', 'Rabbit', 'Pigeon', 'Goldfish'], answer: 0 },

  // --- GROUND ---
  { type: 'GROUND', difficulty: 1, q: 'What is a sandy beach covered with?', options: ['Sand', 'Carpet', 'Snow', 'Bricks'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What do you dig into when planting a garden?', options: ['Soil / Dirt', 'Clouds', 'Glass', 'Plastic'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What happens when dirt mixes with rain water?', options: ['It turns into mud', 'It turns into gold', 'It floats into space', 'It catches fire'], answer: 0 },

  // --- FLYING ---
  { type: 'FLYING', difficulty: 1, q: 'What body parts do birds use to fly in the sky?', options: ['Wings', 'Fins', 'Horns', 'Shells'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'Which machine flies passengers high above the clouds?', options: ['Airplane', 'Submarine', 'Train', 'Bicycle'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What covers a bird\'s body to help it fly and stay warm?', options: ['Feathers', 'Scales', 'Fur', 'Shell'], answer: 0 },

  // --- PSYCHIC ---
  { type: 'PSYCHIC', difficulty: 1, q: 'Which organ inside your head do you use to think and learn?', options: ['Brain', 'Stomach', 'Knee', 'Toe'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What do we experience in our minds while sleeping at night?', options: ['Dreams', 'Homework', 'Running', 'Cooking'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What is 5 + 5?', options: ['10', '8', '12', '55'], answer: 0 },

  // --- BUG ---
  { type: 'BUG', difficulty: 1, q: 'What colorful insect does a caterpillar turn into?', options: ['Butterfly', 'Beetle', 'Ant', 'Grasshopper'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'Which buzzing insect makes sweet honey?', options: ['Bee', 'Mosquito', 'Fly', 'Cricket'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'Which small red bug has black spots on its back?', options: ['Ladybug', 'Dragonfly', 'Moth', 'Wasp'], answer: 0 },

  // --- ROCK ---
  { type: 'ROCK', difficulty: 1, q: 'Is a rock hard or soft?', options: ['Hard', 'Soft like a pillow', 'Fluffy', 'Liquid'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What are small, smooth rocks found by a river called?', options: ['Pebbles', 'Boulders', 'Clouds', 'Leaves'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What giant landforms are made of towering rock?', options: ['Mountains', 'Puddles', 'Meadows', 'Ponds'], answer: 0 },

  // --- GHOST ---
  { type: 'GHOST', difficulty: 1, q: 'What holiday features carved pumpkins and spooky costumes?', options: ['Halloween', 'Valentine\'s Day', 'New Year\'s Day', 'Earth Day'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What dark shape follows you on the ground when the sun shines?', options: ['Your shadow', 'A puddle', 'A cloud', 'A rainbow'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What traditional sound does a cartoon ghost make?', options: ['Boo!', 'ribbit!', 'Cock-a-doodle-doo!', 'Chirp!'], answer: 0 },

  // --- DRAGON ---
  { type: 'DRAGON', difficulty: 1, q: 'In storybooks, what does a mythical dragon breathe from its mouth?', options: ['Fire', 'Bubbles', 'Confetti', 'Feathers'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What giant reptiles lived on Earth millions of years ago?', options: ['Dinosaurs', 'Puppies', 'Kittens', 'Hamsters'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Does a mythical flying dragon have wings?', options: ['Yes', 'No, it has wheels', 'No, it has fins only', 'No'], answer: 0 },

  // --- DARK ---
  { type: 'DARK', difficulty: 1, q: 'When does the sky become dark?', options: ['At night', 'At noon', 'In the morning', 'At lunchtime'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What shines in the night sky along with the stars?', options: ['The Moon', 'A Rainbow', 'The Sun', 'A Cloud'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'Which bird stays awake at night and says "Hoot"?', options: ['Owl', 'Robin', 'Duck', 'Penguin'], answer: 0 },

  // --- STEEL ---
  { type: 'STEEL', difficulty: 1, q: 'What material are spoons, forks, and keys usually made of?', options: ['Metal', 'Paper', 'Cloth', 'Bread'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What sticks to a refrigerator door?', options: ['A magnet', 'A leaf', 'A деревянный block', 'A feather'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What machine made of metal parts can be programmed to help people?', options: ['Robot', 'Pillow', 'Tree', 'Cloud'], answer: 0 },

  // --- FAIRY ---
  { type: 'FAIRY', difficulty: 1, q: 'How many colors are in a classic rainbow?', options: ['7', '2', '15', '1'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What magical stick does a fairy godmother wave in stories?', options: ['Magic wand', 'Broomstick', 'Umbrella', 'Spoon'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'How do many fairy tale storybooks end?', options: ['Happily ever after', 'To be continued tomorrow', 'Time for lunch', 'The alarm rang'], answer: 0 }
];

const EAST_ASIA_QUESTIONS = [
  // --- NORMAL ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the Chinese character for "person / human"?', options: ['人 (rén)', '木 (mù)', '水 (shuǐ)', '火 (huǒ)'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the Chinese character for "big / large"?', options: ['大 (dà)', '小 (xiǎo)', '山 (shān)', '田 (tián)'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What is the Chinese character for "mouth"?', options: ['口 (kǒu)', '日 (rì)', '月 (yuè)', '手 (shǒu)'], answer: 0 },

  // --- FIRE ---
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "fire"?', options: ['火 (huǒ)', '水 (shuǐ)', '木 (mù)', '金 (jīn)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "hot"?', options: ['熱 / 热 (rè)', '冷 (lěng)', '水 (shuǐ)', '冰 (bīng)'], answer: 0 },

  // --- WATER ---
  { type: 'WATER', difficulty: 1, q: 'What is the Chinese character for "water"?', options: ['水 (shuǐ)', '火 (huǒ)', '山 (shān)', '土 (tǔ)'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is the Chinese character for "sea / ocean"?', options: ['海 (hǎi)', '山 (shān)', '林 (lín)', '日 (rì)'], answer: 0 },

  // --- GRASS ---
  { type: 'GRASS', difficulty: 1, q: 'What is the Chinese character for "tree / wood"?', options: ['木 (mù)', '火 (huǒ)', '水 (shuǐ)', '金 (jīn)'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What is the Chinese character for "grass"?', options: ['草 (cǎo)', '石 (shí)', '鳥 (niǎo)', '魚 (yú)'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What is the Chinese character for "flower"?', options: ['花 (huā)', '月 (yuè)', '風 (fēng)', '雪 (xuě)'], answer: 0 },

  // --- ELECTRIC ---
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the Chinese character for "electricity / lightning"?', options: ['電 / 电 (diàn)', '水 (shuǐ)', '木 (mù)', '土 (tǔ)'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the Chinese character for "thunder"?', options: ['雷 (léi)', '雲 (yún)', '雪 (xuě)', '山 (shān)'], answer: 0 },

  // --- ICE ---
  { type: 'ICE', difficulty: 1, q: 'What is the Chinese character for "ice"?', options: ['冰 (bīng)', '火 (huǒ)', '日 (rì)', '木 (mù)'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What is the Chinese character for "snow"?', options: ['雪 (xuě)', '雨 (yǔ)', '風 (fēng)', '花 (huā)'], answer: 0 },

  // --- FIGHTING ---
  { type: 'FIGHTING', difficulty: 1, q: 'What is the Chinese character for "hand"?', options: ['手 (shǒu)', '口 (kǒu)', '目 (mù)', '耳 (ěr)'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What is the Chinese character for "strength / power"?', options: ['力 (lì)', '刀 (dāo)', '人 (rén)', '心 (xīn)'], answer: 0 },

  // --- POISON ---
  { type: 'POISON', difficulty: 1, q: 'What is the Chinese character for "poison / toxin"?', options: ['毒 (dú)', '藥 (yào)', '茶 (chá)', '水 (shuǐ)'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What is the Chinese character for "snake"?', options: ['蛇 (shé)', '馬 (mǎ)', '羊 (yáng)', '牛 (niú)'], answer: 0 },

  // --- GROUND ---
  { type: 'GROUND', difficulty: 1, q: 'What is the Chinese character for "earth / soil"?', options: ['土 (tǔ)', '水 (shuǐ)', '火 (huǒ)', '風 (fēng)'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What is the Chinese character for "field / farmland"?', options: ['田 (tián)', '日 (rì)', '月 (yuè)', '目 (mù)'], answer: 0 },

  // --- FLYING ---
  { type: 'FLYING', difficulty: 1, q: 'What is the Chinese character for "sky / heaven"?', options: ['天 (tiān)', '地 (dì)', '山 (shān)', '水 (shuǐ)'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What is the Chinese character for "wind"?', options: ['風 / 风 (fēng)', '雨 (yǔ)', '石 (shí)', '火 (huǒ)'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What is the Chinese character for "bird"?', options: ['鳥 / 鸟 (niǎo)', '魚 (yú)', '馬 (mǎ)', '犬 (quǎn)'], answer: 0 },

  // --- PSYCHIC ---
  { type: 'PSYCHIC', difficulty: 1, q: 'What is the Chinese character for "heart / mind"?', options: ['心 (xīn)', '手 (shǒu)', '足 (zú)', '口 (kǒu)'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What is the Chinese character for "eye"?', options: ['目 (mù)', '耳 (ěr)', '口 (kǒu)', '日 (rì)'], answer: 0 },

  // --- BUG ---
  { type: 'BUG', difficulty: 1, q: 'What is the Chinese character for "insect / bug / worm"?', options: ['蟲 / 虫 (chóng)', '魚 (yú)', '鳥 (niǎo)', '木 (mù)'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is the Chinese character for "silkworm"?', options: ['蠶 / 蚕 (cán)', '馬 (mǎ)', '牛 (niú)', '羊 (yáng)'], answer: 0 },

  // --- ROCK ---
  { type: 'ROCK', difficulty: 1, q: 'What is the Chinese character for "mountain"?', options: ['山 (shān)', '水 (shuǐ)', '川 (chuān)', '火 (huǒ)'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What is the Chinese character for "stone / rock"?', options: ['石 (shí)', '木 (mù)', '田 (tián)', '金 (jīn)'], answer: 0 },

  // --- GHOST ---
  { type: 'GHOST', difficulty: 1, q: 'What is the Chinese character for "ghost / spirit"?', options: ['鬼 (guǐ)', '人 (rén)', '王 (wáng)', '天 (tiān)'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What is the Chinese character for "shadow"?', options: ['影 (yǐng)', '光 (guāng)', '日 (rì)', '火 (huǒ)'], answer: 0 },

  // --- DRAGON ---
  { type: 'DRAGON', difficulty: 1, q: 'What is the Chinese character for "dragon"?', options: ['龍 / 龙 (lóng)', '虎 (hǔ)', '馬 (mǎ)', '鳥 (niǎo)'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What is the Chinese character for "king / monarch"?', options: ['王 (wáng)', '玉 (yù)', '土 (tǔ)', '工 (gōng)'], answer: 0 },

  // --- DARK ---
  { type: 'DARK', difficulty: 1, q: 'What is the Chinese character for "moon"?', options: ['月 (yuè)', '日 (rì)', '火 (huǒ)', '山 (shān)'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What is the Chinese character for "black"?', options: ['黑 (hēi)', '白 (bái)', '紅 (hóng)', '青 (qīng)'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What is the Chinese character for "night"?', options: ['夜 (yè)', '早 (zǎo)', '日 (rì)', '春 (chūn)'], answer: 0 },

  // --- STEEL ---
  { type: 'STEEL', difficulty: 1, q: 'What is the Chinese character for "metal / gold"?', options: ['金 (jīn)', '木 (mù)', '水 (shuǐ)', '火 (huǒ)'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What is the Chinese character for "iron"?', options: ['鐵 / 铁 (tiě)', '木 (mù)', '石 (shí)', '草 (cǎo)'], answer: 0 },

  // --- FAIRY ---
  { type: 'FAIRY', difficulty: 1, q: 'What is the Chinese character for "immortal / fairy" (person + mountain)?', options: ['仙 (xiān)', '休 (xiū)', '林 (lín)', '明 (míng)'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What is the Chinese character for "star"?', options: ['星 (xīng)', '雨 (yǔ)', '雲 (yún)', '土 (tǔ)'], answer: 0 }
];

const WEST_EUROPE_QUESTIONS = [
  // --- NORMAL ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the capital city of France?', options: ['Paris', 'Lyon', 'Marseille', 'Nice'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the capital city of the United Kingdom?', options: ['London', 'Manchester', 'Edinburgh', 'Dublin'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which shared currency is used by most countries in the European Union?', options: ['Euro', 'Pound', 'Franc', 'Mark'], answer: 0 },

  // --- FIRE ---
  { type: 'FIRE', difficulty: 1, q: 'Which famous Italian volcano buried the ancient city of Pompeii?', options: ['Mount Vesuvius', 'Mount Etna', 'Mount Olympus', 'Mont Blanc'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which European country is famous for spicy chorizo and paella?', options: ['Spain', 'Ireland', 'Netherlands', 'Belgium'], answer: 0 },

  // --- WATER ---
  { type: 'WATER', difficulty: 1, q: 'Which narrow body of water separates England from France?', options: ['English Channel', 'Mediterranean Sea', 'Baltic Sea', 'North Sea'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which Italian city is famous for its canals and gondolas?', options: ['Venice', 'Rome', 'Milan', 'Naples'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which European river flows directly through London?', options: ['River Thames', 'River Seine', 'Rhine River', 'Danube River'], answer: 0 },

  // --- GRASS ---
  { type: 'GRASS', difficulty: 1, q: 'Which European country is known as the "Emerald Isle" for its green landscapes?', options: ['Ireland', 'Spain', 'Portugal', 'Belgium'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which country is world-famous for its colorful tulip fields and windmills?', options: ['Netherlands', 'Germany', 'Switzerland', 'Austria'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What three-leafed plant is a national symbol of Ireland?', options: ['Shamrock', 'Rose', 'Thistle', 'Lavender'], answer: 0 },

  // --- ELECTRIC ---
  { type: 'ELECTRIC', difficulty: 1, q: 'Which famous clock tower stands at the Palace of Westminster in London?', options: ['Big Ben', 'Eiffel Tower', 'Leaning Tower', 'Brandenburg Gate'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Which Italian scientist invented the first electric battery (voltaic pile)?', options: ['Alessandro Volta', 'Galileo Galilei', 'Leonardo da Vinci', 'Marco Polo'], answer: 0 },

  // --- ICE ---
  { type: 'ICE', difficulty: 1, q: 'Which tall, snowy mountain range stretches across France, Switzerland, Italy, and Austria?', options: ['The Alps', 'The Andes', 'The Rockies', 'The Himalayas'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What is the highest mountain peak in the Alps?', options: ['Mont Blanc', 'Matterhorn', 'Mount Etna', 'Ben Nevis'], answer: 0 },

  // --- FIGHTING ---
  { type: 'FIGHTING', difficulty: 1, q: 'In which ancient European city did the Olympic Games begin?', options: ['Olympia (Greece)', 'Rome (Italy)', 'Paris (France)', 'Madrid (Spain)'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What famous ancient arena in Rome hosted gladiator contests?', options: ['The Colosseum', 'The Parthenon', 'Stonehenge', 'The Louvre'], answer: 0 },

  // --- POISON ---
  { type: 'POISON', difficulty: 1, q: 'Which medieval pandemic spread across Europe in the 14th century?', options: ['The Black Death', 'Scurvy', 'Smallpox', 'Polio'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which Scottish scientist discovered penicillin, the world\'s first antibiotic?', options: ['Alexander Fleming', 'Isaac Newton', 'Charles Darwin', 'James Watt'], answer: 0 },

  // --- GROUND ---
  { type: 'GROUND', difficulty: 1, q: 'Which famous Spanish-speaking country shares the Iberian Peninsula with Portugal?', options: ['Spain', 'Italy', 'France', 'Greece'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which famous prehistoric stone circle stands on Salisbury Plain in England?', options: ['Stonehenge', 'Acropolis', 'Pompeii', 'Alhambra'], answer: 0 },

  // --- FLYING ---
  { type: 'FLYING', difficulty: 1, q: 'Which river flows through the heart of Paris past the Eiffel Tower?', options: ['River Seine', 'River Thames', 'Rhine River', 'Tagus River'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'Which French brothers built and flew the first successful hot air balloon in 1783?', options: ['Montgolfier brothers', 'Wright brothers', 'Grimm brothers', 'Lumière brothers'], answer: 0 },

  // --- PSYCHIC ---
  { type: 'PSYCHIC', difficulty: 1, q: 'Which world-famous museum in Paris is home to the Mona Lisa?', options: ['The Louvre', 'British Museum', 'Prado Museum', 'Rijksmuseum'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'Who painted the Mona Lisa during the Italian Renaissance?', options: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'], answer: 0 },

  // --- BUG ---
  { type: 'BUG', difficulty: 1, q: 'Which European country is famous for producing Swiss cheese and chocolate?', options: ['Switzerland', 'Spain', 'Ireland', 'Portugal'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'Which European city is the capital of Belgium and headquarters of the EU?', options: ['Brussels', 'Amsterdam', 'Berlin', 'Lisbon'], answer: 0 },

  // --- ROCK ---
  { type: 'ROCK', difficulty: 1, q: 'Which famous white cliffs overlook the English Channel in southern England?', options: ['White Cliffs of Dover', 'Cliffs of Moher', 'Rock of Gibraltar', 'Matterhorn'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'Which famous ancient marble temple overlooks Athens, Greece?', options: ['The Parthenon', 'The Colosseum', 'Notre-Dame', 'Sagrada Família'], answer: 0 },

  // --- GHOST ---
  { type: 'GHOST', difficulty: 1, q: 'Which famous holiday has its ancient roots in the Celtic festival of Samhain in Ireland?', options: ['Halloween', 'Easter', 'May Day', 'Bastille Day'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which historic cathedral in Paris is famous for its gothic gargoyles and bell towers?', options: ['Notre-Dame', 'Westminster Abbey', 'St. Peter\'s Basilica', 'Cologne Cathedral'], answer: 0 },

  // --- DRAGON ---
  { type: 'DRAGON', difficulty: 1, q: 'Which country in the United Kingdom has a red dragon on its flag?', options: ['Wales', 'Scotland', 'England', 'Northern Ireland'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What is the capital city of Germany?', options: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg'], answer: 0 },

  // --- DARK ---
  { type: 'DARK', difficulty: 1, q: 'Which European country is famous for the historic city of Lisbon and pastel de nata?', options: ['Portugal', 'Germany', 'Belgium', 'Austria'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'Which famous English playwright wrote "Hamlet", "Macbeth", and "Romeo and Juliet"?', options: ['William Shakespeare', 'Charles Dickens', 'Jane Austen', 'J.R.R. Tolkien'], answer: 0 },

  // --- STEEL ---
  { type: 'STEEL', difficulty: 1, q: 'Which towering iron landmark in Paris was built for the 1889 World\'s Fair?', options: ['Eiffel Tower', 'Big Ben', 'Atomium', 'Brandenburg Gate'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'Which German city is home to the historic Brandenburg Gate?', options: ['Berlin', 'Hamburg', 'Cologne', 'Stuttgart'], answer: 0 },

  // --- FAIRY ---
  { type: 'FAIRY', difficulty: 1, q: 'Which German brothers collected classic fairy tales like Cinderella and Hansel and Gretel?', options: ['Brothers Grimm', 'Montgolfier Brothers', 'Wright Brothers', 'Lumière Brothers'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Which fairy-tale castle in Bavaria, Germany inspired Disney\'s Sleeping Beauty Castle?', options: ['Neuschwanstein Castle', 'Windsor Castle', 'Edinburgh Castle', 'Versailles'], answer: 0 }
];



const DEFAULT_QUESTIONS = OG_REGION_QUESTIONS;

/* ====================================================================
 * COMMENTED OUT ORIGINAL SCIENTIFIC & TYPE QUESTIONS
 * ====================================================================
const ORIGINAL_SCIENTIFIC_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What chemical process rapidly combines oxygen with materials, releasing heat and light?', options: ['Combustion', 'Oxidation', 'Reduction', 'Pyrolysis'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Approximately what percentage of Earths surface is covered by oceans?', options: ['71%', '50%', '85%', '60%'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What primary green pigment do plants use to absorb light energy for photosynthesis?', options: ['Chlorophyll', 'Carotene', 'Xanthophyll', 'Anthocyanin'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What electrical unit measures the rate of flow of electric charge (current)?', options: ['Ampere', 'Volt', 'Ohm', 'Watt'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'At what temperature in Celsius does pure water freeze at standard atmospheric pressure?', options: ['0°C', '32°C', '-10°C', '4°C'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which human body system is primarily responsible for voluntary movement and posture?', options: ['Muscular system', 'Digestive system', 'Endocrine system', 'Lymphatic system'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin C?', options: ['Scurvy', 'Rickets', 'Beriberi', 'Anemia'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is the outermost solid shell or skin of a rocky planet called?', options: ['Crust', 'Mantle', 'Core', 'Magma'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What physical aerodynamic force counteracts gravity to allow an aircraft or bird to rise?', options: ['Lift', 'Drag', 'Thrust', 'Inertia'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'Which lobe of the human brain is primarily responsible for reasoning, motor control, and higher executive function?', options: ['Frontal lobe', 'Occipital lobe', 'Cerebellum', 'Brainstem'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What are the three main body segments of a typical adult insect?', options: ['Head, thorax, abdomen', 'Head, torso, tail', 'Cervix, chest, pelvis', 'Exoskeleton, wings, legs'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed by the cooling and solidification of molten magma or lava?', options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Fossiliferous'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'In cosmology, what invisible form of matter accounts for approximately 85% of the universe\'s total mass?', options: ['Dark matter', 'Antimatter', 'Baryonic matter', 'Plasma'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What major group of extinct reptiles dominated terrestrial ecosystems during the Mesozoic era?', options: ['Dinosaurs', 'Mammoths', 'Amphibians', 'Trilobites'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'In astronomy, what region of spacetime exhibits gravitational attraction so strong that nothing can escape?', options: ['Black hole', 'Pulsar', 'Quasar', 'Supernova'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'Steel is an industrial alloy primarily composed of iron combined with which chemical element?', options: ['Carbon', 'Copper', 'Zinc', 'Aluminum'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'In European folklore and mythology, what legendary diminutive spirits are traditionally associated with nature and woodlands?', options: ['Fae / Pixies', 'Goblins', 'Trolls', 'Ogres'], answer: 0 },

  // --- NORMAL ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'In linguistics, what term describes a word that reads the same backward as forward?', options: ['Palindrome', 'Anagram', 'Homophone', 'Portmanteau'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of the following is a traditional primary color in paint and pigment mixing?', options: ['Red', 'Orange', 'Green', 'Purple'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many permanent teeth does an average healthy adult human have, including wisdom teeth?', options: ['32', '28', '30', '34'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'How many letters are in the modern English alphabet?', options: ['26', '24', '28', '25'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What literary term describes a word blending the sounds and meanings of two other words (e.g., "brunch")?', options: ['Portmanteau', 'Acronym', 'Euphemism', 'Idiom'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of these animals is commonly known as man\'s best friend?', options: ['Dog', 'Cat', 'Hamster', 'Parrot'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What figure of speech combines contradictory terms, such as "deafening silence"?', options: ['Oxymoron', 'Hyperbole', 'Metaphor', 'Onomatopoeia'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after January?', options: ['March', 'February', 'December', 'April'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after February?', options: ['April', 'January', 'March', 'May'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after March?', options: ['April', 'May', 'June', 'February'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after April?', options: ['June', 'March', 'July', 'May'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after May?', options: ['July', 'June', 'April', 'August'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after June?', options: ['May', 'August', 'July', 'September'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after July?', options: ['August', 'June', 'September', 'October'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after August?', options: ['October', 'November', 'July', 'September'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after September?', options: ['August', 'November', 'October', 'December'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after October?', options: ['December', 'November', 'September', 'January'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after November?', options: ['October', 'January', 'February', 'December'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after December?', options: ['January', 'February', 'November', 'March'], answer: 0 },

  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Monday?', options: ['Wednesday', 'Tuesday', 'Sunday', 'Thursday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Tuesday?', options: ['Thursday', 'Monday', 'Wednesday', 'Friday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Wednesday?', options: ['Tuesday', 'Friday', 'Saturday', 'Thursday'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Thursday?', options: ['Friday', 'Wednesday', 'Saturday', 'Monday'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Friday?', options: ['Sunday', 'Saturday', 'Thursday', 'Monday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Saturday?', options: ['Friday', 'Monday', 'Sunday', 'Tuesday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Sunday?', options: ['Tuesday', 'Saturday', 'Wednesday', 'Monday'], answer: 3 },

  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Spring?', options: ['Summer', 'Autumn', 'Winter', 'Fall'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Summer?', options: ['Winter', 'Spring', 'Autumn', 'Dry'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Autumn?', options: ['Spring', 'Summer', 'Monsoon', 'Winter'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Winter?', options: ['Summer', 'Spring', 'Autumn', 'Fall'], answer: 1 },
  { type: 'NORMAL', difficulty: 2, q: 'What is the term for a word that has the exact opposite meaning of another word?', options: ['Antonym', 'Synonym', 'Homonym', 'Acronym'], answer: 0 },

  // --- FIRE (10 Questions) ---
  { type: 'FIRE', difficulty: 1, q: 'What chemical process rapidly combines oxygen with materials, releasing heat and light?', options: ['Combustion', 'Oxidation', 'Reduction', 'Pyrolysis'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the most abundant gas found in Earths atmosphere?', options: ['Nitrogen', 'Oxygen', 'Argon', 'Carbon dioxide'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What scientific term describes a chemical reaction that absorbs heat from its surroundings?', options: ['Endothermic', 'Exothermic', 'Isothermal', 'Adiabatic'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What element is essential for sustaining a fire and acts as the primary oxidizer?', options: ['Oxygen', 'Hydrogen', 'Helium', 'Nitrogen'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What state of matter is created when a gas is superheated until its atoms become ionized?', options: ['Plasma', 'Bose-Einstein condensate', 'Supercritical fluid', 'Solid'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color flame typically indicates the hottest part of a standard gas burner flame?', options: ['Blue', 'Red', 'Yellow', 'Orange'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What law states that the total energy of an isolated system is constant (cannot be created or destroyed)?', options: ['First Law of Thermodynamics', 'Second Law of Thermodynamics', 'Third Law', 'Boyle\'s Law'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What common household safety device detects smoke and products of combustion?', options: ['Smoke detector', 'Thermometer', 'Barometer', 'Hygrometer'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What temperature scale has its zero point at absolute zero?', options: ['Kelvin', 'Celsius', 'Fahrenheit', 'Rankine'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which fossil fuel is a flammable gas primarily composed of methane?', options: ['Natural gas', 'Coal', 'Propane', 'Petroleum'], answer: 0 },

  // --- WATER (10 Questions) ---
  { type: 'WATER', difficulty: 1, q: 'Approximately what percentage of Earths surface is covered by oceans?', options: ['71%', '50%', '85%', '60%'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What is the standard chemical formula for pure water?', options: ['H2O', 'CO2', 'NaCl', 'O2'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What scientific term describes the movement of water molecules across a semipermeable membrane?', options: ['Osmosis', 'Diffusion', 'Active transport', 'Filtration'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'At standard atmospheric pressure, what is the boiling point of pure water in Celsius?', options: ['100°C', '0°C', '212°C', '50°C'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What global ocean circulation pattern is driven by differences in water temperature and salinity?', options: ['Thermohaline circulation', 'Coriolis drift', 'Upwelling', 'Tidal current'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What phase change occurs when liquid water turns into water vapor?', options: ['Evaporation', 'Condensation', 'Freezing', 'Sublimation'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is the term for an underground layer of water-bearing permeable rock or sediment?', options: ['Aquifer', 'Reservoir', 'Estuary', 'Watershed'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What term describes precipitation in the form of lumps or balls of ice?', options: ['Hail', 'Sleet', 'Snow', 'Dew'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What coastal body of water has a free connection to the open sea, where fresh water meets salt water?', options: ['Estuary', 'Fjord', 'Lagoon', 'Atoll'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What is the primary force responsible for ocean tides on Earth?', options: ['Moon\'s gravitational pull', 'Wind velocity', 'Earth\'s magnetic field', 'Solar radiation'], answer: 0 },

  // --- GRASS (10 Questions) ---
  { type: 'GRASS', difficulty: 1, q: 'What primary green pigment do plants use to absorb light energy for photosynthesis?', options: ['Chlorophyll', 'Carotene', 'Xanthophyll', 'Anthocyanin'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What gas do plants primarily take in from the atmosphere during photosynthesis?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What vascular plant tissue is responsible for transporting water and dissolved minerals upward from roots?', options: ['Xylem', 'Phloem', 'Cortex', 'Cambium'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What plant organ is primarily responsible for anchoring the plant and absorbing water and nutrients?', options: ['Roots', 'Leaves', 'Stems', 'Flowers'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What term describes the stable final community stage in ecological succession?', options: ['Climax community', 'Pioneer community', 'Seral community', 'Biizing community'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What structural green cellular feature gives plant cells rigidity and protection?', options: ['Cell wall', 'Cell membrane', 'Nucleus', 'Ribosome'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What vascular tissue in plants distributes sugars and organic compounds produced by photosynthesis?', options: ['Phloem', 'Xylem', 'Pith', 'Epidermis'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What are the tiny pores on plant leaves that allow gas exchange called?', options: ['Stomata', 'Chloroplasts', 'Lenticels', 'Vili'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What symbiotic relationship occurs between plant roots and specialized fungi that aid nutrient absorption?', options: ['Mycorrhiza', 'Lichens', 'Rhizome', 'Mycelium'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What plant reproductive structure contains seeds enclosed within a fruit?', options: ['Angiosperm flower', 'Gymnosperm cone', 'Spore', 'Fern frond'], answer: 0 },

  // --- ELECTRIC (10 Questions) ---
  { type: 'ELECTRIC', difficulty: 1, q: 'What electrical unit measures the rate of flow of electric charge (current)?', options: ['Ampere', 'Volt', 'Ohm', 'Watt'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What passive electronic component is used to store electrical energy in an electric field?', options: ['Capacitor', 'Resistor', 'Transistor', 'Inductor'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'According to Ohm\'s law, voltage equals current multiplied by what?', options: ['Resistance', 'Capacitance', 'Inductance', 'Frequency'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What subatomic particle carries a negative electric charge?', options: ['Electron', 'Proton', 'Neutron', 'Positron'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What semiconductor device is primarily used to amplify or switch electrical signals and power?', options: ['Transistor', 'Diode', 'Transformer', 'Fuse'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What instrument is used to measure electrical potential difference (voltage)?', options: ['Voltmeter', 'Ammeter', 'Ohmmeter', 'Wattmeter'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What electrical law states that the total current entering a junction must equal the total current leaving it?', options: ['Kirchhoff\'s Current Law', 'Ohm\'s Law', 'Coulomb\'s Law', 'Faraday\'s Law'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What material allows electrical current to flow through it easily?', options: ['Conductor', 'Insulator', 'Semiconductor', 'Dielectric'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What unit measures electrical power, representing one joule per second?', options: ['Watt', 'Joule', 'Volt', 'Ampere'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What safety device contains a thin wire that melts when current exceeds a safe limit?', options: ['Fuse', 'Resistor', 'Capacitor', 'Transistor'], answer: 0 },

  // --- ICE (10 Questions) ---
  { type: 'ICE', difficulty: 1, q: 'At what temperature in Celsius does pure water freeze at standard atmospheric pressure?', options: ['0°C', '32°C', '-10°C', '4°C'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What scientific term describes the direct phase transition from a solid directly into a gas?', options: ['Sublimation', 'Condensation', 'Deposition', 'Melting'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What massive body of dense ice constantly moves under its own weight?', options: ['Glacier', 'Iceberg', 'Tundra', 'Permafrost'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What term describes ground that remains at or below 0°C for two or more consecutive years?', options: ['Permafrost', 'Glacial till', 'Sleet', 'Pack ice'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What is a large piece of freshwater ice that has broken off a glacier and floats in open water called?', options: ['Iceberg', 'Floe', 'Glacier', 'Shelf'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What crystal structure does ordinary water ice form at standard atmospheric pressure?', options: ['Hexagonal', 'Cubic', 'Tetragonal', 'Orthorhombic'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What winter sport involves sliding across ice using specialized footwear with metal blades?', options: ['Ice skating', 'Skiing', 'Snowshoeing', 'Curling'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What is the name of the geological epoch characterized by repeated glacial expansion (the Ice Age)?', options: ['Pleistocene', 'Holocene', 'Miocene', 'Cretaceous'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Which polar region contains the vast majority of Earths glacial ice?', options: ['Antarctica', 'The Arctic', 'Greenland only', 'Siberia'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What term refers to the phase change where water vapor turns directly into ice without becoming liquid?', options: ['Deposition (Desublimation)', 'Sublimation', 'Condensation', 'Evaporation'], answer: 0 },

  // --- FIGHTING (10 Questions) ---
  { type: 'FIGHTING', difficulty: 1, q: 'Which human body system is primarily responsible for voluntary movement and posture?', options: ['Muscular system', 'Digestive system', 'Endocrine system', 'Lymphatic system'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What high-energy molecule stores and transports chemical energy within cellular structures?', options: ['ATP (Adenosine triphosphate)', 'DNA', 'RNA', 'Glucose'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What tough fibrous connective tissue connects skeletal muscles to bones?', options: ['Tendon', 'Ligament', 'Cartilage', 'Joint'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What specialized protein filaments slide past each other during muscle contraction?', options: ['Actin and Myosin', 'Keratin and Collagen', 'Hemoglobin and Albumin', 'Insulin and Glucagon'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What fibrous connective tissue connects bones to other bones at joints?', options: ['Ligament', 'Tendon', 'Fascia', 'Cartilage'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What mineral ion is critically required inside muscle cells to trigger contraction?', options: ['Calcium (Ca2+)', 'Sodium (Na+)', 'Potassium (K+)', 'Iron (Fe)'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What type of muscle tissue forms the walls of the human heart?', options: ['Cardiac muscle', 'Skeletal muscle', 'Smooth muscle', 'Striated muscle'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What aerobic metabolic process generates ATP inside cellular mitochondria using oxygen?', options: ['Cellular respiration (Oxidative phosphorylation)', 'Glycolysis only', 'Fermentation', 'Lactic acid pathway'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which organ system provides structural support, protection, and blood cell production?', options: ['Skeletal system', 'Nervous system', 'Integumentary system', 'Respiratory system'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What chemical byproduct builds up in skeletal muscle tissue during strenuous anaerobic exercise?', options: ['Lactic acid (Lactate)', 'Uric acid', 'Citric acid', 'Carbonic acid'], answer: 0 },

  // --- POISON (10 Deficiency Questions) ---
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin C?', options: ['Scurvy', 'Rickets', 'Beriberi', 'Anemia'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks vitamin D?', options: ['Rickets', 'Scurvy', 'Pellagra', 'Goiter'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks thiamine (vitamin B1)?', options: ['Beriberi', 'Scurvy', 'Night blindness', 'Kwashiorkor'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks niacin (vitamin B3)?', options: ['Pellagra', 'Scurvy', 'Rickets', 'Anemia'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin A?', options: ['Night blindness', 'Scurvy', 'Rickets', 'Goiter'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks iron?', options: ['Anemia', 'Scurvy', 'Goiter', 'Beriberi'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks iodine?', options: ['Goiter', 'Anemia', 'Scurvy', 'Rickets'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks dietary protein?', options: ['Kwashiorkor', 'Scurvy', 'Beriberi', 'Rickets'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks calcium?', options: ['Osteoporosis', 'Anemia', 'Scurvy', 'Beriberi'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks vitamin K?', options: ['Bleeding disorders (impaired clotting)', 'Scurvy', 'Rickets', 'Night blindness'], answer: 0 },

  // --- GROUND (10 Questions) ---
  { type: 'GROUND', difficulty: 1, q: 'What is the outermost solid shell or skin of a rocky planet called?', options: ['Crust', 'Mantle', 'Core', 'Magma'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What scientific theory describes the large-scale motion of Earths lithosphere plates?', options: ['Plate tectonics', 'Continental drift only', 'Seafloor spreading', 'Isostasy'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What dense, hot layer of Earth sits directly beneath the crust and above the core?', options: ['Mantle', 'Atmosphere', 'Lithosphere', 'Biosphere'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What scale is used to quantify the magnitude or energy released by an earthquake?', options: ['Moment magnitude scale (Richter scale)', 'Mercalli scale', 'Mohs scale', 'Fujita scale'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Molten or semi-molten rock located beneath the surface of a terrestrial planet is called what?', options: ['Magma', 'Lava', 'Ash', 'Basalt'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What boundary type occurs where tectonic plates move apart from one another?', options: ['Divergent boundary', 'Convergent boundary', 'Transform fault', 'Subduction zone'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is molten rock called once it erupts onto Earths surface?', options: ['Lava', 'Magma', 'Pumice', 'Tuff'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What term describes the geological process where one tectonic plate moves under another and sinks into the mantle?', options: ['Subduction', 'Accretion', 'Orogeny', 'Faulting'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What branch of science deals with the solid Earth, the rocks of which it is composed, and the processes by which they change?', options: ['Geology', 'Meteorology', 'Astronomy', 'Oceanography'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What geological term refers to the formation of mountain ranges, typically via tectonic plate compression?', options: ['Orogeny', 'Erosion', 'Sedimentation', 'Weathering'], answer: 0 },

  // --- FLYING (10 Questions) ---
  { type: 'FLYING', difficulty: 1, q: 'What physical aerodynamic force counteracts gravity to allow an aircraft or bird to rise?', options: ['Lift', 'Drag', 'Thrust', 'Inertia'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What lowest layer of Earths atmosphere is where weather phenomena occur?', options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What forward force propels an aircraft or bird through the air, overcoming aerodynamic drag?', options: ['Thrust', 'Lift', 'Gravity', 'Friction'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What atmospheric layer sits directly above the troposphere and contains the ozone layer?', options: ['Stratosphere', 'Troposphere', 'Thermosphere', 'Exosphere'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What aerodynamic resistance force slows down an object moving through a fluid or gas?', options: ['Drag (Air resistance)', 'Lift', 'Thrust', 'Gravity'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What apparent force deflects moving objects (like winds and ocean currents) due to Earths rotation?', options: ['Coriolis effect', 'Centrifugal force', 'Centripetal force', 'Gravitational pull'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What winged vertebrate class includes birds, which are uniquely adapted for flight?', options: ['Aves (Birds)', 'Mammalia', 'Reptilia', 'Amphibia'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What principle states that an increase in the speed of a fluid occurs simultaneously with a decrease in pressure?', options: ['Bernoulli\'s principle', 'Archimedes\' principle', 'Pascal\'s law', 'Newton\'s third law'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What natural flying mammals belong to the order Chiroptera?', options: ['Bats', 'Flying squirrels', 'Gliding possums', 'Birds'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What atmospheric phenomenon features powerful, narrow meandering air currents high in the atmosphere?', options: ['Jet stream', 'Trade winds', 'Monsoon', 'Doldrums'], answer: 0 },

  // --- PSYCHIC (10 Questions) ---
  { type: 'PSYCHIC', difficulty: 1, q: 'Which lobe of the human brain is primarily responsible for reasoning, motor control, and higher executive function?', options: ['Frontal lobe', 'Occipital lobe', 'Cerebellum', 'Brainstem'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What microscopic gap allows neurons to transmit chemical neurotransmitter signals to adjacent cells?', options: ['Synapse', 'Axon', 'Dendrite', 'Myelin sheath'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What central nervous system organ serves as the main control center for the human body?', options: ['Brain', 'Spinal cord', 'Heart', 'Liver'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What lobe of the brain is primarily responsible for processing visual information?', options: ['Occipital lobe', 'Temporal lobe', 'Parietal lobe', 'Frontal lobe'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What long, slender nerve fiber conducts electrical impulses away from a neuron\'s cell body?', options: ['Axon', 'Dendrite', 'Synapse', 'Neuron'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What insulating fatty substance surrounds nerve cell axons to speed up electrical impulse transmission?', options: ['Myelin', 'Plasma', 'Collagen', 'Keratin'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What branch-like structures of a neuron receive electrical signals from other neurons?', options: ['Dendrites', 'Axons', 'Synapses', 'Soma'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What part of the brain coordinates voluntary muscular movements, balance, and posture?', options: ['Cerebellum', 'Cerebrum', 'Thalamus', 'Hypothalamus'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What specialized chemical messengers transmit signals across a synapse between neurons?', options: ['Neurotransmitters', 'Hormones', 'Enzymes', 'Antibodies'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What limbic structure deeply embedded within the temporal lobe plays a major role in memory and emotion?', options: ['Hippocampus', 'Amygdala', 'Medulla', 'Pons'], answer: 0 },

  // --- BUG (10 Questions) ---
  { type: 'BUG', difficulty: 1, q: 'What are the three main body segments of a typical adult insect?', options: ['Head, thorax, abdomen', 'Head, torso, tail', 'Cervix, chest, pelvis', 'Exoskeleton, wings, legs'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What biological process transforms an insect through distinct developmental stages from larva to adult?', options: ['Metamorphosis', 'Mitosis', 'Meiosis', 'Osmosis'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'How many jointed legs do adult insects possess as a defining physical characteristic?', options: ['6', '8', '4', '10'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What tough, protective external skeleton composed of chitin do arthropods possess?', options: ['Exoskeleton', 'Endoskeleton', 'Shell', 'Carapace'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What class of invertebrate animals includes insects, spiders, and crustaceans?', options: ['Arthropods', 'Mollusks', 'Annelids', 'Echinoderms'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What specialized breathing organs do insects use to take in oxygen directly from the air?', options: ['Tracheae / Spiracles', 'Gills', 'Lungs', 'Book lungs'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What social insects live in large colonies and are famous for building complex nests and producing honey?', options: ['Honeybees', 'Wasps', 'Termites', 'Ants'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is the immature, caterpillar-like feeding stage of complete metamorphosis in insects called?', options: ['Larva', 'Nymph', 'Pupa', 'Imago'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What protective resting stage sits between the larval and adult forms in complete metamorphosis (e.g., a chrysalis)?', options: ['Pupa', 'Larva', 'Nymph', 'Egg'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What biological structural polysaccharide gives insect exoskeletons their tough, resilient properties?', options: ['Chitin', 'Cellulose', 'Glycogen', 'Keratin'], answer: 0 },

  // --- ROCK (10 Questions) ---
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed by the cooling and solidification of molten magma or lava?', options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Fossiliferous'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What standard geological scale characterizes the scratch resistance of various minerals?', options: ['Mohs scale', 'Richter scale', 'Fujita scale', 'Kelvin scale'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed from the accumulation and cementation of mineral or organic particles over time?', options: ['Sedimentary', 'Igneous', 'Metamorphic', 'Basaltic'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What geological process transforms existing rocks under intense heat and pressure into new rock types?', options: ['Metamorphism', 'Weathering', 'Erosion', 'Melting'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What is the most abundant mineral found in Earths continental crust, composed of silicon and oxygen?', options: ['Quartz', 'Feldspar', 'Calcite', 'Mica'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What common sedimentary rock is formed primarily from the accumulation of microscopic skeletal remains of marine organisms?', options: ['Limestone', 'Sandstone', 'Shale', 'Conglomerate'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What igneous rock is dark-colored, fine-grained, and forms the primary constituent of oceanic crust?', options: ['Basalt', 'Granite', 'Pumice', 'Obsidian'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What mineral is rated as a 10 (the hardest) on the Mohs hardness scale?', options: ['Diamond', 'Corundum', 'Topaz', 'Quartz'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What coarse-grained intrusive igneous rock is widely used for monuments and countertops?', options: ['Granite', 'Basalt', 'Obsidian', 'Slate'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What cyclic geological model describes how rocks transition between igneous, sedimentary, and metamorphic states?', options: ['The Rock Cycle', 'Plate Tectonics', 'Hydrologic Cycle', 'Carbon Cycle'], answer: 0 },

  // --- GHOST (10 Questions) ---
  { type: 'GHOST', difficulty: 1, q: 'In cosmology, what invisible form of matter accounts for approximately 85% of the universe\'s total mass?', options: ['Dark matter', 'Antimatter', 'Baryonic matter', 'Plasma'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What theoretical massless particle is hypothesized in physics to mediate the force of gravity?', options: ['Graviton', 'Photon', 'Gluon', 'Boson'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What type of subatomic particle has an identical mass to an ordinary particle but opposite electric charge?', options: ['Antiparticle (Antimatter)', 'Neutron', 'Photon', 'Neutrino'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What ghostly, nearly massless subatomic particle interacts very weakly with normal matter?', options: ['Neutrino', 'Electron', 'Proton', 'Quark'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What phenomenon occurs when matter and antimatter collide, completely converting mass into energy?', options: ['Annihilation', 'Fission', 'Fusion', 'Ionization'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'In quantum mechanics, what phenomenon describes particles remaining interconnected regardless of distance?', options: ['Quantum entanglement', 'Superposition', 'Tunneling', 'Wave-particle duality'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What celestial remnant is an extremely dense collapsed core of a massive supergiant star?', options: ['Neutron star', 'Red giant', 'White dwarf', 'Protostar'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What quantum physics principle states that a system can exist in multiple states simultaneously until observed?', options: ['Quantum superposition', 'Heisenberg uncertainty', 'Pauli exclusion', 'Quantum tunneling'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What type of high-energy electromagnetic radiation is produced by radioactive decay and cosmic events?', options: ['Gamma rays', 'X-rays', 'Ultraviolet', 'Infrared'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What theoretical concept describes bridges through spacetime that could connect distant points in the universe?', options: ['Wormhole (Einstein-Rosen bridge)', 'Black hole', 'Event horizon', 'Singularity'], answer: 0 },

  // --- DRAGON (10 Questions) ---
  { type: 'DRAGON', difficulty: 1, q: 'What major group of extinct reptiles dominated terrestrial ecosystems during the Mesozoic era?', options: ['Dinosaurs', 'Mammoths', 'Amphibians', 'Trilobites'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What biological macromolecules carry hereditary genetic information essential for all cellular life?', options: ['Nucleic acids (DNA/RNA)', 'Proteins', 'Carbohydrates', 'Lipids'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What geological era is commonly known as the Age of Reptiles or Age of Dinosaurs?', options: ['Mesozoic era', 'Paleozoic era', 'Cenozoic era', 'Precambrian'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What scientific term describes animals (like reptiles and dinosaurs) whose body temperature depends on external sources?', options: ['Ectotherm (Cold-blooded)', 'Endotherm', 'Homeotherm', 'Marsupial'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What famous massive carnivorous dinosaur lived during the late Cretaceous period?', options: ['Tyrannosaurus rex', 'Stegosaurus', 'Triceratops', 'Brachiosaurus'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What evolutionary theory proposes that modern birds are direct descendants of a group of two-legged dinosaurs?', options: ['Theropod dinosaur ancestry', 'Mammalian convergence', 'Pterosaur evolution', 'Amphibian divergence'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What large marine reptiles lived alongside dinosaurs in Mesozoic oceans but were technically not dinosaurs?', options: ['Plesiosaurs / Ichthyosaurs', 'Whales', 'Sharks', 'Crocodiles'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What catastrophic global event at the end of the Cretaceous period caused the extinction of non-avian dinosaurs?', options: ['An asteroid impact (Chicxulub impact)', 'Massive global glaciation', 'Supervolcano eruption only', 'Solar flare'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What living reptile group is considered the closest surviving evolutionary relative to crocodiles and birds?', options: ['Alligators / Crocodilians', 'Snakes', 'Lizards', 'Turtles'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What nitrogenous base pairs form the rungs of the DNA double helix structure?', options: ['Adenine, Thymine, Cytosine, Guanine', 'Carbon, Hydrogen, Oxygen, Nitrogen', 'Glucose, Fructose, Sucrose', 'Amino acids'], answer: 0 },

  // --- DARK (10 Questions) ---
  { type: 'DARK', difficulty: 1, q: 'In astronomy, what region of spacetime exhibits gravitational attraction so strong that nothing can escape?', options: ['Black hole', 'Pulsar', 'Quasar', 'Supernova'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What mysterious repulsive force is driving the current accelerated expansion of the universe?', options: ['Dark energy', 'Solar wind', 'Magnetic flux', 'Centrifugal force'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What boundary surrounding a black hole marks the point of no return for light and matter?', options: ['Event horizon', 'Singularity', 'Accretion disk', 'Photon sphere'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What theoretical radiation is predicted to be thermally emitted by black holes?', options: ['Hawking radiation', 'Cherenkov radiation', 'Synchrotron radiation', 'Cosmic microwave background'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What is the infinitely dense central point of a black hole called?', options: ['Gravitational singularity', 'Event horizon', 'Core', 'Pulsar'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What type of extremely dense rotating neutron star emits regular pulses of electromagnetic radiation?', options: ['Pulsar', 'Quasar', 'Magnetar', 'Supergiant'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What term describes the celestial phenomenon where a massive star explodes at the end of its life cycle?', options: ['Supernova', 'Nebula', 'Eclipse', 'Flares'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What extremely luminous active galactic nucleus is powered by a supermassive black hole?', options: ['Quasar', 'Pulsar', 'Magnetar', 'Binary star'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What interstellar cloud of dust, hydrogen, helium, and ionized gases is often a birthplace of stars?', options: ['Nebula', 'Galaxy', 'Cluster', 'Asteroid belt'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What theoretical dense star is composed entirely of closely packed neutrons resulting from gravitational collapse?', options: ['Neutron star', 'White dwarf', 'Brown dwarf', 'Black dwarf'], answer: 0 },

  // --- STEEL (10 Questions) ---
  { type: 'STEEL', difficulty: 1, q: 'Steel is an industrial alloy primarily composed of iron combined with which chemical element?', options: ['Carbon', 'Copper', 'Zinc', 'Aluminum'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What mechanical property describes a material\'s ability to deform under tensile stress without fracturing?', options: ['Ductility', 'Brittleness', 'Hardness', 'Density'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What metal is alloyed with iron and chromium to create corrosion-resistant stainless steel?', options: ['Chromium', 'Gold', 'Lead', 'Mercury'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What metallurgical heat treatment process involves heating steel and cooling it rapidly to increase hardness?', options: ['Quenching', 'Annealing', 'Tempering', 'Smelting'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What is the chemical symbol for the metal iron?', options: ['Fe', 'Ir', 'In', 'I'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What mechanical property measures a material\'s resistance to permanent indentation or scratching?', options: ['Hardness', 'Toughness', 'Elasticity', 'Mallability'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What term describes a mixture of two or more metallic elements to enhance desirable properties?', options: ['Alloy', 'Compound', 'Solution', 'Ore'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What industrial process extracts usable metal from raw mineral ore using heat and chemical reduction?', options: ['Smelting', 'Forging', 'Casting', 'Extrusion'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What is the most widely used structural metal in human construction and manufacturing?', options: ['Iron / Steel', 'Aluminum', 'Copper', 'Titanium'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What metallurgical process reheats quenched steel to a lower temperature to relieve internal stress and increase toughness?', options: ['Tempering', 'Quenching', 'Annealing', 'Galvanizing'], answer: 0 },

  // --- FAIRY (10 Questions) ---
  { type: 'FAIRY', difficulty: 1, q: 'In European folklore and mythology, what legendary diminutive spirits are traditionally associated with nature and woodlands?', options: ['Fae / Pixies', 'Goblins', 'Trolls', 'Ogres'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'In literature, what narrative technique uses symbolic fictional characters and events to express a deeper moral meaning?', options: ['Allegory', 'Metaphor', 'Hyperbole', 'Oxymoron'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What classic folklore genre features magical creatures, royalty, spells, and mythical transformations?', options: ['Fairy tale', 'Sci-fi thriller', 'Historical drama', 'Biographical essay'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What literary device assigns human emotions, traits, or intentions to non-human objects or nature?', options: ['Anthropomorphism (Personification)', 'Alliteration', 'Simile', 'Irony'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'In mythology, what winged magical humanoid creature is often depicted granting wishes or bestowing enchantments?', options: ['Fairy / Pixie', 'Vampire', 'Zombie', 'Cyclops'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What traditional folklore term describes a ring of mushrooms that supernatural beings were believed to dance inside?', options: ['Fairy ring', 'Stone circle', 'Witches\' sabbath', 'Labyrinth'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What famous Danish author wrote classic fairy tales such as "The Little Mermaid" and "The Ugly Duckling"?', options: ['Hans Christian Andersen', 'Brothers Grimm', 'Charles Perrault', 'J.R.R. Tolkien'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What folkloric term describes a malicious supernatural being or mischief-maker often living underground or in forests?', options: ['Goblin / Imp', 'Angel', 'Titan', 'Sphinx'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What traditional German brothers compiled and published famous folklore collections including Cinderella and Snow White?', options: ['Brothers Grimm', 'Brothers Wright', 'Brothers Marx', 'Brothers Lumière'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What term describes traditional stories passed down orally within a specific culture before being written down?', options: ['Folklore / Oral tradition', 'Primary sources', 'Academic thesis', 'Legal statute'], answer: 0 }
];
*/