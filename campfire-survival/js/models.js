"use strict";

// Module: js/models.js
// 3D procedural meshes & animations for all 12 unique weapons (reversed bow), survivors, towers, 17 unique mobs, and 12 mythic Boss Guardians

function buildWeaponMesh(key) {
  const g = new THREE.Group();
  const def = WEAPON_DEFS[key] || WEAPON_DEFS.club;
  const mat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.35, metalness: 0.45 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
  const brightMetal = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  if (key === "club") {
    const cg = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.055, 1.15, 8), woodMat);
    shaft.position.y = 0.48;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.3, 8), gripMat);
    grip.position.y = 0.1;
    const knob = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 0), woodMat);
    knob.position.y = 1.02;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), darkMetal);
      stud.position.set(Math.cos(a) * 0.13, 0.96, Math.sin(a) * 0.13);
      cg.add(stud);
    }
    cg.add(shaft, grip, knob);
    cg.rotation.x = Math.PI / 3;
    g.add(cg);

  } else if (key === "axe") {
    const axeGroup = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.064, 1.38, 8), woodMat);
    handle.position.y = 0.56;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.068, 0.38, 8), gripMat);
    grip.position.y = 0.16;
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), darkMetal);
    pommel.position.y = -0.08;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.22), darkMetal);
    collar.position.set(0, 1.06, 0);
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, 0.34), mat);
    cheek.position.set(0, 1.04, 0.22);
    const bladeEdge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 12, 1, false, -Math.PI * 0.4, Math.PI * 0.8), brightMetal);
    bladeEdge.rotation.z = Math.PI / 2;
    bladeEdge.position.set(0, 1.02, 0.28);
    const rearSpike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), darkMetal);
    rearSpike.rotation.x = -Math.PI / 2;
    rearSpike.position.set(0, 1.08, -0.18);
    axeGroup.add(handle, grip, pommel, collar, cheek, bladeEdge, rearSpike);
    axeGroup.rotation.x = Math.PI / 3;
    g.add(axeGroup);

  } else if (key === "pickaxe") {
    const pickGroup = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.06, 1.35, 8), woodMat);
    handle.position.y = 0.54;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.18), darkMetal);
    collar.position.set(0, 1.08, 0);
    const frontPick = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.52, 6), brightMetal);
    frontPick.rotation.x = Math.PI / 2.2;
    frontPick.position.set(0, 1.04, 0.28);
    const backPick = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.46, 6), brightMetal);
    backPick.rotation.x = -Math.PI / 2.2;
    backPick.position.set(0, 1.04, -0.25);
    pickGroup.add(handle, collar, frontPick, backPick);
    pickGroup.rotation.x = Math.PI / 3;
    g.add(pickGroup);

  } else if (key === "spear") {
    const sg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 2.0, 8), woodMat);
    pole.position.y = 0.8;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.16, 8), darkMetal);
    collar.position.y = 1.78;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.48, 4), brightMetal);
    tip.position.y = 2.08;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
    tassel.rotation.x = Math.PI;
    tassel.position.set(0, 1.62, 0.07);
    sg.add(pole, collar, tip, tassel);
    sg.rotation.x = Math.PI / 2.6;
    g.add(sg);

  } else if (key === "flame_blade") {
    const fg = new THREE.Group();
    const fireMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.75, roughness: 0.2 });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.36, 8), gripMat);
    hilt.position.y = 0.12;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.12), darkMetal);
    guard.position.y = 0.32;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.25, 0.05), fireMat);
    blade.position.y = 0.96;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 4), coreMat);
    tip.position.y = 1.7;
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.07), coreMat);
    core.position.y = 0.96;
    fg.add(hilt, guard, blade, tip, core);
    fg.rotation.x = Math.PI / 3;
    g.add(fg);

  } else if (key === "katana") {
    const kg = new THREE.Group();
    const tsuka = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.042, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    tsuka.position.y = 0.12;
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 12), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.7 }));
    tsuba.position.y = 0.34;
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.85, 0.09), brightMetal);
    blade1.position.set(0, 0.76, 0);
    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.65, 0.08), brightMetal);
    blade2.position.set(0, 1.48, -0.04);
    blade2.rotation.x = -0.1;
    kg.add(tsuka, tsuba, blade1, blade2);
    kg.rotation.x = Math.PI / 3;
    g.add(kg);

  } else if (key === "bow") {
    // Reversed bow curve (limbs arch forward along +Z, string pulled back toward -Z)
    const bg = new THREE.Group();
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.045, 8, 18, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
    );
    arc.rotation.y = -Math.PI / 2;
    arc.rotation.z = Math.PI / 2;
    arc.position.z = 0.72;
    const stringMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 1.16, 4),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    );
    stringMesh.position.z = 0.25;
    const arrow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.95, 6),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    arrow.rotation.x = Math.PI / 2;
    arrow.position.z = 0.62;
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.16, 5),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    );
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 1.14;
    bg.add(arc, stringMesh, arrow, tip);
    g.add(bg);

  } else if (key === "blow_dart") {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.25, 8), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 }));
    tube.rotation.x = Math.PI / 2;
    tube.position.z = 0.52;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
    band.rotation.x = Math.PI / 2;
    band.position.z = 0.82;
    const dart = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.24, 5), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    dart.rotation.x = Math.PI / 2;
    dart.position.z = 1.22;
    g.add(tube, band, dart);

  } else if (key === "snowball_gun") {
    const iceMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.2 });
    const snowMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.68), iceMat);
    body.position.z = 0.35;
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.35, 10), iceMat);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.z = 0.82;
    const hopper = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), snowMat);
    hopper.position.set(0, 0.22, 0.38);
    g.add(body, muzzle, hopper);

  } else if (key === "shotgun") {
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.42), woodMat);
    stock.position.set(0, -0.04, 0.05);
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.34), darkMetal);
    receiver.position.z = 0.34;
    const pump = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.3), woodMat);
    pump.position.set(0, -0.04, 0.68);
    [-0.045, 0.045].forEach(bx => {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.78, 8), darkMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(bx, 0.04, 0.82);
      g.add(barrel);
    });
    g.add(stock, receiver, pump);

  } else if (key === "machine_gun") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.68), darkMetal);
    body.position.z = 0.38;
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.78, 8), brightMetal);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.04, 0.95);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12), darkMetal);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(0, -0.18, 0.45);
    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.32), darkMetal);
    sight.position.set(0, 0.16, 0.36);
    g.add(body, barrel, drum, sight);

  } else if (key === "laser_gun") {
    const sciMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.25 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xd946ef });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 0.72), sciMat);
    body.position.z = 0.38;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.68, 8), glowMat);
    core.rotation.x = Math.PI / 2;
    core.position.z = 0.92;
    [0.78, 0.95, 1.12].forEach(cz => {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12), glowMat);
      coil.position.z = cz;
      g.add(coil);
    });
    g.add(body, core);

  } else {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.05, 8), mat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = 0.48;
    g.add(barrel);
  }
  return g;
}

function createSurvivorMesh(custom, weaponKey, weaponLv = 1, pClass = null) {
  const g = new THREE.Group();

  const classOutfitColor =
    pClass === "warrior" ? 0x64748b :
    pClass === "mage"    ? 0x581c87 :
    pClass === "archer"  ? 0x166534 :
    pClass === "priest"  ? 0xf8fafc :
    custom.outfit;

  const outfitMat = new THREE.MeshStandardMaterial({ color: classOutfitColor, roughness: pClass === "warrior" ? 0.35 : 0.6, metalness: pClass === "warrior" ? 0.55 : 0.05 });
  const skinMat = new THREE.MeshStandardMaterial({ color: custom.skin, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.48), outfitMat);
  torso.position.y = 1.15;
  torso.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), skinMat);
  head.position.y = 1.96;
  head.castShadow = true;

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.2, 0.68, 0);
  const lLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.28), darkMat);
  lLegMesh.position.y = -0.34; lLegMesh.castShadow = true;
  leftLeg.add(lLegMesh);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.2, 0.68, 0);
  const rLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.28), darkMat);
  rLegMesh.position.y = -0.34; rLegMesh.castShadow = true;
  rightLeg.add(rLegMesh);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.5, 1.48, 0);
  const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.68, 0.22), outfitMat);
  lArmMesh.position.y = -0.3; lArmMesh.castShadow = true;
  leftArm.add(lArmMesh);

  if (!pClass) {
    if (custom.hat === "explorer") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0x78350f }));
      brim.position.y = 2.24;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.28, 10), new THREE.MeshStandardMaterial({ color: 0x92400e }));
      top.position.y = 2.4;
      g.add(brim, top);
    } else if (custom.hat === "crown") {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.24, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 }));
      crown.position.y = 2.34;
      g.add(crown);
    } else if (custom.hat === "wizard") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x4f46e5 }));
      brim.position.y = 2.24;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 10), new THREE.MeshStandardMaterial({ color: 0x6366f1 }));
      cone.position.y = 2.6;
      g.add(brim, cone);
    } else if (custom.hat === "viking") {
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 }));
      helm.position.y = 2.02;
      [-1, 1].forEach(side => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
        horn.position.set(side * 0.38, 2.34, 0);
        horn.rotation.z = side * -0.7;
        g.add(horn);
      });
      g.add(helm);
    } else if (custom.hat === "ranger") {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x15803d }));
      cap.position.y = 2.4;
      g.add(cap);
    }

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
  } else if (pClass === "warrior") {
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.25, roughness: 0.4 });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.72, 0.56), steelMat);
    plate.position.y = 1.24;
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), steelMat);
    helm.position.y = 2.02;
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.55), trimMat);
    crest.position.set(0, 2.4, -0.02);
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.12, 0.08), trimMat);
    cape.position.set(0, 1.05, -0.32); cape.rotation.x = 0.14;
    [-0.56, 0.56].forEach(sx => {
      const pauldron = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), steelMat);
      pauldron.position.set(sx, 1.58, 0);
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 5), trimMat);
      spike.position.set(sx * 1.15, 1.82, 0);
      g.add(pauldron, spike);
    });
    g.add(plate, helm, crest, cape);
  } else if (pClass === "mage") {
    const robeMat = new THREE.MeshStandardMaterial({ color: 0x6b21a8, emissive: 0x581c87, emissiveIntensity: 0.3, roughness: 0.5 });
    const runeMat = new THREE.MeshBasicMaterial({ color: 0xd8b4fe });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.07, 14), robeMat);
    brim.position.y = 2.24;
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.78, 10), robeMat);
    hatCone.position.y = 2.64;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.34, 8, 1, true), robeMat);
    collar.position.set(0, 1.66, -0.05);
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.54), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 }));
    sash.position.y = 0.85;
    const orbGroup = new THREE.Group();
    orbGroup.position.y = 1.65;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), runeMat);
      orb.position.set(Math.cos(a) * 0.78, 0, Math.sin(a) * 0.78);
      orbGroup.add(orb);
    }
    g.add(brim, hatCone, collar, sash, orbGroup);
    g.userData.classOrbs = orbGroup;
  } else if (pClass === "archer") {
    const cloakMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65 });
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.46, 8), cloakMat);
    hood.position.y = 2.4;
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 0.36, 8), cloakMat);
    mantle.position.y = 1.52;
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.72, 7), leatherMat);
    quiver.position.set(0.24, 1.32, -0.36);
    quiver.rotation.z = -0.35;
    for (let i = -1; i <= 1; i++) {
      const fletch = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 4), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      fletch.position.set(0.36 + i * 0.05, 1.68, -0.36);
      g.add(fletch);
    }
    g.add(hood, mantle, quiver);
  } else if (pClass === "priest") {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.2 });
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.96, 0.52), whiteMat);
    vest.position.y = 1.15;
    const stole = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.98, 0.56), goldMat);
    stole.position.y = 1.15;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 24), goldMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 2.58;
    g.add(vest, stole, halo);
    g.userData.classHalo = halo;
  }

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
  const { leftLeg, rightLeg, leftArm, weaponPivot, classOrbs, classHalo } = mesh.userData;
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
  const t = performance.now() * 0.002;
  if (classOrbs) classOrbs.rotation.y = t;
  if (classHalo) classHalo.position.y = 2.58 + Math.sin(t * 2) * 0.06;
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

function addQuadrupedLegs(g, s, mat, w = 0.2, h = 0.55, dx = 0.3, dz = 0.44) {
  const legs = [];
  [[-dx, dz], [dx, dz], [-dx, -dz], [dx, -dz]].forEach(([lx, lz]) => {
    const pivot = new THREE.Group();
    pivot.position.set(lx * s, h * s, lz * s);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(w * s, h * s, w * s), mat);
    leg.position.y = (-h * 0.5) * s; leg.castShadow = true;
    pivot.add(leg);
    g.add(pivot);
    legs.push(pivot);
  });
  return legs;
}

function addWings(g, s, mat, yPos, spreadX, wingW = 1.35, wingH = 0.62) {
  const wings = [];
  [-1, 1].forEach(side => {
    const pivot = new THREE.Group();
    pivot.position.set(side * spreadX * s, yPos * s, -0.08 * s);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(wingW * s, 0.08 * s, wingH * s), mat);
    wing.position.set(side * (wingW * 0.5) * s, 0, -0.08 * s);
    wing.castShadow = true;
    pivot.add(wing);
    g.add(pivot);
    wings.push(pivot);
  });
  return wings;
}

function createBossMesh(mobType) {
  const g = new THREE.Group();
  const s = mobType.scale || 1.65;
  const sp = mobType.species || "Guardian";
  const bodyMat = new THREE.MeshStandardMaterial({
    color: mobType.color, emissive: mobType.color, emissiveIntensity: 0.22, roughness: 0.45, metalness: 0.25
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.35, metalness: 0.7, roughness: 0.25 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  const aura = new THREE.Mesh(
    new THREE.RingGeometry(1.05 * s, 1.28 * s, 28),
    new THREE.MeshBasicMaterial({ color: mobType.color, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
  );
  aura.rotation.x = -Math.PI / 2; aura.position.y = 0.08;
  g.add(aura);

  if (sp === "Treant") {
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.92 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, emissive: 0x15803d, emissiveIntensity: 0.25, roughness: 0.7 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.52 * s, 0.72 * s, 1.65 * s, 8), barkMat);
    trunk.position.y = 1.45 * s; trunk.castShadow = true;
    const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 * s, 0), leafMat);
    canopy.position.y = 2.65 * s; canopy.castShadow = true;
    [-0.18, 0.18].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08 * s, 6, 6), eyeMat);
      eye.position.set(ex * s, 1.85 * s, 0.52 * s);
      g.add(eye);
    });
    const legs = [];
    [-0.36, 0.36].forEach(lx => {
      const p = new THREE.Group(); p.position.set(lx * s, 0.75 * s, 0);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * s, 0.28 * s, 0.75 * s, 6), barkMat);
      leg.position.y = -0.37 * s; p.add(leg); g.add(p); legs.push(p);
    });
    [-0.78, 0.78].forEach(ax => {
      const p = new THREE.Group(); p.position.set(ax * s, 1.85 * s, 0);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 1.15 * s, 6), barkMat);
      arm.position.y = -0.48 * s; p.add(arm); g.add(p); legs.push(p);
    });
    g.add(trunk, canopy);
    g.userData.legs = legs;

  } else if (sp === "Sphinx") {
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0 * s, 0.78 * s, 1.65 * s), sandMat);
    body.position.y = 0.98 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.58 * s, 0.62 * s, 0.58 * s), sandMat);
    head.position.set(0, 1.65 * s, 0.82 * s); head.castShadow = true;
    const nemes = new THREE.Mesh(new THREE.ConeGeometry(0.52 * s, 0.85 * s, 4), goldMat);
    nemes.rotation.y = Math.PI / 4; nemes.position.set(0, 1.72 * s, 0.74 * s);
    g.add(body, head, nemes);
    g.userData.legs = addQuadrupedLegs(g, s, sandMat, 0.26, 0.72, 0.42, 0.62);
    g.userData.wings = addWings(g, s, goldMat, 1.38, 0.52, 1.25, 0.58);

  } else if (sp === "Wendigo") {
    const frostMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x0284c7, emissiveIntensity: 0.25, roughness: 0.4 });
    const skullMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.78 * s, 1.3 * s, 0.48 * s), frostMat);
    torso.position.y = 1.6 * s; torso.castShadow = true;
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.45 * s, 0.48 * s, 0.62 * s), skullMat);
    skull.position.set(0, 2.48 * s, 0.16 * s);
    [-1, 1].forEach(side => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.08 * s, 1.05 * s, 5), darkMat);
      ant.position.set(side * 0.36 * s, 2.95 * s, 0.05 * s); ant.rotation.z = side * -0.45;
      g.add(ant);
    });
    const legs = [];
    [-0.26, 0.26].forEach(lx => {
      const p = new THREE.Group(); p.position.set(lx * s, 0.98 * s, 0);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.2 * s, 0.98 * s, 0.22 * s), frostMat);
      l.position.y = -0.49 * s; p.add(l); g.add(p); legs.push(p);
    });
    [-0.56, 0.56].forEach(ax => {
      const p = new THREE.Group(); p.position.set(ax * s, 2.05 * s, 0);
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.16 * s, 1.15 * s, 0.18 * s), frostMat);
      a.position.y = -0.52 * s; p.add(a); g.add(p); legs.push(p);
    });
    g.add(torso, skull);
    g.userData.legs = legs;

  } else if (sp === "Cerberus") {
    const houndMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xef4444, emissiveIntensity: 0.28, roughness: 0.5 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.12 * s, 0.82 * s, 1.68 * s), houndMat);
    body.position.y = 1.02 * s; body.castShadow = true;
    const heads = [];
    [-0.44, 0, 0.44].forEach((hx, idx) => {
      const hp = new THREE.Group();
      hp.position.set(hx * s, 1.38 * s, 0.96 * s);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.4 * s, 0.58 * s), houndMat);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22 * s, 0.05 * s, 6, 12), goldMat);
      collar.position.z = -0.22 * s;
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 5, 5), eyeMat);
      e1.position.set(-0.1 * s, 0.08 * s, 0.29 * s);
      const e2 = e1.clone(); e2.position.x = 0.1 * s;
      hp.add(h, collar, e1, e2);
      hp.rotation.y = (idx - 1) * 0.25;
      g.add(hp);
      heads.push(hp);
    });
    g.add(body);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.26, 0.76, 0.44, 0.64);
    g.userData.heads = heads;

  } else if (sp === "Kitsune") {
    const furMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xdb2777, emissiveIntensity: 0.25, roughness: 0.45 });
    const tipMat = new THREE.MeshStandardMaterial({ color: 0xfdf2f8, emissive: 0xf9a8d4, emissiveIntensity: 0.4 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.88 * s, 0.68 * s, 1.48 * s), furMat);
    body.position.y = 0.92 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.54 * s, 0.46 * s, 0.66 * s), furMat);
    head.position.set(0, 1.35 * s, 0.88 * s);
    [-0.18, 0.18].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 0.42 * s, 5), tipMat);
      ear.position.set(ex * s, 1.72 * s, 0.82 * s);
      g.add(ear);
    });
    const tails = [];
    for (let i = -4; i <= 4; i++) {
      const tp = new THREE.Group();
      tp.position.set(0, 1.05 * s, -0.72 * s);
      tp.rotation.y = i * 0.24;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, 1.25 * s, 6), i % 2 === 0 ? furMat : tipMat);
      tail.rotation.x = -Math.PI / 3;
      tail.position.set(0, 0.45 * s, -0.52 * s);
      tp.add(tail);
      g.add(tp);
      tails.push(tp);
    }
    g.add(body, head);
    g.userData.legs = addQuadrupedLegs(g, s, tipMat, 0.2, 0.68, 0.34, 0.56);
    g.userData.tails = tails;

  } else if (sp === "Hydra") {
    const scaleMat = new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x4ade80, emissiveIntensity: 0.22, roughness: 0.5 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.88 * s, 12, 10), scaleMat);
    body.scale.set(1, 0.72, 1.35); body.position.y = 0.82 * s; body.castShadow = true;
    const heads = [];
    [-0.55, 0, 0.55].forEach((hx, idx) => {
      const np = new THREE.Group();
      np.position.set(hx * s, 1.15 * s, 0.55 * s);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 1.25 * s, 7), scaleMat);
      neck.position.set(0, 0.58 * s, 0.18 * s); neck.rotation.x = 0.3;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.38 * s, 0.32 * s, 0.62 * s), scaleMat);
      head.position.set(0, 1.22 * s, 0.42 * s);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06 * s, 5, 5), eyeMat);
      eye.position.set(0, 1.32 * s, 0.72 * s);
      np.add(neck, head, eye);
      np.rotation.y = (idx - 1) * 0.32;
      g.add(np);
      heads.push(np);
    });
    g.add(body);
    g.userData.legs = addQuadrupedLegs(g, s, scaleMat, 0.28, 0.62, 0.52, 0.55);
    g.userData.heads = heads;

  } else if (sp === "Golem") {
    const crysMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x9333ea, emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.5 });
    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 * s, 0), crysMat);
    torso.position.y = 1.65 * s; torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.45 * s, 0), goldMat);
    head.position.y = 2.62 * s;
    const legs = [];
    [-0.44, 0.44].forEach(lx => {
      const p = new THREE.Group(); p.position.set(lx * s, 0.92 * s, 0);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.92 * s, 0.46 * s), darkMat);
      l.position.y = -0.46 * s; p.add(l); g.add(p); legs.push(p);
    });
    [-0.98, 0.98].forEach(ax => {
      const p = new THREE.Group(); p.position.set(ax * s, 1.95 * s, 0);
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 1.22 * s, 0.42 * s), crysMat);
      a.position.y = -0.52 * s; p.add(a); g.add(p); legs.push(p);
    });
    g.add(torso, head);
    g.userData.legs = legs;

  } else if (sp === "Manticore") {
    const lionMat = new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.98 * s, 0.78 * s, 1.58 * s), lionMat);
    body.position.y = 0.96 * s; body.castShadow = true;
    const mane = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 * s, 0), darkMat);
    mane.position.set(0, 1.38 * s, 0.82 * s);
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, 1.35 * s, 6), darkMat);
    stinger.position.set(0, 1.55 * s, -0.95 * s); stinger.rotation.x = 0.65;
    g.add(body, mane, stinger);
    g.userData.legs = addQuadrupedLegs(g, s, lionMat, 0.26, 0.72, 0.4, 0.6);
    g.userData.wings = addWings(g, s, darkMat, 1.35, 0.5, 1.35, 0.62);

  } else if (sp === "Harpy") {
    const featherMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.25, roughness: 0.5 });
    const torso = new THREE.Mesh(new THREE.ConeGeometry(0.52 * s, 1.35 * s, 8), featherMat);
    torso.position.y = 2.15 * s; torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36 * s, 10, 8), featherMat);
    head.position.y = 2.95 * s;
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.11 * s, 0.34 * s, 5), goldMat);
    beak.rotation.x = Math.PI / 2; beak.position.set(0, 2.92 * s, 0.42 * s);
    g.add(torso, head, beak);
    g.userData.wings = addWings(g, s, featherMat, 2.35, 0.45, 1.65, 0.75);
    g.userData.isFlyingBoss = true;

  } else if (sp === "Kraken") {
    const squidMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, emissive: 0x2dd4bf, emissiveIntensity: 0.25, roughness: 0.35 });
    const mantle = new THREE.Mesh(new THREE.SphereGeometry(0.88 * s, 14, 12), squidMat);
    mantle.scale.set(0.95, 1.35, 0.95); mantle.position.y = 1.65 * s; mantle.castShadow = true;
    [-0.3, 0.3].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14 * s, 8, 8), eyeMat);
      eye.position.set(ex * s, 1.38 * s, 0.78 * s);
      g.add(eye);
    });
    const tentacles = [];
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const tp = new THREE.Group();
      tp.position.set(Math.cos(ang) * 0.55 * s, 0.65 * s, Math.sin(ang) * 0.55 * s);
      tp.rotation.y = -ang;
      const tent = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 1.55 * s, 6), squidMat);
      tent.rotation.z = -Math.PI / 2.6;
      tent.position.set(0.62 * s, -0.15 * s, 0);
      tp.add(tent);
      g.add(tp);
      tentacles.push(tp);
    }
    g.add(mantle);
    g.userData.tentacles = tentacles;

  } else if (sp === "Behemoth") {
    const obsMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x64748b, emissiveIntensity: 0.2, roughness: 0.4, metalness: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.38 * s, 1.15 * s, 1.95 * s), obsMat);
    body.position.y = 1.25 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.76 * s, 0.68 * s, 0.78 * s), obsMat);
    head.position.set(0, 1.48 * s, 1.18 * s);
    [-0.36, 0.36].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, 0.75 * s, 6), goldMat);
      horn.position.set(hx * s, 1.95 * s, 1.32 * s); horn.rotation.x = 0.55;
      g.add(horn);
    });
    for (let z = -0.6; z <= 0.6; z += 0.6) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 0.58 * s, 5), goldMat);
      spike.position.set(0, 2.02 * s, z * s);
      g.add(spike);
    }
    g.add(body, head);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.36, 0.84, 0.54, 0.72);

  } else {
    const grifMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.2, roughness: 0.5 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95 * s, 0.76 * s, 1.55 * s), grifMat);
    body.position.y = 0.96 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 10, 8), goldMat);
    head.position.set(0, 1.56 * s, 0.88 * s);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.38 * s, 5), darkMat);
    beak.rotation.x = Math.PI / 2; beak.position.set(0, 1.52 * s, 1.32 * s);
    g.add(body, head, beak);
    g.userData.legs = addQuadrupedLegs(g, s, grifMat, 0.24, 0.72, 0.4, 0.58);
    g.userData.wings = addWings(g, s, goldMat, 1.36, 0.48, 1.48, 0.68);
  }

  g.userData.bodyMat = bodyMat;
  g.userData.baseColor = mobType.color;
  g.userData.isBoss = true;
  return g;
}

function createMobMesh(mobType) {
  if (mobType.feature === "boss") return createBossMesh(mobType);

  const g = new THREE.Group();
  const s = mobType.scale;
  const sp = mobType.species;
  const mat = new THREE.MeshStandardMaterial({ color: mobType.color, roughness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });

  if (sp === "Rat") {
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.6 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.55 * s, 10, 8), mat);
    body.scale.set(0.85, 0.72, 1.35); body.position.y = 0.52 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.28 * s, 0.68 * s, 7), mat);
    head.rotation.x = Math.PI / 2; head.position.set(0, 0.58 * s, 0.92 * s);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.08 * s, 1.35 * s, 6), pinkMat);
    tail.rotation.x = Math.PI / 2.15; tail.position.set(0, 0.36 * s, -1.18 * s);
    [-0.22, 0.22].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.18 * s, 8, 6), pinkMat);
      ear.position.set(ex * s, 0.92 * s, 0.62 * s);
      g.add(ear);
    });
    g.add(body, head, tail);
    g.userData.legs = addQuadrupedLegs(g, s, pinkMat, 0.14, 0.35, 0.26, 0.38);

  } else if (sp === "Bat") {
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    const flyY = 2.65;
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 10, 8), mat);
    body.position.y = flyY; body.castShadow = true;
    [-0.14, 0.14].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.28 * s, 4), mat);
      ear.position.set(ex * s, flyY + 0.36 * s, 0.05 * s);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 6, 6), eyeMat);
      eye.position.set(ex * s, flyY + 0.03, 0.32 * s);
      g.add(ear, eye);
    });
    g.add(body);
    g.userData.wings = addWings(g, s, mat, flyY / s, 0.28, 0.95, 0.48);
    g.userData.isBat = true;

  } else if (sp === "Wolf") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76 * s, 0.58 * s, 1.32 * s), mat);
    body.position.y = 0.78 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.5 * s, 0.44 * s, 0.56 * s), mat);
    head.position.set(0, 1.08 * s, 0.78 * s);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.28 * s, 0.24 * s, 0.38 * s), mat);
    snout.position.set(0, 0.98 * s, 1.15 * s);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.85 * s, 6), mat);
    tail.rotation.x = -Math.PI / 3; tail.position.set(0, 0.88 * s, -0.88 * s);
    [-0.16, 0.16].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09 * s, 0.28 * s, 4), mat);
      ear.position.set(ex * s, 1.42 * s, 0.72 * s);
      g.add(ear);
    });
    g.add(body, head, snout, tail);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.17, 0.55, 0.26, 0.46);

  } else if (sp === "Hare") {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.54 * s, 10, 8), mat);
    body.scale.set(0.85, 0.82, 1.18); body.position.y = 0.62 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32 * s, 10, 8), mat);
    head.position.set(0, 1.02 * s, 0.58 * s);
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.2 * s, 8, 6), whiteMat);
    puff.position.set(0, 0.68 * s, -0.68 * s);
    [-0.12, 0.12].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.11 * s, 0.66 * s, 0.08 * s), mat);
      ear.position.set(ex * s, 1.56 * s, 0.54 * s);
      g.add(ear);
    });
    g.add(body, head, puff);
    g.userData.legs = addQuadrupedLegs(g, s, whiteMat, 0.15, 0.42, 0.24, 0.36);

  } else if (sp === "Fox") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.68 * s, 0.52 * s, 1.24 * s), mat);
    body.position.y = 0.72 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.34 * s, 0.72 * s, 5), mat);
    head.rotation.x = Math.PI / 2; head.position.set(0, 1.02 * s, 0.88 * s);
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.34 * s, 8, 8), mat);
    tail.scale.set(0.8, 0.8, 2.2); tail.position.set(0, 0.82 * s, -1.05 * s);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.22 * s, 8, 6), whiteMat);
    tip.position.set(0, 0.85 * s, -1.62 * s);
    [-0.18, 0.18].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.34 * s, 4), mat);
      ear.position.set(ex * s, 1.36 * s, 0.68 * s);
      g.add(ear);
    });
    g.add(body, head, tail, tip);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.15, 0.5, 0.24, 0.42);

  } else if (sp === "Boar") {
    const tuskMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95 * s, 0.74 * s, 1.32 * s), mat);
    body.position.y = 0.72 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.62 * s, 0.54 * s, 0.56 * s), mat);
    head.position.set(0, 0.88 * s, 0.82 * s);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16 * s, 0.24 * s, 1.15 * s), darkMat);
    ridge.position.set(0, 1.16 * s, 0.02 * s);
    [-0.24, 0.24].forEach(tx => {
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.38 * s, 5), tuskMat);
      tusk.position.set(tx * s, 0.82 * s, 1.15 * s); tusk.rotation.x = 0.7;
      g.add(tusk);
    });
    g.add(body, head, ridge);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.2, 0.46, 0.34, 0.46);

  } else if (sp === "Jackal") {
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.66 * s, 0.54 * s, 1.28 * s), mat);
    body.position.y = 0.82 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.38 * s, 0.64 * s), mat);
    head.position.set(0, 1.16 * s, 0.82 * s);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28 * s, 0.06 * s, 6, 12), goldMat);
    collar.position.set(0, 1.02 * s, 0.52 * s);
    [-0.14, 0.14].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08 * s, 0.48 * s, 4), mat);
      ear.position.set(ex * s, 1.56 * s, 0.72 * s);
      g.add(ear);
    });
    g.add(body, head, collar);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.15, 0.6, 0.24, 0.45);

  } else if (sp === "Stag") {
    const antMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74 * s, 0.62 * s, 1.38 * s), mat);
    body.position.y = 0.96 * s; body.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.24 * s, 0.65 * s, 7), mat);
    neck.position.set(0, 1.38 * s, 0.62 * s); neck.rotation.x = 0.35;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.36 * s, 0.58 * s), mat);
    head.position.set(0, 1.66 * s, 0.82 * s);
    [-1, 1].forEach(side => {
      const main = new THREE.Mesh(new THREE.BoxGeometry(0.07 * s, 0.64 * s, 0.07 * s), antMat);
      main.position.set(side * 0.24 * s, 2.08 * s, 0.74 * s); main.rotation.z = side * -0.4;
      const tine = new THREE.Mesh(new THREE.BoxGeometry(0.06 * s, 0.32 * s, 0.06 * s), antMat);
      tine.position.set(side * 0.38 * s, 2.18 * s, 0.86 * s); tine.rotation.x = 0.45;
      g.add(main, tine);
    });
    g.add(body, neck, head);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.14, 0.72, 0.26, 0.48);

  } else if (sp === "Scorpion") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.92 * s, 0.36 * s, 1.25 * s), mat);
    body.position.y = 0.42 * s; body.castShadow = true;
    [-0.45, 0.45].forEach(px => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24 * s, 0.18 * s, 0.72 * s), mat);
      arm.position.set(px * s, 0.44 * s, 0.88 * s);
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.38 * s, 5), darkMat);
      claw.rotation.x = Math.PI / 2; claw.position.set(px * s, 0.44 * s, 1.32 * s);
      g.add(arm, claw);
    });
    const tail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 0.85 * s, 6), mat);
    tail1.position.set(0, 0.82 * s, -0.68 * s); tail1.rotation.x = -0.35;
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.55 * s, 5), darkMat);
    stinger.position.set(0, 1.32 * s, -0.32 * s); stinger.rotation.x = 1.2;
    g.add(body, tail1, stinger);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.12, 0.32, 0.48, 0.38);

  } else if (sp === "Serpent") {
    const segs = [];
    for (let i = 0; i < 6; i++) {
      const r = (0.32 - i * 0.038) * s;
      const seg = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), mat);
      seg.position.set(0, r + 0.08, (0.75 - i * 0.44) * s);
      seg.castShadow = true;
      g.add(seg);
      segs.push(seg);
    }
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.88 * s, 0.62 * s, 0.12 * s), mat);
    hood.position.set(0, 0.72 * s, 0.72 * s);
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.08 * s, 0.04 * s, 0.36 * s), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    tongue.position.set(0, 0.65 * s, 1.15 * s);
    g.add(hood, tongue);
    g.userData.serpentSegs = segs;
    g.userData.isSerpent = true;

  } else if (sp === "Snowman") {
    const carrotMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    const stickMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.7 });

    const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.55 * s, 12, 10), mat);
    bottom.position.y = 0.52 * s; bottom.castShadow = true;
    const middle = new THREE.Mesh(new THREE.SphereGeometry(0.42 * s, 12, 10), mat);
    middle.position.y = 1.24 * s; middle.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.31 * s, 12, 10), mat);
    head.position.y = 1.82 * s; head.castShadow = true;
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06 * s, 0.34 * s, 7), carrotMat);
    nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.82 * s, 0.36 * s);
    [-0.1, 0.1].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04 * s, 6, 6), darkMat);
      eye.position.set(ex * s, 1.9 * s, 0.27 * s);
      g.add(eye);
    });
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28 * s, 0.06 * s, 8, 16), scarfMat);
    scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.56 * s;
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.38 * s, 0.38 * s, 0.05 * s, 12), darkMat);
    hatBrim.position.y = 2.08 * s;
    const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * s, 0.26 * s, 0.36 * s, 12), darkMat);
    hatTop.position.y = 2.28 * s;
    [-1, 1].forEach(side => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * s, 0.03 * s, 0.72 * s, 5), stickMat);
      arm.position.set(side * 0.62 * s, 1.32 * s, 0); arm.rotation.z = side * -1.1;
      g.add(arm);
    });
    g.add(bottom, middle, head, nose, scarf, hatBrim, hatTop);
    g.userData.isSnowman = true;

  } else if (sp === "Bear") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.08 * s, 0.88 * s, 1.48 * s), mat);
    body.position.y = 0.88 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.68 * s, 0.62 * s, 0.64 * s), mat);
    head.position.set(0, 1.15 * s, 0.88 * s);
    [-0.24, 0.24].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14 * s, 8, 6), mat);
      ear.position.set(ex * s, 1.5 * s, 0.82 * s);
      g.add(ear);
    });
    g.add(body, head);
    g.userData.legs = addQuadrupedLegs(g, s, mat, 0.28, 0.56, 0.38, 0.5);

  } else if (sp === "Panther") {
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.66 * s, 0.52 * s, 1.48 * s), mat);
    body.position.y = 0.76 * s; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46 * s, 0.4 * s, 0.52 * s), mat);
    head.position.set(0, 1.02 * s, 0.88 * s);
    [-0.12, 0.12].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 6, 6), eyeMat);
      eye.position.set(ex * s, 1.08 * s, 1.14 * s);
      g.add(eye);
    });
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.08 * s, 1.25 * s, 6), mat);
    tail.rotation.x = Math.PI / 2.4; tail.position.set(0, 0.88 * s, -1.18 * s);
    g.add(body, head, tail);
    g.userData.legs = addQuadrupedLegs(g, s, mat, 0.16, 0.56, 0.24, 0.54);

  } else if (sp === "Beetle") {
    const glowMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.45, roughness: 0.35 });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.76 * s, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), glowMat);
    shell.scale.set(0.95, 0.85, 1.3); shell.position.y = 0.42 * s; shell.castShadow = true;
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, 0.62 * s, 5), darkMat);
    horn.position.set(0, 0.68 * s, 1.08 * s); horn.rotation.x = 0.7;
    g.add(shell, horn);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.14, 0.42, 0.56, 0.44);

  } else if (sp === "Bison") {
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.06 * s, 0.84 * s, 1.56 * s), mat);
    body.position.y = 0.88 * s; body.castShadow = true;
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.66 * s, 10, 8), darkMat);
    hump.position.set(0, 1.24 * s, 0.38 * s);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.68 * s, 0.64 * s, 0.58 * s), darkMat);
    head.position.set(0, 0.96 * s, 1.02 * s);
    [-0.36, 0.36].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.1 * s, 0.52 * s, 6), hornMat);
      horn.position.set(hx * s, 1.32 * s, 1.08 * s); horn.rotation.z = hx < 0 ? 0.55 : -0.55;
      g.add(horn);
    });
    g.add(body, hump, head);
    g.userData.legs = addQuadrupedLegs(g, s, darkMat, 0.26, 0.56, 0.38, 0.54);

  } else if (sp === "Yeti") {
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.05 * s, 1.15 * s, 0.72 * s), mat);
    torso.position.y = 1.38 * s; torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.58 * s, 0.54 * s, 0.54 * s), mat);
    head.position.set(0, 2.15 * s, 0.12 * s);
    [-0.14, 0.14].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.09 * s, 0.09 * s, 0.09 * s), eyeMat);
      eye.position.set(ex * s, 2.2 * s, 0.4 * s);
      g.add(eye);
    });
    const legs = [];
    [-0.32, 0.32].forEach(lx => {
      const p = new THREE.Group(); p.position.set(lx * s, 0.82 * s, 0);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.32 * s, 0.82 * s, 0.34 * s), mat);
      l.position.y = -0.41 * s; p.add(l); g.add(p); legs.push(p);
    });
    [-0.74, 0.74].forEach(ax => {
      const p = new THREE.Group(); p.position.set(ax * s, 1.78 * s, 0);
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.28 * s, 1.15 * s, 0.28 * s), mat);
      a.position.y = -0.52 * s; p.add(a); g.add(p); legs.push(p);
    });
    g.add(torso, head);
    g.userData.legs = legs;

  } else {
    const crysMat = new THREE.MeshStandardMaterial({ color: mobType.color, emissive: mobType.color, emissiveIntensity: 0.3, roughness: 0.2, metalness: 0.45 });
    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.82 * s, 0), crysMat);
    torso.position.y = 1.48 * s; torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.38 * s, 0), whiteMat);
    head.position.y = 2.38 * s;
    const legs = [];
    [-0.36, 0.36].forEach(lx => {
      const p = new THREE.Group(); p.position.set(lx * s, 0.82 * s, 0);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.34 * s, 0.82 * s, 0.38 * s), darkMat);
      l.position.y = -0.41 * s; p.add(l); g.add(p); legs.push(p);
    });
    [-0.86, 0.86].forEach(ax => {
      const p = new THREE.Group(); p.position.set(ax * s, 1.76 * s, 0);
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.34 * s, 1.05 * s, 0.34 * s), crysMat);
      a.position.y = -0.48 * s; p.add(a); g.add(p); legs.push(p);
    });
    g.add(torso, head);
    g.userData.legs = legs;
  }

  g.userData.bodyMat = mat;
  g.userData.baseColor = mobType.color;
  return g;
}

function animateMobMesh(mob, dt) {
  if (!mob || !mob.mesh) return;
  const ud = mob.mesh.userData;
  const t = performance.now() * 0.004;

  if (ud.isBat) {
    mob.walkPhase = (mob.walkPhase || 0) + dt * 18;
    const flap = Math.sin(mob.walkPhase) * 0.78;
    ud.wings[0].rotation.z = flap;
    ud.wings[1].rotation.z = -flap;
    mob.mesh.position.y = Math.sin(mob.walkPhase * 0.45) * 0.38;
    mob.mesh.rotation.z = Math.cos(mob.walkPhase * 0.3) * 0.14;
    return;
  }
  if (ud.wings) {
    const flap = Math.sin((mob.walkPhase || t * 2) * 0.85) * 0.58;
    ud.wings[0].rotation.z = flap;
    ud.wings[1].rotation.z = -flap;
  }
  if (ud.isFlyingBoss) {
    mob.walkPhase = (mob.walkPhase || 0) + dt * 7;
    mob.mesh.position.y = Math.sin(t * 1.4) * 0.25;
  }
  if (ud.isSerpent && ud.serpentSegs) {
    mob.walkPhase = (mob.walkPhase || 0) + dt * (mob.moving ? 10 : 3);
    ud.serpentSegs.forEach((seg, idx) => {
      seg.position.x = Math.sin(mob.walkPhase - idx * 0.75) * 0.24 * mob.type.scale;
    });
    return;
  }
  if (ud.tentacles) {
    ud.tentacles.forEach((tp, idx) => { tp.rotation.z = Math.sin(t * 1.6 + idx * 0.8) * 0.22; });
  }
  if (ud.tails) {
    ud.tails.forEach((tp, idx) => { tp.rotation.x = Math.sin(t * 1.8 + idx * 0.5) * 0.16; });
  }
  if (ud.heads) {
    ud.heads.forEach((hp, idx) => { hp.rotation.x = Math.sin(t * 1.5 + idx * 1.2) * 0.12; });
  }

  if (mob.moving && mob.stunTimer <= 0) {
    mob.walkPhase = (mob.walkPhase || 0) + dt * (mob.type.speed * 2.2);
    if (ud.isSnowman) {
      mob.mesh.rotation.z = Math.sin(mob.walkPhase) * 0.16;
      mob.mesh.position.y = Math.abs(Math.sin(mob.walkPhase)) * 0.14;
    } else if (ud.legs && ud.legs.length >= 4) {
      const s = Math.sin(mob.walkPhase) * 0.62;
      const [fl, fr, bl, br] = ud.legs;
      fl.rotation.x = s; br.rotation.x = s;
      fr.rotation.x = -s; bl.rotation.x = -s;
      if (!ud.isFlyingBoss) mob.mesh.position.y = Math.abs(Math.sin(mob.walkPhase)) * 0.1;
    }
  } else {
    if (!ud.isFlyingBoss) mob.mesh.position.y = 0;
    mob.mesh.rotation.z *= 0.8;
    if (ud.legs) ud.legs.forEach(l => l.rotation.x *= 0.8);
  }
}

let playerMesh = createSurvivorMesh(state.player.custom, state.player.weapon, 1, state.player.pClass);
scene.add(playerMesh);
let p2Mesh = createSurvivorMesh(state.p2.custom, state.p2.weapon, 1, state.p2.pClass);
p2Mesh.visible = false;
scene.add(p2Mesh);

function rebuildPlayerMesh() {
  scene.remove(playerMesh);
  playerMesh = createSurvivorMesh(state.player.custom, state.player.weapon, 1, state.player.pClass);
  playerMesh.position.set(state.player.x, state.player.y, state.player.z);
  playerMesh.rotation.y = state.player.rotY;
  scene.add(playerMesh);
}

function rebuildP2Mesh() {
  scene.remove(p2Mesh);
  p2Mesh = createSurvivorMesh(state.p2.custom, state.p2.weapon, 1, state.p2.pClass);
  p2Mesh.position.set(state.p2.x, state.p2.y, state.p2.z);
  p2Mesh.rotation.y = state.p2.rotY;
  p2Mesh.visible = state.p2.active;
  scene.add(p2Mesh);
}