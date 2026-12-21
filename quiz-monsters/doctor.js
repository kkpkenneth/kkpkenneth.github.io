/********************************************************************
 * doctor.js
 * South Asia Region Gimmick (INDIA): 4x4 Taj Mahal Monument &
 * Doctor Anatomy Clinic — Drag-and-Drop Organ System Puzzles
 * (Tongue Map, Digestive, Circulatory, Nervous, Skeletal, Muscular,
 *  Respiratory & Master Surgeon; uses 16x16 visuals-body.js sprites)
 ********************************************************************/

const TAJ_MAHAL_PLACEMENT = {
  mapId: 'INDIA',
  x: 12,
  y: 2,
  w: 4,
  h: 4,
  doorX: 13,
  doorW: 2,
  doorY: 6
};

function isTajMahalMap() {
  return typeof state !== 'undefined' && state && String(state.currentMapId || '').toUpperCase() === 'INDIA';
}

function isTajMahalBlockedTile(col, row) {
  if (!isTajMahalMap()) return false;
  const p = TAJ_MAHAL_PLACEMENT;
  return col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h;
}

function isTajMahalEntranceTile(col, row) {
  if (!isTajMahalMap()) return false;
  const p = TAJ_MAHAL_PLACEMENT;
  return row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW;
}

let _tajMahalWasOnMat = false;

function drawTajMahalOnCanvas(ctx, animTick) {
  if (!isTajMahalMap()) return;
  const p = TAJ_MAHAL_PLACEMENT;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts;
  const h = p.h * ts;

  ctx.save();

  // 1. Pulsing golden entrance mat at (13..14, 6)
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const pulse = Math.sin((animTick || performance.now()) / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(dx + Math.floor(dw / 2) - 2, dy + 11, 4, 10);
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 14, 10, 4);

  // 2. 4x4 Taj Mahal Pixel-Art Monument
  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.fillRect(x + 4, y + h - 6, w - 8, 8);

  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + 4, y + h - 18, w - 8, 14);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 6, y + h - 22, w - 12, 8);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + Math.floor(w / 2) - 18, y + h - 12, 36, 6);

  const drawMinaret = (mx, my, mw, mh) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(mx, my + 8, mw, mh - 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mx + 1, my + 8, Math.max(2, mw - 3), mh - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.38), mw + 2, 2);
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.66), mw + 2, 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(mx, my + 3, mw, 5);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(mx + Math.floor(mw / 2) - 1, my, 2, 4);
  };
  drawMinaret(x + 6, y + 22, 8, h - 42);
  drawMinaret(x + w - 14, y + 22, 8, h - 42);
  drawMinaret(x + 22, y + 34, 6, h - 54);
  drawMinaret(x + w - 28, y + 34, 6, h - 54);

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x + 26, y + 54, w - 52, h - 76);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 30, y + 54, w - 60, h - 76);

  const drawSmallDome = (cx, cy) => {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(cx - 8, cy + 4, 16, 8);
    ctx.fillRect(cx - 6, cy + 1, 12, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 1, cy - 3, 2, 4);
  };
  drawSmallDome(x + 38, y + 42);
  drawSmallDome(x + w - 38, y + 42);

  const midX = x + Math.floor(w / 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(midX - 20, y + 34, 40, 20);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(midX - 18, y + 24, 36, 16);
  ctx.fillRect(midX - 13, y + 18, 26, 8);
  ctx.fillRect(midX - 7, y + 14, 14, 5);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(midX + 10, y + 24, 8, 28);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(midX - 2, y + 6, 4, 9);
  ctx.fillRect(midX - 1, y + 2, 2, 5);

  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(midX - 15, y + 62, 30, 44);
  ctx.fillStyle = '#334155';
  ctx.fillRect(midX - 11, y + 70, 22, 36);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(midX - 8, y + 76, 16, 30);

  ctx.fillStyle = '#64748b';
  [x + 31, x + w - 41].forEach(nx => {
    ctx.fillRect(nx, y + 66, 10, 14);
    ctx.fillRect(nx, y + 86, 10, 16);
  });

  ctx.restore();

  const pw = state && state.playerWorld;
  const onMat = pw && !pw.isStepping && isTajMahalEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_tajMahalWasOnMat && !state.busy) {
    _tajMahalWasOnMat = true;
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') sfx.blip();
    openDoctorPuzzle();
  } else if (!onMat) {
    _tajMahalWasOnMat = false;
  }
}

/********************************************************************
 * DOCTOR ANATOMY PARTS (auto-pulls from visuals-body.js when loaded)
 ********************************************************************/
const DOCTOR_BODY_PARTS = {
  // --- Core & Head ---
  brain: {
    id: 'brain', name: 'Brain', matchNames: ['brain'],
    fact: 'The human brain contains ~86 billion neurons and controls thought, memory, and movement.',
    palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', s: '#db2777' },
    grid: ["................","....llllllll....","..llppppppppll..",".lppddppppddppl.",".lppppppppppppl.",".lppdppddppdppl.",".lppppppppppppl.",".lppddppppddppl.","..lppppppppppd..","...ddppddppdd...",".....dddddd.....","......ssss......",".......ss.......","................","................","................"]
  },
  eye: {
    id: 'eye', name: 'Eye', matchNames: ['eye', 'eyes'],
    fact: 'The retina uses rod and cone photoreceptor cells to convert light into electrical signals.',
    palette: { p: '#38bdf8', d: '#0f172a', l: '#ffffff', s: '#94a3b8' },
    grid: ["................","................","................","....ssssssss....","..ssllllllllss..",".slllppppppllls.",".sllppddddpplls.",".sllppdllppplls.",".sllppddddpplls.",".slllppppppllls.","..ssllllllllss..","....ssssssss....","................","................","................","................"]
  },
  ear: {
    id: 'ear', name: 'Ear', matchNames: ['ear', 'ears'],
    fact: 'Inside the inner ear, the spiral cochlea turns sound vibrations into nerve impulses and helps balance.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#ea580c' },
    grid: ["................",".....llllll.....","....lppppppd....","...lppddddppd...","...lpdppppppd...","...lpdppddppd...","...lpdpdppppd...","...lpdppddppd...","....lppddddpd...","....lppppppd....",".....lppppd.....",".....lpppd......","......ddd.......","................","................","................"]
  },
  nose: {
    id: 'nose', name: 'Nose', matchNames: ['nose'],
    fact: 'The nose warms, filters, and humidifies incoming air while housing olfactory receptors for smell.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#7c2d12' },
    grid: ["................",".......ll.......","......lppd......",".....lppppd.....",".....lppppd.....","....lppppppd....","...lppppppppd...","..lpppllllpppd..",".lppppppppppppd.",".lppsslllsspppd.","..dddddddddddd..","................","................","................","................","................"]
  },
  mouth: {
    id: 'mouth', name: 'Mouth', matchNames: ['mouth / lips', 'mouth', 'lips'],
    fact: 'Teeth mechanically break down food while salivary enzymes begin digesting starch right in the mouth.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#ffffff', s: '#fca5a5' },
    grid: ["................","................","................","....pp....pp....","..pppppppppppp..",".ppppsssssspppp.",".ppdlllllllldpp.",".ppdldddddlddpp.",".ppdlllllllldpp.","..pppppppppppp..","...dddddddddd...","................","................","................","................","................"]
  },
  throat: {
    id: 'throat', name: 'Throat', matchNames: ['throat'],
    fact: 'The throat (pharynx & larynx) routes air into the windpipe and food into the esophagus.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#fb7185' },
    grid: ["....pppppppp....","...lppppppppd...","....lppppppd....",".....lssssd.....",".....lpsspd.....",".....lpsspd.....",".....lpsspd.....",".....lpsspd.....","....llpsspdd....","...llppssppdd...","..llpppddpppdd..","..dddddddddddd..","................","................","................","................"]
  },

  // --- Tongue Map Taste Zones ---
  taste_bitter: {
    id: 'taste_bitter', name: 'Bitter', matchNames: [],
    fact: 'Bitter taste receptors help detect potentially toxic compounds; traditionally mapped to the back of the tongue.',
    palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', s: '#ffffff' },
    grid: ["................","....llllllll....","..llppppppppll..",".lppppppppppppd.",".lppppssssppppd.",".lpppspppppsppd.",".lpppsssspppppd.",".lpppspppppsppd.",".lppppssssppppd.","..dppppppppppd..","...dddddddddd...","................","................","................","................","................"]
  },
  taste_sour: {
    id: 'taste_sour', name: 'Sour', matchNames: [],
    fact: 'Sour taste detects acidity (H+ ions) in foods like lemons and vinegar; traditionally mapped to the sides of the tongue.',
    palette: { p: '#22c55e', d: '#15803d', l: '#bbf7d0', s: '#facc15' },
    grid: ["................","......llll......","....llppppdd....","...lppppppppd...","..lpppsssspppd..",".lpppspppppsppd.",".lpppspppppsppd.","..lpppsssspppd..","...lppppppppd...","....dddddddd....","................","................","................","................","................","................"]
  },
  taste_salty: {
    id: 'taste_salty', name: 'Salty', matchNames: [],
    fact: 'Salty taste detects sodium ions essential for nerve and fluid balance; traditionally mapped to the front sides.',
    palette: { p: '#38bdf8', d: '#0369a1', l: '#e0f2fe', s: '#ffffff' },
    grid: ["................","...llllllllll...","..lppppppppppd..",".lpppsssssspppd.",".lpppsllllspppd.",".lpppsssssspppd.",".lpppsllllspppd.",".lpppsssssspppd.","..dppppppppppd..","...dddddddddd...","................","................","................","................","................","................"]
  },
  taste_sweet: {
    id: 'taste_sweet', name: 'Sweet', matchNames: [],
    fact: 'Sweet taste identifies energy-rich sugars and carbohydrates; traditionally mapped to the tip of the tongue.',
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', s: '#f43f5e' },
    grid: ["................","......ssss......","....ssppppdd....","...sppllllppd...","..spplpppppppd..","..spplpppppppd..","...sppppppppd...","....dddddddd....","................","................","................","................","................","................","................","................"]
  },
  taste_umami: {
    id: 'taste_umami', name: 'Umami', matchNames: [],
    fact: 'Umami (savory) detects amino acids like glutamate found in broths, mushrooms, and tomatoes across the center.',
    palette: { p: '#f97316', d: '#9a3412', l: '#fed7aa', s: '#fde047' },
    grid: ["................","....llllllll....","..llppppppppll..",".lpppsssssspppd.",".lppsppppppsppd.",".lppsppddppsppd.",".lppsppppppsppd.",".lpppsssssspppd.","..dppppppppppd..","...dddddddddd...","................","................","................","................","................","................"]
  },

  // --- Digestive System ---
  liver: {
    id: 'liver', name: 'Liver', matchNames: ['liver'],
    fact: 'The liver filters blood, stores glycogen, and produces bile to help break down fats.',
    palette: { p: '#991b1b', d: '#450a0a', l: '#ef4444', s: '#b91c1c' },
    grid: ["................","................","................","....llllllll....","..llppppppppdd..",".lppppppppppppd.",".lppppppppppppd.",".lppppppddddddd.",".lppppdd........","..ddd...........","................","................","................","................","................","................"]
  },
  stomach: {
    id: 'stomach', name: 'Stomach', matchNames: ['stomach'],
    fact: 'The stomach churns food with hydrochloric acid and pepsin enzymes to break down proteins.',
    palette: { p: '#f97316', d: '#9a3412', l: '#fed7aa', s: '#fb923c' },
    grid: ["......ss........","......ss........","......ss.lll....","......ssppppp...",".....lpppppppd..","....lppppppppd..","...lpppppppppd..","...lpppppppppd..","...lppppppppd...","....dppppppd....",".....dddddd.....",".......ss.......",".......ss.......","................","................","................"]
  },
  duodenum: {
    id: 'duodenum', name: 'Small Intestine', matchNames: ['jejunum', 'duodenum'],
    fact: 'The coiled small intestine (duodenum, jejunum, ileum) absorbs ~90% of nutrients from digested food.',
    palette: { p: '#fb7185', d: '#be123c', l: '#fecdd3', s: '#f43f5e' },
    grid: ["................","...llllllllll...","..lppppppppppd..","..lppddddddppd..","..lppppppppppd..","..lppddddddppd..","..lppppppppppd..","..lppddddddppd..","..lppppppppppd..","...dddddddddd...","................","................","................","................","................","................"]
  },
  colon: {
    id: 'colon', name: 'Colon', matchNames: ['colon'],
    fact: 'The colon (large intestine) absorbs water and electrolytes and forms solid waste.',
    palette: { p: '#f97316', d: '#c2410c', l: '#fed7aa', s: '#ea580c' },
    grid: ["................","..llllllllllll..",".lppppppppppppd.",".lppddddddddppd.",".lppd......dppd.",".lppd......dppd.",".lppd......dppd.",".lppd......dppd.",".lppd......dppd.",".lppd.....ddppd.","..ddd....lppppd.","........lppddd..","........ppd.....","........dd......","................","................"]
  },
  appendix: {
    id: 'appendix', name: 'Appendix', matchNames: ['appendix'],
    fact: 'The appendix is a small pouch attached to the lower right caecum that houses beneficial gut bacteria.',
    palette: { p: '#fb7185', d: '#be123c', l: '#fde047', s: '#f59e0b' },
    grid: ["................","....pppp........","....ppdd........","...pppppp.......","...ppppppppp....","....pppppp......",".....dddd.......",".....ss.........",".....sll........","......sll.......",".......sll......","........ss......","................","................","................","................"]
  },

  // --- Circulatory System ---
  heart: {
    id: 'heart', name: 'Heart', matchNames: ['heart'],
    fact: 'Your four-chambered heart beats about 100,000 times a day, pumping oxygen-rich blood through your body.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#38bdf8' },
    grid: ["................","......ss..dd....","......ss..dd....","...lll....ppp...","..lpppp..ppppp..",".lppppppppppppd.",".lplppppppppppd.",".lppppppppppppd.","..pppppppppppd..","...pppppppppd...","....pppppppd....",".....pppppd.....","......pppd......",".......dd.......","................","................"]
  },
  aorta: {
    id: 'aorta', name: 'Aorta', matchNames: ['aorta'],
    fact: 'The aorta is the largest artery in the body, arching out of the heart to distribute oxygenated blood.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#dc2626' },
    grid: [".....p.p.p......",".....p.p.p......","....lllllll.....","...lpppppppd....","..lpppppppppd...","..lppdddddppd...","..lppd...dppd...",".........dppd...",".........dppd...",".........dppd...",".........dppd...",".........dddd...","................","................","................","................"]
  },
  vena_cava: {
    id: 'vena_cava', name: 'Vena Cava', matchNames: ['vena cava'],
    fact: 'The vena cava is the large vein that returns oxygen-poor blood from the body back to the heart.',
    palette: { p: '#3b82f6', d: '#1e3a8a', l: '#93c5fd', s: '#2563eb' },
    grid: ["..pp.......pp...","...pp.....pp....","....pp...pp.....",".....lpppd......",".....lpppd......",".....lpppd......",".....lpppd......",".....lpppd......",".....lpppd......","....pp...pp.....","...pp.....pp....","..dd.......dd...","................","................","................","................"]
  },
  arteries: {
    id: 'arteries', name: 'Arteries', matchNames: ['arteries'],
    fact: 'Arteries have thick, muscular walls to carry high-pressure oxygenated blood away from the heart.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#dc2626' },
    grid: ["................","......lppd......","......lppd......",".....llppdd.....","....lpp..ppd....","...lpp....ppd...","..lpp......ppd..",".lpp........ppd.",".pp..........pp.",".dd..........dd.","................","................","................","................","................","................"]
  },
  veins: {
    id: 'veins', name: 'Veins', matchNames: ['veins'],
    fact: 'Veins use one-way valves to carry blood smoothly back toward the heart.',
    palette: { p: '#3b82f6', d: '#1e3a8a', l: '#93c5fd', s: '#2563eb' },
    grid: ["................",".pp..........pp.",".lpp........ppd.","..lpp......ppd..","...lpp....ppd...","....lpp..ppd....",".....llppdd.....","......lppd......","......lppd......","......dddd......","................","................","................","................","................","................"]
  },
  blood: {
    id: 'blood', name: 'Blood', matchNames: ['blood'],
    fact: 'Blood transports oxygen via red blood cells, fights germs with white blood cells, and clots with platelets.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#ffffff' },
    grid: ["................",".......pp.......","......pppp......",".....ppppp......","....pplpppp.....","....plspppp.....","...pplpppppd....","...ppppppppd....","...ppppppppd....","...ppppppddd....","....pppppdd.....",".....ddddd......","................","................","................","................"]
  },

  // --- Nervous System ---
  cerebrum: {
    id: 'cerebrum', name: 'Cerebrum', matchNames: ['cerebrum'],
    fact: 'The cerebrum is the largest upper part of the brain, handling thought, language, and voluntary movement.',
    palette: { p: '#f472b6', d: '#be185d', l: '#fde047', s: '#f59e0b' },
    grid: ["....ssssssss....","..ssllllllllss..",".sllssllllsslls.",".slllllllllllls.",".sllsllssllslls.",".slllllllllllls.","..ssllllllllss..","...dssssssssd...","....ddddpppp....","......ddppdd....",".......dddd.....","................","................","................","................","................"]
  },
  cerebellum: {
    id: 'cerebellum', name: 'Cerebellum', matchNames: ['cerebellum'],
    fact: 'The cerebellum sits at the lower back of the brain and coordinates balance, posture, and fine motor control.',
    palette: { p: '#f472b6', d: '#be185d', l: '#fde047', s: '#f59e0b' },
    grid: ["....pppppppp....","..pppppppppppp..",".pppppppppppppp.","..pppppppppppp..","...ddppppppdd...",".....ddsslllls..","......dslllllls.","......dslsllsls.","......dslllllls.",".......dssssss..","................","................","................","................","................","................"]
  },
  medulla: {
    id: 'medulla', name: 'Medulla', matchNames: ['medulla'],
    fact: 'The medulla oblongata at the base of the brainstem automatically regulates breathing and heart rate.',
    palette: { p: '#f472b6', d: '#be185d', l: '#fde047', s: '#f59e0b' },
    grid: ["....pppppppp....","..pppppppppppp..","...ddppppppdd...","......pppp......","......ssss......","......slls......","......slls......","......slls......","......ssss......",".......dd.......","................","................","................","................","................","................"]
  },
  spinal_cord: {
    id: 'spinal_cord', name: 'Spinal Cord', matchNames: ['spinal cord'],
    fact: 'The spinal cord is the main nerve highway running down the spine, carrying signals between brain and body.',
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', s: '#94a3b8' },
    grid: ["......slls......","....sssppsss....","......slls......","....sssppsss....","......slls......","....sssppsss....","......slls......","....sssppsss....","......slls......","......spps......",".......dd.......","................","................","................","................","................"]
  },
  nerve: {
    id: 'nerve', name: 'Nerve', matchNames: ['nerve'],
    fact: 'Nerves (neurons) fire rapid electrical impulses at speeds over 100 meters per second.',
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', s: '#38bdf8' },
    grid: ["..l...l.........","...l.l..l.......","....pll.........","..llpppl........","...pppp.........","....psppp.......","...lppppp.......",".....dd.pp......",".........pp.....","..........pp....","...........pp.l.","..........lppp..","...........p.l..","................","................","................"]
  },

  // --- Skeletal System ---
  skull: {
    id: 'skull', name: 'Skull', matchNames: ['skull'],
    fact: 'The skull (cranium) is a fused bony helmet of 22 bones that shields the brain.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', s: '#0f172a' },
    grid: ["....llllllll....","..llppppppppll..",".lppppppppppppd.",".lpppssppppsppd.",".lpppssppppsppd.",".lppppppppppppd.","..lpppplpppppdd.","...ppppppppppd..","....p.p.p.p.d...","....dddddddd....","................","................","................","................","................","................"]
  },
  clavicle: {
    id: 'clavicle', name: 'Clavicle', matchNames: ['clavicle'],
    fact: 'The clavicle (collarbone) connects the breastbone to the shoulder blades, bracing the arms.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#fde047', s: '#f59e0b' },
    grid: ["................","................","................","..ss...dd...ss..",".sllss.dd.sslls.",".sllllsddslllls.","..sssspppppppp..","....dd.pp.dd....",".......pp.......",".......dd.......","................","................","................","................","................","................"]
  },
  rib_cage: {
    id: 'rib_cage', name: 'Rib Cage', matchNames: ['rib cage'],
    fact: 'Twelve pairs of curved ribs form a flexible protective cage around the heart and lungs.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', s: '#94a3b8' },
    grid: [".......dd.......","...llllssllll...","..lppppssppppd..",".lp....ss....pd.",".lpppppsspppppd.",".lp....ss....pd.",".lpppppsspppppd.","..lppppssppppd..","...lpp.ss.ppd...","....dd.ss.dd....","................","................","................","................","................","................"]
  },
  spine: {
    id: 'spine', name: 'Spine', matchNames: ['spine / vertebrae', 'spine'],
    fact: 'The vertebral column is a flexible stack of 33 vertebrae that supports the upper body and protects the spinal cord.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', s: '#94a3b8' },
    grid: ["......lppd......",".....spppps.....","......dddd......",".....lppppd.....","....spppppps....","......dddd......",".....lppppd.....","....spppppps....","......dddd......",".....lppppd.....",".....spppps.....","......dddd......","................","................","................","................"]
  },
  pelvis: {
    id: 'pelvis', name: 'Pelvis', matchNames: ['pelvis'],
    fact: 'The pelvis is a strong basin-shaped ring of hip bones that transfers weight from the spine to the legs.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', s: '#94a3b8' },
    grid: ["................","......dddd......","..llllssssllll..",".lpppppsspppppd.",".lpppppddpppppd.",".lppppppppppppd.","..lppdd..ddppd..","...lpd.ss.dpd...","...lpppsspppd...","....dpp..ppd....",".....dd..dd.....","................","................","................","................","................"]
  },
  femur: {
    id: 'femur', name: 'Femur', matchNames: ['femur'],
    fact: 'The femur (thigh bone) is the longest, heaviest, and strongest bone in the human body.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', s: '#94a3b8' },
    grid: ["....lll.........","...lpppd........","...lppppdd......","....ddppppd.....","......lpppd.....","......lpppd.....","......lpppd.....","......lpppd.....","......lpppd.....",".....llpppdd....","....lpppppppd...","....dppddpppd...",".....dd..ddd....","................","................","................"]
  },
  patella: {
    id: 'patella', name: 'Patella', matchNames: ['kneecap / patella', 'patella'],
    fact: 'The patella (kneecap) is a triangular bone that shields the knee joint and boosts thigh muscle leverage.',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#fde047', s: '#f59e0b' },
    grid: [".....pppppp.....",".....dddddd.....",".....ssssss.....","....slllllls....","....slllllls....",".....slllls.....","......ssss......",".....pppppp.....",".....dddddd.....","................","................","................","................","................","................","................"]
  },

  // --- Muscular System & Limbs ---
  chest: {
    id: 'chest', name: 'Pectorals', matchNames: ['chest'],
    fact: 'The pectoral chest muscles power pushing, lifting, and swinging movements of the arms.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#fed7aa' },
    grid: ["......ssss......","..ssssssssssss..",".ssppppppppppss.",".ssplllpplllpss.",".ssppppppppppss.",".ssddddddddddss.",".ss.ssssssss.ss.","....dddddddd....","................","................","................","................","................","................","................","................"]
  },
  bicep: {
    id: 'bicep', name: 'Bicep', matchNames: ['arm / bicep', 'arm'],
    fact: 'The biceps brachii contracts to bend the elbow and rotate the forearm.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#fed7aa' },
    grid: ["...ssss.........","..spppps........",".sppppps..llll..",".sppppss.lppppd.",".sppps..lppppppd",".sppppsspppppppd","..sppppppppppppd","...dddddddddddd.","................","................","................","................","................","................","................","................"]
  },
  forearm: {
    id: 'forearm', name: 'Forearm', matchNames: ['forearms'],
    fact: 'Forearm muscles control wrist movement and finger grip strength through long tendons.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#fed7aa' },
    grid: ["................","..........sss...",".........sppps..","........lppppd..",".......lppppd...","......lppppd....",".....lppppd.....","....lppppd......","...ssssdd.......","..sssss.........","................","................","................","................","................","................"]
  },
  thigh: {
    id: 'thigh', name: 'Quadriceps', matchNames: ['thigh'],
    fact: 'The quadriceps in the front of the thigh are among the strongest muscles, powering running and jumping.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#fed7aa' },
    grid: ["....llllllll....","....lppppppd....","....lppppppd....","....lppppppd....","....lppppppd....",".....lppppd.....",".....dddddd.....",".....ssssss.....",".....ssssss.....",".....ssssss.....","................","................","................","................","................","................"]
  },
  calf: {
    id: 'calf', name: 'Calf Muscle', matchNames: ['calf'],
    fact: 'The calf muscle (gastrocnemius) pulls the heel upward when you walk, run, or stand on tiptoe.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#fed7aa' },
    grid: [".....ssssss.....",".....ssssss.....","....llllsss.....","...lpppppss.....","...lpppppss.....","...lpppppss.....","....lppppss.....",".....ddssss.....","......sssss.....","......sssssss...","................","................","................","................","................","................"]
  },
  tendon: {
    id: 'tendon', name: 'Tendon', matchNames: ['tendon'],
    fact: 'Tendons are tough fibrous cords that anchor muscles to bones, transmitting pulling force.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fde047', s: '#f8fafc' },
    grid: ["....pppppppp....","...ppddddddpp...","....pppppppp....",".....llllll.....",".....llllll.....",".....llllll.....","....ssssssss....","...ssddddddss...","....ssssssss....","................","................","................","................","................","................","................"]
  },
  lungs: {
    id: 'lungs', name: 'Lungs', matchNames: ['lungs', 'lung'],
    fact: 'Tiny air sacs called alveoli in the lungs exchange inhaled oxygen into the bloodstream and exhale CO2.',
    palette: { p: '#fb7185', d: '#be123c', l: '#fecdd3', s: '#cbd5e1' },
    grid: [".......ss.......",".......ss.......","......ssss......","...ll.ssss.ll...","..lpppsssspppd..",".lppppd..dppppd.",".lppppd..dppppd.",".lppppd..dppppd.",".lppppd..dppppd.","..dddd....dddd..","................","................","................","................","................","................"]
  },
  hand: {
    id: 'hand', name: 'Hand', matchNames: ['hand'],
    fact: 'Each human hand has 27 bones, letting your opposable thumb grip tools and write with precision.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#fb923c' },
    grid: ["......ll.ll.....","....llpp.pp.ll..","....pp.p.p..pp..","..llpp.p.p..pp..","..ppppp.pp.ppp..","...ppppppppppd..","....lpppppppd...",".....dddddd.....","................","................","................","................","................","................","................","................"]
  },
  foot: {
    id: 'foot', name: 'Foot', matchNames: ['foot', 'feet'],
    fact: 'Each foot contains 26 bones and over 100 muscles, tendons, and ligaments that act as shock absorbers.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#fb923c' },
    grid: ["................",".....llll.......",".....lpppd......",".....lpppd......",".....lpppd......",".....lppppd.....",".....lppppppd...","....lppppppppd..","....dddddddddd..","................","................","................","................","................","................","................"]
  }
};

/********************************************************************
 * 8 ORGAN SYSTEM PUZZLE LEVELS
 ********************************************************************/
const DOCTOR_LEVELS = [
  {
    level: 1,
    id: 'tongue_map',
    title: 'Tongue Map',
    subtitle: '5 Taste Zones',
    diagram: 'tongue',
    timeLimit: 60,
    slots: [
      { partId: 'taste_bitter', label: 'Back (Bitter)',   x: 50, y: 20 },
      { partId: 'taste_sour',   label: 'Sides (Sour)',    x: 24, y: 44 },
      { partId: 'taste_umami',  label: 'Center (Umami)',  x: 50, y: 48 },
      { partId: 'taste_salty',  label: 'Front Side',      x: 76, y: 62 },
      { partId: 'taste_sweet',  label: 'Tip (Sweet)',     x: 50, y: 80 }
    ]
  },
  {
    level: 2,
    id: 'digestive',
    title: 'Digestive System',
    subtitle: 'Food Breakdown',
    diagram: 'body',
    timeLimit: 70,
    slots: [
      { partId: 'mouth',    label: 'Oral',            x: 50, y: 22 },
      { partId: 'throat',   label: 'Esophagus',       x: 50, y: 31 },
      { partId: 'liver',    label: 'Upper Right',     x: 40, y: 44 },
      { partId: 'stomach',  label: 'Upper Left',      x: 60, y: 46 },
      { partId: 'duodenum', label: 'Mid Abdomen',     x: 50, y: 58 },
      { partId: 'colon',    label: 'Outer Bowel',     x: 62, y: 66 },
      { partId: 'appendix', label: 'Lower Right',     x: 38, y: 68 }
    ]
  },
  {
    level: 3,
    id: 'circulatory',
    title: 'Circulatory System',
    subtitle: 'Heart & Vessels',
    diagram: 'body',
    timeLimit: 70,
    slots: [
      { partId: 'aorta',     label: 'Upper Arch',     x: 50, y: 34 },
      { partId: 'heart',     label: 'Left Chest',     x: 57, y: 44 },
      { partId: 'vena_cava', label: 'Right Return',   x: 41, y: 44 },
      { partId: 'arteries',  label: 'Arm Outflow',    x: 24, y: 52 },
      { partId: 'veins',     label: 'Arm Return',     x: 76, y: 52 },
      { partId: 'blood',     label: 'Circulation',    x: 50, y: 70 }
    ]
  },
  {
    level: 4,
    id: 'nervous',
    title: 'Nervous System',
    subtitle: 'Brain & Nerves',
    diagram: 'body',
    timeLimit: 70,
    slots: [
      { partId: 'cerebrum',    label: 'Upper Brain',  x: 50, y: 11 },
      { partId: 'cerebellum',  label: 'Back Brain',   x: 62, y: 18 },
      { partId: 'medulla',     label: 'Brainstem',    x: 50, y: 25 },
      { partId: 'eye',         label: 'Optic Sense',  x: 38, y: 18 },
      { partId: 'spinal_cord', label: 'Spinal Cord',  x: 50, y: 46 },
      { partId: 'nerve',       label: 'Limb Nerves',  x: 76, y: 54 }
    ]
  },
  {
    level: 5,
    id: 'skeletal',
    title: 'Skeletal System',
    subtitle: '206 Bones',
    diagram: 'body',
    timeLimit: 75,
    slots: [
      { partId: 'skull',    label: 'Cranium',         x: 50, y: 15 },
      { partId: 'clavicle', label: 'Collarbone',      x: 50, y: 31 },
      { partId: 'rib_cage', label: 'Chest Cage',      x: 50, y: 43 },
      { partId: 'spine',    label: 'Backbone',        x: 36, y: 50 },
      { partId: 'pelvis',   label: 'Hip Basin',       x: 50, y: 60 },
      { partId: 'femur',    label: 'Thigh Bone',      x: 42, y: 73 },
      { partId: 'patella',  label: 'Kneecap',         x: 58, y: 80 }
    ]
  },
  {
    level: 6,
    id: 'muscular',
    title: 'Muscular System',
    subtitle: 'Strength & Motion',
    diagram: 'body',
    timeLimit: 70,
    slots: [
      { partId: 'chest',   label: 'Chest',            x: 50, y: 38 },
      { partId: 'bicep',   label: 'Upper Arm',        x: 24, y: 43 },
      { partId: 'forearm', label: 'Lower Arm',        x: 76, y: 55 },
      { partId: 'thigh',   label: 'Upper Leg',        x: 42, y: 71 },
      { partId: 'calf',    label: 'Lower Leg',        x: 58, y: 82 },
      { partId: 'tendon',  label: 'Ankle Tendon',     x: 42, y: 90 }
    ]
  },
  {
    level: 7,
    id: 'respiratory',
    title: 'Respiratory System',
    subtitle: 'Breathing',
    diagram: 'body',
    timeLimit: 60,
    slots: [
      { partId: 'nose',   label: 'Air Intake',        x: 50, y: 19 },
      { partId: 'throat', label: 'Windpipe',          x: 50, y: 29 },
      { partId: 'lungs',  label: 'Chest Lungs',       x: 50, y: 42 },
      { partId: 'heart',  label: 'Oxygen Pump',       x: 57, y: 52 }
    ]
  },
  {
    level: 8,
    id: 'master_surgeon',
    title: 'Master Surgeon',
    subtitle: 'Full Body Checkup',
    diagram: 'body',
    timeLimit: 90,
    slots: [
      { partId: 'brain',   label: 'Cranium',          x: 50, y: 12 },
      { partId: 'eye',     label: 'Vision',           x: 42, y: 20 },
      { partId: 'ear',     label: 'Hearing',          x: 62, y: 20 },
      { partId: 'lungs',   label: 'Respiratory',      x: 50, y: 38 },
      { partId: 'heart',   label: 'Cardiac',          x: 57, y: 46 },
      { partId: 'liver',   label: 'Hepatic',          x: 41, y: 53 },
      { partId: 'stomach', label: 'Digestive',        x: 57, y: 57 },
      { partId: 'hand',    label: 'Hand',             x: 24, y: 54 },
      { partId: 'foot',    label: 'Foot',             x: 58, y: 88 }
    ]
  }
];

function getDoctorDiagramSVG(diagramType) {
  if (diagramType === 'tongue') {
    return `
      <svg viewBox="0 0 200 320" class="w-full h-[330px] max-w-[260px] pointer-events-none select-none">
        <!-- Outer Mouth Frame -->
        <ellipse cx="100" cy="160" rx="82" ry="138" fill="#1e1b2e" stroke="#f43f5e" stroke-width="3" stroke-dasharray="6 4" />
        <!-- Tongue Shape -->
        <path d="M 42 56 Q 100 30 158 56 L 166 172 Q 166 278 100 292 Q 34 278 34 172 Z" fill="#881337" stroke="#fb7185" stroke-width="4" />
        <!-- Center Taste Groove -->
        <line x1="100" y1="68" x2="100" y2="258" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5 5" opacity="0.65" />
        <!-- Subtle Zone Guides -->
        <path d="M 48 92 Q 100 112 152 92" fill="none" stroke="#c084fc" stroke-width="2" opacity="0.5" />
        <path d="M 42 216 Q 100 236 158 216" fill="none" stroke="#facc15" stroke-width="2" opacity="0.5" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 200 320" class="w-full h-[330px] max-w-[260px] pointer-events-none select-none">
      <circle cx="100" cy="48" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
      <rect x="90" y="76" width="20" height="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
      <rect x="64" y="92" width="72" height="106" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
      <rect x="34" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
      <rect x="142" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
      <rect x="68" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
      <rect x="106" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
    </svg>
  `;
}

const _doctorPartDataUrlCache = new Map();

function getDoctorBodyPartDataURL(partId) {
  if (_doctorPartDataUrlCache.has(partId)) return _doctorPartDataUrlCache.get(partId);
  const def = DOCTOR_BODY_PARTS[partId];
  if (!def) return '';

  let pixelArt = null;
  if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS) && def.matchNames && def.matchNames.length) {
    const names = def.matchNames.map(s => s.toLowerCase());
    const found = VISUAL_QUESTIONS.find(v => {
      if (!v || !v.pixelArt || !v.pixelArt.grid || !v.pixelArt.palette) return false;
      const opt0 = (Array.isArray(v.options) && v.options[0]) ? String(v.options[0]).toLowerCase() : '';
      return names.includes(opt0);
    });
    if (found) pixelArt = found.pixelArt;
  }

  const art = pixelArt || { grid: def.grid, palette: def.palette };
  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const octx = off.getContext('2d');
  for (let r = 0; r < art.grid.length; r++) {
    const rowStr = art.grid[r] || '';
    for (let c = 0; c < rowStr.length; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = art.palette[ch];
      if (!color) continue;
      octx.fillStyle = color;
      octx.fillRect(c, r, 1, 1);
    }
  }
  const url = off.toDataURL();
  _doctorPartDataUrlCache.set(partId, url);
  return url;
}

let _doctorAudio = null;
let _doctorState = null;

const DOCTOR_BGM_CANDIDATES = ['audio/doctor.mp3', 'audios/doctor.mp3', 'doctor.mp3'];

function playDoctorBGM(candidateIdx = 0) {
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
    if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
    if (_doctorAudio && !_doctorAudio.paused && candidateIdx === 0) return;
    if (_doctorAudio) {
      _doctorAudio.pause();
      _doctorAudio.onerror = null;
    }
    if (candidateIdx >= DOCTOR_BGM_CANDIDATES.length) return;
    const src = DOCTOR_BGM_CANDIDATES[candidateIdx];
    const aud = new Audio(src);
    aud.loop = true;
    aud.volume = 0.32;
    let retried = false;
    const tryNext = () => {
      if (retried) return;
      retried = true;
      if (candidateIdx + 1 < DOCTOR_BGM_CANDIDATES.length) {
        playDoctorBGM(candidateIdx + 1);
      }
    };
    aud.onerror = tryNext;
    _doctorAudio = aud;
    const p = aud.play();
    if (p && typeof p.catch === 'function') p.catch(tryNext);
  } catch (e) {}
}

function stopDoctorBGM() {
  try {
    if (_doctorAudio) {
      _doctorAudio.pause();
      _doctorAudio.currentTime = 0;
    }
  } catch (e) {}
  if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function' && window.state) {
    sfx.startBGM(window.state.currentMapId);
  }
}

function getClearedDoctorSystems() {
  try {
    return new Set(JSON.parse(localStorage.getItem('tajMahalDoctorCleared') || '[]'));
  } catch (e) {
    return new Set();
  }
}

function markDoctorSystemCleared(sysId) {
  try {
    const s = getClearedDoctorSystems();
    s.add(sysId);
    localStorage.setItem('tajMahalDoctorCleared', JSON.stringify([...s]));
  } catch (e) {}
}

function stopDoctorTimer() {
  if (_doctorState && _doctorState.timerId) {
    clearInterval(_doctorState.timerId);
    _doctorState.timerId = null;
  }
}

function openDoctorPuzzle() {
  if (window.state) {
    window.state.busy = true;
    window.state.keysHeld = {};
  }

  let modal = document.getElementById('tajMahalDoctorModal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'tajMahalDoctorModal';
  modal.className = 'fixed inset-0 bg-slate-950/92 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-3';
  modal.innerHTML = `
    <div class="w-full max-w-3xl retro-box p-3 sm:p-4 max-h-[94vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-sky-400 bg-slate-900 text-white">
      <div class="flex items-center justify-between border-b-2 border-sky-500/60 pb-1.5 gap-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-sky-300 truncate">TAJ MAHAL ANATOMY CLINIC — ORGAN SYSTEM PUZZLES</h2>
          <p class="text-[8px] text-slate-300 mt-0.5">Choose an organ system and drag each 16x16 sprite into its matching anatomical slot!</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="docMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[8px] px-2.5 py-1 font-bold">SYSTEMS</button>
          <button id="closeDoctorBtn" type="button" class="pixel-btn bg-red-600 hover:bg-red-500 text-white text-[10px] px-2.5 py-1 font-bold">X</button>
        </div>
      </div>

      <!-- ORGAN SYSTEM SELECT VIEW -->
      <div id="docMenuView" class="flex flex-col gap-2.5">
        <div id="docLevelGrid" class="grid grid-cols-2 sm:grid-cols-4 gap-2"></div>
      </div>

      <!-- PUZZLE BOARD VIEW -->
      <div id="docBoardView" class="hidden flex-col gap-2">
        <div class="flex items-center justify-between bg-slate-950 border border-sky-500/50 rounded px-2.5 py-1.5 text-[9px] font-bold">
          <span id="docLevelTitle" class="text-amber-300">SYSTEM</span>
          <span id="docProgressText" class="text-emerald-400">PLACED: 0 / 5</span>
          <span class="text-sky-300">TIME: <span id="docTimeLeft">60</span>s</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
          <!-- DIAGRAM BLUEPRINT -->
          <div class="sm:col-span-7 relative bg-slate-950 border-2 border-sky-500/60 rounded min-h-[340px] flex items-center justify-center overflow-hidden">
            <div id="docDiagramWrap" class="w-full flex items-center justify-center pointer-events-none select-none"></div>
            <div id="docSlotsLayer" class="absolute inset-0"></div>
          </div>

          <!-- BODY PARTS TRAY & ANATOMY FACT -->
          <div class="sm:col-span-5 flex flex-col justify-between gap-2 bg-slate-950/90 border-2 border-slate-700 rounded p-2.5">
            <div>
              <div class="text-[8px] font-bold text-amber-300 mb-1.5">PARTS TRAY (DRAG OR CLICK):</div>
              <div id="docPartsTray" class="grid grid-cols-2 gap-1.5"></div>
            </div>
            <div class="bg-slate-900 border border-sky-500/50 rounded p-2 min-h-[68px]">
              <div class="text-[7px] font-bold text-sky-300 mb-0.5">ANATOMY NOTES</div>
              <p id="docFactBox" class="text-[8px] sm:text-[9px] text-slate-200 leading-relaxed">Drag a sprite from the tray and drop it onto its matching glowing slot.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- RESULT VIEW -->
      <div id="docResultView" class="hidden flex-col items-center justify-center gap-3 py-6 text-center bg-slate-950/90 rounded border-2 border-sky-400">
        <h3 id="docResultTitle" class="text-base sm:text-lg font-bold text-emerald-400">EXAM COMPLETE!</h3>
        <p id="docResultStats" class="text-[10px] sm:text-xs text-slate-200 max-w-md"></p>
        <div class="flex items-center gap-2">
          <button id="docRetryBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9px] font-bold px-4 py-2">RETRY</button>
          <button id="docNextBtn" type="button" class="hidden pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">NEXT SYSTEM</button>
          <button id="docBackMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[9px] font-bold px-4 py-2">ALL SYSTEMS</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  _doctorState = {
    levelIdx: 0,
    placed: new Set(),
    selectedPartId: null,
    mistakes: 0,
    timeLeft: 60,
    timerId: null
  };

  document.getElementById('closeDoctorBtn').onclick = closeDoctorPuzzle;
  document.getElementById('docMenuBtn').onclick = showDoctorMenu;
  document.getElementById('docBackMenuBtn').onclick = showDoctorMenu;
  document.getElementById('docRetryBtn').onclick = () => startDoctorLevel(_doctorState.levelIdx);
  document.getElementById('docNextBtn').onclick = () => startDoctorLevel(Math.min(DOCTOR_LEVELS.length - 1, _doctorState.levelIdx + 1));

  playDoctorBGM();
  showDoctorMenu();
}

function closeDoctorPuzzle() {
  cleanupDoctorDrag();
  stopDoctorTimer();
  stopDoctorBGM();
  const modal = document.getElementById('tajMahalDoctorModal');
  if (modal) modal.remove();
  if (window.state) {
    window.state.busy = false;
    window.state.keysHeld = {};
  }
}

function showDoctorMenu() {
  cleanupDoctorDrag();
  stopDoctorTimer();
  document.getElementById('docMenuView')?.classList.remove('hidden');
  document.getElementById('docBoardView')?.classList.add('hidden');
  document.getElementById('docResultView')?.classList.add('hidden');

  const grid = document.getElementById('docLevelGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const cleared = getClearedDoctorSystems();

  DOCTOR_LEVELS.forEach((lvl, idx) => {
    const isCleared = cleared.has(lvl.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pixel-btn p-2.5 flex flex-col items-center justify-center gap-1 text-center ${
      isCleared
        ? 'bg-emerald-950/80 hover:bg-emerald-900/80 border-emerald-400 text-white'
        : 'bg-slate-800 hover:bg-sky-900/60 border-sky-400 text-white'
    }`;
    btn.innerHTML = `
      <span class="text-[8px] font-bold ${isCleared ? 'text-emerald-300' : 'text-sky-300'}">${isCleared ? 'CLEARED' : 'SYSTEM ' + lvl.level}</span>
      <span class="text-[9px] font-bold leading-tight">${lvl.title}</span>
      <span class="text-[7px] text-amber-300">${lvl.subtitle} (${lvl.slots.length})</span>
    `;
    btn.onclick = () => startDoctorLevel(idx);
    grid.appendChild(btn);
  });
}

function startDoctorLevel(levelIdx) {
  cleanupDoctorDrag();
  stopDoctorTimer();
  const lvl = DOCTOR_LEVELS[levelIdx] || DOCTOR_LEVELS[0];
  _doctorState.levelIdx = levelIdx;
  _doctorState.placed = new Set();
  _doctorState.selectedPartId = null;
  _doctorState.mistakes = 0;
  _doctorState.timeLeft = lvl.timeLimit;

  document.getElementById('docMenuView')?.classList.add('hidden');
  document.getElementById('docResultView')?.classList.add('hidden');
  const bv = document.getElementById('docBoardView');
  if (bv) { bv.classList.remove('hidden'); bv.classList.add('flex'); }

  const diagramWrap = document.getElementById('docDiagramWrap');
  if (diagramWrap) diagramWrap.innerHTML = getDoctorDiagramSVG(lvl.diagram);

  document.getElementById('docLevelTitle').textContent = `${lvl.title.toUpperCase()}`;
  document.getElementById('docTimeLeft').textContent = String(_doctorState.timeLeft);
  document.getElementById('docFactBox').textContent = `Drag each ${lvl.title.toLowerCase()} part into its matching glowing slot!`;

  renderDoctorBoard();

  _doctorState.timerId = setInterval(() => {
    _doctorState.timeLeft--;
    const tEl = document.getElementById('docTimeLeft');
    if (tEl) tEl.textContent = String(Math.max(0, _doctorState.timeLeft));
    if (_doctorState.timeLeft <= 0) {
      finishDoctorLevel(false);
    }
  }, 1000);
}

function attemptPlaceDoctorPart(targetPartId, droppedPartId) {
  const partToPlace = droppedPartId || _doctorState.selectedPartId;
  if (!partToPlace || _doctorState.placed.has(targetPartId)) return;

  const factEl = document.getElementById('docFactBox');
  if (partToPlace === targetPartId) {
    _doctorState.placed.add(targetPartId);
    _doctorState.selectedPartId = null;
    if (typeof sfx !== 'undefined') sfx.heal();
    const def = DOCTOR_BODY_PARTS[targetPartId];
    if (factEl && def) {
      factEl.textContent = `${def.name.toUpperCase()} PLACED! ${def.fact}`;
    }
    renderDoctorBoard();

    const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
    if (_doctorState.placed.size >= lvl.slots.length) {
      setTimeout(() => finishDoctorLevel(true), 450);
    }
  } else {
    _doctorState.mistakes++;
    _doctorState.timeLeft = Math.max(0, _doctorState.timeLeft - 3);
    const tEl = document.getElementById('docTimeLeft');
    if (tEl) tEl.textContent = String(_doctorState.timeLeft);
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    if (factEl) {
      factEl.textContent = 'Not quite! Check the slot location on the diagram (-3s).';
    }
  }
}

let _doctorDragGhost = null;
let _doctorDraggingPartId = null;
let _doctorDragMoved = false;
let _doctorDragStartX = 0;
let _doctorDragStartY = 0;

function cleanupDoctorDrag() {
  if (_doctorDragGhost) {
    _doctorDragGhost.remove();
    _doctorDragGhost = null;
  }
  _doctorDraggingPartId = null;
  document.querySelectorAll('#docSlotsLayer button[data-part-id]').forEach(el => {
    el.classList.remove('ring-4', 'ring-sky-300', 'scale-110');
  });
}

function getDoctorSlotUnderPoint(clientX, clientY) {
  const slots = document.querySelectorAll('#docSlotsLayer button[data-part-id]');
  for (let i = 0; i < slots.length; i++) {
    const el = slots[i];
    const r = el.getBoundingClientRect();
    if (clientX >= r.left - 10 && clientX <= r.right + 10 && clientY >= r.top - 10 && clientY <= r.bottom + 10) {
      return el;
    }
  }
  return null;
}

function startDoctorPointerDrag(e, partId, def, url) {
  if (e.button !== undefined && e.button !== 0) return;
  e.preventDefault();
  cleanupDoctorDrag();

  _doctorDraggingPartId = partId;
  _doctorDragMoved = false;
  _doctorDragStartX = e.clientX;
  _doctorDragStartY = e.clientY;
  _doctorState.selectedPartId = partId;

  const ghost = document.createElement('div');
  ghost.className = 'fixed z-[80] pointer-events-none flex items-center gap-1 bg-sky-700/95 border-2 border-amber-300 rounded px-2 py-1 shadow-2xl';
  ghost.style.left = `${e.clientX}px`;
  ghost.style.top = `${e.clientY}px`;
  ghost.style.transform = 'translate(-50%, -50%) scale(1.12)';
  ghost.innerHTML = `<img src="${url}" alt="${def.name}" class="w-8 h-8" style="image-rendering:pixelated;" /><span class="text-[8px] font-bold text-white">${def.name}</span>`;
  document.body.appendChild(ghost);
  _doctorDragGhost = ghost;

  if (typeof sfx !== 'undefined') sfx.blip();

  const onMove = (ev) => {
    if (!_doctorDragGhost) return;
    if (Math.hypot(ev.clientX - _doctorDragStartX, ev.clientY - _doctorDragStartY) > 5) {
      _doctorDragMoved = true;
    }
    _doctorDragGhost.style.left = `${ev.clientX}px`;
    _doctorDragGhost.style.top = `${ev.clientY}px`;

    const hit = getDoctorSlotUnderPoint(ev.clientX, ev.clientY);
    document.querySelectorAll('#docSlotsLayer button[data-part-id]').forEach(el => {
      const isHit = el === hit && !_doctorState.placed.has(el.dataset.partId);
      el.classList.toggle('ring-4', isHit);
      el.classList.toggle('ring-sky-300', isHit);
      el.classList.toggle('scale-110', isHit);
    });
  };

  const onUp = (ev) => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);

    const draggedId = _doctorDraggingPartId;
    const hit = getDoctorSlotUnderPoint(ev.clientX, ev.clientY);
    cleanupDoctorDrag();

    if (hit && hit.dataset.partId && !_doctorState.placed.has(hit.dataset.partId)) {
      attemptPlaceDoctorPart(hit.dataset.partId, draggedId);
    } else if (!_doctorDragMoved) {
      _doctorState.selectedPartId = draggedId;
      renderDoctorBoard();
    }
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

function renderDoctorBoard() {
  const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
  const slotsLayer = document.getElementById('docSlotsLayer');
  const tray = document.getElementById('docPartsTray');
  const prog = document.getElementById('docProgressText');
  if (!lvl || !slotsLayer || !tray) return;

  if (prog) prog.textContent = `PLACED: ${_doctorState.placed.size} / ${lvl.slots.length}`;

  slotsLayer.innerHTML = '';
  lvl.slots.forEach(slot => {
    const isPlaced = _doctorState.placed.has(slot.partId);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.partId = slot.partId;
    btn.style.left = `${slot.x}%`;
    btn.style.top = `${slot.y}%`;
    btn.style.transform = 'translate(-50%, -50%)';
    btn.className = `absolute w-11 h-11 rounded-lg border-2 flex flex-col items-center justify-center transition ${
      isPlaced
        ? 'bg-emerald-900/90 border-emerald-400'
        : 'bg-slate-900/85 border-amber-400 hover:bg-sky-900/90 animate-pulse'
    }`;

    if (isPlaced) {
      const url = getDoctorBodyPartDataURL(slot.partId);
      btn.innerHTML = `<img src="${url}" alt="${slot.partId}" class="w-8 h-8" style="image-rendering:pixelated;" />`;
    } else {
      btn.innerHTML = `<span class="text-[6px] font-bold text-amber-200 leading-tight px-0.5 text-center">${slot.label}</span>`;
      btn.onclick = () => attemptPlaceDoctorPart(slot.partId, null);
    }
    slotsLayer.appendChild(btn);
  });

  tray.innerHTML = '';
  const remaining = lvl.slots.filter(s => !_doctorState.placed.has(s.partId));
  remaining.forEach(slot => {
    const def = DOCTOR_BODY_PARTS[slot.partId];
    const url = getDoctorBodyPartDataURL(slot.partId);
    const isSel = _doctorState.selectedPartId === slot.partId;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `pixel-btn p-1.5 flex items-center gap-1.5 text-left select-none touch-none cursor-grab active:cursor-grabbing ${
      isSel ? 'bg-sky-600 border-amber-300 ring-2 ring-amber-300 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
    }`;
    card.innerHTML = `
      <img src="${url}" alt="${def.name}" class="w-7 h-7 shrink-0 bg-slate-900 rounded p-0.5 border border-slate-600 pointer-events-none" style="image-rendering:pixelated;" />
      <span class="text-[8px] font-bold truncate pointer-events-none">${def.name}</span>
    `;
    card.addEventListener('pointerdown', (e) => startDoctorPointerDrag(e, slot.partId, def, url));
    tray.appendChild(card);
  });
}

function finishDoctorLevel(won) {
  cleanupDoctorDrag();
  stopDoctorTimer();
  document.getElementById('docBoardView')?.classList.add('hidden');
  const rv = document.getElementById('docResultView');
  if (rv) { rv.classList.remove('hidden'); rv.classList.add('flex'); }

  const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
  const titleEl = document.getElementById('docResultTitle');
  const statsEl = document.getElementById('docResultStats');
  const nextBtn = document.getElementById('docNextBtn');

  if (won) {
    markDoctorSystemCleared(lvl.id);
    if (typeof sfx !== 'undefined') sfx.grandVictoryFanfare();
    titleEl.textContent = `${lvl.title.toUpperCase()} COMPLETE!`;
    titleEl.className = 'text-base sm:text-lg font-bold text-emerald-400';
    statsEl.textContent = `Assembled all ${lvl.slots.length} parts with ${_doctorState.timeLeft}s left (${_doctorState.mistakes} mistakes)!`;
    if (_doctorState.levelIdx + 1 < DOCTOR_LEVELS.length) {
      nextBtn?.classList.remove('hidden');
    } else {
      nextBtn?.classList.add('hidden');
    }
  } else {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    titleEl.textContent = 'TIME UP!';
    titleEl.className = 'text-base sm:text-lg font-bold text-rose-400';
    statsEl.textContent = `You placed ${_doctorState.placed.size} / ${lvl.slots.length} parts. Try again!`;
    nextBtn?.classList.add('hidden');
  }
}

window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._tajMahalWrapped) {
      const orig = window.interactWithFacingNPC;
      window.interactWithFacingNPC = function(...args) {
        if (isTajMahalMap() && window.state && state.playerWorld) {
          const pw = state.playerWorld;
          const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
          const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
          const fx = pw.gridX + dx, fy = pw.gridY + dy;
          if (isTajMahalBlockedTile(fx, fy)) {
            if (typeof sfx !== 'undefined') sfx.npcChime();
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(
                'TAJ MAHAL ANATOMY CLINIC: Step onto the golden medical mat to play the Organ System Puzzles!',
                'TAJ MAHAL MONUMENT',
                'INDIA MONUMENT - ANATOMY PUZZLE'
              );
            }
            return;
          }
        }
        return orig.apply(this, args);
      };
      window.interactWithFacingNPC._tajMahalWrapped = true;
    }
  }, 280);
});

window.TAJ_MAHAL_PLACEMENT = TAJ_MAHAL_PLACEMENT;
window.isTajMahalBlockedTile = isTajMahalBlockedTile;
window.isTajMahalEntranceTile = isTajMahalEntranceTile;
window.drawTajMahalOnCanvas = drawTajMahalOnCanvas;
window.openDoctorPuzzle = openDoctorPuzzle;
window.closeDoctorPuzzle = closeDoctorPuzzle;
