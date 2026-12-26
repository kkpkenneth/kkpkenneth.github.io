"use strict";

// Module: js/crystals.js
// Floating campfire crystals unlocked one by one (Nature, Mineral, Health, Wealth, Wisdom, Power)

const CAMPFIRE_CRYSTALS = [
  { level: 2, id: "nature_crystal",  name: "Nature Crystal",  resource: "wood",  amount: 2,  interval: 4.0, color: 0x22c55e, label: "+2W",   hex: "#4ade80" },
  { level: 3, id: "mineral_crystal", name: "Mineral Crystal", resource: "stone", amount: 2,  interval: 4.5, color: 0x38bdf8, label: "+2S",   hex: "#7dd3fc" },
  { level: 4, id: "health_crystal",  name: "Health Crystal",  resource: "meat",  amount: 1,  interval: 5.0, color: 0xf43f5e, label: "+1M",   hex: "#fb7185", healHp: 6 },
  { level: 5, id: "wealth_crystal",  name: "Wealth Crystal",  resource: "gold",  amount: 4,  interval: 5.0, color: 0xfacc15, label: "+4G",   hex: "#fde047" },
  { level: 6, id: "wisdom_crystal",  name: "Wisdom Crystal",  resource: "xp",    amount: 12, interval: 5.0, color: 0xc084fc, label: "+12XP", hex: "#d8b4fe" },
  { level: 7, id: "power_crystal",   name: "Power Crystal",   resource: "nova",  amount: 65, interval: 4.5, color: 0xf97316, label: "NOVA!", hex: "#fb923c" }
];

const campfireCrystalNodes = new Map();
const campfireNovaRings = [];

function createCampfireCrystalMesh(def) {
  const g = new THREE.Group();

  const coreMat = new THREE.MeshStandardMaterial({
    color: def.color,
    emissive: def.color,
    emissiveIntensity: def.id === "power_crystal" ? 0.9 : 0.65,
    roughness: 0.18,
    metalness: 0.35
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(def.id === "power_crystal" ? 0.54 : 0.46, 0), coreMat);
  core.scale.set(0.72, 1.45, 0.72);
  core.castShadow = true;

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(def.id === "power_crystal" ? 0.66 : 0.58, 0.035, 8, 24),
    new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.75 })
  );
  halo.rotation.x = Math.PI / 2;

  g.add(core, halo);
  g.userData.core = core;
  g.userData.halo = halo;
  return g;
}

function triggerCampfireEmberNova(novaDmg = 65) {
  const novaRadius = 13.0;

  if (typeof fxGroup !== "undefined") {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.25, 32), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.22, 0);
    fxGroup.add(ring);
    campfireNovaRings.push({ mesh: ring, mat, life: 0.65, maxLife: 0.65, maxScale: novaRadius });
  }

  if (typeof spawnParticles === "function") {
    spawnParticles(0, 1.4, 0, 0xfacc15, 16);
  }
  if (typeof SoundFX !== "undefined" && SoundFX.special) {
    SoundFX.special();
  }

  if (isAuthority() && Array.isArray(state.mobs)) {
    state.mobs.slice().forEach(m => {
      if (!m || m.hp <= 0 || m._dead) return;
      const dist = Math.hypot(m.x, m.z);
      if (dist <= novaRadius) {
        if (typeof damageMob === "function") {
          damageMob(m, novaDmg, { stun: 1.0 });
        }
        if (m.hp > 0 && !m._dead && dist > 0.05) {
          const push = 4.2;
          m.x += (m.x / dist) * push;
          m.z += (m.z / dist) * push;
          if (m.mesh) {
            m.mesh.position.x = m.x;
            m.mesh.position.z = m.z;
          }
        }
      }
    });
  }
}

function clearCampfireCrystals() {
  for (const node of campfireCrystalNodes.values()) {
    if (node.mesh && typeof structuresGroup !== "undefined") {
      structuresGroup.remove(node.mesh);
    }
  }
  campfireCrystalNodes.clear();
}

function syncCampfireCrystals(campfireLevel = state.campfire.level) {
  if (typeof structuresGroup === "undefined") return;
  const unlocked = CAMPFIRE_CRYSTALS.filter(c => campfireLevel >= c.level);
  const activeIds = new Set(unlocked.map(c => c.id));

  for (const [id, node] of campfireCrystalNodes.entries()) {
    if (!activeIds.has(id)) {
      structuresGroup.remove(node.mesh);
      campfireCrystalNodes.delete(id);
    }
  }

  const total = Math.max(1, unlocked.length);
  unlocked.forEach((def, idx) => {
    const baseAngle = (idx / total) * Math.PI * 2;
    if (campfireCrystalNodes.has(def.id)) {
      campfireCrystalNodes.get(def.id).baseAngle = baseAngle;
      return;
    }

    const radius = 3.8;
    const x = Math.cos(baseAngle) * radius;
    const z = Math.sin(baseAngle) * radius;
    const mesh = createCampfireCrystalMesh(def);
    mesh.position.set(x, 2.3, z);
    structuresGroup.add(mesh);

    if (typeof spawnParticles === "function") {
      spawnParticles(x, 2.3, z, def.color, 12);
    }

    campfireCrystalNodes.set(def.id, {
      def,
      baseAngle,
      radius,
      x,
      y: 2.3,
      z,
      timer: 0,
      mesh
    });
  });
}

function updateCampfireCrystals(dt) {
  const lv = state.campfire?.level || 1;
  const expectedCount = CAMPFIRE_CRYSTALS.filter(c => lv >= c.level).length;
  if (campfireCrystalNodes.size !== expectedCount) {
    syncCampfireCrystals(lv);
  }

  for (let i = campfireNovaRings.length - 1; i >= 0; i--) {
    const nr = campfireNovaRings[i];
    nr.life -= dt;
    const prog = Math.max(0, Math.min(1, 1 - nr.life / nr.maxLife));
    const s = 1 + (nr.maxScale - 1) * (1 - Math.pow(1 - prog, 2));
    nr.mesh.scale.set(s, s, 1);
    nr.mat.opacity = 0.85 * (1 - prog);
    if (nr.life <= 0) {
      if (typeof fxGroup !== "undefined") fxGroup.remove(nr.mesh);
      nr.mesh.geometry.dispose();
      nr.mat.dispose();
      campfireNovaRings.splice(i, 1);
    }
  }

  const t = performance.now() * 0.001;
  const orbitSpeed = lv >= MAX_LEVEL ? 0.95 : 0.6;
  const mult = lv >= MAX_LEVEL ? 2 : 1;

  for (const node of campfireCrystalNodes.values()) {
    const { def, mesh } = node;
    const angle = node.baseAngle + t * orbitSpeed;
    node.x = Math.cos(angle) * node.radius;
    node.z = Math.sin(angle) * node.radius;
    node.y = 2.35 + Math.sin(t * 2.4 + node.baseAngle) * 0.28;

    if (mesh) {
      mesh.position.set(node.x, node.y, node.z);
      if (mesh.userData.core) mesh.userData.core.rotation.y = t * 1.8;
      if (mesh.userData.halo) {
        mesh.userData.halo.rotation.z = -t * 2.2;
        mesh.userData.halo.rotation.x = Math.PI / 2 + Math.sin(t * 1.5 + node.baseAngle) * 0.35;
      }
    }

    if (!isAuthority()) continue;

    node.timer += dt;
    if (node.timer >= def.interval) {
      node.timer -= def.interval;

      if (def.resource === "nova") {
        triggerCampfireEmberNova(def.amount);
        if (typeof showDamageNumber === "function") {
          showDamageNumber(node.x, node.y + 0.75, node.z, def.label, def.hex);
        }
        continue;
      }

      const gain = def.amount * mult;

      if (def.resource === "xp") {
        if (typeof addXP === "function") addXP(gain);
      } else {
        state.player[def.resource] = (state.player[def.resource] || 0) + gain;
      }

      if (def.healHp && !state.player.dead && state.player.hp < state.player.maxHp) {
        state.player.hp = Math.min(state.player.maxHp, state.player.hp + def.healHp * mult);
      }

      if (typeof showDamageNumber === "function") {
        const txt = mult > 1 ? def.label.replace(/\d+/, String(gain)) : def.label;
        showDamageNumber(node.x, node.y + 0.75, node.z, txt, def.hex);
      }
    }
  }
}