"use strict";

// Module: js/effects.js
// Cone, cylinder, and spherical projectiles, smaller particle bursts, class-promotion ring flashes, and world resource drops

function spawnSphereProjectile(opts) {
  let mesh;
  if (opts.shape === "cylinder") {
    const cylGeo = new THREE.CylinderGeometry(opts.radius || 0.14, opts.radius || 0.14, opts.length || 1.4, 8);
    // Align cylinder axis along +Z before yawing so laser beams travel straight
    cylGeo.rotateX(Math.PI / 2);
    mesh = new THREE.Mesh(
      cylGeo,
      new THREE.MeshBasicMaterial({ color: opts.color || 0xd946ef })
    );
    mesh.rotation.y = Math.atan2(opts.vx, opts.vz);
  } else if (opts.shape === "cone") {
    const coneGeo = new THREE.ConeGeometry(opts.radius || 0.16, opts.length || 0.95, 7);
    // Point cone tip along +Z before yawing so arrows and darts travel forward
    coneGeo.rotateX(Math.PI / 2);
    mesh = new THREE.Mesh(
      coneGeo,
      new THREE.MeshStandardMaterial({
        color: opts.color || 0x38bdf8,
        emissive: opts.color || 0x38bdf8,
        emissiveIntensity: 0.55,
        roughness: 0.25
      })
    );
    mesh.rotation.y = Math.atan2(opts.vx, opts.vz);
  } else {
    mesh = new THREE.Mesh(
      new THREE.SphereGeometry(opts.radius || 0.22, 10, 8),
      new THREE.MeshStandardMaterial({ color: opts.color || 0xfacc15, emissive: opts.color || 0xfacc15, emissiveIntensity: 0.6, roughness: 0.25 })
    );
  }
  mesh.position.set(opts.x, opts.y, opts.z);
  fxGroup.add(mesh);
  state.projectiles.push({
    x: opts.x, y: opts.y, z: opts.z,
    vx: opts.vx, vz: opts.vz,
    dmg: opts.dmg, life: opts.life,
    color: opts.color || 0xfacc15,
    pierce: !!opts.pierce, crit: !!opts.crit,
    poison: !!opts.poison, slow: !!opts.slow, stun: opts.stun || 0,
    splash: opts.splash || 0, splashCold: opts.splashCold || 0,
    chainLeft: opts.chainLeft || 0, execute: !!opts.execute,
    fromPlayer: !!opts.fromPlayer, fromBoss: !!opts.fromBoss,
    stopsAtObjects: !!opts.stopsAtObjects,
    hitIds: new Set(), mesh
  });
}

function spawnClassFlashRing(x, z, colorHex = "#e879f9") {
  if (!state.flashRings) state.flashRings = [];
  const color = typeof colorHex === "number" ? colorHex : new THREE.Color(colorHex).getHex();
  const mat = new THREE.MeshBasicMaterial({
    color,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92
  });
  const mesh = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.45, 36), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.16, z);
  fxGroup.add(mesh);
  state.flashRings.push({ mesh, mat, life: 0.55, maxLife: 0.55, maxScale: 4.4 });
}

function spawnParticles(x, y, z, color, count) {
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.11, 0.11),
      new THREE.MeshBasicMaterial({ color })
    );
    m.position.set(x, y, z);
    fxGroup.add(m);
    const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 6;
    state.particles.push({ mesh: m, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 5, vz: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.35 });
  }
}

function spawnDrop(kind, x, z, amount) {
  const color = kind === "wood" ? 0xb45309 : kind === "stone" ? 0x64748b : 0xe11d48;
  const emissive = kind === "wood" ? 0x78350f : kind === "stone" ? 0x334155 : 0x9f1239;
  const geo = kind === "wood"
    ? new THREE.CylinderGeometry(0.18, 0.18, 0.75, 6)
    : kind === "stone"
    ? new THREE.DodecahedronGeometry(0.38, 0)
    : new THREE.DodecahedronGeometry(0.32, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.35, roughness: 0.85 }));
  mesh.position.set(x, 0.45, z);
  if (kind === "wood") mesh.rotation.z = Math.PI / 2;
  dropsGroup.add(mesh);
  state.drops.push({ id: uid("drop"), kind, x, z, amount, mesh, life: 45 });
}