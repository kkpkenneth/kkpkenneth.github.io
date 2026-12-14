/********************************************************************
 * visuals-objects.js
 * Category: Everyday Objects, Tools, Sports & Music (37 entries)
 * Auto-registers into VISUAL_QUESTIONS & VISUAL_CATEGORIES
 ********************************************************************/

const OBJECTS_VISUAL_QUESTIONS = [
  // 1. Gold Coin
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Gold Coin', 'Silver Key', 'Red Apple', 'Blue Gem'], answer: 0,
    pixelArt: { palette: { p: '#eab308', d: '#a16207', l: '#fef08a', b: '#0f172a', s: '#facc15', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".bllppppppppllb.","blppbbbbbbbbpplb","blppbssssssbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbslppddbpplb","blppbddddddbppdb",".blppbbbbbbppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................"] } },
  // 2. Paint Palette
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Paint Palette', 'Clock', 'Plate', 'Cookie'], answer: 0,
    pixelArt: { palette: { p: '#d6b37c', d: '#92400e', l: '#ef4444', b: '#0f172a', s: '#22c55e', t: '#3b82f6' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppplllppppppb.","bpppllllpppssppb","bpppppppppplsspb","bpppptttpppppppb","bpppplttppbbbppb",".bppppppppb.bppb","..bbpppppppbbbb.","....bbbbbbbb....","................","................","................","................","................","................"] } },
  // 3. Crown
  { type: 'DRAGON', difficulty: 1, q: 'What is this?', options: ['Crown', 'Hat', 'Castle', 'Mountain'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#38bdf8' }, grid: ["................","................",".bb....bb....bb.","bppb..bppb..bppb","bppb..bppb..bppb","bppbbbbppbbbbppb","bppppppppppppppb","bplpppppppppppdb","bpppsppptpppsppb","bppppppppppppddb","bddddddddddddddd",".bbbbbbbbbbbbbb.","................","................","................","................"] } },
  // 4. Key
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Key', 'Sword', 'Spoon', 'Wrench'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#ffffff', t: '#ca8a04' }, grid: ["................","................","................","..bbbb..........",".bllllb.........","bpbbppbbbbbbbbb.","bpbbpppppppppppb","bpbbppbbbbbbpppb",".bddddb...bpbppb","..bbbb....bpbppb","..........bb.bb.","................","................","................","................","................"] } },
  // 5. Padlock
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Padlock', 'Bag', 'House', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#cbd5e1', b: '#0f172a', s: '#94a3b8', t: '#fef08a' }, grid: [".....bbbbbb.....","....bllllllb....","...bllbbbbllb...","...blb....blb...","...blb....blb...","..bbbbbbbbbbbb..","..bppppppppppb..","..bptttttppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppbbppppb..","..bppppppppddb..","..bdddddddddddb.","..bbbbbbbbbbbb..","................","................"] } },
  // 6. Sword
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Sword', 'Key', 'Pencil', 'Arrow'], answer: 0,
    pixelArt: { palette: { p: '#cbd5e1', d: '#64748b', l: '#ffffff', b: '#0f172a', s: '#facc15', t: '#78350f' }, grid: [".......bb.......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","......blpb......","...bbbbbbbbbb...","...bssssssssb...","...bbbbttbbbb...","......bttb......","......bttb......","......bssb......",".......bb......."] } },
  // 7. Shield
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Shield', 'Heart', 'Badge', 'Plate'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1e3a8a', l: '#facc15', b: '#0f172a', s: '#93c5fd', t: '#ffffff' }, grid: ["..bbbbbbbbbbbb..",".bllllllllllllb.",".blpppppppppplb.",".blpppllllppplb.",".blpppppppppplb.",".blppllllllpllb.",".blpppppppppplb.","..blppppppppdb..","..blppppppppdb..","...blppppppdb...","....blppppdb....",".....blppdb.....","......bldb......",".......bb.......","................","................"] } },
  // 8. Book
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Book', 'Brick', 'Chocolate', 'Phone'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#93c5fd' }, grid: ["..bbbbbbbbbbbb..",".bdpppppppppppb.",".bdpppssssppppb.",".bdpppssssppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdpppppppppppb.",".bdbbbbbbbbbbbb.",".bdlllllllllllb.",".bdlllllllllllb.","..bbbbbbbbbbbb..","................","................"] } },
  // 9. Pencil
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Pencil', 'Candle', 'Rocket', 'Carrot'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#f472b6', b: '#0f172a', s: '#fed7aa', t: '#94a3b8' }, grid: [".....bbbbbb.....",".....bllllb.....",".....bllllb.....",".....bttttb.....",".....bppppb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bplpdb.....",".....bssssb.....","......bssb......","......bppb......",".......bb.......",".......bb.......","................"] } },
  // 10. Hammer
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Hammer', 'Wrench', 'Axe', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#94a3b8', d: '#475569', l: '#cbd5e1', b: '#0f172a', s: '#78350f', t: '#451a03' }, grid: ["................","..bbbbbbbbbbbb..",".bllllllllllllb.",".bppppppppppppb.",".bddddddddddddb.","..bbbbbssbbbbb..","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bsst......","......bbbb......","................"] } },
  // 11. Umbrella
  { type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Umbrella', 'Mushroom', 'Tree', 'Parachute'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#78350f', t: '#ffffff' }, grid: [".......bb.......","....bbbbbbbb....","..bbplppppppbb..",".bplppppppppddb.","bplppppppppppddb","bppppppppppppddb","bbbbbbbbbbbbbbbb",".......bsb......",".......bsb......",".......bsb......",".......bsb......",".......bsb......",".......bsb..bb..",".......bssbbsb..","........bbbbb...","................"] } },
  // 12. Glasses
  { type: 'PSYCHIC', difficulty: 1, q: 'What is this?', options: ['Glasses', 'Binoculars', 'Bicycle', 'Eyes'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#0f172a', l: '#38bdf8', b: '#0f172a', s: '#e0f2fe', t: '#94a3b8' }, grid: ["................","................","................","................","................",".bbbbbb..bbbbbb.","bpslllpbbpslllp.","bpllllpbbpllllp.","bpllllp..bplllp.",".bbbbbb..bbbbbb.","................","................","................","................","................","................"] } },
  // 13. Smartphone
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Smartphone', 'Book', 'Door', 'TV'], answer: 0,
    pixelArt: { palette: { p: '#1e293b', d: '#38bdf8', l: '#bae6fd', b: '#0f172a', s: '#f8fafc', t: '#475569' }, grid: ["....bbbbbbbb....","...bppppppppb...","...bpbddddbpb...","...bpbdlllbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbddddbpb...","...bpbbbbbbpb...","...bpppsspppb...","....bbbbbbbb....","................","................"] } },
  // 14. Laptop
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Laptop', 'TV', 'Book', 'Briefcase'], answer: 0,
    pixelArt: { palette: { p: '#475569', d: '#38bdf8', l: '#cbd5e1', b: '#0f172a', s: '#e0f2fe', t: '#1e293b' }, grid: ["................","................","..bbbbbbbbbbbb..","..bppppppppppb..","..bpddddddddpb..","..bpdssdddddpb..","..bpddddddddpb..","..bpddddddddpb..","..bppppppppppb..",".bbbbbbbbbbbbbb.","bllllllllllllllb","bttttttttttttttb",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 15. Camera
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Camera', 'TV', 'Radio', 'Car'], answer: 0,
    pixelArt: { palette: { p: '#334155', d: '#1e293b', l: '#38bdf8', b: '#0f172a', s: '#f8fafc', t: '#ef4444' }, grid: ["................","................",".....bbbbbb.....","....bppppppb....",".bbbbbbbbbbbbbb.","bpppppppppppttpb","bppppbbbbppppppb","bpppbllllbpppppb","bpppblsslbpppppb","bpppbllllbppppdb","bppppbbbbppppddb","bddddddddddddddd",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 16. Lightbulb
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Lightbulb', 'Balloon', 'Egg', 'Pear'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef9c3', b: '#0f172a', s: '#94a3b8', t: '#475569' }, grid: [".....bbbbbb.....","...bbppppppbb...","..bplllppppppb..",".bpllllpppppppb.",".bplppppppppppb.",".bpppppppppppdb.","..bppppppppddb..","...bppppppddb...","....bppppddb....","....bbbbbbbb....","....bssssssb....","....bttttttb....","....bssssssb....",".....bbbbbb.....","................","................"] } },
  // 17. Battery
  { type: 'ELECTRIC', difficulty: 1, q: 'What is this?', options: ['Battery', 'Bottle', 'Can', 'Flashlight'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#94a3b8', t: '#f8fafc' }, grid: [".....bbbbbb.....",".....bssssb.....","...bbbbbbbbbb...","...bssssssssb...","...bppppppppb...","...bplllppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bppppppppb...","...bddddddddb...","...bddddddddb...","...bssssssssb...","...bbbbbbbbbb...","................","................"] } },
  // 18. Magnet
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Magnet', 'Horseshoe', 'Rainbow', 'Cup'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#cbd5e1', b: '#0f172a', s: '#f8fafc', t: '#94a3b8' }, grid: ["................","..bbbb....bbbb..","..bllb....bllb..","..bllb....bllb..","..bbbb....bbbb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bppb....bppb..","..bpppbbbbpppb..","..bppppppppppb..","...bppppppppb...","....bdddddddb...",".....bbbbbbb....","................","................"] } },
  // 19. Trophy
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Trophy', 'Cup', 'Crown', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#b45309', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#ca8a04' }, grid: ["..bbbbbbbbbbbb..",".bbppppppppppbb.","bpbplllppppppbpb","bpbplppppppppbpb",".bbbppppppppbbb.","...bppppppppb...","....bppppddb....",".....bppddb.....","......bddb......","......bddb......",".....bddddb.....","....bbbbbbbb....","...bssssssssb...","...bbbbbbbbbb...","................","................"] } },
  // 20. Gift Box
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Gift Box', 'Cake', 'House', 'Dice'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#fef08a', t: '#ffffff' }, grid: ["....bbb..bbb....","...blllbblssb...","....bbbllbbb....","..bbbbbbbbbbbb..","..bpppplllpppb..","..bbbbbbbbbbbb..","...bppplllppb...","...bppplllppb...","...bllllllllb...","...bppplllppb...","...bppplllppb...","...bdddttdddb...","...bbbbbbbbbb...","................","................","................"] } },
  // 21. Guitar
  { type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Guitar', 'Violin', 'Spoon', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#1e293b', t: '#b45309' }, grid: ["......bbbb......","......bppb......",".......bb.......",".......bd.......",".......bd.......",".......bd.......",".....bbbbbb.....","....bppppppb....","....bppbsspb....","...bpppbsbppb...","...bppppppppb...","...bppppppppb...","....bdddddddb...",".....bbbbbbb....","................","................"] } },
  // 22. Drum
  { type: 'FIGHTING', difficulty: 1, q: 'What is this?', options: ['Drum', 'Hat', 'Cake', 'Bucket'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#f8fafc', b: '#0f172a', s: '#facc15', t: '#cbd5e1' }, grid: ["................","..bb........bb..","...bb......bb...","....bbbbbbbb....","..bbllllllllbb..",".bllllllllllllb.",".bbbbbbbbbbbbbb.",".bppspppspppspb.",".bpppspppsppppb.",".bppspppspppspb.",".bddddddddddddb.","..bbbbbbbbbbbb..","................","................","................","................"] } },
  // 23. Bell
  { type: 'STEEL', difficulty: 1, q: 'What is this?', options: ['Bell', 'Trophy', 'Hat', 'Lamp'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#b45309', t: '#ffffff' }, grid: [".......bb.......","......bppb......","....bbppppbb....","...bplppppppb...","...bplppppppb...","..bplppppppppb..","..bplppppppppb..","..bppppppppddb..",".bppppppppppddb.",".bddddddddddddb.","..bbbbbbbbbbbb..","......bppb......","......bbbb......","................","................","................"] } },
  // 24. Candle
  { type: 'FIRE', difficulty: 1, q: 'What is this?', options: ['Candle', 'Pencil', 'Rocket', 'Chalk'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#facc15', b: '#0f172a', s: '#f97316', t: '#ef4444' }, grid: [".......bb.......","......bttb......","......bslb......","......bllb......",".......bb.......",".....bbbbbb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bddddb.....","....bbbbbbbb....","................","................"] } },
  // 25. Balloon
  { type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Balloon', 'Lollipop', 'Lightbulb', 'Apple'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#f8fafc', t: '#db2777' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bplllppppppppb.",".bpllpppppppppb.",".bplpppppppppdb.",".bppppppppppddb.","..bppppppppddb..","...bppppppddb...","....bbddddbb....","......bppb......",".......bb.......","........b.......",".......b........","........b.......","................","................"] } },
  // 26. Backpack
  { type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Backpack', 'Padlock', 'House', 'Chair'], answer: 0,
    pixelArt: { palette: { p: '#2563eb', d: '#1e3a8a', l: '#60a5fa', b: '#0f172a', s: '#facc15', t: '#93c5fd' }, grid: [".....bbbbbb.....",".....bppppb.....","...bbbbbbbbbb...","..bppppppppppb..","..bplllppppppb..","..bppppppppppb..","..bppppppppppb..","..bppbbbbbbppb..","..bppbssssbppb..","..bppbppppbppb..","..bppbppppbppb..","..bdddddddddddb.","..bbbbbbbbbbbb..","................","................","................"] } },
  // 27. Gem / Diamond
  { type: 'ROCK', difficulty: 1, q: 'What is this?', options: ['Gem / Diamond', 'Heart', 'Star', 'Shield'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#ffffff', t: '#7dd3fc' }, grid: ["................","................","....bbbbbbbb....","...bllllllllb...","..bllssppppppb..",".bllppppppppddb.","..bppppppppddb..","...bppppppddb...","....bppppddb....",".....bppddb.....","......bddb......",".......bb.......","................","................","................","................"] } },
  // 28. Soccer / Football
  { type: 'FIGHTING', difficulty: 1, q: 'Which sport uses this black-and-white ball?', options: ['Soccer / Football', 'Basketball', 'Baseball', 'Tennis'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#94a3b8' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppddddddppb..",".bpppddddddpppb.",".bddppppppppddb.","bdddpppddpppdddb","bdddppddddppdddb","bppppppddppppppb","bppppppppppppppb",".bppddppppddppb.",".bpdddppppdddpb.","..bssssssssssb..","...bbssssssbb...",".....bbbbbb.....","................"] } },
  // 29. Basketball
  { type: 'FIRE', difficulty: 1, q: 'What sports ball is this?', options: ['Basketball', 'Soccer Ball', 'Orange', 'Pumpkin'], answer: 0,
    pixelArt: { palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#ea580c', t: '#1e293b' }, grid: ["................",".....bbbbbb.....","...bbppbbppbb...","..bplppbppplpb..",".bplpppbppppddb.",".bppbppbppbppdb.","bppbpppbpppbppdb","bbbbbbbbbbbbbbbb","bppbpppbpppbppdb","bppbpppbpppbppdb",".bpppppbppppddb.",".bddddpbppddddb.","..bddddbbddddb..","...bbddddddbb...",".....bbbbbb.....","................"] } },
  // 30. Baseball
  { type: 'NORMAL', difficulty: 1, q: 'What sports ball has red stitching?', options: ['Baseball', 'Tennis Ball', 'Soccer Ball', 'Golf Ball'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#ef4444', t: '#dc2626' }, grid: ["................",".....bbbbbb.....","...bbppppppbb...","..bppsppppsppb..",".bpppsppppspppb.",".bpppsppppspppb.","bppppppppppppppb","bpppplllllpppppb","bppppppppppppppb","bpppddppppddpppb",".bpppsppppsppdb.",".bpppsppppspddb.","..bdddddddddddb.","...bbddddddbb...",".....bbbbbb.....","................"] } },
  // 31. Tennis Racket
  { type: 'GRASS', difficulty: 1, q: 'What sports equipment is used to hit a yellow ball over a net?', options: ['Tennis Racket', 'Baseball Bat', 'Guitar', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#22c55e', d: '#15803d', l: '#f8fafc', b: '#0f172a', s: '#cbd5e1', t: '#78350f' }, grid: ["......bbbbbb....","....bbppppppbb..","...bplslslslppb.","...bpslslslslpb.","...bplslslslppb.","...bpslslslslpb.","...bplslslslppb.","....bbppppppbb..",".....bbppppbb...","......bppppb....","......bttb......",".....bttb.......","....bttb........","...bttb.........","...bbb..........","................"] } },
  // 32. Piano
  { type: 'NORMAL', difficulty: 1, q: 'What musical instrument has black and white keys?', options: ['Piano', 'Guitar', 'Drum', 'Trumpet'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#1e293b', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#334155' }, grid: ["................","................",".bbbbbbbbbbbbbb.",".bddddddddddddb.",".bbbbbbbbbbbbbb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bpdppdppdppdpb.",".bppppppppppppb.",".bppppppppppppb.",".bssssssssssssb.",".bbbbbbbbbbbbbb.","................","................","................"] } },
  // 33. Musical Note
  { type: 'FAIRY', difficulty: 1, q: 'What symbol represents a sound in sheet music?', options: ['Musical Note', 'Question Mark', 'Flag', 'Key'], answer: 0,
    pixelArt: { palette: { p: '#ec4899', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#f472b6', t: '#ffffff' }, grid: ["................",".....bbbbbbbb...",".....bppppppb...",".....bppppppb...",".....bppb..bb...",".....bppb..bpb..",".....bppb..bpb..",".....bppb..bpb..","..bbbbppb..bpb..",".bplppppb.bbbb..",".bppppppb.bplpb.","..bddddb..bpppb.","...bbbb....bbb..","................","................","................"] } },
  // 34. Headphones
  { type: 'ELECTRIC', difficulty: 1, q: 'What device lets you listen to music privately?', options: ['Headphones', 'Glasses', 'Magnet', 'Crown'], answer: 0,
    pixelArt: { palette: { p: '#3b82f6', d: '#1e3a8a', l: '#93c5fd', b: '#0f172a', s: '#1e293b', t: '#cbd5e1' }, grid: ["................","....bbbbbbbb....","..bbppppppppbb..",".bppb......bppb.",".bpb........bpb.","bppb........bppb","bpb..........bpb","bppb........bppb","bttbb......bbttb","bptsb......bstpb","bptsb......bstpb","bptsb......bstpb","bptsb......bstpb",".bbbb......bbbb.","................","................"] } },
  // 35. Paper Lantern
  { type: 'FIRE', difficulty: 1, q: 'What glowing paper decoration is hung at festivals across Asia?', options: ['Paper Lantern', 'Balloon', 'Pumpkin', 'Bell'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#facc15', b: '#0f172a', s: '#fca5a5', t: '#ca8a04' }, grid: [".......bb.......",".....bbbbbb.....",".....bllllb.....","...bbbbbbbbbb...","..bppppppppppb..",".bppdppppppdppb.",".bplppppppppddb.",".bppppplllppddb.",".bppdppppppdppb.","..bdddddddddddb.","...bbbbbbbbbb...",".....bllllb.....",".....bbbbbb.....","......l..l......","......t..t......","................"] } },
  // 36. Boomerang
  { type: 'FLYING', difficulty: 2, q: 'Which curved throwing tool is traditionally associated with Australia?', options: ['Boomerang', 'Banana', 'Arrow', 'Sword'], answer: 0,
    pixelArt: { palette: { p: '#d97706', d: '#92400e', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#f8fafc' }, grid: ["................",".........bbbb...",".......bbplpb...","......bppsppb...",".....bplppdb....","....bppppdb.....","...bptppdb......","...bppppb.......","....bppppb......",".....bplppb.....","......bppsppb...",".......bbplpb...",".........bbbb...","................","................","................"] } },
  // 37. Knight
  { type: 'DARK', difficulty: 2, q: 'Which chess piece moves in an L-shape?', options: ['Knight', 'Rook', 'Bishop', 'Pawn'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#0f172a', s: '#cbd5e1', t: '#475569' }, grid: [".....bbbb.......","....bplppb......","...bplppppb.....","..bppbpppppb....","..bppppppppb....","...bbbbppppb....","......bppppb....",".....bplppdb....","....bplppddb....","....bppppddb....","....bddddddb....","...bbbbbbbbbb...","..bssssssssssb..","..bbbbbbbbbbbb..","................","................"] } },
];

if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) {
  VISUAL_QUESTIONS.push(...OBJECTS_VISUAL_QUESTIONS);
}
if (typeof VISUAL_CATEGORIES !== 'undefined') {
  VISUAL_CATEGORIES['objects'] = OBJECTS_VISUAL_QUESTIONS;
}
