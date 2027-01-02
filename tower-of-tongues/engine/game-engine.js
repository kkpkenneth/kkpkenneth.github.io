/* =========================================================================
   6. GAME STATE, PERSISTENCE & RADICAL MAGIC POWER SYSTEM
   ========================================================================= */
const STORAGE_KEY = 'tower_of_hanzi_3d_complete_v2';

function createEmptyLevelState() {
  return {
    discovered: [],
    notes: {},
    solvedMachines: [],
    validatedParts: [],
    slots: {}
  };
}

const state = {
  levelIdx: 0,
  journalPartIdx: 0,
  journalMode: 'codex',
  selectedTrayWordId: null,
  activeNpcId: null,
  activeMachinePartIdx: null,
  nearbyTarget: null,
  disabledMagics: {},
  gold: 0,
  ownedPets: [],
  equippedPet: null,
  ownedOutfits: ['jade'],
  equippedOutfit: 'jade',
  equippedRunes: [],
  levels: {}
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.levelIdx = Math.min(Math.max(parsed.levelIdx || 0, 0), LEVELS.length - 1);
      state.levels = parsed.levels || {};
      state.disabledMagics = parsed.disabledMagics || {};
      state.gold = typeof parsed.gold === 'number' ? parsed.gold : 0;
      state.ownedPets = Array.isArray(parsed.ownedPets) ? parsed.ownedPets : [];
      state.equippedPet = parsed.equippedPet || null;
      state.ownedOutfits = Array.isArray(parsed.ownedOutfits) && parsed.ownedOutfits.length ? parsed.ownedOutfits : ['jade'];
      state.equippedOutfit = parsed.equippedOutfit || 'jade';
      state.equippedRunes = Array.isArray(parsed.equippedRunes) ? parsed.equippedRunes.slice(0, 5) : [];
    }
  } catch (e) {}
  LEVELS.forEach(lv => {
    if (!state.levels[lv.num]) state.levels[lv.num] = createEmptyLevelState();
  });
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      levelIdx: state.levelIdx,
      levels: state.levels,
      disabledMagics: state.disabledMagics,
      gold: state.gold,
      ownedPets: state.ownedPets,
      equippedPet: state.equippedPet,
      ownedOutfits: state.ownedOutfits,
      equippedOutfit: state.equippedOutfit,
      equippedRunes: state.equippedRunes
    }));
  } catch (e) {}
}

function getLevel() { return LEVELS[state.levelIdx] || LEVELS[0]; }
function getLevelState(num = getLevel().num) {
  if (!state.levels[num]) state.levels[num] = createEmptyLevelState();
  return state.levels[num];
}
function getAllLevelWords(lv = getLevel()) { return lv.parts.flatMap(p => p.words); }
function isWordValidated(lv, wordId) {
  const ls = getLevelState(lv.num);
  const partIdx = lv.parts.findIndex(p => p.words.some(w => w.id === wordId));
  return partIdx !== -1 && ls.validatedParts.includes(partIdx);
}

function getUnlockedMagics() {
  const unlocked = new Set();
  LEVELS.forEach(lv => {
    const ls = state.levels[lv.num];
    if (!ls) return;
    const allW = getAllLevelWords(lv);
    ls.discovered.forEach(wId => {
      const w = allW.find(x => x.id === wId);
      if (w) {
        const mag = getWordMagic(w);
        if (mag.id) unlocked.add(mag.id);
      }
    });
  });
  return unlocked;
}

function hasActiveMagic(magicId) {
  return getUnlockedMagics().has(magicId) && !state.disabledMagics[magicId];
}

function addGold(amount) {
  state.gold += amount;
  saveState();
  updateGoldHUD();
}

function updateGoldHUD() {
  const hudGold = document.getElementById('hud-gold');
  if (hudGold) hudGold.textContent = state.gold;
  const shopBal = document.getElementById('shop-gold-balance');
  if (shopBal) shopBal.textContent = state.gold;
}

window.toggleMagicPower = function(magicId) {
  const m = RADICAL_MAGICS[magicId];
  if (!m) return;
  if (!getUnlockedMagics().has(magicId)) {
    SoundFX.error();
    return;
  }
  SoundFX.click();
  state.disabledMagics[magicId] = !state.disabledMagics[magicId];
  saveState();
  renderMagicBar();
  updatePlayerAura();
  updateSpiritVisibility();
  if (magicId === 'spirit' && state.disabledMagics.spirit && getLevel().spiritLevel) {
    closeDialogue();
  }
};

function renderMagicBar() {
  const bar = document.getElementById('magic-hud-bar');
  if (!bar) return;
  const unlocked = getUnlockedMagics();
  bar.innerHTML = Object.values(RADICAL_MAGICS).map(m => {
    const isUnl = unlocked.has(m.id);
    const isAct = isUnl && !state.disabledMagics[m.id];
    return `
      <button onclick="toggleMagicPower('${m.id}')" title="${m.char}"
        style="--magic-glow:${m.glow}; border-color:${isAct ? m.color : '#473a2f'}; background-color:${isAct ? m.color + '33' : '#241d18'};"
        class="magic-pill ${isUnl ? 'unlocked' : 'opacity-40'} ${isAct ? 'active-magic' : ''} w-9 h-9 rounded-xl border-2 flex items-center justify-center shrink-0">
        <span class="font-rune text-base font-bold" style="color:${isAct ? '#f6d57a' : '#a89882'}">${m.char}</span>
      </button>
    `;
  }).join('');
}

/* =========================================================================
   7. THREE.JS 3D WORLD ENGINE
   ========================================================================= */
let scene, camera, renderer, clock;
let worldGroup = null;
let playerGroup = null;
let playerCloakMesh = null;
let playerHoodMesh = null;
let playerScarfMesh = null;
let playerAuraRing = null;
let petGroup = null;
let petPos = new THREE.Vector3(0, 0, 10.5);
let petYaw = Math.PI;
let petBobTime = 0;

let playerPos = new THREE.Vector3(0, 0, 8.8);
let playerTargetPos = null;
let playerYaw = Math.PI;
let playerVelY = 0;
let isGrounded = true;
let airJumpsLeft = 0;
let jumpSquash = 0;
let walkBobTime = 0;
let stepTimer = 0;
let goldGenTimer = 0;
let stoneShockwave = null;
let stoneShockTimer = 0;

let camYaw = 0;
let camPitch = 0.60;
let camDist = 16.0;
let isDraggingCam = false;
let dragMoved = false;
let prevPointer = { x: 0, y: 0 };

let npcs = [];
let machines = [];
let floatingRunes = [];
let hazards = [];
let quicksandRings = [];
let rainDrops = [];
let lanterns = [];
let towerGateLeftPivot = null;
let towerGateRightPivot = null;
let highlightBeam = null;
let highlightTargetPos = null;
let highlightTimer = 0;
let groundPlane = null;
let walkMarkerGroup = null;

const keys = {};
const joyVec = { x: 0, y: 0 };
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

function flatMat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: 0.85,
    metalness: 0.05,
    ...extra
  });
}

function initThree() {
  const container = document.getElementById('canvas-container');
  scene = new THREE.Scene();
  clock = new THREE.Clock();

  camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.1, 140);
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight(0xfff5e4, 0x4a3b2c, 0.74);
  scene.add(hemi);

  const dirLight = new THREE.DirectionalLight(0xfff1d6, 0.96);
  dirLight.position.set(16, 26, 14);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 1024;
  dirLight.shadow.mapSize.height = 1024;
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 75;
  dirLight.shadow.camera.left = -22;
  dirLight.shadow.camera.right = 22;
  dirLight.shadow.camera.top = 22;
  dirLight.shadow.camera.bottom = -22;
  scene.add(dirLight);

  buildPlayer();
  applyPlayerOutfit();
  syncPlayerPet();
  buildFloor3D(getLevel());
  setupPointerAndKeyboard();
  setupJoystick();
  window.addEventListener('resize', onWindowResize);
}

function triggerJump() {
  const jumpPower = hasActiveMagic('sky') ? 12.6 : 8.8;
  if (isGrounded) {
    playerVelY = jumpPower;
    isGrounded = false;
    airJumpsLeft = hasActiveMagic('wind') ? 1 : 0;
    jumpSquash = 0.24;
    SoundFX.jump();
  } else if (hasActiveMagic('wind') && airJumpsLeft > 0) {
    playerVelY = jumpPower * 0.92;
    airJumpsLeft--;
    jumpSquash = 0.28;
    SoundFX.jump();
  }
}

function buildPlayer() {
  playerGroup = new THREE.Group();

  playerCloakMesh = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.45, 7), flatMat(0x2a7b76));
  playerCloakMesh.position.y = 0.75;
  playerCloakMesh.castShadow = true;
  playerGroup.add(playerCloakMesh);

  playerScarfMesh = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 5, 8), flatMat(0xf6d57a, { emissive: 0x5c3e08, emissiveIntensity: 0.35 }));
  playerScarfMesh.rotation.x = Math.PI / 2;
  playerScarfMesh.position.y = 1.38;
  playerGroup.add(playerScarfMesh);

  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 0), flatMat(0x1b1714));
  head.position.y = 1.62;
  head.castShadow = true;
  playerGroup.add(head);

  playerHoodMesh = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.52, 6), flatMat(0x22635f));
  playerHoodMesh.position.set(0, 1.78, -0.04);
  playerHoodMesh.rotation.x = -0.18;
  playerHoodMesh.castShadow = true;
  playerGroup.add(playerHoodMesh);

  playerAuraRing = new THREE.Mesh(
    new THREE.RingGeometry(0.7, 0.92, 24),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  playerAuraRing.rotation.x = -Math.PI / 2;
  playerAuraRing.position.y = 0.05;
  playerGroup.add(playerAuraRing);

  playerGroup.position.copy(playerPos);
  scene.add(playerGroup);
}

function applyPlayerOutfit() {
  if (!playerCloakMesh) return;
  const outfit = SHOP_OUTFITS.find(o => o.id === state.equippedOutfit) || SHOP_OUTFITS[0];
  playerCloakMesh.material.color.setHex(outfit.cloak);
  playerHoodMesh.material.color.setHex(outfit.hood);
  playerScarfMesh.material.color.setHex(outfit.scarf);
}

function syncPlayerPet() {
  if (petGroup) {
    scene.remove(petGroup);
    petGroup = null;
  }
  if (!state.equippedPet) return;
  const pet = SHOP_PETS.find(p => p.id === state.equippedPet);
  if (!pet) return;

  const g = new THREE.Group();
  if (pet.id === 'turtle') {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 6), flatMat(pet.body));
    shell.scale.set(1.0, 0.65, 1.25);
    shell.position.y = 0.34;
    shell.castShadow = true;
    g.add(shell);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), flatMat(pet.accent));
    head.position.set(0, 0.32, 0.56);
    g.add(head);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.38, 0.72), flatMat(pet.body));
    body.position.y = 0.34;
    body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.38), flatMat(pet.body));
    head.position.set(0, 0.58, 0.34);
    head.castShadow = true;
    g.add(head);
    [-0.12, 0.12].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 4), flatMat(pet.ears));
      ear.position.set(ex, 0.82, 0.34);
      g.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 5), flatMat(pet.accent));
    tail.position.set(0, 0.5, -0.44);
    tail.rotation.x = -0.7;
    g.add(tail);
  }
  petPos.set(playerPos.x, 0, playerPos.z + 1.8);
  g.position.copy(petPos);
  scene.add(g);
  petGroup = g;
}

function updatePlayerAura() {
  if (!playerAuraRing) return;
  const priority = ['gold', 'spirit', 'wind', 'rain', 'stone', 'heart', 'person', 'fire', 'water', 'sky', 'wood', 'earth'];
  const activeId = priority.find(id => hasActiveMagic(id));
  if (activeId) {
    playerAuraRing.material.color.setHex(RADICAL_MAGICS[activeId].hex);
    playerAuraRing.material.opacity = 0.72;
  } else {
    playerAuraRing.material.opacity = 0;
  }
}

function updateSpiritVisibility() {
  const lv = getLevel();
  const showNpcs = !lv.spiritLevel || hasActiveMagic('spirit');
  npcs.forEach(npc => {
    npc.mesh.visible = showNpcs;
  });
}

function buildNPCMesh(cloakColor, hatColor) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.45, 7), flatMat(cloakColor));
  body.position.y = 0.74;
  body.castShadow = true;
  g.add(body);

  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 0), flatMat(0xe8c39e));
  head.position.y = 1.6;
  head.castShadow = true;
  g.add(head);

  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.36, 0.32, 6), flatMat(hatColor));
  hat.position.y = 1.88;
  hat.castShadow = true;
  g.add(hat);

  const armPivot = new THREE.Group();
  armPivot.position.set(0.36, 1.22, 0);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.55, 5), flatMat(cloakColor));
  arm.position.y = -0.22;
  armPivot.add(arm);
  g.add(armPivot);
  g.userData.armPivot = armPivot;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.85, 1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  g.add(ring);
  g.userData.ring = ring;

  const exclaimGroup = new THREE.Group();
  exclaimGroup.position.set(0, 2.48, 0);
  const exBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.055, 0.44, 6),
    flatMat(0xf6d57a, { emissive: 0xd49b27, emissiveIntensity: 0.55 })
  );
  exBar.position.y = 0.3;
  exclaimGroup.add(exBar);
  const exDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 6, 6),
    flatMat(0xf6d57a, { emissive: 0xd49b27, emissiveIntensity: 0.55 })
  );
  exDot.position.y = -0.02;
  exclaimGroup.add(exDot);
  exclaimGroup.visible = false;
  g.add(exclaimGroup);
  g.userData.exclaim = exclaimGroup;

  return g;
}

function create3DFloatingRune(glyph, colorHex, isSolved = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  const fontSize = glyph.length > 1 ? 104 : 168;
  ctx.font = `900 ${fontSize}px "Noto Serif TC", "Songti TC", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.shadowColor = isSolved ? '#4fd1c5' : colorHex;
  ctx.shadowBlur = 22;
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#1b1714';
  ctx.strokeText(glyph, 128, 134);

  ctx.fillStyle = isSolved ? '#4fd1c5' : '#f6d57a';
  ctx.fillText(glyph, 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    side: THREE.DoubleSide,
    alphaTest: 0.08,
    depthWrite: false
  });

  const runeGroup = new THREE.Group();
  const geo = new THREE.PlaneGeometry(1.35, 1.35);
  [-0.04, 0, 0.04].forEach(zOff => {
    const plane = new THREE.Mesh(geo, mat);
    plane.position.z = zOff;
    runeGroup.add(plane);
  });

  return runeGroup;
}

function isPointBlockedByHazard(x, z, y = 0) {
  if (y >= 0.45) return false;
  for (const hz of hazards) {
    if (Math.hypot(x - hz.x, z - hz.z) < hz.r + 0.35) {
      if (hz.type === 'water' && !hasActiveMagic('water')) return true;
      if (hz.type === 'fire' && !hasActiveMagic('fire')) return true;
      if (hz.type === 'quicksand' && !hasActiveMagic('earth')) return true;
    }
  }
  return false;
}

function buildFloor3D(lv) {
  if (worldGroup) scene.remove(worldGroup);
  worldGroup = new THREE.Group();
  npcs = [];
  machines = [];
  floatingRunes = [];
  hazards = [];
  quicksandRings = [];
  rainDrops = [];
  lanterns = [];
  highlightTimer = 0;
  stoneShockTimer = 0;

  const pal = lv.palette;
  const ls = getLevelState(lv.num);
  const allValidated = ls.validatedParts.length >= lv.parts.length;

  scene.background = new THREE.Color(pal.sky);
  scene.fog = new THREE.FogExp2(pal.fog, 0.018);

  groundPlane = new THREE.Mesh(new THREE.BoxGeometry(30, 0.5, 28), flatMat(pal.floor));
  groundPlane.position.y = -0.25;
  groundPlane.receiveShadow = true;
  worldGroup.add(groundPlane);

  const mainPath = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 25), flatMat(pal.tile));
  mainPath.position.set(0, 0.01, -0.8);
  mainPath.receiveShadow = true;
  worldGroup.add(mainPath);

  [0.2, -7.8].forEach(pz => {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(20, 0.06, 2.8), flatMat(pal.tile));
    cross.position.set(0, 0.01, pz);
    cross.receiveShadow = true;
    worldGroup.add(cross);
  });

  [-8.2, 8.2].forEach(px => {
    const sideWalk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 10.6), flatMat(pal.tile));
    sideWalk.position.set(px, 0.01, -3.8);
    sideWalk.receiveShadow = true;
    worldGroup.add(sideWalk);
  });

  const wallMat = flatMat(pal.wall);
  const darkMat = flatMat(pal.dark);
  const accentMat = flatMat(pal.accent);

  [-14.5, 14.5].forEach(x => {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 28), wallMat);
    w.position.set(x, 1.7, 0);
    w.castShadow = true;
    w.receiveShadow = true;
    worldGroup.add(w);
  });

  const southWall = new THREE.Mesh(new THREE.BoxGeometry(30, 1.2, 1.1), wallMat);
  southWall.position.set(0, 0.6, 13.5);
  worldGroup.add(southWall);

  [-9.2, 9.2].forEach(x => {
    const nw = new THREE.Mesh(new THREE.BoxGeometry(11.6, 5.2, 1.4), wallMat);
    nw.position.set(x, 2.6, -13.5);
    nw.castShadow = true;
    worldGroup.add(nw);
  });

  [[-3.2, 6], [3.2, 6], [-3.2, -6], [3.2, -6]].forEach(([lx, lz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.6, 6), darkMat);
    post.position.set(lx, 1.8, lz);
    post.castShadow = true;
    worldGroup.add(post);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 7, 6),
      flatMat(0xe04832, { emissive: 0xd94b2b, emissiveIntensity: 0.65 })
    );
    bulb.position.set(lx, 3.45, lz);
    worldGroup.add(bulb);
    lanterns.push({ mesh: bulb, baseX: lx, phase: Math.random() * Math.PI * 2 });
  });

  if (lv.num >= 3) {
    const waterPool = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.2, 0.14, 24),
      flatMat(0x2d8bb8, { emissive: 0x1b5e80, emissiveIntensity: 0.35, transparent: true, opacity: 0.88 })
    );
    waterPool.position.set(-7.6, 0.05, 6.2);
    worldGroup.add(waterPool);
    const waterRim = new THREE.Mesh(new THREE.TorusGeometry(2.24, 0.12, 6, 24), flatMat(0x8c7a65));
    waterRim.rotation.x = Math.PI / 2;
    waterRim.position.set(-7.6, 0.11, 6.2);
    worldGroup.add(waterRim);
    hazards.push({ type: 'water', x: -7.6, z: 6.2, r: 2.2 });
  }

  if (lv.num >= 4) {
    const lavaPit = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.2, 0.14, 24),
      flatMat(0xd9381e, { emissive: 0xff5a14, emissiveIntensity: 0.78 })
    );
    lavaPit.position.set(7.6, 0.05, 6.2);
    worldGroup.add(lavaPit);
    const lavaCore = new THREE.Mesh(new THREE.CircleGeometry(1.3, 18), new THREE.MeshBasicMaterial({ color: 0xffb732 }));
    lavaCore.rotation.x = -Math.PI / 2;
    lavaCore.position.set(7.6, 0.13, 6.2);
    worldGroup.add(lavaCore);
    const lavaRim = new THREE.Mesh(new THREE.TorusGeometry(2.24, 0.14, 6, 24), flatMat(0x3a2d28));
    lavaRim.rotation.x = Math.PI / 2;
    lavaRim.position.set(7.6, 0.11, 6.2);
    worldGroup.add(lavaRim);
    hazards.push({ type: 'fire', x: 7.6, z: 6.2, r: 2.2 });
  }

  if (lv.num >= 5) {
    const quicksandPit = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.12, 24), flatMat(0xc99c52, { roughness: 1.0 }));
    quicksandPit.position.set(0, 0.05, 4.2);
    worldGroup.add(quicksandPit);
    const sandRim = new THREE.Mesh(new THREE.TorusGeometry(2.24, 0.12, 6, 24), flatMat(0x9e7432));
    sandRim.rotation.x = Math.PI / 2;
    sandRim.position.set(0, 0.1, 4.2);
    worldGroup.add(sandRim);
    [0.6, 1.15, 1.65].forEach((r, idx) => {
      const qRing = new THREE.Mesh(
        new THREE.RingGeometry(r, r + 0.12, 24),
        new THREE.MeshBasicMaterial({ color: 0x9e7432, side: THREE.DoubleSide })
      );
      qRing.rotation.x = -Math.PI / 2;
      qRing.position.set(0, 0.12, 4.2);
      qRing.userData = { speed: (idx + 1) * 0.6 };
      worldGroup.add(qRing);
      quicksandRings.push(qRing);
    });
    hazards.push({ type: 'quicksand', x: 0, z: 4.2, r: 2.2 });
  }

  const archTop = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.5, 1.8), darkMat);
  archTop.position.set(0, 5.6, -13.5);
  archTop.castShadow = true;
  worldGroup.add(archTop);

  const pagodaRoof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 2.2, 4), accentMat);
  pagodaRoof.rotation.y = Math.PI / 4;
  pagodaRoof.position.set(0, 7.4, -13.5);
  pagodaRoof.castShadow = true;
  worldGroup.add(pagodaRoof);

  towerGateLeftPivot = new THREE.Group();
  towerGateLeftPivot.position.set(-3.0, 0, -13.5);
  const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.8, 0.55), flatMat(pal.dark));
  leftDoor.position.set(1.47, 2.4, 0);
  leftDoor.castShadow = true;
  towerGateLeftPivot.add(leftDoor);
  towerGateLeftPivot.rotation.y = allValidated ? -1.35 : 0;
  worldGroup.add(towerGateLeftPivot);

  towerGateRightPivot = new THREE.Group();
  towerGateRightPivot.position.set(3.0, 0, -13.5);
  const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.8, 0.55), flatMat(pal.dark));
  rightDoor.position.set(-1.47, 2.4, 0);
  rightDoor.castShadow = true;
  towerGateRightPivot.add(rightDoor);
  towerGateRightPivot.rotation.y = allValidated ? 1.35 : 0;
  worldGroup.add(towerGateRightPivot);

  const portalGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 4.8),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide })
  );
  portalGlow.position.set(0, 2.4, -14.1);
  worldGroup.add(portalGlow);

  if (lv.num === 20) {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), flatMat(0x2a7b76));
    shell.scale.set(1.1, 0.65, 1.3);
    shell.position.set(0, 1.1, -2.8);
    shell.castShadow = true;
    worldGroup.add(shell);
  }

  highlightBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 1.9, 6.2, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  );
  highlightBeam.position.y = 3.1;
  worldGroup.add(highlightBeam);

  stoneShockwave = new THREE.Mesh(
    new THREE.RingGeometry(0.6, 1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0xd6cfc2, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  stoneShockwave.rotation.x = -Math.PI / 2;
  stoneShockwave.position.y = 0.08;
  worldGroup.add(stoneShockwave);

  const dropGeo = new THREE.BoxGeometry(0.05, 0.55, 0.05);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.75 });
  for (let i = 0; i < 42; i++) {
    const d = new THREE.Mesh(dropGeo, dropMat);
    d.position.set((Math.random() - 0.5) * 24, 1 + Math.random() * 11, (Math.random() - 0.5) * 22);
    d.visible = false;
    d.userData = { speed: 10 + Math.random() * 5 };
    worldGroup.add(d);
    rainDrops.push(d);
  }

  walkMarkerGroup = new THREE.Group();
  const markerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.68, 24),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  markerRing.rotation.x = -Math.PI / 2;
  markerRing.position.y = 0.06;
  walkMarkerGroup.add(markerRing);

  const markerPin = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    flatMat(0x4fd1c5, { emissive: 0x2a7b76, emissiveIntensity: 0.65 })
  );
  markerPin.position.y = 0.85;
  walkMarkerGroup.add(markerPin);
  walkMarkerGroup.userData = { ring: markerRing, pin: markerPin };
  walkMarkerGroup.visible = false;
  worldGroup.add(walkMarkerGroup);

  const partCoords = [
    [-8.2, 0.2],
    [8.2, 0.2],
    [-8.2, -7.8],
    [8.2, -7.8]
  ];
  const npcCloaks = [0x3a98b9, 0xc85a3b, 0x2e3b5e, 0xd49b27];

  lv.parts.forEach((part, idx) => {
    const [mx, mz] = partCoords[idx % partCoords.length];

    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.08, 8), flatMat(pal.tile));
    plaza.position.set(mx, 0.02, mz);
    plaza.receiveShadow = true;
    worldGroup.add(plaza);

    // 3D Floating, Spinning Runes (No boxes)
    const mGroup = new THREE.Group();
    mGroup.position.set(mx, 0, mz);
    const isSolved = ls.solvedMachines.includes(idx);
    const partRunes = [];
    const count = part.words.length;
    const radius = count === 1 ? 0 : Math.min(1.65, 0.75 + count * 0.16);

    part.words.forEach((w, wIdx) => {
      const mag = getWordMagic(w);
      const runeMesh = create3DFloatingRune(w.glyph, mag.color, isSolved);
      const angle = (wIdx / count) * Math.PI * 2;
      const baseY = 1.65 + (wIdx % 2) * 0.25;
      runeMesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      runeMesh.userData = {
        baseY,
        phase: wIdx * 1.15 + idx * 0.7,
        spinSpeed: 1.15 + (wIdx % 3) * 0.25,
        collectAnim: 0,
        word: w
      };
      mGroup.add(runeMesh);
      partRunes.push(runeMesh);
      floatingRunes.push(runeMesh);
    });

    mGroup.userData = { interactType: 'machine', partIdx: idx };
    worldGroup.add(mGroup);
    machines.push({ group: mGroup, runes: partRunes, partIdx: idx, pos: new THREE.Vector3(mx, 0, mz) });

    const nx = mx + (mx < 0 ? 2.5 : -2.5);
    const nz = mz + 1.3;
    const npcPos = new THREE.Vector3(nx, 0, nz);
    const def = {
      id: `npc_${lv.num}_${idx}`,
      partIdx: idx,
      name: part.npcName || 'Tower Scribe',
      gestureCaption: part.npcHint || part.desc,
      wordIds: part.words.map(w => w.id),
      pos: npcPos,
      landmarkPos: new THREE.Vector3(mx, 0, mz)
    };
    const mesh = buildNPCMesh(lv.spiritLevel ? 0x7c3aed : npcCloaks[idx % npcCloaks.length], 0xf6efe2);
    mesh.position.copy(npcPos);
    mesh.userData.npcDef = def;
    mesh.userData.gestureTimer = 0;
    worldGroup.add(mesh);
    npcs.push({ def, mesh });
  });

  scene.add(worldGroup);

  playerPos.set(0, 0, 9.6);
  playerTargetPos = null;
  playerVelY = 0;
  isGrounded = true;
  playerGroup.position.copy(playerPos);
  if (petGroup) {
    petPos.set(0, 0, 11.2);
    petGroup.position.copy(petPos);
  }
  closeDialogue();
  updatePlayerAura();
  updateSpiritVisibility();
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

/* =========================================================================
   8. INPUT CONTROLS (Left-Click Walk/Collect, Right-Click Rotate, WASD)
   ========================================================================= */
function setupPointerAndKeyboard() {
  window.addEventListener('keydown', e => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    keys[e.code] = true;
    if (e.code === 'Space') {
      e.preventDefault();
      triggerJump();
    } else if (e.code === 'KeyE') {
      if (state.nearbyTarget) {
        e.preventDefault();
        triggerNearbyInteraction();
      }
    } else if (e.code === 'KeyJ') {
      e.preventDefault();
      const jm = document.getElementById('journal-modal');
      if (jm.classList.contains('hidden')) openJournal();
      else closeJournal();
    } else if (e.code === 'KeyM') {
      e.preventDefault();
      const mm = document.getElementById('map-modal');
      if (mm.classList.contains('hidden')) openMapModal();
      else closeMapModal();
    } else if (e.code === 'KeyB') {
      e.preventDefault();
      const sm = document.getElementById('shop-modal');
      if (sm.classList.contains('hidden')) openShopModal();
      else closeShopModal();
    } else if (e.code === 'Escape') {
      closeDialogue();
      closeMachineModal();
      closeNoteModal();
      closeShopModal();
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  const dom = renderer.domElement;
  dom.addEventListener('contextmenu', e => e.preventDefault());

  dom.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') {
      if (e.button === 2) {
        isDraggingCam = true;
        dragMoved = false;
        prevPointer = { x: e.clientX, y: e.clientY };
      } else if (e.button === 0) {
        handleCanvasTap(e.clientX, e.clientY);
      }
    } else {
      isDraggingCam = true;
      dragMoved = false;
      prevPointer = { x: e.clientX, y: e.clientY };
    }
  });

  window.addEventListener('pointermove', e => {
    if (!isDraggingCam) return;
    const dx = e.clientX - prevPointer.x;
    const dy = e.clientY - prevPointer.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
    camYaw -= dx * 0.0065;
    camPitch = Math.max(0.28, Math.min(1.18, camPitch + dy * 0.0055));
    prevPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', e => {
    if (!isDraggingCam) return;
    isDraggingCam = false;
    if (e.pointerType !== 'mouse' && !dragMoved && e.target === dom) {
      handleCanvasTap(e.clientX, e.clientY);
    }
  });

  dom.addEventListener('wheel', e => {
    camDist = Math.max(9, Math.min(25, camDist + e.deltaY * 0.01));
  }, { passive: true });

  const mobileJumpBtn = document.getElementById('btn-mobile-jump');
  mobileJumpBtn.addEventListener('touchstart', e => { e.preventDefault(); triggerJump(); }, { passive: false });
  mobileJumpBtn.addEventListener('click', () => triggerJump());
}

function handleCanvasTap(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  const reach = (hasActiveMagic('earth') ? 8.0 : 6.2) + (hasActiveMagic('heart') ? 1.5 : 0);

  const machHits = raycaster.intersectObjects(machines.map(m => m.group), true);
  if (machHits.length > 0) {
    let runeObj = machHits[0].object;
    while (runeObj && !runeObj.userData.word) runeObj = runeObj.parent;

    let groupObj = machHits[0].object;
    while (groupObj && groupObj.userData.interactType !== 'machine') groupObj = groupObj.parent;

    if (groupObj) {
      const m = machines.find(x => x.partIdx === groupObj.userData.partIdx);
      if (m) {
        if (playerPos.distanceTo(m.pos) < reach) {
          if (runeObj && runeObj.userData.word) {
            const w = runeObj.userData.word;
            const ls = getLevelState();
            const isNew = !ls.discovered.includes(w.id);
            if (isNew) {
              ls.discovered.push(w.id);
              saveState();
              updateHUD();
              showToast(`Collected rune: ${w.glyph}`);
            }
            runeObj.userData.collectAnim = 1.0;
            SoundFX.collectRune();
            speakChinese(w.glyph);
            setTimeout(() => openMachineModal(m.partIdx), 420);
          } else {
            openMachineModal(m.partIdx);
          }
        } else {
          const dir = new THREE.Vector3().subVectors(playerPos, m.pos).normalize();
          playerTargetPos = m.pos.clone().addScaledVector(dir, 2.2);
          playerTargetPos.y = 0;
        }
        return;
      }
    }
  }

  const visibleNpcs = npcs.filter(n => n.mesh.visible);
  const npcHits = raycaster.intersectObjects(visibleNpcs.map(n => n.mesh), true);
  if (npcHits.length > 0) {
    let obj = npcHits[0].object;
    while (obj && !obj.userData.npcDef) obj = obj.parent;
    if (obj && obj.userData.npcDef) {
      const npcEntry = visibleNpcs.find(n => n.def.id === obj.userData.npcDef.id);
      if (npcEntry) {
        if (playerPos.distanceTo(npcEntry.def.pos) < reach) interactWithNPC(npcEntry);
        else {
          const dir = new THREE.Vector3().subVectors(playerPos, npcEntry.def.pos).normalize();
          playerTargetPos = npcEntry.def.pos.clone().addScaledVector(dir, 2.2);
          playerTargetPos.y = 0;
        }
        return;
      }
    }
  }

  if (groundPlane) {
    const groundHits = raycaster.intersectObject(groundPlane);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      playerTargetPos = new THREE.Vector3(pt.x, 0, pt.z);
    }
  }
}

function setupJoystick() {
  const zone = document.getElementById('joystick-zone');
  const knob = document.getElementById('joystick-knob');
  let activeId = null;
  const maxR = 36;

  function updateJoy(touch) {
    const rect = zone.getBoundingClientRect();
    let dx = touch.clientX - (rect.left + rect.width / 2);
    let dy = touch.clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    joyVec.x = dx / maxR;
    joyVec.y = dy / maxR;
  }

  zone.addEventListener('touchstart', e => {
    e.preventDefault();
    if (activeId === null && e.changedTouches.length > 0) {
      activeId = e.changedTouches[0].identifier;
      updateJoy(e.changedTouches[0]);
    }
  }, { passive: false });
  zone.addEventListener('touchmove', e => {
    e.preventDefault();
    for (const t of e.changedTouches) if (t.identifier === activeId) updateJoy(t);
  }, { passive: false });
  function endJoy(e) {
    for (const t of e.changedTouches) {
      if (t.identifier === activeId) {
        activeId = null; joyVec.x = 0; joyVec.y = 0;
        knob.style.transform = 'translate(0px, 0px)';
      }
    }
  }
  zone.addEventListener('touchend', endJoy);
  zone.addEventListener('touchcancel', endJoy);
}

/* =========================================================================
   9. MAIN ANIMATION LOOP
   ========================================================================= */
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  if (hasActiveMagic('gold')) {
    goldGenTimer += dt;
    if (goldGenTimer >= 4.0) {
      goldGenTimer = 0;
      addGold(2);
    }
  }

  let moveX = 0, moveZ = 0;
  if (keys['KeyW'] || keys['ArrowUp']) moveZ -= 1;
  if (keys['KeyS'] || keys['ArrowDown']) moveZ += 1;
  if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;
  if (Math.abs(joyVec.x) > 0.1 || Math.abs(joyVec.y) > 0.1) {
    moveX += joyVec.x;
    moveZ += joyVec.y;
  }

  const speed = hasActiveMagic('wood') ? 9.6 : 6.2;
  let isMoving = false;
  let nextX = playerPos.x;
  let nextZ = playerPos.z;

  if (Math.abs(moveX) > 0.05 || Math.abs(moveZ) > 0.05) {
    playerTargetPos = null;
    const len = Math.hypot(moveX, moveZ);
    moveX /= len; moveZ /= len;
    const sinY = Math.sin(camYaw), cosY = Math.cos(camYaw);
    const worldX = moveX * cosY + moveZ * sinY;
    const worldZ = -moveX * sinY + moveZ * cosY;
    nextX = playerPos.x + worldX * speed * dt;
    nextZ = playerPos.z + worldZ * speed * dt;
    playerYaw = Math.atan2(worldX, worldZ);
    isMoving = true;
  } else if (playerTargetPos) {
    const dx = playerTargetPos.x - playerPos.x;
    const dz = playerTargetPos.z - playerPos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.25) {
      const step = Math.min(dist, speed * dt);
      nextX = playerPos.x + (dx / dist) * step;
      nextZ = playerPos.z + (dz / dist) * step;
      playerYaw = Math.atan2(dx, dz);
      isMoving = true;
    } else {
      playerTargetPos = null;
    }
  }

  if (isMoving) {
    if (!isPointBlockedByHazard(nextX, playerPos.z, playerPos.y)) {
      playerPos.x = nextX;
    } else {
      playerTargetPos = null;
    }
    if (!isPointBlockedByHazard(playerPos.x, nextZ, playerPos.y)) {
      playerPos.z = nextZ;
    } else {
      playerTargetPos = null;
    }
  }

  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const allValidated = ls.validatedParts.length >= lv.parts.length;
  const inGateCorridor = allValidated && Math.abs(playerPos.x) < 2.5;
  playerPos.x = Math.max(-13.2, Math.min(13.2, playerPos.x));
  playerPos.z = Math.max(inGateCorridor ? -14.5 : -11.8, Math.min(12.2, playerPos.z));

  if (inGateCorridor && playerPos.z < -13.6) {
    if (state.levelIdx < LEVELS.length - 1) {
      selectLevel(state.levelIdx + 1);
      return;
    } else {
      playerPos.z = -11.2;
      showToast('You have mastered all 25 Tiers of Hanzi!');
    }
  }

  if (!isGrounded || playerVelY !== 0) {
    playerVelY -= 24.0 * dt;
    playerPos.y += playerVelY * dt;
    if (playerPos.y <= 0) {
      playerPos.y = 0;
      playerVelY = 0;
      isGrounded = true;
      airJumpsLeft = 0;
      jumpSquash = -0.22;
      SoundFX.land();
      if (hasActiveMagic('stone') && stoneShockwave) {
        stoneShockTimer = 0.65;
        stoneShockwave.position.set(playerPos.x, 0.08, playerPos.z);
        const unsolved = machines.find(m => !ls.solvedMachines.includes(m.partIdx));
        if (unsolved) {
          highlightTargetPos = unsolved.pos.clone();
          highlightTimer = 3.2;
        }
      }
    }
  }
  jumpSquash += (0 - jumpSquash) * Math.min(1, dt * 12);

  if (stoneShockwave && stoneShockTimer > 0) {
    stoneShockTimer = Math.max(0, stoneShockTimer - dt);
    const p = 1 - stoneShockTimer / 0.65;
    const sc = 1 + p * 5.2;
    stoneShockwave.scale.set(sc, sc, 1);
    stoneShockwave.material.opacity = (1 - p) * 0.7;
  } else if (stoneShockwave) {
    stoneShockwave.material.opacity = 0;
  }

  const rainActive = hasActiveMagic('rain');
  for (let i = 0; i < rainDrops.length; i++) {
    const drop = rainDrops[i];
    drop.visible = rainActive;
    if (rainActive) {
      drop.position.y -= drop.userData.speed * dt;
      if (drop.position.y < 0.2) {
        drop.position.set(playerPos.x + (Math.random() - 0.5) * 20, 10 + Math.random() * 4, playerPos.z + (Math.random() - 0.5) * 20);
      }
    }
  }

  if (isMoving && isGrounded) {
    walkBobTime += dt * 11;
    stepTimer -= dt;
    if (stepTimer <= 0) { SoundFX.step(); stepTimer = 0.34; }
  } else {
    walkBobTime = 0;
  }

  const bobY = isGrounded ? Math.abs(Math.sin(walkBobTime)) * 0.14 : 0;
  playerGroup.position.set(playerPos.x, playerPos.y + bobY, playerPos.z);

  let yawDiff = playerYaw - playerGroup.rotation.y;
  while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
  while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
  playerGroup.rotation.y += yawDiff * Math.min(1, dt * 12);

  const scaleY = 1 + jumpSquash;
  const scaleXZ = 1 - jumpSquash * 0.45;
  playerGroup.scale.set(scaleXZ, scaleY, scaleXZ);

  if (petGroup) {
    const behindX = playerPos.x - Math.sin(playerYaw) * 1.65;
    const behindZ = playerPos.z - Math.cos(playerYaw) * 1.65;
    const pdx = behindX - petPos.x;
    const pdz = behindZ - petPos.z;
    const pdist = Math.hypot(pdx, pdz);
    const petSpeedMult = hasActiveMagic('person') ? 1.2 : 0.95;
    if (pdist > 0.35) {
      const pstep = Math.min(pdist, (speed * petSpeedMult) * dt);
      petPos.x += (pdx / pdist) * pstep;
      petPos.z += (pdz / pdist) * pstep;
      petYaw = Math.atan2(pdx, pdz);
      petBobTime += dt * (hasActiveMagic('person') ? 15 : 12);
    } else {
      petBobTime = 0;
    }
    const pbob = Math.abs(Math.sin(petBobTime)) * 0.12;
    petGroup.position.set(petPos.x, pbob, petPos.z);
    let pyDiff = petYaw - petGroup.rotation.y;
    while (pyDiff > Math.PI) pyDiff -= Math.PI * 2;
    while (pyDiff < -Math.PI) pyDiff += Math.PI * 2;
    petGroup.rotation.y += pyDiff * Math.min(1, dt * 10);
  }

  const camX = playerPos.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
  const camY = playerPos.y + 1.6 + Math.sin(camPitch) * camDist;
  const camZ = playerPos.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
  camera.position.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(1, dt * 8));
  camera.lookAt(playerPos.x, playerPos.y + 1.35, playerPos.z);

  lanterns.forEach(l => {
    l.mesh.position.x = l.baseX + Math.sin(elapsed * 1.9 + l.phase) * 0.08;
  });
  quicksandRings.forEach(qr => {
    qr.rotation.z = elapsed * qr.userData.speed;
  });

  floatingRunes.forEach(r => {
    if (r.userData.collectAnim > 0) {
      r.userData.collectAnim = Math.max(0, r.userData.collectAnim - dt * 2.2);
      const t = 1 - r.userData.collectAnim;
      const bounce = Math.sin(t * Math.PI);
      r.rotation.y += dt * 14;
      r.position.y = r.userData.baseY + bounce * 1.15;
      const sc = 1 + bounce * 0.45;
      r.scale.set(sc, sc, sc);
    } else {
      r.scale.set(1, 1, 1);
      r.rotation.y = elapsed * r.userData.spinSpeed + r.userData.phase;
      r.position.y = r.userData.baseY + Math.sin(elapsed * 2.4 + r.userData.phase) * 0.22;
    }
  });

  if (walkMarkerGroup) {
    if (playerTargetPos) {
      walkMarkerGroup.visible = true;
      walkMarkerGroup.position.set(playerTargetPos.x, 0, playerTargetPos.z);
      const pulse = 1 + Math.sin(elapsed * 7.5) * 0.16;
      walkMarkerGroup.userData.ring.scale.set(pulse, pulse, 1);
      walkMarkerGroup.userData.pin.position.y = 0.82 + Math.sin(elapsed * 6.0) * 0.16;
      walkMarkerGroup.userData.pin.rotation.y = elapsed * 2.8;
    } else {
      walkMarkerGroup.visible = false;
    }
  }

  if (towerGateLeftPivot && towerGateRightPivot) {
    const targetL = allValidated ? -1.35 : 0;
    const targetR = allValidated ? 1.35 : 0;
    towerGateLeftPivot.rotation.y += (targetL - towerGateLeftPivot.rotation.y) * Math.min(1, dt * 2.2);
    towerGateRightPivot.rotation.y += (targetR - towerGateRightPivot.rotation.y) * Math.min(1, dt * 2.2);
  }

  if (highlightBeam && highlightTimer > 0) {
    highlightTimer -= dt;
    highlightBeam.position.set(highlightTargetPos.x, 3.1, highlightTargetPos.z);
    highlightBeam.material.opacity = Math.max(0, Math.min(0.32, highlightTimer * 0.12)) * (0.7 + 0.3 * Math.sin(elapsed * 6));
    highlightBeam.rotation.y = elapsed * 0.8;
  } else if (highlightBeam) {
    highlightBeam.material.opacity = 0;
  }

  const reach = (hasActiveMagic('earth') ? 5.2 : 3.8) + (hasActiveMagic('heart') ? 1.4 : 0);
  let closestTarget = null;
  let closestDist = reach;

  machines.forEach(m => {
    const dist = Math.hypot(playerPos.x - m.pos.x, playerPos.z - m.pos.z);
    if (dist < closestDist) {
      closestDist = dist;
      closestTarget = { type: 'machine', partIdx: m.partIdx, label: `Inspect ${lv.parts[m.partIdx].title} (E)` };
    }
  });

  npcs.forEach(npc => {
    if (!npc.mesh.visible) return;
    const dist = Math.hypot(playerPos.x - npc.def.pos.x, playerPos.z - npc.def.pos.z);
    if (dist < closestDist) {
      closestDist = dist;
      closestTarget = { type: 'npc', npc, label: `Talk to ${npc.def.name} (E)` };
    }
    const isActive = state.activeNpcId === npc.def.id;
    npc.mesh.userData.ring.material.opacity = (dist < 4.2 || isActive) ? (0.45 + 0.25 * Math.sin(elapsed * 4)) : 0;

    const ex = npc.mesh.userData.exclaim;
    if (ex) {
      const showEx = dist < reach && !isActive;
      ex.visible = showEx;
      if (showEx) {
        ex.position.y = 2.48 + Math.sin(elapsed * 7.5) * 0.12;
        ex.rotation.y = elapsed * 2.4;
      }
    }

    if (dist < 6.0 || isActive) {
      const lookAngle = Math.atan2(playerPos.x - npc.def.pos.x, playerPos.z - npc.def.pos.z);
      let diff = lookAngle - npc.mesh.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      npc.mesh.rotation.y += diff * Math.min(1, dt * 6);
    }

    const arm = npc.mesh.userData.armPivot;
    if (npc.mesh.userData.gestureTimer > 0) {
      npc.mesh.userData.gestureTimer -= dt;
      arm.rotation.x = -1.2 + Math.sin(elapsed * 10) * 0.35;
      arm.rotation.z = 0.35;
    } else {
      arm.rotation.x += (0 - arm.rotation.x) * Math.min(1, dt * 6);
      arm.rotation.z += (0 - arm.rotation.z) * Math.min(1, dt * 6);
    }
  });

  state.nearbyTarget = closestTarget;
  const interactBtn = document.getElementById('btn-interact');
  if (closestTarget && !state.activeNpcId && state.activeMachinePartIdx === null) {
    interactBtn.classList.remove('hidden');
    document.getElementById('btn-interact-label').textContent = closestTarget.label;
  } else {
    interactBtn.classList.add('hidden');
  }

  if (state.activeNpcId) {
    const activeNpc = npcs.find(n => n.def.id === state.activeNpcId);
    if (activeNpc && activeNpc.mesh.visible) {
      const d = Math.hypot(playerPos.x - activeNpc.def.pos.x, playerPos.z - activeNpc.def.pos.z);
      if (d > 7.5) closeDialogue();
      else updateSpeechBubblePosition(activeNpc);
    } else {
      closeDialogue();
    }
  }

  renderer.render(scene, camera);
}

function triggerNearbyInteraction() {
  if (!state.nearbyTarget) return;
  if (state.nearbyTarget.type === 'npc') interactWithNPC(state.nearbyTarget.npc);
  else if (state.nearbyTarget.type === 'machine') openMachineModal(state.nearbyTarget.partIdx);
}

function updateSpeechBubblePosition(npc) {
  const bubble = document.getElementById('speech-bubble-3d');
  const headPos = npc.def.pos.clone();
  headPos.y += 2.45;
  headPos.project(camera);
  if (headPos.z > 1) { bubble.classList.add('hidden'); return; }
  const x = (headPos.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-headPos.y * 0.5 + 0.5) * window.innerHeight;
  bubble.style.left = `${Math.max(150, Math.min(window.innerWidth - 150, x))}px`;
  bubble.style.top = `${Math.max(120, Math.min(window.innerHeight - 160, y))}px`;
  bubble.classList.remove('hidden');
}

/* =========================================================================
   10. NPC DIALOGUE & INTERACTIVE RUNE PUZZLE
   ========================================================================= */
let typewriterTimer = null;

function stopTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
}

function startTypewriter(el, fullText) {
  stopTypewriter();
  if (!el) return;
  el.textContent = '';
  let idx = 0;
  typewriterTimer = setInterval(() => {
    if (idx >= fullText.length) {
      stopTypewriter();
      return;
    }
    const ch = fullText[idx];
    el.textContent += ch;
    if (ch !== ' ' && idx % 3 === 0) {
      SoundFX.mumble();
    }
    idx++;
  }, 28);
}

function interactWithNPC(npc) {
  if (!npc.mesh.visible) return;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const def = npc.def;

  state.activeNpcId = def.id;
  npc.mesh.userData.gestureTimer = 2.6;
  highlightTargetPos = def.landmarkPos.clone();
  highlightTimer = hasActiveMagic('heart') ? 7.5 : 4.2;

  let newlyFound = 0;
  def.wordIds.forEach(wId => {
    if (!ls.discovered.includes(wId)) {
      ls.discovered.push(wId);
      newlyFound++;
    }
  });

  if (newlyFound > 0) {
    SoundFX.discover();
    showToast(`Discovered ${newlyFound} new Hanzi rune${newlyFound > 1 ? 's' : ''}!`);
    saveState();
    updateHUD();
  } else {
    SoundFX.click();
  }

  renderActiveDialogue(true);
}

function renderGlyphChipHTML(lv, wordId, compact = false) {
  const ls = getLevelState(lv.num);
  const word = getAllLevelWords(lv).find(w => w.id === wordId);
  if (!word) return '';
  const validated = isWordValidated(lv, wordId);
  const note = ls.notes[wordId];
  const mag = getWordMagic(word);

  let topLabel = `<span class="font-rune text-[10px] font-bold px-1.5 rounded-full" style="background:${mag.color}25;color:${mag.color}">${mag.glyphRadical}</span>`;
  if (validated) {
    topLabel = `<span class="text-[10px] font-bold uppercase tracking-wider text-[#2a7b76]">${word.meaning}</span>`;
  } else if (note) {
    topLabel = `<span class="text-[10px] italic font-semibold text-[#b86b14]">${escapeHTML(note)}</span>`;
  }

  return `
    <button onclick="openNoteModal('${wordId}')"
      class="cel-btn ${compact ? 'px-2 py-1' : 'px-3 py-1.5'} rounded-xl flex flex-col items-center justify-center ${
        validated ? 'bg-[#f6d57a]/55 border-[#d49b27]' : 'bg-white'
      }">
      ${topLabel}
      <span class="font-rune ${compact ? 'text-lg' : 'text-xl sm:text-2xl'} font-bold text-[#1b1714]">${word.glyph}</span>
      ${validated && !compact ? `<span class="text-[10px] text-[#5c4d3e] italic">${word.roman}</span>` : ''}
    </button>
  `;
}

function renderActiveDialogue(animateText = false) {
  if (!state.activeNpcId) return;
  const npc = npcs.find(n => n.def.id === state.activeNpcId);
  if (!npc || !npc.mesh.visible) return;
  const lv = getLevel();
  const def = npc.def;

  document.getElementById('bubble-speaker').textContent = def.name;
  document.getElementById('bubble-glyphs').innerHTML = def.wordIds.map(id => renderGlyphChipHTML(lv, id, true)).join('');
  updateSpeechBubblePosition(npc);

  document.getElementById('dlg-speaker').textContent = def.name;
  const gestureEl = document.getElementById('dlg-gesture-text');
  if (animateText) {
    startTypewriter(gestureEl, def.gestureCaption);
  } else {
    stopTypewriter();
    gestureEl.textContent = def.gestureCaption;
  }
  document.getElementById('dlg-glyphs').innerHTML = def.wordIds.map(id => renderGlyphChipHTML(lv, id, false)).join('');
  document.getElementById('dialogue-bar').classList.remove('hidden');
}

function closeDialogue() {
  stopTypewriter();
  state.activeNpcId = null;
  highlightTimer = 0;
  document.getElementById('dialogue-bar').classList.add('hidden');
  document.getElementById('speech-bubble-3d').classList.add('hidden');
}

function replayActiveNpcVoice() {
  if (!state.activeNpcId) return;
  const npc = npcs.find(n => n.def.id === state.activeNpcId);
  if (!npc) return;
  const allW = getAllLevelWords();
  speakChinese(npc.def.wordIds.map(id => allW.find(w => w.id === id)?.glyph || '').join(' '));
}

let machineStep = 0;
let machineOrder = [];

function openMachineModal(partIdx) {
  closeDialogue();
  const lv = getLevel();
  const part = lv.parts[partIdx];
  if (!part) return;
  SoundFX.click();
  state.activeMachinePartIdx = partIdx;
  machineStep = 0;
  machineOrder = [...part.words].sort(() => Math.random() - 0.5);
  const modal = document.getElementById('machine-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderMachineModal();
}

function closeMachineModal() {
  state.activeMachinePartIdx = null;
  const modal = document.getElementById('machine-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderMachineModal() {
  if (state.activeMachinePartIdx === null) return;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const part = lv.parts[state.activeMachinePartIdx];
  const solved = ls.solvedMachines.includes(state.activeMachinePartIdx);

  document.getElementById('machine-subtitle').textContent = `Lv. ${lv.num} • ${lv.title}`;
  document.getElementById('machine-title').textContent = part.title;
  document.getElementById('machine-desc').textContent = part.desc;
  document.getElementById('machine-feedback').textContent = solved
    ? 'Runes aligned! Open your Journal (J) to stamp the Imperial Seal.'
    : '';

  document.getElementById('machine-progress').innerHTML = part.words.map((w, i) => {
    const done = solved || i < machineStep;
    const active = !solved && i === machineStep;
    return `
      <div class="p-2 rounded-xl border-2 text-center ${
        done ? 'border-[#4fd1c5] bg-[#4fd1c5]/15' : active ? 'border-[#f6d57a] bg-[#f6d57a]/15' : 'border-[#4a3d33] bg-[#1a1512]/60'
      }">
        <div class="mb-1">${renderConceptSVG(w)}</div>
        <div class="font-rune text-sm font-bold ${done ? 'text-[#4fd1c5]' : 'text-[#d6c7b2]'}">${done ? w.glyph : (active ? 'NEXT' : '...')}</div>
      </div>
    `;
  }).join('');

  document.getElementById('machine-buttons').innerHTML = machineOrder.map(w => {
    const mag = getWordMagic(w);
    const idxInPart = part.words.findIndex(x => x.id === w.id);
    const pressed = solved || idxInPart < machineStep;
    return `
      <button onclick="pressMachineButton('${w.id}')" ${pressed ? 'disabled' : ''}
        class="rune-stone px-4 py-2.5 rounded-xl flex flex-col items-center ${pressed ? 'opacity-40' : ''}">
        <span class="font-rune text-[11px] font-bold px-2 rounded-full mb-0.5" style="background:${mag.color}33;color:${mag.color}">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6efe2]">${w.glyph}</span>
      </button>
    `;
  }).join('');
}

window.pressMachineButton = function(wordId) {
  if (state.activeMachinePartIdx === null) return;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const part = lv.parts[state.activeMachinePartIdx];
  const expected = part.words[machineStep];
  if (!expected) return;

  if (!ls.discovered.includes(wordId)) {
    ls.discovered.push(wordId);
    saveState();
    updateHUD();
  }

  if (wordId === expected.id) {
    SoundFX.slot();
    speakChinese(expected.glyph);
    machineStep++;
    if (machineStep >= part.words.length) {
      const alreadySolved = ls.solvedMachines.includes(state.activeMachinePartIdx);
      if (!alreadySolved) {
        ls.solvedMachines.push(state.activeMachinePartIdx);
        const reward = hasActiveMagic('gold') ? 30 : 15;
        addGold(reward);
        SoundFX.coin();
        showToast(`${part.title} aligned! +${reward} Gold!`);
      } else {
        showToast(`${part.title} aligned!`);
      }
      part.words.forEach(w => { if (!ls.discovered.includes(w.id)) ls.discovered.push(w.id); });
      saveState();
      SoundFX.validate();
      const mObj = machines.find(m => m.partIdx === state.activeMachinePartIdx);
      if (mObj && mObj.runes) {
        mObj.runes.forEach(r => {
          const w = r.userData.word;
          const fresh = create3DFloatingRune(w.glyph, '#4fd1c5', true);
          r.children.forEach((child, ci) => {
            child.material = fresh.children[ci].material;
          });
        });
      }
      updateHUD();
    }
    renderMachineModal();
  } else {
    SoundFX.error();
    document.getElementById('machine-feedback').textContent = 'Not that label — match the highlighted clue in order!';
  }
};

/* =========================================================================
   11. RUNE INSPECTION & PROVISIONAL NOTE MODAL
   ========================================================================= */
let activeNoteWordId = null;

window.openNoteModal = function(wordId) {
  SoundFX.click();
  activeNoteWordId = wordId;
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const word = getAllLevelWords(lv).find(w => w.id === wordId);
  if (!word) return;
  const validated = isWordValidated(lv, wordId);
  const mag = getWordMagic(word);

  document.getElementById('note-modal-glyph').textContent = word.glyph;
  const magicEl = document.getElementById('note-modal-magic');
  magicEl.style.borderColor = mag.color;
  magicEl.style.color = mag.color;
  magicEl.style.backgroundColor = mag.color + '1a';
  magicEl.textContent = mag.glyphRadical;

  const phoneticBox = document.getElementById('note-phonetic-box');
  phoneticBox.classList.add('hidden');
  phoneticBox.textContent = `Pinyin: ${word.roman}`;

  const inputSec = document.getElementById('note-input-section');
  const valSec = document.getElementById('note-validated-section');
  const statusEl = document.getElementById('note-modal-status');

  if (validated) {
    inputSec.classList.add('hidden');
    valSec.classList.remove('hidden');
    statusEl.textContent = 'Sealed in Codex';
    statusEl.className = 'text-xs font-bold text-[#2a7b76]';
    document.getElementById('note-validated-meaning').textContent = word.meaning;
    document.getElementById('note-validated-roman').textContent = `Pinyin: ${word.roman}`;
  } else {
    inputSec.classList.remove('hidden');
    valSec.classList.add('hidden');
    statusEl.textContent = 'Undeciphered Rune';
    statusEl.className = 'text-xs font-semibold text-[#b86b14]';
    const input = document.getElementById('note-input');
    input.value = ls.notes[wordId] || '';
    setTimeout(() => input.focus(), 50);
  }

  const modal = document.getElementById('note-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

function closeNoteModal() {
  const modal = document.getElementById('note-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  activeNoteWordId = null;
}

/* =========================================================================
   12. LEATHER-BOUND JOURNAL (CODEX, FLOATING WORLD RUNES & 5-SLOT EQUIPMENT)
   ========================================================================= */
function openJournal() {
  SoundFX.click();
  state.selectedTrayWordId = null;
  const lv = getLevel();
  if (state.journalPartIdx >= lv.parts.length) state.journalPartIdx = 0;
  document.getElementById('journal-feedback').textContent = '';
  const modal = document.getElementById('journal-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderJournal();
}

function closeJournal() {
  SoundFX.click();
  const modal = document.getElementById('journal-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function spawnJournalSparks() {
  const layer = document.getElementById('journal-spark-layer');
  if (!layer) return;
  layer.innerHTML = '';
  for (let i = 0; i < 24; i++) {
    const dot = document.createElement('div');
    dot.className = 'spark-dot';
    const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.25;
    const dist = 50 + Math.random() * 110;
    dot.style.left = '82%';
    dot.style.top = '18%';
    dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    layer.appendChild(dot);
  }
  setTimeout(() => { layer.innerHTML = ''; }, 950);
}

function getAllCollectedWords() {
  const result = [];
  const seen = new Set();
  LEVELS.forEach(lv => {
    const ls = state.levels[lv.num];
    if (!ls) return;
    const allW = getAllLevelWords(lv);
    ls.discovered.forEach(wId => {
      if (seen.has(wId)) return;
      const w = allW.find(x => x.id === wId);
      if (w) {
        seen.add(wId);
        result.push({ word: w, level: lv, validated: isWordValidated(lv, wId) });
      }
    });
  });
  return result;
}

window.switchJournalMode = function(mode) {
  SoundFX.click();
  state.journalMode = mode;
  renderJournal();
};

window.toggleEquipRune = function(wordId) {
  const idx = state.equippedRunes.indexOf(wordId);
  if (idx !== -1) {
    state.equippedRunes.splice(idx, 1);
    SoundFX.click();
  } else {
    if (state.equippedRunes.length >= 5) {
      SoundFX.error();
      showToast('All 5 equipment slots are full! Tap an equipped rune to unequip it first.');
      return;
    }
    state.equippedRunes.push(wordId);
    SoundFX.equip();
  }
  saveState();
  renderJournal();
};

function renderJournalWorldRunes() {
  const collected = getAllCollectedWords();
  document.getElementById('world-runes-count').textContent = `${collected.length} Collected`;
  const grid = document.getElementById('journal-world-runes-grid');

  if (collected.length === 0) {
    grid.innerHTML = `<span class="text-xs text-[#7a6855] italic">Explore the Tower and click floating 3D runes to fill your Codex.</span>`;
    return;
  }

  grid.innerHTML = collected.map(({ word, validated }, i) => {
    const mag = getWordMagic(word);
    const dur = (2.6 + (i % 5) * 0.35).toFixed(2);
    const delay = (-(i % 7) * 0.4).toFixed(2);
    return `
      <button onclick="speakChinese('${word.glyph}'); SoundFX.click();"
        style="--float-dur:${dur}s; --float-delay:${delay}s; border-color:${mag.color};"
        class="floating-rune-chip rune-stone px-3.5 py-2 rounded-2xl flex flex-col items-center min-w-[68px]">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold leading-tight text-[#f6d57a]">${word.glyph}</span>
        ${validated ? `<span class="text-[9px] text-[#4fd1c5] font-semibold mt-0.5">${word.meaning}</span>` : ''}
      </button>
    `;
  }).join('');
}

function renderJournalEquipment() {
  const collected = getAllCollectedWords();
  const byId = new Map(collected.map(item => [item.word.id, item]));

  const slotsEl = document.getElementById('journal-equip-slots');
  slotsEl.innerHTML = [0, 1, 2, 3, 4].map(slotIdx => {
    const wId = state.equippedRunes[slotIdx];
    const entry = wId ? byId.get(wId) : null;
    if (!entry) {
      return `
        <div class="equip-slot rounded-xl min-h-[82px] flex flex-col items-center justify-center p-2 text-center">
          <span class="text-[10px] font-display font-bold text-[#8f7f6d]">SLOT ${slotIdx + 1}</span>
        </div>
      `;
    }
    const { word } = entry;
    const mag = getWordMagic(word);
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        style="--float-dur:3.0s; --float-delay:-${slotIdx * 0.45}s; border-color:${mag.color};"
        class="equip-slot filled floating-rune-chip rune-stone rounded-xl min-h-[82px] flex flex-col items-center justify-center p-2">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6d57a]">${word.glyph}</span>
      </button>
    `;
  }).join('');

  const poolEl = document.getElementById('journal-equip-pool');
  const available = collected.filter(c => !state.equippedRunes.includes(c.word.id));
  if (available.length === 0) {
    poolEl.innerHTML = `<span class="text-xs text-[#7a6855] italic">Collect more runes across the Tower to equip them here.</span>`;
    return;
  }

  poolEl.innerHTML = available.map(({ word }, i) => {
    const mag = getWordMagic(word);
    const dur = (2.7 + (i % 4) * 0.35).toFixed(2);
    const delay = (-(i % 6) * 0.35).toFixed(2);
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        style="--float-dur:${dur}s; --float-delay:${delay}s; border-color:${mag.color};"
        class="floating-rune-chip rune-stone px-3 py-1.5 rounded-xl flex flex-col items-center min-w-[60px]">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6efe2]">${word.glyph}</span>
      </button>
    `;
  }).join('');
}

function renderJournal(flashValidated = false) {
  const mode = state.journalMode || 'codex';
  const tabCodex = document.getElementById('tab-journal-codex');
  const tabRunes = document.getElementById('tab-journal-runes');
  const tabEquip = document.getElementById('tab-journal-equip');
  tabEquip.textContent = `Equipment (${state.equippedRunes.length}/5)`;

  [
    [tabCodex, mode === 'codex'],
    [tabRunes, mode === 'runes'],
    [tabEquip, mode === 'equip']
  ].forEach(([btn, active]) => {
    btn.className = `cel-btn px-2.5 py-1 rounded-lg text-[11px] font-bold ${
      active ? 'bg-[#f6d57a] text-[#1b1714]' : 'bg-[#2c2520] text-[#f6efe2]'
    }`;
  });

  document.getElementById('journal-view-codex').classList.toggle('hidden', mode !== 'codex');
  document.getElementById('journal-view-runes').classList.toggle('hidden', mode !== 'runes');
  document.getElementById('journal-view-runes').classList.toggle('flex', mode === 'runes');
  document.getElementById('journal-view-equip').classList.toggle('hidden', mode !== 'equip');
  document.getElementById('journal-view-equip').classList.toggle('flex', mode === 'equip');

  if (mode === 'runes') {
    document.getElementById('journal-tier-sub').textContent = 'Every Hanzi rune you have discovered across all 25 tiers — tap any floating rune to hear it.';
    renderJournalWorldRunes();
    return;
  }
  if (mode === 'equip') {
    document.getElementById('journal-tier-sub').textContent = 'Choose up to 5 floating runes from your collection to equip.';
    renderJournalEquipment();
    return;
  }

  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = Math.min(state.journalPartIdx, lv.parts.length - 1);
  const part = lv.parts[partIdx];
  const isSealed = ls.validatedParts.includes(partIdx);

  document.getElementById('journal-tier-sub').textContent = `Lv. ${lv.num} • ${lv.title} (${lv.subtitle})`;

  document.getElementById('journal-page-tabs').innerHTML = lv.parts.map((p, idx) => {
    const active = idx === partIdx;
    const sealed = ls.validatedParts.includes(idx);
    return `
      <button onclick="switchJournalPart(${idx})"
        class="cel-btn px-3 py-1 rounded-lg text-xs font-bold ${active ? 'bg-[#f6d57a] text-[#1b1714]' : 'bg-[#f6efe2] text-[#5c4328]'}">
        Page ${idx + 1} ${sealed ? '✓' : ''}
      </button>
    `;
  }).join('');

  const partSlots = ls.slots[partIdx] || {};
  const allWords = getAllLevelWords(lv);

  document.getElementById('journal-cards-grid').innerHTML = part.words.map((targetWord, slotIdx) => {
    const assignedWordId = isSealed ? targetWord.id : partSlots[slotIdx];
    const assignedWord = assignedWordId ? allWords.find(w => w.id === assignedWordId) : null;
    return `
      <div onclick="handleJournalCardClick(${slotIdx})"
        class="cel-card rounded-xl p-2.5 flex flex-col items-center justify-between text-center cursor-pointer transition ${
          isSealed ? 'bg-[#f6d57a]/35 border-[#d49b27]' : state.selectedTrayWordId ? 'hover:bg-[#f6d57a]/25 border-[#2a7b76]' : 'bg-white'
        } ${flashValidated ? 'validated-flash' : ''}">
        <div class="mb-1.5">${renderConceptSVG(targetWord)}</div>
        <div class="text-[11px] font-bold text-[#5c4328] mb-1.5">${targetWord.meaning}</div>
        <div class="w-full min-h-[52px] rounded-lg border-2 ${
          assignedWord ? (isSealed ? 'border-[#d49b27] bg-[#f6efe2]' : 'border-[#1b1714] bg-[#2a211b]') : 'border-dashed border-[#b5a48e] bg-[#f6efe2]/70'
        } flex flex-col items-center justify-center p-1">
          ${assignedWord
            ? `<span class="font-rune text-2xl font-bold ${isSealed ? 'text-[#1b1714]' : 'text-[#f6d57a]'}">${assignedWord.glyph}</span>
               ${isSealed ? `<span class="text-[10px] italic text-[#2a7b76] font-semibold">${assignedWord.roman}</span>` : ''}`
            : `<span class="text-[10px] text-[#8f7f6d] font-medium">Tap to place</span>`}
        </div>
      </div>
    `;
  }).join('');

  const sealEl = document.getElementById('journal-wax-seal');
  if (isSealed) {
    sealEl.classList.remove('hidden');
    if (flashValidated) {
      sealEl.classList.remove('animate-seal');
      void sealEl.offsetWidth;
      sealEl.classList.add('animate-seal');
      spawnJournalSparks();
    }
  } else {
    sealEl.classList.add('hidden');
  }

  const valBtn = document.getElementById('btn-validate-page');
  const filledCount = Object.keys(partSlots).length;
  if (isSealed) {
    valBtn.disabled = true;
    valBtn.innerHTML = `<span>PAGE SEALED (証)</span>`;
  } else {
    valBtn.disabled = filledCount < part.words.length;
    valBtn.innerHTML = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>STAMP IMPERIAL SEAL (${filledCount}/${part.words.length})</span>`;
  }

  const slottedIds = new Set(Object.values(partSlots));
  const trayIds = ls.discovered.filter(id => !isWordValidated(lv, id) && !slottedIds.has(id));
  const tray = document.getElementById('journal-tray');
  if (trayIds.length === 0) {
    tray.innerHTML = `<span class="text-xs text-[#7a6855] italic">Click floating 3D runes or talk to NPCs to collect runes for this tier.</span>`;
  } else {
    tray.innerHTML = trayIds.map(id => {
      const w = allWords.find(x => x.id === id);
      if (!w) return '';
      const note = ls.notes[id];
      const sel = state.selectedTrayWordId === id;
      const mag = getWordMagic(w);
      return `
        <button onclick="selectTrayWord('${id}')"
          class="rune-stone ${sel ? 'selected-rune' : ''} px-3 py-1.5 rounded-xl flex flex-col items-center">
          <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
          ${note ? `<span class="text-[10px] italic text-[#f6d57a]/85">${escapeHTML(note)}</span>` : ''}
          <span class="font-rune text-2xl font-bold leading-tight">${w.glyph}</span>
        </button>
      `;
    }).join('');
  }
}

window.switchJournalPart = function(idx) {
  SoundFX.click();
  state.journalPartIdx = idx;
  state.selectedTrayWordId = null;
  document.getElementById('journal-feedback').textContent = '';
  renderJournal();
};

window.selectTrayWord = function(wordId) {
  SoundFX.click();
  state.selectedTrayWordId = state.selectedTrayWordId === wordId ? null : wordId;
  renderJournal();
};

window.handleJournalCardClick = function(slotIdx) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx)) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  if (state.selectedTrayWordId) {
    ls.slots[partIdx][slotIdx] = state.selectedTrayWordId;
    state.selectedTrayWordId = null;
    SoundFX.slot();
    saveState();
    renderJournal();
  } else if (ls.slots[partIdx][slotIdx]) {
    delete ls.slots[partIdx][slotIdx];
    SoundFX.click();
    saveState();
    renderJournal();
  }
};

/* =========================================================================
   13. TOWER BAZAAR (GOLD SHOP FOR 3D PETS & OUTFITS)
   ========================================================================= */
function openShopModal() {
  SoundFX.click();
  renderShopModal();
  const modal = document.getElementById('shop-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeShopModal() {
  const modal = document.getElementById('shop-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function getShopPrice(basePrice) {
  return hasActiveMagic('person') ? Math.round(basePrice * 0.8) : basePrice;
}

function renderShopModal() {
  document.getElementById('shop-gold-balance').textContent = state.gold;

  document.getElementById('shop-pets-grid').innerHTML = SHOP_PETS.map(pet => {
    const owned = state.ownedPets.includes(pet.id);
    const equipped = state.equippedPet === pet.id;
    const price = getShopPrice(pet.price);
    return `
      <div class="cel-card rounded-xl p-3 flex items-center justify-between gap-2 ${equipped ? 'bg-[#f6d57a]/40 border-[#d49b27]' : 'bg-white'}">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-rune font-bold text-xl text-[#1b1714]" style="background-color:${pet.swatch}">
            ${pet.glyph}
          </div>
          <div>
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714]">${pet.name}</div>
            <div class="text-[11px] font-semibold text-[#7a6855]">${owned ? (equipped ? 'Following you' : 'Owned') : `${price} Gold`}</div>
          </div>
        </div>
        <button onclick="buyOrEquipPet('${pet.id}')"
          class="cel-btn px-3 py-1.5 rounded-lg text-xs font-bold ${
            equipped ? 'bg-[#2a7b76] text-[#f6efe2]' : owned ? 'bg-[#e8dcc6] text-[#1b1714]' : 'bg-[#e6b32e] text-[#1b1714]'
          }">
          ${equipped ? 'Unequip' : owned ? 'Summon' : 'Buy'}
        </button>
      </div>
    `;
  }).join('');

  document.getElementById('shop-outfits-grid').innerHTML = SHOP_OUTFITS.map(outfit => {
    const owned = state.ownedOutfits.includes(outfit.id);
    const equipped = state.equippedOutfit === outfit.id;
    const price = getShopPrice(outfit.price);
    return `
      <div class="cel-card rounded-xl p-3 flex items-center justify-between gap-2 ${equipped ? 'bg-[#f6d57a]/40 border-[#d49b27]' : 'bg-white'}">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-lg border-2 border-[#1b1714]" style="background-color:${outfit.swatch}"></div>
          <div>
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714]">${outfit.name}</div>
            <div class="text-[11px] font-semibold text-[#7a6855]">${owned ? (equipped ? 'Wearing' : 'Owned') : `${price} Gold`}</div>
          </div>
        </div>
        <button onclick="buyOrEquipOutfit('${outfit.id}')" ${equipped ? 'disabled' : ''}
          class="cel-btn px-3 py-1.5 rounded-lg text-xs font-bold ${
            equipped ? 'bg-[#2a7b76] text-[#f6efe2]' : owned ? 'bg-[#e8dcc6] text-[#1b1714]' : 'bg-[#e6b32e] text-[#1b1714]'
          }">
          ${equipped ? 'Equipped' : owned ? 'Wear' : 'Buy'}
        </button>
      </div>
    `;
  }).join('');
}

window.buyOrEquipPet = function(petId) {
  const pet = SHOP_PETS.find(p => p.id === petId);
  if (!pet) return;
  if (state.ownedPets.includes(petId)) {
    SoundFX.click();
    state.equippedPet = state.equippedPet === petId ? null : petId;
  } else {
    const price = getShopPrice(pet.price);
    if (state.gold < price) {
      SoundFX.error();
      showToast(`Need ${price} Gold to adopt ${pet.name}.`);
      return;
    }
    state.gold -= price;
    state.ownedPets.push(petId);
    state.equippedPet = petId;
    SoundFX.validate();
    showToast(`${pet.name} now walks behind you!`);
  }
  saveState();
  syncPlayerPet();
  updateGoldHUD();
  renderShopModal();
};

window.buyOrEquipOutfit = function(outfitId) {
  const outfit = SHOP_OUTFITS.find(o => o.id === outfitId);
  if (!outfit) return;
  if (state.ownedOutfits.includes(outfitId)) {
    SoundFX.click();
    state.equippedOutfit = outfitId;
  } else {
    const price = getShopPrice(outfit.price);
    if (state.gold < price) {
      SoundFX.error();
      showToast(`Need ${price} Gold for ${outfit.name}.`);
      return;
    }
    state.gold -= price;
    state.ownedOutfits.push(outfitId);
    state.equippedOutfit = outfitId;
    SoundFX.validate();
    showToast(`Equipped ${outfit.name}!`);
  }
  saveState();
  applyPlayerOutfit();
  updateGoldHUD();
  renderShopModal();
};

/* =========================================================================
   14. 25-TIER TOWER MAP & HUD
   ========================================================================= */
function openMapModal() {
  SoundFX.click();
  const list = document.getElementById('tower-map-list');
  list.innerHTML = LEVELS.map((lv, idx) => {
    const ls = getLevelState(lv.num);
    const sealedCount = ls.validatedParts.length;
    const totalParts = lv.parts.length;
    const active = idx === state.levelIdx;
    const hexColor = '#' + lv.palette.wall.toString(16).padStart(6, '0');
    return `
      <button onclick="selectLevel(${idx})"
        class="cel-btn text-left p-3 rounded-xl flex items-center justify-between gap-2.5 ${
          active ? 'bg-[#f6d57a]/50 border-[#d49b27]' : 'bg-white hover:bg-[#f8f2e4]'
        }">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-display font-bold text-sm text-[#f6efe2] shrink-0" style="background-color:${hexColor}">
            ${lv.num}
          </div>
          <div class="min-w-0">
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714] truncate">${lv.title}</div>
            <div class="font-rune text-xs text-[#5c4d3e] truncate">${lv.subtitle}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-[11px] font-bold ${sealedCount === totalParts ? 'text-[#2a7b76]' : 'text-[#b86b14]'}">${sealedCount}/${totalParts} Sealed</div>
        </div>
      </button>
    `;
  }).join('');

  const modal = document.getElementById('map-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeMapModal() {
  const modal = document.getElementById('map-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

window.selectLevel = function(idx) {
  SoundFX.click();
  state.levelIdx = idx;
  state.journalPartIdx = 0;
  saveState();
  closeMapModal();
  buildFloor3D(getLevel());
  updateHUD();
  showToast(`Arrived at Lv. ${LEVELS[idx].num}: ${LEVELS[idx].title}`);
};

function updateHUD() {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  document.getElementById('hud-floor-label').textContent = `Lv. ${lv.num} • ${lv.title} (${lv.subtitle})`;
  document.getElementById('hud-progress').textContent = `${ls.validatedParts.length} / ${lv.parts.length}`;

  const badge = document.getElementById('journal-badge');
  const unsealedSolved = ls.solvedMachines.some(pi => !ls.validatedParts.includes(pi));
  badge.classList.toggle('hidden', !unsealedSolved);
  updateGoldHUD();
  renderMagicBar();
  updatePlayerAura();
  updateSpiritVisibility();
}

/* =========================================================================
   15. UTILITIES & UI EVENT BINDING
   ========================================================================= */
let toastTimer = null;
function showToast(msg) {
  const box = document.getElementById('toast-box');
  document.getElementById('toast-message').textContent = msg;
  box.classList.remove('opacity-0', '-translate-y-2');
  box.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add('opacity-0', '-translate-y-2');
    box.classList.remove('opacity-100', 'translate-y-0');
  }, 2800);
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function bindUIEvents() {
  document.getElementById('btn-open-map').addEventListener('click', openMapModal);
  document.getElementById('btn-close-map').addEventListener('click', closeMapModal);
  document.getElementById('btn-open-shop').addEventListener('click', openShopModal);
  document.getElementById('btn-close-shop').addEventListener('click', closeShopModal);
  document.getElementById('btn-open-journal').addEventListener('click', openJournal);
  document.getElementById('btn-close-journal').addEventListener('click', closeJournal);
  document.getElementById('btn-close-machine').addEventListener('click', closeMachineModal);

  document.getElementById('btn-toggle-audio').addEventListener('click', () => {
    const muted = SoundFX.toggleMute();
    document.getElementById('icon-audio-on').classList.toggle('hidden', muted);
    document.getElementById('icon-audio-off').classList.toggle('hidden', !muted);
    if (!muted) SoundFX.click();
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.getElementById('btn-interact').addEventListener('click', triggerNearbyInteraction);
  document.getElementById('btn-dlg-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
  document.getElementById('btn-bubble-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
  document.getElementById('btn-dlg-speak').addEventListener('click', replayActiveNpcVoice);
  document.getElementById('btn-bubble-speak').addEventListener('click', replayActiveNpcVoice);
  document.getElementById('btn-dlg-open-machine').addEventListener('click', () => {
    const npc = npcs.find(n => n.def.id === state.activeNpcId);
    if (npc) openMachineModal(npc.def.partIdx);
  });

  document.getElementById('btn-close-note').addEventListener('click', closeNoteModal);
  document.getElementById('btn-note-speak').addEventListener('click', () => {
    const word = getAllLevelWords().find(w => w.id === activeNoteWordId);
    if (word) speakChinese(word.glyph);
  });
  document.getElementById('btn-note-phonetic').addEventListener('click', () => {
    SoundFX.click();
    document.getElementById('note-phonetic-box').classList.toggle('hidden');
  });
  document.getElementById('btn-save-note').addEventListener('click', () => {
    if (!activeNoteWordId) return;
    const val = document.getElementById('note-input').value.trim();
    const ls = getLevelState();
    if (val) ls.notes[activeNoteWordId] = val;
    else delete ls.notes[activeNoteWordId];
    SoundFX.slot();
    saveState();
    closeNoteModal();
    renderActiveDialogue();
  });
  document.getElementById('btn-clear-note').addEventListener('click', () => {
    if (!activeNoteWordId) return;
    delete getLevelState().notes[activeNoteWordId];
    SoundFX.click();
    saveState();
    closeNoteModal();
    renderActiveDialogue();
  });
  document.getElementById('note-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btn-save-note').click();
  });

  document.getElementById('btn-validate-page').addEventListener('click', () => {
    const lv = getLevel();
    const ls = getLevelState(lv.num);
    const partIdx = state.journalPartIdx;
    const part = lv.parts[partIdx];
    const partSlots = ls.slots[partIdx] || {};

    let wrong = 0;
    part.words.forEach((w, idx) => { if (partSlots[idx] !== w.id) wrong++; });

    const fb = document.getElementById('journal-feedback');
    if (wrong === 0) {
      SoundFX.validate();
      ls.validatedParts.push(partIdx);
      const goldReward = hasActiveMagic('gold') ? 100 : 50;
      addGold(goldReward);
      saveState();
      fb.textContent = `Imperial Seal Stamped! +${goldReward} Gold!`;
      fb.className = 'text-xs sm:text-sm font-bold text-[#2a7b76]';
      renderJournal(true);
      updateHUD();
      renderActiveDialogue();
      if (ls.validatedParts.length >= lv.parts.length) {
        SoundFX.gateOpen();
        showToast('All pages sealed! The North Pagoda Gate opens — walk through to ascend!');
      }
    } else {
      SoundFX.error();
      fb.textContent = `${wrong} rune${wrong > 1 ? 's' : ''} seem misplaced...`;
      fb.className = 'text-xs sm:text-sm font-bold text-[#c85a3b]';
      const grid = document.getElementById('journal-cards-grid');
      grid.classList.remove('shake-error');
      void grid.offsetWidth;
      grid.classList.add('shake-error');
    }
  });

  document.getElementById('btn-reset-floor').addEventListener('click', () => {
    const lv = getLevel();
    state.levels[lv.num] = createEmptyLevelState();
    saveState();
    closeMapModal();
    buildFloor3D(lv);
    updateHUD();
    showToast(`Reset progress for Lv. ${lv.num}: ${lv.title}.`);
  });
}

window.onload = function() {
  loadState();
  initThree();
  bindUIEvents();
  updateHUD();
  animate();
};