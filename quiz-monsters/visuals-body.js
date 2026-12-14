/********************************************************************
 * visuals-body.js
 * Chapter 3: Human Body & Organs (25 entries)
 * Auto-registers into VISUAL_QUESTIONS & VISUAL_CATEGORIES
 ********************************************************************/

const BODY_VISUAL_QUESTIONS = [
  // 182. Eye
  { id: 182, subcategory: 'Head & Face', desc: 'The eye, a feature of the human head or face.', type: 'PSYCHIC', difficulty: 1, q: 'What body part is this?', options: ['Eye', 'Ear', 'Nose', 'Mouth'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#1d4ed8', t: '#ffffff' }, grid: ["................","................","....bbbbbbbb....","..bbppppppppbb..",".bppllllssppppb.","bpplltbbsslppppb","bppllbbsbslppppb","bpplllssssppppdb",".bpppppppppppdb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
  // 183. Ear
  { id: 183, subcategory: 'Head & Face', desc: 'The ear, a feature of the human head or face.', type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Ear', 'Eye', 'Hand', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bbbbbbbb....","...bllllllllb...","..blpppppppplb..",".blppbbbbbbpplb.",".blppbddddbpplb.",".blppbdsbsbpplb.",".blppbbssbbpplb.","..blpppbpppppdb.","...bpppbbppppdb.","...bppddddppdb..","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 184. Nose
  { id: 184, subcategory: 'Head & Face', desc: 'The nose, a feature of the human head or face.', type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Nose', 'Ear', 'Eye', 'Thumb'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".......bb.......","......bllb......","......bppb......",".....bppppb.....",".....bppppb.....","....bppppppb....","...bppppppppb...","..bppllllppppb..",".bppppppppppppb.",".bppbbppppbbppb.","..bdddddddddddb.","...bbbbbbbbbb...","................","................","................","................"] } },
  // 185. Mouth / Lips
  { id: 185, subcategory: 'Head & Face', desc: 'The mouth / lips, a feature of the human head or face.', type: 'FAIRY', difficulty: 1, q: 'What body part is this?', options: ['Mouth / Lips', 'Eye', 'Ear', 'Hand'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#ffffff', b: '#0f172a', s: '#fda4af', t: '#881337' }, grid: ["................","................","..bbbb....bbbb..",".bppppb..bppppb.","bppppppbbppppppb","bllllllllllllllb","bttttttttttttttb",".bppppppppppppb.","..bppddddddppb..","...bbddddddbb...",".....bbbbbb.....","................","................","................","................","................"] } },
  // 186. Tongue
  { id: 186, subcategory: 'Head & Face', desc: 'The tongue, a feature of the human head or face.', type: 'POISON', difficulty: 1, q: 'What body part is this?', options: ['Tongue', 'Tooth', 'Knee', 'Finger'], answer: 0,
    pixelArt: { palette: { p: '#f43f5e', d: '#be185d', l: '#fda4af', b: '#0f172a', s: '#ffffff', t: '#9f1239' }, grid: ["................","..bbbbbbbbbbbb..",".bssssssssssssb.",".bttttttttttttb.","..bbppppppppbb..","...bpppddpppb...","...bpppddpppb...","...bpppddpppb...","...bpplddllpb...","....bppddppb....","....bdddddddb...",".....bbbbbbb....","................","................","................","................"] } },
  // 187. Tooth
  { id: 187, subcategory: 'Head & Face', desc: 'The tooth, a feature of the human head or face.', type: 'ROCK', difficulty: 1, q: 'What body part is this?', options: ['Tooth', 'Bone', 'Skull', 'Nail'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbbb....bbbb..",".bllllb..bllllb.","bppppppbbppppppb","bppppppppppppppb","bppppppppppppppb","bpppppppppppppdb",".bpppppppppppdb.",".bppppbbbbpppdb.","..bpppbbbbppdb..","..bpppb..bppdb..","...bppb..bpdb...","...bbb....bbb...","................","................","................","................"] } },
  // 188. Hand
  { id: 188, subcategory: 'Limbs & Gestures', desc: 'The hand, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Hand', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["....bb.bb.bb....","...bppbppbppb...","...bppbppbppb.bb","bb.bppbppbppbbpb","bpbbppppppppbppb","bppbpppppppppppb",".bppppppppppppb.",".bppppppppppppb.","..bppppppppppdb.","..bdddddddddddb.","...bdddddddddb..","....bbbbbbbbb...","................","................","................","................"] } },
  // 189. Fist
  { id: 189, subcategory: 'Limbs & Gestures', desc: 'The fist, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Fist', 'Foot', 'Head', 'Elbow'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["................","...bbbbbbbbbb...","..bppbppbppbpb..",".bppbppbppbpppb.",".bbbbbbbbbbbbbb.",".bppppppppppppb.",".bpppbbbbpppppb.",".bppppppppppppb.","..bppppppppppdb.","...bdddddddddb..","....bdddddddb...","....bbbbbbbbb...","................","................","................","................"] } },
  // 190. Pointing Finger
  { id: 190, subcategory: 'Limbs & Gestures', desc: 'The pointing finger, part of the human limbs or a hand gesture.', type: 'NORMAL', difficulty: 1, q: 'What body part is this?', options: ['Pointing Finger', 'Foot', 'Nose', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: ["......bbbb......",".....bllllb.....",".....bppppb.....",".....bppppb.....",".....bppppbbbb..","...bbbppppbppb..","..bppbppppppppb.","..bpppppppppppb.","..bppppppppppdb.","...bppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  // 191. Thumbs Up
  { id: 191, subcategory: 'Limbs & Gestures', desc: 'The thumbs up, part of the human limbs or a hand gesture.', type: 'NORMAL', difficulty: 1, q: 'What gesture / body part is this?', options: ['Thumbs Up', 'Foot', 'Ear', 'Knee'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#ffffff' }, grid: [".....bbbb.......","....bllllb......","....bppppb......","....bppppb......","....bppppbbbbbb.","..bbbppppppppppb","..bpppppppppppbb","..bppppppppppppb","..bpppppppppppbb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................"] } },
  // 192. Foot
  { id: 192, subcategory: 'Limbs & Gestures', desc: 'The foot, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Foot', 'Hand', 'Ear', 'Arm'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["....bbbb........","...bppppb.......","...bppppb.......","...bppppb.......","...bppppb.......","...bppppbbbb....","...bppppppppbb..","..bpppppppppppbb","..bpppppppppbppb","...bddddddddbbbb","....bbbbbbbb....","................","................","................","................","................"] } },
  // 193. Arm / Bicep
  { id: 193, subcategory: 'Limbs & Gestures', desc: 'The arm / bicep, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Arm / Bicep', 'Leg', 'Neck', 'Back'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#9a3412' }, grid: ["...bbbb.........","..bppppb........","..bppppb........",".bpppppb..bbbb..",".bppppbb.bllllb.",".bpppb..bppppppb",".bppppbbpppppppb","..bppppppppppppb","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................","................"] } },
  // 194. Leg
  { id: 194, subcategory: 'Limbs & Gestures', desc: 'The leg, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Leg', 'Arm', 'Finger', 'Neck'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: [".....bbbbbb.....","....bppppppb....","....bppppppb....","....bppddppb....",".....bppppb.....",".....bppppb.....",".....bppppb.....",".....bppppb.....","....bppppppbb...","....bddddddddb..","....bbbbbbbbbb..","................","................","................","................","................"] } },
  // 195. Brain
  { id: 195, subcategory: 'Internal & Skeletal', desc: 'The brain, a vital internal organ or skeletal structure.', type: 'PSYCHIC', difficulty: 1, q: 'What organ is this?', options: ['Brain', 'Heart', 'Lungs', 'Stomach'], answer: 0,
    pixelArt: { palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#0f172a', s: '#db2777', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbppppppppbb..",".bppddppppddppb.","bpppllddpplllppb","bpppddppppddpppb","bppddppddppddppb","bppppddddddppppb",".bppppppppppppb.","..bbddddddddbb..","......bddddb....",".......bbbb.....","................","................","................","................","................"] } },
  // 196. Heart
  { id: 196, subcategory: 'Internal & Skeletal', desc: 'The heart, a vital internal organ or skeletal structure.', type: 'FAIRY', difficulty: 1, q: 'What is this?', options: ['Heart', 'Brain', 'Apple', 'Strawberry'], answer: 0,
    pixelArt: { palette: { p: '#ef4444', d: '#b91c1c', l: '#fca5a5', b: '#0f172a', s: '#dc2626', t: '#ffffff' }, grid: ["................","..bbbb....bbbb..",".bppppb..bppppb.","bplllppbbppppppb","bplllppppppppppb","bplppppppppppppb","bppppppppppppddb",".bppppppppppddb.","..bppppppppddb..","...bppppppddb...","....bppppddb....",".....bppddb.....","......bddb......",".......bb.......","................","................"] } },
  // 197. Lungs
  { id: 197, subcategory: 'Internal & Skeletal', desc: 'The lungs, a vital internal organ or skeletal structure.', type: 'FLYING', difficulty: 1, q: 'What organ is this?', options: ['Lungs', 'Heart', 'Brain', 'Liver'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#e11d48', l: '#fecdd3', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' }, grid: [".......bb.......",".......bsb......","...bbbbbsbbbbb..","..bppppbsbppppb.",".bpplppb.bpplppb","bppppppb.bpppppb","bppppppb.bpppppb","bpppppdb.bpddddb","bppdddb...bddddb",".bbbbb.....bbbbb","................","................","................","................","................","................"] } },
  // 198. Bone
  { id: 198, subcategory: 'Internal & Skeletal', desc: 'The bone, a vital internal organ or skeletal structure.', type: 'GROUND', difficulty: 1, q: 'What body part is this?', options: ['Bone', 'Tooth', 'Stick', 'Spoon'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["..bbb......bbb..",".blllb....blllb.",".bppppbbbbppppb.","..bbppppppppbb..","....bppppppb....","....bppppppb....","....bppppppb....","....bppppppb....","..bbppppppppbb..",".bppppbbbbppppb.",".bddddb....bdddd",".bbbbb......bbbb","................","................","................","................"] } },
  // 199. Skull
  { id: 199, subcategory: 'Internal & Skeletal', desc: 'The skull, a vital internal organ or skeletal structure.', type: 'GHOST', difficulty: 1, q: 'What is this?', options: ['Skull', 'Tooth', 'Egg', 'Helmet'], answer: 0,
    pixelArt: { palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#94a3b8', t: '#e2e8f0' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbppppbbpppb","bppbbbbppbbbbppb","bppppppppppppppb",".bpppppbbpppppb.","..bbppppppppbb..","...bpbbppbbpb...","...bddddddddb...","....bbbbbbbb....","................","................","................","................"] } },
  // 200. Hair
  { id: 200, subcategory: 'Head & Face', desc: 'The hair, a feature of the human head or face.', type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Hair', 'Hat', 'Shoes', 'Gloves'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#fed7aa', t: '#d97706' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blpppppppppppppb","bpppbbbbbbbbpppb","bppbssssssssbppb","bppbssbppbssbppb","bppbssssssssbppb","bppbssttttssbppb",".bbbssssssssbbb.","....bbbbbbbb....","................","................","................","................","................"] } },
  // 201. Stomach
  { id: 201, subcategory: 'Internal & Skeletal', desc: 'The stomach, a vital internal organ or skeletal structure.', type: 'POISON', difficulty: 1, q: 'What organ is this?', options: ['Stomach', 'Brain', 'Eye', 'Foot'], answer: 0,
    pixelArt: { palette: { p: '#fb7185', d: '#be185d', l: '#fecdd3', b: '#0f172a', s: '#f43f5e', t: '#fda4af' }, grid: [".....bbb........","....bpppb.......","....bpppb.......","....bpppb.bbbb..","...bppppbbppppb.","..bpplllpppppppb",".bpplllppppppppb",".bppppppppppppdb","..bppppppppppddb","...bddddddddddb.","....bbbbbbbppdb.","..........bbbb..","................","................","................","................"] } },
  // 202. Mustache
  { id: 202, subcategory: 'Head & Face', desc: 'The mustache, a feature of the human head or face.', type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Mustache', 'Eyebrow', 'Mouth', 'Ear'], answer: 0,
    pixelArt: { palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#92400e', t: '#d97706' }, grid: ["................","................","................","................","...bbbb..bbbb...","..bllllbbllllb..",".bppppppppppppb.","bbppppppppppppbb","bdddddb..bdddddb",".bbbbb....bbbbb.","................","................","................","................","................","................"] } },
  // 203. Footprint
  { id: 203, subcategory: 'Limbs & Gestures', desc: 'The footprint, part of the human limbs or a hand gesture.', type: 'GROUND', difficulty: 1, q: 'What is this?', options: ['Footprint', 'Handprint', 'Leaf', 'Shoe'], answer: 0,
    pixelArt: { palette: { p: '#475569', d: '#1e293b', l: '#94a3b8', b: '#0f172a', s: '#334155', t: '#cbd5e1' }, grid: ["...bb.bb.bb.....","..bppbpdbppb.bb.","...bb.bb.bb..bpb","....bbbbbbbb....","...bppppppppb...","...bppppppppb...","....bppppppb....","....bppddddb....","....bdddddddb...","....bdddddddb...",".....bbbbbbb....","................","................","................","................","................"] } },
  // 204. Teardrop / Water Drop
  { id: 204, subcategory: 'Head & Face', desc: 'The teardrop / water drop, a feature of the human head or face.', type: 'WATER', difficulty: 1, q: 'What is this?', options: ['Teardrop / Water Drop', 'Fire', 'Leaf', 'Rock'], answer: 0,
    pixelArt: { palette: { p: '#38bdf8', d: '#0284c7', l: '#e0f2fe', b: '#0f172a', s: '#7dd3fc', t: '#ffffff' }, grid: [".......bb.......","......bppb......",".....bppppb.....","....bplppppb....","...bpllpppppb...","...bpllpppppb...","..bpplppppppdb..","..bpppppppppddb.","..bpppppppppddb.","...bddddddddddb.","....bbbbbbbbbb..","................","................","................","................","................"] } },
  // 205. Knee / Bent Leg
  { id: 205, subcategory: 'Limbs & Gestures', desc: 'The knee / bent leg, part of the human limbs or a hand gesture.', type: 'FIGHTING', difficulty: 1, q: 'What body part is this?', options: ['Knee / Bent Leg', 'Hand', 'Ear', 'Eye'], answer: 0,
    pixelArt: { palette: { p: '#fed7aa', d: '#d97706', l: '#ffedd5', b: '#0f172a', s: '#ea580c', t: '#78350f' }, grid: ["..bbbb..........",".bppppb.........",".bppppppbb......","..bpppppplbb....","...bppppppplb...","....bbbbppppb...",".......bppppb...",".......bppppb...","......bpppppb...","......bdddddb...","......bbbbbbb...","................","................","................","................","................"] } },
  // 206. Smile / Face
  { id: 206, subcategory: 'Head & Face', desc: 'The smile / face, a feature of the human head or face.', type: 'NORMAL', difficulty: 1, q: 'What is this?', options: ['Smile / Face', 'Hand', 'Foot', 'Heart'], answer: 0,
    pixelArt: { palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#ffffff' }, grid: ["....bbbbbbbb....","..bbllllllllbb..",".blppppppppppplb","blppbppppppbpppb","bpppbbppppbbpppb","bppppppppppppppb","bpppbppppppbpppb","bppppbbbbbbppppb",".bppppppppppppb.","..bbddddddddbb..","....bbbbbbbb....","................","................","................","................","................"] } },
];

if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) {
  VISUAL_QUESTIONS.push(...BODY_VISUAL_QUESTIONS);
}
if (typeof VISUAL_CATEGORIES !== 'undefined') {
  VISUAL_CATEGORIES['body'] = BODY_VISUAL_QUESTIONS;
}
