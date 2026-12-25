"use strict";

// Module: js/models.js
// 3D procedural meshes & walking animations for weapons, survivors, towers, and mobs

// =========================================================================
// 7. 3D MODELS: WEAPONS, SURVIVORS (WITH WALK LIMBS), TOWERS & MOBS
// =========================================================================
function buildWeaponMesh(key) {
  const g = new THREE.Group();
  const def = WEAPON_DEFS[key] || WEAPON_DEFS.club;
  const mat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.4, metalness: 0.35 });
  if (key === "axe") {
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.25, 7), handleMat);
    handle.position.y = 0.45;
    handle.rotation.x = Math.PI / 3;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.38), mat);
    head.position.set(0, 0.72, 0.42);
    head.rotation.x = Math.PI / 3;
    g.add(handle, head);
    g.rotation.y = Math.PI;
  } else if (def.type === "melee") {
    const bladeLen = key === "spear" ? 1.85 : key === "katana" ? 1.6 : 1.15;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, bladeLen, 0.13), mat);
    blade.position.y = bladeLen * 0.42;
    blade.rotation.x = Math.PI / 3;
    g.add(blade);
  } else {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.05, 8), mat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = 0.48;
    g.add(barrel);
  }
  return g;
}

function createSurvivorMesh(custom, weaponKey) {
  const g = new THREE.Group();
  const outfitMat = new THREE.MeshStandardMaterial({ color: custom.outfit, roughness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: custom.skin, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.48), outfitMat);
  torso.position.y = 1.15;
  torso.castShadow = true;

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), skinMat);
  head.position.y = 1.96;
  head.castShadow = true;

  // Pivoted Legs for Walking Animation
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.2, 0.68, 0);
  const lLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.28), darkMat);
  lLegMesh.position.y = -0.34;
  lLegMesh.castShadow = true;
  leftLeg.add(lLegMesh);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.2, 0.68, 0);
  const rLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.28), darkMat);
  rLegMesh.position.y = -0.34;
  rLegMesh.castShadow = true;
  rightLeg.add(rLegMesh);

  // Left Arm Pivot for Walking Swing
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.5, 1.48, 0);
  const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.68, 0.22), outfitMat);
  lArmMesh.position.y = -0.3;
  lArmMesh.castShadow = true;
  leftArm.add(lArmMesh);

  // Headgear
  if (custom.hat === "explorer") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    brim.position.y = 2.26;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.28, 10), new THREE.MeshStandardMaterial({ color: 0x92400e }));
    top.position.y = 2.42;
    g.add(brim, top);
  } else if (custom.hat === "crown") {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.24, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 }));
    crown.position.y = 2.36;
    g.add(crown);
  } else if (custom.hat === "wizard") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x4f46e5 }));
    brim.position.y = 2.26;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 10), new THREE.MeshStandardMaterial({ color: 0x6366f1 }));
    cone.position.y = 2.62;
    g.add(brim, cone);
  } else if (custom.hat === "viking") {
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 }));
    helm.position.y = 2.18;
    [-1, 1].forEach(side => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      horn.position.set(side * 0.38, 2.36, 0);
      horn.rotation.z = side * -0.7;
      g.add(horn);
    });
    g.add(helm);
  } else if (custom.hat === "ranger") {
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x15803d }));
    cap.position.y = 2.42;
    g.add(cap);
  }

  // Back gear
  if (custom.back === "pack") {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.3), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }));
    pack.position.set(0, 1.2, -0.36);
    g.add(pack);
  } else if (custom.back === "cape") {
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.05, 0.08), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.7 }));
    cape.position.set(0, 1.05, -0.32);
    cape.rotation.x = 0.14;
    g.add(cape);
  }

  // Weapon arm pivot
  const weaponPivot = new THREE.Group();
  weaponPivot.position.set(0.52, 1.22, 0.15);
  weaponPivot.add(buildWeaponMesh(weaponKey || "club"));

  g.add(torso, head, leftLeg, rightLeg, leftArm, weaponPivot);
  g.userData.leftLeg = leftLeg;
  g.userData.rightLeg = rightLeg;
  g.userData.leftArm = leftArm;
  g.userData.weaponPivot = weaponPivot;
  return g;
}

function animateSurvivorMesh(mesh, walkPhase, moving, swingAnim) {
  if (!mesh || !mesh.userData) return;
  const { leftLeg, rightLeg, leftArm, weaponPivot } = mesh.userData;
  if (moving) {
    const s = Math.sin(walkPhase);
    if (leftLeg) leftLeg.rotation.x = s * 0.68;
    if (rightLeg) rightLeg.rotation.x = -s * 0.68;
    if (leftArm) leftArm.rotation.x = -s * 0.45;
  } else {
    if (leftLeg) leftLeg.rotation.x *= 0.8;
    if (rightLeg) rightLeg.rotation.x *= 0.8;
    if (leftArm) leftArm.rotation.x *= 0.8;
  }
  if (weaponPivot) {
    weaponPivot.rotation.x = swingAnim > 0 ? Math.sin(swingAnim * 24) * 1.15 : (moving ? Math.sin(walkPhase) * 0.22 : 0);
  }
}

function createTowerMesh(type, isGhost = false) {
  const g = new THREE.Group();
  const d = TOWER_DEFS[type];
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8, transparent: isGhost, opacity: isGhost ? 0.45 : 1 });
  const shapeMat = new THREE.MeshStandardMaterial({
    color: d.color, roughness: 0.35, metalness: 0.25,
    transparent: isGhost, opacity: isGhost ? 0.6 : 1
  });

  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.65, 8), baseMat);
  ped.position.y = 0.32;
  ped.castShadow = !isGhost;
  ped.receiveShadow = !isGhost;
  g.add(ped);

  let top;
  switch (type) {
    case "red_box":     top = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), shapeMat); break;
    case "orange_cyl":  top = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.25, 16), shapeMat); break;
    case "green_cone":  top = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 14), shapeMat); break;
    case "yellow_pyr":  top = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.3, 4), shapeMat); break;
    case "cyan_torus":  top = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.2, 10, 20), shapeMat); break;
    case "pink_prism":  top = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.2, 5), shapeMat); break;
    case "purple_sph":  top = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), shapeMat); break;
    case "white_cross": {
      top = new THREE.Group();
      top.add(new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 0.36), shapeMat), new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.25, 0.36), shapeMat));
      break;
    }
    case "blue_octa":   top = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), shapeMat); break;
    case "lime_star": {
      top = new THREE.Group();
      const p1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.66, 0), shapeMat);
      const p2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.66, 0), shapeMat);
      p2.rotation.y = Math.PI / 4; p2.rotation.z = Math.PI / 4;
      top.add(p1, p2);
      break;
    }
    default:            top = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), shapeMat);
  }
  top.position.y = 1.45;
  if (top.isMesh) top.castShadow = !isGhost;
  g.add(top);
  g.userData.topMesh = top;
  g.userData.shapeMat = shapeMat;
  return g;
}

function createMobMesh(mobType) {
  const g = new THREE.Group();
  const s = mobType.scale;

  if (mobType.feature === "snowman") {
    const snowMat = new THREE.MeshStandardMaterial({ color: mobType.color, roughness: 0.65 });
    const coalMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    const carrotMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    const stickMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.7 });

    const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.55 * s, 12, 10), snowMat);
    bottom.position.y = 0.52 * s; bottom.castShadow = true;
    const middle = new THREE.Mesh(new THREE.SphereGeometry(0.42 * s, 12, 10), snowMat);
    middle.position.y = 1.24 * s; middle.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.31 * s, 12, 10), snowMat);
    head.position.y = 1.82 * s; head.castShadow = true;

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06 * s, 0.34 * s, 7), carrotMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 1.82 * s, 0.36 * s);

    [-0.1, 0.1].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04 * s, 6, 6), coalMat);
      eye.position.set(ex * s, 1.9 * s, 0.27 * s);
      g.add(eye);
    });
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28 * s, 0.06 * s, 8, 16), scarfMat);
    scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.56 * s;
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.38 * s, 0.38 * s, 0.05 * s, 12), coalMat);
    hatBrim.position.y = 2.08 * s;
    const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * s, 0.26 * s, 0.36 * s, 12), coalMat);
    hatTop.position.y = 2.28 * s;

    [-1, 1].forEach(side => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * s, 0.03 * s, 0.72 * s, 5), stickMat);
      arm.position.set(side * 0.62 * s, 1.32 * s, 0);
      arm.rotation.z = side * -1.1;
      g.add(arm);
    });

    g.add(bottom, middle, head, nose, scarf, hatBrim, hatTop);
    g.userData.bodyMat = snowMat;
    g.userData.baseColor = mobType.color;
    g.userData.isSnowman = true;
    return g;
  }

  // Quadruped Animal Models with Pivoted Legs for Walking Animation
  const mat = new THREE.MeshStandardMaterial({ color: mobType.color, roughness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.82 * s, 0.62 * s, 1.25 * s), mat);
  body.position.y = 0.72 * s; body.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56 * s, 0.5 * s, 0.58 * s), mat);
  head.position.set(0, 1.02 * s, 0.78 * s); head.castShadow = true;

  const legs = [];
  [[-0.28, 0.42], [0.28, 0.42], [-0.28, -0.42], [0.28, -0.42]].forEach(([lx, lz]) => {
    const pivot = new THREE.Group();
    pivot.position.set(lx * s, 0.5 * s, lz * s);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18 * s, 0.5 * s, 0.18 * s), darkMat);
    leg.position.y = -0.25 * s;
    pivot.add(leg);
    g.add(pivot);
    legs.push(pivot);
  });

  if (mobType.feature === "ears" || mobType.feature === "long_ears") {
    const eh = mobType.feature === "long_ears" ? 0.48 : 0.24;
    [-0.18, 0.18].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.12 * s, eh * s, 0.1 * s), mat);
      ear.position.set(ex * s, (1.28 + eh * 0.4) * s, 0.74 * s);
      g.add(ear);
    });
  } else if (mobType.feature === "tusks" || mobType.feature === "horns") {
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7 });
    [-0.22, 0.22].forEach(hx => {
      const h = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.36 * s, 5), hornMat);
      h.position.set(hx * s, 1.24 * s, 0.95 * s); h.rotation.x = 0.5;
      g.add(h);
    });
  } else if (mobType.feature === "antlers") {
    const antMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
    [-0.22, 0.22].forEach(ax => {
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.08 * s, 0.52 * s, 0.08 * s), antMat);
      a.position.set(ax * s, 1.48 * s, 0.76 * s); a.rotation.z = ax < 0 ? 0.35 : -0.35;
      g.add(a);
    });
  }

  g.add(body, head);
  g.userData.bodyMat = mat;
  g.userData.baseColor = mobType.color;
  g.userData.legs = legs;
  return g;
}

function animateMobMesh(mob, dt) {
  if (!mob || !mob.mesh) return;
  if (mob.moving && mob.stunTimer <= 0) {
    mob.walkPhase = (mob.walkPhase || 0) + dt * (mob.type.speed * 2.2);
    if (mob.mesh.userData.isSnowman) {
      mob.mesh.rotation.z = Math.sin(mob.walkPhase) * 0.16;
      mob.mesh.position.y = Math.abs(Math.sin(mob.walkPhase)) * 0.14;
    } else if (mob.mesh.userData.legs) {
      const s = Math.sin(mob.walkPhase) * 0.62;
      const [fl, fr, bl, br] = mob.mesh.userData.legs;
      fl.rotation.x = s; br.rotation.x = s;
      fr.rotation.x = -s; bl.rotation.x = -s;
      mob.mesh.position.y = Math.abs(Math.sin(mob.walkPhase)) * 0.1;
    }
  } else {
    mob.mesh.position.y = 0;
    mob.mesh.rotation.z *= 0.8;
    if (mob.mesh.userData.legs) mob.mesh.userData.legs.forEach(l => l.rotation.x *= 0.8);
  }
}

let playerMesh = createSurvivorMesh(state.player.custom, state.player.weapon);
scene.add(playerMesh);
let p2Mesh = createSurvivorMesh(state.p2.custom, state.p2.weapon);
p2Mesh.visible = false;
scene.add(p2Mesh);

function rebuildPlayerMesh() {
  scene.remove(playerMesh);
  playerMesh = createSurvivorMesh(state.player.custom, state.player.weapon);
  playerMesh.position.set(state.player.x, state.player.y, state.player.z);
  playerMesh.rotation.y = state.player.rotY;
  scene.add(playerMesh);
}

function rebuildP2Mesh() {
  scene.remove(p2Mesh);
  p2Mesh = createSurvivorMesh(state.p2.custom, state.p2.weapon);
  p2Mesh.position.set(state.p2.x, state.p2.y, state.p2.z);
  p2Mesh.rotation.y = state.p2.rotY;
  p2Mesh.visible = state.p2.active;
  scene.add(p2Mesh);
}
