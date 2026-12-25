"use strict";

// Module: js/world.js
// World generation: 12 locked shrines, keys hidden in other random zones, 12 Boss Guardians + 4 Minions each, 72 trees, 48 3x-scaled mineable stones, and 18 chests

const gemShrineMeshes = [];
const hiddenKeyMeshes = [];

function createKey3DMesh(colorHex) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: colorHex, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 });
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 8, 16), mat);
  bow.position.y = 0.85;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.75, 8), mat);
  shaft.position.y = 0.35;
  const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.08), mat);
  tooth1.position.set(0.14, 0.12, 0);
  const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.08), mat);
  tooth2.position.set(0.11, 0.28, 0);
  g.add(bow, shaft, tooth1, tooth2);
  return g;
}

function buildBiomeTreeMesh(b) {
  const tg = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: b.prop === "cactus" ? 0x15803d : 0x78350f, roughness: 0.9 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 2.3, 7), trunkMat);
  trunk.position.y = 1.15; trunk.castShadow = true;
  tg.add(trunk);

  if (b.prop === "cactus") {
    [[-1, 1.35, 0.85], [1, 1.05, 0.75]].forEach(([side, armY, armH]) => {
      const horiz = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.62, 6), trunkMat);
      horiz.rotation.z = Math.PI / 2;
      horiz.position.set(side * 0.45, armY, 0);
      horiz.castShadow = true;
      const vert = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, armH, 6), trunkMat);
      vert.position.set(side * 0.72, armY + armH * 0.45, 0);
      vert.castShadow = true;
      tg.add(horiz, vert);
    });
  } else {
    const leafColor =
      b.prop === "snowpine" ? 0xe0f2fe :
      b.prop === "sakura" ? 0xf9a8d4 :
      b.prop === "autumn" ? 0xf97316 :
      b.prop === "crystal" ? 0xc084fc :
      b.prop === "basalt" || b.prop === "spire" ? 0x475569 :
      b.prop === "coral" ? 0x2dd4bf : 0x16a34a;
    const foliage = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 3.1, 7),
      new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.8 })
    );
    foliage.position.y = 3.2; foliage.castShadow = true;
    tg.add(foliage);
  }
  return tg;
}

function buildStoneNodeMesh() {
  const sg = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85, flatShading: true });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75, flatShading: true });
  // 3x larger overworld stone cluster
  const main = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 0), rockMat);
  main.scale.set(1.18, 0.85, 1.05);
  main.position.y = 0.48; main.castShadow = true; main.receiveShadow = true;
  const sub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.39, 0), accentMat);
  sub.position.set(0.42, 0.3, 0.24); sub.castShadow = true;
  sg.add(main, sub);
  return sg;
}

function createBossTypeForBiome(b) {
  return {
    colorName: b.name,
    species: b.bossName || "Guardian",
    color: b.gemColor,
    hex: b.hex,
    hp: 460,
    speed: 4.1,
    dmg: 280,
    scale: 1.65,
    gold: 50,
    xp: 75,
    feature: "boss"
  };
}

function generateWorld() {
  while (worldPropsGroup.children.length) worldPropsGroup.remove(worldPropsGroup.children[0]);
  while (gemShrinesGroup.children.length) gemShrinesGroup.remove(gemShrinesGroup.children[0]);
  while (hiddenKeysGroup.children.length) hiddenKeysGroup.remove(hiddenKeysGroup.children[0]);
  gemShrineMeshes.length = 0;
  hiddenKeyMeshes.length = 0;
  state.trees = [];
  state.stones = [];
  state.chests = [];
  state.riddlesUnlocked = BIOMES.map(() => false);
  state.keyRiddles = BIOMES.map(() => "");

  const n = BIOMES.length;
  const randomZones = BIOMES.map((_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [randomZones[i], randomZones[j]] = [randomZones[j], randomZones[i]];
  }
  for (let i = 0; i < n; i++) {
    if (randomZones[i] === i) {
      const swapIdx = (i + 1) % n;
      [randomZones[i], randomZones[swapIdx]] = [randomZones[swapIdx], randomZones[i]];
    }
  }

  BIOMES.forEach((b, idx) => {
    const angle = (idx + 0.5) * wedgeArc;
    const dist = WORLD_RADIUS - 14;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;

    const sg = new THREE.Group();
    sg.position.set(x, 0, z);
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.7, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
    );
    ped.position.y = 0.45;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshStandardMaterial({ color: b.gemColor, emissive: b.gemColor, emissiveIntensity: 0.65, roughness: 0.2 })
    );
    gem.position.y = 2.1;
    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 0),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: true, transparent: true, opacity: 0.75 })
    );
    cage.position.y = 2.1;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.45, 34, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: b.gemColor, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    beam.position.y = 17;
    sg.add(ped, gem, cage, beam);
    gemShrinesGroup.add(sg);
    gemShrineMeshes.push({ group: sg, gem, cage, beam, x, z, idx });

    const zIdx = randomZones[idx];
    const zBiome = BIOMES[zIdx];
    const randFrac = 0.2 + Math.random() * 0.6;
    const randDist = 24 + Math.random() * 44;
    const keyAng = (zIdx + randFrac) * wedgeArc;
    const kx = Math.cos(keyAng) * randDist;
    const kz = Math.sin(keyAng) * randDist;

    const ringDesc = randDist < 38 ? "inner ring near the camp" : randDist < 54 ? "middle reaches" : "outer wilds";
    state.keyRiddles[idx] = `Travel to the ${zBiome.name} — chop a tree in its ${ringDesc} to uncover the ${b.name} Key.`;

    const keyTree = buildBiomeTreeMesh(zBiome);
    keyTree.position.set(kx, 0, kz);
    worldPropsGroup.add(keyTree);
    state.trees.push({ id: uid("tree"), x: kx, z: kz, hp: 55, maxHp: 55, mesh: keyTree, respawn: 0, keyIdx: idx });

    const km = createKey3DMesh(b.gemColor);
    km.position.set(kx, 1.6, kz);
    km.visible = false;
    hiddenKeysGroup.add(km);
    hiddenKeyMeshes.push({ mesh: km, x: kx, z: kz, idx, revealed: false, fallAnim: null });

    if (isAuthority()) {
      const bx = Math.cos(angle) * (dist - 5.5);
      const bz = Math.sin(angle) * (dist - 5.5);
      const bossType = createBossTypeForBiome(b);
      const bMesh = createMobMesh(bossType);
      bMesh.position.set(bx, 0, bz);
      mobsGroup.add(bMesh);
      state.mobs.push({
        id: uid("boss"), typeIdx: -1, biomeIdx: idx, isBoss: true, isMinion: false,
        homeX: bx, homeZ: bz, type: bossType,
        x: bx, z: bz, hp: bossType.hp, maxHp: bossType.hp,
        moving: false, walkPhase: 0, atkCd: 0,
        poisonTimer: 0, slowTimer: 0, stunTimer: 0, hitFlash: 0,
        mesh: bMesh
      });

      const minionTypeIdx = (idx + 2) % MOB_TYPES.length;
      const minionType = MOB_TYPES[minionTypeIdx];
      for (let m = 0; m < 4; m++) {
        const mAng = (m / 4) * Math.PI * 2 + angle;
        const mx = bx + Math.cos(mAng) * 4.4;
        const mz = bz + Math.sin(mAng) * 4.4;
        const mMesh = createMobMesh(minionType);
        mMesh.position.set(mx, 0, mz);
        mobsGroup.add(mMesh);
        state.mobs.push({
          id: uid("minion"), typeIdx: minionTypeIdx, biomeIdx: idx, isBoss: false, isMinion: true,
          homeX: mx, homeZ: mz, type: minionType,
          x: mx, z: mz, hp: minionType.hp, maxHp: minionType.hp,
          moving: false, walkPhase: 0, atkCd: 0,
          poisonTimer: 0, slowTimer: 0, stunTimer: 0, hitFlash: 0,
          mesh: mMesh
        });
      }
    }
  });

  // 72 Biome Trees / Props
  for (let i = 0; i < 72; i++) {
    const bIdx = i % BIOMES.length;
    const b = BIOMES[bIdx];
    const baseAng = (bIdx + 0.15 + ((i * 0.37) % 0.7)) * wedgeArc;
    const dist = 20 + ((i * 19.3) % (WORLD_RADIUS - 30));
    const x = Math.cos(baseAng) * dist;
    const z = Math.sin(baseAng) * dist;

    const tg = buildBiomeTreeMesh(b);
    tg.position.set(x, 0, z);
    worldPropsGroup.add(tg);
    state.trees.push({ id: uid("tree"), x, z, hp: 45, maxHp: 45, mesh: tg, respawn: 0, keyIdx: -1 });
  }

  // 48 Randomly Scattered Mineable Stones
  let attempts = 0;
  while (state.stones.length < 48 && attempts < 600) {
    attempts++;
    const ang = Math.random() * Math.PI * 2;
    const dist = 17 + Math.sqrt(Math.random()) * (WORLD_RADIUS - 25);
    const x = Math.cos(ang) * dist;
    const z = Math.sin(ang) * dist;
    if (state.stones.some(s => Math.hypot(s.x - x, s.z - z) < 6.5)) continue;

    const sm = buildStoneNodeMesh();
    sm.position.set(x, 0, z);
    sm.rotation.y = Math.random() * Math.PI * 2;
    worldPropsGroup.add(sm);
    state.stones.push({ id: uid("stone"), x, z, hp: 65, maxHp: 65, mesh: sm, respawn: 0 });
  }

  // 18 Treasure Chests
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + 0.18;
    const dist = 26 + ((i * 23) % (WORLD_RADIUS - 36));
    const x = Math.cos(ang) * dist;
    const z = Math.sin(ang) * dist;
    const cg = new THREE.Group();
    cg.position.set(x, 0, z);
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.78), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 }));
    box.position.y = 0.36; box.castShadow = true;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.14, 0.82), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 }));
    trim.position.y = 0.52;
    cg.add(box, trim);
    worldPropsGroup.add(cg);
    state.chests.push({ id: uid("chest"), x, z, opened: false, mesh: cg });
  }
}