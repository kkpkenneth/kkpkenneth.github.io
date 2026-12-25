"use strict";

// Module: js/world.js
// World generation: 12 locked gem shrines, 12 hidden keys, 72 trees/props, 18 chests

// =========================================================================
// 8. WORLD GENERATION (12 Locked Gem Shrines, 12 Hidden Keys, Trees, Chests)
// =========================================================================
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

function generateWorld() {
  while (worldPropsGroup.children.length) worldPropsGroup.remove(worldPropsGroup.children[0]);
  while (gemShrinesGroup.children.length) gemShrinesGroup.remove(gemShrinesGroup.children[0]);
  while (hiddenKeysGroup.children.length) hiddenKeysGroup.remove(hiddenKeysGroup.children[0]);
  gemShrineMeshes.length = 0;
  hiddenKeyMeshes.length = 0;
  state.trees = [];
  state.chests = [];

  // 12 Locked Biome Gem Shrines + 12 Hidden Keys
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

    // Translucent Energy Lock Cage around Gem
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

    // Hidden Key at the Riddle's Polar Location
    const keyAng = (idx + b.keyFrac) * wedgeArc;
    const kx = Math.cos(keyAng) * b.keyDist;
    const kz = Math.sin(keyAng) * b.keyDist;
    const km = createKey3DMesh(b.gemColor);
    km.position.set(kx, 0.5, kz);
    hiddenKeysGroup.add(km);
    hiddenKeyMeshes.push({ mesh: km, x: kx, z: kz, idx });
  });

  // 72 Biome Trees / Props
  for (let i = 0; i < 72; i++) {
    const bIdx = i % BIOMES.length;
    const b = BIOMES[bIdx];
    const baseAng = (bIdx + 0.15 + ((i * 0.37) % 0.7)) * wedgeArc;
    const dist = 20 + ((i * 19.3) % (WORLD_RADIUS - 30));
    const x = Math.cos(baseAng) * dist;
    const z = Math.sin(baseAng) * dist;

    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.36, 2.3, 7),
      new THREE.MeshStandardMaterial({ color: b.prop === "cactus" ? 0x15803d : 0x78350f, roughness: 0.9 })
    );
    trunk.position.y = 1.15; trunk.castShadow = true;
    tg.add(trunk);

    if (b.prop !== "cactus") {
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
    worldPropsGroup.add(tg);
    state.trees.push({ id: uid("tree"), x, z, hp: 45, maxHp: 45, mesh: tg, respawn: 0 });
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
