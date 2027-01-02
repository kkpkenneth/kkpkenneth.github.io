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
  nearbyTarget: null,
  disabledMagics: {},
  gold: 0,
  ownedPets: [],
  equippedPet: null,
  ownedOutfits: ['jade'],
  equippedOutfit: 'jade',
  equippedRunes: [],
  seenIntroPopup: false,
  seenRadicalPopup: false,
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
      state.seenIntroPopup = Boolean(parsed.seenIntroPopup);
      state.seenRadicalPopup = Boolean(parsed.seenRadicalPopup);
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
      equippedRunes: state.equippedRunes,
      seenIntroPopup: state.seenIntroPopup,
      seenRadicalPopup: state.seenRadicalPopup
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
   7. THREE.JS 3D WORLD ENGINE (MAGE PLAYER, CLASS NPCS, STAIRS & RUNES)
   ========================================================================= */
let scene, camera, renderer, clock;
let worldGroup = null;
let playerGroup = null;
let playerCloakMesh = null;
let playerCapeMesh = null;
let playerHatConeMesh = null;
let playerHatBrimMesh = null;
let playerNeckOrnaments = null;
let playerLimbs = null;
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
let walkBlend = 0;
let stepTimer = 0;
let goldGenTimer = 0;
let stoneShockwave = null;
let stoneShockTimer = 0;
let isTransitioning = false;

let camYaw = 0;
let camPitch = 0.60;
let camDist = 16.0;
let isDraggingCam = false;
let dragMoved = false;
let prevPointer = { x: 0, y: 0 };

let npcs = [];
let machines = [];
let floatingRunes = [];
let flyingRunes = [];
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
  if (isTransitioning) return;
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

  const outfitMat = new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf5c29b, roughness: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const capeMat = new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.7 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0xc084fc,
    emissiveIntensity: 0.75,
    roughness: 0.2,
    metalness: 0.4
  });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.42), outfitMat);
  torso.position.y = 1.05;
  torso.castShadow = true;
  playerGroup.add(torso);

  playerCloakMesh = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.72, 10), outfitMat);
  playerCloakMesh.position.y = 1.04;
  playerCloakMesh.castShadow = true;
  playerGroup.add(playerCloakMesh);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), skinMat);
  head.position.y = 1.72;
  head.castShadow = true;
  playerGroup.add(head);

  playerHatBrimMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x581c87 }));
  playerHatBrimMesh.position.y = 1.98;
  playerHatConeMesh = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 10), new THREE.MeshStandardMaterial({ color: 0x7e22ce }));
  playerHatConeMesh.position.y = 2.3;
  playerHatConeMesh.castShadow = true;
  playerGroup.add(playerHatBrimMesh, playerHatConeMesh);

  playerCapeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.06), capeMat);
  playerCapeMesh.position.set(0, 0.92, -0.26);
  playerCapeMesh.rotation.x = 0.14;
  playerCapeMesh.castShadow = true;
  playerGroup.add(playerCapeMesh);

  playerNeckOrnaments = new THREE.Group();
  playerNeckOrnaments.position.y = 1.48;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), glowMat);
    diamond.scale.set(0.75, 1.35, 0.75);
    diamond.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
    playerNeckOrnaments.add(diamond);
  }
  playerGroup.add(playerNeckOrnaments);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.18, 0.66, 0);
  const llMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.66, 0.26), darkMat);
  llMesh.position.y = -0.33;
  llMesh.castShadow = true;
  leftLeg.add(llMesh);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.18, 0.66, 0);
  const rlMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.66, 0.26), darkMat);
  rlMesh.position.y = -0.33;
  rlMesh.castShadow = true;
  rightLeg.add(rlMesh);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.46, 1.35, 0);
  const laMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.64, 0.22), outfitMat);
  laMesh.position.y = -0.26;
  laMesh.castShadow = true;
  leftArm.add(laMesh);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.46, 1.35, 0);
  const raMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.64, 0.22), outfitMat);
  raMesh.position.y = -0.26;
  raMesh.castShadow = true;
  rightArm.add(raMesh);

  playerGroup.add(leftLeg, rightLeg, leftArm, rightArm);
  playerLimbs = { leftLeg, rightLeg, leftArm, rightArm };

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
  if (playerCapeMesh) playerCapeMesh.material.color.setHex(outfit.hood);
  if (playerHatConeMesh) playerHatConeMesh.material.color.setHex(outfit.cloak);
  if (playerHatBrimMesh) playerHatBrimMesh.material.color.setHex(outfit.hood);
  if (playerNeckOrnaments) {
    playerNeckOrnaments.children.forEach(d => {
      d.material.color.setHex(outfit.scarf);
      d.material.emissive.setHex(outfit.scarf);
    });
  }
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

const NPC_COLOR_PALETTES = [
  { armor: 0xb91c1c, trim: 0xfacc15, cape: 0x7f1d1d, skin: 0xf5c29b },
  { armor: 0x15803d, trim: 0xa3e635, cape: 0x14532d, skin: 0xe8b48a },
  { armor: 0x1d4ed8, trim: 0x7dd3fc, cape: 0x1e3a8a, skin: 0xf5c29b },
  { armor: 0xd97706, trim: 0xfef08a, cape: 0x92400e, skin: 0xd99b6c },
  { armor: 0x0f766e, trim: 0x5eead4, cape: 0x134e4a, skin: 0xf2c9a5 },
  { armor: 0x7e22ce, trim: 0xe879f9, cape: 0x581c87, skin: 0xe8b48a },
  { armor: 0xbe185d, trim: 0xfda4af, cape: 0x831843, skin: 0xf5c29b },
  { armor: 0xf8fafc, trim: 0xfde047, cape: 0xcbd5e1, skin: 0xd99b6c }
];

function buildNPCMesh(npcClass = 'warrior', customPalette = null) {
  const defaultStyles = {
    warrior: NPC_COLOR_PALETTES[0],
    archer:  NPC_COLOR_PALETTES[1],
    priest:  NPC_COLOR_PALETTES[7]
  };
  const st = customPalette || defaultStyles[npcClass] || NPC_COLOR_PALETTES[0];

  const g = new THREE.Group();
  const armorMat = new THREE.MeshStandardMaterial({ color: st.armor, roughness: 0.5, metalness: 0.25 });
  const trimMat = new THREE.MeshStandardMaterial({ color: st.trim, roughness: 0.35, metalness: 0.5 });
  const glowMat = new THREE.MeshStandardMaterial({ color: st.trim, emissive: st.trim, emissiveIntensity: 0.65, roughness: 0.2 });
  const skinMat = new THREE.MeshStandardMaterial({ color: st.skin || 0xf5c29b, roughness: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const capeMat = new THREE.MeshStandardMaterial({ color: st.cape, roughness: 0.7 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.42), armorMat);
  torso.position.y = 1.05;
  torso.castShadow = true;
  g.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), skinMat);
  head.position.y = 1.72;
  head.castShadow = true;
  g.add(head);

  const cape = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.06), capeMat);
  cape.position.set(0, 0.92, -0.26);
  cape.rotation.x = 0.14;
  cape.castShadow = true;
  g.add(cape);

  [-0.18, 0.18].forEach(lx => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.66, 0.26), darkMat);
    leg.position.set(lx, 0.33, 0);
    leg.castShadow = true;
    g.add(leg);
  });

  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.64, 0.22), armorMat);
  leftArm.position.set(-0.46, 1.09, 0);
  leftArm.castShadow = true;
  g.add(leftArm);

  const armPivot = new THREE.Group();
  armPivot.position.set(0.46, 1.35, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.64, 0.22), armorMat);
  rightArm.position.y = -0.26;
  rightArm.castShadow = true;
  armPivot.add(rightArm);
  g.add(armPivot);
  g.userData.armPivot = armPivot;

  const orn = new THREE.Group();
  if (npcClass === 'warrior') {
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.58, 0.48), armorMat);
    chestPlate.position.y = 1.13;
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.46), trimMat);
    belt.position.y = 0.76;
    const pauldronL = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), trimMat);
    pauldronL.position.set(-0.46, 1.37, 0);
    const pauldronR = pauldronL.clone();
    pauldronR.position.x = 0.46;
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5 }));
    helm.position.y = 1.92;
    g.add(chestPlate, belt, pauldronL, pauldronR, helm);

    orn.position.y = 1.12;
    orn.userData = { spinSpeed: 1.6, baseY: 1.12, bobAmp: 0.04 };
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.05), trimMat);
      shield.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
      shield.rotation.y = -a + Math.PI / 2;
      orn.add(shield);
    }
  } else if (npcClass === 'archer') {
    const harness = new THREE.Mesh(new THREE.BoxGeometry(0.71, 0.14, 0.45), darkMat);
    harness.position.y = 1.06;
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.62, 8), trimMat);
    quiver.position.set(-0.22, 1.18, -0.28);
    quiver.rotation.z = -0.25;
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.42, 6), capeMat);
    hood.position.set(0, 2.08, -0.04);
    g.add(harness, quiver, hood);

    orn.position.y = 1.36;
    orn.userData = { spinSpeed: 2.4, baseY: 1.36, bobAmp: 0.035 };
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 5), glowMat);
      arrow.position.set(Math.cos(a) * 0.56, 0, Math.sin(a) * 0.56);
      arrow.rotation.z = Math.PI / 2;
      arrow.rotation.y = -a;
      orn.add(arrow);
    }
  } else {
    const stoleL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.46), trimMat);
    stoleL.position.set(-0.18, 1.02, 0);
    const stoleR = stoleL.clone();
    stoleR.position.x = 0.18;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.18, 8), trimMat);
    crown.position.y = 2.04;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 8, 24), glowMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 2.22;
    g.add(stoleL, stoleR, crown, halo);

    orn.position.y = 2.22;
    orn.userData = { spinSpeed: 2.0, baseY: 2.22, bobAmp: 0.04 };
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), glowMat);
      orb.position.set(Math.cos(a) * 0.46, 0, Math.sin(a) * 0.46);
      orn.add(orb);
    }
  }
  g.add(orn);
  g.userData.classOrnament = orn;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.85, 1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  g.add(ring);
  g.userData.ring = ring;

  const exclaimGroup = new THREE.Group();
  exclaimGroup.position.set(0, 2.75, 0);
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

function create3DFloatingRune(glyph, colorHex, isCollected = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 180;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isCollected ? '#1d4f4b' : '#261e18';
  ctx.fillRect(0, 0, 180, 256);

  ctx.strokeStyle = isCollected ? '#4fd1c5' : colorHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 156, 232);

  const fontSize = glyph.length > 1 ? 70 : 118;
  ctx.font = `900 ${fontSize}px "Noto Serif TC", "Songti TC", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = isCollected ? '#4fd1c5' : colorHex;
  ctx.shadowBlur = 16;
  ctx.fillStyle = isCollected ? '#f6efe2' : '#f6d57a';
  ctx.fillText(glyph, 90, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;

  const sideMat = flatMat(isCollected ? 0x163b38 : 0x1a1410);
  const faceMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.55,
    metalness: 0.12
  });

  const geo = new THREE.BoxGeometry(0.76, 1.10, 0.22);
  const mesh = new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
  mesh.castShadow = true;
  return mesh;
}

function collect3DRune(runeObj) {
  if (!runeObj || !runeObj.visible) return;
  const w = runeObj.userData.word;
  if (!w) return;
  const ls = getLevelState();

  runeObj.visible = false;

  if (!ls.discovered.includes(w.id)) {
    ls.discovered.push(w.id);
    saveState();
    updateHUD();
    showToast(`Collected rune: ${w.glyph}`);
  }

  const worldPos = new THREE.Vector3();
  runeObj.getWorldPosition(worldPos);
  const flyMesh = create3DFloatingRune(w.glyph, '#f6d57a', true);
  flyMesh.position.copy(worldPos);
  scene.add(flyMesh);
  flyingRunes.push({
    mesh: flyMesh,
    start: worldPos.clone(),
    t: 0
  });

  SoundFX.collectRune();
  speakChinese(w.glyph);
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
  flyingRunes.forEach(fr => scene.remove(fr.mesh));
  flyingRunes = [];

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

  // Ascending Stone Stairs Behind the North Gate
  const stairSteps = 8;
  for (let i = 0; i < stairSteps; i++) {
    const stepH = 0.32;
    const stepD = 0.68;
    const stepMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, stepH * (i + 1), stepD),
      flatMat(i % 2 === 0 ? pal.tile : pal.floor)
    );
    stepMesh.position.set(0, (stepH * (i + 1)) / 2, -14.0 - i * stepD);
    stepMesh.castShadow = true;
    stepMesh.receiveShadow = true;
    worldGroup.add(stepMesh);
  }

  // Flanking Stone Balustrades along the Stairs
  [-2.9, 2.9].forEach(sx => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.2, 5.8), wallMat);
    rail.position.set(sx, 1.6, -16.4);
    rail.castShadow = true;
    worldGroup.add(rail);
  });

  // Glowing Summit Portal at the Top of the Stairs
  const portalGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 4.6),
    new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide })
  );
  portalGlow.position.set(0, 4.4, -19.2);
  worldGroup.add(portalGlow);

  // Oracle Turtle Summit Statue (Lv. 24)
  if (lv.num === 24) {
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
  const npcClasses = ['warrior', 'archer', 'priest'];

  lv.parts.forEach((part, idx) => {
    const [mx, mz] = partCoords[idx % partCoords.length];

    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.08, 8), flatMat(pal.tile));
    plaza.position.set(mx, 0.02, mz);
    plaza.receiveShadow = true;
    worldGroup.add(plaza);

    const mGroup = new THREE.Group();
    mGroup.position.set(mx, 0, mz);
    const partRunes = [];
    const count = part.words.length;
    const radius = count === 1 ? 0 : Math.min(1.65, 0.75 + count * 0.16);

    part.words.forEach((w, wIdx) => {
      const mag = getWordMagic(w);
      const isCollected = ls.discovered.includes(w.id);
      const runeMesh = create3DFloatingRune(w.glyph, mag.color, false);
      runeMesh.visible = !isCollected;
      const angle = (wIdx / count) * Math.PI * 2;
      const baseY = 1.5 + (wIdx % 2) * 0.22;
      runeMesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      runeMesh.userData = {
        baseY,
        phase: wIdx * 1.15 + idx * 0.7,
        spinSpeed: 1.15 + (wIdx % 3) * 0.25,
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
    const npcPalette = NPC_COLOR_PALETTES[(lv.num * 3 + idx) % NPC_COLOR_PALETTES.length];
    const mesh = buildNPCMesh(npcClasses[(lv.num + idx) % npcClasses.length], npcPalette);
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
  walkBlend = 0;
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
      closeNoteModal();
      closeShopModal();
      closeJournal();
      closeSettingsModal();
      closeLorePopup();
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  const dom = renderer.domElement;
  dom.addEventListener('contextmenu', e => e.preventDefault());

  dom.addEventListener('pointerdown', e => {
    if (isTransitioning) return;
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
  if (isTransitioning) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  const reach = (hasActiveMagic('earth') ? 8.0 : 6.2) + (hasActiveMagic('heart') ? 1.5 : 0);

  const visibleRunes = floatingRunes.filter(r => r.visible);
  const runeHits = raycaster.intersectObjects(visibleRunes, true);
  if (runeHits.length > 0) {
    let runeObj = runeHits[0].object;
    while (runeObj && !runeObj.userData.word) runeObj = runeObj.parent;
    if (runeObj && runeObj.visible) {
      const rPos = new THREE.Vector3();
      runeObj.getWorldPosition(rPos);
      if (playerPos.distanceTo(rPos) < reach) {
        collect3DRune(runeObj);
      } else {
        const dir = new THREE.Vector3().subVectors(playerPos, rPos).normalize();
        playerTargetPos = rPos.clone().addScaledVector(dir, 2.0);
        playerTargetPos.y = 0;
      }
      return;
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

  if (isTransitioning) {
    renderer.render(scene, camera);
    return;
  }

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
  const inGateCorridor = allValidated && Math.abs(playerPos.x) < 2.4;
  playerPos.x = Math.max(-13.2, Math.min(13.2, playerPos.x));
  playerPos.z = Math.max(inGateCorridor ? -18.2 : -11.8, Math.min(12.2, playerPos.z));

  // Staircase elevation behind the open North Gate
  const groundY = (inGateCorridor && playerPos.z < -13.6)
    ? Math.min(2.56, Math.max(0, (-13.6 - playerPos.z) * 0.47))
    : 0;

  // Reaching the top of the stairs triggers fade-to-black into the next tier
  if (inGateCorridor && playerPos.z < -17.4) {
    if (state.levelIdx < LEVELS.length - 1) {
      transitionToLevel(state.levelIdx + 1);
      return;
    } else {
      playerPos.z = -11.2;
      playerPos.y = 0;
      showToast('You have mastered all 29 Tiers of Hanzi!');
    }
  }

  if (!isGrounded || playerVelY !== 0) {
    playerVelY -= 24.0 * dt;
    playerPos.y += playerVelY * dt;
    if (playerPos.y <= groundY) {
      playerPos.y = groundY;
      playerVelY = 0;
      isGrounded = true;
      airJumpsLeft = 0;
      jumpSquash = -0.22;
      SoundFX.land();
      if (hasActiveMagic('stone') && stoneShockwave) {
        stoneShockTimer = 0.65;
        stoneShockwave.position.set(playerPos.x, groundY + 0.08, playerPos.z);
        const unsolved = machines.find(m => !ls.validatedParts.includes(m.partIdx));
        if (unsolved) {
          highlightTargetPos = unsolved.pos.clone();
          highlightTimer = 3.2;
        }
      }
    }
  } else {
    playerPos.y = groundY;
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

  const targetBlend = (isMoving && isGrounded) ? 1 : 0;
  walkBlend += (targetBlend - walkBlend) * Math.min(1, dt * 10);

  if (walkBlend > 0.01) {
    walkBobTime += dt * 8.5 * (speed / 6.2);
    if (isMoving && isGrounded) {
      stepTimer -= dt;
      if (stepTimer <= 0) { SoundFX.step(); stepTimer = 0.36; }
    }
  }

  const bobY = isGrounded ? (0.5 - 0.5 * Math.cos(walkBobTime * 2)) * 0.09 * walkBlend : 0;
  playerGroup.position.set(playerPos.x, playerPos.y + bobY, playerPos.z);

  let yawDiff = playerYaw - playerGroup.rotation.y;
  while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
  while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
  playerGroup.rotation.y += yawDiff * Math.min(1, dt * 12);

  const scaleY = 1 + jumpSquash;
  const scaleXZ = 1 - jumpSquash * 0.45;
  playerGroup.scale.set(scaleXZ, scaleY, scaleXZ);

  if (playerLimbs) {
    const targetSwing = Math.sin(walkBobTime) * 0.62 * walkBlend;
    const limbLerp = Math.min(1, dt * 14);
    playerLimbs.leftLeg.rotation.x += (targetSwing - playerLimbs.leftLeg.rotation.x) * limbLerp;
    playerLimbs.rightLeg.rotation.x += (-targetSwing - playerLimbs.rightLeg.rotation.x) * limbLerp;
    playerLimbs.leftArm.rotation.x += (-targetSwing * 0.75 - playerLimbs.leftArm.rotation.x) * limbLerp;
    playerLimbs.rightArm.rotation.x += (targetSwing * 0.75 - playerLimbs.rightArm.rotation.x) * limbLerp;
  }
  if (playerNeckOrnaments) {
    playerNeckOrnaments.rotation.y = elapsed * 2.4;
    playerNeckOrnaments.position.y = 1.48 + Math.sin(elapsed * 3.0) * 0.03;
  }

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
    const petGroundY = (inGateCorridor && petPos.z < -13.6)
      ? Math.min(2.56, Math.max(0, (-13.6 - petPos.z) * 0.47))
      : 0;
    const pbob = Math.abs(Math.sin(petBobTime)) * 0.12;
    petGroup.position.set(petPos.x, petGroundY + pbob, petPos.z);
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

  machines.forEach(m => {
    if (m.group) m.group.rotation.y = elapsed * 0.65 + m.partIdx * 0.9;
  });
  floatingRunes.forEach(r => {
    if (!r.visible) return;
    r.rotation.y = elapsed * r.userData.spinSpeed + r.userData.phase;
    r.position.y = r.userData.baseY + Math.sin(elapsed * 2.4 + r.userData.phase) * 0.2;
  });

  for (let i = flyingRunes.length - 1; i >= 0; i--) {
    const fr = flyingRunes[i];
    fr.t += dt * 1.9;
    const t = Math.min(1, fr.t);
    const ease = t * t * (3 - 2 * t);
    const target = new THREE.Vector3(playerPos.x, playerPos.y + 1.05, playerPos.z);
    fr.mesh.position.lerpVectors(fr.start, target, ease);
    fr.mesh.position.y += Math.sin(t * Math.PI) * 1.4;
    fr.mesh.rotation.y += dt * 14;
    const sc = (1 - ease * 0.85) * (1 + Math.sin(t * Math.PI) * 0.35);
    fr.mesh.scale.set(sc, sc, sc);
    if (t >= 1) {
      scene.remove(fr.mesh);
      flyingRunes.splice(i, 1);
    }
  }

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

  const runeWorldPos = new THREE.Vector3();
  floatingRunes.forEach(r => {
    if (!r.visible) return;
    r.getWorldPosition(runeWorldPos);
    const dist = Math.hypot(playerPos.x - runeWorldPos.x, playerPos.z - runeWorldPos.z);
    if (dist < closestDist) {
      closestDist = dist;
      closestTarget = { type: 'rune', rune: r, label: `Pick Up Rune (E)` };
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

    const orn = npc.mesh.userData.classOrnament;
    if (orn) {
      orn.rotation.y = elapsed * (orn.userData.spinSpeed || 2.0);
      orn.position.y = orn.userData.baseY + Math.sin(elapsed * 3.0) * (orn.userData.bobAmp || 0.03);
    }

    const ex = npc.mesh.userData.exclaim;
    if (ex) {
      const showEx = dist < reach && !isActive;
      ex.visible = showEx;
      if (showEx) {
        ex.position.y = 2.75 + Math.sin(elapsed * 7.5) * 0.12;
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
  if (closestTarget && !state.activeNpcId) {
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
  if (!state.nearbyTarget || isTransitioning) return;
  if (state.nearbyTarget.type === 'npc') {
    interactWithNPC(state.nearbyTarget.npc);
  } else if (state.nearbyTarget.type === 'rune') {
    collect3DRune(state.nearbyTarget.rune);
  }
}

function updateSpeechBubblePosition(npc) {
  const bubble = document.getElementById('speech-bubble-3d');
  const headPos = npc.def.pos.clone();
  headPos.y += 2.6;
  headPos.project(camera);
  if (headPos.z > 1) { bubble.classList.add('hidden'); return; }
  const x = (headPos.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-headPos.y * 0.5 + 0.5) * window.innerHeight;
  bubble.style.left = `${Math.max(150, Math.min(window.innerWidth - 150, x))}px`;
  bubble.style.top = `${Math.max(120, Math.min(window.innerHeight - 160, y))}px`;
  bubble.classList.remove('hidden');
}

/* =========================================================================
   10. NPC DIALOGUE (RIDDLE ONLY — NO RUNES, NO HOLY LIGHT)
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
  const def = npc.def;

  state.activeNpcId = def.id;
  npc.mesh.userData.gestureTimer = 2.6;

  SoundFX.click();
  renderActiveDialogue(true);
}

function renderActiveDialogue(animateText = false) {
  if (!state.activeNpcId) return;
  const npc = npcs.find(n => n.def.id === state.activeNpcId);
  if (!npc || !npc.mesh.visible) return;
  const def = npc.def;

  document.getElementById('bubble-speaker').textContent = def.name;
  const bubbleGlyphs = document.getElementById('bubble-glyphs');
  bubbleGlyphs.innerHTML = '';
  bubbleGlyphs.classList.add('hidden');
  updateSpeechBubblePosition(npc);

  document.getElementById('dlg-speaker').textContent = def.name;
  const gestureEl = document.getElementById('dlg-gesture-text');
  if (animateText) {
    startTypewriter(gestureEl, def.gestureCaption);
  } else {
    stopTypewriter();
    gestureEl.textContent = def.gestureCaption;
  }
  const dlgGlyphs = document.getElementById('dlg-glyphs');
  dlgGlyphs.innerHTML = '';
  dlgGlyphs.classList.add('hidden');
  document.getElementById('dialogue-bar').classList.remove('hidden');
}

function closeDialogue() {
  stopTypewriter();
  state.activeNpcId = null;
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
   12. LEATHER-BOUND JOURNAL (UNIFORM DOMINOES, AUTO CHECK, RANDOM SPIN)
   ========================================================================= */
let isValidatingPage = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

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
  if (isValidatingPage) return;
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
  if (isValidatingPage) return;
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

window.onRuneDragStart = function(e, wordId) {
  if (isValidatingPage) return;
  e.dataTransfer.setData('text/plain', wordId);
  e.dataTransfer.effectAllowed = 'move';
};

window.onSlotDragOver = function(e) {
  if (isValidatingPage) return;
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
};

window.onSlotDragLeave = function(e) {
  e.currentTarget.classList.remove('drag-over');
};

window.onSlotDrop = function(e, slotIdx) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  if (isValidatingPage) return;
  const wordId = e.dataTransfer.getData('text/plain');
  if (!wordId) return;
  placeRuneInSlot(slotIdx, wordId);
};

function placeRuneInSlot(slotIdx, wordId) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  Object.keys(ls.slots[partIdx]).forEach(k => {
    if (ls.slots[partIdx][k] === wordId) delete ls.slots[partIdx][k];
  });

  ls.slots[partIdx][slotIdx] = wordId;
  state.selectedTrayWordId = null;
  SoundFX.slot();
  saveState();
  renderJournal();
  checkAutoValidateJournal();
}

function checkAutoValidateJournal() {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;

  const part = lv.parts[partIdx];
  const partSlots = ls.slots[partIdx] || {};
  if (Object.keys(partSlots).length < part.words.length) return;

  let wrong = 0;
  part.words.forEach((w, idx) => { if (partSlots[idx] !== w.id) wrong++; });

  const fb = document.getElementById('journal-feedback');
  if (wrong > 0) {
    SoundFX.error();
    fb.textContent = `${wrong} domino${wrong > 1 ? 'es' : ''} misplaced — drag or tap to swap.`;
    fb.className = 'text-xs sm:text-sm font-bold text-[#c85a3b]';
    const grid = document.getElementById('journal-cards-grid');
    grid.classList.remove('shake-error');
    void grid.offsetWidth;
    grid.classList.add('shake-error');
    return;
  }

  isValidatingPage = true;
  fb.textContent = 'Resonating...';
  fb.className = 'text-xs sm:text-sm font-bold text-[#2a7b76]';

  part.words.forEach((w, idx) => {
    setTimeout(() => {
      SoundFX.chimeStep(idx);
      const slotEl = document.getElementById(`journal-slot-${idx}`);
      if (slotEl) {
        slotEl.classList.remove('filled');
        slotEl.classList.add('domino-sealed', 'domino-shine-anim');
        slotEl.title = `${w.meaning} (${w.roman})`;
        slotEl.innerHTML = `<span class="font-rune text-2xl font-bold text-[#1b1714]">${w.glyph}</span>`;
      }
    }, idx * 420);
  });

  setTimeout(() => {
    ls.validatedParts.push(partIdx);
    const goldReward = hasActiveMagic('gold') ? 100 : 50;
    addGold(goldReward);
    saveState();
    isValidatingPage = false;
    fb.textContent = `Page Complete! +${goldReward} Gold!`;
    renderJournal(true);
    updateHUD();
    renderActiveDialogue();
    if (ls.validatedParts.length >= lv.parts.length) {
      SoundFX.gateOpen();
      showToast('All pages complete! The North Pagoda Gate opens — climb the stairs to ascend!');
    }
  }, part.words.length * 420 + 300);
}

function renderJournalWorldRunes() {
  const collected = shuffleArray(getAllCollectedWords());
  document.getElementById('world-runes-count').textContent = `${collected.length} Collected`;
  const grid = document.getElementById('journal-world-runes-grid');
  grid.classList.add('rune-spin-stage');

  if (collected.length === 0) {
    grid.innerHTML = `<span class="text-xs text-[#7a6855] italic">Explore the Tower and click floating 3D domino runes to fill your Codex.</span>`;
    return;
  }

  grid.innerHTML = collected.map(({ word, validated }) => {
    const mag = getWordMagic(word);
    const dur = (3.4 + Math.random() * 2.2).toFixed(2);
    const delay = (-(Math.random() * 4)).toFixed(2);
    const rx = Math.round((Math.random() - 0.5) * 14);
    const ry = Math.round((Math.random() - 0.5) * 14);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Undeciphered Rune';
    return `
      <button onclick="speakChinese('${word.glyph}'); SoundFX.click();"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:${dur}s; --float-delay:${delay}s; --rx:${rx}px; --ry:${ry}px; border-color:${mag.color};"
        class="floating-rune-chip domino-tile">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold leading-tight text-[#f6d57a]">${word.glyph}</span>
      </button>
    `;
  }).join('');
}

function renderJournalEquipment() {
  const collected = getAllCollectedWords();
  const byId = new Map(collected.map(item => [item.word.id, item]));

  const slotsEl = document.getElementById('journal-equip-slots');
  slotsEl.classList.add('rune-spin-stage');
  slotsEl.innerHTML = [0, 1, 2, 3, 4].map(slotIdx => {
    const wId = state.equippedRunes[slotIdx];
    const entry = wId ? byId.get(wId) : null;
    if (!entry) {
      return `
        <div class="equip-slot text-center">
          <span class="text-[10px] font-display font-bold text-[#8f7f6d]">SLOT ${slotIdx + 1}</span>
        </div>
      `;
    }
    const { word, validated } = entry;
    const mag = getWordMagic(word);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Equipped Rune';
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:4.2s; --float-delay:-${slotIdx * 0.6}s; border-color:${mag.color};"
        class="equip-slot filled floating-rune-chip domino-tile">
        <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
        <span class="font-rune text-2xl font-bold text-[#f6d57a]">${word.glyph}</span>
      </button>
    `;
  }).join('');

  const poolEl = document.getElementById('journal-equip-pool');
  poolEl.classList.add('rune-spin-stage');
  const available = shuffleArray(collected.filter(c => !state.equippedRunes.includes(c.word.id)));
  if (available.length === 0) {
    poolEl.innerHTML = `<span class="text-xs text-[#7a6855] italic">Collect more runes across the Tower to equip them here.</span>`;
    return;
  }

  poolEl.innerHTML = available.map(({ word, validated }) => {
    const mag = getWordMagic(word);
    const dur = (3.4 + Math.random() * 2.2).toFixed(2);
    const delay = (-(Math.random() * 4)).toFixed(2);
    const rx = Math.round((Math.random() - 0.5) * 12);
    const ry = Math.round((Math.random() - 0.5) * 12);
    const tooltip = validated ? `${word.meaning} (${word.roman})` : 'Tap to Equip';
    return `
      <button onclick="toggleEquipRune('${word.id}')"
        title="${escapeHTML(tooltip)}"
        style="--float-dur:${dur}s; --float-delay:${delay}s; --rx:${rx}px; --ry:${ry}px; border-color:${mag.color};"
        class="floating-rune-chip domino-tile">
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
    document.getElementById('journal-tier-sub').textContent = 'Hover any spinning domino for its English translation — tap to hear it.';
    renderJournalWorldRunes();
    return;
  }
  if (mode === 'equip') {
    document.getElementById('journal-tier-sub').textContent = 'Choose up to 5 spinning domino runes from your collection to equip.';
    renderJournalEquipment();
    return;
  }

  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = Math.min(state.journalPartIdx, lv.parts.length - 1);
  const part = lv.parts[partIdx];
  const isSealed = ls.validatedParts.includes(partIdx);

  document.getElementById('journal-tier-sub').textContent = `Lv. ${lv.num} • ${lv.title}`;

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
    const slotTooltip = isSealed ? `${targetWord.meaning} (${targetWord.roman})` : targetWord.meaning;
    return `
      <div class="cel-card rounded-xl p-2.5 flex flex-col items-center justify-between text-center ${
        isSealed ? 'bg-[#f6d57a]/30 border-[#d49b27]' : 'bg-white'
      }">
        <div class="mb-2" title="${escapeHTML(targetWord.meaning)}">${renderConceptSVG(targetWord)}</div>
        <div id="journal-slot-${slotIdx}"
          title="${escapeHTML(slotTooltip)}"
          onclick="handleJournalCardClick(${slotIdx})"
          ondragover="onSlotDragOver(event)"
          ondragleave="onSlotDragLeave(event)"
          ondrop="onSlotDrop(event, ${slotIdx})"
          class="domino-slot ${isSealed ? 'domino-sealed' : assignedWord ? 'filled cursor-pointer' : 'cursor-pointer'}">
          ${assignedWord
            ? `<span class="font-rune text-2xl font-bold ${isSealed ? 'text-[#1b1714]' : 'text-[#f6d57a]'}">${assignedWord.glyph}</span>`
            : `<span class="text-[9px] text-[#8f7f6d] font-semibold text-center px-1">Drop<br/>Rune</span>`}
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

  const slottedIds = new Set(Object.values(partSlots));
  const trayIds = ls.discovered.filter(id => !isWordValidated(lv, id) && !slottedIds.has(id));
  const tray = document.getElementById('journal-tray');
  if (trayIds.length === 0) {
    tray.innerHTML = `<span class="text-xs text-[#7a6855] italic">Click floating 3D domino runes in the courtyard to collect them.</span>`;
  } else {
    tray.innerHTML = trayIds.map(id => {
      const w = allWords.find(x => x.id === id);
      if (!w) return '';
      const note = ls.notes[id];
      const sel = state.selectedTrayWordId === id;
      const mag = getWordMagic(w);
      const tooltip = note ? `Note: ${note}` : 'Drag or tap to place';
      return `
        <button draggable="true"
          title="${escapeHTML(tooltip)}"
          ondragstart="onRuneDragStart(event, '${id}')"
          onclick="selectTrayWord('${id}')"
          class="domino-tile ${sel ? 'selected-rune' : ''}">
          <span class="font-rune text-[10px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
          <span class="font-rune text-2xl font-bold leading-tight">${w.glyph}</span>
        </button>
      `;
    }).join('');
  }
}

window.switchJournalPart = function(idx) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.journalPartIdx = idx;
  state.selectedTrayWordId = null;
  document.getElementById('journal-feedback').textContent = '';
  renderJournal();
};

window.selectTrayWord = function(wordId) {
  if (isValidatingPage) return;
  SoundFX.click();
  state.selectedTrayWordId = state.selectedTrayWordId === wordId ? null : wordId;
  renderJournal();
};

window.handleJournalCardClick = function(slotIdx) {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  const partIdx = state.journalPartIdx;
  if (ls.validatedParts.includes(partIdx) || isValidatingPage) return;
  if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

  if (state.selectedTrayWordId) {
    placeRuneInSlot(slotIdx, state.selectedTrayWordId);
  } else if (ls.slots[partIdx][slotIdx]) {
    delete ls.slots[partIdx][slotIdx];
    SoundFX.click();
    saveState();
    renderJournal();
  }
};

/* =========================================================================
   13. TOWER BAZAAR (GOLD SHOP FOR 3D PETS & MAGE ROBES)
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
   14. 29-TIER LOCKED TOWER MAP, FADE TRANSITIONS, LORE POP-UPS & SETTINGS
   ========================================================================= */
function isLevelUnlocked(idx) {
  if (idx <= 0) return true;
  const prevLv = LEVELS[idx - 1];
  if (!prevLv) return false;
  const prevLs = getLevelState(prevLv.num);
  return prevLs.validatedParts.length >= prevLv.parts.length;
}

function transitionToLevel(idx) {
  if (isTransitioning) return;
  const nextLv = LEVELS[idx];
  if (!nextLv) return;

  isTransitioning = true;
  playerTargetPos = null;
  closeDialogue();
  closeMapModal();

  const overlay = document.getElementById('fade-overlay');
  const numEl = document.getElementById('fade-tier-num');
  const titleEl = document.getElementById('fade-tier-title');
  if (numEl) numEl.textContent = `TIER ${nextLv.num}`;
  if (titleEl) titleEl.textContent = nextLv.title;

  if (overlay) {
    overlay.classList.remove('opacity-0');
    overlay.classList.add('opacity-100');
  }

  setTimeout(() => {
    state.levelIdx = idx;
    state.journalPartIdx = 0;
    saveState();
    buildFloor3D(getLevel());
    updateHUD();

    setTimeout(() => {
      if (overlay) {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
      }
      isTransitioning = false;
      checkLevelPopups();
    }, 550);
  }, 550);
}

function openMapModal() {
  SoundFX.click();
  const list = document.getElementById('tower-map-list');
  list.innerHTML = LEVELS.map((lv, idx) => {
    const ls = getLevelState(lv.num);
    const sealedCount = ls.validatedParts.length;
    const totalParts = lv.parts.length;
    const active = idx === state.levelIdx;
    const unlocked = isLevelUnlocked(idx);
    const hexColor = '#' + lv.palette.wall.toString(16).padStart(6, '0');
    return `
      <button onclick="selectLevel(${idx})"
        class="cel-btn text-left p-3 rounded-xl flex items-center justify-between gap-2.5 ${
          !unlocked
            ? 'bg-[#e8dcc6]/70 opacity-60'
            : active
              ? 'bg-[#f6d57a]/50 border-[#d49b27]'
              : 'bg-white hover:bg-[#f8f2e4]'
        }">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-display font-bold text-sm text-[#f6efe2] shrink-0" style="background-color:${unlocked ? hexColor : '#5c534a'}">
            ${unlocked
              ? lv.num
              : `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`}
          </div>
          <div class="min-w-0">
            <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714] truncate">${lv.title}</div>
            <div class="text-xs text-[#5c4d3e] truncate">${unlocked ? `${totalParts} Page${totalParts > 1 ? 's' : ''}` : `Complete Lv. ${lv.num - 1} to unlock`}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-[11px] font-bold ${!unlocked ? 'text-[#7a6855]' : sealedCount === totalParts ? 'text-[#2a7b76]' : 'text-[#b86b14]'}">
            ${!unlocked ? 'Locked' : `${sealedCount}/${totalParts} Sealed`}
          </div>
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

function openSettingsModal() {
  SoundFX.click();
  const modal = document.getElementById('settings-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSettingsModal() {
  const modal = document.getElementById('settings-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function showLorePopup({ kicker, title, glyphs, body, buttonText }) {
  document.getElementById('lore-kicker').textContent = kicker;
  document.getElementById('lore-title').textContent = title;
  document.getElementById('lore-glyphs').innerHTML = glyphs.map(g =>
    `<div class="domino-tile" style="cursor:default; pointer-events:none;">
       <span class="font-rune text-2xl font-bold text-[#f6d57a]">${g}</span>
     </div>`
  ).join('');
  document.getElementById('lore-body').textContent = body;
  document.getElementById('btn-lore-continue').textContent = buttonText || 'CONTINUE';

  const modal = document.getElementById('lore-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLorePopup() {
  SoundFX.click();
  const modal = document.getElementById('lore-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function checkLevelPopups() {
  const lv = getLevel();
  if (lv.num === 1 && !state.seenIntroPopup) {
    state.seenIntroPopup = true;
    saveState();
    showLorePopup({
      kicker: 'SCROLL I • HOW HANZI WORK',
      title: 'Pictures Turned Into Words',
      glyphs: ['一', '二', '三'],
      body: 'Chinese characters began as pictographs and ideographs—stylized drawings of objects and ideas. Over thousands of years, some shapes became more abstract and take a little detective work to recognize, while others like 一, 二, and 三 are immediately intuitive. Listen to the riddles, collect the floating runes, and match them in your Journal.',
      buttonText: 'ENTER THE TOWER'
    });
  } else if (lv.num === 6 && !state.seenRadicalPopup) {
    state.seenRadicalPopup = true;
    saveState();
    showLorePopup({
      kicker: 'SCROLL II • RADICALS (部首)',
      title: 'The Building Blocks of Meaning',
      glyphs: ['人', '亻', '休'],
      body: 'You have reached the first Radical tier. A radical is a reusable root component built into a character to hint at its meaning. When 人 (person) moves to the left side of a character, it slims into 亻—for example, 亻 leaning against 木 (tree) forms 休 (rest). Watch for radicals as you climb higher!',
      buttonText: 'GOT IT'
    });
  }
}

function resetWholeGame() {
  const ok = window.confirm('Reset the whole game? All 29 tiers, Gold, pets, robes, and collected runes will be cleared.');
  if (!ok) return;

  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}

  state.levelIdx = 0;
  state.journalPartIdx = 0;
  state.journalMode = 'codex';
  state.selectedTrayWordId = null;
  state.activeNpcId = null;
  state.disabledMagics = {};
  state.gold = 0;
  state.ownedPets = [];
  state.equippedPet = null;
  state.ownedOutfits = ['jade'];
  state.equippedOutfit = 'jade';
  state.equippedRunes = [];
  state.seenIntroPopup = false;
  state.seenRadicalPopup = false;
  state.levels = {};
  LEVELS.forEach(lv => { state.levels[lv.num] = createEmptyLevelState(); });

  saveState();
  applyPlayerOutfit();
  syncPlayerPet();
  closeSettingsModal();
  closeJournal();
  closeMapModal();
  closeShopModal();
  buildFloor3D(getLevel());
  updateHUD();
  SoundFX.click();
  showToast('Whole game reset! Starting fresh at Lv. 1.');
  checkLevelPopups();
}

window.selectLevel = function(idx) {
  if (!isLevelUnlocked(idx)) {
    SoundFX.error();
    showToast(`Seal all pages in Lv. ${LEVELS[idx - 1].num} to unlock Lv. ${LEVELS[idx].num}!`);
    return;
  }
  SoundFX.click();
  transitionToLevel(idx);
};

function updateHUD() {
  const lv = getLevel();
  const ls = getLevelState(lv.num);
  document.getElementById('hud-floor-label').textContent = `Lv. ${lv.num} • ${lv.title}`;
  document.getElementById('hud-progress').textContent = `${ls.validatedParts.length} / ${lv.parts.length}`;

  const badge = document.getElementById('journal-badge');
  const hasReadyPage = lv.parts.some((p, pi) =>
    !ls.validatedParts.includes(pi) && p.words.every(w => ls.discovered.includes(w.id))
  );
  badge.classList.toggle('hidden', !hasReadyPage);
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
  document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-close-settings').addEventListener('click', closeSettingsModal);
  document.getElementById('btn-reset-all').addEventListener('click', resetWholeGame);
  document.getElementById('btn-close-lore').addEventListener('click', closeLorePopup);
  document.getElementById('btn-lore-continue').addEventListener('click', closeLorePopup);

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
  document.getElementById('btn-dlg-open-journal').addEventListener('click', () => {
    closeDialogue();
    openJournal();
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
  checkLevelPopups();
};