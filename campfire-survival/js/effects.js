"use strict";

// Module: js/effects.js
// Drops, particles, laser beams, spherical projectiles, and floating damage numbers

// =========================================================================
// 9. DROPS, SPHERICAL PROJECTILES, PARTICLES & DAMAGE NUMBERS
// =========================================================================
function spawnDrop(kind, x, z, amount) {
  const color = kind === "wood" ? 0xd97706 : 0xf43f5e;
  const geo = kind === "wood" ? new THREE.CylinderGeometry(0.18, 0.18, 0.75, 6) : new THREE.DodecahedronGeometry(0.32, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.3 }));
  mesh.position.set(x, 0.45, z);
  if (kind === "wood") mesh.rotation.z = Math.PI / 2;
  dropsGroup.add(mesh);
  state.drops.push({ id: uid("drop"), kind, x, z, amount, mesh, life: 45 });
}

function spawnParticles(x, y, z, color, count = 6) {
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), new THREE.MeshBasicMaterial({ color }));
    m.position.set(x, y, z);
    fxGroup.add(m);
    state.particles.push({
      mesh: m,
      vx: (Math.random() - 0.5) * 6,
      vy: 2 + Math.random() * 4.5,
      vz: (Math.random() - 0.5) * 6,
      life: 0.42 + Math.random() * 0.24
    });
  }
}

function spawnBeam(x1, y1, z1, x2, y2, z2, color, life = 0.14) {
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(x1, y1, z1),
    new THREE.Vector3(x2, y2, z2)
  ]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color }));
  fxGroup.add(line);
  state.beams.push({ mesh: line, life });
}

function spawnSphereProjectile(cfg) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(cfg.radius || 0.28, 10, 8),
    new THREE.MeshBasicMaterial({ color: cfg.color || 0xfacc15 })
  );
  mesh.position.set(cfg.x, cfg.y || 1.5, cfg.z);
  fxGroup.add(mesh);
  state.projectiles.push({
    x: cfg.x, y: cfg.y || 1.5, z: cfg.z,
    vx: cfg.vx, vz: cfg.vz,
    dmg: cfg.dmg, life: cfg.life || 1.1,
    color: cfg.color || 0xfacc15,
    pierce: !!cfg.pierce,
    crit: !!cfg.crit,
    poison: !!cfg.poison,
    slow: !!cfg.slow,
    stun: cfg.stun || 0,
    splash: cfg.splash || 0,
    splashCold: cfg.splashCold || 0,
    execute: !!cfg.execute,
    chainLeft: cfg.chainLeft || 0,
    fromPlayer: !!cfg.fromPlayer,
    hitIds: new Set(),
    mesh
  });
}

function showDamageNumber(x, y, z, text, color = "#ffffff") {
  try {
    const v = new THREE.Vector3(x, y, z).project(camera);
    if (v.z > 1) return;
    const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
    const el = document.createElement("div");
    el.className = "dmg-float";
    el.style.left = `${sx}px`;
    el.style.top = `${sy}px`;
    el.style.color = color;
    el.textContent = text;
    document.getElementById("overlay-layer").appendChild(el);
    setTimeout(() => el.remove(), 780);
  } catch (e) {}
}
