/* =========================================================================
       5. GAME STATE, PERSISTENCE & RADICAL MAGIC POWER SYSTEM
       ========================================================================= */
    const STORAGE_KEY = 'tower_of_hanzi_3d_rebuilt_v1';

    function createEmptyLevelState() {
      return {
        discovered: [],
        notes: {},
        solvedMachines: [],
        validatedParts: [],
        slots: {}
      };
    }

    const state = {
      levelIdx: 0,
      journalPartIdx: 0,
      selectedTrayWordId: null,
      activeNpcId: null,
      activeMachinePartIdx: null,
      nearbyTarget: null,
      disabledMagics: {},
      levels: {}
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state.levelIdx = Math.min(Math.max(parsed.levelIdx || 0, 0), LEVELS.length - 1);
          state.levels = parsed.levels || {};
          state.disabledMagics = parsed.disabledMagics || {};
        }
      } catch (e) {}
      LEVELS.forEach(lv => {
        if (!state.levels[lv.num]) state.levels[lv.num] = createEmptyLevelState();
      });
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          levelIdx: state.levelIdx,
          levels: state.levels,
          disabledMagics: state.disabledMagics
        }));
      } catch (e) {}
    }

    function getLevel() { return LEVELS[state.levelIdx] || LEVELS[0]; }
    function getLevelState(num = getLevel().num) {
      if (!state.levels[num]) state.levels[num] = createEmptyLevelState();
      return state.levels[num];
    }
    function getAllLevelWords(lv = getLevel()) { return lv.parts.flatMap(p => p.words); }
    function isWordValidated(lv, wordId) {
      const ls = getLevelState(lv.num);
      const partIdx = lv.parts.findIndex(p => p.words.some(w => w.id === wordId));
      return partIdx !== -1 && ls.validatedParts.includes(partIdx);
    }

    function getUnlockedMagics() {
      const unlocked = new Set();
      LEVELS.forEach(lv => {
        const ls = state.levels[lv.num];
        if (!ls) return;
        const allW = getAllLevelWords(lv);
        ls.discovered.forEach(wId => {
          const w = allW.find(x => x.id === wId);
          if (w) unlocked.add(getWordMagic(w).id);
        });
      });
      return unlocked;
    }

    function hasActiveMagic(magicId) {
      return getUnlockedMagics().has(magicId) && !state.disabledMagics[magicId];
    }

    window.toggleMagicPower = function(magicId) {
      if (!getUnlockedMagics().has(magicId)) {
        SoundFX.error();
        const m = RADICAL_MAGICS[magicId];
        showToast(`Discover any ${m.radical} rune to unlock ${m.name} (${m.power})!`);
        return;
      }
      SoundFX.click();
      state.disabledMagics[magicId] = !state.disabledMagics[magicId];
      saveState();
      renderMagicBar();
      updatePlayerAura();
      const m = RADICAL_MAGICS[magicId];
      showToast(`${m.name} ${state.disabledMagics[magicId] ? 'paused' : 'activated'}!`);
    };

    function renderMagicBar() {
      const bar = document.getElementById('magic-hud-bar');
      if (!bar) return;
      const unlocked = getUnlockedMagics();
      bar.innerHTML = Object.values(RADICAL_MAGICS).map(m => {
        const isUnl = unlocked.has(m.id);
        const isAct = isUnl && !state.disabledMagics[m.id];
        return `
          <button onclick="toggleMagicPower('${m.id}')" title="${m.name}: ${m.power} (${m.radical})"
            style="--magic-glow:${m.glow}; border-color:${isAct ? m.color : '#473a2f'}; background-color:${isAct ? m.color + '33' : '#241d18'};"
            class="magic-pill ${isUnl ? 'unlocked' : 'opacity-40'} ${isAct ? 'active-magic' : ''} px-2 py-1 rounded-xl border-2 flex items-center gap-1.5 shrink-0 text-left">
            <span class="font-rune text-xs font-bold" style="color:${isAct ? '#f6d57a' : '#a89882'}">${m.radical.split('/')[0]}</span>
            <span class="hidden sm:inline text-[10px] font-bold tracking-wide ${isAct ? 'text-[#f6efe2]' : 'text-[#8f7f6d]'}">${m.name}</span>
          </button>
        `;
      }).join('');
    }

    /* =========================================================================
       6. THREE.JS 3D WORLD ENGINE (Based on your clean baseline)
       ========================================================================= */
    let scene, camera, renderer, clock;
    let worldGroup = null;
    let playerGroup = null;
    let playerAuraRing = null;
    let playerPos = new THREE.Vector3(0, 0, 8.2);
    let playerTargetPos = null;
    let playerYaw = Math.PI;
    let playerVelY = 0;
    let isGrounded = true;
    let jumpSquash = 0;
    let walkBobTime = 0;
    let stepTimer = 0;
    let hazardCooldown = 0;

    // Camera orbit controls
    let camYaw = 0;
    let camPitch = 0.60;
    let camDist = 16.0;
    let isDraggingCam = false;
    let dragMoved = false;
    let prevPointer = { x: 0, y: 0 };

    // Dynamic 3D scene references
    let npcs = [];
    let machines = [];
    let hazards = [];
    let lanterns = [];
    let towerGateLeftPivot = null;
    let towerGateRightPivot = null;
    let highlightBeam = null;
    let highlightTargetPos = null;
    let highlightTimer = 0;
    let groundPlane = null;
    let walkMarkerGroup = null;

    // Input state
    const keys = {};
    const joyVec = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    function flatMat(color, extra = {}) {
      return new THREE.MeshStandardMaterial({
        color,
        flatShading: true,
        roughness: 0.85,
        metalness: 0.05,
        ...extra
      });
    }

    function initThree() {
      const container = document.getElementById('canvas-container');
      scene = new THREE.Scene();
      clock = new THREE.Clock();

      camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.1, 140);
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      const hemi = new THREE.HemisphereLight(0xfff5e4, 0x4a3b2c, 0.74);
      scene.add(hemi);

      const dirLight = new THREE.DirectionalLight(0xfff1d6, 0.96);
      dirLight.position.set(16, 26, 14);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.camera.near = 2;
      dirLight.shadow.camera.far = 75;
      dirLight.shadow.camera.left = -22;
      dirLight.shadow.camera.right = 22;
      dirLight.shadow.camera.top = 22;
      dirLight.shadow.camera.bottom = -22;
      scene.add(dirLight);

      buildPlayer();
      buildFloor3D(getLevel());
      setupPointerAndKeyboard();
      setupJoystick();
      window.addEventListener('resize', onWindowResize);
    }

    function triggerJump() {
      if (!isGrounded) return;
      playerVelY = hasActiveMagic('sky') ? 12.6 : 8.8;
      isGrounded = false;
      jumpSquash = 0.24;
      SoundFX.jump();
    }

    function buildPlayer() {
      playerGroup = new THREE.Group();

      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.45, 7), flatMat(0x2a7b76));
      cloak.position.y = 0.75;
      cloak.castShadow = true;
      playerGroup.add(cloak);

      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 5, 8), flatMat(0xf6d57a, { emissive: 0x5c3e08, emissiveIntensity: 0.35 }));
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 1.38;
      playerGroup.add(scarf);

      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 0), flatMat(0x1b1714));
      head.position.y = 1.62;
      head.castShadow = true;
      playerGroup.add(head);

      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.52, 6), flatMat(0x22635f));
      hood.position.set(0, 1.78, -0.04);
      hood.rotation.x = -0.18;
      hood.castShadow = true;
      playerGroup.add(hood);

      playerAuraRing = new THREE.Mesh(
        new THREE.RingGeometry(0.7, 0.92, 24),
        new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0 })
      );
      playerAuraRing.rotation.x = -Math.PI / 2;
      playerAuraRing.position.y = 0.05;
      playerGroup.add(playerAuraRing);

      playerGroup.position.copy(playerPos);
      scene.add(playerGroup);
    }

    function updatePlayerAura() {
      if (!playerAuraRing) return;
      const priority = ['fire', 'water', 'sky', 'wood', 'earth', 'spirit'];
      const activeId = priority.find(id => hasActiveMagic(id));
      if (activeId) {
        playerAuraRing.material.color.setHex(RADICAL_MAGICS[activeId].hex);
        playerAuraRing.material.opacity = 0.72;
      } else {
        playerAuraRing.material.opacity = 0;
      }
    }

    function buildNPCMesh(cloakColor, hatColor) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.45, 7), flatMat(cloakColor));
      body.position.y = 0.74;
      body.castShadow = true;
      g.add(body);

      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 0), flatMat(0xe8c39e));
      head.position.y = 1.6;
      head.castShadow = true;
      g.add(head);

      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.36, 0.32, 6), flatMat(hatColor));
      hat.position.y = 1.88;
      hat.castShadow = true;
      g.add(hat);

      const armPivot = new THREE.Group();
      armPivot.position.set(0.36, 1.22, 0);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.55, 5), flatMat(cloakColor));
      arm.position.y = -0.22;
      armPivot.add(arm);
      g.add(armPivot);
      g.userData.armPivot = armPivot;

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.85, 1.05, 24),
        new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.04;
      g.add(ring);
      g.userData.ring = ring;

      return g;
    }

    function buildFloor3D(lv) {
      if (worldGroup) scene.remove(worldGroup);
      worldGroup = new THREE.Group();
      npcs = [];
      machines = [];
      hazards = [];
      lanterns = [];
      highlightTimer = 0;

      const pal = lv.palette;
      const ls = getLevelState(lv.num);
      const allValidated = ls.validatedParts.length >= lv.parts.length;

      scene.background = new THREE.Color(pal.sky);
      scene.fog = new THREE.FogExp2(pal.fog, 0.018);

      // Connected Courtyard Ground & Stone Paths
      groundPlane = new THREE.Mesh(new THREE.BoxGeometry(30, 0.5, 28), flatMat(pal.floor));
      groundPlane.position.y = -0.25;
      groundPlane.receiveShadow = true;
      worldGroup.add(groundPlane);

      const mainPath = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 24), flatMat(pal.tile));
      mainPath.position.set(0, 0.01, -1);
      mainPath.receiveShadow = true;
      worldGroup.add(mainPath);

      const crossPath = new THREE.Mesh(new THREE.BoxGeometry(24, 0.06, 3.6), flatMat(pal.tile));
      crossPath.position.set(0, 0.01, 0);
      crossPath.receiveShadow = true;
      worldGroup.add(crossPath);

      // Perimeter Walls & Connected Pavilions
      const wallMat = flatMat(pal.wall);
      const darkMat = flatMat(pal.dark);
      const accentMat = flatMat(pal.accent);

      [-14.5, 14.5].forEach(x => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 28), wallMat);
        w.position.set(x, 1.7, 0);
        w.castShadow = true;
        w.receiveShadow = true;
        worldGroup.add(w);
      });

      const southWall = new THREE.Mesh(new THREE.BoxGeometry(30, 1.2, 1.1), wallMat);
      southWall.position.set(0, 0.6, 13.5);
      worldGroup.add(southWall);

      [-9.2, 9.2].forEach(x => {
        const nw = new THREE.Mesh(new THREE.BoxGeometry(11.6, 5.2, 1.4), wallMat);
        nw.position.set(x, 2.6, -13.5);
        nw.castShadow = true;
        worldGroup.add(nw);
      });

      // Swaying Red Lanterns
      [[-3.2, 6], [3.2, 6], [-3.2, -6], [3.2, -6]].forEach(([lx, lz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.6, 6), darkMat);
        post.position.set(lx, 1.8, lz);
        post.castShadow = true;
        worldGroup.add(post);
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 7, 6),
          flatMat(0xe04832, { emissive: 0xd94b2b, emissiveIntensity: 0.65 })
        );
        bulb.position.set(lx, 3.45, lz);
        worldGroup.add(bulb);
        lanterns.push({ mesh: bulb, baseX: lx, phase: Math.random() * Math.PI * 2 });
      });

      // Elemental Hazards (Water Pool West, Fire Pit East)
      const waterPool = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.14, 4.2),
        flatMat(0x2d8bb8, { emissive: 0x1b5e80, emissiveIntensity: 0.35, transparent: true, opacity: 0.88 })
      );
      waterPool.position.set(-7.4, 0.05, 6.2);
      worldGroup.add(waterPool);
      hazards.push({ type: 'water', x: -7.4, z: 6.2, rx: 2.2, rz: 2.2 });

      const firePit = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.14, 4.2),
        flatMat(0xd94b2b, { emissive: 0xff6a24, emissiveIntensity: 0.65 })
      );
      firePit.position.set(7.4, 0.05, 6.2);
      worldGroup.add(firePit);
      hazards.push({ type: 'fire', x: 7.4, z: 6.2, rx: 2.2, rz: 2.2 });

      // North Pagoda Tower Gate & Hinged Stone Doors
      const archTop = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.5, 1.8), darkMat);
      archTop.position.set(0, 5.6, -13.5);
      archTop.castShadow = true;
      worldGroup.add(archTop);

      const pagodaRoof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 2.2, 4), accentMat);
      pagodaRoof.rotation.y = Math.PI / 4;
      pagodaRoof.position.set(0, 7.4, -13.5);
      pagodaRoof.castShadow = true;
      worldGroup.add(pagodaRoof);

      towerGateLeftPivot = new THREE.Group();
      towerGateLeftPivot.position.set(-3.0, 0, -13.5);
      const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.8, 0.55), flatMat(pal.dark));
      leftDoor.position.set(1.47, 2.4, 0);
      leftDoor.castShadow = true;
      towerGateLeftPivot.add(leftDoor);
      towerGateLeftPivot.rotation.y = allValidated ? -1.35 : 0;
      worldGroup.add(towerGateLeftPivot);

      towerGateRightPivot = new THREE.Group();
      towerGateRightPivot.position.set(3.0, 0, -13.5);
      const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.8, 0.55), flatMat(pal.dark));
      rightDoor.position.set(-1.47, 2.4, 0);
      rightDoor.castShadow = true;
      towerGateRightPivot.add(rightDoor);
      towerGateRightPivot.rotation.y = allValidated ? 1.35 : 0;
      worldGroup.add(towerGateRightPivot);

      const portalGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(5.8, 4.8),
        new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide })
      );
      portalGlow.position.set(0, 2.4, -14.1);
      worldGroup.add(portalGlow);

      // Lv. 20 Oracle Turtle Summit Statue
      if (lv.num === 20) {
        const shell = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), flatMat(0x2a7b76));
        shell.scale.set(1.1, 0.65, 1.3);
        shell.position.set(0, 1.1, -2.5);
        shell.castShadow = true;
        worldGroup.add(shell);
      }

      // Highlight Beam
      highlightBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 1.9, 6.2, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xf6d57a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
      );
      highlightBeam.position.y = 3.1;
      worldGroup.add(highlightBeam);

      // 3D Click-to-Walk Destination Marker
      walkMarkerGroup = new THREE.Group();
      const markerRing = new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.68, 24),
        new THREE.MeshBasicMaterial({ color: 0xf6d57a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
      );
      markerRing.rotation.x = -Math.PI / 2;
      markerRing.position.y = 0.06;
      walkMarkerGroup.add(markerRing);

      const markerPin = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        flatMat(0x4fd1c5, { emissive: 0x2a7b76, emissiveIntensity: 0.65 })
      );
      markerPin.position.y = 0.85;
      walkMarkerGroup.add(markerPin);
      walkMarkerGroup.userData = { ring: markerRing, pin: markerPin };
      walkMarkerGroup.visible = false;
      worldGroup.add(walkMarkerGroup);

      // Place Interactive Rune Machines & Companion Hint NPCs for each Part
      const partCoords = [
        [-8.2, 0.2],
        [8.2, 0.2],
        [-8.2, -7.8],
        [8.2, -7.8]
      ];
      const npcCloaks = [0x3a98b9, 0xc85a3b, 0x2e3b5e, 0xd49b27];

      lv.parts.forEach((part, idx) => {
        const [mx, mz] = partCoords[idx % partCoords.length];
        const mGroup = new THREE.Group();
        mGroup.position.set(mx, 0, mz);

        const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 1.4), flatMat(0x4a3d33));
        base.position.y = 0.67;
        base.castShadow = true;
        mGroup.add(base);

        const isSolved = ls.solvedMachines.includes(idx);
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 0.35, 1.05),
          flatMat(isSolved ? 0x2a7b76 : 0xd49b27, { emissive: isSolved ? 0x1a5c56 : 0x8c5e10, emissiveIntensity: 0.4 })
        );
        panel.position.y = 1.45;
        panel.rotation.x = 0.25;
        mGroup.add(panel);

        mGroup.userData = { interactType: 'machine', partIdx: idx };
        worldGroup.add(mGroup);
        machines.push({ group: mGroup, panel, partIdx: idx, pos: new THREE.Vector3(mx, 0, mz) });

        // Companion NPC standing beside the machine
        const nx = mx + (mx < 0 ? 2.5 : -2.5);
        const nz = mz + 1.3;
        const npcPos = new THREE.Vector3(nx, 0, nz);
        const def = {
          id: `npc_${lv.num}_${idx}`,
          partIdx: idx,
          name: part.npcName || 'Tower Scribe',
          gestureCaption: part.npcHint || part.desc,
          wordIds: part.words.map(w => w.id),
          pos: npcPos,
          landmarkPos: new THREE.Vector3(mx, 0, mz)
        };
        const mesh = buildNPCMesh(npcCloaks[idx % npcCloaks.length], 0xf6efe2);
        mesh.position.copy(npcPos);
        mesh.userData.npcDef = def;
        mesh.userData.gestureTimer = 0;
        worldGroup.add(mesh);
        npcs.push({ def, mesh });
      });

      scene.add(worldGroup);

      playerPos.set(0, 0, 8.8);
      playerTargetPos = null;
      playerVelY = 0;
      isGrounded = true;
      playerGroup.position.copy(playerPos);
      closeDialogue();
      updatePlayerAura();
    }

    function onWindowResize() {
      const container = document.getElementById('canvas-container');
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }

    /* =========================================================================
       7. INPUT CONTROLS (Keyboard, Click-to-Walk, Orbit Drag, Mobile Joystick)
       ========================================================================= */
    function setupPointerAndKeyboard() {
      window.addEventListener('keydown', e => {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        keys[e.code] = true;
        if (e.code === 'Space') {
          e.preventDefault();
          triggerJump();
        } else if (e.code === 'KeyE') {
          if (state.nearbyTarget) {
            e.preventDefault();
            triggerNearbyInteraction();
          }
        } else if (e.code === 'KeyJ') {
          e.preventDefault();
          const jm = document.getElementById('journal-modal');
          if (jm.classList.contains('hidden')) openJournal();
          else closeJournal();
        } else if (e.code === 'KeyM') {
          e.preventDefault();
          const mm = document.getElementById('map-modal');
          if (mm.classList.contains('hidden')) openMapModal();
          else closeMapModal();
        } else if (e.code === 'Escape') {
          closeDialogue();
          closeMachineModal();
          closeNoteModal();
        }
      });
      window.addEventListener('keyup', e => { keys[e.code] = false; });

      const dom = renderer.domElement;
      dom.addEventListener('pointerdown', e => {
        isDraggingCam = true;
        dragMoved = false;
        prevPointer = { x: e.clientX, y: e.clientY };
      });
      window.addEventListener('pointermove', e => {
        if (!isDraggingCam) return;
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
        camYaw -= dx * 0.0065;
        camPitch = Math.max(0.28, Math.min(1.18, camPitch + dy * 0.0055));
        prevPointer = { x: e.clientX, y: e.clientY };
      });
      window.addEventListener('pointerup', e => {
        if (!isDraggingCam) return;
        isDraggingCam = false;
        if (!dragMoved && e.target === dom) {
          handleCanvasTap(e.clientX, e.clientY);
        }
      });
      dom.addEventListener('wheel', e => {
        camDist = Math.max(9, Math.min(25, camDist + e.deltaY * 0.01));
      }, { passive: true });

      const mobileJumpBtn = document.getElementById('btn-mobile-jump');
      mobileJumpBtn.addEventListener('touchstart', e => { e.preventDefault(); triggerJump(); }, { passive: false });
      mobileJumpBtn.addEventListener('click', () => triggerJump());
    }

    function handleCanvasTap(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);

      const reach = hasActiveMagic('earth') ? 8.0 : 6.2;

      // Check Machines
      const machHits = raycaster.intersectObjects(machines.map(m => m.group), true);
      if (machHits.length > 0) {
        let obj = machHits[0].object;
        while (obj && obj.userData.interactType !== 'machine') obj = obj.parent;
        if (obj) {
          const m = machines.find(x => x.partIdx === obj.userData.partIdx);
          if (m) {
            if (playerPos.distanceTo(m.pos) < reach) openMachineModal(m.partIdx);
            else {
              const dir = new THREE.Vector3().subVectors(playerPos, m.pos).normalize();
              playerTargetPos = m.pos.clone().addScaledVector(dir, 2.2);
              playerTargetPos.y = 0;
              showToast('Walking to Rune Console...');
            }
            return;
          }
        }
      }

      // Check NPCs
      const npcHits = raycaster.intersectObjects(npcs.map(n => n.mesh), true);
      if (npcHits.length > 0) {
        let obj = npcHits[0].object;
        while (obj && !obj.userData.npcDef) obj = obj.parent;
        if (obj && obj.userData.npcDef) {
          const npcEntry = npcs.find(n => n.def.id === obj.userData.npcDef.id);
          if (npcEntry) {
            if (playerPos.distanceTo(npcEntry.def.pos) < reach) interactWithNPC(npcEntry);
            else {
              const dir = new THREE.Vector3().subVectors(playerPos, npcEntry.def.pos).normalize();
              playerTargetPos = npcEntry.def.pos.clone().addScaledVector(dir, 2.2);
              playerTargetPos.y = 0;
              showToast(`Walking to ${npcEntry.def.name}...`);
            }
            return;
          }
        }
      }

      // Click-to-walk on ground
      if (groundPlane) {
        const groundHits = raycaster.intersectObject(groundPlane);
        if (groundHits.length > 0) {
          const pt = groundHits[0].point;
          playerTargetPos = new THREE.Vector3(pt.x, 0, pt.z);
        }
      }
    }

    function setupJoystick() {
      const zone = document.getElementById('joystick-zone');
      const knob = document.getElementById('joystick-knob');
      let activeId = null;
      const maxR = 36;

      function updateJoy(touch) {
        const rect = zone.getBoundingClientRect();
        let dx = touch.clientX - (rect.left + rect.width / 2);
        let dy = touch.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        joyVec.x = dx / maxR;
        joyVec.y = dy / maxR;
      }

      zone.addEventListener('touchstart', e => {
        e.preventDefault();
        if (activeId === null && e.changedTouches.length > 0) {
          activeId = e.changedTouches[0].identifier;
          updateJoy(e.changedTouches[0]);
        }
      }, { passive: false });
      zone.addEventListener('touchmove', e => {
        e.preventDefault();
        for (const t of e.changedTouches) if (t.identifier === activeId) updateJoy(t);
      }, { passive: false });
      function endJoy(e) {
        for (const t of e.changedTouches) {
          if (t.identifier === activeId) {
            activeId = null; joyVec.x = 0; joyVec.y = 0;
            knob.style.transform = 'translate(0px, 0px)';
          }
        }
      }
      zone.addEventListener('touchend', endJoy);
      zone.addEventListener('touchcancel', endJoy);
    }

    /* =========================================================================
       8. MAIN ANIMATION LOOP
       ========================================================================= */
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      let moveX = 0, moveZ = 0;
      if (keys['KeyW'] || keys['ArrowUp']) moveZ -= 1;
      if (keys['KeyS'] || keys['ArrowDown']) moveZ += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;
      if (Math.abs(joyVec.x) > 0.1 || Math.abs(joyVec.y) > 0.1) {
        moveX += joyVec.x;
        moveZ += joyVec.y;
      }

      const speed = hasActiveMagic('wood') ? 9.6 : 6.2;
      let isMoving = false;

      if (Math.abs(moveX) > 0.05 || Math.abs(moveZ) > 0.05) {
        playerTargetPos = null;
        const len = Math.hypot(moveX, moveZ);
        moveX /= len; moveZ /= len;
        const sinY = Math.sin(camYaw), cosY = Math.cos(camYaw);
        const worldX = moveX * cosY + moveZ * sinY;
        const worldZ = -moveX * sinY + moveZ * cosY;
        playerPos.x += worldX * speed * dt;
        playerPos.z += worldZ * speed * dt;
        playerYaw = Math.atan2(worldX, worldZ);
        isMoving = true;
      } else if (playerTargetPos) {
        const dx = playerTargetPos.x - playerPos.x;
        const dz = playerTargetPos.z - playerPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.25) {
          const step = Math.min(dist, speed * dt);
          playerPos.x += (dx / dist) * step;
          playerPos.z += (dz / dist) * step;
          playerYaw = Math.atan2(dx, dz);
          isMoving = true;
        } else {
          playerTargetPos = null;
        }
      }

      // Bounds & Open North Gate Walk-Through
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const allValidated = ls.validatedParts.length >= lv.parts.length;
      const inGateCorridor = allValidated && Math.abs(playerPos.x) < 2.5;
      playerPos.x = Math.max(-13.2, Math.min(13.2, playerPos.x));
      playerPos.z = Math.max(inGateCorridor ? -14.5 : -11.8, Math.min(12.2, playerPos.z));

      if (inGateCorridor && playerPos.z < -13.6) {
        if (state.levelIdx < LEVELS.length - 1) {
          selectLevel(state.levelIdx + 1);
          return;
        } else {
          playerPos.z = -11.2;
          showToast('You have mastered all 24 Tiers of Hanzi!');
        }
      }

      // Elemental Hazard Checks (Water Pool & Fire Pit)
      if (hazardCooldown > 0) hazardCooldown -= dt;
      if (playerPos.y < 0.45) {
        for (const hz of hazards) {
          if (Math.abs(playerPos.x - hz.x) < hz.rx && Math.abs(playerPos.z - hz.z) < hz.rz) {
            if (hz.type === 'water' && !hasActiveMagic('water')) {
              playerPos.z = hz.z + hz.rz + 0.55;
              playerTargetPos = null;
              if (hazardCooldown <= 0) {
                hazardCooldown = 1.6;
                SoundFX.error();
                showToast('Unlock Water Stride (水/氵) to walk across water!');
              }
            } else if (hz.type === 'fire' && !hasActiveMagic('fire')) {
              playerPos.z = hz.z + hz.rz + 0.55;
              playerTargetPos = null;
              if (hazardCooldown <= 0) {
                hazardCooldown = 1.6;
                SoundFX.error();
                showToast('Unlock Flame Ward (火/灬/心) to walk across fire!');
              }
            }
          }
        }
      }

      // Jump Physics & Gravity
      if (!isGrounded || playerVelY !== 0) {
        playerVelY -= 24.0 * dt;
        playerPos.y += playerVelY * dt;
        if (playerPos.y <= 0) {
          playerPos.y = 0;
          playerVelY = 0;
          isGrounded = true;
          jumpSquash = -0.22;
          SoundFX.land();
        }
      }
      jumpSquash += (0 - jumpSquash) * Math.min(1, dt * 12);

      if (isMoving && isGrounded) {
        walkBobTime += dt * 11;
        stepTimer -= dt;
        if (stepTimer <= 0) { SoundFX.step(); stepTimer = 0.34; }
      } else {
        walkBobTime = 0;
      }

      const bobY = isGrounded ? Math.abs(Math.sin(walkBobTime)) * 0.14 : 0;
      playerGroup.position.set(playerPos.x, playerPos.y + bobY, playerPos.z);

      let yawDiff = playerYaw - playerGroup.rotation.y;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      playerGroup.rotation.y += yawDiff * Math.min(1, dt * 12);

      const scaleY = 1 + jumpSquash;
      const scaleXZ = 1 - jumpSquash * 0.45;
      playerGroup.scale.set(scaleXZ, scaleY, scaleXZ);

      // Smooth Orbit Camera Follow
      const camX = playerPos.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
      const camY = playerPos.y + 1.6 + Math.sin(camPitch) * camDist;
      const camZ = playerPos.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(1, dt * 8));
      camera.lookAt(playerPos.x, playerPos.y + 1.35, playerPos.z);

      // Lantern sway & Pagoda Gate Animation
      lanterns.forEach(l => {
        l.mesh.position.x = l.baseX + Math.sin(elapsed * 1.9 + l.phase) * 0.08;
      });

      // Animate 3D Click-to-Walk Destination Marker
      if (walkMarkerGroup) {
        if (playerTargetPos) {
          walkMarkerGroup.visible = true;
          walkMarkerGroup.position.set(playerTargetPos.x, 0, playerTargetPos.z);
          const pulse = 1 + Math.sin(elapsed * 7.5) * 0.16;
          walkMarkerGroup.userData.ring.scale.set(pulse, pulse, 1);
          walkMarkerGroup.userData.pin.position.y = 0.82 + Math.sin(elapsed * 6.0) * 0.16;
          walkMarkerGroup.userData.pin.rotation.y = elapsed * 2.8;
        } else {
          walkMarkerGroup.visible = false;
        }
      }

      if (towerGateLeftPivot && towerGateRightPivot) {
        const targetL = allValidated ? -1.35 : 0;
        const targetR = allValidated ? 1.35 : 0;
        towerGateLeftPivot.rotation.y += (targetL - towerGateLeftPivot.rotation.y) * Math.min(1, dt * 2.2);
        towerGateRightPivot.rotation.y += (targetR - towerGateRightPivot.rotation.y) * Math.min(1, dt * 2.2);
      }

      if (highlightBeam && highlightTimer > 0) {
        highlightTimer -= dt;
        highlightBeam.position.set(highlightTargetPos.x, 3.1, highlightTargetPos.z);
        highlightBeam.material.opacity = Math.max(0, Math.min(0.32, highlightTimer * 0.12)) * (0.7 + 0.3 * Math.sin(elapsed * 6));
        highlightBeam.rotation.y = elapsed * 0.8;
      } else if (highlightBeam) {
        highlightBeam.material.opacity = 0;
      }

      // Nearby Interactable Detection (NPCs & Rune Machines)
      const reach = hasActiveMagic('earth') ? 5.2 : 3.8;
      let closestTarget = null;
      let closestDist = reach;

      machines.forEach(m => {
        const dist = Math.hypot(playerPos.x - m.pos.x, playerPos.z - m.pos.z);
        if (dist < closestDist) {
          closestDist = dist;
          closestTarget = { type: 'machine', partIdx: m.partIdx, label: `Inspect ${lv.parts[m.partIdx].title} (E)` };
        }
      });

      npcs.forEach(npc => {
        const dist = Math.hypot(playerPos.x - npc.def.pos.x, playerPos.z - npc.def.pos.z);
        if (dist < closestDist) {
          closestDist = dist;
          closestTarget = { type: 'npc', npc, label: `Talk to ${npc.def.name} (E)` };
        }
        const isActive = state.activeNpcId === npc.def.id;
        npc.mesh.userData.ring.material.opacity = (dist < 4.2 || isActive) ? (0.45 + 0.25 * Math.sin(elapsed * 4)) : 0;

        if (dist < 6.0 || isActive) {
          const lookAngle = Math.atan2(playerPos.x - npc.def.pos.x, playerPos.z - npc.def.pos.z);
          let diff = lookAngle - npc.mesh.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          npc.mesh.rotation.y += diff * Math.min(1, dt * 6);
        }

        const arm = npc.mesh.userData.armPivot;
        if (npc.mesh.userData.gestureTimer > 0) {
          npc.mesh.userData.gestureTimer -= dt;
          arm.rotation.x = -1.2 + Math.sin(elapsed * 10) * 0.35;
          arm.rotation.z = 0.35;
        } else {
          arm.rotation.x += (0 - arm.rotation.x) * Math.min(1, dt * 6);
          arm.rotation.z += (0 - arm.rotation.z) * Math.min(1, dt * 6);
        }
      });

      state.nearbyTarget = closestTarget;
      const interactBtn = document.getElementById('btn-interact');
      if (closestTarget && !state.activeNpcId && state.activeMachinePartIdx === null) {
        interactBtn.classList.remove('hidden');
        document.getElementById('btn-interact-label').textContent = closestTarget.label;
      } else {
        interactBtn.classList.add('hidden');
      }

      // Proximity Auto-Close Dialogue (> 7.5 units)
      if (state.activeNpcId) {
        const activeNpc = npcs.find(n => n.def.id === state.activeNpcId);
        if (activeNpc) {
          const d = Math.hypot(playerPos.x - activeNpc.def.pos.x, playerPos.z - activeNpc.def.pos.z);
          if (d > 7.5) closeDialogue();
          else updateSpeechBubblePosition(activeNpc);
        }
      }

      renderer.render(scene, camera);
    }

    function triggerNearbyInteraction() {
      if (!state.nearbyTarget) return;
      if (state.nearbyTarget.type === 'npc') interactWithNPC(state.nearbyTarget.npc);
      else if (state.nearbyTarget.type === 'machine') openMachineModal(state.nearbyTarget.partIdx);
    }

    function updateSpeechBubblePosition(npc) {
      const bubble = document.getElementById('speech-bubble-3d');
      const headPos = npc.def.pos.clone();
      headPos.y += 2.45;
      headPos.project(camera);
      if (headPos.z > 1) { bubble.classList.add('hidden'); return; }
      const x = (headPos.x * 0.5 + 0.5) * window.innerWidth;
      const y = (-headPos.y * 0.5 + 0.5) * window.innerHeight;
      bubble.style.left = `${Math.max(150, Math.min(window.innerWidth - 150, x))}px`;
      bubble.style.top = `${Math.max(120, Math.min(window.innerHeight - 160, y))}px`;
      bubble.classList.remove('hidden');
    }

    /* =========================================================================
       9. NPC DIALOGUE & INTERACTIVE RUNE MACHINE PUZZLE
       ========================================================================= */
    function interactWithNPC(npc) {
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const def = npc.def;

      state.activeNpcId = def.id;
      npc.mesh.userData.gestureTimer = 2.6;
      highlightTargetPos = def.landmarkPos.clone();
      highlightTimer = 4.2;

      let newlyFound = 0;
      def.wordIds.forEach(wId => {
        if (!ls.discovered.includes(wId)) {
          ls.discovered.push(wId);
          newlyFound++;
        }
      });

      if (newlyFound > 0) {
        SoundFX.discover();
        showToast(`Discovered ${newlyFound} new Hanzi rune${newlyFound > 1 ? 's' : ''}!`);
        saveState();
        updateHUD();
      } else {
        SoundFX.click();
      }

      const allW = getAllLevelWords(lv);
      const spokenText = def.wordIds.map(id => allW.find(w => w.id === id)?.glyph || '').join(' ');
      speakChinese(spokenText);

      renderActiveDialogue();
    }

    function renderGlyphChipHTML(lv, wordId, compact = false) {
      const ls = getLevelState(lv.num);
      const word = getAllLevelWords(lv).find(w => w.id === wordId);
      if (!word) return '';
      const validated = isWordValidated(lv, wordId);
      const note = ls.notes[wordId];
      const mag = getWordMagic(word);

      let topLabel = `<span class="text-[9px] font-bold px-1.5 rounded-full" style="background:${mag.color}25;color:${mag.color}">${mag.glyphRadical}</span>`;
      if (validated) {
        topLabel = `<span class="text-[10px] font-bold uppercase tracking-wider text-[#2a7b76]">${word.meaning}</span>`;
      } else if (note) {
        topLabel = `<span class="text-[10px] italic font-semibold text-[#b86b14]">${escapeHTML(note)}</span>`;
      }

      return `
        <button onclick="openNoteModal('${wordId}')"
          class="cel-btn ${compact ? 'px-2 py-1' : 'px-3 py-1.5'} rounded-xl flex flex-col items-center justify-center ${
            validated ? 'bg-[#f6d57a]/55 border-[#d49b27]' : 'bg-white'
          }">
          ${topLabel}
          <span class="font-rune ${compact ? 'text-lg' : 'text-xl sm:text-2xl'} font-bold text-[#1b1714]">${word.glyph}</span>
          ${validated && !compact ? `<span class="text-[10px] text-[#5c4d3e] italic">${word.roman}</span>` : ''}
        </button>
      `;
    }

    function renderActiveDialogue() {
      if (!state.activeNpcId) return;
      const npc = npcs.find(n => n.def.id === state.activeNpcId);
      if (!npc) return;
      const lv = getLevel();
      const def = npc.def;

      document.getElementById('bubble-speaker').textContent = def.name;
      document.getElementById('bubble-glyphs').innerHTML = def.wordIds.map(id => renderGlyphChipHTML(lv, id, true)).join('');
      updateSpeechBubblePosition(npc);

      document.getElementById('dlg-speaker').textContent = def.name;
      document.getElementById('dlg-gesture-text').textContent = def.gestureCaption;
      document.getElementById('dlg-glyphs').innerHTML = def.wordIds.map(id => renderGlyphChipHTML(lv, id, false)).join('');
      document.getElementById('dialogue-bar').classList.remove('hidden');
    }

    function closeDialogue() {
      state.activeNpcId = null;
      highlightTimer = 0;
      document.getElementById('dialogue-bar').classList.add('hidden');
      document.getElementById('speech-bubble-3d').classList.add('hidden');
    }

    function replayActiveNpcVoice() {
      if (!state.activeNpcId) return;
      const npc = npcs.find(n => n.def.id === state.activeNpcId);
      if (!npc) return;
      const allW = getAllLevelWords();
      speakChinese(npc.def.wordIds.map(id => allW.find(w => w.id === id)?.glyph || '').join(' '));
    }

    let machineStep = 0;
    let machineOrder = [];

    function openMachineModal(partIdx) {
      closeDialogue();
      const lv = getLevel();
      const part = lv.parts[partIdx];
      if (!part) return;
      SoundFX.click();
      state.activeMachinePartIdx = partIdx;
      machineStep = 0;
      machineOrder = [...part.words].sort(() => Math.random() - 0.5);
      const modal = document.getElementById('machine-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      renderMachineModal();
    }

    function closeMachineModal() {
      state.activeMachinePartIdx = null;
      const modal = document.getElementById('machine-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function renderMachineModal() {
      if (state.activeMachinePartIdx === null) return;
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const part = lv.parts[state.activeMachinePartIdx];
      const solved = ls.solvedMachines.includes(state.activeMachinePartIdx);

      document.getElementById('machine-subtitle').textContent = `Lv. ${lv.num} • ${lv.title}`;
      document.getElementById('machine-title').textContent = part.title;
      document.getElementById('machine-desc').textContent = part.desc;
      document.getElementById('machine-feedback').textContent = solved
        ? 'Console calibrated! Open your Journal (J) to stamp the Imperial Seal.'
        : '';

      document.getElementById('machine-progress').innerHTML = part.words.map((w, i) => {
        const done = solved || i < machineStep;
        const active = !solved && i === machineStep;
        return `
          <div class="p-2 rounded-xl border-2 text-center ${
            done ? 'border-[#4fd1c5] bg-[#4fd1c5]/15' : active ? 'border-[#f6d57a] bg-[#f6d57a]/15' : 'border-[#4a3d33] bg-[#1a1512]/60'
          }">
            <div class="mb-1">${renderConceptSVG(w)}</div>
            <div class="font-rune text-sm font-bold ${done ? 'text-[#4fd1c5]' : 'text-[#d6c7b2]'}">${done ? w.glyph : (active ? 'NEXT' : '...')}</div>
          </div>
        `;
      }).join('');

      document.getElementById('machine-buttons').innerHTML = machineOrder.map(w => {
        const mag = getWordMagic(w);
        const idxInPart = part.words.findIndex(x => x.id === w.id);
        const pressed = solved || idxInPart < machineStep;
        return `
          <button onclick="pressMachineButton('${w.id}')" ${pressed ? 'disabled' : ''}
            class="rune-stone px-4 py-2.5 rounded-xl flex flex-col items-center ${pressed ? 'opacity-40' : ''}">
            <span class="text-[9px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33;color:${mag.color}">${mag.glyphRadical} • ${mag.name}</span>
            <span class="font-rune text-2xl font-bold text-[#f6efe2]">${w.glyph}</span>
          </button>
        `;
      }).join('');
    }

    window.pressMachineButton = function(wordId) {
      if (state.activeMachinePartIdx === null) return;
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const part = lv.parts[state.activeMachinePartIdx];
      const expected = part.words[machineStep];
      if (!expected) return;

      if (!ls.discovered.includes(wordId)) {
        ls.discovered.push(wordId);
        saveState();
        updateHUD();
      }

      if (wordId === expected.id) {
        SoundFX.slot();
        speakChinese(expected.glyph);
        machineStep++;
        if (machineStep >= part.words.length) {
          if (!ls.solvedMachines.includes(state.activeMachinePartIdx)) {
            ls.solvedMachines.push(state.activeMachinePartIdx);
          }
          part.words.forEach(w => { if (!ls.discovered.includes(w.id)) ls.discovered.push(w.id); });
          saveState();
          SoundFX.validate();
          const mObj = machines.find(m => m.partIdx === state.activeMachinePartIdx);
          if (mObj) mObj.panel.material.color.setHex(0x2a7b76);
          updateHUD();
          showToast(`${part.title} calibrated! Open your Journal (J) to seal the runes.`);
        }
        renderMachineModal();
      } else {
        SoundFX.error();
        document.getElementById('machine-feedback').textContent = 'Not that label — match the highlighted clue in order!';
      }
    };

    /* =========================================================================
       10. RUNE INSPECTION & PROVISIONAL NOTE MODAL
       ========================================================================= */
    let activeNoteWordId = null;

    window.openNoteModal = function(wordId) {
      SoundFX.click();
      activeNoteWordId = wordId;
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const word = getAllLevelWords(lv).find(w => w.id === wordId);
      if (!word) return;
      const validated = isWordValidated(lv, wordId);
      const mag = getWordMagic(word);

      document.getElementById('note-modal-glyph').textContent = word.glyph;
      const magicEl = document.getElementById('note-modal-magic');
      magicEl.style.borderColor = mag.color;
      magicEl.style.color = mag.color;
      magicEl.style.backgroundColor = mag.color + '1a';
      magicEl.textContent = `Radical ${mag.glyphRadical} • ${mag.name} (${mag.power})`;

      const phoneticBox = document.getElementById('note-phonetic-box');
      phoneticBox.classList.add('hidden');
      phoneticBox.textContent = `Pinyin: ${word.roman}`;

      const inputSec = document.getElementById('note-input-section');
      const valSec = document.getElementById('note-validated-section');
      const statusEl = document.getElementById('note-modal-status');

      if (validated) {
        inputSec.classList.add('hidden');
        valSec.classList.remove('hidden');
        statusEl.textContent = 'Sealed in Codex';
        statusEl.className = 'text-xs font-bold text-[#2a7b76]';
        document.getElementById('note-validated-meaning').textContent = word.meaning;
        document.getElementById('note-validated-roman').textContent = `Pinyin: ${word.roman}`;
      } else {
        inputSec.classList.remove('hidden');
        valSec.classList.add('hidden');
        statusEl.textContent = 'Undeciphered Rune';
        statusEl.className = 'text-xs font-semibold text-[#b86b14]';
        const input = document.getElementById('note-input');
        input.value = ls.notes[wordId] || '';
        setTimeout(() => input.focus(), 50);
      }

      const modal = document.getElementById('note-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    };

    function closeNoteModal() {
      const modal = document.getElementById('note-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      activeNoteWordId = null;
    }

    /* =========================================================================
       11. LEATHER-BOUND JOURNAL (BOOK & WAX SEAL ANIMATION)
       ========================================================================= */
    function openJournal() {
      SoundFX.click();
      state.selectedTrayWordId = null;
      const lv = getLevel();
      if (state.journalPartIdx >= lv.parts.length) state.journalPartIdx = 0;
      document.getElementById('journal-feedback').textContent = '';
      const modal = document.getElementById('journal-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      renderJournal();
    }

    function closeJournal() {
      SoundFX.click();
      const modal = document.getElementById('journal-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function spawnJournalSparks() {
      const layer = document.getElementById('journal-spark-layer');
      if (!layer) return;
      layer.innerHTML = '';
      for (let i = 0; i < 24; i++) {
        const dot = document.createElement('div');
        dot.className = 'spark-dot';
        const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.25;
        const dist = 50 + Math.random() * 110;
        dot.style.left = '82%';
        dot.style.top = '18%';
        dot.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
        layer.appendChild(dot);
      }
      setTimeout(() => { layer.innerHTML = ''; }, 950);
    }

    function renderJournal(flashValidated = false) {
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const partIdx = Math.min(state.journalPartIdx, lv.parts.length - 1);
      const part = lv.parts[partIdx];
      const isSealed = ls.validatedParts.includes(partIdx);

      document.getElementById('journal-tier-sub').textContent = `Lv. ${lv.num} • ${lv.title} (${lv.subtitle})`;

      // Chapter Tabs
      document.getElementById('journal-page-tabs').innerHTML = lv.parts.map((p, idx) => {
        const active = idx === partIdx;
        const sealed = ls.validatedParts.includes(idx);
        return `
          <button onclick="switchJournalPart(${idx})"
            class="cel-btn px-3 py-1 rounded-lg text-xs font-bold ${active ? 'bg-[#f6d57a] text-[#1b1714]' : 'bg-[#f6efe2] text-[#5c4328]'}">
            Page ${idx + 1} ${sealed ? '✓' : ''}
          </button>
        `;
      }).join('');

      const partSlots = ls.slots[partIdx] || {};
      const allWords = getAllLevelWords(lv);

      // Concept Cards Grid
      document.getElementById('journal-cards-grid').innerHTML = part.words.map((targetWord, slotIdx) => {
        const assignedWordId = isSealed ? targetWord.id : partSlots[slotIdx];
        const assignedWord = assignedWordId ? allWords.find(w => w.id === assignedWordId) : null;
        return `
          <div onclick="handleJournalCardClick(${slotIdx})"
            class="cel-card rounded-xl p-2.5 flex flex-col items-center justify-between text-center cursor-pointer transition ${
              isSealed ? 'bg-[#f6d57a]/35 border-[#d49b27]' : state.selectedTrayWordId ? 'hover:bg-[#f6d57a]/25 border-[#2a7b76]' : 'bg-white'
            } ${flashValidated ? 'validated-flash' : ''}">
            <div class="mb-1.5">${renderConceptSVG(targetWord)}</div>
            <div class="text-[11px] font-bold text-[#5c4328] mb-1.5">${targetWord.meaning}</div>
            <div class="w-full min-h-[52px] rounded-lg border-2 ${
              assignedWord ? (isSealed ? 'border-[#d49b27] bg-[#f6efe2]' : 'border-[#1b1714] bg-[#2a211b]') : 'border-dashed border-[#b5a48e] bg-[#f6efe2]/70'
            } flex flex-col items-center justify-center p-1">
              ${assignedWord
                ? `<span class="font-rune text-2xl font-bold ${isSealed ? 'text-[#1b1714]' : 'text-[#f6d57a]'}">${assignedWord.glyph}</span>
                   ${isSealed ? `<span class="text-[10px] italic text-[#2a7b76] font-semibold">${assignedWord.roman}</span>` : ''}`
                : `<span class="text-[10px] text-[#8f7f6d] font-medium">Tap to place</span>`}
            </div>
          </div>
        `;
      }).join('');

      // Wax Seal Stamp
      const sealEl = document.getElementById('journal-wax-seal');
      if (isSealed) {
        sealEl.classList.remove('hidden');
        if (flashValidated) {
          sealEl.classList.remove('animate-seal');
          void sealEl.offsetWidth;
          sealEl.classList.add('animate-seal');
          spawnJournalSparks();
        }
      } else {
        sealEl.classList.add('hidden');
      }

      // Validate Button
      const valBtn = document.getElementById('btn-validate-page');
      const filledCount = Object.keys(partSlots).length;
      if (isSealed) {
        valBtn.disabled = true;
        valBtn.innerHTML = `<span>PAGE SEALED (証)</span>`;
      } else {
        valBtn.disabled = filledCount < part.words.length;
        valBtn.innerHTML = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>STAMP IMPERIAL SEAL (${filledCount}/${part.words.length})</span>`;
      }

      // Discovered Rune Stones Tray
      const slottedIds = new Set(Object.values(partSlots));
      const trayIds = ls.discovered.filter(id => !isWordValidated(lv, id) && !slottedIds.has(id));
      const tray = document.getElementById('journal-tray');
      if (trayIds.length === 0) {
        tray.innerHTML = `<span class="text-xs text-[#7a6855] italic">Inspect 3D Rune Consoles or talk to NPCs to collect runes for this tier.</span>`;
      } else {
        tray.innerHTML = trayIds.map(id => {
          const w = allWords.find(x => x.id === id);
          if (!w) return '';
          const note = ls.notes[id];
          const sel = state.selectedTrayWordId === id;
          const mag = getWordMagic(w);
          return `
            <button onclick="selectTrayWord('${id}')"
              class="rune-stone ${sel ? 'selected-rune' : ''} px-3 py-1.5 rounded-xl flex flex-col items-center">
              <span class="text-[9px] font-bold px-1.5 rounded-full mb-0.5" style="background:${mag.color}33; color:${mag.color};">${mag.glyphRadical}</span>
              ${note ? `<span class="text-[10px] italic text-[#f6d57a]/85">${escapeHTML(note)}</span>` : ''}
              <span class="font-rune text-2xl font-bold leading-tight">${w.glyph}</span>
            </button>
          `;
        }).join('');
      }
    }

    window.switchJournalPart = function(idx) {
      SoundFX.click();
      state.journalPartIdx = idx;
      state.selectedTrayWordId = null;
      document.getElementById('journal-feedback').textContent = '';
      renderJournal();
    };

    window.selectTrayWord = function(wordId) {
      SoundFX.click();
      state.selectedTrayWordId = state.selectedTrayWordId === wordId ? null : wordId;
      renderJournal();
    };

    window.handleJournalCardClick = function(slotIdx) {
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      const partIdx = state.journalPartIdx;
      if (ls.validatedParts.includes(partIdx)) return;
      if (!ls.slots[partIdx]) ls.slots[partIdx] = {};

      if (state.selectedTrayWordId) {
        ls.slots[partIdx][slotIdx] = state.selectedTrayWordId;
        state.selectedTrayWordId = null;
        SoundFX.slot();
        saveState();
        renderJournal();
      } else if (ls.slots[partIdx][slotIdx]) {
        delete ls.slots[partIdx][slotIdx];
        SoundFX.click();
        saveState();
        renderJournal();
      }
    };

    /* =========================================================================
       12. 24-TIER TOWER MAP & HUD
       ========================================================================= */
    function openMapModal() {
      SoundFX.click();
      const list = document.getElementById('tower-map-list');
      list.innerHTML = LEVELS.map((lv, idx) => {
        const ls = getLevelState(lv.num);
        const sealedCount = ls.validatedParts.length;
        const totalParts = lv.parts.length;
        const active = idx === state.levelIdx;
        const hexColor = '#' + lv.palette.wall.toString(16).padStart(6, '0');
        return `
          <button onclick="selectLevel(${idx})"
            class="cel-btn text-left p-3 rounded-xl flex items-center justify-between gap-2.5 ${
              active ? 'bg-[#f6d57a]/50 border-[#d49b27]' : 'bg-white hover:bg-[#f8f2e4]'
            }">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-lg border-2 border-[#1b1714] flex items-center justify-center font-display font-bold text-sm text-[#f6efe2] shrink-0" style="background-color:${hexColor}">
                ${lv.num}
              </div>
              <div class="min-w-0">
                <div class="font-display font-bold text-xs sm:text-sm text-[#1b1714] truncate">${lv.title}</div>
                <div class="font-rune text-xs text-[#5c4d3e] truncate">${lv.subtitle}</div>
              </div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-[11px] font-bold ${sealedCount === totalParts ? 'text-[#2a7b76]' : 'text-[#b86b14]'}">${sealedCount}/${totalParts} Sealed</div>
            </div>
          </button>
        `;
      }).join('');

      const modal = document.getElementById('map-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeMapModal() {
      const modal = document.getElementById('map-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    window.selectLevel = function(idx) {
      SoundFX.click();
      state.levelIdx = idx;
      state.journalPartIdx = 0;
      saveState();
      closeMapModal();
      buildFloor3D(getLevel());
      updateHUD();
      showToast(`Arrived at Lv. ${LEVELS[idx].num}: ${LEVELS[idx].title}`);
    };

    function updateHUD() {
      const lv = getLevel();
      const ls = getLevelState(lv.num);
      document.getElementById('hud-floor-label').textContent = `Lv. ${lv.num} • ${lv.title} (${lv.subtitle})`;
      document.getElementById('hud-progress').textContent = `${ls.validatedParts.length} / ${lv.parts.length}`;

      const badge = document.getElementById('journal-badge');
      const unsealedSolved = ls.solvedMachines.some(pi => !ls.validatedParts.includes(pi));
      badge.classList.toggle('hidden', !unsealedSolved);
      renderMagicBar();
      updatePlayerAura();
    }

    /* =========================================================================
       13. UTILITIES & UI EVENT BINDING
       ========================================================================= */
    let toastTimer = null;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-message').textContent = msg;
      box.classList.remove('opacity-0', '-translate-y-2');
      box.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        box.classList.add('opacity-0', '-translate-y-2');
        box.classList.remove('opacity-100', 'translate-y-0');
      }, 2800);
    }

    function escapeHTML(str) {
      return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function bindUIEvents() {
      document.getElementById('btn-open-map').addEventListener('click', openMapModal);
      document.getElementById('btn-close-map').addEventListener('click', closeMapModal);
      document.getElementById('btn-open-journal').addEventListener('click', openJournal);
      document.getElementById('btn-close-journal').addEventListener('click', closeJournal);
      document.getElementById('btn-close-machine').addEventListener('click', closeMachineModal);

      document.getElementById('btn-toggle-audio').addEventListener('click', () => {
        const muted = SoundFX.toggleMute();
        document.getElementById('icon-audio-on').classList.toggle('hidden', muted);
        document.getElementById('icon-audio-off').classList.toggle('hidden', !muted);
        if (!muted) SoundFX.click();
      });

      document.getElementById('btn-fullscreen').addEventListener('click', () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      });

      document.getElementById('btn-interact').addEventListener('click', triggerNearbyInteraction);
      document.getElementById('btn-dlg-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
      document.getElementById('btn-bubble-close').addEventListener('click', () => { SoundFX.click(); closeDialogue(); });
      document.getElementById('btn-dlg-speak').addEventListener('click', replayActiveNpcVoice);
      document.getElementById('btn-bubble-speak').addEventListener('click', replayActiveNpcVoice);
      document.getElementById('btn-dlg-open-machine').addEventListener('click', () => {
        const npc = npcs.find(n => n.def.id === state.activeNpcId);
        if (npc) openMachineModal(npc.def.partIdx);
      });

      document.getElementById('btn-close-note').addEventListener('click', closeNoteModal);
      document.getElementById('btn-note-speak').addEventListener('click', () => {
        const word = getAllLevelWords().find(w => w.id === activeNoteWordId);
        if (word) speakChinese(word.glyph);
      });
      document.getElementById('btn-note-phonetic').addEventListener('click', () => {
        SoundFX.click();
        document.getElementById('note-phonetic-box').classList.toggle('hidden');
      });
      document.getElementById('btn-save-note').addEventListener('click', () => {
        if (!activeNoteWordId) return;
        const val = document.getElementById('note-input').value.trim();
        const ls = getLevelState();
        if (val) ls.notes[activeNoteWordId] = val;
        else delete ls.notes[activeNoteWordId];
        SoundFX.slot();
        saveState();
        closeNoteModal();
        renderActiveDialogue();
      });
      document.getElementById('btn-clear-note').addEventListener('click', () => {
        if (!activeNoteWordId) return;
        delete getLevelState().notes[activeNoteWordId];
        SoundFX.click();
        saveState();
        closeNoteModal();
        renderActiveDialogue();
      });
      document.getElementById('note-input').addEventListener('keydown', e => {
        if (e.key === 'Enter') document.getElementById('btn-save-note').click();
      });

      document.getElementById('btn-validate-page').addEventListener('click', () => {
        const lv = getLevel();
        const ls = getLevelState(lv.num);
        const partIdx = state.journalPartIdx;
        const part = lv.parts[partIdx];
        const partSlots = ls.slots[partIdx] || {};

        let wrong = 0;
        part.words.forEach((w, idx) => { if (partSlots[idx] !== w.id) wrong++; });

        const fb = document.getElementById('journal-feedback');
        if (wrong === 0) {
          SoundFX.validate();
          ls.validatedParts.push(partIdx);
          saveState();
          fb.textContent = 'Imperial Seal Stamped! All runes confirmed!';
          fb.className = 'text-xs sm:text-sm font-bold text-[#2a7b76]';
          renderJournal(true);
          updateHUD();
          renderActiveDialogue();
          if (ls.validatedParts.length >= lv.parts.length) {
            SoundFX.gateOpen();
            showToast('All pages sealed! The North Pagoda Gate opens — walk through to ascend!');
          }
        } else {
          SoundFX.error();
          fb.textContent = `${wrong} rune${wrong > 1 ? 's' : ''} seem misplaced...`;
          fb.className = 'text-xs sm:text-sm font-bold text-[#c85a3b]';
          const grid = document.getElementById('journal-cards-grid');
          grid.classList.remove('shake-error');
          void grid.offsetWidth;
          grid.classList.add('shake-error');
        }
      });

      document.getElementById('btn-reset-floor').addEventListener('click', () => {
        const lv = getLevel();
        state.levels[lv.num] = createEmptyLevelState();
        saveState();
        closeMapModal();
        buildFloor3D(lv);
        updateHUD();
        showToast(`Reset progress for Lv. ${lv.num}: ${lv.title}.`);
      });
    }

    window.onload = function() {
      loadState();
      initThree();
      bindUIEvents();
      updateHUD();
      animate();
    };
