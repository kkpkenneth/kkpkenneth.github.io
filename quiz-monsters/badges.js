/********************************************************************
 * badges.js
 * 16x16 Pixel-Art Achievement Badges for Grand Region Map & Milestones
 * (Outline-free flat pixel art, strictly zero emojis)
 ********************************************************************/

const ACHIEVEMENT_BADGES = [
  {
    id: 'map20',
    label: 'MAP',
    badgeName: 'Curious Badge',
    unlocks: 'Unlocks Grand Region Map',
    title: 'Curious Badge — Unlocks Grand Region Map',
    reqDex: 20,
    isUnlocked: () => (window.state && Array.isArray(state.dex) && state.dex.length >= 20),
    palette: { p: '#6366f1', d: '#312e81', l: '#e0e7ff', s: '#22c55e', t: '#facc15' },
    grid: [
      "................",
      "..llllllllllll..",
      ".lppppssssppppl.",
      ".lpppsssssspppl.",
      ".lppsssttsssppl.",
      ".lpppsssssspppl.",
      ".lpppppppsspppl.",
      ".lpppsspppppppl.",
      ".lpppsssppppppl.",
      ".lpppsssspppppl.",
      ".lppppppptppppl.",
      ".lppppppptppppl.",
      ".lddddddddddddl.",
      "..dddddddddddd..",
      "................",
      "................"
    ]
  },
  {
    id: 'fly30',
    label: 'FLY',
    badgeName: 'Fearless Badge',
    unlocks: 'Unlocks Fly Fast-Travel',
    title: 'Fearless Badge — Unlocks Fly Fast-Travel',
    reqDex: 30,
    isUnlocked: () => (window.state && Array.isArray(state.dex) && state.dex.length >= 30),
    palette: { p: '#38bdf8', d: '#0284c7', l: '#f8fafc', s: '#bae6fd', t: '#facc15' },
    grid: [
      "................",
      "..........llll..",
      "........llssll..",
      "......llsspppl..",
      "....llssppppdl..",
      "...lssppppddll..",
      "..lsspppdddll...",
      ".lssppdddlll....",
      ".lppdddlll......",
      "..ldddll........",
      "...ddll..tt.....",
      "....ll..tttt....",
      ".........tt.....",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'ditto40',
    label: 'DITTO',
    badgeName: 'Playful Badge',
    unlocks: 'Unlocks Daycare Ditto & Mystery Eggs',
    title: 'Playful Badge — Unlocks Daycare Ditto & Mystery Eggs',
    reqDex: 40,
    isUnlocked: () => (typeof isDaycareDittoUnlocked === 'function' ? isDaycareDittoUnlocked() : (window.state && state.dex && state.dex.length >= 40)),
    palette: { p: '#e879f9', d: '#a21caf', l: '#fae8ff', s: '#0f172a', t: '#f472b6' },
    grid: [
      "................",
      "................",
      ".....ll..ll.....",
      "....lppplppl....",
      "...lppppppppl...",
      "..lppppppppppd..",
      "..lpppspppsppd..",
      "..lppppppppppd..",
      ".lppppssssppppd.",
      ".lppppppppppppd.",
      ".lppppppppppppd.",
      "..dppppppppppd..",
      "...dddddddddd...",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'east_asia',
    label: 'E.ASIA',
    badgeName: 'Diligent Badge',
    unlocks: 'Unlocks East Asia Region Portal',
    title: 'Diligent Badge — Unlocks East Asia Region Portal',
    reqDex: 50,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('EAST_ASIA')),
    palette: { p: '#e11d48', d: '#881337', l: '#fecdd3', s: '#facc15', t: '#ffffff' },
    grid: [
      "................",
      "..pppppppppppp..",
      ".pppppppppppppp.",
      "...dd......dd...",
      "..pppppppppppp..",
      "...dd..ss..dd...",
      "...dd......dd...",
      "...dd......dd...",
      "...dd......dd...",
      "...dd......dd...",
      "...dd......dd...",
      "...dd......dd...",
      "..dddd....dddd..",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'west_europe',
    label: 'W.EUR',
    badgeName: 'Noble Badge',
    unlocks: 'Unlocks West Europe Region Portal',
    title: 'Noble Badge — Unlocks West Europe Region Portal',
    reqDex: 60,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('WEST_EUROPE')),
    palette: { p: '#10b981', d: '#065f46', l: '#d1fae5', s: '#facc15', t: '#ffffff' },
    grid: [
      "................",
      ".......ss.......",
      "......ssss......",
      "..ss..ssss..ss..",
      "..ss.ssllss.ss..",
      "..ssssssssssss..",
      "..spppppppppps..",
      "..spplsppslpps..",
      "..spppppppppps..",
      "..sdddddddddds..",
      "...dddddddddd...",
      "...pppppppppp...",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'north_america',
    label: 'N.AM',
    badgeName: 'Bold Badge',
    unlocks: 'Unlocks North America Region Portal',
    title: 'Bold Badge — Unlocks North America Region Portal',
    reqDex: 70,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('NORTH_AMERICA')),
    palette: { p: '#ef4444', d: '#991b1b', l: '#fee2e2', s: '#f8fafc', t: '#dc2626' },
    grid: [
      "................",
      ".......pp.......",
      "......pppp......",
      "..pp..pppp..pp..",
      "..pppppppppppp..",
      ".ppppplppplpppp.",
      "..pppppppppppp..",
      "...pppppppppp...",
      "....pppppppp....",
      ".....pppppp.....",
      ".......dd.......",
      ".......dd.......",
      "......dddd......",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'surf',
    label: 'SURF',
    badgeName: 'Adventurous Badge',
    unlocks: 'Unlocks Surf Ability (Walk on Water & Islands)',
    title: 'Adventurous Badge — Unlocks Surf Ability (Walk on Water & Islands)',
    reqDex: 80,
    isUnlocked: () => (typeof isSurfUnlocked === 'function' ? isSurfUnlocked() : (window.state && Array.isArray(state.dex) && state.dex.length >= 80)),
    palette: { p: '#38bdf8', d: '#0369a1', l: '#e0f2fe', s: '#facc15', t: '#f97316' },
    grid: [
      "................",
      ".........tt.....",
      "........ttst....",
      ".......ttsst....",
      "......ttssst....",
      ".....ttssst.....",
      "....ttssst......",
      "...ttssst.......",
      "..llppppppplll..",
      ".lppppppppppppl.",
      ".ppppddddddpppp.",
      ".dddd......dddd.",
      "..ll..pppp..ll..",
      ".pppppppppppppp.",
      ".dddddddddddddd.",
      "................"
    ]
  },
  {
    id: 'southern_africa',
    label: 'AFRICA',
    badgeName: 'Resilient Badge',
    unlocks: 'Unlocks Southern Africa Region Portal',
    title: 'Resilient Badge — Unlocks Southern Africa Region Portal',
    reqDex: 90,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('SOUTHERN_AFRICA')),
    palette: { p: '#f59e0b', d: '#b45309', l: '#fef3c7', s: '#ef4444', t: '#78350f' },
    grid: [
      "................",
      "......llll......",
      "....llppppll....",
      "...lpppssddpl...",
      "...lpppsssddl...",
      "..lppppppppddl..",
      "..lppppppppddl..",
      "...dddddddddd...",
      "......tttt......",
      ".....tttttt.....",
      "....tttttttt....",
      "..tttttttttttt..",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'oceania',
    label: 'OCEAN',
    badgeName: 'Spirited Badge',
    unlocks: 'Unlocks Oceania Region Portal',
    title: 'Spirited Badge — Unlocks Oceania Region Portal',
    reqDex: 100,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('OCEANIA')),
    palette: { p: '#06b6d4', d: '#0e7490', l: '#cffafe', s: '#f43f5e', t: '#fde047' },
    grid: [
      "................",
      "......llll......",
      "....llppppll....",
      "...lpppsspppd...",
      "..lpppsssspppd..",
      "..lppstttssppd..",
      "..lpppsssspppd..",
      "...dppppppppd...",
      "....dddddddd....",
      "..ll..pppp..ll..",
      ".pppppppppppppp.",
      ".dddddddddddddd.",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'south_america',
    label: 'S.AM',
    badgeName: 'Vibrant Badge',
    unlocks: 'Unlocks South America Region Portal',
    title: 'Vibrant Badge — Unlocks South America Region Portal',
    reqDex: 110,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('SOUTH_AMERICA')),
    palette: { p: '#84cc16', d: '#3f6212', l: '#ecfccb', s: '#facc15', t: '#d97706' },
    grid: [
      "................",
      "......ssss......",
      ".....stttts.....",
      "....lttttttl....",
      "....pppppppp....",
      "...pppppppppp...",
      "..lppppppppppd..",
      "..pppppppppppp..",
      ".lppppppppppppd.",
      ".dddddddddddddd.",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'antarctica',
    label: 'ANTARC',
    badgeName: 'Steadfast Badge',
    unlocks: 'Unlocks Antarctica Portal & Ultra Beasts',
    title: 'Steadfast Badge — Unlocks Antarctica Portal & Ultra Beasts',
    reqDex: 120,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('ANTARCTICA')),
    palette: { p: '#7dd3fc', d: '#0369a1', l: '#ffffff', s: '#818cf8', t: '#38bdf8' },
    grid: [
      "................",
      ".......ll.......",
      "..l....ll....l..",
      "...l..lssl..l...",
      "....llssssll....",
      "..llsspppppsll..",
      "....lpppptpl....",
      "..llllttttllll..",
      "....lpppptpl....",
      "..llsspppppsll..",
      "....llssssll....",
      "...l..lssl..l...",
      "..l....ll....l..",
      ".......ll.......",
      "................",
      "................"
    ]
  },
  {
    id: 'west_asia',
    label: 'W.ASIA',
    badgeName: 'Radiant Badge',
    unlocks: 'Unlocks West Asia Region Portal',
    title: 'Radiant Badge — Unlocks West Asia Region Portal',
    reqDex: 130,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('WEST_ASIA')),
    palette: { p: '#f97316', d: '#9a3412', l: '#ffedd5', s: '#facc15', t: '#fde047' },
    grid: [
      "................",
      ".......tt.......",
      "......tttt......",
      "....llssssll....",
      "...lppppppppd...",
      "..lppppppppppd..",
      "..lpppsssspppd..",
      "..lpppsssspppd..",
      "..lppppppppppd..",
      "..dddddddddddd..",
      "...pp..pp..pp...",
      "...pp..pp..pp...",
      "..dddddddddddd..",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'north_europe',
    label: 'N.EUR',
    badgeName: 'Cheerful Badge',
    unlocks: 'Unlocks North Europe Portal & Christmas Tree',
    title: 'Cheerful Badge — Unlocks North Europe Portal & Christmas Tree',
    reqDex: 140,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('NORTH_EUROPE')),
    palette: { p: '#3b82f6', d: '#1e3a8a', l: '#dbeafe', s: '#34d399', t: '#facc15' },
    grid: [
      "................",
      ".......tt.......",
      "......tttt......",
      ".....ssssss.....",
      "....ssssssss....",
      "...ssppppppss...",
      "....ssssssss....",
      "...ssppppppss...",
      "..ssppppppppps..",
      ".ssppppppppppps.",
      "..dddddddddddd..",
      "......dddd......",
      "......dddd......",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'mediterranean',
    label: 'MEDIT',
    badgeName: 'Wise Badge',
    unlocks: 'Unlocks Mediterranean Portal & Colosseum',
    title: 'Wise Badge — Unlocks Mediterranean Portal & Colosseum',
    reqDex: 150,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('MEDITERRANEAN')),
    palette: { p: '#14b8a6', d: '#0f766e', l: '#f8fafc', s: '#f59e0b', t: '#fde68a' },
    grid: [
      "................",
      "..llllllllllll..",
      "..tttttttttttt..",
      "...ll..ll..ll...",
      "...ll..ll..ll...",
      "...ll..ll..ll...",
      "...ll..ll..ll...",
      "...ll..ll..ll...",
      "...ll..ll..ll...",
      "..tttttttttttt..",
      ".pppppppppppppp.",
      ".dddddddddddddd.",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  {
    id: 'south_asia',
    label: 'S.ASIA',
    badgeName: 'Compassionate Badge',
    unlocks: 'Unlocks South Asia Portal & Taj Mahal',
    title: 'Compassionate Badge — Unlocks South Asia Portal & Taj Mahal',
    reqDex: 160,
    isUnlocked: () => (typeof isRegionUnlocked === 'function' && isRegionUnlocked('SOUTH_ASIA')),
    palette: { p: '#f59e0b', d: '#b45309', l: '#ffffff', s: '#ec4899', t: '#16a34a' },
    grid: [
      "................",
      ".......pp.......",
      "......pppp......",
      "....llssssll....",
      "...lssssssssd...",
      "..lssppppppssd..",
      "..lssppppppssd..",
      "...dssssssssd...",
      "....dddddddd....",
      "..tt..tttt..tt..",
      ".tttttttttttttt.",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  }
];

const _badgeDataUrlCache = new Map();

function getBadgeSpriteDataURL(badge) {
  if (!badge) return '';
  if (_badgeDataUrlCache.has(badge.id)) return _badgeDataUrlCache.get(badge.id);
  const cvs = document.createElement('canvas');
  cvs.width = 16;
  cvs.height = 16;
  const ctx = cvs.getContext('2d');
  const { grid, palette } = badge;
  for (let r = 0; r < grid.length; r++) {
    const rowStr = grid[r] || '';
    for (let c = 0; c < rowStr.length; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(c, r, 1, 1);
    }
  }
  const url = cvs.toDataURL();
  _badgeDataUrlCache.set(badge.id, url);
  return url;
}

function getBadgeTooltipEl() {
  let tip = document.getElementById('badgeHoverTooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.id = 'badgeHoverTooltip';
    tip.className = 'hidden fixed z-[90] pointer-events-none bg-slate-950 text-amber-300 border-2 border-amber-400 rounded px-2.5 py-1.5 text-[8px] font-bold shadow-xl max-w-[220px] leading-snug';
    document.body.appendChild(tip);
  }
  return tip;
}

function renderMilestoneBadgesBar(containerEl) {
  if (!containerEl) return;
  containerEl.innerHTML = '';
  containerEl.className = 'flex flex-wrap items-center gap-1 mt-1';

  const dexCount = (window.state && Array.isArray(state.dex)) ? state.dex.length : 0;
  const tip = getBadgeTooltipEl();
  tip.classList.add('hidden');

  ACHIEVEMENT_BADGES.forEach(badge => {
    const unlocked = typeof badge.isUnlocked === 'function' ? badge.isUnlocked() : (dexCount >= badge.reqDex);
    const url = getBadgeSpriteDataURL(badge);
    const pill = document.createElement('span');
    const bName = badge.badgeName || badge.label;
    const bFunc = badge.unlocks || badge.title;

    pill.className = unlocked
      ? 'inline-flex items-center justify-center bg-slate-900 border border-amber-400 rounded p-0.5 shadow-sm cursor-help'
      : 'inline-flex items-center justify-center bg-slate-300 border border-slate-500 rounded p-0.5 opacity-50 grayscale cursor-help';

    pill.innerHTML = `<img src="${url}" alt="${badge.label}" class="w-4 h-4 block shrink-0 pointer-events-none" style="image-rendering:pixelated;" />`;

    const statusLine = unlocked
      ? `<div class="text-emerald-400 mt-0.5">UNLOCKED (${badge.reqDex} Dex)</div>`
      : `<div class="text-rose-400 mt-0.5">LOCKED (${dexCount}/${badge.reqDex} Dex)</div>`;

    const positionTip = (e) => {
      tip.style.left = `${Math.min(window.innerWidth - 230, e.clientX + 12)}px`;
      tip.style.top = `${e.clientY + 12}px`;
    };

    pill.addEventListener('mouseenter', (e) => {
      tip.innerHTML = `<div class="text-amber-300">${bName}</div><div class="text-slate-100 font-normal mt-0.5">${bFunc}</div>${statusLine}`;
      positionTip(e);
      tip.classList.remove('hidden');
    });
    pill.addEventListener('mousemove', positionTip);
    pill.addEventListener('mouseleave', () => {
      tip.classList.add('hidden');
    });

    containerEl.appendChild(pill);
  });
}

window.ACHIEVEMENT_BADGES = ACHIEVEMENT_BADGES;
window.renderMilestoneBadgesBar = renderMilestoneBadgesBar;
