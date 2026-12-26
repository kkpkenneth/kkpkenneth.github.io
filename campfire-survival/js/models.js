"use strict";

// Module: js/models.js
// Survivor 3D models (P1 & P2 with customization, class outfits, revolving class ornaments & detailed weapons), 10 geometric towers, and unique 3D models for all 34 wave mobs + 12 biome bosses

const playerMesh = new THREE.Group();
const p2Mesh = new THREE.Group();
p2Mesh.visible = false;
scene.add(playerMesh, p2Mesh);

const CLASS_OUTFIT_STYLES = {
  warrior: {
    armor: 0xb91c1c,
    trim: 0xfacc15,
    cape: 0x991b1b,
    hat: "helmet"
  },
  mage: {
    armor: 0x6d28d9,
    trim: 0xc084fc,
    cape: 0x4c1d95,
    hat: "wizard"
  },
  archer: {
    armor: 0x15803d,
    trim: 0xa3e635,
    cape: 0x166534,
    hat: "ranger"
  },
  priest: {
    armor: 0xf8fafc,
    trim: 0xfde047,
    cape: 0xe2e8f0,
    hat: "crown"
  }
};

function buildWeapon3DMesh(weaponKey) {
  const g = new THREE.Group();
  const wDef = WEAPON_DEFS[weaponKey] || WEAPON_DEFS.club;
  const col = wDef.color || 0xa16207;
  const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.4, metalness: 0.45 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.9 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.65 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.75 });

  if (weaponKey === "club") {
    // Tapered heavy oak bat with leather grip, iron band, and metal studs
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.28, 8), gripMat);
    grip.position.y = 0.08;
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), ironMat);
    pommel.position.y = -0.06;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.055, 0.88, 8), mat);
    body.position.y = 0.56;
    const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.145, 8, 6), mat);
    topCap.position.y = 1.0;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.125, 0.12, 8), ironMat);
    band.position.y = 0.84;
    g.add(grip, pommel, body, topCap, band);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const stud = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.09, 5), edgeMat);
      stud.position.set(Math.cos(a) * 0.15, 0.84 + (i % 2) * 0.1, Math.sin(a) * 0.15);
      stud.rotation.z = -Math.cos(a) * (Math.PI / 2);
      stud.rotation.x = Math.sin(a) * (Math.PI / 2);
      g.add(stud);
    }
  } else if (weaponKey === "axe") {
    // Bearded battle/woodcutting axe with leather grip, iron socket, curved blade & rear poll
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 1.08, 7), handleMat);
    shaft.position.y = 0.44;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.3, 7), gripMat);
    grip.position.y = 0.08;
    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.06, 7), ironMat);
    pommel.position.y = -0.09;
    const socket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.16), ironMat);
    socket.position.set(0, 0.84, 0);

    // Rear blunt poll
    const poll = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.15, 0.12), ironMat);
    poll.position.set(0, 0.85, -0.12);

    // Bearded axe blade + bright cutting edge
    const bladeCore = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.28), mat);
    bladeCore.position.set(0, 0.81, 0.19);
    const beard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.16), mat);
    beard.position.set(0, 0.62, 0.22);
    beard.rotation.x = 0.28;
    const sharpEdge = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 6), edgeMat);
    sharpEdge.position.set(0, 0.78, 0.34);
    sharpEdge.rotation.x = 0.08;

    g.add(shaft, grip, pommel, socket, poll, bladeCore, beard, sharpEdge);
  } else if (weaponKey === "pickaxe") {
    // Mining pickaxe with grip, iron collar, and curved dual-pointed steel picks
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 1.08, 7), handleMat);
    shaft.position.y = 0.44;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.3, 7), gripMat);
    grip.position.y = 0.08;
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.058, 7, 6), ironMat);
    pommel.position.y = -0.08;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.18), ironMat);
    collar.position.set(0, 0.88, 0);

    // Forward tapered spike (slightly angled downward)
    const frontPick = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.42, 4), mat);
    frontPick.rotation.x = Math.PI / 2 + 0.22;
    frontPick.rotation.y = Math.PI / 4;
    frontPick.position.set(0, 0.85, 0.26);

    // Rear chisel/spike (slightly angled downward)
    const backPick = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.36, 4), edgeMat);
    backPick.rotation.x = -(Math.PI / 2 + 0.22);
    backPick.rotation.y = Math.PI / 4;
    backPick.position.set(0, 0.85, -0.23);

    g.add(shaft, grip, pommel, collar, frontPick, backPick);
  } else if (weaponKey === "spear") {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.65, 6), handleMat);
    shaft.position.y = 0.65;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 5), mat);
    tip.position.y = 1.6;
    g.add(shaft, tip);
  } else if (weaponKey === "bow") {
    // Arcane Bow: arch bulges forward (+Z), string sits closest to torso (z = 0)
    const bowGroup = new THREE.Group();
    const glowMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.75,
      roughness: 0.2
    });

    // Curved bow limbs
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.038, 8, 18, Math.PI), mat);
    arc.rotation.order = "YXZ";
    arc.rotation.z = -Math.PI / 2;
    arc.rotation.y = -Math.PI / 2;

    // Sculpted center grip riser
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 8), gripMat);
    riser.position.set(0, 0, 0.45);

    // Glowing arcane limb tips/nocks
    const topTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), glowMat);
    topTip.position.set(0, 0.46, 0.01);
    const botTip = topTip.clone();
    botTip.position.y = -0.46;

    // Taut bowstring
    const stringMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const bowstring = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.92, 6), stringMat);

    // Nocked glowing arcane arrow pointing forward (+Z)
    const arrowShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.62, 6), glowMat);
    arrowShaft.rotation.x = Math.PI / 2;
    arrowShaft.position.set(0, 0, 0.31);
    const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.14, 5), edgeMat);
    arrowHead.rotation.x = Math.PI / 2;
    arrowHead.position.set(0, 0, 0.66);

    bowGroup.add(arc, riser, topTip, botTip, bowstring, arrowShaft, arrowHead);
    bowGroup.position.set(0, 0, 0.14);
    g.add(bowGroup);
  } else if (weaponKey === "blow_dart") {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 7), mat);
    tube.rotation.x = Math.PI / 2;
    tube.position.set(0, 0.15, 0.42);
    g.add(tube);
  } else if (weaponKey === "katana") {
    // Detailed Katana: wrapped tsuka hilt, gold tsuba guard, curved dual-tone blade & tapered tip
    const tsuka = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.34, 8), gripMat);
    tsuka.position.y = 0.04;
    const kashira = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.04, 0.05, 8), goldMat);
    kashira.position.y = -0.14;
    const wrap1 = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.01, 5, 10), goldMat);
    wrap1.rotation.x = Math.PI / 2;
    wrap1.position.y = 0.0;
    const wrap2 = wrap1.clone();
    wrap2.position.y = 0.1;

    // Circular tsuba handguard + habaki blade collar
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.028, 12), goldMat);
    tsuba.position.y = 0.22;
    const habaki = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.08, 0.095), goldMat);
    habaki.position.y = 0.27;

    // Slightly curved blade (lower + upper segments) with bright cutting edge
    const lowerBlade = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.56, 0.085), edgeMat);
    lowerBlade.position.set(0, 0.58, 0.01);
    const lowerSpine = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.56, 0.03), ironMat);
    lowerSpine.position.set(0, 0.58, -0.025);

    const upperBlade = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.52, 0.075), edgeMat);
    upperBlade.position.set(0, 1.1, -0.025);
    upperBlade.rotation.x = -0.1;
    const upperSpine = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.52, 0.026), ironMat);
    upperSpine.position.set(0, 1.1, -0.058);
    upperSpine.rotation.x = -0.1;

    // Tapered kissaki tip
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.18, 4), edgeMat);
    tip.position.set(0, 1.43, -0.06);
    tip.rotation.x = -0.14;
    tip.scale.set(0.45, 1, 1);

    g.add(tsuka, kashira, wrap1, wrap2, tsuba, habaki, lowerBlade, lowerSpine, upperBlade, upperSpine, tip);
  } else if (weaponKey === "flame_blade") {
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 6), handleMat);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.1), mat);
    guard.position.y = 0.15;
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.7, roughness: 0.3 });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 0.14), bladeMat);
    blade.position.y = 0.7;
    g.add(hilt, guard, blade);
  } else {
    // Ranged guns: snowball_gun, shotgun, machine_gun, laser_gun
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.72), mat);
    body.position.set(0, 0.14, 0.32);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.45, 7), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }));
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.17, 0.76);
    g.add(body, barrel);
  }
  return g;
}

function applyClassOutfitOverlay(targetGroup, pClass, accentMat, darkMat) {
  const style = pClass ? CLASS_OUTFIT_STYLES[pClass] : null;
  if (!style) return;

  const armorMat = new THREE.MeshStandardMaterial({ color: style.armor, roughness: 0.45, metalness: 0.35 });
  const trimMat = new THREE.MeshStandardMaterial({ color: style.trim, roughness: 0.35, metalness: 0.55 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: style.trim,
    emissive: style.trim,
    emissiveIntensity: 0.7,
    roughness: 0.2,
    metalness: 0.4
  });

  const ornamentGroup = new THREE.Group();

  if (pClass === "warrior") {
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.58, 0.48), armorMat);
    chestPlate.position.y = 1.13;
    chestPlate.castShadow = true;
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.46), trimMat);
    belt.position.y = 0.76;
    const pauldronL = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), trimMat);
    pauldronL.position.set(-0.46, 1.37, 0);
    const pauldronR = pauldronL.clone();
    pauldronR.position.x = 0.46;
    targetGroup.add(chestPlate, belt, pauldronL, pauldronR);

    // 3 orbiting mini war-shields
    ornamentGroup.position.y = 1.12;
    ornamentGroup.userData = { spinSpeed: 1.6, baseY: 1.12, bobAmp: 0.04 };
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.05), trimMat);
      shield.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
      shield.rotation.y = -a + Math.PI / 2;
      ornamentGroup.add(shield);
    }
  } else if (pClass === "mage") {
    const mantle = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.72, 10), armorMat);
    mantle.position.y = 1.04;
    mantle.castShadow = true;
    targetGroup.add(mantle);

    // 6 small glowing diamonds revolving around the neck
    ornamentGroup.position.y = 1.48;
    ornamentGroup.userData = { spinSpeed: 2.4, baseY: 1.48, bobAmp: 0.03 };
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), glowMat);
      diamond.scale.set(0.75, 1.35, 0.75);
      diamond.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
      ornamentGroup.add(diamond);
    }
  } else if (pClass === "archer") {
    const harness = new THREE.Mesh(new THREE.BoxGeometry(0.71, 0.14, 0.45), darkMat);
    harness.position.y = 1.06;
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.62, 8), trimMat);
    quiver.position.set(-0.22, 1.18, -0.28);
    quiver.rotation.z = -0.25;
    targetGroup.add(harness, quiver);

    // 4 emerald wind-arrows revolving around the shoulders
    ornamentGroup.position.y = 1.36;
    ornamentGroup.userData = { spinSpeed: 2.8, baseY: 1.36, bobAmp: 0.035 };
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 5), glowMat);
      arrow.position.set(Math.cos(a) * 0.56, 0, Math.sin(a) * 0.56);
      arrow.rotation.z = Math.PI / 2;
      arrow.rotation.y = -a;
      ornamentGroup.add(arrow);
    }
  } else if (pClass === "priest") {
    const stoleL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.46), trimMat);
    stoleL.position.set(-0.18, 1.02, 0);
    const stoleR = stoleL.clone();
    stoleR.position.x = 0.18;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 8, 24), accentMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 2.22;
    targetGroup.add(stoleL, stoleR, halo);

    // 4 radiant light orbs orbiting the halo
    ornamentGroup.position.y = 2.22;
    ornamentGroup.userData = { spinSpeed: 2.0, baseY: 2.22, bobAmp: 0.04 };
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), glowMat);
      orb.position.set(Math.cos(a) * 0.46, 0, Math.sin(a) * 0.46);
      ornamentGroup.add(orb);
    }
  }

  targetGroup.add(ornamentGroup);
  targetGroup.userData.classOrnament = ornamentGroup;
}

function buildSurvivorIntoGroup(targetGroup, data) {
  while (targetGroup.children.length) targetGroup.remove(targetGroup.children[0]);
  targetGroup.userData.classOrnament = null;

  const pClass = data.pClass || null;
  const classStyle = pClass ? CLASS_OUTFIT_STYLES[pClass] : null;
  const custom = data.custom || { outfit: 0x3b82f6, skin: 0xf5c29b, hat: "explorer", back: "pack" };
  const classColor = pClass && CLASS_DEFS[pClass]
    ? new THREE.Color(CLASS_DEFS[pClass].color).getHex()
    : (custom.outfit || 0x3b82f6);

  const outfitMat = new THREE.MeshStandardMaterial({ color: classColor, roughness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: custom.skin || 0xf5c29b, roughness: 0.65 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4, metalness: 0.4 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 0.42), outfitMat);
  torso.position.y = 1.05;
  torso.castShadow = true;
  targetGroup.add(torso);

  // Spherical Head (no eyes)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), skinMat);
  head.position.y = 1.72;
  head.castShadow = true;
  targetGroup.add(head);

  // Class Outfit & Revolving Ornaments
  applyClassOutfitOverlay(targetGroup, pClass, accentMat, darkMat);

  // Headgear (class outfit hat overrides custom hat when promoted)
  const hat = classStyle?.hat || custom.hat || "none";
  if (hat === "explorer") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x92400e }));
    brim.position.y = 1.97;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.22, 10), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    crown.position.y = 2.1;
    targetGroup.add(brim, crown);
  } else if (hat === "crown") {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.18, 8), accentMat);
    ring.position.y = 2.04;
    targetGroup.add(ring);
  } else if (hat === "wizard") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x581c87 }));
    brim.position.y = 1.98;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 10), new THREE.MeshStandardMaterial({ color: 0x7e22ce }));
    cone.position.y = 2.3;
    targetGroup.add(brim, cone);
  } else if (hat === "helmet" || hat === "viking") {
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5 }));
    helm.position.y = 1.92;
    if (hat === "viking") {
      [-1, 1].forEach(s => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
        horn.position.set(s * 0.3, 2.08, 0);
        horn.rotation.z = -s * 0.7;
        targetGroup.add(horn);
      });
    }
    targetGroup.add(helm);
  } else if (hat === "ranger") {
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.42, 6), new THREE.MeshStandardMaterial({ color: 0x166534 }));
    hood.position.set(0, 2.08, -0.04);
    targetGroup.add(hood);
  }

  // Back Gear (class cloak takes priority on promotion)
  const back = classStyle ? "cape" : (custom.back || "none");
  if (back === "pack") {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.56, 0.26), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }));
    pack.position.set(0, 1.08, -0.32);
    pack.castShadow = true;
    targetGroup.add(pack);
  } else if (back === "cape") {
    const capeColor = classStyle ? classStyle.cape : (data.pClass ? classColor : 0xdc2626);
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.06), new THREE.MeshStandardMaterial({ color: capeColor, roughness: 0.7 }));
    cape.position.set(0, 0.92, -0.26);
    cape.rotation.x = 0.14;
    cape.castShadow = true;
    targetGroup.add(cape);
  }

  // Limbs with pivot groups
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

  const weaponPivot = buildWeapon3DMesh(data.weapon || "club");
  const isBow = data.weapon === "bow";
  weaponPivot.position.set(0, -0.52, isBow ? 0.12 : 0.16);
  // Bow rests facing downward (+PI/2); raising arm by -PI/2 on attack snaps bow upright facing forward
  weaponPivot.rotation.x = isBow ? Math.PI / 2 : Math.PI / 2.6;
  rightArm.add(weaponPivot);

  targetGroup.add(leftLeg, rightLeg, leftArm, rightArm);
  targetGroup.userData.limbs = { leftLeg, rightLeg, leftArm, rightArm };
  targetGroup.userData.isBow = isBow;
}

function setSurvivorInvulnGlow(mesh, active, t = 0) {
  if (!mesh) return;
  if (!active && !mesh.userData._invulnGlowActive) return;
  mesh.userData._invulnGlowActive = active;

  const pulse = 0.55 + Math.sin(t * 14) * 0.25;
  mesh.traverse((obj) => {
    const mat = obj.material;
    if (!mat || !mat.emissive) return;

    if (mat.userData._origEmissive === undefined) {
      mat.userData._origEmissive = mat.emissive.getHex();
      mat.userData._origEmissiveInt = mat.emissiveIntensity ?? 0;
    }

    if (active) {
      mat.emissive.setHex(0xfacc15);
      mat.emissiveIntensity = pulse;
    } else {
      mat.emissive.setHex(mat.userData._origEmissive);
      mat.emissiveIntensity = mat.userData._origEmissiveInt;
    }
  });
}

function rebuildPlayerMesh() {
  buildSurvivorIntoGroup(playerMesh, state.player);
}

function rebuildP2Mesh() {
  buildSurvivorIntoGroup(p2Mesh, state.p2);
}

function animateSurvivorMesh(mesh, walkPhase, moving, swingAnim) {
  const limbs = mesh?.userData?.limbs;
  if (!limbs) return;
  const swing = moving ? Math.sin(walkPhase) * 0.65 : 0;
  limbs.leftLeg.rotation.x = swing;
  limbs.rightLeg.rotation.x = -swing;
  limbs.leftArm.rotation.x = -swing * 0.8;
  if (swingAnim > 0) {
    limbs.rightArm.rotation.x = mesh.userData.isBow
      ? -Math.PI / 2
      : -1.35 + (0.22 - swingAnim) * 5.2;
  } else {
    limbs.rightArm.rotation.x = swing * 0.8;
  }

  const orn = mesh?.userData?.classOrnament;
  if (orn) {
    const t = performance.now() * 0.001;
    orn.rotation.y = t * (orn.userData.spinSpeed || 2.0);
    if (orn.userData.bobAmp) {
      orn.position.y = orn.userData.baseY + Math.sin(t * 3.0) * orn.userData.bobAmp;
    }
  }
}

function createTowerMesh(type, isGhost = false) {
  const d = TOWER_DEFS[type] || TOWER_DEFS.red_box;
  const g = new THREE.Group();

  const pedMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.8,
    transparent: isGhost,
    opacity: isGhost ? 0.55 : 1
  });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.92, 0.75, 8), pedMat);
  ped.position.y = 0.375;
  ped.castShadow = !isGhost;
  ped.receiveShadow = !isGhost;
  g.add(ped);

  const shapeMat = new THREE.MeshStandardMaterial({
    color: d.color,
    emissive: d.color,
    emissiveIntensity: 0.25,
    roughness: 0.35,
    metalness: 0.3,
    transparent: isGhost,
    opacity: isGhost ? 0.65 : 1
  });

  let topMesh;
  switch (type) {
    case "red_box":
      topMesh = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.92), shapeMat);
      break;
    case "orange_cyl":
      topMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 1.05, 12), shapeMat);
      break;
    case "green_cone":
      topMesh = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.15, 10), shapeMat);
      break;
    case "yellow_pyr":
      topMesh = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.05, 4), shapeMat);
      break;
    case "cyan_torus":
      topMesh = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.16, 10, 20), shapeMat);
      break;
    case "pink_prism":
      topMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.95, 5), shapeMat);
      break;
    case "purple_sph":
      topMesh = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), shapeMat);
      break;
    case "white_cross": {
      topMesh = new THREE.Group();
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.05, 0.3), shapeMat);
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.3, 0.3), shapeMat);
      topMesh.add(vBar, hBar);
      break;
    }
    case "blue_octa":
      topMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), shapeMat);
      break;
    case "lime_star":
      topMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 0), shapeMat);
      break;
    default:
      topMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), shapeMat);
  }

  topMesh.position.y = 1.5;
  topMesh.castShadow = !isGhost;
  g.add(topMesh);

  g.userData.topMesh = topMesh;
  g.userData.shapeMat = shapeMat;
  return g;
}

function createMobMesh(mType) {
  const g = new THREE.Group();
  const baseColor = mType.color || 0xef4444;
  const bodyMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.55, metalness: 0.15 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4, metalness: 0.2 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: mType.feature === "boss" ? 0xfacc15 : 0xfef08a });
  const wingMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.4, transparent: true, opacity: 0.85, side: THREE.DoubleSide });

  const parts = { legs: [], wings: [], tails: [], heads: [], body: null, hoverY: 0, bounce: false };
  const species = (mType.species || "").toLowerCase();

  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = g) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  const addEyes = (y, z, spread = 0.18, r = 0.06, parent = g) => {
    add(new THREE.SphereGeometry(r, 6, 6), eyeMat, -spread, y, z, 0, 0, 0, parent);
    add(new THREE.SphereGeometry(r, 6, 6), eyeMat, spread, y, z, 0, 0, 0, parent);
  };

  const addQuadLegs = (w = 0.16, h = 0.5, xOff = 0.28, zOff = 0.36, mat = darkMat) => {
    [[-xOff, zOff], [xOff, zOff], [-xOff, -zOff], [xOff, -zOff]].forEach(([lx, lz]) => {
      parts.legs.push(add(new THREE.BoxGeometry(w, h, w), mat, lx, h * 0.5, lz));
    });
  };

  const addWings = (y, z, span = 1.1, depth = 0.55, mat = wingMat) => {
    const lw = add(new THREE.BoxGeometry(span, 0.06, depth), mat, -span * 0.55, y, z);
    const rw = add(new THREE.BoxGeometry(span, 0.06, depth), mat, span * 0.55, y, z);
    parts.wings.push({ mesh: lw, side: -1 }, { mesh: rw, side: 1 });
  };

  switch (species) {
    case "rat": {
      parts.body = add(new THREE.SphereGeometry(0.42, 10, 8), bodyMat, 0, 0.38, 0);
      parts.body.scale.set(0.85, 0.75, 1.35);
      add(new THREE.ConeGeometry(0.22, 0.45, 7), bodyMat, 0, 0.36, 0.65, Math.PI / 2);
      add(new THREE.SphereGeometry(0.07, 6, 6), new THREE.MeshBasicMaterial({ color: 0xf472b6 }), 0, 0.36, 0.88);
      add(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), darkMat, -0.22, 0.62, 0.32, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), darkMat, 0.22, 0.62, 0.32, 0, 0, Math.PI / 2);
      addEyes(0.46, 0.58, 0.13, 0.045);
      parts.tails.push(add(new THREE.CylinderGeometry(0.03, 0.05, 0.95, 6), darkMat, 0, 0.25, -0.82, Math.PI / 2.2));
      addQuadLegs(0.1, 0.24, 0.22, 0.28);
      break;
    }

    case "spider": {
      add(new THREE.SphereGeometry(0.44, 10, 8), bodyMat, 0, 0.45, -0.28);
      add(new THREE.SphereGeometry(0.28, 8, 8), darkMat, 0, 0.4, 0.28);
      addEyes(0.48, 0.52, 0.1, 0.04);
      addEyes(0.42, 0.54, 0.18, 0.03);
      for (let i = 0; i < 4; i++) {
        const z = -0.25 + i * 0.22;
        parts.legs.push(add(new THREE.CylinderGeometry(0.04, 0.03, 0.85, 5), darkMat, -0.52, 0.32, z, 0, 0, 0.95));
        parts.legs.push(add(new THREE.CylinderGeometry(0.04, 0.03, 0.85, 5), darkMat, 0.52, 0.32, z, 0, 0, -0.95));
      }
      break;
    }

    case "bat": {
      parts.hoverY = 2.0;
      parts.body = add(new THREE.SphereGeometry(0.32, 8, 8), bodyMat, 0, 0, 0);
      add(new THREE.ConeGeometry(0.1, 0.26, 5), bodyMat, -0.14, 0.34, 0.05);
      add(new THREE.ConeGeometry(0.1, 0.26, 5), bodyMat, 0.14, 0.34, 0.05);
      addEyes(0.06, 0.28, 0.11, 0.045);
      addWings(0.05, 0, 1.15, 0.48, wingMat);
      break;
    }

    case "wasp": {
      parts.hoverY = 1.6;
      add(new THREE.SphereGeometry(0.24, 8, 8), darkMat, 0, 0, 0.22);
      add(new THREE.ConeGeometry(0.24, 0.72, 8), bodyMat, 0, -0.05, -0.35, -Math.PI / 2);
      add(new THREE.TorusGeometry(0.2, 0.04, 6, 12), darkMat, 0, -0.04, -0.25);
      add(new THREE.TorusGeometry(0.15, 0.04, 6, 12), darkMat, 0, -0.04, -0.45);
      addEyes(0.05, 0.42, 0.11, 0.05);
      addWings(0.2, 0.05, 0.9, 0.3, new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
      break;
    }

    case "hare": {
      parts.bounce = true;
      parts.body = add(new THREE.SphereGeometry(0.42, 10, 8), bodyMat, 0, 0.45, 0);
      add(new THREE.SphereGeometry(0.26, 8, 8), bodyMat, 0, 0.78, 0.32);
      add(new THREE.CylinderGeometry(0.06, 0.08, 0.65, 6), bodyMat, -0.11, 1.22, 0.26, -0.15, 0, 0.1);
      add(new THREE.CylinderGeometry(0.06, 0.08, 0.65, 6), bodyMat, 0.11, 1.22, 0.26, -0.15, 0, -0.1);
      add(new THREE.SphereGeometry(0.16, 7, 7), lightMat, 0, 0.42, -0.42);
      addEyes(0.84, 0.54, 0.12, 0.045);
      addQuadLegs(0.12, 0.34, 0.22, 0.22, bodyMat);
      break;
    }

    case "slime": {
      parts.bounce = true;
      const slimeMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.15, transparent: true, opacity: 0.78 });
      g.userData.bodyMat = slimeMat;
      parts.body = add(new THREE.SphereGeometry(0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), slimeMat, 0, 0.15, 0);
      add(new THREE.OctahedronGeometry(0.26, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 0.38, 0);
      addEyes(0.48, 0.52, 0.18, 0.06);
      break;
    }

    case "fox":
    case "kitsune": {
      const isKitsune = species === "kitsune";
      parts.body = add(new THREE.BoxGeometry(0.56, 0.48, 1.05), bodyMat, 0, 0.58, 0);
      add(new THREE.BoxGeometry(0.42, 0.38, 0.42), bodyMat, 0, 0.85, 0.56);
      add(new THREE.ConeGeometry(0.14, 0.34, 5), bodyMat, 0, 0.78, 0.86, Math.PI / 2);
      add(new THREE.ConeGeometry(0.11, 0.32, 4), bodyMat, -0.16, 1.15, 0.52);
      add(new THREE.ConeGeometry(0.11, 0.32, 4), bodyMat, 0.16, 1.15, 0.52);
      addEyes(0.92, 0.78, 0.13, 0.05);
      const tailCount = isKitsune ? 5 : 1;
      for (let i = 0; i < tailCount; i++) {
        const ang = (i - (tailCount - 1) / 2) * 0.32;
        const t = add(new THREE.ConeGeometry(0.18, 0.85, 7), lightMat, Math.sin(ang) * 0.25, 0.72, -0.78, -0.7, ang);
        parts.tails.push(t);
      }
      addQuadLegs(0.13, 0.42, 0.22, 0.36);
      break;
    }

    case "wolf":
    case "jackal":
    case "lynx":
    case "hyena":
    case "cerberus": {
      parts.body = add(new THREE.BoxGeometry(0.68, 0.58, 1.18), bodyMat, 0, 0.68, 0);
      if (species === "hyena") parts.body.rotation.x = -0.16;
      const headCount = species === "cerberus" ? 3 : 1;
      for (let i = 0; i < headCount; i++) {
        const hx = headCount === 3 ? (i - 1) * 0.42 : 0;
        const hGroup = new THREE.Group();
        hGroup.position.set(hx, 0.96, 0.62);
        add(new THREE.BoxGeometry(0.44, 0.4, 0.48), bodyMat, 0, 0, 0, 0, 0, 0, hGroup);
        add(new THREE.BoxGeometry(0.24, 0.2, 0.28), darkMat, 0, -0.06, 0.32, 0, 0, 0, hGroup);
        const earH = species === "jackal" ? 0.44 : 0.28;
        add(new THREE.ConeGeometry(0.09, earH, 4), bodyMat, -0.15, 0.2 + earH * 0.4, -0.05, 0, 0, 0, hGroup);
        add(new THREE.ConeGeometry(0.09, earH, 4), bodyMat, 0.15, 0.2 + earH * 0.4, -0.05, 0, 0, 0, hGroup);
        addEyes(0.06, 0.25, 0.13, 0.05, hGroup);
        g.add(hGroup);
        parts.heads.push(hGroup);
      }
      if (species !== "lynx") {
        parts.tails.push(add(new THREE.CylinderGeometry(0.07, 0.1, 0.65, 6), bodyMat, 0, 0.72, -0.78, -0.9));
      }
      addQuadLegs(0.16, 0.48, 0.24, 0.42);
      break;
    }

    case "serpent":
    case "basilisk":
    case "hydra": {
      for (let i = 0; i < 4; i++) {
        const seg = add(new THREE.SphereGeometry(0.36 - i * 0.05, 9, 8), bodyMat, Math.sin(i * 1.1) * 0.22, 0.34, -0.2 - i * 0.42);
        parts.tails.push(seg);
      }
      const necks = species === "hydra" ? [-0.45, 0, 0.45] : [0];
      necks.forEach(nx => {
        const hg = new THREE.Group();
        hg.position.set(nx, 0.92, 0.38);
        add(new THREE.CylinderGeometry(0.16, 0.24, 0.75, 7), bodyMat, 0, -0.25, -0.08, 0.3, 0, 0, hg);
        add(new THREE.BoxGeometry(0.42, 0.3, 0.52), bodyMat, 0, 0.18, 0.12, 0, 0, 0, hg);
        if (species === "basilisk") add(new THREE.ConeGeometry(0.14, 0.36, 4), hornMat, 0, 0.44, 0.08, 0, 0, 0, hg);
        addEyes(0.24, 0.36, 0.14, 0.055, hg);
        g.add(hg);
        parts.heads.push(hg);
      });
      break;
    }

    case "scorpion": {
      parts.body = add(new THREE.BoxGeometry(0.75, 0.34, 1.05), bodyMat, 0, 0.36, 0);
      addEyes(0.44, 0.54, 0.16, 0.05);
      add(new THREE.BoxGeometry(0.22, 0.18, 0.55), bodyMat, -0.45, 0.36, 0.68, 0, 0.35);
      add(new THREE.BoxGeometry(0.22, 0.18, 0.55), bodyMat, 0.45, 0.36, 0.68, 0, -0.35);
      const tailG = new THREE.Group();
      add(new THREE.BoxGeometry(0.2, 0.55, 0.2), bodyMat, 0, 0.68, -0.58, -0.35, 0, 0, tailG);
      add(new THREE.BoxGeometry(0.16, 0.55, 0.16), bodyMat, 0, 1.15, -0.45, 0.65, 0, 0, tailG);
      add(new THREE.ConeGeometry(0.1, 0.32, 6), hornMat, 0, 1.25, -0.1, Math.PI / 2, 0, 0, tailG);
      g.add(tailG);
      parts.tails.push(tailG);
      addQuadLegs(0.1, 0.28, 0.42, 0.32);
      break;
    }

    case "panther":
    case "manticore":
    case "sphinx": {
      parts.body = add(new THREE.BoxGeometry(0.72, 0.56, 1.32), bodyMat, 0, 0.68, 0);
      add(new THREE.BoxGeometry(0.5, 0.48, 0.5), bodyMat, 0, 0.98, 0.68);
      addEyes(1.04, 0.94, 0.15, 0.055);
      if (species === "sphinx") {
        add(new THREE.ConeGeometry(0.48, 0.55, 4), hornMat, 0, 1.12, 0.62, 0, Math.PI / 4);
      }
      if (species === "manticore" || species === "sphinx") {
        addWings(0.95, 0.05, 1.35, 0.55, wingMat);
      }
      parts.tails.push(add(new THREE.CylinderGeometry(0.06, 0.08, 0.95, 6), darkMat, 0, 0.72, -0.92, -0.8));
      addQuadLegs(0.16, 0.5, 0.26, 0.46);
      break;
    }

    case "stag":
    case "wendigo": {
      parts.body = add(new THREE.BoxGeometry(0.66, 0.64, 1.25), bodyMat, 0, 0.88, 0);
      add(new THREE.CylinderGeometry(0.18, 0.24, 0.7, 7), bodyMat, 0, 1.35, 0.46, 0.2);
      add(new THREE.BoxGeometry(0.36, 0.34, 0.54), species === "wendigo" ? lightMat : bodyMat, 0, 1.68, 0.62);
      addEyes(1.74, 0.9, 0.12, 0.05);
      [-1, 1].forEach(s => {
        add(new THREE.CylinderGeometry(0.04, 0.06, 0.75, 5), hornMat, s * 0.24, 2.05, 0.54, -0.2, 0, -s * 0.45);
        add(new THREE.CylinderGeometry(0.03, 0.04, 0.36, 5), hornMat, s * 0.42, 2.18, 0.62, 0.2, 0, -s * 0.85);
      });
      addQuadLegs(0.14, 0.68, 0.24, 0.44);
      break;
    }

    case "boar":
    case "rhino":
    case "behemoth": {
      parts.body = add(new THREE.BoxGeometry(0.92, 0.72, 1.35), bodyMat, 0, 0.68, 0);
      add(new THREE.BoxGeometry(0.62, 0.54, 0.56), bodyMat, 0, 0.78, 0.78);
      addEyes(0.9, 1.04, 0.18, 0.055);
      if (species === "boar") {
        add(new THREE.ConeGeometry(0.07, 0.36, 6), hornMat, -0.22, 0.66, 1.12, 0.7, 0, 0.3);
        add(new THREE.ConeGeometry(0.07, 0.36, 6), hornMat, 0.22, 0.66, 1.12, 0.7, 0, -0.3);
      } else {
        add(new THREE.ConeGeometry(0.14, 0.62, 6), hornMat, 0, 1.02, 1.15, 0.6);
        add(new THREE.ConeGeometry(0.09, 0.32, 6), hornMat, 0, 1.08, 0.95, 0.3);
      }
      addQuadLegs(0.22, 0.46, 0.32, 0.46);
      break;
    }

    case "snowman": {
      parts.bounce = true;
      add(new THREE.SphereGeometry(0.55, 10, 8), lightMat, 0, 0.52, 0);
      add(new THREE.SphereGeometry(0.4, 10, 8), lightMat, 0, 1.22, 0);
      add(new THREE.SphereGeometry(0.28, 10, 8), lightMat, 0, 1.76, 0);
      add(new THREE.ConeGeometry(0.07, 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xf97316 }), 0, 1.74, 0.36, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.22, 0.24, 0.35, 8), darkMat, 0, 2.12, 0);
      addEyes(1.82, 0.24, 0.1, 0.045);
      break;
    }

    case "mantis": {
      parts.body = add(new THREE.CylinderGeometry(0.18, 0.26, 0.95, 7), bodyMat, 0, 0.85, 0, 0.35);
      add(new THREE.ConeGeometry(0.24, 0.36, 3), bodyMat, 0, 1.38, 0.28, Math.PI);
      addEyes(1.42, 0.42, 0.14, 0.055);
      add(new THREE.BoxGeometry(0.1, 0.68, 0.12), hornMat, -0.36, 0.98, 0.48, 0.95, 0, 0.2);
      add(new THREE.BoxGeometry(0.1, 0.68, 0.12), hornMat, 0.36, 0.98, 0.48, 0.95, 0, -0.2);
      addQuadLegs(0.09, 0.55, 0.3, 0.24, bodyMat);
      break;
    }

    case "owl":
    case "harpy": {
      parts.hoverY = 1.1;
      parts.body = add(new THREE.SphereGeometry(0.46, 10, 8), bodyMat, 0, 0.4, 0);
      parts.body.scale.set(0.9, 1.25, 0.85);
      add(new THREE.ConeGeometry(0.1, 0.22, 4), hornMat, 0, 0.68, 0.42, Math.PI / 2);
      add(new THREE.ConeGeometry(0.09, 0.22, 4), darkMat, -0.2, 1.0, 0.1);
      add(new THREE.ConeGeometry(0.09, 0.22, 4), darkMat, 0.2, 1.0, 0.1);
      addEyes(0.76, 0.36, 0.15, 0.06);
      addWings(0.55, 0, 1.25, 0.5, wingMat);
      break;
    }

    case "salamander":
    case "crocodile": {
      const long = species === "crocodile";
      parts.body = add(new THREE.BoxGeometry(0.74, 0.34, long ? 1.75 : 1.25), bodyMat, 0, 0.32, 0);
      add(new THREE.BoxGeometry(0.46, 0.26, long ? 0.85 : 0.48), bodyMat, 0, 0.36, long ? 1.18 : 0.78);
      addEyes(0.5, long ? 1.1 : 0.92, 0.16, 0.055);
      parts.tails.push(add(new THREE.ConeGeometry(0.24, 1.2, 6), bodyMat, 0, 0.28, long ? -1.4 : -1.05, -Math.PI / 2));
      addQuadLegs(0.15, 0.24, 0.42, 0.48);
      break;
    }

    case "beetle": {
      parts.body = add(new THREE.SphereGeometry(0.58, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), bodyMat, 0, 0.28, 0);
      parts.body.scale.set(1.0, 0.9, 1.3);
      add(new THREE.ConeGeometry(0.12, 0.55, 6), hornMat, 0, 0.55, 0.82, 0.85);
      addEyes(0.42, 0.68, 0.16, 0.05);
      addQuadLegs(0.1, 0.28, 0.46, 0.34);
      break;
    }

    case "bear":
    case "yeti": {
      const upright = species === "yeti";
      parts.body = add(new THREE.BoxGeometry(0.98, upright ? 1.25 : 0.82, upright ? 0.75 : 1.35), bodyMat, 0, upright ? 1.05 : 0.78, 0);
      add(new THREE.BoxGeometry(0.56, 0.52, 0.54), bodyMat, 0, upright ? 1.85 : 1.02, upright ? 0.1 : 0.74);
      add(new THREE.SphereGeometry(0.12, 6, 6), bodyMat, -0.24, upright ? 2.12 : 1.3, upright ? 0.08 : 0.68);
      add(new THREE.SphereGeometry(0.12, 6, 6), bodyMat, 0.24, upright ? 2.12 : 1.3, upright ? 0.08 : 0.68);
      addEyes(upright ? 1.9 : 1.08, upright ? 0.38 : 1.02, 0.15, 0.055);
      if (upright) {
        parts.legs.push(add(new THREE.BoxGeometry(0.28, 0.9, 0.28), bodyMat, -0.66, 1.05, 0.15));
        parts.legs.push(add(new THREE.BoxGeometry(0.28, 0.9, 0.28), bodyMat, 0.66, 1.05, 0.15));
        parts.legs.push(add(new THREE.BoxGeometry(0.3, 0.55, 0.3), darkMat, -0.28, 0.28, 0));
        parts.legs.push(add(new THREE.BoxGeometry(0.3, 0.55, 0.3), darkMat, 0.28, 0.28, 0));
      } else {
        addQuadLegs(0.24, 0.48, 0.34, 0.46, bodyMat);
      }
      break;
    }

    case "bison": {
      parts.body = add(new THREE.BoxGeometry(0.95, 0.88, 1.42), bodyMat, 0, 0.84, 0);
      add(new THREE.BoxGeometry(0.64, 0.62, 0.55), darkMat, 0, 0.86, 0.78);
      add(new THREE.ConeGeometry(0.09, 0.48, 6), hornMat, -0.36, 1.18, 0.82, 0, 0, 0.75);
      add(new THREE.ConeGeometry(0.09, 0.48, 6), hornMat, 0.36, 1.18, 0.82, 0, 0, -0.75);
      addEyes(0.95, 1.06, 0.18, 0.055);
      addQuadLegs(0.2, 0.5, 0.34, 0.48);
      break;
    }

    case "golem":
    case "treant": {
      const isTree = species === "treant";
      parts.body = add(new THREE.DodecahedronGeometry(0.72, 0), bodyMat, 0, 1.25, 0);
      add(new THREE.BoxGeometry(0.55, 0.45, 0.5), isTree ? darkMat : bodyMat, 0, 2.02, 0.08);
      if (isTree) add(new THREE.ConeGeometry(0.95, 1.1, 7), new THREE.MeshStandardMaterial({ color: 0x16a34a }), 0, 2.65, 0);
      addEyes(2.05, 0.34, 0.16, 0.07);
      parts.legs.push(add(new THREE.BoxGeometry(0.36, 0.85, 0.36), darkMat, -0.88, 1.1, 0.15));
      parts.legs.push(add(new THREE.BoxGeometry(0.36, 0.85, 0.36), darkMat, 0.88, 1.1, 0.15));
      parts.legs.push(add(new THREE.BoxGeometry(0.34, 0.65, 0.34), darkMat, -0.32, 0.32, 0));
      parts.legs.push(add(new THREE.BoxGeometry(0.34, 0.65, 0.34), darkMat, 0.32, 0.32, 0));
      break;
    }

    case "kraken": {
      parts.hoverY = 0.45;
      parts.body = add(new THREE.SphereGeometry(0.68, 12, 10), bodyMat, 0, 1.15, 0);
      parts.body.scale.set(0.9, 1.3, 0.9);
      addEyes(0.95, 0.56, 0.22, 0.08);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        parts.legs.push(add(new THREE.CylinderGeometry(0.11, 0.05, 1.05, 6), bodyMat, Math.cos(a) * 0.45, 0.45, Math.sin(a) * 0.45, 0, 0, Math.cos(a) * 0.35));
      }
      break;
    }

    case "gargoyle":
    case "drake":
    case "griffin":
    case "dragon":
    default: {
      const isDragon = species === "dragon";
      parts.body = add(new THREE.BoxGeometry(0.84, 0.68, 1.38), bodyMat, 0, 0.82, 0);
      add(new THREE.CylinderGeometry(0.22, 0.28, 0.62, 7), bodyMat, 0, 1.25, 0.62, 0.35);
      add(new THREE.BoxGeometry(0.5, 0.42, 0.62), bodyMat, 0, 1.56, 0.88);
      if (species === "griffin") {
        add(new THREE.ConeGeometry(0.14, 0.36, 4), hornMat, 0, 1.52, 1.3, Math.PI / 2);
      } else {
        add(new THREE.ConeGeometry(0.08, 0.42, 5), hornMat, -0.18, 1.88, 0.78, -0.3);
        add(new THREE.ConeGeometry(0.08, 0.42, 5), hornMat, 0.18, 1.88, 0.78, -0.3);
      }
      addEyes(1.62, 1.18, 0.16, 0.06);
      addWings(1.15, 0.05, isDragon ? 1.85 : 1.4, 0.68, wingMat);
      parts.tails.push(add(new THREE.ConeGeometry(0.2, 1.25, 6), bodyMat, 0, 0.72, -1.15, -Math.PI / 2.1));
      addQuadLegs(0.18, 0.56, 0.3, 0.48);
      break;
    }
  }

  if (mType.feature === "boss") {
    const halo = add(new THREE.TorusGeometry(0.95, 0.06, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15 }), 0, 0.14, 0, Math.PI / 2);
    parts.bossHalo = halo;
  }

  const sc = mType.scale || 1.0;
  g.scale.set(sc, sc, sc);
  g.userData.bodyMat = g.userData.bodyMat || bodyMat;
  g.userData.baseColor = baseColor;
  g.userData.parts = parts;
  return g;
}

function animateMobMesh(m, dt) {
  if (!m || !m.mesh) return;
  const parts = m.mesh.userData.parts;
  if (!parts) return;

  m.walkPhase = (m.walkPhase || 0) + dt * (m.moving ? 9.5 : 3.2);
  const t = m.walkPhase;

  if (parts.hoverY > 0) {
    m.mesh.position.y = parts.hoverY + Math.sin(t * 0.9) * 0.22;
  } else if (parts.bounce && m.moving) {
    m.mesh.position.y = Math.abs(Math.sin(t * 0.85)) * 0.45;
  } else {
    m.mesh.position.y = 0;
  }

  parts.legs.forEach((leg, idx) => {
    leg.rotation.x = m.moving ? Math.sin(t + idx * Math.PI * 0.5) * 0.48 : 0;
  });

  parts.wings.forEach(w => {
    w.mesh.rotation.z = w.side * (0.25 + Math.sin(t * 1.6) * 0.55);
  });

  parts.tails.forEach((tail, idx) => {
    tail.rotation.y = Math.sin(t * 0.9 + idx * 0.6) * 0.25;
  });

  parts.heads.forEach((h, idx) => {
    h.rotation.y = Math.sin(t * 0.5 + idx * 1.2) * 0.15;
  });

  if (parts.bossHalo) {
    parts.bossHalo.rotation.z += dt * 1.5;
  }
}

rebuildPlayerMesh();
rebuildP2Mesh();