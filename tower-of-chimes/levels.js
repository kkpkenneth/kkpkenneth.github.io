/* =========================================================================
   4. SHOP CATALOG (3D PETS & MAGE ROBES)
   ========================================================================= */
const SHOP_PETS = [
  { id: 'cat',    name: 'Calico Cat',  glyph: '貓', price: 80,  swatch: '#f2b866', body: 0xf2b866, accent: 0xffffff, ears: 0xc86432 },
  { id: 'dog',    name: 'Shiba Pup',   glyph: '狗', price: 100, swatch: '#d98a3b', body: 0xd98a3b, accent: 0xf6efe2, ears: 0x8c4a1c },
  { id: 'turtle', name: 'Jade Turtle', glyph: '龜', price: 140, swatch: '#2a7b76', body: 0x2a7b76, accent: 0x6ab04c, ears: 0xd49b27 },
  { id: 'fox',    name: 'Spirit Fox',  glyph: '狐', price: 180, swatch: '#e85d35', body: 0xe85d35, accent: 0xf6efe2, ears: 0x231d19 }
];

const SHOP_OUTFITS = [
  { id: 'jade',     name: 'Arcane Amethyst',  price: 0,   swatch: '#6d28d9', cloak: 0x6d28d9, hood: 0x4c1d95, scarf: 0xc084fc },
  { id: 'crimson',  name: 'Imperial Crimson', price: 75,  swatch: '#b52b27', cloak: 0xb52b27, hood: 0x7a1714, scarf: 0xf6c754 },
  { id: 'indigo',   name: 'Night Scholar',    price: 90,  swatch: '#2e3b5e', cloak: 0x2e3b5e, hood: 0x1a243d, scarf: 0x7dd3fc },
  { id: 'gold',     name: 'Golden Sage',      price: 130, swatch: '#d49b27', cloak: 0xd49b27, hood: 0x9c6e14, scarf: 0xf6efe2 },
  { id: 'emerald',  name: 'Jade Mystic',      price: 160, swatch: '#2a7b76', cloak: 0x2a7b76, hood: 0x1d4743, scarf: 0x4fd1c5 }
];

/* =========================================================================
   5. ALL 29 CHINESE HANZI TIERS & PALETTES
   ========================================================================= */
const PALETTES = [
  { sky: 0xe6c39c, fog: 0xe6c39c, floor: 0xd9b382, tile: 0xc99f6b, wall: 0xc86446, dark: 0x8c3b27, accent: 0x2a7b76 },
  { sky: 0xcbe0d8, fog: 0xcbe0d8, floor: 0xd9cfb8, tile: 0xc4b89d, wall: 0x2d6e68, dark: 0x1d4743, accent: 0xd49b27 },
  { sky: 0xf0cfa0, fog: 0xf0cfa0, floor: 0xe3c79b, tile: 0xd1b07d, wall: 0x2b4c7e, dark: 0x1a3052, accent: 0xc85a3b },
  { sky: 0x2d3a59, fog: 0x2d3a59, floor: 0xd6cfc2, tile: 0xbfb6a4, wall: 0x4b5c82, dark: 0x242f47, accent: 0xd49b27 },
  { sky: 0x1c1429, fog: 0x1c1429, floor: 0x3a3248, tile: 0x4b425c, wall: 0x2e2340, dark: 0x1a1326, accent: 0x8b5cf6 }
];

function makeWord(id, glyph, meaning, roman, extra = {}) {
  return { id, glyph, meaning, roman, ...extra };
}

const LEVELS = [
  {
    num: 1, title: 'Numbers', subtitle: '一二三 • 四五六 • 七八九 • 十', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Runes I',
        desc: 'Collect the floating runes.',
        npcName: 'Tally Keeper', npcHint: 'Count the strokes upon my hand: 一 begins all things, 二 pairs them, and 三 completes the triad.',
        words: [
          makeWord('l1_1', '一', 'One', 'yī', { visualType: 'dots', visualVal: 1 }),
          makeWord('l1_2', '二', 'Two', 'èr', { visualType: 'dots', visualVal: 2 }),
          makeWord('l1_3', '三', 'Three', 'sān', { visualType: 'dots', visualVal: 3 })
        ]
      },
      {
        id: 'p2', title: 'Runes II',
        desc: 'Collect the floating runes.',
        npcName: 'Abacus Elder', npcHint: 'Beyond the first trio slide the brass beads: 四, then 五, then 六 in steady march.',
        words: [
          makeWord('l1_4', '四', 'Four', 'sì', { visualType: 'dots', visualVal: 4 }),
          makeWord('l1_5', '五', 'Five', 'wǔ', { visualType: 'dots', visualVal: 5 }),
          makeWord('l1_6', '六', 'Six', 'liù', { visualType: 'dots', visualVal: 6 })
        ]
      },
      {
        id: 'p3', title: 'Runes III',
        desc: 'Collect the floating runes.',
        npcName: 'Bell Ringer', npcHint: 'Hear the temple chime climb higher: 七, then 八, then 九, stopping just shy of a full set.',
        words: [
          makeWord('l1_7', '七', 'Seven', 'qī', { visualType: 'dots', visualVal: 7 }),
          makeWord('l1_8', '八', 'Eight', 'bā', { visualType: 'dots', visualVal: 8 }),
          makeWord('l1_9', '九', 'Nine', 'jiǔ', { visualType: 'dots', visualVal: 9 })
        ]
      },
      {
        id: 'p4', title: 'Rune IV',
        desc: 'Collect the floating rune.',
        npcName: 'Gate Scribe', npcHint: 'Cross two sticks at the center to form 十, where single digits end and a new cycle begins.',
        words: [
          makeWord('l1_10', '十', 'Ten', 'shí', { visualType: 'dots', visualVal: 10 })
        ]
      }
    ]
  },
  {
    num: 2, title: 'Directions', subtitle: '上下左右前後', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Compass',
        desc: 'Collect the four directional runes.',
        npcName: 'Compass Warden', npcHint: 'Look toward the clouds for 上, gaze at your boots for 下, then turn your shoulders to meet 左 and 右.',
        words: [
          makeWord('l2_1', '上', 'Up', 'shàng', { icon: 'up' }),
          makeWord('l2_2', '下', 'Down', 'xià', { icon: 'down' }),
          makeWord('l2_3', '左', 'Left', 'zuǒ', { icon: 'left' }),
          makeWord('l2_4', '右', 'Right', 'yòu', { icon: 'right' })
        ]
      },
      {
        id: 'p2', title: 'Corridor',
        desc: 'Collect the forward and backward runes.',
        npcName: 'Wayfinder', npcHint: 'Step toward what lies in 前, and leave your shadow trailing behind in 後.',
        words: [
          makeWord('l2_5', '前', 'Front', 'qián', { icon: 'front' }),
          makeWord('l2_6', '後', 'Back', 'hòu', { icon: 'back' })
        ]
      }
    ]
  },
  {
    num: 3, title: 'Celestial & Five Elements', subtitle: '日月 • 金木水火土', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Luminaries',
        desc: 'Collect the two celestial runes.',
        npcName: 'Astronomer', npcHint: '日 blazes across the noon sky, while 月 hangs silver among the stars.',
        words: [
          makeWord('l3_1', '日', 'Sun', 'rì', { icon: 'sun' }),
          makeWord('l3_2', '月', 'Moon', 'yuè', { icon: 'moon' })
        ]
      },
      {
        id: 'p2', title: 'Five Elements',
        desc: 'Collect the five elemental runes.',
        npcName: 'Alchemist', npcHint: 'Forged from ore is 金, rooted in the grove is 木, flowing in streams is 水, dancing in the hearth is 火, and beneath every step lies 土.',
        words: [
          makeWord('l3_3', '金', 'Gold / Metal', 'jīn', { icon: 'gold' }),
          makeWord('l3_4', '木', 'Wood', 'mù', { icon: 'wood' }),
          makeWord('l3_5', '水', 'Water', 'shuǐ', { icon: 'water' }),
          makeWord('l3_6', '火', 'Fire', 'huǒ', { icon: 'fire' }),
          makeWord('l3_7', '土', 'Earth', 'tǔ', { icon: 'earth' })
        ]
      }
    ]
  },
  {
    num: 4, title: 'Heavenly Stems', subtitle: '甲乙丙丁 • 戊己庚辛 • 壬癸', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Stems I',
        desc: 'Collect the first four Heavenly Stems.',
        npcName: 'Chronicle Sage', npcHint: 'The celestial cycle turns in order: 甲 opens the ten, followed closely by 乙, 丙, and 丁.',
        words: [
          makeWord('l4_1', '甲', '1st Stem (Jia)', 'jiǎ', { visualType: 'badge', visualVal: '1st', badgeBg: '#2e5d4b' }),
          makeWord('l4_2', '乙', '2nd Stem (Yi)', 'yǐ', { visualType: 'badge', visualVal: '2nd', badgeBg: '#3c7a5f' }),
          makeWord('l4_3', '丙', '3rd Stem (Bing)', 'bǐng', { visualType: 'badge', visualVal: '3rd', badgeBg: '#b84632' }),
          makeWord('l4_4', '丁', '4th Stem (Ding)', 'dīng', { visualType: 'badge', visualVal: '4th', badgeBg: '#c85a3b' })
        ]
      },
      {
        id: 'p2', title: 'Stems II',
        desc: 'Collect the next four Heavenly Stems.',
        npcName: 'Dial Keeper', npcHint: 'Midway through the tenfold brass ring, 戊 and 己 give way to 庚 and 辛.',
        words: [
          makeWord('l4_5', '戊', '5th Stem (Wu)', 'wù', { visualType: 'badge', visualVal: '5th', badgeBg: '#9c6e24' }),
          makeWord('l4_6', '己', '6th Stem (Ji)', 'jǐ', { visualType: 'badge', visualVal: '6th', badgeBg: '#b8861e' }),
          makeWord('l4_7', '庚', '7th Stem (Geng)', 'gēng', { visualType: 'badge', visualVal: '7th', badgeBg: '#5c6b7a' }),
          makeWord('l4_8', '辛', '8th Stem (Xin)', 'xīn', { visualType: 'badge', visualVal: '8th', badgeBg: '#4a5568' })
        ]
      },
      {
        id: 'p3', title: 'Stems III',
        desc: 'Collect the final two Heavenly Stems.',
        npcName: 'Cycle Elder', npcHint: 'At the close of the celestial ten stand 壬 and 癸, before the wheel turns anew.',
        words: [
          makeWord('l4_9', '壬', '9th Stem (Ren)', 'rén', { visualType: 'badge', visualVal: '9th', badgeBg: '#2a5c7b' }),
          makeWord('l4_10', '癸', '10th Stem (Gui)', 'guǐ', { visualType: 'badge', visualVal: '10th', badgeBg: '#244b66' })
        ]
      }
    ]
  },
  {
    num: 5, title: 'Earthly Branches', subtitle: '子丑寅卯 • 辰巳午未 • 申酉戌亥', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Branches I',
        desc: 'Collect the first four Earthly Branches.',
        npcName: 'Zodiac Master', npcHint: 'Watch the twelve beasts around the dial: 子 rules midnight (11 PM–1 AM), 丑 the dead of night, 寅 the predawn, and 卯 sunrise.',
        words: [
          makeWord('l5b_1', '子', '11 PM – 1 AM (Zi)', 'zǐ', { visualType: 'badge', visualVal: '11p-1a', badgeBg: '#3b4d73' }),
          makeWord('l5b_2', '丑', '1 AM – 3 AM (Chou)', 'chǒu', { visualType: 'badge', visualVal: '1a-3a', badgeBg: '#5c4d3e' }),
          makeWord('l5b_3', '寅', '3 AM – 5 AM (Yin)', 'yín', { visualType: 'badge', visualVal: '3a-5a', badgeBg: '#b86b14' }),
          makeWord('l5b_4', '卯', '5 AM – 7 AM (Mao)', 'mǎo', { visualType: 'badge', visualVal: '5a-7a', badgeBg: '#468c5a' })
        ]
      },
      {
        id: 'p2', title: 'Branches II',
        desc: 'Collect the middle four Earthly Branches.',
        npcName: 'Hourglass Keeper', npcHint: 'Morning climbs with 辰 (7–9 AM) and 巳 (9–11 AM), peaks at high noon with 午 (11 AM–1 PM), and softens into afternoon with 未.',
        words: [
          makeWord('l5b_5', '辰', '7 AM – 9 AM (Chen)', 'chén', { visualType: 'badge', visualVal: '7a-9a', badgeBg: '#2a7b76' }),
          makeWord('l5b_6', '巳', '9 AM – 11 AM (Si)', 'sì', { visualType: 'badge', visualVal: '9a-11a', badgeBg: '#3c7a5f' }),
          makeWord('l5b_7', '午', '11 AM – 1 PM (Wu)', 'wǔ', { visualType: 'badge', visualVal: '11a-1p', badgeBg: '#c85a3b' }),
          makeWord('l5b_8', '未', '1 PM – 3 PM (Wei)', 'wèi', { visualType: 'badge', visualVal: '1p-3p', badgeBg: '#9c6e24' })
        ]
      },
      {
        id: 'p3', title: 'Branches III',
        desc: 'Collect the final four Earthly Branches.',
        npcName: 'Night Watchman', npcHint: 'Late afternoon belongs to 申 (3–5 PM), dusk to 酉 (5–7 PM), evening to 戌 (7–9 PM), and deep night to 亥 (9–11 PM).',
        words: [
          makeWord('l5b_9', '申', '3 PM – 5 PM (Shen)', 'shēn', { visualType: 'badge', visualVal: '3p-5p', badgeBg: '#8c5a32' }),
          makeWord('l5b_10', '酉', '5 PM – 7 PM (You)', 'yǒu', { visualType: 'badge', visualVal: '5p-7p', badgeBg: '#b84632' }),
          makeWord('l5b_11', '戌', '7 PM – 9 PM (Xu)', 'xū', { visualType: 'badge', visualVal: '7p-9p', badgeBg: '#6b5344' }),
          makeWord('l5b_12', '亥', '9 PM – 11 PM (Hai)', 'hài', { visualType: 'badge', visualVal: '9p-11p', badgeBg: '#8c4b6e' })
        ]
      }
    ]
  },
  {
    num: 6, title: 'Human Radical', subtitle: '人大小 • 休你他信', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Stature',
        desc: 'Collect the three stature runes.',
        npcName: 'Sculptor', npcHint: 'Two legs striding make 人; stretch both arms wide to become 大; tuck in tight to shrink into 小.',
        words: [
          makeWord('l5_1', '人', 'Person', 'rén', { icon: 'person' }),
          makeWord('l5_2', '大', 'Big', 'dà', { visualType: 'badge', visualVal: 'BIG', badgeBg: '#b8533b' }),
          makeWord('l5_3', '小', 'Small', 'xiǎo', { visualType: 'badge', visualVal: 'small', badgeBg: '#2a7b76' })
        ]
      },
      {
        id: 'p2', title: 'Human Actions',
        desc: 'Collect the four human-radical runes.',
        npcName: 'Traveler', npcHint: 'Lean against a trunk to 休; I speak directly to 你, glance over at 他, and seal my promise with 信.',
        words: [
          makeWord('l5_4', '休', 'Rest', 'xiū', { badgeBg: '#468c5a' }),
          makeWord('l5_5', '你', 'You', 'nǐ', { badgeBg: '#2e5d8c' }),
          makeWord('l5_6', '他', 'He / Him', 'tā', { badgeBg: '#3b4d73' }),
          makeWord('l5_7', '信', 'Trust / Letter', 'xìn', { badgeBg: '#b8861e' })
        ]
      }
    ]
  },
  {
    num: 7, title: 'Body Parts', subtitle: '眼耳口鼻 • 手足頭心', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Senses',
        desc: 'Collect the four sensory runes.',
        npcName: 'Mask Maker', npcHint: 'You see with 眼, listen with 耳, taste with 口, and catch the scent of incense with 鼻.',
        words: [
          makeWord('l6_1', '眼', 'Eye', 'yǎn', { icon: 'eye' }),
          makeWord('l6_2', '耳', 'Ear', 'ěr', { icon: 'ear' }),
          makeWord('l6_3', '口', 'Mouth', 'kǒu', { icon: 'mouth' }),
          makeWord('l6_4', '鼻', 'Nose', 'bí', { icon: 'nose' })
        ]
      },
      {
        id: 'p2', title: 'Limbs & Core',
        desc: 'Collect the four body runes.',
        npcName: 'Martial Monk', npcHint: 'Grasp the brush with 手, march along the road with 足, crown your thoughts in 頭, and feel the pulse within 心.',
        words: [
          makeWord('l6_5', '手', 'Hand', 'shǒu', { badgeBg: '#b86b14' }),
          makeWord('l6_6', '足', 'Foot', 'zú', { badgeBg: '#7a5338' }),
          makeWord('l6_7', '頭', 'Head', 'tóu', { badgeBg: '#2e3b5e' }),
          makeWord('l6_8', '心', 'Heart', 'xīn', { icon: 'heart' })
        ]
      }
    ]
  },
  {
    num: 8, title: 'Nature & Creatures', subtitle: '山田米川 • 雞鴨鵝 • 豬牛羊 • 魚蝦蟹', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Land & Harvest',
        desc: 'Collect the four landscape runes.',
        npcName: 'Farmer', npcHint: 'Three peaks rise as 山, four plots divide 田, grains fill the bowl as 米, and currents carve the valley as 川.',
        words: [
          makeWord('l7_1', '山', 'Mountain', 'shān', { icon: 'mountain' }),
          makeWord('l7_2', '田', 'Field', 'tián', { icon: 'field' }),
          makeWord('l7_3', '米', 'Rice', 'mǐ', { badgeBg: '#b8861e' }),
          makeWord('l7_4', '川', 'River', 'chuān', { icon: 'river' })
        ]
      },
      {
        id: 'p2', title: 'Poultry',
        desc: 'Collect the three bird runes.',
        npcName: 'Bird Keeper', npcHint: 'At dawn 雞 crows, by the pond 鴨 waddles, and with a long curved neck 鵝 honks.',
        words: [
          makeWord('l7_5', '雞', 'Chicken', 'jī', { badgeBg: '#c85a3b' }),
          makeWord('l7_6', '鴨', 'Duck', 'yā', { badgeBg: '#2a7b76' }),
          makeWord('l7_7', '鵝', 'Goose', 'é', { badgeBg: '#5c6b7a' })
        ]
      },
      {
        id: 'p3', title: 'Livestock',
        desc: 'Collect the three livestock runes.',
        npcName: 'Herdsman', npcHint: 'In the pen 豬 snorts, in the yoke 牛 pulls the plow, and on the hillside 羊 grazes.',
        words: [
          makeWord('l7_8', '豬', 'Pig', 'zhū', { badgeBg: '#b85a6a' }),
          makeWord('l7_9', '牛', 'Ox / Cow', 'niú', { badgeBg: '#7a5338' }),
          makeWord('l7_10', '羊', 'Sheep', 'yáng', { badgeBg: '#8c7a5b' })
        ]
      },
      {
        id: 'p4', title: 'Water Creatures',
        desc: 'Collect the three aquatic runes.',
        npcName: 'Fisherman', npcHint: 'Beneath the ripples 魚 swims, 蝦 flicks its curved tail, and 蟹 clicks its twin pincers.',
        words: [
          makeWord('l7_11', '魚', 'Fish', 'yú', { icon: 'fish' }),
          makeWord('l7_12', '蝦', 'Shrimp', 'xiā', { badgeBg: '#d96b43' }),
          makeWord('l7_13', '蟹', 'Crab', 'xiè', { badgeBg: '#b83b2b' })
        ]
      }
    ]
  },
  {
    num: 9, title: 'Sun & Moon Radicals', subtitle: '明晴早晚 • 時星朝朗', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Light & Day',
        desc: 'Collect the four light runes.',
        npcName: 'Sun Priest', npcHint: 'Join day and dusk to shine as 明; when clouds vanish the sky is 晴; roosters greet 早, and lanterns glow at 晚.',
        words: [
          makeWord('l8_1', '明', 'Bright', 'míng', { icon: 'sun' }),
          makeWord('l8_2', '晴', 'Sunny / Clear', 'qíng', { badgeBg: '#3a98b9' }),
          makeWord('l8_3', '早', 'Early', 'zǎo', { badgeBg: '#d49b27' }),
          makeWord('l8_4', '晚', 'Late / Night', 'wǎn', { badgeBg: '#2e3b5e' })
        ]
      },
      {
        id: 'p2', title: 'Time & Dawn',
        desc: 'Collect the four celestial time runes.',
        npcName: 'Timekeeper', npcHint: 'The sundial measures 時, 朗 rings crisp as a bell, 朝 greets the eastern horizon, and 星 twinkles overhead.',
        words: [
          makeWord('l8_5', '時', 'Time', 'shí', { badgeBg: '#5c4d3e' }),
          makeWord('l8_6', '星', 'Star', 'xīng', { badgeBg: '#2b4c7e' }),
          makeWord('l8_7', '朝', 'Morning', 'zhāo', { badgeBg: '#c87a3b' }),
          makeWord('l8_8', '朗', 'Clear / Bright', 'lǎng', { icon: 'moon' })
        ]
      }
    ]
  },
  {
    num: 10, title: 'Gold Radical', subtitle: '銀銅鐵鐘 • 鏡針錢金', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Metals',
        desc: 'Collect the four metal runes.',
        npcName: 'Blacksmith', npcHint: 'Pale and gleaming is 銀, reddish-brown is 銅, forged for blades is 鐵, and struck at noon is 鐘.',
        words: [
          makeWord('l9_1', '銀', 'Silver', 'yín', { badgeBg: '#7a8a99' }),
          makeWord('l9_2', '銅', 'Copper / Bronze', 'tóng', { badgeBg: '#b86b35' }),
          makeWord('l9_3', '鐵', 'Iron', 'tiě', { badgeBg: '#4a4a4f' }),
          makeWord('l9_4', '鐘', 'Bell / Clock', 'zhōng', { icon: 'gold' })
        ]
      },
      {
        id: 'p2', title: 'Crafted Metal',
        desc: 'Collect the four crafted metal runes.',
        npcName: 'Mint Master', npcHint: 'Gaze into 鏡 to see yourself, thread silk through 針, jingle 錢 in your pouch, and treasure pure 金.',
        words: [
          makeWord('l9_5', '鏡', 'Mirror', 'jìng', { badgeBg: '#3a7a8c' }),
          makeWord('l9_6', '針', 'Needle', 'zhēn', { badgeBg: '#5c6b7a' }),
          makeWord('l9_7', '錢', 'Money / Coin', 'qián', { badgeBg: '#b8861e' }),
          makeWord('l9_8', '金', 'Gold', 'jīn', { icon: 'gold' })
        ]
      }
    ]
  },
  {
    num: 11, title: 'Wood Radical', subtitle: '林森樹橋 • 桌椅桃木', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Forests',
        desc: 'Collect the four woodland runes.',
        npcName: 'Forester', npcHint: 'Two trunks stand as 林, three crowd deep into 森, a single tall 樹 shades the path, and 橋 spans the creek.',
        words: [
          makeWord('l10_1', '林', 'Woods', 'lín', { icon: 'wood' }),
          makeWord('l10_2', '森', 'Dense Forest', 'sēn', { badgeBg: '#2e6b40' }),
          makeWord('l10_3', '樹', 'Tree', 'shù', { badgeBg: '#468c5a' }),
          makeWord('l10_4', '橋', 'Bridge', 'qiáo', { badgeBg: '#8f5b38' })
        ]
      },
      {
        id: 'p2', title: 'Timber',
        desc: 'Collect the four timber runes.',
        npcName: 'Carpenter', npcHint: 'Set your tea upon 桌, take a seat on 椅, pluck a sweet 桃 from the branch—all born of 木.',
        words: [
          makeWord('l10_5', '桌', 'Table', 'zhuō', { badgeBg: '#7a5338' }),
          makeWord('l10_6', '椅', 'Chair', 'yǐ', { badgeBg: '#9c6e44' }),
          makeWord('l10_7', '桃', 'Peach', 'táo', { badgeBg: '#d96b7a' }),
          makeWord('l10_8', '木', 'Wood', 'mù', { icon: 'wood' })
        ]
      }
    ]
  },
  {
    num: 12, title: 'Water Radical', subtitle: '河海湖泉 • 浪泳湯水', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Waters',
        desc: 'Collect the four waterbody runes.',
        npcName: 'Navigator', npcHint: 'Bubbling from stone is 泉, winding through plains is 河, resting still in a basin is 湖, and stretching endless is 海.',
        words: [
          makeWord('l11_1', '河', 'River', 'hé', { icon: 'river' }),
          makeWord('l11_2', '海', 'Sea / Ocean', 'hǎi', { badgeBg: '#1f5c8c' }),
          makeWord('l11_3', '湖', 'Lake', 'hú', { badgeBg: '#2a7b76' }),
          makeWord('l11_4', '泉', 'Spring', 'quán', { icon: 'water' })
        ]
      },
      {
        id: 'p2', title: 'Flow',
        desc: 'Collect the four flowing runes.',
        npcName: 'Bath Keeper', npcHint: 'Crashing on the shore is 浪, gliding through the pool is 泳, steaming in a bowl is 湯—all flowing from 水.',
        words: [
          makeWord('l11_5', '浪', 'Wave', 'làng', { badgeBg: '#3a98b9' }),
          makeWord('l11_6', '泳', 'Swim', 'yǒng', { badgeBg: '#2e7ba8' }),
          makeWord('l11_7', '湯', 'Soup / Broth', 'tāng', { badgeBg: '#c87a3b' }),
          makeWord('l11_8', '水', 'Water', 'shuǐ', { icon: 'water' })
        ]
      }
    ]
  },
  {
    num: 13, title: 'Fire Radical', subtitle: '炎燈燒煙 • 烤暖熱火', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Flames',
        desc: 'Collect the four flame runes.',
        npcName: 'Lantern Keeper', npcHint: 'Stack twin sparks to make 炎, hang 燈 to banish darkness, watch timber 燒, and see 煙 curl upward.',
        words: [
          makeWord('l12_1', '炎', 'Blaze / Hot', 'yán', { icon: 'fire' }),
          makeWord('l12_2', '燈', 'Lamp / Lantern', 'dēng', { badgeBg: '#d49b27' }),
          makeWord('l12_3', '燒', 'Burn', 'shāo', { badgeBg: '#c84b31' }),
          makeWord('l12_4', '煙', 'Smoke', 'yān', { badgeBg: '#5c5c66' })
        ]
      },
      {
        id: 'p2', title: 'Heat',
        desc: 'Collect the four heat runes.',
        npcName: 'Hearth Chef', npcHint: 'Turn the skewer to 烤, step closer to feel 暖, step too close and it turns scorching 熱—all fed by 火.',
        words: [
          makeWord('l12_5', '烤', 'Roast / Bake', 'kǎo', { badgeBg: '#b85a32' }),
          makeWord('l12_6', '暖', 'Warm', 'nuǎn', { badgeBg: '#d98a3b' }),
          makeWord('l12_7', '熱', 'Hot', 'rè', { badgeBg: '#c83b2b' }),
          makeWord('l12_8', '火', 'Fire', 'huǒ', { icon: 'fire' })
        ]
      }
    ]
  },
  {
    num: 14, title: 'Earth Radical', subtitle: '地城牆塔 • 塊坡堂土', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Fortress',
        desc: 'Collect the four fortress runes.',
        npcName: 'Architect', npcHint: 'Beneath your sandals lies 地, around the capital stands 城, guarding the courtyard is 牆, and rising tier by tier is 塔.',
        words: [
          makeWord('l13_1', '地', 'Ground / Earth', 'dì', { icon: 'earth' }),
          makeWord('l13_2', '城', 'City / Fortress', 'chéng', { badgeBg: '#7a5338' }),
          makeWord('l13_3', '牆', 'Wall', 'qiáng', { badgeBg: '#8c6b4a' }),
          makeWord('l13_4', '塔', 'Tower / Pagoda', 'tǎ', { badgeBg: '#b8533b' })
        ]
      },
      {
        id: 'p2', title: 'Terrain',
        desc: 'Collect the four terrain runes.',
        npcName: 'Mason', npcHint: 'Break off a clay 塊, climb the grassy 坡, enter the ancestral 堂—all shaped from 土.',
        words: [
          makeWord('l13_5', '塊', 'Chunk / Piece', 'kuài', { badgeBg: '#8c704c' }),
          makeWord('l13_6', '坡', 'Slope / Hill', 'pō', { badgeBg: '#6b8c52' }),
          makeWord('l13_7', '堂', 'Hall', 'táng', { badgeBg: '#5c3b2e' }),
          makeWord('l13_8', '土', 'Earth / Soil', 'tǔ', { icon: 'earth' })
        ]
      }
    ]
  },
  {
    num: 15, title: 'Rock Radical', subtitle: '石岩磚碗 • 破碎碑礦', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Stonecraft',
        desc: 'Collect the four stonecraft runes.',
        npcName: 'Quarry Master', npcHint: 'Carved from a sheer 岩 is raw 石; bake it into a rectangular 磚 or spin it into a hollow 碗.',
        words: [
          makeWord('l14_1', '石', 'Rock / Stone', 'shí', { icon: 'rock' }),
          makeWord('l14_2', '岩', 'Cliff / Rock', 'yán', { badgeBg: '#6b655e' }),
          makeWord('l14_3', '磚', 'Brick', 'zhuān', { badgeBg: '#a8533b' }),
          makeWord('l14_4', '碗', 'Bowl', 'wǎn', { badgeBg: '#3a7a8c' })
        ]
      },
      {
        id: 'p2', title: 'Carvings',
        desc: 'Collect the four carving runes.',
        npcName: 'Stone Scribe', npcHint: 'Drop a jar and it turns 破, smash it further into 碎, carve history onto a tall 碑, and dig deep for 礦.',
        words: [
          makeWord('l14_5', '破', 'Broken', 'pò', { badgeBg: '#8c4b3b' }),
          makeWord('l14_6', '碎', 'Shattered', 'suì', { badgeBg: '#7a5c4a' }),
          makeWord('l14_7', '碑', 'Stone Stele', 'bēi', { badgeBg: '#4a5568' }),
          makeWord('l14_8', '礦', 'Ore / Mine', 'kuàng', { badgeBg: '#8c6e24' })
        ]
      }
    ]
  },
  {
    num: 16, title: 'Beast Radical', subtitle: '犬狗貓狼 • 狐猴獅獨', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Companions & Wild',
        desc: 'Collect the four beast runes.',
        npcName: 'Beast Tamer', npcHint: 'An ancient hunter is 犬, a loyal companion is 狗, a purring prowler is 貓, and a howler in the wilds is 狼.',
        words: [
          makeWord('l15_1', '犬', 'Hound', 'quǎn', { badgeBg: '#7a5338' }),
          makeWord('l15_2', '狗', 'Dog', 'gǒu', { badgeBg: '#9c6e44' }),
          makeWord('l15_3', '貓', 'Cat', 'māo', { badgeBg: '#d49b27' }),
          makeWord('l15_4', '狼', 'Wolf', 'láng', { badgeBg: '#4a5568' })
        ]
      },
      {
        id: 'p2', title: 'Creatures',
        desc: 'Collect the four creature runes.',
        npcName: 'Tracker', npcHint: 'Clever and bushy-tailed is 狐, swinging through branches is 猴, crowned with a mane is 獅, and wandering without a pack is 獨.',
        words: [
          makeWord('l15_5', '狐', 'Fox', 'hú', { badgeBg: '#c86432' }),
          makeWord('l15_6', '猴', 'Monkey', 'hóu', { badgeBg: '#8c5a32' }),
          makeWord('l15_7', '獅', 'Lion', 'shī', { badgeBg: '#b8861e' }),
          makeWord('l15_8', '獨', 'Alone / Solo', 'dú', { badgeBg: '#3b4d73' })
        ]
      }
    ]
  },
  {
    num: 17, title: 'Fish Radical', subtitle: '魚鯨鯊鯉 • 鮭鰻鮮魯', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Sea & River',
        desc: 'Collect the four aquatic runes.',
        npcName: 'Harbor Master', npcHint: 'Every swimmer belongs to 魚: the ocean giant 鯨, the finned hunter 鯊, and the leaping pond jewel 鯉.',
        words: [
          makeWord('l16_1', '魚', 'Fish', 'yú', { icon: 'fish' }),
          makeWord('l16_2', '鯨', 'Whale', 'jīng', { badgeBg: '#1f4a7a' }),
          makeWord('l16_3', '鯊', 'Shark', 'shā', { badgeBg: '#4a5c6b' }),
          makeWord('l16_4', '鯉', 'Carp', 'lǐ', { badgeBg: '#c85a3b' })
        ]
      },
      {
        id: 'p2', title: 'Catch & Fresh',
        desc: 'Collect the four catch runes.',
        npcName: 'Market Cook', npcHint: 'Swimming upstream is 鮭, slithering like a ribbon is 鰻, straight from the net tastes 鮮, and plain-spoken is 魯.',
        words: [
          makeWord('l16_5', '鮭', 'Salmon', 'guī', { badgeBg: '#d97a5a' }),
          makeWord('l16_6', '鰻', 'Eel', 'mán', { badgeBg: '#3b4a52' }),
          makeWord('l16_7', '鮮', 'Fresh', 'xiān', { badgeBg: '#2a7b76' }),
          makeWord('l16_8', '魯', 'Lu / Blunt', 'lǔ', { badgeBg: '#5c4d3e' })
        ]
      }
    ]
  },
  {
    num: 18, title: 'Bug Radical', subtitle: '虫蜂蝶蟻 • 蚊蛇蛙蟬', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Insects',
        desc: 'Collect the four insect runes.',
        npcName: 'Naturalist', npcHint: 'Tiny crawlers share 虫: 蜂 gathers nectar, 蝶 flutters painted wings, and 蟻 marches in a line.',
        words: [
          makeWord('l17_1', '虫', 'Bug / Insect', 'chóng', { icon: 'bug' }),
          makeWord('l17_2', '蜂', 'Bee', 'fēng', { badgeBg: '#d49b27' }),
          makeWord('l17_3', '蝶', 'Butterfly', 'dié', { badgeBg: '#8b5cf6' }),
          makeWord('l17_4', '蟻', 'Ant', 'yǐ', { badgeBg: '#4a392e' })
        ]
      },
      {
        id: 'p2', title: 'Critters',
        desc: 'Collect the four critter runes.',
        npcName: 'Garden Keeper', npcHint: 'Buzzing at dusk is 蚊, coiling in the grass is 蛇, leaping by the lily pad is 蛙, and singing in summer trees is 蟬.',
        words: [
          makeWord('l17_5', '蚊', 'Mosquito', 'wén', { badgeBg: '#5c6b7a' }),
          makeWord('l17_6', '蛇', 'Snake', 'shé', { badgeBg: '#468c5a' }),
          makeWord('l17_7', '蛙', 'Frog', 'wā', { badgeBg: '#2e7b4b' }),
          makeWord('l17_8', '蟬', 'Cicada', 'chán', { badgeBg: '#8c6e32' })
        ]
      }
    ]
  },
  {
    num: 19, title: 'Heart & Meat Radicals', subtitle: '心肝脾肺腎 • 肉胃腦臉腳', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Five Organs',
        desc: 'Collect the Five Zang organ runes.',
        npcName: 'Imperial Healer', npcHint: 'Within the meridian scroll beat five hidden chambers: 心 at the core, flanked by 肝, 脾, 肺, and 腎.',
        words: [
          makeWord('l18_0', '心', 'Heart', 'xīn', { icon: 'heart' }),
          makeWord('l18_2', '肝', 'Liver', 'gān', { badgeBg: '#8c3b27' }),
          makeWord('l18_9', '脾', 'Spleen', 'pí', { badgeBg: '#b8861e' }),
          makeWord('l18_3', '肺', 'Lung', 'fèi', { badgeBg: '#b85a5a' }),
          makeWord('l18_10', '腎', 'Kidney', 'shèn', { badgeBg: '#2e3b5e' })
        ]
      },
      {
        id: 'p2', title: 'Flesh & Body',
        desc: 'Collect the five body runes.',
        npcName: 'Apothecary', npcHint: 'Beneath the skin lies 肉: 胃 digests the meal, 腦 holds every riddle, 臉 shows your expression, and 腳 carries you onward.',
        words: [
          makeWord('l18_1', '肉', 'Meat / Flesh', 'ròu', { icon: 'meat' }),
          makeWord('l18_4', '胃', 'Stomach', 'wèi', { badgeBg: '#a86b32' }),
          makeWord('l18_5', '腦', 'Brain', 'nǎo', { badgeBg: '#6b4c7a' }),
          makeWord('l18_6', '臉', 'Face', 'liǎn', { badgeBg: '#c87d5a' }),
          makeWord('l18_7', '腳', 'Foot / Leg', 'jiǎo', { badgeBg: '#7a5338' })
        ]
      }
    ]
  },
  {
    num: 20, title: 'Hand Radical', subtitle: '打推拉抓 • 拍抱找拿', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Actions I',
        desc: 'Collect the four hand-action runes.',
        npcName: 'Striker', npcHint: 'Strike the drum to 打, press the heavy door forward to 推, tug the rope back to 拉, and clutch the prize tight to 抓.',
        words: [
          makeWord('l20h_1', '打', 'Hit / Strike', 'dǎ', { badgeBg: '#b84632', radical: '扌' }),
          makeWord('l20h_2', '推', 'Push', 'tuī', { badgeBg: '#2e5d8c', radical: '扌' }),
          makeWord('l20h_3', '拉', 'Pull', 'lā', { badgeBg: '#2a7b76', radical: '扌' }),
          makeWord('l20h_4', '抓', 'Grab / Catch', 'zhuā', { badgeBg: '#b86b14', radical: '扌' })
        ]
      },
      {
        id: 'p2', title: 'Actions II',
        desc: 'Collect the next four hand-action runes.',
        npcName: 'Seeker', npcHint: 'Clap your palms to 拍, wrap both arms around a friend to 抱, search the courtyard to 找, and lift a scroll in your palm to 拿.',
        words: [
          makeWord('l20h_5', '拍', 'Clap / Pat', 'pāi', { badgeBg: '#c87a3b', radical: '扌' }),
          makeWord('l20h_6', '抱', 'Hug / Hold', 'bào', { badgeBg: '#b85a6a', radical: '扌' }),
          makeWord('l20h_7', '找', 'Search / Find', 'zhǎo', { badgeBg: '#468c5a', radical: '扌' }),
          makeWord('l20h_8', '拿', 'Hold / Take', 'ná', { badgeBg: '#5c4d3e', radical: '手' })
        ]
      }
    ]
  },
  {
    num: 21, title: 'Foot & Leg Radical', subtitle: '跑跳踢踩 • 踏路跌蹲', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Stride I',
        desc: 'Collect the four movement runes.',
        npcName: 'Courier', npcHint: 'Sprint down the avenue to 跑, spring high into the air to 跳, strike the ball with your boot to 踢, and press down on the tiles to 踩.',
        words: [
          makeWord('l21f_1', '跑', 'Run', 'pǎo', { badgeBg: '#c85a3b', radical: '⻊' }),
          makeWord('l21f_2', '跳', 'Jump / Leap', 'tiào', { badgeBg: '#2a7b76', radical: '⻊' }),
          makeWord('l21f_3', '踢', 'Kick', 'tī', { badgeBg: '#b84632', radical: '⻊' }),
          makeWord('l21f_4', '踩', 'Step On / Tread', 'cǎi', { badgeBg: '#7a5338', radical: '⻊' })
        ]
      },
      {
        id: 'p2', title: 'Stride II',
        desc: 'Collect the next four foot-radical runes.',
        npcName: 'Pilgrim', npcHint: 'Set foot upon the stone 路, march steady with each 踏, watch your step lest you 跌, and bend both knees low to 蹲.',
        words: [
          makeWord('l21f_5', '踏', 'Tread / Step', 'tà', { badgeBg: '#5c6b7a', radical: '⻊' }),
          makeWord('l21f_6', '路', 'Road / Path', 'lù', { badgeBg: '#8c6b4a', radical: '⻊' }),
          makeWord('l21f_7', '跌', 'Fall / Stumble', 'diē', { badgeBg: '#8c3b27', radical: '⻊' }),
          makeWord('l21f_8', '蹲', 'Squat / Crouch', 'dūn', { badgeBg: '#2e3b5e', radical: '⻊' })
        ]
      }
    ]
  },
  {
    num: 22, title: 'Grass & Flower Radical', subtitle: '花草芽葉 • 茶藥蓮荷', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Blooms I',
        desc: 'Collect the four plant runes.',
        npcName: 'Botanist', npcHint: 'Two tiny sprouts crown every rune here: 草 carpets the meadow, 芽 breaks through the soil, 葉 catches the sunlight, and 花 opens in bright petals.',
        words: [
          makeWord('l22g_1', '花', 'Flower', 'huā', { badgeBg: '#d96b7a', radical: '艹', magic: 'wood' }),
          makeWord('l22g_2', '草', 'Grass', 'cǎo', { badgeBg: '#468c5a', radical: '艹', magic: 'wood' }),
          makeWord('l22g_3', '芽', 'Sprout / Bud', 'yá', { badgeBg: '#6ab04c', radical: '艹', magic: 'wood' }),
          makeWord('l22g_4', '葉', 'Leaf', 'yè', { badgeBg: '#2e6b40', radical: '艹', magic: 'wood' })
        ]
      },
      {
        id: 'p2', title: 'Blooms II',
        desc: 'Collect the next four botanical runes.',
        npcName: 'Herbalist', npcHint: 'Steep dried leaves in hot water for 茶, brew bitter roots into healing 藥, and watch 蓮 and 荷 float above the still pond.',
        words: [
          makeWord('l22g_5', '茶', 'Tea', 'chá', { badgeBg: '#5c7a3b', radical: '艹', magic: 'wood' }),
          makeWord('l22g_6', '藥', 'Medicine / Herb', 'yào', { badgeBg: '#2a7b76', radical: '艹', magic: 'wood' }),
          makeWord('l22g_7', '蓮', 'Lotus', 'lián', { badgeBg: '#c85a7a', radical: '艹', magic: 'wood' }),
          makeWord('l22g_8', '荷', 'Water Lily / Lotus', 'hé', { badgeBg: '#3a9876', radical: '艹', magic: 'wood' })
        ]
      }
    ]
  },
  {
    num: 23, title: 'Hundreds & Thousands', subtitle: '百千萬億 • 零半雙兆', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Grand Scale',
        desc: 'Collect the magnitude runes.',
        npcName: 'Treasurer', npcHint: 'Watch the ledger zeros multiply: ten tens make 百, ten of those make 千, then 萬, and far beyond climbs 億.',
        words: [
          makeWord('l19_1', '百', 'Hundred', 'bǎi', { visualType: 'badge', visualVal: '100', badgeBg: '#2a7b76' }),
          makeWord('l19_2', '千', 'Thousand', 'qiān', { visualType: 'badge', visualVal: '1,000', badgeBg: '#2b4c7e' }),
          makeWord('l19_3', '萬', 'Ten Thousand', 'wàn', { visualType: 'badge', visualVal: '10,000', badgeBg: '#b86b14' }),
          makeWord('l19_4', '億', '100 Million', 'yì', { visualType: 'badge', visualVal: '10^8', badgeBg: '#b83b2b' })
        ]
      },
      {
        id: 'p2', title: 'Measures',
        desc: 'Collect the four measure runes.',
        npcName: 'Mathematician', npcHint: 'Empty as a raindrop is 零, split down the middle is 半, two together form 雙, and astronomical is 兆.',
        words: [
          makeWord('l19_5', '零', 'Zero', 'líng', { visualType: 'badge', visualVal: '0', badgeBg: '#4a5568' }),
          makeWord('l19_6', '半', 'Half', 'bàn', { visualType: 'badge', visualVal: '1/2', badgeBg: '#3a7a8c' }),
          makeWord('l19_7', '雙', 'Pair / Double', 'shuāng', { visualType: 'badge', visualVal: 'x2', badgeBg: '#6b4c7a' }),
          makeWord('l19_8', '兆', 'Trillion', 'zhào', { visualType: 'badge', visualVal: '10^12', badgeBg: '#8c3b27' })
        ]
      }
    ]
  },
  {
    num: 24, title: 'Oracle Turtle Summit', subtitle: '龜', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Sacred Shell',
        desc: 'Collect the ancient floating rune.',
        npcName: 'Oracle Keeper', npcHint: 'Ancient diviners read cracks upon the domed shell of 龜, slow of step and enduring through centuries.',
        words: [
          makeWord('l20_1', '龜', 'Turtle', 'guī', { icon: 'turtle' })
        ]
      }
    ]
  },
  {
    num: 25, title: 'Seasons, Weather & 24 Solar Terms', subtitle: '春夏秋冬 • 風雨雲雪雷霧 • 二十四節氣', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Four Seasons',
        desc: 'Collect the four seasonal runes.',
        npcName: 'Season Sage', npcHint: 'Blossoms open in 春, cicadas chorus in 夏, leaves turn amber in 秋, and frost settles in 冬.',
        words: [
          makeWord('l21_1', '春', 'Spring', 'chūn', { visualType: 'badge', visualVal: 'Spring', badgeBg: '#468c5a' }),
          makeWord('l21_2', '夏', 'Summer', 'xià', { visualType: 'badge', visualVal: 'Summer', badgeBg: '#d95b38' }),
          makeWord('l21_3', '秋', 'Autumn', 'qiū', { visualType: 'badge', visualVal: 'Autumn', badgeBg: '#c88a24' }),
          makeWord('l21_4', '冬', 'Winter', 'dōng', { visualType: 'badge', visualVal: 'Winter', badgeBg: '#2e5d8c' })
        ]
      },
      {
        id: 'p2', title: 'Weather',
        desc: 'Collect the six weather runes.',
        npcName: 'Sky Watcher', npcHint: 'Banners whip in 風, droplets fall as 雨, soft billows drift as 雲, white flakes float as 雪, the sky cracks with 雷, and valleys hide in 霧.',
        words: [
          makeWord('l21_5', '風', 'Wind', 'fēng', { icon: 'wind' }),
          makeWord('l21_6', '雨', 'Rain', 'yǔ', { icon: 'rain' }),
          makeWord('l21_7', '雲', 'Cloud', 'yún', { icon: 'cloud' }),
          makeWord('l21_8', '雪', 'Snow', 'xuě', { icon: 'snow' }),
          makeWord('l21_9', '雷', 'Thunder', 'léi', { icon: 'thunder' }),
          makeWord('l21_10', '霧', 'Fog', 'wù', { icon: 'fog' })
        ]
      },
      {
        id: 'p3', title: '24 Solar Terms I',
        desc: 'Collect the first five solar term runes.',
        npcName: 'Calendar Monk', npcHint: 'Follow the climbing sun: 立春 wakes the soil, 清明 clears the air, 立夏 brings warmth, 夏至 marks the longest day, and 大暑 peaks in swelter.',
        words: [
          makeWord('l21_11', '立春', 'Start of Spring', 'lìchūn', { visualType: 'badge', visualVal: '1/24', badgeBg: '#468c5a' }),
          makeWord('l21_12', '清明', 'Pure Brightness', 'qīngmíng', { visualType: 'badge', visualVal: '5/24', badgeBg: '#2a7b76' }),
          makeWord('l21_13', '立夏', 'Start of Summer', 'lìxià', { visualType: 'badge', visualVal: '7/24', badgeBg: '#c87a24' }),
          makeWord('l21_14', '夏至', 'Summer Solstice', 'xiàzhì', { visualType: 'badge', visualVal: '10/24', badgeBg: '#d95b38' }),
          makeWord('l21_15', '大暑', 'Major Heat', 'dàshǔ', { visualType: 'badge', visualVal: '12/24', badgeBg: '#b83b2b' })
        ]
      },
      {
        id: 'p4', title: '24 Solar Terms II',
        desc: 'Collect the final six solar term runes.',
        npcName: 'Solstice Keeper', npcHint: 'Now the sun descends: 立秋 cools the breeze, 白露 beads on grass, 秋分 balances day and night, 立冬 chills the eaves, 冬至 holds the longest night, and 大寒 freezes the pond.',
        words: [
          makeWord('l21_16', '立秋', 'Start of Autumn', 'lìqiū', { visualType: 'badge', visualVal: '13/24', badgeBg: '#c88a24' }),
          makeWord('l21_17', '白露', 'White Dew', 'báilù', { visualType: 'badge', visualVal: '15/24', badgeBg: '#5c7a8c' }),
          makeWord('l21_18', '秋分', 'Autumn Equinox', 'qiūfēn', { visualType: 'badge', visualVal: '16/24', badgeBg: '#a86b32' }),
          makeWord('l21_19', '立冬', 'Start of Winter', 'lìdōng', { visualType: 'badge', visualVal: '19/24', badgeBg: '#3a6b8c' }),
          makeWord('l21_20', '冬至', 'Winter Solstice', 'dōngzhì', { visualType: 'badge', visualVal: '22/24', badgeBg: '#2e3b5e' }),
          makeWord('l21_21', '大寒', 'Major Cold', 'dàhán', { visualType: 'badge', visualVal: '24/24', badgeBg: '#1f2d3d' })
        ]
      }
    ]
  },
  {
    num: 26, title: 'Four Gentlemen', subtitle: '梅蘭竹菊', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Botanical Runes',
        desc: 'Collect the Four Noble Plants.',
        npcName: 'Ink Painter', npcHint: 'Four nobles grace the scroll: 梅 blooms in snow, 蘭 scents the hidden valley, 竹 bends without breaking, and 菊 braves the autumn frost.',
        words: [
          makeWord('l22_1', '梅', 'Plum Blossom', 'méi', { icon: 'plum', radical: '木', magic: 'wood' }),
          makeWord('l22_2', '蘭', 'Orchid', 'lán', { icon: 'orchid', radical: '艸', magic: 'wood' }),
          makeWord('l22_3', '竹', 'Bamboo', 'zhú', { icon: 'bamboo', radical: '竹', magic: 'wood' }),
          makeWord('l22_4', '菊', 'Chrysanthemum', 'jú', { icon: 'chrysanthemum', radical: '艸', magic: 'wood' })
        ]
      }
    ]
  },
  {
    num: 27, title: 'Nine Colors', subtitle: '黑白紅橙黃綠青藍紫', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Ink & Warmth',
        desc: 'Collect the first five pigment runes.',
        npcName: 'Silk Dyer', npcHint: 'Night ink is 黑, fresh snow is 白, cinnabar seal is 紅, ripe citrus is 橙, and imperial silk is 黃.',
        words: [
          makeWord('l23_1', '黑', 'Black', 'hēi', { icon: 'swatch', swatchHex: '#1f1f24', radical: '黑', magic: 'fire' }),
          makeWord('l23_2', '白', 'White', 'bái', { icon: 'swatch', swatchHex: '#f5f2eb', radical: '白', magic: 'sky' }),
          makeWord('l23_3', '紅', 'Red', 'hóng', { icon: 'swatch', swatchHex: '#c83b2b', radical: '糸', magic: 'fire' }),
          makeWord('l23_4', '橙', 'Orange', 'chéng', { icon: 'swatch', swatchHex: '#e07a24', radical: '木', magic: 'wood' }),
          makeWord('l23_5', '黃', 'Yellow', 'huáng', { icon: 'swatch', swatchHex: '#e8b923', radical: '黃', magic: 'earth' })
        ]
      },
      {
        id: 'p2', title: 'Jade & Sky',
        desc: 'Collect the final four pigment runes.',
        npcName: 'Glaze Master', npcHint: 'Spring bamboo is 綠, celadon glaze is 青, deep indigo dye is 藍, and twilight orchid is 紫.',
        words: [
          makeWord('l23_6', '綠', 'Green', 'lǜ', { icon: 'swatch', swatchHex: '#3b8c52', radical: '糸', magic: 'wood' }),
          makeWord('l23_7', '青', 'Cyan / Teal', 'qīng', { icon: 'swatch', swatchHex: '#26807c', radical: '青', magic: 'sky' }),
          makeWord('l23_8', '藍', 'Blue', 'lán', { icon: 'swatch', swatchHex: '#2c5da8', radical: '艸', magic: 'wood' }),
          makeWord('l23_9', '紫', 'Purple', 'zǐ', { icon: 'swatch', swatchHex: '#7d3c98', radical: '糸', magic: 'fire' })
        ]
      }
    ]
  },
  {
    num: 28, title: 'Family & Kinship', subtitle: '男女爸媽兄弟姐妹子女叔姨婆公', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Parents',
        desc: 'Collect the four household runes.',
        npcName: 'Clan Elder', npcHint: 'Strength in the paddy forms 男, graceful posture forms 女; together in the household they are called 爸 and 媽.',
        words: [
          makeWord('l24_1', '男', 'Man / Male', 'nán', { icon: 'male', radical: '田', magic: 'person' }),
          makeWord('l24_2', '女', 'Woman / Female', 'nǚ', { icon: 'female', radical: '女', magic: 'person' }),
          makeWord('l24_3', '爸', 'Dad / Father', 'bà', { badgeBg: '#2e3b5e', radical: '父', magic: 'person' }),
          makeWord('l24_4', '媽', 'Mom / Mother', 'mā', { badgeBg: '#b8533b', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p2', title: 'Siblings',
        desc: 'Collect the four sibling runes.',
        npcName: 'Storyteller', npcHint: 'Under one roof grow four: 兄 leads 弟, while 姐 watches over 妹.',
        words: [
          makeWord('l24_5', '兄', 'Older Brother', 'xiōng', { badgeBg: '#2e5d8c', radical: '儿', magic: 'person' }),
          makeWord('l24_6', '弟', 'Younger Brother', 'dì', { badgeBg: '#3a7a9e', radical: '弓', magic: 'person' }),
          makeWord('l24_7', '姐', 'Older Sister', 'jiě', { badgeBg: '#b84a62', radical: '女', magic: 'person' }),
          makeWord('l24_8', '妹', 'Younger Sister', 'mèi', { badgeBg: '#c86b7e', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p3', title: 'Children & Elders',
        desc: 'Collect the four kinship runes.',
        npcName: 'Hearth Keeper', npcHint: 'The next generation brings 子 and 女, while beside the hearth sit your elders 叔 and 姨.',
        words: [
          makeWord('l24_9', '子', 'Son / Child', 'zǐ', { badgeBg: '#266b64', radical: '子', magic: 'person' }),
          makeWord('l24_10', '女', 'Daughter', 'nǚ', { icon: 'female', radical: '女', magic: 'person' }),
          makeWord('l24_11', '叔', 'Uncle', 'shū', { badgeBg: '#5c4d3e', radical: '又', magic: 'person' }),
          makeWord('l24_12', '姨', 'Aunt', 'yí', { badgeBg: '#8c4b6e', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p4', title: 'Grandparents',
        desc: 'Collect the two ancestral runes.',
        npcName: 'Ancestral Guide', npcHint: 'Silver-haired and full of tales, 婆 and 公 hold the seats of honor.',
        words: [
          makeWord('l24_13', '婆', 'Grandmother', 'pó', { badgeBg: '#9c4b5a', radical: '女', magic: 'person' }),
          makeWord('l24_14', '公', 'Grandfather', 'gōng', { badgeBg: '#7a5a32', radical: '八', magic: 'person' })
        ]
      }
    ]
  },
  {
    num: 29, title: 'Ghost & Spirit Realm', subtitle: '鬼魂魄 • 魔魅魁', palette: PALETTES[4], spiritLevel: true,
    parts: [
      {
        id: 'p1', title: 'Unseen Spirits',
        desc: 'Collect 鬼, then equip 鬼 to see the unseen guardians.',
        npcName: 'Phantom Guide', npcHint: 'Only when 鬼 awakens do we appear, drifting between 魂 that rises and 魄 that lingers.',
        words: [
          makeWord('l25_1', '鬼', 'Ghost / Spirit', 'guǐ', { icon: 'ghost', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_2', '魂', 'Soul', 'hún', { badgeBg: '#5b21b6', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_3', '魄', 'Vigor / Spirit', 'pò', { badgeBg: '#4c1d95', radical: '鬼', magic: 'spirit' })
        ]
      },
      {
        id: 'p2', title: 'Mystic Phantoms',
        desc: 'Collect the three phantom runes.',
        npcName: 'Mist Watcher', npcHint: 'Whispered in midnight legends are 魔 of dark craft, 魅 of eerie allure, and 魁 who commands the rest.',
        words: [
          makeWord('l25_4', '魔', 'Demon / Magic', 'mó', { badgeBg: '#6d28d9', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_5', '魅', 'Charm / Enchant', 'mèi', { badgeBg: '#7c3aed', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_6', '魁', 'Chief / Leader', 'kuí', { badgeBg: '#3b0764', radical: '鬼', magic: 'spirit' })
        ]
      }
    ]
  }
];

/* =========================================================================
   6. HIDDEN LEVELS (UNLOCKED BY EQUIPPING 5 RUNES OF THE SAME RADICAL)
   ========================================================================= */
const HIDDEN_LEVELS = {
  water: {
    id: 'hidden_water', title: 'Hidden Grotto of Tides', reqMagic: 'water', reward: 120,
    palette: { sky: 0x16384c, fog: 0x16384c, floor: 0x204d63, tile: 0x2d6e87, wall: 0x1b4965, dark: 0x0f2c3f, accent: 0x38bdf8 }
  },
  fire: {
    id: 'hidden_fire', title: 'Hidden Ember Forge', reqMagic: 'fire', reward: 140,
    palette: { sky: 0x2e130e, fog: 0x2e130e, floor: 0x452018, tile: 0x632b1d, wall: 0x7a2818, dark: 0x3d140c, accent: 0xf97316 }
  },
  wood: {
    id: 'hidden_wood', title: 'Hidden Jade Grove', reqMagic: 'wood', reward: 130,
    palette: { sky: 0x1a3324, fog: 0x1a3324, floor: 0x294d36, tile: 0x3a6b4b, wall: 0x1e402b, dark: 0x112619, accent: 0x4ade80 }
  },
  earth: {
    id: 'hidden_earth', title: 'Hidden Terracotta Vault', reqMagic: 'earth', reward: 150,
    palette: { sky: 0x382817, fog: 0x382817, floor: 0x5c4328, tile: 0x785936, wall: 0x8c6239, dark: 0x47301a, accent: 0xfacc15 }
  }
};