/********************************************************************
 * doctor.js
 * South Asia Region Gimmick (INDIA): 4x4 Taj Mahal Monument &
 * Doctor Anatomy Puzzle — Assemble Human Body Parts Using 16x16
 * Visual Body Sprites (with audio/doctor.mp3 BGM, strictly no emojis)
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
  const w = p.w * ts; // 128px
  const h = p.h * ts; // 128px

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
  // Crisp medical cross on mat
  ctx.fillRect(dx + Math.floor(dw / 2) - 2, dy + 11, 4, 10);
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 14, 10, 4);

  // 2. 4x4 Taj Mahal Pixel-Art Monument (Outline-free white Makrana marble)
  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.fillRect(x + 4, y + h - 6, w - 8, 8);

  // Reflecting pool & marble plinth base
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + 4, y + h - 18, w - 8, 14);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 6, y + h - 22, w - 12, 8);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + Math.floor(w / 2) - 18, y + h - 12, 36, 6);

  // Four slender corner minarets (outer left/right + inner left/right)
  const drawMinaret = (mx, my, mw, mh) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(mx, my + 8, mw, mh - 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mx + 1, my + 8, Math.max(2, mw - 3), mh - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.38), mw + 2, 2);
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.66), mw + 2, 2);
    // Minaret cupola & gold finial
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(mx, my + 3, mw, 5);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(mx + Math.floor(mw / 2) - 1, my, 2, 4);
  };
  drawMinaret(x + 6,  y + 22, 8, h - 42);
  drawMinaret(x + w - 14, y + 22, 8, h - 42);
  drawMinaret(x + 22, y + 34, 6, h - 54);
  drawMinaret(x + w - 28, y + 34, 6, h - 54);

  // Main marble mausoleum body
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x + 26, y + 54, w - 52, h - 76);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 30, y + 54, w - 60, h - 76);

  // Twin side chhatri domes
  const drawSmallDome = (cx, cy) => {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(cx - 8, cy + 4, 16, 8);
    ctx.fillRect(cx - 6, cy + 1, 12, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 1, cy - 3, 2, 4);
  };
  drawSmallDome(x + 38, y + 42);
  drawSmallDome(x + w - 38, y + 42);

  // Grand central onion dome
  const midX = x + Math.floor(w / 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(midX - 20, y + 34, 40, 20);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(midX - 18, y + 24, 36, 16);
  ctx.fillRect(midX - 13, y + 18, 26, 8);
  ctx.fillRect(midX - 7,  y + 14, 14, 5);
  // Subtle dome shading on right
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(midX + 10, y + 24, 8, 28);
  // Golden lotus finial spire
  ctx.fillStyle = '#facc15';
  ctx.fillRect(midX - 2, y + 6, 4, 9);
  ctx.fillRect(midX - 1, y + 2, 2, 5);

  // Grand central Pishtaq (recessed pointed arch)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(midX - 15, y + 62, 30, 44);
  ctx.fillStyle = '#334155';
  ctx.fillRect(midX - 11, y + 70, 22, 36);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(midX - 8, y + 76, 16, 30);

  // Flanking arched niches (2 tiers each side)
  ctx.fillStyle = '#64748b';
  [x + 31, x + w - 41].forEach(nx => {
    ctx.fillRect(nx, y + 66, 10, 14);
    ctx.fillRect(nx, y + 86, 10, 16);
  });

  ctx.restore();

  // Step-on auto-open trigger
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
 * DOCTOR ANATOMY PUZZLE — VISUAL BODY PART SPRITES & LEVELS
 ********************************************************************/
const DOCTOR_BODY_PARTS = {
  brain: {
    id: 'brain', name: 'Brain', matchNames: ['brain'],
    fact: 'The human brain contains ~86 billion neurons and controls thought, memory, and movement.',
    palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', s: '#db2777' },
    grid: [
      "................",
      "....llllllll....",
      "..llppppppppll..",
      ".lppddppppddppl.",
      ".lppppppppppppl.",
      ".lppdppddppdppl.",
      ".lppppppppppppl.",
      ".lppddppppddppl.",
      "..lppppppppppd..",
      "...ddppddppdd...",
      ".....dddddd.....",
      "......ssss......",
      ".......ss.......",
      "................",
      "................",
      "................"
    ]
  },
  eye: {
    id: 'eye', name: 'Eye', matchNames: ['eye', 'eyes'],
    fact: 'The retina uses rod and cone photoreceptor cells to convert light into electrical signals.',
    palette: { p: '#38bdf8', d: '#0f172a', l: '#ffffff', s: '#94a3b8' },
    grid: [
      "................",
      "................",
      "................",
      "....ssssssss....",
      "..ssllllllllss..",
      ".slllppppppllls.",
      ".sllppddddpplls.",
      ".sllppdllppplls.",
      ".sllppddddpplls.",
      ".slllppppppllls.",
      "..ssllllllllss..",
      "....ssssssss....",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  ear: {
    id: 'ear', name: 'Ear', matchNames: ['ear', 'ears'],
    fact: 'Inside the inner ear, the spiral cochlea turns sound vibrations into nerve impulses and helps balance.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#ea580c' },
    grid: [
      "................",
      ".....llllll.....",
      "....lppppppd....",
      "...lppddddppd...",
      "...lpdppppppd...",
      "...lpdppddppd...",
      "...lpdpdppppd...",
      "...lpdppddppd...",
      "....lppddddpd...",
      "....lppppppd....",
      ".....lppppd.....",
      ".....lpppd......",
      "......ddd.......",
      "................",
      "................",
      "................"
    ]
  },
  mouth: {
    id: 'mouth', name: 'Mouth', matchNames: ['mouth', 'lips', 'tooth', 'teeth'],
    fact: 'Teeth mechanically break down food while salivary enzymes begin digesting starch right in the mouth.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#ffffff', s: '#fca5a5' },
    grid: [
      "................",
      "................",
      "................",
      "....pp....pp....",
      "..pppppppppppp..",
      ".ppppsssssspppp.",
      ".ppdlllllllldpp.",
      ".ppdldddddlddpp.",
      ".ppdlllllllldpp.",
      "..pppppppppppp..",
      "...dddddddddd...",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  heart: {
    id: 'heart', name: 'Heart', matchNames: ['heart'],
    fact: 'Your four-chambered heart beats about 100,000 times a day, pumping oxygen-rich blood through your body.',
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', s: '#38bdf8' },
    grid: [
      "................",
      "......ss..dd....",
      "......ss..dd....",
      "...lll....ppp...",
      "..lpppp..ppppp..",
      ".lppppppppppppd.",
      ".lplppppppppppd.",
      ".lppppppppppppd.",
      "..pppppppppppd..",
      "...pppppppppd...",
      "....pppppppd....",
      ".....pppppd.....",
      "......pppd......",
      ".......dd.......",
      "................",
      "................"
    ]
  },
  lungs: {
    id: 'lungs', name: 'Lungs', matchNames: ['lungs', 'lung'],
    fact: 'Tiny air sacs called alveoli in the lungs exchange inhaled oxygen into the bloodstream and exhale CO2.',
    palette: { p: '#fb7185', d: '#be123c', l: '#fecdd3', s: '#cbd5e1' },
    grid: [
      ".......ss.......",
      ".......ss.......",
      "......ssss......",
      "...ll.ssss.ll...",
      "..lpppsssspppd..",
      ".lppppd..dppppd.",
      ".lppppd..dppppd.",
      ".lppppd..dppppd.",
      ".lppppd..dppppd.",
      ".lppppd..dppppd.",
      ".lppppd..dppppd.",
      "..dddd....dddd..",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  stomach: {
    id: 'stomach', name: 'Stomach', matchNames: ['stomach'],
    fact: 'The stomach churns food with hydrochloric acid and pepsin enzymes to break down proteins.',
    palette: { p: '#f97316', d: '#9a3412', l: '#fed7aa', s: '#fb923c' },
    grid: [
      "......ss........",
      "......ss........",
      "......ss.lll....",
      "......ssppppp...",
      ".....lpppppppd..",
      "....lppppppppd..",
      "...lpppppppppd..",
      "...lpppppppppd..",
      "...lppppppppd...",
      "....dppppppd....",
      ".....dddddd.....",
      ".......ss.......",
      ".......ss.......",
      "................",
      "................",
      "................"
    ]
  },
  liver: {
    id: 'liver', name: 'Liver', matchNames: ['liver'],
    fact: 'The liver is the largest internal organ—it filters blood, stores glycogen, and produces bile for digestion.',
    palette: { p: '#991b1b', d: '#450a0a', l: '#ef4444', s: '#b91c1c' },
    grid: [
      "................",
      "................",
      "................",
      "....llllllll....",
      "..llppppppppdd..",
      ".lppppppppppppd.",
      ".lppppppppppppd.",
      ".lppppppddddddd.",
      ".lppppdd........",
      "..ddd...........",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  hand: {
    id: 'hand', name: 'Hand', matchNames: ['hand', 'arm'],
    fact: 'Each human hand has 27 bones, letting your opposable thumb grip tools and write with precision.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#fb923c' },
    grid: [
      "......ll.ll.....",
      "....llpp.pp.ll..",
      "....pp.p.p..pp..",
      "....pp.p.p..pp..",
      "..llpp.p.p..pp..",
      "..ppppp.pp.ppp..",
      "...ppppppppppd..",
      "...lpppppppppd..",
      "....lpppppppd...",
      "....lpppppppd...",
      ".....lpppppd....",
      ".....dddddd.....",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  foot: {
    id: 'foot', name: 'Foot', matchNames: ['foot', 'leg', 'feet'],
    fact: 'Each foot contains 26 bones and over 100 muscles, tendons, and ligaments that act as shock absorbers.',
    palette: { p: '#fed7aa', d: '#c2410c', l: '#ffedd5', s: '#fb923c' },
    grid: [
      "................",
      ".....llll.......",
      ".....lpppd......",
      ".....lpppd......",
      ".....lpppd......",
      ".....lpppd......",
      ".....lppppd.....",
      ".....lppppppd...",
      "....lppppppppd..",
      "....lpppppppppd.",
      "....dddddddddd..",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  }
};

const DOCTOR_LEVELS = [
  {
    level: 1,
    title: 'Head & Senses',
    timeLimit: 60,
    slots: [
      { partId: 'brain', label: 'Cranium',  x: 50, y: 12 },
      { partId: 'eye',   label: 'Vision',   x: 42, y: 20 },
      { partId: 'ear',   label: 'Hearing',  x: 62, y: 20 },
      { partId: 'mouth', label: 'Oral',     x: 50, y: 26 }
    ]
  },
  {
    level: 2,
    title: 'Vital Chest Organs',
    timeLimit: 60,
    slots: [
      { partId: 'lungs',   label: 'Chest',     x: 50, y: 38 },
      { partId: 'heart',   label: 'Left Chest',x: 56, y: 45 },
      { partId: 'liver',   label: 'Upper Right',x: 42, y: 52 },
      { partId: 'stomach', label: 'Upper Left', x: 56, y: 56 }
    ]
  },
  {
    level: 3,
    title: 'Limbs & Reflexes',
    timeLimit: 65,
    slots: [
      { partId: 'brain', label: 'Control Center', x: 50, y: 12 },
      { partId: 'heart', label: 'Circulation',    x: 54, y: 42 },
      { partId: 'hand',  label: 'Right Hand',     x: 24, y: 54 },
      { partId: 'foot',  label: 'Left Foot',      x: 58, y: 88 }
    ]
  },
  {
    level: 4,
    title: 'Full Anatomy Checkup',
    timeLimit: 75,
    slots: [
      { partId: 'brain',   label: 'Cranium',    x: 50, y: 12 },
      { partId: 'eye',     label: 'Vision',     x: 42, y: 20 },
      { partId: 'lungs',   label: 'Respiratory',x: 50, y: 38 },
      { partId: 'heart',   label: 'Cardiac',    x: 56, y: 45 },
      { partId: 'stomach', label: 'Digestive',  x: 56, y: 56 },
      { partId: 'hand',    label: 'Hand',       x: 24, y: 54 },
      { partId: 'foot',    label: 'Foot',       x: 58, y: 88 }
    ]
  },
  {
    level: 5,
    title: 'Master Surgeon',
    timeLimit: 85,
    slots: [
      { partId: 'brain',   label: 'Cranium',    x: 50, y: 12 },
      { partId: 'eye',     label: 'Vision',     x: 42, y: 20 },
      { partId: 'ear',     label: 'Hearing',    x: 62, y: 20 },
      { partId: 'mouth',   label: 'Oral',       x: 50, y: 26 },
      { partId: 'lungs',   label: 'Respiratory',x: 50, y: 38 },
      { partId: 'heart',   label: 'Cardiac',    x: 56, y: 45 },
      { partId: 'liver',   label: 'Hepatic',    x: 42, y: 52 },
      { partId: 'stomach', label: 'Digestive',  x: 56, y: 56 },
      { partId: 'hand',    label: 'Hand',       x: 24, y: 54 },
      { partId: 'foot',    label: 'Foot',       x: 58, y: 88 }
    ]
  }
];

const _doctorPartDataUrlCache = new Map();

function getDoctorBodyPartDataURL(partId) {
  if (_doctorPartDataUrlCache.has(partId)) return _doctorPartDataUrlCache.get(partId);
  const def = DOCTOR_BODY_PARTS[partId];
  if (!def) return '';

  // 1. Prefer live 16x16 visual body sprite from VISUAL_QUESTIONS (visuals.js) if present
  let pixelArt = null;
  if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) {
    const names = (def.matchNames || [def.id]).map(s => s.toLowerCase());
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

function getDoctorHighestLevel() {
  try {
    return Math.max(1, Math.min(DOCTOR_LEVELS.length, parseInt(localStorage.getItem('tajMahalDoctorLevel') || '1', 10) || 1));
  } catch (e) {
    return 1;
  }
}

function saveDoctorHighestLevel(lvl) {
  try {
    localStorage.setItem('tajMahalDoctorLevel', String(Math.min(DOCTOR_LEVELS.length, lvl)));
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
          <h2 class="text-xs sm:text-sm font-bold text-sky-300 truncate">TAJ MAHAL ANATOMY CLINIC — BODY PUZZLE</h2>
          <p class="text-[8px] text-slate-300 mt-0.5">Select or drag each 16x16 body part sprite into its matching slot on the human body!</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="docMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[8px] px-2.5 py-1 font-bold">LEVELS</button>
          <button id="closeDoctorBtn" type="button" class="pixel-btn bg-red-600 hover:bg-red-500 text-white text-[10px] px-2.5 py-1 font-bold">X</button>
        </div>
      </div>

      <!-- LEVEL SELECT VIEW -->
      <div id="docMenuView" class="flex flex-col gap-2.5">
        <div id="docLevelGrid" class="grid grid-cols-1 sm:grid-cols-5 gap-2"></div>
      </div>

      <!-- PUZZLE BOARD VIEW -->
      <div id="docBoardView" class="hidden flex-col gap-2">
        <div class="flex items-center justify-between bg-slate-950 border border-sky-500/50 rounded px-2.5 py-1.5 text-[9px] font-bold">
          <span id="docLevelTitle" class="text-amber-300">LVL 1</span>
          <span id="docProgressText" class="text-emerald-400">PLACED: 0 / 4</span>
          <span class="text-sky-300">TIME: <span id="docTimeLeft">60</span>s</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
          <!-- HUMAN BODY BLUEPRINT -->
          <div class="sm:col-span-7 relative bg-slate-950 border-2 border-sky-500/60 rounded min-h-[340px] flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 200 320" class="w-full h-[330px] max-w-[260px] pointer-events-none select-none">
              <!-- Head -->
              <circle cx="100" cy="48" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
              <!-- Neck -->
              <rect x="90" y="76" width="20" height="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
              <!-- Torso -->
              <rect x="64" y="92" width="72" height="106" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
              <!-- Left & Right Arms -->
              <rect x="34" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
              <rect x="142" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
              <!-- Left & Right Legs -->
              <rect x="68" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
              <rect x="106" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
            </svg>
            <div id="docSlotsLayer" class="absolute inset-0"></div>
          </div>

          <!-- BODY PARTS TRAY & ANATOMY FACT -->
          <div class="sm:col-span-5 flex flex-col justify-between gap-2 bg-slate-950/90 border-2 border-slate-700 rounded p-2.5">
            <div>
              <div class="text-[8px] font-bold text-amber-300 mb-1.5">BODY PART TRAY (CLICK OR DRAG):</div>
              <div id="docPartsTray" class="grid grid-cols-2 gap-1.5"></div>
            </div>
            <div class="bg-slate-900 border border-sky-500/50 rounded p-2 min-h-[68px]">
              <div class="text-[7px] font-bold text-sky-300 mb-0.5">ANATOMY NOTES</div>
              <p id="docFactBox" class="text-[8px] sm:text-[9px] text-slate-200 leading-relaxed">Click a body part in the tray, then click its matching glowing slot on the body diagram.</p>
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
          <button id="docNextBtn" type="button" class="hidden pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">NEXT LEVEL</button>
          <button id="docBackMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[9px] font-bold px-4 py-2">LEVELS</button>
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
  stopDoctorTimer();
  document.getElementById('docMenuView')?.classList.remove('hidden');
  document.getElementById('docBoardView')?.classList.add('hidden');
  document.getElementById('docResultView')?.classList.add('hidden');

  const grid = document.getElementById('docLevelGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const highest = getDoctorHighestLevel();

  DOCTOR_LEVELS.forEach((lvl, idx) => {
    const unlocked = (idx + 1) <= highest;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = !unlocked;
    btn.className = `pixel-btn p-2.5 flex flex-col items-center justify-center gap-1 text-center ${
      unlocked
        ? 'bg-slate-800 hover:bg-sky-900/60 border-sky-400 text-white'
        : 'bg-slate-950/70 border-slate-700 text-slate-500 cursor-not-allowed'
    }`;
    btn.innerHTML = unlocked
      ? `<span class="text-xs font-bold text-sky-300">LVL ${lvl.level}</span><span class="text-[8px] font-bold">${lvl.title}</span><span class="text-[7px] text-emerald-300">${lvl.slots.length} Parts</span>`
      : `<span class="text-[8px] font-bold text-slate-500">LOCKED</span><span class="text-[8px]">LVL ${lvl.level}</span>`;
    if (unlocked) btn.onclick = () => startDoctorLevel(idx);
    grid.appendChild(btn);
  });
}

function startDoctorLevel(levelIdx) {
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

  document.getElementById('docLevelTitle').textContent = `LVL ${lvl.level}: ${lvl.title.toUpperCase()}`;
  document.getElementById('docTimeLeft').textContent = String(_doctorState.timeLeft);
  document.getElementById('docFactBox').textContent = 'Select or drag a body part sprite into its matching slot on the human body.';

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
      factEl.textContent = 'Not quite! Check the slot location on the body diagram (-3s).';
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
    // Generous 10px hit padding for smooth drops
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
      // Simple click selects the part for click-to-place fallback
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

  // 1. Render body slots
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
      btn.ondragover = (e) => e.preventDefault();
      btn.ondrop = (e) => {
        e.preventDefault();
        const pid = e.dataTransfer.getData('text/plain');
        attemptPlaceDoctorPart(slot.partId, pid);
      };
    }
    slotsLayer.appendChild(btn);
  });

  // 2. Render remaining tray parts (shuffled deterministically per level)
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
  stopDoctorTimer();
  document.getElementById('docBoardView')?.classList.add('hidden');
  const rv = document.getElementById('docResultView');
  if (rv) { rv.classList.remove('hidden'); rv.classList.add('flex'); }

  const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
  const titleEl = document.getElementById('docResultTitle');
  const statsEl = document.getElementById('docResultStats');
  const nextBtn = document.getElementById('docNextBtn');

  if (won) {
    if (typeof sfx !== 'undefined') sfx.grandVictoryFanfare();
    titleEl.textContent = lvl.level === DOCTOR_LEVELS.length ? 'MASTER ANATOMY SURGEON!' : `LEVEL ${lvl.level} COMPLETE!`;
    titleEl.className = 'text-base sm:text-lg font-bold text-emerald-400';
    statsEl.textContent = `Assembled all ${lvl.slots.length} body parts with ${_doctorState.timeLeft}s left (${_doctorState.mistakes} mistakes)!`;
    if (lvl.level < DOCTOR_LEVELS.length) {
      if (lvl.level >= getDoctorHighestLevel()) saveDoctorHighestLevel(lvl.level + 1);
      nextBtn?.classList.remove('hidden');
    } else {
      nextBtn?.classList.add('hidden');
    }
  } else {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    titleEl.textContent = 'TIME UP!';
    titleEl.className = 'text-base sm:text-lg font-bold text-rose-400';
    statsEl.textContent = `You placed ${_doctorState.placed.size} / ${lvl.slots.length} body parts. Try again!`;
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
                'TAJ MAHAL ANATOMY CLINIC: Step onto the golden medical mat to play the Human Body Parts Puzzle!',
                'TAJ MAHAL MONUMENT',
                'INDIA MONUMENT • ANATOMY PUZZLE'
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
