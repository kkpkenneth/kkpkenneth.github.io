"use strict";

// Module: js/auto-buildings.js
// Floating campfire crystals unlocked one by one as the campfire upgrades (Nature, Mineral, Health, Wealth, Power)

const CAMPFIRE_AUTO_BUILDINGS = [
  { level: 2, id: "nature_crystal",  name: "Nature Crystal",  resource: "wood",  amount: 2,  interval: 4.0, color: 0x22c55e, label: "+2W",  hex: "#4ade80" },
  { level: 3, id: "mineral_crystal", name: "Mineral Crystal", resource: "stone", amount: 2,  interval: 4.5, color: 0x38bdf8, label: "+2S",  hex: "#7dd3fc" },
  { level: 4, id: "health_crystal",  name: "Health Crystal",  resource: "meat",  amount: 1,  interval: 5.0, color: 0xf43f5e, label: "+1M",  hex: "#fb7185", healHp: 6 },
  { level: 5, id: "wealth_crystal",  name: "Wealth Crystal",  resource: "gold",  amount: 4,  interval: 5.0, color: 0xfacc15, label: "+4G",  hex: "#fde047" },
  { level: 6, id: "power_crystal",   name: "Power Crystal",   resource: "xp",    amount: 12, interval: 5.0, color: 0xc084fc, label: "+12XP", hex: "#d8b4fe" }
];

const autoBuildingNodes = new Map();

function createCampfireCrystalMesh(def) {
  const g = new THREE.Group();

  const coreMat = new THREE.MeshStandardMaterial({
    color: def.color,
    emissive: def.color,
    emissiveIntensity: 0.65,
    roughness: 0.18,
    metalness: 0.35
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), coreMat);
  core.scale.set(0.72, 1.45, 0.72);
  core.castShadow = true;

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.035, 8, 24),
    new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.7 })
  );
  halo.rotation.x = Math.PI / 2;

  g.add(core, halo);
  g.userData.core = core;
  g.userData.halo = halo;
  return g;
}

function clearAutoBuildings() {
  for (const node of autoBuildingNodes.values()) {
    if (node.mesh && typeof structuresGroup !== "undefined") {
      structuresGroup.remove(node.mesh);
    }
  }
  autoBuildingNodes.clear();
}

function syncCampfireAutoBuildings(campfireLevel = state.campfire.level) {
  if (typeof structuresGroup === "undefined") return;
  const unlocked = CAMPFIRE_AUTO_BUILDINGS.filter(b => campfireLevel >= b.level);
  const activeIds = new Set(unlocked.map(b => b.id));

  for (const [id, node] of autoBuildingNodes.entries()) {
    if (!activeIds.has(id)) {
      structuresGroup.remove(node.mesh);
      autoBuildingNodes.delete(id);
    }
  }

  const total = Math.max(1, unlocked.length);
  unlocked.forEach((def, idx) => {
    const baseAngle = (idx / total) * Math.PI * 2;
    if (autoBuildingNodes.has(def.id)) {
      autoBuildingNodes.get(def.id).baseAngle = baseAngle;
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

    autoBuildingNodes.set(def.id, {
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

function updateAutoBuildings(dt) {
  const lv = state.campfire?.level || 1;
  const expectedCount = CAMPFIRE_AUTO_BUILDINGS.filter(b => lv >= b.level).length;
  if (autoBuildingNodes.size !== expectedCount) {
    syncCampfireAutoBuildings(lv);
  }

  const t = performance.now() * 0.001;
  const orbitSpeed = lv >= MAX_LEVEL ? 0.95 : 0.6;
  const mult = lv >= MAX_LEVEL ? 2 : 1;

  for (const node of autoBuildingNodes.values()) {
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