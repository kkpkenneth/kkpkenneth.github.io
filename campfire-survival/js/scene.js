"use strict";

// Module: js/scene.js
// Three.js scene, limited-visibility lighting & fog, player lantern, 12-biome ground, campfire, groups, build ghost, and Mage targeting ring

// =========================================================================
// 6. THREE.JS SCENE, LIMITED-VISIBILITY LIGHTING & 12-BIOME WORLD
// =========================================================================
const container = document.getElementById("canvas-container");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040711);
scene.fog = new THREE.Fog(0x040711, 18, 44);

const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.5, 260);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.domElement.classList.add("three-canvas");
container.appendChild(renderer.domElement);

// Dim ambient & moonlight so the world feels dark beyond the campfire and player's lantern
const hemiLight = new THREE.HemisphereLight(0x475569, 0x090d16, 0.28);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xcbd5e1, 0.26);
dirLight.position.set(36, 68, 30);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.bias = -0.0005;
dirLight.shadow.normalBias = 0.04;
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 210;
dirLight.shadow.camera.left = -95;
dirLight.shadow.camera.right = 95;
dirLight.shadow.camera.top = 95;
dirLight.shadow.camera.bottom = -95;
scene.add(dirLight);

// Player Personal Lantern Light (illuminates immediate surroundings)
const playerLight = new THREE.PointLight(0xffedd5, 2.0, 26, 1.5);
playerLight.position.set(0, 3.2, 7);
scene.add(playerLight);

// 12-Biome Ground Sectors
const groundGroup = new THREE.Group();
const baseDisk = new THREE.Mesh(
  new THREE.CircleGeometry(WORLD_RADIUS + 6, 72),
  new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.96 })
);
baseDisk.rotation.x = -Math.PI / 2;
baseDisk.receiveShadow = true;
groundGroup.add(baseDisk);

const wedgeArc = (Math.PI * 2) / BIOMES.length;
BIOMES.forEach((b, idx) => {
  const startAngle = -((idx + 1) * wedgeArc);
  const wedge = new THREE.Mesh(
    new THREE.CircleGeometry(WORLD_RADIUS + 1.5, 10, startAngle, wedgeArc),
    new THREE.MeshStandardMaterial({
      color: b.ground, roughness: 0.92,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    })
  );
  wedge.rotation.x = -Math.PI / 2;
  wedge.position.y = 0.03;
  wedge.receiveShadow = true;
  groundGroup.add(wedge);
});

const clearing = new THREE.Mesh(
  new THREE.CircleGeometry(16, 40),
  new THREE.MeshStandardMaterial({
    color: 0x263447, roughness: 0.9,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
  })
);
clearing.rotation.x = -Math.PI / 2;
clearing.position.y = 0.06;
clearing.receiveShadow = true;
groundGroup.add(clearing);
scene.add(groundGroup);

// Central Campfire 3D Model
const campfireGroup = new THREE.Group();
const logMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
for (let i = 0; i < 4; i++) {
  const log = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 2.4, 7), logMat);
  log.rotation.z = Math.PI / 2;
  log.rotation.y = (i * Math.PI) / 4;
  log.position.y = 0.22;
  log.castShadow = true;
  campfireGroup.add(log);
}
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2;
  const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), stoneMat);
  st.position.set(Math.cos(a) * 1.45, 0.22, Math.sin(a) * 1.45);
  st.castShadow = true;
  campfireGroup.add(st);
}
const flameOuter = new THREE.Mesh(
  new THREE.ConeGeometry(0.85, 2.1, 8),
  new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.88 })
);
flameOuter.position.y = 1.15;
const flameInner = new THREE.Mesh(
  new THREE.ConeGeometry(0.48, 1.35, 8),
  new THREE.MeshBasicMaterial({ color: 0xfef08a })
);
flameInner.position.y = 0.85;
const campfireHalo = new THREE.Mesh(
  new THREE.TorusGeometry(2.1, 0.08, 8, 32),
  new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.5 })
);
campfireHalo.rotation.x = Math.PI / 2;
campfireHalo.position.y = 2.5;
campfireHalo.visible = false;

const fireLight = new THREE.PointLight(0xff8c2b, 2.6, 36, 1.5);
fireLight.position.set(0, 2.6, 0);
campfireGroup.add(flameOuter, flameInner, campfireHalo, fireLight);
scene.add(campfireGroup);

// Dynamic Scene Containers
const worldPropsGroup = new THREE.Group();
const gemShrinesGroup = new THREE.Group();
const hiddenKeysGroup = new THREE.Group();
const structuresGroup = new THREE.Group();
const mobsGroup = new THREE.Group();
const dropsGroup = new THREE.Group();
const fxGroup = new THREE.Group();
const selectionVisualsGroup = new THREE.Group();
scene.add(worldPropsGroup, gemShrinesGroup, hiddenKeysGroup, structuresGroup, mobsGroup, dropsGroup, fxGroup, selectionVisualsGroup);

// 3D Placement Preview Ghost
const ghostGroup = new THREE.Group();
ghostGroup.visible = false;
const ghostRangeRing = new THREE.Mesh(
  new THREE.RingGeometry(1, 1.18, 40),
  new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
);
ghostRangeRing.rotation.x = -Math.PI / 2;
ghostRangeRing.position.y = 0.12;
ghostGroup.add(ghostRangeRing);
let ghostTowerMesh = null;
scene.add(ghostGroup);

// Mage Q Meteor Storm Ground Targeting Ring
const meteorTargetRing = new THREE.Group();
meteorTargetRing.visible = false;
const meteorOuter = new THREE.Mesh(
  new THREE.RingGeometry(8.1, 8.6, 48),
  new THREE.MeshBasicMaterial({ color: 0xc084fc, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
);
meteorOuter.rotation.x = -Math.PI / 2;
meteorOuter.position.y = 0.14;
const meteorFill = new THREE.Mesh(
  new THREE.CircleGeometry(8.1, 48),
  new THREE.MeshBasicMaterial({ color: 0xa855f7, side: THREE.DoubleSide, transparent: true, opacity: 0.18 })
);
meteorFill.rotation.x = -Math.PI / 2;
meteorFill.position.y = 0.12;
meteorTargetRing.add(meteorOuter, meteorFill);
scene.add(meteorTargetRing);