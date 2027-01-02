/* =========================================================================
   THREE.JS 3D WORLD ENGINE (SOFT SHADOWS, ARCHED DOORS, ZODIAC STATUES & PETS)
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

let hiddenBarrierMesh = null;
let hiddenPortalPos = null;
let hiddenReqMagic = null;
let inHiddenLevel = false;
let activeHiddenDef = null;
let hiddenExitPos = null;
let hiddenTreasureMesh = null;
let hiddenTreasureCollected = false;

const keys = {};
const joyVec = { x: 0, y: 0 };
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

const _camGoal = new THREE.Vector3();
const _runeWorldPos = new THREE.Vector3();
const _flyTarget = new THREE.Vector3();
let _interactBtnEl = null;
let _interactLabelEl = null;
let _lastInteractText = '';

function flatMat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: 0.85,
    metalness: 0.05,
    ...extra
  });
}

function disposeGroup(group) {
  if (!group) return;
  group.traverse(obj => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
      else obj.material.dispose();
    }
  });
}

function initThree() {
  const container = document.getElementById('canvas-container');
  scene = new THREE.Scene();
  clock = new THREE.Clock();

  camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.1, 140);
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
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
  dirLight.shadow.bias = -0.0005;
  dirLight.shadow.normalBias = 0.02;
  dirLight.shadow.camera.near = 4;
  dirLight.shadow.camera.far = 65;
  dirLight.shadow.camera.left = -18;
  dirLight.shadow.camera.right = 18;
  dirLight.shadow.camera.top = 18;
  dirLight.shadow.camera.bottom = -18;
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

function snapPetBehindPlayer() {
  if (!petGroup) return;
  petPos.set(
    playerPos.x - Math.sin(playerYaw) * 1.65,
    0,
    playerPos.z - Math.cos(playerYaw) * 1.65
  );
  petYaw = playerYaw;
  petGroup.position.copy(petPos);
  petGroup.rotation.y = petYaw;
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
  g.userData.turtleLegs = [];

  if (pet.id === 'turtle') {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 6), flatMat(pet.body));
    shell.scale.set(1.0, 0.65, 1.25);
    shell.position.y = 0.34;
    shell.castShadow = true;
    g.add(shell);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), flatMat(pet.accent));
    head.position.set(0, 0.32, 0.56);
    g.add(head);

    const legGeo = new THREE.BoxGeometry(0.18, 0.14, 0.24);
    const legMat = flatMat(pet.accent);
    [
      [-0.36, 0.12, 0.32],
      [0.36, 0.12, 0.32],
      [-0.36, 0.12, -0.32],
      [0.36, 0.12, -0.32]
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(lx, ly, lz);
      leg.castShadow = true;
      g.add(leg);
      g.userData.turtleLegs.push(leg);
    });

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), legMat);
    tail.position.set(0, 0.18, -0.62);
    tail.rotation.x = -Math.PI / 2.4;
    g.add(tail);
  } else if (['duck', 'rabbit', 'panda', 'frog'].includes(pet.id)) {
    const part = (geo, color, x, y, z) => {
      const mesh = new THREE.Mesh(geo, flatMat(color));
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      g.add(mesh);
      return mesh;
    };
    const ball = (r, color, x, y, z) => part(new THREE.SphereGeometry(r, 10, 8), color, x, y, z);
    if (pet.id === 'duck') {
      part(new THREE.SphereGeometry(0.34, 10, 8), pet.body, 0, 0.42, -0.04).scale.set(1, 0.85, 1.3);
      part(new THREE.SphereGeometry(0.22, 10, 8), pet.body, 0, 0.82, 0.26);
      part(new THREE.BoxGeometry(0.22, 0.08, 0.22), pet.accent, 0, 0.78, 0.52);
      part(new THREE.ConeGeometry(0.14, 0.3, 5), pet.body, 0, 0.56, -0.5).rotation.x = -0.9;
      [-1, 1].forEach(side => {
        part(new THREE.SphereGeometry(0.2, 8, 6), pet.ears, side * 0.3, 0.46, -0.08).scale.set(0.35, 0.7, 1.15);
        part(new THREE.SphereGeometry(0.035, 6, 5), 0x1b1714, side * 0.13, 0.88, 0.43);
        part(new THREE.BoxGeometry(0.16, 0.05, 0.24), pet.accent, side * 0.15, 0.04, 0.08);
        part(new THREE.BoxGeometry(0.06, 0.18, 0.06), pet.accent, side * 0.15, 0.13, 0);
      });
    } else if (pet.id === 'rabbit') {
      ball(0.32, pet.body, 0, 0.36, -0.05).scale.set(1, 0.9, 1.15);
      ball(0.24, pet.body, 0, 0.72, 0.24);
      ball(0.13, pet.accent, 0, 0.42, -0.44);
      [-1, 1].forEach(side => {
        ball(0.08, pet.ears, side * 0.11, 1.14, 0.2).scale.set(0.9, 3, 0.6);
        ball(0.04, 0x1b1714, side * 0.11, 0.78, 0.45);
        ball(0.11, pet.accent, side * 0.17, 0.09, 0.18).scale.set(1, 0.7, 1.5);
      });
    } else if (pet.id === 'panda') {
      ball(0.38, pet.body, 0, 0.45, -0.05);
      ball(0.29, pet.body, 0, 0.9, 0.2);
      part(new THREE.CylinderGeometry(0.36, 0.37, 0.22, 10), pet.ears, 0, 0.56, -0.02);
      ball(0.06, pet.ears, 0, 0.84, 0.48);
      ball(0.11, pet.body, 0, 0.42, -0.45);
      [-1, 1].forEach(side => {
        ball(0.11, pet.ears, side * 0.22, 1.15, 0.18);
        ball(0.08, pet.ears, side * 0.12, 0.95, 0.44);
        ball(0.025, 0xffffff, side * 0.12, 0.96, 0.52);
        ball(0.14, pet.ears, side * 0.28, 0.15, 0.14);
        ball(0.14, pet.ears, side * 0.28, 0.15, -0.24);
      });
    } else {
      ball(0.36, pet.body, 0, 0.32, 0).scale.set(1.1, 0.75, 1.1);
      ball(0.24, pet.accent, 0, 0.24, 0.16).scale.y = 0.6;
      [-1, 1].forEach(side => {
        ball(0.13, pet.body, side * 0.18, 0.62, 0.18);
        ball(0.055, 0x1b1714, side * 0.18, 0.65, 0.29);
        ball(0.17, pet.ears, side * 0.36, 0.16, -0.16).scale.set(0.8, 0.7, 1.4);
      });
    }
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
  scene.add(g);
  petGroup = g;
  snapPetBehindPlayer();
}

function updatePlayerAura() {
  if (!playerAuraRing) return;
  const activeId = getEquippedSetMagic();
  if (activeId && !state.disabledMagics[activeId] && RADICAL_MAGICS[activeId]) {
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
  return new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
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

function buildArchedDoorway(width, height, frameColor, glowColor = 0xf6d57a) {
  const g = new THREE.Group();
  const radius = width / 2;
  const pillarH = Math.max(0.8, height - radius);
  const frameMat = flatMat(frameColor);

  [-radius - 0.22, radius + 0.22].forEach(px => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.48, pillarH, 0.85), frameMat);
    pillar.position.set(px, pillarH / 2, 0);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    g.add(pillar);
  });

  const arch = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.22, 0.26, 8, 20, Math.PI), frameMat);
  arch.position.set(0, pillarH, 0);
  arch.castShadow = true;
  g.add(arch);

  const archShape = r => {
    const sh = new THREE.Shape();
    sh.moveTo(-r, 0);
    sh.lineTo(r, 0);
    sh.lineTo(r, pillarH);
    sh.absarc(0, pillarH, r, 0, Math.PI, false);
    sh.lineTo(-r, 0);
    return new THREE.ShapeGeometry(sh, 24);
  };
  const holeMat = new THREE.MeshBasicMaterial({ color: glowColor === null ? 0x4a3b34 : 0x0b0908, side: THREE.DoubleSide, fog: false });
  const hole = new THREE.Mesh(archShape(radius), holeMat);
  hole.position.z = -0.22;
  g.add(hole);

  if (glowColor !== null) {
    const glowMat = new THREE.MeshBasicMaterial({ color: glowColor, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
    const glow = new THREE.Mesh(archShape(radius), glowMat);
    glow.position.z = -0.18;
    g.add(glow);
  }

  return g;
}

function buildDungeonSeal(m) {
  const plane = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const x = c.getContext('2d');
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    draw(x);
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c), transparent: true, side: THREE.DoubleSide, depthWrite: false
    }));
  };
  const circle = (x, r, width, color) => {
    x.beginPath();
    x.arc(256, 256, r, 0, Math.PI * 2);
    x.lineWidth = width;
    x.strokeStyle = color;
    x.stroke();
  };

  const seal = plane(4.8, 4.8, x => {
    const veil = x.createRadialGradient(256, 256, 40, 256, 256, 300);
    veil.addColorStop(0, m.color + 'ee');
    veil.addColorStop(1, m.color + '33');
    x.fillStyle = veil;
    x.beginPath();
    x.arc(256, 256, 252, 0, Math.PI * 2);
    x.fill();
    x.beginPath();
    x.arc(256, 256, 130, 0, Math.PI * 2);
    x.fillStyle = '#1b1714';
    x.fill();
    circle(x, 130, 12, '#f6d57a');
    circle(x, 112, 3, '#f6d57a');
    x.fillStyle = '#b52b27';
    x.beginPath();
    x.arc(256, 256, 92, 0, Math.PI * 2);
    x.fill();
    circle(x, 80, 6, '#f6d57a');
    x.fillStyle = '#f6efe2';
    x.font = '900 104px "Noto Serif TC", serif';
    x.fillText(m.char, 256, 262);
  });

  const ring = plane(4.5, 4.5, x => {
    circle(x, 238, 6, '#f6d57a');
    circle(x, 172, 4, '#f6d57a');
    x.fillStyle = '#f6efe2';
    x.font = '700 38px "Noto Serif TC", serif';
    x.translate(256, 256);
    [...'封印禁制封印禁制'].forEach(ch => {
      x.fillText(ch, 0, -205);
      x.fillRect(74, -192, 7, 30);
      x.rotate(Math.PI / 4);
    });
  });
  ring.position.z = 0.04;
  seal.add(ring);
  return seal;
}

function createZodiacSignMesh(glyph, colorHex) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#231d19';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 112, 112);
  ctx.fillStyle = '#f6d57a';
  ctx.font = '900 76px "Noto Serif TC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 64, 68);
  const tex = new THREE.CanvasTexture(c);
  return new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.12),
    new THREE.MeshBasicMaterial({ map: tex })
  );
}

function buildZodiacStatueMesh(idx, col) {
  const g = new THREE.Group();
  const mat = flatMat(col);
  const dark = flatMat(0x231d19);
  const accent = flatMat(0xf6efe2);

  const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };

  const addLegs = (w, h, zF, zB, legMat = mat) => {
    [[-w, zF], [w, zF], [-w, zB], [w, zB]].forEach(([lx, lz]) => {
      add(new THREE.BoxGeometry(0.12, h, 0.12), legMat, lx, h / 2, lz);
    });
  };

  switch (idx) {
    case 0: // Rat (子)
      add(new THREE.SphereGeometry(0.28, 8, 6), mat, 0, 0.28, -0.05).scale.set(0.95, 0.85, 1.25);
      add(new THREE.ConeGeometry(0.16, 0.34, 6), mat, 0, 0.32, 0.34, Math.PI / 2);
      add(new THREE.SphereGeometry(0.04, 5, 4), dark, 0, 0.32, 0.52);
      [-0.16, 0.16].forEach(ex => add(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 8), flatMat(0xf2a7b5), ex, 0.52, 0.18, Math.PI / 2));
      add(new THREE.CylinderGeometry(0.025, 0.035, 0.65, 5), flatMat(0xf2a7b5), 0, 0.16, -0.58, Math.PI / 2.4);
      break;

    case 1: // Ox (丑)
      addLegs(0.2, 0.34, 0.26, -0.26);
      add(new THREE.BoxGeometry(0.56, 0.44, 0.82), mat, 0, 0.54, 0);
      add(new THREE.BoxGeometry(0.38, 0.36, 0.34), mat, 0, 0.72, 0.46);
      add(new THREE.BoxGeometry(0.32, 0.18, 0.16), flatMat(0xd6c7b2), 0, 0.62, 0.66);
      [-0.22, 0.22].forEach((hx, i) => add(new THREE.ConeGeometry(0.06, 0.32, 5), accent, hx, 0.94, 0.46, 0, 0, i === 0 ? 0.55 : -0.55));
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 4), mat, 0, 0.46, -0.5, -0.5);
      break;

    case 2: // Tiger (寅)
      addLegs(0.18, 0.34, 0.28, -0.28);
      add(new THREE.BoxGeometry(0.46, 0.38, 0.82), mat, 0, 0.52, 0);
      [-0.2, 0.02, 0.22].forEach(sz => add(new THREE.BoxGeometry(0.48, 0.39, 0.07), dark, 0, 0.52, sz));
      add(new THREE.SphereGeometry(0.24, 8, 6), mat, 0, 0.72, 0.46);
      [-0.16, 0.16].forEach(ex => add(new THREE.SphereGeometry(0.07, 6, 5), mat, ex, 0.92, 0.42));
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.62, 5), mat, 0, 0.56, -0.62, -0.85);
      break;

    case 3: // Rabbit (卯)
      add(new THREE.SphereGeometry(0.3, 8, 6), mat, 0, 0.32, -0.05).scale.set(0.95, 0.9, 1.2);
      add(new THREE.SphereGeometry(0.21, 8, 6), mat, 0, 0.64, 0.24);
      [-0.1, 0.1].forEach(ex => add(new THREE.SphereGeometry(0.07, 6, 5), mat, ex, 1.0, 0.2).scale.set(0.8, 3.0, 0.55));
      add(new THREE.SphereGeometry(0.12, 6, 5), accent, 0, 0.34, -0.44);
      break;

    case 4: // Dragon (辰)
      [[0, 0.36, -0.42, 0.18], [0.16, 0.42, -0.16, 0.2], [-0.14, 0.52, 0.12, 0.21], [0, 0.74, 0.36, 0.23]].forEach(([x, y, z, r]) => {
        add(new THREE.SphereGeometry(r, 7, 6), mat, x, y, z);
        add(new THREE.ConeGeometry(0.06, 0.18, 4), flatMat(0xfacc15), x, y + r + 0.06, z);
      });
      add(new THREE.BoxGeometry(0.26, 0.18, 0.34), mat, 0, 0.74, 0.58);
      [-0.12, 0.12].forEach((hx, i) => add(new THREE.ConeGeometry(0.04, 0.28, 4), flatMat(0xfacc15), hx, 0.98, 0.32, -0.3, 0, i === 0 ? 0.3 : -0.3));
      break;

    case 5: // Snake (巳)
      add(new THREE.TorusGeometry(0.32, 0.11, 7, 14), mat, 0, 0.12, 0, Math.PI / 2);
      add(new THREE.TorusGeometry(0.22, 0.09, 7, 12), mat, 0, 0.26, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.08, 0.1, 0.46, 6), mat, 0, 0.52, 0.18, 0.25);
      add(new THREE.SphereGeometry(0.14, 7, 6), mat, 0, 0.78, 0.26).scale.set(0.9, 0.7, 1.3);
      add(new THREE.BoxGeometry(0.04, 0.02, 0.18), flatMat(0xdc2626), 0, 0.74, 0.48);
      break;

    case 6: // Horse (午)
      addLegs(0.17, 0.46, 0.28, -0.28);
      add(new THREE.BoxGeometry(0.44, 0.36, 0.84), mat, 0, 0.62, 0);
      add(new THREE.BoxGeometry(0.22, 0.48, 0.26), mat, 0, 0.94, 0.34, 0.25);
      add(new THREE.BoxGeometry(0.22, 0.22, 0.42), mat, 0, 1.12, 0.52, 0.2);
      add(new THREE.BoxGeometry(0.08, 0.44, 0.12), dark, 0, 0.98, 0.2, 0.25);
      add(new THREE.ConeGeometry(0.09, 0.5, 5), dark, 0, 0.52, -0.52, -0.4);
      break;

    case 7: // Goat (未)
      addLegs(0.16, 0.34, 0.22, -0.22, dark);
      add(new THREE.DodecahedronGeometry(0.36, 0), mat, 0, 0.52, 0).scale.set(0.95, 0.85, 1.25);
      add(new THREE.BoxGeometry(0.24, 0.26, 0.32), mat, 0, 0.78, 0.42);
      add(new THREE.ConeGeometry(0.06, 0.18, 4), accent, 0, 0.58, 0.52, Math.PI);
      [-0.1, 0.1].forEach(hx => add(new THREE.ConeGeometry(0.045, 0.26, 5), dark, hx, 0.98, 0.34, -0.6));
      break;

    case 8: // Monkey (申)
      add(new THREE.SphereGeometry(0.28, 8, 6), mat, 0, 0.36, 0).scale.set(0.9, 1.15, 0.85);
      add(new THREE.SphereGeometry(0.22, 8, 6), mat, 0, 0.78, 0.08);
      add(new THREE.SphereGeometry(0.14, 7, 6), flatMat(0xf5c29b), 0, 0.74, 0.22);
      [-0.22, 0.22].forEach(ex => add(new THREE.SphereGeometry(0.08, 6, 5), flatMat(0xf5c29b), ex, 0.8, 0.08));
      add(new THREE.TorusGeometry(0.22, 0.04, 5, 12, Math.PI * 1.4), mat, 0, 0.42, -0.34, 0, Math.PI / 2);
      break;

    case 9: // Rooster (酉)
      add(new THREE.SphereGeometry(0.28, 8, 6), mat, 0, 0.42, 0).scale.set(0.85, 0.9, 1.2);
      add(new THREE.SphereGeometry(0.18, 7, 6), mat, 0, 0.76, 0.24);
      add(new THREE.ConeGeometry(0.07, 0.2, 4), flatMat(0xf59e0b), 0, 0.74, 0.44, Math.PI / 2);
      add(new THREE.BoxGeometry(0.06, 0.16, 0.22), flatMat(0xdc2626), 0, 0.96, 0.24);
      [-0.08, 0.08].forEach(lx => add(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 4), flatMat(0xf59e0b), lx, 0.12, 0.02));
      add(new THREE.ConeGeometry(0.16, 0.48, 5), flatMat(0x1e293b), 0, 0.68, -0.38, -0.65);
      break;

    case 10: // Dog (戌)
      addLegs(0.17, 0.34, 0.24, -0.24);
      add(new THREE.BoxGeometry(0.42, 0.34, 0.74), mat, 0, 0.5, 0);
      add(new THREE.BoxGeometry(0.32, 0.3, 0.34), mat, 0, 0.74, 0.38);
      add(new THREE.BoxGeometry(0.18, 0.14, 0.22), accent, 0, 0.68, 0.58);
      [-0.18, 0.18].forEach(ex => add(new THREE.BoxGeometry(0.08, 0.22, 0.12), dark, ex, 0.74, 0.34));
      add(new THREE.ConeGeometry(0.07, 0.36, 5), mat, 0, 0.74, -0.42, -0.5);
      break;

    case 11: // Pig (亥)
      addLegs(0.18, 0.24, 0.22, -0.22);
      add(new THREE.SphereGeometry(0.36, 8, 6), mat, 0, 0.44, 0).scale.set(1.05, 0.9, 1.25);
      add(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 8), flatMat(0xf9a8d4), 0, 0.46, 0.48, Math.PI / 2);
      [-0.2, 0.2].forEach((ex, i) => add(new THREE.BoxGeometry(0.14, 0.16, 0.06), mat, ex, 0.66, 0.32, 0.3, 0, i === 0 ? 0.3 : -0.3));
      add(new THREE.TorusGeometry(0.08, 0.025, 5, 10), flatMat(0xf9a8d4), 0, 0.48, -0.46);
      break;
  }

  return g;
}

function buildTopicLandscape(lv) {
  const pal = lv.palette;
  const title = lv.title.toLowerCase();

  if (lv.num === 5) {
    const zodiacs = [
      { g: '子', col: 0x64748b, hex: '#94a3b8' },
      { g: '丑', col: 0x5c4033, hex: '#a87c5a' },
      { g: '寅', col: 0xd97706, hex: '#f59e0b' },
      { g: '卯', col: 0xf1f5f9, hex: '#e2e8f0' },
      { g: '辰', col: 0x0f766e, hex: '#2dd4bf' },
      { g: '巳', col: 0x15803d, hex: '#4ade80' },
      { g: '午', col: 0x9a3412, hex: '#fb923c' },
      { g: '未', col: 0xd6d3d1, hex: '#f5f5f4' },
      { g: '申', col: 0x92400e, hex: '#d97706' },
      { g: '酉', col: 0xb91c1c, hex: '#f87171' },
      { g: '戌', col: 0xb45309, hex: '#fbbf24' },
      { g: '亥', col: 0xf472b6, hex: '#f9a8d4' }
    ];
    const clockRing = new THREE.Mesh(
      new THREE.RingGeometry(10.6, 11.4, 36),
      new THREE.MeshBasicMaterial({ color: 0xd49b27, side: THREE.DoubleSide })
    );
    clockRing.rotation.x = -Math.PI / 2;
    clockRing.position.set(0, 0.04, -1.5);
    worldGroup.add(clockRing);

    zodiacs.forEach((z, idx) => {
      const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
      const zx = Math.cos(a) * 11.0;
      const zz = -1.5 + Math.sin(a) * 11.0;
      const zg = new THREE.Group();
      zg.position.set(zx, 0, zz);
      zg.lookAt(0, 0, -1.5);

      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.35, 8), flatMat(pal.dark));
      ped.position.y = 0.17;
      zg.add(ped);

      const animal = buildZodiacStatueMesh(idx, z.col);
      animal.position.y = 0.34;
      zg.add(animal);

      const sign = createZodiacSignMesh(z.g, z.hex);
      sign.position.set(0, 1.88, 0);
      zg.add(sign);

      worldGroup.add(zg);
    });
    return;
  }

  if (title.includes('wood') || title.includes('flower') || title.includes('gentlemen')) {
    [[-12, 8], [12, 8], [-12, -10], [12, -10], [-5.5, -10.5], [5.5, -10.5]].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.2, 6), flatMat(0x6b4423));
      trunk.position.set(tx, 1.1, tz);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.35, 2.6, 7), flatMat(title.includes('flower') ? 0xd96b7a : 0x3b7a4a));
      canopy.position.set(tx, 3.0, tz);
      worldGroup.add(trunk, canopy);
    });
  } else if (title.includes('fire')) {
    [[-11.5, 9], [11.5, 9], [-11.5, -10.5], [11.5, -10.5]].forEach(([fx, fz]) => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.45, 0.9, 7), flatMat(0x2c2520));
      bowl.position.set(fx, 0.45, fz);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.25, 6), flatMat(0xff5a14, { emissive: 0xd9381e, emissiveIntensity: 0.7 }));
      flame.position.set(fx, 1.35, fz);
      worldGroup.add(bowl, flame);
    });
  } else if (title.includes('color')) {
    const hexes = [0x1f1f24, 0xf5f2eb, 0xc83b2b, 0xe07a24, 0xe8b923, 0x3b8c52, 0x26807c, 0x2c5da8, 0x7d3c98];
    hexes.forEach((c, i) => {
      const bx = -10 + i * 2.5;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 5), flatMat(0x4a3b2c));
      pole.position.set(bx, 1.8, -11.5);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.08), flatMat(c));
      flag.position.set(bx, 2.7, -11.5);
      worldGroup.add(pole, flag);
    });
  } else if (title.includes('direction')) {
    const compass = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.1, 24), new THREE.MeshBasicMaterial({ color: 0xd49b27, side: THREE.DoubleSide }));
    compass.rotation.x = -Math.PI / 2;
    compass.position.set(0, 0.05, -2.5);
    worldGroup.add(compass);
  } else if (title.includes('season')) {
    [[-11.5, 8.5, 0xf472b6], [11.5, 8.5, 0x22c55e], [-11.5, -10.5, 0xd97706], [11.5, -10.5, 0xe2e8f0]].forEach(([sx, sz, col]) => {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.0, 6), flatMat(0x5c3b2e));
      tr.position.set(sx, 1.0, sz);
      const top = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3, 0), flatMat(col));
      top.position.set(sx, 2.8, sz);
      worldGroup.add(tr, top);
    });
  }
}

function buildDecorations(pal) {
  const add = (geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    worldGroup.add(m);
    return m;
  };
  const wood = flatMat(0x5c3b2e), stone = flatMat(0x9a938a), red = flatMat(0xc0392b);
  const glow = flatMat(0xffc45c, { emissive: 0xff9d2e, emissiveIntensity: 0.8 });

  [[-4, -11.2], [4, -11.2], [-12.8, 3], [12.8, 3], [-4.5, 12.4], [4.5, 12.4]].forEach(([x, z]) => {
    add(new THREE.CylinderGeometry(0.08, 0.1, 2.6, 6), wood, x, 1.3, z);
    add(new THREE.SphereGeometry(0.36, 10, 8), red, x, 2.85, z).scale.y = 0.85;
    [2.52, 3.18].forEach(y => add(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 8), glow, x, y, z));
  });

  [[-9, -11], [9, -11], [-12.8, 11.5], [12.8, 11.5]].forEach(([x, z]) => {
    add(new THREE.CylinderGeometry(0.16, 0.28, 0.9, 6), stone, x, 0.45, z);
    add(new THREE.BoxGeometry(0.5, 0.42, 0.5), glow, x, 1.11, z);
    add(new THREE.ConeGeometry(0.62, 0.42, 4), stone, x, 1.53, z).rotation.y = Math.PI / 4;
  });

  const bamboo = flatMat(0x5a9a4a), leaf = flatMat(0x7bbf5a);
  [[-12.9, -7], [12.9, 7.5], [-12.9, 7.5]].forEach(([x, z]) => {
    [[0, 0, 3.4], [0.4, 0.3, 2.7], [-0.2, 0.55, 2.2]].forEach(([dx, dz, h]) => {
      add(new THREE.CylinderGeometry(0.09, 0.09, h, 6), bamboo, x + dx, h / 2, z + dz);
      add(new THREE.ConeGeometry(0.34, 0.7, 4), leaf, x + dx, h + 0.2, z + dz);
    });
  });

  [[-12.6, -11.3], [12.6, -11.3], [-10, 12.3], [10, 12.3]].forEach(([x, z]) => {
    add(new THREE.DodecahedronGeometry(0.55, 0), stone, x, 0.3, z).scale.y = 0.65;
    add(new THREE.DodecahedronGeometry(0.3, 0), leaf, x + 0.6, 0.15, z + 0.2);
  });
  [-7, 7].forEach(x => {
    add(new THREE.CylinderGeometry(0.06, 0.06, 3.4, 6), wood, x, 1.7, -11.4);
    add(new THREE.BoxGeometry(0.8, 1.8, 0.06), flatMat(pal.accent), x, 2.4, -11.28);
  });

  const bronze = flatMat(0x8a6d3b), jade = flatMat(0x2a7b76);

  [-3.5, 3.5].forEach(x => {
    add(new THREE.BoxGeometry(0.9, 0.4, 0.9), stone, x, 0.2, -10.7);
    add(new THREE.BoxGeometry(0.55, 0.65, 0.65), stone, x, 0.72, -10.75);
    add(new THREE.DodecahedronGeometry(0.4, 0), stone, x, 1.25, -10.55);
    add(new THREE.SphereGeometry(0.23, 8, 6), stone, x, 1.25, -10.25);
  });

  add(new THREE.CylinderGeometry(0.6, 0.42, 0.6, 8), bronze, -11.8, 0.55, -1.2);
  add(new THREE.CylinderGeometry(0.2, 0.34, 0.25, 6), bronze, -11.8, 0.12, -1.2);
  [-0.2, 0, 0.2].forEach(dx => {
    add(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 4), wood, -11.8 + dx, 1.15, -1.2);
    add(new THREE.SphereGeometry(0.05, 5, 4), glow, -11.8 + dx, 1.52, -1.2);
  });

  add(new THREE.BoxGeometry(1.1, 0.5, 0.8), wood, 11.8, 0.25, 1);
  const drum = add(new THREE.CylinderGeometry(0.65, 0.65, 0.8, 14), red, 11.8, 1.1, 1);
  drum.rotation.z = Math.PI / 2;
  [-0.42, 0.42].forEach(dx => {
    add(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 14), flatMat(0xf6efe2), 11.8 + dx, 1.1, 1).rotation.z = Math.PI / 2;
  });

  add(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 10), wood, -11.5, 0.75, 4.8);
  add(new THREE.CylinderGeometry(0.14, 0.24, 0.7, 6), wood, -11.5, 0.35, 4.8);
  add(new THREE.SphereGeometry(0.2, 8, 6), jade, -11.5, 0.98, 4.8);
  [[-1.1, 0], [1.1, 0], [0, 1.1]].forEach(([dx, dz]) => {
    add(new THREE.CylinderGeometry(0.28, 0.24, 0.45, 8), red, -11.5 + dx, 0.22, 4.8 + dz);
  });

  for (let i = 0; i < 3; i++) {
    const w = 1 - i * 0.2;
    add(new THREE.BoxGeometry(w * 0.9, 0.55, w * 0.9), red, 11.6, 0.28 + i * 0.8, 5.3);
    add(new THREE.ConeGeometry(w, 0.32, 4), jade, 11.6, 0.7 + i * 0.8, 5.3).rotation.y = Math.PI / 4;
  }

  [-3, 3].forEach(x => {
    add(new THREE.SphereGeometry(0.34, 10, 8), jade, x, 0.34, 11.4).scale.y = 1.1;
    add(new THREE.CylinderGeometry(0.2, 0.12, 0.32, 8), jade, x, 0.82, 11.4);
    add(new THREE.SphereGeometry(0.22, 6, 5), flatMat(0xe86f88), x, 1.14, 11.4);
  });
  [-8, 8].forEach(x => {
    add(new THREE.BoxGeometry(1.9, 0.14, 0.6), wood, x, 0.5, 12.2);
    [-0.75, 0.75].forEach(dx => add(new THREE.BoxGeometry(0.18, 0.44, 0.5), stone, x + dx, 0.22, 12.2));
  });
}

function buildFlagstonePaths(pal) {
  const rects = [[0, -0.8, 4.2, 25], [0, 0.2, 20, 2.8], [0, -7.8, 20, 2.8], [-8.2, -3.8, 2.6, 10.6], [8.2, -3.8, 2.6, 10.6]];
  const edgeMat = flatMat(pal.dark);
  rects.forEach(([x, z, w, d]) => {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.36, 0.06, d + 0.36), edgeMat);
    edge.position.set(x, -0.01, z);
    edge.receiveShadow = true;
    worldGroup.add(edge);
  });

  const cell = 0.7;
  const spots = [];
  for (let j = -19; j <= 17; j++) {
    for (let i = -15; i <= 15; i++) {
      const x = i * cell + (j % 2 ? cell / 2 : 0);
      const z = j * cell;
      if (rects.some(([rx, rz, w, d]) => Math.abs(x - rx) <= w / 2 - 0.2 && Math.abs(z - rz) <= d / 2 - 0.2)) {
        spots.push([x, z, Math.abs(i * 7 + j * 13) % 3]);
      }
    }
  }

  const stones = new THREE.InstancedMesh(new THREE.BoxGeometry(cell - 0.07, 0.04, cell - 0.07), flatMat(0xffffff), spots.length);
  const spot = new THREE.Object3D();
  spots.forEach(([x, z, shade], n) => {
    spot.position.set(x, 0.018, z);
    spot.updateMatrix();
    stones.setMatrixAt(n, spot.matrix);
    stones.setColorAt(n, new THREE.Color(pal.tile).offsetHSL(0, 0, (shade - 1) * 0.045));
  });
  stones.receiveShadow = true;
  worldGroup.add(stones);
}

function buildFloor3D(lv) {
  if (worldGroup) {
    disposeGroup(worldGroup);
    scene.remove(worldGroup);
  }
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

  buildFlagstonePaths(pal);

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

  const themeTitle = lv.title.toLowerCase();
  const hasFireTheme  = themeTitle.includes('fire')  || themeTitle.includes('five elements');
  const hasEarthTheme = themeTitle.includes('earth') || themeTitle.includes('rock') || themeTitle.includes('five elements');

  if (hasFireTheme) {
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

  if (hasEarthTheme) {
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

  [-2.9, 2.9].forEach(sx => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.2, 5.8), wallMat);
    rail.position.set(sx, 1.6, -16.4);
    rail.castShadow = true;
    worldGroup.add(rail);
  });

  const summitArch = buildArchedDoorway(4.2, 4.4, pal.dark, null);
  summitArch.position.set(0, 2.56, -19.2);
  worldGroup.add(summitArch);

  buildTopicLandscape(lv);
  buildDecorations(pal);

  hiddenBarrierMesh = null;
  hiddenPortalPos = null;
  hiddenReqMagic = null;
  inHiddenLevel = false;

  if (lv.num % 3 === 0) {
    const magicOrder = ['water', 'fire', 'wood', 'earth'];
    hiddenReqMagic = magicOrder[(Math.floor(lv.num / 3) - 1) % magicOrder.length];
    const mInfo = RADICAL_MAGICS[hiddenReqMagic];
    hiddenPortalPos = new THREE.Vector3(13.0, 0, -3.8);

    const secretArch = buildArchedDoorway(2.8, 3.8, pal.dark, 0xf6d57a);
    secretArch.rotation.y = -Math.PI / 2;
    secretArch.position.set(13.45, 0, -3.8);
    worldGroup.add(secretArch);

    hiddenBarrierMesh = buildDungeonSeal(mInfo);
    hiddenBarrierMesh.position.set(12.2, 1.9, -3.8);
    hiddenBarrierMesh.rotation.y = -Math.PI / 2;
    worldGroup.add(hiddenBarrierMesh);
  }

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
  playerYaw = Math.PI;
  playerVelY = 0;
  isGrounded = true;
  walkBlend = 0;
  playerGroup.position.copy(playerPos);
  playerGroup.rotation.y = playerYaw;
  snapPetBehindPlayer();
  closeDialogue();
  updatePlayerAura();
  updateSpiritVisibility();
}

function fadeTeleport(kicker, title, onMidpoint) {
  if (isTransitioning) return;
  isTransitioning = true;
  playerTargetPos = null;
  closeDialogue();

  const overlay = document.getElementById('fade-overlay');
  const numEl = document.getElementById('fade-tier-num');
  const titleEl = document.getElementById('fade-tier-title');
  if (numEl) numEl.textContent = kicker;
  if (titleEl) titleEl.textContent = title;

  if (overlay) {
    overlay.classList.remove('opacity-0');
    overlay.classList.add('opacity-100');
  }

  setTimeout(() => {
    onMidpoint();
    setTimeout(() => {
      if (overlay) {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
      }
      isTransitioning = false;
    }, 350);
  }, 450);
}

function enterHiddenLevel(magicId) {
  const def = HIDDEN_LEVELS[magicId] || HIDDEN_LEVELS.water;
  fadeTeleport('HIDDEN DUNGEON', def.title, () => {
    inHiddenLevel = true;
    activeHiddenDef = def;
    hiddenTreasureCollected = false;

    if (worldGroup) {
      disposeGroup(worldGroup);
      scene.remove(worldGroup);
    }
    worldGroup = new THREE.Group();
    npcs = []; machines = []; floatingRunes = []; hazards = [];

    const pal = def.palette;
    const ls = getLevelState();
    scene.background = new THREE.Color(pal.sky);
    scene.fog = new THREE.FogExp2(pal.fog, 0.022);

    groundPlane = new THREE.Mesh(new THREE.BoxGeometry(20, 0.5, 20), flatMat(pal.floor));
    groundPlane.position.y = -0.25;
    groundPlane.receiveShadow = true;
    worldGroup.add(groundPlane);

    const words = def.words || [];
    const runeGroup = new THREE.Group();
    runeGroup.position.set(0, 0, -2.0);
    words.forEach((w, idx) => {
      const mag = getWordMagic(w);
      const runeMesh = create3DFloatingRune(w.glyph, mag.color, false);
      runeMesh.visible = !ls.discovered.includes(w.id);
      const a = (idx / Math.max(1, words.length)) * Math.PI * 2;
      runeMesh.position.set(Math.cos(a) * 2.8, 1.55, Math.sin(a) * 2.8);
      runeMesh.userData = { baseY: 1.55, phase: idx * 1.4, spinSpeed: 1.25, word: w };
      runeGroup.add(runeMesh);
      floatingRunes.push(runeMesh);
    });
    worldGroup.add(runeGroup);
    machines.push({ group: runeGroup, runes: floatingRunes, partIdx: -1, pos: new THREE.Vector3(0, 0, -2.0) });

    hiddenTreasureMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      flatMat(0xf6d57a, { emissive: 0xd49b27, emissiveIntensity: 0.7 })
    );
    hiddenTreasureMesh.position.set(0, 1.6, -2.0);
    hiddenTreasureMesh.castShadow = true;
    worldGroup.add(hiddenTreasureMesh);

    hiddenExitPos = new THREE.Vector3(0, 0, 8.6);
    const exitArch = buildArchedDoorway(2.8, 3.8, pal.dark, 0xf6d57a);
    exitArch.position.set(0, 0, 9.4);
    worldGroup.add(exitArch);

    scene.add(worldGroup);

    playerPos.set(0, 0, 5.8);
    playerYaw = Math.PI;
    playerGroup.position.copy(playerPos);
    playerGroup.rotation.y = playerYaw;
    snapPetBehindPlayer();
    showToast(`Entered ${def.title}! Collect the rare runes & relic.`);
  });
}

function exitHiddenLevel() {
  const lv = getLevel();
  fadeTeleport(`TIER ${lv.num}`, lv.title, () => {
    inHiddenLevel = false;
    activeHiddenDef = null;
    buildFloor3D(lv);

    playerPos.set(10.2, 0, -3.8);
    playerYaw = -Math.PI / 2;
    playerGroup.position.copy(playerPos);
    playerGroup.rotation.y = playerYaw;
    snapPetBehindPlayer();
    showToast('Returned to the dungeon entrance.');
  });
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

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
  const allValidated = ls.validatedParts.length >= lv.parts.length && gatePendingLevel !== lv.num;
  const inGateCorridor = !inHiddenLevel && allValidated && Math.abs(playerPos.x) < 2.4;

  if (inHiddenLevel) {
    playerPos.x = Math.max(-9.0, Math.min(9.0, playerPos.x));
    playerPos.z = Math.max(-9.0, Math.min(9.0, playerPos.z));
  } else {
    playerPos.x = Math.max(-13.2, Math.min(13.2, playerPos.x));
    playerPos.z = Math.max(inGateCorridor ? -18.2 : -11.8, Math.min(12.2, playerPos.z));
  }

  if (!inHiddenLevel && hiddenBarrierMesh && hiddenPortalPos) {
    const canPass = getEquippedSetMagic() === hiddenReqMagic;
    hiddenBarrierMesh.material.opacity = canPass ? 0.18 : 0.95;
    const sealRing = hiddenBarrierMesh.children[0];
    sealRing.material.opacity = canPass ? 0.25 : 1;
    sealRing.rotation.z += dt * (canPass ? 1.6 : 0.35);
    const dz = playerPos.z - hiddenPortalPos.z;
    if (!canPass && playerPos.x > 11.4 && Math.abs(dz) < 2.4) {
      if (playerPos.x - 11.4 < 2.4 - Math.abs(dz)) playerPos.x = 11.4;
      else playerPos.z = hiddenPortalPos.z + (dz < 0 ? -2.4 : 2.4);
      playerTargetPos = null;
    } else if (canPass && playerPos.x > 12.6 && Math.abs(playerPos.z - hiddenPortalPos.z) < 2.0) {
      enterHiddenLevel(hiddenReqMagic);
      return;
    }
  } else if (inHiddenLevel) {
    if (hiddenTreasureMesh && !hiddenTreasureCollected) {
      hiddenTreasureMesh.rotation.y = elapsed * 2.2;
      if (Math.hypot(playerPos.x, playerPos.z + 2.0) < 2.0) {
        hiddenTreasureCollected = true;
        hiddenTreasureMesh.visible = false;
        addGold(activeHiddenDef.reward);
        SoundFX.sparkle();
        showToast(`Claimed +${activeHiddenDef.reward} Gold! Walk south to exit.`);
      }
    }
    if (hiddenExitPos && Math.hypot(playerPos.x - hiddenExitPos.x, playerPos.z - hiddenExitPos.z) < 1.8) {
      exitHiddenLevel();
      return;
    }
  }

  const groundY = (inGateCorridor && playerPos.z < -13.6)
    ? Math.min(2.56, Math.max(0, (-13.6 - playerPos.z) * 0.47))
    : 0;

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
    let petMoving = false;
    if (pdist > 0.35) {
      const pstep = Math.min(pdist, (speed * petSpeedMult) * dt);
      petPos.x += (pdx / pdist) * pstep;
      petPos.z += (pdz / pdist) * pstep;
      petYaw = Math.atan2(pdx, pdz);
      petBobTime += dt * (hasActiveMagic('person') ? 15 : 12);
      petMoving = true;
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

    petGroup.rotation.z = (state.equippedPet === 'duck' && petMoving) ? Math.sin(petBobTime) * 0.16 : 0;

    const turtleLegs = petGroup.userData.turtleLegs;
    if (turtleLegs && turtleLegs.length === 4) {
      const swing = petMoving ? Math.sin(petBobTime * 1.4) * 0.42 : 0;
      turtleLegs[0].rotation.x = swing;
      turtleLegs[1].rotation.x = -swing;
      turtleLegs[2].rotation.x = -swing;
      turtleLegs[3].rotation.x = swing;
    }
  }

  const camX = playerPos.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
  const camY = playerPos.y + 1.6 + Math.sin(camPitch) * camDist;
  const camZ = playerPos.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
  _camGoal.set(camX, camY, camZ);
  camera.position.lerp(_camGoal, Math.min(1, dt * 8));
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
    _flyTarget.set(playerPos.x, playerPos.y + 1.05, playerPos.z);
    fr.mesh.position.lerpVectors(fr.start, _flyTarget, ease);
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

  floatingRunes.forEach(r => {
    if (!r.visible) return;
    r.getWorldPosition(_runeWorldPos);
    const dist = Math.hypot(playerPos.x - _runeWorldPos.x, playerPos.z - _runeWorldPos.z);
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
  if (!_interactBtnEl) {
    _interactBtnEl = document.getElementById('btn-interact');
    _interactLabelEl = document.getElementById('btn-interact-label');
  }
  const nextLabel = (closestTarget && !state.activeNpcId) ? closestTarget.label : '';
  if (nextLabel !== _lastInteractText) {
    _lastInteractText = nextLabel;
    if (nextLabel) {
      _interactLabelEl.textContent = nextLabel;
      _interactBtnEl.classList.remove('hidden');
    } else {
      _interactBtnEl.classList.add('hidden');
    }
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