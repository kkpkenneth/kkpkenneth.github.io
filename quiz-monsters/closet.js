/********************************************************************
 * closet.js
 * Character Customizer & Right-Side Visual Closet Module
 * Handles Hairstyles, Outfits, Skin Tone & Hair Color selection, live
 * pixel thumbnails, search filtering, and hover tooltips.
 ********************************************************************/

const PLAYER_SKIN_OPTIONS = [
  { value: '#fde68a', label: 'Light Warm' },
  { value: '#fed7aa', label: 'Peach' },
  { value: '#f5cba7', label: 'Light Tan' },
  { value: '#e59866', label: 'Medium Tan' },
  { value: '#ca8a5b', label: 'Olive / Bronze' },
  { value: '#a16236', label: 'Warm Brown' },
  { value: '#784212', label: 'Deep Brown' },
  { value: '#5c3317', label: 'Dark Espresso' },
  { value: '#4ade80', label: 'Alien Green' }
];

function initCharacterCloset(settingsModal, bindClick) {
  const charCustomModal = document.getElementById('charCustomModal');
  const charClosetPanel = document.getElementById('charClosetPanel');
  const charClosetTitle = document.getElementById('charClosetTitle');
  const charClosetGrid = document.getElementById('charClosetGrid');
  const charClosetSearchInput = document.getElementById('charClosetSearchInput');
  const charClosetTooltip = document.getElementById('charClosetTooltip');

  const hideClosetTooltip = () => {
    if (charClosetTooltip) charClosetTooltip.classList.add('hidden');
  };

  const positionClosetTooltip = (e, fullText) => {
    if (!charClosetTooltip) return;
    charClosetTooltip.textContent = fullText;
    charClosetTooltip.classList.remove('hidden');
    const pad = 12;
    const rect = charClosetTooltip.getBoundingClientRect();
    let left = e.clientX + 12;
    let top = e.clientY - rect.height - 8;
    if (left + rect.width > window.innerWidth - pad) {
      left = Math.max(pad, e.clientX - rect.width - 12);
    }
    if (top < pad) {
      top = Math.min(window.innerHeight - rect.height - pad, e.clientY + 14);
    }
    charClosetTooltip.style.left = `${Math.round(left)}px`;
    charClosetTooltip.style.top = `${Math.round(top)}px`;
  };

  let activeClosetCategory = null; // 'haircut' | 'outfit' | 'skin' | null

  const ensurePlayerAppearance = () => {
    if (!window.state.playerAppearance) {
      window.state.playerAppearance = { haircut: 'cap', hairColor: '#0f172a', skinColor: '#fed7aa', outfit: 'classic' };
    }
    return window.state.playerAppearance;
  };

  const renderClosetOptionCanvas = (canvasEl, opts) => {
    if (!canvasEl || typeof drawBitmap16 !== 'function' || typeof buildTrainerPixelGrid !== 'function' || typeof CHAR_BITMAPS === 'undefined') return;
    const ctx = canvasEl.getContext('2d');
    ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    const out = (typeof PLAYER_OUTFIT_PALETTES !== 'undefined' && PLAYER_OUTFIT_PALETTES[opts.outfit])
      ? PLAYER_OUTFIT_PALETTES[opts.outfit]
      : { r: '#dc2626', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a', c: '#06b6d4' };
    const pal = {
      r: out.r, w: out.w, s: opts.skinColor || '#fed7aa', b: '#0f172a',
      j: out.j, y: out.y, p: out.p, c: out.c || '#06b6d4', k: opts.hairColor || '#0f172a'
    };
    if (typeof drawOutfitOverlay16 === 'function') {
      const mergedHead = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, opts.haircut || 'cap', 'down', 'classic', false);
      const headOnly = mergedHead.map((row, r) => (r < 8 ? row : '................'));
      drawBitmap16(ctx, headOnly, pal, 0, 0, canvasEl.width, false);
      drawOutfitOverlay16(ctx, opts.outfit || 'classic', 'down', 0, 0, canvasEl.width, false, false);
    } else {
      const merged = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, opts.haircut || 'cap', 'down', opts.outfit || 'classic', false);
      drawBitmap16(ctx, merged, pal, 0, 0, canvasEl.width, false);
    }
  };

  const syncCharCustomUI = () => {
    const app = ensurePlayerAppearance();
    const hcLabel = (typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined' && PLAYER_HAIRCUT_OVERLAYS[app.haircut])
      ? PLAYER_HAIRCUT_OVERLAYS[app.haircut].label : (app.haircut || 'Classic Cap');
    const outLabel = (typeof PLAYER_OUTFIT_PALETTES !== 'undefined' && PLAYER_OUTFIT_PALETTES[app.outfit])
      ? PLAYER_OUTFIT_PALETTES[app.outfit].label : (app.outfit || 'Classic Trainer');
    const skObj = PLAYER_SKIN_OPTIONS.find(s => s.value.toLowerCase() === (app.skinColor || '#fed7aa').toLowerCase()) || PLAYER_SKIN_OPTIONS[1];

    const hcBtnLbl = document.getElementById('charHaircutBtnLabel');
    const outBtnLbl = document.getElementById('charOutfitBtnLabel');
    const skBtnLbl = document.getElementById('charSkinBtnLabel');
    const skSwatch = document.getElementById('charSkinBtnSwatch');
    const hcCol = document.getElementById('charHairColorInput');

    if (hcBtnLbl) hcBtnLbl.textContent = hcLabel;
    if (outBtnLbl) outBtnLbl.textContent = outLabel;
    if (skBtnLbl) skBtnLbl.textContent = skObj.label;
    if (skSwatch) skSwatch.style.background = app.skinColor || '#fed7aa';
    if (hcCol) hcCol.value = app.hairColor || '#0f172a';

    if (typeof renderPlayerPreviewOnCanvas === 'function') {
      renderPlayerPreviewOnCanvas(document.getElementById('charCustomPreviewCanvas'));
    }
  };

  const renderClosetGrid = () => {
    if (!charClosetGrid || !activeClosetCategory) return;
    const app = ensurePlayerAppearance();
    const query = (charClosetSearchInput?.value || '').trim().toLowerCase();

    let items = [];
    if (activeClosetCategory === 'haircut' && typeof PLAYER_HAIRCUT_OVERLAYS !== 'undefined') {
      if (charClosetTitle) charClosetTitle.textContent = 'CLOSET: HAIRSTYLES';
      if (charClosetSearchInput) charClosetSearchInput.classList.remove('hidden');
      items = Object.entries(PLAYER_HAIRCUT_OVERLAYS).map(([key, val]) => ({
        key, label: val.label || key,
        selected: app.haircut === key,
        previewOpts: { haircut: key, outfit: app.outfit, hairColor: app.hairColor, skinColor: app.skinColor }
      }));
    } else if (activeClosetCategory === 'outfit' && typeof PLAYER_OUTFIT_PALETTES !== 'undefined') {
      if (charClosetTitle) charClosetTitle.textContent = 'CLOSET: OUTFITS';
      if (charClosetSearchInput) charClosetSearchInput.classList.remove('hidden');
      items = Object.entries(PLAYER_OUTFIT_PALETTES).map(([key, val]) => ({
        key, label: val.label || key,
        selected: app.outfit === key,
        previewOpts: { haircut: app.haircut, outfit: key, hairColor: app.hairColor, skinColor: app.skinColor }
      }));
    } else if (activeClosetCategory === 'skin') {
      if (charClosetTitle) charClosetTitle.textContent = 'CLOSET: SKIN TONES';
      if (charClosetSearchInput) charClosetSearchInput.classList.add('hidden');
      items = PLAYER_SKIN_OPTIONS.map(s => ({
        key: s.value, label: s.label,
        selected: (app.skinColor || '#fed7aa').toLowerCase() === s.value.toLowerCase(),
        previewOpts: { haircut: app.haircut, outfit: app.outfit, hairColor: app.hairColor, skinColor: s.value }
      }));
    }

    if (query && activeClosetCategory !== 'skin') {
      items = items.filter(it => it.label.toLowerCase().includes(query) || it.key.toLowerCase().includes(query));
    }

    hideClosetTooltip();
    charClosetGrid.innerHTML = '';
    if (items.length === 0) {
      charClosetGrid.innerHTML = '<div class="col-span-full text-center text-[9px] text-slate-600 py-6 font-bold">No matching items.</div>';
      return;
    }

    const frag = document.createDocumentFragment();
    items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `self-start w-full rounded border-2 p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer transition ${
        item.selected
          ? 'border-amber-500 bg-amber-100 ring-2 ring-amber-400'
          : 'border-slate-400 bg-slate-100 hover:border-indigo-500 hover:bg-indigo-50'
      }`;

      const frame = document.createElement('div');
      frame.className = 'w-12 h-12 p-1.5 bg-slate-400 border border-slate-700 rounded flex items-center justify-center shrink-0 overflow-hidden';
      const cvs = document.createElement('canvas');
      cvs.width = 32;
      cvs.height = 32;
      cvs.className = 'w-8 h-8';
      cvs.style.imageRendering = 'pixelated';
      renderClosetOptionCanvas(cvs, item.previewOpts);
      frame.appendChild(cvs);

      const lbl = document.createElement('div');
      lbl.className = 'text-[7px] leading-tight font-bold text-slate-900 w-full line-clamp-2';
      lbl.textContent = item.label;

      // Native browser title omitted to avoid duplicate tooltip alongside custom #charClosetTooltip
      btn.appendChild(frame);
      btn.appendChild(lbl);

      btn.addEventListener('mouseenter', (e) => positionClosetTooltip(e, item.label));
      btn.addEventListener('mousemove', (e) => positionClosetTooltip(e, item.label));
      btn.addEventListener('mouseleave', hideClosetTooltip);

      btn.addEventListener('click', () => {
        hideClosetTooltip();
        sfx.blip();
        const cur = ensurePlayerAppearance();
        if (activeClosetCategory === 'haircut') cur.haircut = item.key;
        else if (activeClosetCategory === 'outfit') cur.outfit = item.key;
        else if (activeClosetCategory === 'skin') cur.skinColor = item.key;
        syncCharCustomUI();
        renderClosetGrid();
      });

      frag.appendChild(btn);
    });
    charClosetGrid.appendChild(frag);
  };

  const openClosetCategory = (cat) => {
    sfx.blip();
    activeClosetCategory = cat;
    if (charClosetSearchInput) charClosetSearchInput.value = '';
    charClosetPanel?.classList.remove('hidden');
    charClosetPanel?.classList.add('flex');
    renderClosetGrid();
  };

  const closeClosetPanel = () => {
    hideClosetTooltip();
    activeClosetCategory = null;
    charClosetPanel?.classList.add('hidden');
    charClosetPanel?.classList.remove('flex');
  };

  bindClick('openClosetHaircutBtn', () => openClosetCategory('haircut'));
  bindClick('openClosetOutfitBtn', () => openClosetCategory('outfit'));
  bindClick('openClosetSkinBtn', () => openClosetCategory('skin'));
  bindClick('closeCharClosetBtn', () => { sfx.blip(); closeClosetPanel(); });
  charClosetSearchInput?.addEventListener('input', () => renderClosetGrid());
  charClosetGrid?.addEventListener('scroll', hideClosetTooltip);

  const hairColorInput = document.getElementById('charHairColorInput');
  hairColorInput?.addEventListener('input', () => {
    const cur = ensurePlayerAppearance();
    cur.hairColor = hairColorInput.value || '#0f172a';
    syncCharCustomUI();
  });
  hairColorInput?.addEventListener('change', () => {
    const cur = ensurePlayerAppearance();
    cur.hairColor = hairColorInput.value || '#0f172a';
    syncCharCustomUI();
    if (activeClosetCategory) renderClosetGrid();
  });

  bindClick('openCharCustomBtn', () => {
    sfx.blip();
    settingsModal.classList.add('hidden');
    settingsModal.classList.remove('flex');
    closeClosetPanel();
    syncCharCustomUI();
    charCustomModal?.classList.remove('hidden');
    charCustomModal?.classList.add('flex');
  });
  bindClick('closeCharCustomBtn', () => {
    sfx.blip();
    closeClosetPanel();
    charCustomModal?.classList.add('hidden');
    charCustomModal?.classList.remove('flex');
  });
  bindClick('saveCharCustomBtn', () => {
    saveGameProgress(false);
    sfx.captureFanfare();
    closeClosetPanel();
    charCustomModal?.classList.add('hidden');
    charCustomModal?.classList.remove('flex');
  });
}