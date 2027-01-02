/* =========================================================================
   4. SHOP CATALOG (3D PETS & MAGE ROBES)
   ========================================================================= */
const SHOP_PETS = [
  { id: 'cat',    name: 'Calico Cat',   glyph: '貓', price: 80,  swatch: '#f2b866', body: 0xf2b866, accent: 0xffffff, ears: 0xc86432 },
  { id: 'dog',    name: 'Shiba Pup',    glyph: '狗', price: 100, swatch: '#d98a3b', body: 0xd98a3b, accent: 0xf6efe2, ears: 0x8c4a1c },
  { id: 'turtle', name: 'Jade Turtle',  glyph: '龜', price: 140, swatch: '#2a7b76', body: 0x2a7b76, accent: 0x6ab04c, ears: 0xd49b27 },
  { id: 'fox',    name: 'Spirit Fox',   glyph: '狐', price: 180, swatch: '#e85d35', body: 0xe85d35, accent: 0xf6efe2, ears: 0x231d19 },
  { id: 'duck',   name: 'Pond Duck',    glyph: '鴨', price: 120, swatch: '#f6d04d', body: 0xf6d04d, accent: 0xf28c28, ears: 0xe8b830 },
  { id: 'rabbit', name: 'Moon Rabbit',  glyph: '兔', price: 160, swatch: '#f4eef0', body: 0xf4eef0, accent: 0xffffff, ears: 0xf2a7b5 },
  { id: 'frog',   name: 'Lotus Frog',   glyph: '蛙', price: 130, swatch: '#6ab04c', body: 0x6ab04c, accent: 0xe8f5c8, ears: 0x468c5a },
  { id: 'panda',  name: 'Bamboo Panda', glyph: '熊', price: 220, swatch: '#f6efe2', body: 0xf6efe2, accent: 0xffffff, ears: 0x1f1f24 }
];

const SHOP_OUTFITS = [
  { id: 'jade',     name: 'Arcane Amethyst',  price: 0,   swatch: '#6d28d9', cloak: 0x6d28d9, hood: 0x4c1d95, scarf: 0xc084fc },
  { id: 'crimson',  name: 'Imperial Crimson', price: 75,  swatch: '#b52b27', cloak: 0xb52b27, hood: 0x7a1714, scarf: 0xf6c754 },
  { id: 'indigo',   name: 'Night Scholar',    price: 90,  swatch: '#2e3b5e', cloak: 0x2e3b5e, hood: 0x1a243d, scarf: 0x7dd3fc },
  { id: 'gold',     name: 'Golden Sage',      price: 130, swatch: '#d49b27', cloak: 0xd49b27, hood: 0x9c6e14, scarf: 0xf6efe2 },
  { id: 'emerald',  name: 'Jade Mystic',      price: 160, swatch: '#2a7b76', cloak: 0x2a7b76, hood: 0x1d4743, scarf: 0x4fd1c5 },
  { id: 'plum',     name: 'Plum Blossom',     price: 110, swatch: '#d9607e', cloak: 0xd9607e, hood: 0x9c3350, scarf: 0xffe0e8 },
  { id: 'ink',      name: 'Ink Brush',        price: 120, swatch: '#25222a', cloak: 0x25222a, hood: 0x121016, scarf: 0xb52b27 },
  { id: 'snow',     name: 'Winter Crane',     price: 150, swatch: '#e8edf2', cloak: 0xe8edf2, hood: 0xb9c6d3, scarf: 0xc0392b },
  { id: 'sunset',   name: 'Sunset Monk',      price: 180, swatch: '#e8762b', cloak: 0xe8762b, hood: 0xa84a12, scarf: 0xf6d57a }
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
        npcName: 'Tally Keeper', npcHint: "I have 一 sun above me, 二 hands to work with and 三 meals to cook each day.",
        words: [
          makeWord('l1_1', '一', 'One', 'yī', { visualType: 'dots', visualVal: 1 }),
          makeWord('l1_2', '二', 'Two', 'èr', { visualType: 'dots', visualVal: 2 }),
          makeWord('l1_3', '三', 'Three', 'sān', { visualType: 'dots', visualVal: 3 })
        ]
      },
      {
        id: 'p2', title: 'Runes II',
        desc: 'Collect the floating runes.',
        npcName: 'Abacus Elder', npcHint: "A table stands on 四 legs, my hand has 五 fingers, and an insect walks on 六 feet.",
        words: [
          makeWord('l1_4', '四', 'Four', 'sì', { visualType: 'dots', visualVal: 4 }),
          makeWord('l1_5', '五', 'Five', 'wǔ', { visualType: 'dots', visualVal: 5 }),
          makeWord('l1_6', '六', 'Six', 'liù', { visualType: 'dots', visualVal: 6 })
        ]
      },
      {
        id: 'p3', title: 'Runes III',
        desc: 'Collect the floating runes.',
        npcName: 'Bell Ringer', npcHint: "With 七 days in a week, 八 legs on a spider and 九 lives for a cat, I keep busy counting.",
        words: [
          makeWord('l1_7', '七', 'Seven', 'qī', { visualType: 'dots', visualVal: 7 }),
          makeWord('l1_8', '八', 'Eight', 'bā', { visualType: 'dots', visualVal: 8 }),
          makeWord('l1_9', '九', 'Nine', 'jiǔ', { visualType: 'dots', visualVal: 9 })
        ]
      },
      {
        id: 'p4', title: 'Rune IV',
        desc: 'Collect the floating rune.',
        npcName: 'Gate Scribe', npcHint: "Only when all 十 fingers are raised is my count complete.",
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
        npcName: 'Compass Warden', npcHint: "Look 上 to find the sky and 下 to find your shoes, then check 左 and 右 before crossing.",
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
        npcName: 'Wayfinder', npcHint: "The face at the 前 of your head cannot see what hides at your 後 when you walk.",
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
        npcName: 'Astronomer', npcHint: "When the 日 sets behind the hills, the 月 rises to light my way.",
        words: [
          makeWord('l3_1', '日', 'Sun', 'rì', { icon: 'sun' }),
          makeWord('l3_2', '月', 'Moon', 'yuè', { icon: 'moon' })
        ]
      },
      {
        id: 'p2', title: 'Five Elements',
        desc: 'Collect the five elemental runes.',
        npcName: 'Alchemist', npcHint: "My 金 ring slipped off by the 木 table, rolled past the 水 jar and the 火 stove, and stopped in the 土 outside.",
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
        npcName: 'Chronicle Sage', npcHint: "The 甲 student came first, 乙 second, 丙 third and 丁 fourth on my old list.",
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
        npcName: 'Dial Keeper', npcHint: "After the fourth stem, 戊 leads 己 by the hand while 庚 and 辛 follow behind.",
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
        npcName: 'Cycle Elder', npcHint: "When 壬 bows and 癸 has spoken, the ten stems begin again.",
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
        npcName: 'Zodiac Master', npcHint: "The 子 rat wakes at midnight, the 丑 ox chews, the 寅 tiger prowls and the 卯 rabbit greets the dawn.",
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
        npcName: 'Hourglass Keeper', npcHint: "A 辰 dragon flies at breakfast, a 巳 snake basks, a 午 horse gallops at noon and a 未 goat grazes after.",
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
        npcName: 'Night Watchman', npcHint: "The 申 monkey chatters, the 酉 rooster goes to roost, the 戌 dog guards and the 亥 pig snores.",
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
        npcName: 'Sculptor', npcHint: "Every 人 was once 小 before growing 大 enough to reach my shelf.",
        words: [
          makeWord('l5_1', '人', 'Person', 'rén', { icon: 'person' }),
          makeWord('l5_2', '大', 'Big', 'dà', { visualType: 'badge', visualVal: 'BIG', badgeBg: '#b8533b' }),
          makeWord('l5_3', '小', 'Small', 'xiǎo', { visualType: 'badge', visualVal: 'small', badgeBg: '#2a7b76' })
        ]
      },
      {
        id: 'p2', title: 'Human Actions',
        desc: 'Collect the four human-radical runes.',
        npcName: 'Traveler', npcHint: "Please 休 a while, because I 信 that 你 are tired and 他 can take the watch.",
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
        npcName: 'Mask Maker', npcHint: "Open your 眼 to read, lend an 耳 to listen, close your 口 and breathe through your 鼻 slowly.",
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
        npcName: 'Martial Monk', npcHint: "She held her 手 over her 心, bowed her 頭 and tapped one 足 to the drum.",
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
        npcName: 'Farmer', npcHint: "Down the 山 runs a 川 that waters the 田 where our 米 grows.",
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
        npcName: 'Bird Keeper', npcHint: "A 雞 clucks in the yard while a 鴨 paddles and a 鵝 honks at strangers.",
        words: [
          makeWord('l7_5', '雞', 'Chicken', 'jī', { badgeBg: '#c85a3b' }),
          makeWord('l7_6', '鴨', 'Duck', 'yā', { badgeBg: '#2a7b76' }),
          makeWord('l7_7', '鵝', 'Goose', 'é', { badgeBg: '#5c6b7a' })
        ]
      },
      {
        id: 'p3', title: 'Livestock',
        desc: 'Collect the three livestock runes.',
        npcName: 'Herdsman', npcHint: "The muddy 豬 rolled past the patient 牛 and woke a woolly 羊 from its nap.",
        words: [
          makeWord('l7_8', '豬', 'Pig', 'zhū', { badgeBg: '#b85a6a' }),
          makeWord('l7_9', '牛', 'Ox / Cow', 'niú', { badgeBg: '#7a5338' }),
          makeWord('l7_10', '羊', 'Sheep', 'yáng', { badgeBg: '#8c7a5b' })
        ]
      },
      {
        id: 'p4', title: 'Water Creatures',
        desc: 'Collect the three aquatic runes.',
        npcName: 'Fisherman', npcHint: "A 魚 darted away when the 蟹 raised its claws and the 蝦 flicked its tail.",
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
        npcName: 'Sun Priest', npcHint: "We set out 早 on a 晴 day with 明 skies and came home 晚 for supper.",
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
        npcName: 'Timekeeper', npcHint: "Each 朝 I watch the last 星 fade into 朗 light and wonder where the 時 goes.",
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
        npcName: 'Blacksmith', npcHint: "My 鐘 has 銅 hands, an 鐵 frame and a 銀 face that shines.",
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
        npcName: 'Mint Master', npcHint: "I spent a 金 coin of my 錢 on a 針 and a little 鏡 for mending.",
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
        npcName: 'Forester', npcHint: "Cross the 橋 past one tall 樹, through the little 林 and into the deep 森 beyond.",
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
        npcName: 'Carpenter', npcHint: "Put the 桃 on the 桌, pull up your 椅 and mind the splinters in the old 木 seat.",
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
        npcName: 'Navigator', npcHint: "A 泉 feeds the 河, the river fills the 湖, and at last it all reaches the 海 far away.",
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
        npcName: 'Bath Keeper', npcHint: "I love to 泳 where each 浪 is gentle, then warm up with 湯 instead of cold 水 afterwards.",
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
        npcName: 'Lantern Keeper', npcHint: "Light the 燈 and watch the 煙 curl, but let the 炎 never 燒 your sleeve.",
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
        npcName: 'Hearth Chef', npcHint: "Sit by the 火 where it is 暖, and I will 烤 you a bun too 熱 to hold.",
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
        npcName: 'Architect', npcHint: "From the top of the 塔 I see the 城, its long 牆 and the green 地 below.",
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
        npcName: 'Mason', npcHint: "Behind the great 堂, a 塊 of soft 土 tumbled down the 坡 after the rain.",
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
        npcName: 'Quarry Master', npcHint: "A stone 碗 sat on a 磚 beside a big 石 under the 岩 where I rest.",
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
        npcName: 'Stone Scribe', npcHint: "Miners found 礦 near a 破 wall and a 碑 that lay 碎 in the weeds.",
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
        npcName: 'Beast Tamer', npcHint: "My 狗 barks, my 貓 hides, and the old 犬 listens for a 狼 in the night.",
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
        npcName: 'Tracker', npcHint: "The clever 狐 walks 獨, while the 猴 teases a sleepy 獅 for fun.",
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
        npcName: 'Harbor Master', npcHint: "A 鯨 is no 魚 at all, but a 鯊 is one, and so is the 鯉 in my pond.",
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
        npcName: 'Market Cook', npcHint: "Only a 魯 cook would leave 鮮 fish out, so wrap the 鮭 and the 鰻 quickly.",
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
        npcName: 'Naturalist', npcHint: "An 蟻 is a tiny 虫, a 蝶 has painted wings and a 蜂 makes honey.",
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
        npcName: 'Garden Keeper', npcHint: "The 蛙 snapped up a 蚊, then froze when a 蛇 slid by and the 蟬 stopped singing.",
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
        npcName: 'Imperial Healer', npcHint: "The healer listened to my 心, my 肺 and my 肝, then asked after my 脾 and 腎 too.",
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
        npcName: 'Apothecary', npcHint: "Use your 腦, wash your 臉, fill your 胃 with rice and 肉, and rest each weary 腳 tonight.",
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
        npcName: 'Striker', npcHint: "Never 打 a friend; do not 推 or 拉 them, and do not 抓 at their sleeves.",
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
        npcName: 'Seeker', npcHint: "Help me 找 my fan, then 拿 it while I 拍 the dust away and 抱 the cat.",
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
        npcName: 'Courier', npcHint: "We 跑 across the yard, 跳 over puddles, 踢 a ball and 踩 on crunchy leaves.",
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
        npcName: 'Pilgrim', npcHint: "If you 踏 carelessly on this 路 you may 跌, so 蹲 down and tie your laces.",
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
        npcName: 'Botanist', npcHint: "First a 芽 peeps through the 草, then a 葉 unfolds and a 花 opens.",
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
        npcName: 'Herbalist', npcHint: "Over a cup of 茶 by the 蓮 pond, I mixed 藥 while a 荷 floated past.",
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
        npcName: 'Treasurer', npcHint: "A 百 makes a fine crowd, a 千 fills a town, a 萬 fills a city and an 億 fills a nation.",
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
        npcName: 'Mathematician', npcHint: "From 零 coins I saved 半 a sack, then a 雙 of sacks, and dreamed of a 兆 more.",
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
        npcName: 'Oracle Keeper', npcHint: "The slow 龜 carries its house and never hurries.",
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
        npcName: 'Season Sage', npcHint: "Blossoms open in 春, cicadas sing all 夏, leaves fall in 秋 and when 冬 comes, snow settles on the roof.",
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
        npcName: 'Sky Watcher', npcHint: "The 風 pushed a dark 雲 until 雷 boomed and 雨 fell, and later 雪 fell until the 霧 hid the road.",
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
        npcName: 'Calendar Monk', npcHint: "Plant after 立春, sweep graves at 清明, welcome 立夏, enjoy the long day of 夏至 and when 大暑 comes, fan yourself well.",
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
        npcName: 'Solstice Keeper', npcHint: "When 立秋 cools the air, 白露 beads the grass, 秋分 splits the day, 立冬 arrives, 冬至 brings dumplings and 大寒 bites.",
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
        npcName: 'Ink Painter', npcHint: "The 梅 blooms in snow, the 蘭 scents spring, the 竹 bends in summer and the 菊 glows in autumn.",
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
        npcName: 'Silk Dyer', npcHint: "I dipped my brush in 黑 ink on 白 paper, then painted a 紅 lantern, an 橙 fruit and a 黃 bird.",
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
        npcName: 'Glaze Master', npcHint: "Her 紫 sash lay across a 藍 sky-coloured robe, beside a 綠 leaf and a 青 jade cup.",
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
        npcName: 'Clan Elder', npcHint: "My 爸 is a tall 男 who cooks, and my 媽 is a clever 女 who builds.",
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
        npcName: 'Storyteller', npcHint: "Your 兄 taught your 弟 to whistle while your 姐 braided your 妹 a crown.",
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
        npcName: 'Hearth Keeper', npcHint: "The 叔 brought his little 子, and the 姨 brought her 女 to visit.",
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
        npcName: 'Ancestral Guide', npcHint: "Every 婆 tells the best stories while 公 pretends not to listen.",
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
        npcName: 'Phantom Guide', npcHint: "A 鬼 is nothing to fear if your 魂 is calm and your 魄 is strong.",
        words: [
          makeWord('l25_1', '鬼', 'Ghost / Spirit', 'guǐ', { icon: 'ghost', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_2', '魂', 'Soul', 'hún', { badgeBg: '#5b21b6', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_3', '魄', 'Vigor / Spirit', 'pò', { badgeBg: '#4c1d95', radical: '鬼', magic: 'spirit' })
        ]
      },
      {
        id: 'p2', title: 'Mystic Phantoms',
        desc: 'Collect the three phantom runes.',
        npcName: 'Mist Watcher', npcHint: "The 魁 of the troupe wore a 魔 mask with such 魅 that nobody looked away.",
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
    palette: { sky: 0x16384c, fog: 0x16384c, floor: 0x204d63, tile: 0x2d6e87, wall: 0x1b4965, dark: 0x0f2c3f, accent: 0x38bdf8 },
    words: [
      makeWord('hw_1', '淼', 'Vast Waters', 'miǎo', { radical: '水', magic: 'water' }),
      makeWord('hw_2', '沝', 'Twin Streams', 'zhuǐ', { radical: '水', magic: 'water' }),
      makeWord('hw_3', '灥', 'Three Springs', 'xún', { radical: '水', magic: 'water' })
    ]
  },
  fire: {
    id: 'hidden_fire', title: 'Hidden Ember Forge', reqMagic: 'fire', reward: 140,
    palette: { sky: 0x2e130e, fog: 0x2e130e, floor: 0x452018, tile: 0x632b1d, wall: 0x7a2818, dark: 0x3d140c, accent: 0xf97316 },
    words: [
      makeWord('hf_1', '焱', 'Blazing Flames', 'yàn', { radical: '火', magic: 'fire' }),
      makeWord('hf_2', '燚', 'Raging Inferno', 'yì', { radical: '火', magic: 'fire' }),
      makeWord('hf_3', '煢', 'Solitary Ember', 'qióng', { radical: '火', magic: 'fire' })
    ]
  },
  wood: {
    id: 'hidden_wood', title: 'Hidden Jade Grove', reqMagic: 'wood', reward: 130,
    palette: { sky: 0x1a3324, fog: 0x1a3324, floor: 0x294d36, tile: 0x3a6b4b, wall: 0x1e402b, dark: 0x112619, accent: 0x4ade80 },
    words: [
      makeWord('hwd_1', '芔', 'Flourishing Flora', 'huì', { radical: '艹', magic: 'wood' }),
      makeWord('hwd_2', '茻', 'Vast Grasslands', 'mǎng', { radical: '艹', magic: 'wood' }),
      makeWord('hwd_3', '桒', 'Ancient Mulberry', 'sāng', { radical: '木', magic: 'wood' })
    ]
  },
  earth: {
    id: 'hidden_earth', title: 'Hidden Terracotta Vault', reqMagic: 'earth', reward: 150,
    palette: { sky: 0x382817, fog: 0x382817, floor: 0x5c4328, tile: 0x785936, wall: 0x8c6239, dark: 0x47301a, accent: 0xfacc15 },
    words: [
      makeWord('he_1', '垚', 'Towering Peaks', 'yáo', { radical: '土', magic: 'earth' }),
      makeWord('he_2', '磊', 'Pile of Boulders', 'lěi', { radical: '石', magic: 'stone' }),
      makeWord('he_3', '鑫', 'Overflowing Gold', 'xīn', { radical: '金', magic: 'gold' })
    ]
  }
};