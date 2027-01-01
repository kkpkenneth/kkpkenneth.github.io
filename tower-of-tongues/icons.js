/* =========================================================================
       2. CUSTOM INLINE SVG CONCEPT ILLUSTRATIONS (Frequently Changed Content)
       ========================================================================= */
    function renderConceptSVG(w) {
      if (w.visualType === 'dots') {
        const n = w.visualVal || 1;
        const dots = [];
        const cols = n <= 3 ? n : (n <= 6 ? 3 : 5);
        const rows = Math.ceil(n / cols);
        for (let i = 0; i < n; i++) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const cx = 32 + (c - (cols - 1) / 2) * (n > 6 ? 11 : 15);
          const cy = 32 + (r - (rows - 1) / 2) * 16;
          dots.push(`<circle cx="${cx}" cy="${cy}" r="${n > 6 ? 4 : 5.5}" fill="#d49b27" stroke="#1b1714" stroke-width="2.2"/>`);
        }
        return `<svg viewBox="0 0 64 64" class="w-12 h-12 mx-auto">${dots.join('')}</svg>`;
      }

      if (w.visualType === 'badge') {
        const bg = w.badgeBg || '#2e3b5e';
        return `<svg viewBox="0 0 64 64" class="w-12 h-12 mx-auto">
          <rect x="6" y="14" width="52" height="36" rx="10" fill="${bg}" stroke="#1b1714" stroke-width="3"/>
          <text x="32" y="37" text-anchor="middle" fill="#f6d57a" font-size="14" font-weight="800" font-family="Inter, sans-serif">${w.visualVal || ''}</text>
        </svg>`;
      }

      const ICONS = {
        up: `<path d="M32 10 L50 32 H39 V54 H25 V32 H14 Z" fill="#2a7b76" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        down: `<path d="M32 54 L50 32 H39 V10 H25 V32 H14 Z" fill="#c85a3b" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        left: `<path d="M10 32 L32 14 V25 H54 V39 H32 V50 Z" fill="#d49b27" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        right: `<path d="M54 32 L32 14 V25 H10 V39 H32 V50 Z" fill="#3a98b9" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        front: `<circle cx="32" cy="36" r="16" fill="#2a7b76" stroke="#1b1714" stroke-width="3"/><path d="M32 8 L40 20 H24 Z" fill="#f6d57a" stroke="#1b1714" stroke-width="2.5"/>`,
        back: `<circle cx="32" cy="28" r="16" fill="#8f4938" stroke="#1b1714" stroke-width="3"/><path d="M32 56 L40 44 H24 Z" fill="#f6d57a" stroke="#1b1714" stroke-width="2.5"/>`,
        sun: `<circle cx="32" cy="32" r="13" fill="#f6c754" stroke="#1b1714" stroke-width="3"/><g stroke="#1b1714" stroke-width="3" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="58"/><line x1="6" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="58" y2="32"/></g>`,
        moon: `<path d="M38 12 A20 20 0 1 0 50 48 A15 15 0 1 1 38 12 Z" fill="#f6d57a" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        gold: `<polygon points="16,48 24,20 40,20 48,48" fill="#e6b32e" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/><line x1="22" y1="34" x2="42" y2="34" stroke="#1b1714" stroke-width="2.5"/>`,
        wood: `<rect x="27" y="38" width="10" height="18" fill="#8f5b38" stroke="#1b1714" stroke-width="3"/><circle cx="32" cy="24" r="15" fill="#468c5a" stroke="#1b1714" stroke-width="3"/>`,
        water: `<path d="M32 8 C32 8 14 28 14 40 C14 50 22 56 32 56 C42 56 50 50 50 40 C50 28 32 8 32 8 Z" fill="#3a98b9" stroke="#1b1714" stroke-width="3"/>`,
        fire: `<path d="M33 8 C33 8 49 22 49 38 C49 48 41 56 32 56 C22 56 15 48 15 38 C15 29 22 23 24 19 C25 25 29 25 29 25 C28 18 33 8 33 8 Z" fill="#d95b38" stroke="#1b1714" stroke-width="3"/><path d="M32 32 C32 32 40 39 40 46 C40 51 36 55 32 55 C27 55 24 51 24 46 C24 40 32 32 32 32 Z" fill="#f6c754" stroke="#1b1714" stroke-width="2"/>`,
        earth: `<path d="M8 48 Q20 26 32 34 Q44 22 56 48 Z" fill="#b37840" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        person: `<circle cx="32" cy="18" r="9" fill="#e8c39e" stroke="#1b1714" stroke-width="3"/><path d="M16 54 C16 39 22 31 32 31 C42 31 48 39 48 54 Z" fill="#2e3b5e" stroke="#1b1714" stroke-width="3"/>`,
        eye: `<path d="M8 32 C16 18 48 18 56 32 C48 46 16 46 8 32 Z" fill="#f6efe2" stroke="#1b1714" stroke-width="3"/><circle cx="32" cy="32" r="9" fill="#2a7b76" stroke="#1b1714" stroke-width="3"/><circle cx="32" cy="32" r="4" fill="#1b1714"/>`,
        ear: `<path d="M34 12 C20 12 16 24 20 36 C22 44 22 52 32 52 C40 52 44 44 40 38 C36 34 44 24 34 12 Z" fill="#e8c39e" stroke="#1b1714" stroke-width="3"/>`,
        mouth: `<rect x="14" y="18" width="36" height="28" rx="6" fill="#c85a3b" stroke="#1b1714" stroke-width="3"/><line x1="20" y1="32" x2="44" y2="32" stroke="#f6efe2" stroke-width="3"/>`,
        nose: `<path d="M32 14 L24 44 Q32 50 40 44 Z" fill="#e8c39e" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        mountain: `<polygon points="8,52 24,18 36,36 44,24 56,52" fill="#6b8c6e" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        field: `<rect x="12" y="12" width="40" height="40" rx="4" fill="#8cb359" stroke="#1b1714" stroke-width="3"/><line x1="32" y1="12" x2="32" y2="52" stroke="#1b1714" stroke-width="3"/><line x1="12" y1="32" x2="52" y2="32" stroke="#1b1714" stroke-width="3"/>`,
        river: `<path d="M18 10 Q12 32 18 54 M32 10 Q26 32 32 54 M46 10 Q40 32 46 54" fill="none" stroke="#3a98b9" stroke-width="5" stroke-linecap="round"/>`,
        rock: `<polygon points="12,48 18,22 36,14 52,28 48,48" fill="#8c857b" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        fish: `<path d="M12 32 Q28 14 46 32 Q28 50 12 32 Z M44 32 L56 20 V44 Z" fill="#3a98b9" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="30" r="2.5" fill="#1b1714"/>`,
        bug: `<ellipse cx="32" cy="34" rx="14" ry="18" fill="#6b8c42" stroke="#1b1714" stroke-width="3"/><circle cx="32" cy="14" r="7" fill="#1b1714"/><line x1="32" y1="20" x2="32" y2="52" stroke="#1b1714" stroke-width="2.5"/>`,
        heart: `<path d="M32 52 C32 52 10 38 10 23 C10 15 16 10 23 10 C28 10 32 15 32 15 C32 15 36 10 41 10 C48 10 54 15 54 23 C54 38 32 52 32 52 Z" fill="#c83b3b" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        meat: `<ellipse cx="32" cy="32" rx="20" ry="14" fill="#c85a4a" stroke="#1b1714" stroke-width="3"/><circle cx="26" cy="32" r="5" fill="#f6efe2" stroke="#1b1714" stroke-width="2"/>`,
        turtle: `<ellipse cx="32" cy="34" rx="18" ry="14" fill="#2a7b76" stroke="#1b1714" stroke-width="3"/><circle cx="52" cy="34" r="6" fill="#468c5a" stroke="#1b1714" stroke-width="2.5"/><path d="M22 26 L42 26 L46 34 L42 42 L22 42 L18 34 Z" fill="#d49b27" stroke="#1b1714" stroke-width="2"/>`,
        wind: `<path d="M10 24 H38 A6 6 0 1 0 38 14 M10 34 H46 A6 6 0 1 1 46 44 M10 44 H28" fill="none" stroke="#3a98b9" stroke-width="4" stroke-linecap="round"/>`,
        rain: `<path d="M16 32 H48 A10 10 0 0 0 42 14 A14 14 0 0 0 16 18 A8 8 0 0 0 16 32 Z" fill="#a8b8c4" stroke="#1b1714" stroke-width="2.5"/><g stroke="#3a98b9" stroke-width="3.5" stroke-linecap="round"><line x1="22" y1="40" x2="18" y2="52"/><line x1="34" y1="40" x2="30" y2="52"/><line x1="46" y1="40" x2="42" y2="52"/></g>`,
        cloud: `<path d="M16 44 H48 A11 11 0 0 0 44 22 A15 15 0 0 0 16 26 A9 9 0 0 0 16 44 Z" fill="#f6efe2" stroke="#1b1714" stroke-width="3"/>`,
        snow: `<g stroke="#3a98b9" stroke-width="3.5" stroke-linecap="round"><line x1="32" y1="10" x2="32" y2="54"/><line x1="10" y1="32" x2="54" y2="32"/><line x1="16" y1="16" x2="48" y2="48"/><line x1="48" y1="16" x2="16" y2="48"/></g>`,
        thunder: `<polygon points="36,10 18,34 31,34 25,54 46,28 33,28" fill="#f6c754" stroke="#1b1714" stroke-width="3" stroke-linejoin="round"/>`,
        fog: `<g stroke="#7c8f9e" stroke-width="4" stroke-linecap="round"><line x1="12" y1="22" x2="46" y2="22"/><line x1="18" y1="32" x2="52" y2="32"/><line x1="12" y1="42" x2="44" y2="42"/></g>`,
        plum: `<g stroke="#1b1714" stroke-width="2.2"><circle cx="32" cy="18" r="9" fill="#e86f88"/><circle cx="45" cy="27" r="9" fill="#e86f88"/><circle cx="40" cy="43" r="9" fill="#e86f88"/><circle cx="24" cy="43" r="9" fill="#e86f88"/><circle cx="19" cy="27" r="9" fill="#e86f88"/><circle cx="32" cy="31" r="6" fill="#f6d57a"/></g>`,
        orchid: `<path d="M32 54 Q20 34 12 20 M32 54 Q44 34 52 20 M32 54 V16" fill="none" stroke="#468c5a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="32" cy="18" rx="10" ry="6" fill="#9c6ade" stroke="#1b1714" stroke-width="2.5"/><ellipse cx="22" cy="26" rx="7" ry="4" fill="#c084fc" stroke="#1b1714" stroke-width="2"/><ellipse cx="42" cy="26" rx="7" ry="4" fill="#c084fc" stroke="#1b1714" stroke-width="2"/>`,
        bamboo: `<rect x="27" y="10" width="10" height="44" rx="2" fill="#468c5a" stroke="#1b1714" stroke-width="2.8"/><line x1="25" y1="24" x2="39" y2="24" stroke="#1b1714" stroke-width="3"/><line x1="25" y1="40" x2="39" y2="40" stroke="#1b1714" stroke-width="3"/><path d="M37 22 Q50 14 54 18 Q46 26 37 24 Z" fill="#6ab04c" stroke="#1b1714" stroke-width="2"/><path d="M27 36 Q14 28 10 32 Q18 40 27 38 Z" fill="#6ab04c" stroke="#1b1714" stroke-width="2"/>`,
        chrysanthemum: `<g stroke="#1b1714" stroke-width="2"><circle cx="32" cy="32" r="20" fill="#f6c754" stroke-dasharray="6 3"/><circle cx="32" cy="32" r="13" fill="#e69f24"/><circle cx="32" cy="32" r="6" fill="#b8533b"/></g>`,
        swatch: `<circle cx="32" cy="32" r="20" fill="${w.swatchHex || '#d49b27'}" stroke="#1b1714" stroke-width="3.5"/><circle cx="25" cy="25" r="5" fill="rgba(255,255,255,0.35)"/>`,
        male: `<circle cx="28" cy="36" r="13" fill="none" stroke="#2e5d8c" stroke-width="4.5"/><path d="M38 26 L50 14 M40 14 H50 V24" fill="none" stroke="#2e5d8c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
        female: `<circle cx="32" cy="24" r="13" fill="none" stroke="#c85a6a" stroke-width="4.5"/><path d="M32 37 V54 M23 46 H41" fill="none" stroke="#c85a6a" stroke-width="4.5" stroke-linecap="round"/>`
      };

      if (w.icon && ICONS[w.icon]) {
        return `<svg viewBox="0 0 64 64" class="w-12 h-12 mx-auto">${ICONS[w.icon]}</svg>`;
      }

      const bg = w.badgeBg || '#2e3b5e';
      const shortLabel = (w.meaning || '').split('/')[0].trim().slice(0, 8);
      return `<svg viewBox="0 0 64 64" class="w-12 h-12 mx-auto">
        <rect x="4" y="14" width="56" height="36" rx="10" fill="${bg}" stroke="#1b1714" stroke-width="3"/>
        <text x="32" y="36" text-anchor="middle" fill="#f6efe2" font-size="11" font-weight="700" font-family="Inter, sans-serif">${shortLabel}</text>
      </svg>`;
    }
