/* =========================================================================
   4. SHOP CATALOG (3D PETS & TRAVELER OUTFITS)
   ========================================================================= */
const SHOP_PETS = [
  { id: 'cat',    name: 'Calico Cat',  glyph: '貓', price: 80,  swatch: '#f2b866', body: 0xf2b866, accent: 0xffffff, ears: 0xc86432 },
  { id: 'dog',    name: 'Shiba Pup',   glyph: '狗', price: 100, swatch: '#d98a3b', body: 0xd98a3b, accent: 0xf6efe2, ears: 0x8c4a1c },
  { id: 'turtle', name: 'Jade Turtle', glyph: '龜', price: 140, swatch: '#2a7b76', body: 0x2a7b76, accent: 0x6ab04c, ears: 0xd49b27 },
  { id: 'fox',    name: 'Spirit Fox',  glyph: '狐', price: 180, swatch: '#e85d35', body: 0xe85d35, accent: 0xf6efe2, ears: 0x231d19 }
];

const SHOP_OUTFITS = [
  { id: 'jade',     name: 'Jade Traveler',    price: 0,   swatch: '#2a7b76', cloak: 0x2a7b76, hood: 0x22635f, scarf: 0xf6d57a },
  { id: 'crimson',  name: 'Imperial Crimson', price: 75,  swatch: '#b52b27', cloak: 0xb52b27, hood: 0x7a1714, scarf: 0xf6c754 },
  { id: 'indigo',   name: 'Night Scholar',    price: 90,  swatch: '#2e3b5e', cloak: 0x2e3b5e, hood: 0x1a243d, scarf: 0x7dd3fc },
  { id: 'gold',     name: 'Golden Sage',      price: 130, swatch: '#d49b27', cloak: 0xd49b27, hood: 0x9c6e14, scarf: 0xf6efe2 },
  { id: 'amethyst', name: 'Amethyst Mystic',  price: 160, swatch: '#7c3aed', cloak: 0x6d28d9, hood: 0x4c1d95, scarf: 0xf472b6 }
];

/* =========================================================================
   5. ALL 25 CHINESE HANZI TIERS & PALETTES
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
        id: 'p1', title: 'Console I: 一二三',
        desc: 'Press the three carved rune buttons in ascending order (1 → 2 → 3) to deduce each label.',
        npcName: 'Tally Keeper', npcHint: 'Holds up 1, then 2, then 3 fingers beside the bronze counting console.',
        words: [
          makeWord('l1_1', '一', 'One', 'yī', { visualType: 'dots', visualVal: 1 }),
          makeWord('l1_2', '二', 'Two', 'èr', { visualType: 'dots', visualVal: 2 }),
          makeWord('l1_3', '三', 'Three', 'sān', { visualType: 'dots', visualVal: 3 })
        ]
      },
      {
        id: 'p2', title: 'Console II: 四五六',
        desc: 'Press the rune buttons in ascending order from Four to Six (4 → 5 → 6).',
        npcName: 'Abacus Elder', npcHint: 'Slides 4, 5, then 6 brass beads along the counting rail.',
        words: [
          makeWord('l1_4', '四', 'Four', 'sì', { visualType: 'dots', visualVal: 4 }),
          makeWord('l1_5', '五', 'Five', 'wǔ', { visualType: 'dots', visualVal: 5 }),
          makeWord('l1_6', '六', 'Six', 'liù', { visualType: 'dots', visualVal: 6 })
        ]
      },
      {
        id: 'p3', title: 'Console III: 七八九',
        desc: 'Press the rune buttons in ascending order from Seven to Nine (7 → 8 → 9).',
        npcName: 'Bell Ringer', npcHint: 'Chimes the bronze bell 7, 8, then 9 times.',
        words: [
          makeWord('l1_7', '七', 'Seven', 'qī', { visualType: 'dots', visualVal: 7 }),
          makeWord('l1_8', '八', 'Eight', 'bā', { visualType: 'dots', visualVal: 8 }),
          makeWord('l1_9', '九', 'Nine', 'jiǔ', { visualType: 'dots', visualVal: 9 })
        ]
      },
      {
        id: 'p4', title: 'Console IV: 十',
        desc: 'Complete the decimal foundation by activating the Ten (10) rune.',
        npcName: 'Gate Scribe', npcHint: 'Crosses two sticks to form Ten (十), sealing the First Tier.',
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
        id: 'p1', title: 'Vertical & Lateral: 上下左右',
        desc: 'Calibrate the compass console: Up, Down, Left, Right.',
        npcName: 'Compass Warden', npcHint: 'Points Up to the sky, Down to the tiles, then Left and Right.',
        words: [
          makeWord('l2_1', '上', 'Up', 'shàng', { icon: 'up' }),
          makeWord('l2_2', '下', 'Down', 'xià', { icon: 'down' }),
          makeWord('l2_3', '左', 'Left', 'zuǒ', { icon: 'left' }),
          makeWord('l2_4', '右', 'Right', 'yòu', { icon: 'right' })
        ]
      },
      {
        id: 'p2', title: 'Forward & Back: 前後',
        desc: 'Align the corridor stones: Front and Back.',
        npcName: 'Wayfinder', npcHint: 'Steps forward to show Front (前), then looks behind for Back (後).',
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
        id: 'p1', title: 'Luminaries: 日月',
        desc: 'Balance the celestial dial: Sun and Moon.',
        npcName: 'Astronomer', npcHint: 'Points to the golden Sun (日) and silver crescent Moon (月).',
        words: [
          makeWord('l3_1', '日', 'Sun', 'rì', { icon: 'sun' }),
          makeWord('l3_2', '月', 'Moon', 'yuè', { icon: 'moon' })
        ]
      },
      {
        id: 'p2', title: 'Five Elements: 金木水火土',
        desc: 'Activate the Wuxing altar: Gold/Metal, Wood, Water, Fire, Earth.',
        npcName: 'Alchemist', npcHint: 'Demonstrates Metal, Wood, Water, Fire, and Earth in harmony.',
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
    num: 4, title: 'Heavenly Stems & Branches', subtitle: '甲乙丙丁 • 戊己庚辛 • 壬癸子丑寅卯', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'First Four Stems: 甲乙丙丁',
        desc: 'Press the first four Heavenly Stems in sequence (1st → 4th).',
        npcName: 'Chronicle Sage', npcHint: 'Traces the first four calendar rings: Jia, Yi, Bing, Ding.',
        words: [
          makeWord('l4_1', '甲', '1st Stem (Jia)', 'jiǎ', { visualType: 'badge', visualVal: '1st', badgeBg: '#2e5d4b' }),
          makeWord('l4_2', '乙', '2nd Stem (Yi)', 'yǐ', { visualType: 'badge', visualVal: '2nd', badgeBg: '#3c7a5f' }),
          makeWord('l4_3', '丙', '3rd Stem (Bing)', 'bǐng', { visualType: 'badge', visualVal: '3rd', badgeBg: '#b84632' }),
          makeWord('l4_4', '丁', '4th Stem (Ding)', 'dīng', { visualType: 'badge', visualVal: '4th', badgeBg: '#c85a3b' })
        ]
      },
      {
        id: 'p2', title: 'Next Four Stems: 戊己庚辛',
        desc: 'Continue the celestial cycle (5th → 8th).',
        npcName: 'Dial Keeper', npcHint: 'Turns the brass ring through Wu, Ji, Geng, and Xin.',
        words: [
          makeWord('l4_5', '戊', '5th Stem (Wu)', 'wù', { visualType: 'badge', visualVal: '5th', badgeBg: '#9c6e24' }),
          makeWord('l4_6', '己', '6th Stem (Ji)', 'jǐ', { visualType: 'badge', visualVal: '6th', badgeBg: '#b8861e' }),
          makeWord('l4_7', '庚', '7th Stem (Geng)', 'gēng', { visualType: 'badge', visualVal: '7th', badgeBg: '#5c6b7a' }),
          makeWord('l4_8', '辛', '8th Stem (Xin)', 'xīn', { visualType: 'badge', visualVal: '8th', badgeBg: '#4a5568' })
        ]
      },
      {
        id: 'p3', title: 'Final Six: 壬癸子丑寅卯',
        desc: 'Complete the sequence with the last two Stems and first four Earthly Branches.',
        npcName: 'Zodiac Master', npcHint: 'Recites Ren, Gui, then the branches Zi, Chou, Yin, Mao.',
        words: [
          makeWord('l4_9', '壬', '9th Stem (Ren)', 'rén', { visualType: 'badge', visualVal: '9th', badgeBg: '#2a5c7b' }),
          makeWord('l4_10', '癸', '10th Stem (Gui)', 'guǐ', { visualType: 'badge', visualVal: '10th', badgeBg: '#244b66' }),
          makeWord('l4_11', '子', '1st Branch (Zi)', 'zǐ', { visualType: 'badge', visualVal: 'Rat', badgeBg: '#3b4d73' }),
          makeWord('l4_12', '丑', '2nd Branch (Chou)', 'chǒu', { visualType: 'badge', visualVal: 'Ox', badgeBg: '#5c4d3e' }),
          makeWord('l4_13', '寅', '3rd Branch (Yin)', 'yín', { visualType: 'badge', visualVal: 'Tiger', badgeBg: '#b86b14' }),
          makeWord('l4_14', '卯', '4th Branch (Mao)', 'mǎo', { visualType: 'badge', visualVal: 'Rabbit', badgeBg: '#468c5a' })
        ]
      }
    ]
  },
  {
    num: 5, title: 'Human & Radical (人/亻)', subtitle: '人大小 • 休你他信', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Stature: 人大小',
        desc: 'Decipher Person, Big (arms outstretched), and Small.',
        npcName: 'Sculptor', npcHint: 'Stands tall as Person (人), stretches arms wide for Big (大), then crouches for Small (小).',
        words: [
          makeWord('l5_1', '人', 'Person', 'rén', { icon: 'person' }),
          makeWord('l5_2', '大', 'Big', 'dà', { visualType: 'badge', visualVal: 'BIG', badgeBg: '#b8533b' }),
          makeWord('l5_3', '小', 'Small', 'xiǎo', { visualType: 'badge', visualVal: 'small', badgeBg: '#2a7b76' })
        ]
      },
      {
        id: 'p2', title: 'Human Radical (亻): 休你他信',
        desc: 'Observe how 亻 joins with Tree (Rest), You, He/Him, and Trust (Person + Words).',
        npcName: 'Traveler', npcHint: 'Leans against a tree to Rest (休), points to You (你), Him (他), and pledges Trust (信).',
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
    num: 6, title: 'Body Parts', subtitle: '眼耳口鼻 • 手足頭心', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Senses: 眼耳口鼻',
        desc: 'Decipher Eye, Ear, Mouth, and Nose.',
        npcName: 'Mask Maker', npcHint: 'Points in turn to Eye (眼), Ear (耳), Mouth (口), and Nose (鼻).',
        words: [
          makeWord('l6_1', '眼', 'Eye', 'yǎn', { icon: 'eye' }),
          makeWord('l6_2', '耳', 'Ear', 'ěr', { icon: 'ear' }),
          makeWord('l6_3', '口', 'Mouth', 'kǒu', { icon: 'mouth' }),
          makeWord('l6_4', '鼻', 'Nose', 'bí', { icon: 'nose' })
        ]
      },
      {
        id: 'p2', title: 'Limbs & Core: 手足頭心',
        desc: 'Decipher Hand, Foot, Head, and Heart.',
        npcName: 'Martial Monk', npcHint: 'Raises Hand (手), taps Foot (足), nods Head (頭), and places palm on Heart (心).',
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
    num: 7, title: 'Nature & Creatures', subtitle: '山田米川 • 雞鴨鵝 • 豬牛羊 • 魚蝦蟹', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Land & Harvest: 山田米川',
        desc: 'Decipher Mountain, Field, Rice, and River.',
        npcName: 'Farmer', npcHint: 'Gestures to the Mountain (山), Rice Field (田), Grain (米), and River (川).',
        words: [
          makeWord('l7_1', '山', 'Mountain', 'shān', { icon: 'mountain' }),
          makeWord('l7_2', '田', 'Field', 'tián', { icon: 'field' }),
          makeWord('l7_3', '米', 'Rice', 'mǐ', { badgeBg: '#b8861e' }),
          makeWord('l7_4', '川', 'River', 'chuān', { icon: 'river' })
        ]
      },
      {
        id: 'p2', title: 'Poultry: 雞鴨鵝',
        desc: 'Decipher Chicken, Duck, and Goose.',
        npcName: 'Bird Keeper', npcHint: 'Feeds a Chicken (雞), a Duck (鴨), and a white Goose (鵝).',
        words: [
          makeWord('l7_5', '雞', 'Chicken', 'jī', { badgeBg: '#c85a3b' }),
          makeWord('l7_6', '鴨', 'Duck', 'yā', { badgeBg: '#2a7b76' }),
          makeWord('l7_7', '鵝', 'Goose', 'é', { badgeBg: '#5c6b7a' })
        ]
      },
      {
        id: 'p3', title: 'Livestock: 豬牛羊',
        desc: 'Decipher Pig, Ox/Cow, and Sheep/Goat.',
        npcName: 'Herdsman', npcHint: 'Tends the Pig (豬), Ox (牛), and Sheep (羊) in the pen.',
        words: [
          makeWord('l7_8', '豬', 'Pig', 'zhū', { badgeBg: '#b85a6a' }),
          makeWord('l7_9', '牛', 'Ox / Cow', 'niú', { badgeBg: '#7a5338' }),
          makeWord('l7_10', '羊', 'Sheep', 'yáng', { badgeBg: '#8c7a5b' })
        ]
      },
      {
        id: 'p4', title: 'Water Creatures: 魚蝦蟹',
        desc: 'Decipher Fish, Shrimp, and Crab.',
        npcName: 'Fisherman', npcHint: 'Shows a basket of Fish (魚), Shrimp (蝦), and Crab (蟹).',
        words: [
          makeWord('l7_11', '魚', 'Fish', 'yú', { icon: 'fish' }),
          makeWord('l7_12', '蝦', 'Shrimp', 'xiā', { badgeBg: '#d96b43' }),
          makeWord('l7_13', '蟹', 'Crab', 'xiè', { badgeBg: '#b83b2b' })
        ]
      }
    ]
  },
  {
    num: 8, title: 'Sun & Moon Radicals (日/月)', subtitle: '明晴早晚 • 時星朝朗', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Light & Day: 明晴早晚',
        desc: 'Sun + Moon = Bright (明), Clear Sky, Early, and Late/Evening.',
        npcName: 'Sun Priest', npcHint: 'Joins Sun and Moon to form Bright (明), then points from dawn to dusk.',
        words: [
          makeWord('l8_1', '明', 'Bright', 'míng', { icon: 'sun' }),
          makeWord('l8_2', '晴', 'Sunny / Clear', 'qíng', { badgeBg: '#3a98b9' }),
          makeWord('l8_3', '早', 'Early', 'zǎo', { badgeBg: '#d49b27' }),
          makeWord('l8_4', '晚', 'Late / Night', 'wǎn', { badgeBg: '#2e3b5e' })
        ]
      },
      {
        id: 'p2', title: 'Time & Dawn: 時星朝朗',
        desc: 'Decipher Time, Star, Morning/Dynasty, and Clear/Resonant.',
        npcName: 'Timekeeper', npcHint: 'Reads the sundial for Time (時), Star (星), Morning (朝), and Clear (朗).',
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
    num: 9, title: 'Gold Radical (釒)', subtitle: '銀銅鐵鐘 • 鏡針錢金', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Metals: 銀銅鐵鐘',
        desc: 'Decipher Silver, Bronze/Copper, Iron, and Bell.',
        npcName: 'Blacksmith', npcHint: 'Strikes ingots of Silver (銀), Copper (銅), Iron (鐵), and a Bell (鐘).',
        words: [
          makeWord('l9_1', '銀', 'Silver', 'yín', { badgeBg: '#7a8a99' }),
          makeWord('l9_2', '銅', 'Copper / Bronze', 'tóng', { badgeBg: '#b86b35' }),
          makeWord('l9_3', '鐵', 'Iron', 'tiě', { badgeBg: '#4a4a4f' }),
          makeWord('l9_4', '鐘', 'Bell / Clock', 'zhōng', { icon: 'gold' })
        ]
      },
      {
        id: 'p2', title: 'Crafted Metal: 鏡針錢金',
        desc: 'Decipher Mirror, Needle, Money/Coin, and Gold.',
        npcName: 'Mint Master', npcHint: 'Polishes a bronze Mirror (鏡), Needle (針), Coins (錢), and Gold (金).',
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
    num: 10, title: 'Wood Radical (木)', subtitle: '林森樹橋 • 桌椅桃木', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Forests: 林森樹橋',
        desc: 'Two woods = Woods (林), Three woods = Forest (森), Tree, and Bridge.',
        npcName: 'Forester', npcHint: 'Points from Woods (林) to deep Forest (森), a tall Tree (樹), and Bridge (橋).',
        words: [
          makeWord('l10_1', '林', 'Woods', 'lín', { icon: 'wood' }),
          makeWord('l10_2', '森', 'Dense Forest', 'sēn', { badgeBg: '#2e6b40' }),
          makeWord('l10_3', '樹', 'Tree', 'shù', { badgeBg: '#468c5a' }),
          makeWord('l10_4', '橋', 'Bridge', 'qiáo', { badgeBg: '#8f5b38' })
        ]
      },
      {
        id: 'p2', title: 'Timber: 桌椅桃木',
        desc: 'Decipher Table, Chair, Peach, and Wood.',
        npcName: 'Carpenter', npcHint: 'Carves a Table (桌) and Chair (椅) beneath a Peach (桃) tree.',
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
    num: 11, title: 'Water Radical (氵)', subtitle: '河海湖泉 • 浪泳湯水', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Waters: 河海湖泉',
        desc: 'Decipher River, Sea, Lake, and Spring.',
        npcName: 'Navigator', npcHint: 'Maps the River (河), Sea (海), Lake (湖), and mountain Spring (泉).',
        words: [
          makeWord('l11_1', '河', 'River', 'hé', { icon: 'river' }),
          makeWord('l11_2', '海', 'Sea / Ocean', 'hǎi', { badgeBg: '#1f5c8c' }),
          makeWord('l11_3', '湖', 'Lake', 'hú', { badgeBg: '#2a7b76' }),
          makeWord('l11_4', '泉', 'Spring', 'quán', { icon: 'water' })
        ]
      },
      {
        id: 'p2', title: 'Flow: 浪泳湯水',
        desc: 'Decipher Wave, Swim, Soup/Hot Water, and Water.',
        npcName: 'Bath Keeper', npcHint: 'Points to the crashing Wave (浪), Swim (泳), warm Soup (湯), and Water (水).',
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
    num: 12, title: 'Fire Radical (火/灬)', subtitle: '炎燈燒煙 • 烤暖熱火', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Flames: 炎燈燒煙',
        desc: 'Double Fire = Blaze (炎), Lamp, Burn, and Smoke.',
        npcName: 'Lantern Keeper', npcHint: 'Lights a Lamp (燈) from the Blaze (炎) as Smoke (煙) rises.',
        words: [
          makeWord('l12_1', '炎', 'Blaze / Hot', 'yán', { icon: 'fire' }),
          makeWord('l12_2', '燈', 'Lamp / Lantern', 'dēng', { badgeBg: '#d49b27' }),
          makeWord('l12_3', '燒', 'Burn', 'shāo', { badgeBg: '#c84b31' }),
          makeWord('l12_4', '煙', 'Smoke', 'yān', { badgeBg: '#5c5c66' })
        ]
      },
      {
        id: 'p2', title: 'Heat: 烤暖熱火',
        desc: 'Decipher Roast, Warm, Hot (four-dot fire 灬), and Fire.',
        npcName: 'Hearth Chef', npcHint: 'Roasts (烤) food by the Warm (暖) and Hot (熱) Fire (火).',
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
    num: 13, title: 'Earth Radical (土)', subtitle: '地城牆塔 • 塊坡堂土', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Fortress: 地城牆塔',
        desc: 'Decipher Ground, City/Castle, Wall, and Tower/Pagoda.',
        npcName: 'Architect', npcHint: 'Gestures to the Ground (地), City (城), Wall (牆), and Pagoda Tower (塔).',
        words: [
          makeWord('l13_1', '地', 'Ground / Earth', 'dì', { icon: 'earth' }),
          makeWord('l13_2', '城', 'City / Fortress', 'chéng', { badgeBg: '#7a5338' }),
          makeWord('l13_3', '牆', 'Wall', 'qiáng', { badgeBg: '#8c6b4a' }),
          makeWord('l13_4', '塔', 'Tower / Pagoda', 'tǎ', { badgeBg: '#b8533b' })
        ]
      },
      {
        id: 'p2', title: 'Terrain: 塊坡堂土',
        desc: 'Decipher Chunk/Piece, Slope, Hall, and Soil/Earth.',
        npcName: 'Mason', npcHint: 'Shapes a clay Chunk (塊) on the Slope (坡) beside the Hall (堂).',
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
    num: 14, title: 'Rock Radical (石)', subtitle: '石岩磚碗 • 破碎碑礦', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Stonecraft: 石岩磚碗',
        desc: 'Decipher Rock, Cliff/Crag, Brick, and Bowl.',
        npcName: 'Quarry Master', npcHint: 'Chisels Rock (石) from the Cliff (岩) into Brick (磚) and Bowl (碗).',
        words: [
          makeWord('l14_1', '石', 'Rock / Stone', 'shí', { icon: 'rock' }),
          makeWord('l14_2', '岩', 'Cliff / Rock', 'yán', { badgeBg: '#6b655e' }),
          makeWord('l14_3', '磚', 'Brick', 'zhuān', { badgeBg: '#a8533b' }),
          makeWord('l14_4', '碗', 'Bowl', 'wǎn', { badgeBg: '#3a7a8c' })
        ]
      },
      {
        id: 'p2', title: 'Carvings: 破碎碑礦',
        desc: 'Decipher Broken, Shattered, Stele/Monument, and Ore/Mine.',
        npcName: 'Stone Scribe', npcHint: 'Points to a Broken (破) shard, Shattered (碎) pebbles, Stele (碑), and Ore (礦).',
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
    num: 15, title: 'Beast Radical (犬/犭)', subtitle: '犬狗貓狼 • 狐猴獅獨', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Companions & Wild: 犬狗貓狼',
        desc: 'Decipher Hound, Dog, Cat, and Wolf.',
        npcName: 'Beast Tamer', npcHint: 'Introduces the Hound (犬), Dog (狗), Cat (貓), and wild Wolf (狼).',
        words: [
          makeWord('l15_1', '犬', 'Hound', 'quǎn', { badgeBg: '#7a5338' }),
          makeWord('l15_2', '狗', 'Dog', 'gǒu', { badgeBg: '#9c6e44' }),
          makeWord('l15_3', '貓', 'Cat', 'māo', { badgeBg: '#d49b27' }),
          makeWord('l15_4', '狼', 'Wolf', 'láng', { badgeBg: '#4a5568' })
        ]
      },
      {
        id: 'p2', title: 'Creatures: 狐猴獅獨',
        desc: 'Decipher Fox, Monkey, Lion, and Alone/Solitary.',
        npcName: 'Tracker', npcHint: 'Tracks the Fox (狐), Monkey (猴), Lion (獅), and a Lone (獨) wanderer.',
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
    num: 16, title: 'Fish Radical (魚)', subtitle: '魚鯨鯊鯉 • 鮭鰻鮮魯', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Sea & River: 魚鯨鯊鯉',
        desc: 'Decipher Fish, Whale, Shark, and Carp.',
        npcName: 'Harbor Master', npcHint: 'Points to carvings of Fish (魚), Whale (鯨), Shark (鯊), and Carp (鯉).',
        words: [
          makeWord('l16_1', '魚', 'Fish', 'yú', { icon: 'fish' }),
          makeWord('l16_2', '鯨', 'Whale', 'jīng', { badgeBg: '#1f4a7a' }),
          makeWord('l16_3', '鯊', 'Shark', 'shā', { badgeBg: '#4a5c6b' }),
          makeWord('l16_4', '鯉', 'Carp', 'lǐ', { badgeBg: '#c85a3b' })
        ]
      },
      {
        id: 'p2', title: 'Catch & Fresh: 鮭鰻鮮魯',
        desc: 'Decipher Salmon, Eel, Fresh (Fish + Sheep), and Lu/Honest.',
        npcName: 'Market Cook', npcHint: 'Prepares Salmon (鮭), Eel (鰻), and Fresh (鮮) catch.',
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
    num: 17, title: 'Bug Radical (虫)', subtitle: '虫蜂蝶蟻 • 蚊蛇蛙蟬', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Insects: 虫蜂蝶蟻',
        desc: 'Decipher Bug/Insect, Bee, Butterfly, and Ant.',
        npcName: 'Naturalist', npcHint: 'Studies a Bug (虫), Bee (蜂), Butterfly (蝶), and Ant (蟻).',
        words: [
          makeWord('l17_1', '虫', 'Bug / Insect', 'chóng', { icon: 'bug' }),
          makeWord('l17_2', '蜂', 'Bee', 'fēng', { badgeBg: '#d49b27' }),
          makeWord('l17_3', '蝶', 'Butterfly', 'dié', { badgeBg: '#8b5cf6' }),
          makeWord('l17_4', '蟻', 'Ant', 'yǐ', { badgeBg: '#4a392e' })
        ]
      },
      {
        id: 'p2', title: 'Critters: 蚊蛇蛙蟬',
        desc: 'Decipher Mosquito, Snake, Frog, and Cicada.',
        npcName: 'Garden Keeper', npcHint: 'Listens to the Frog (蛙) and Cicada (蟬) while spotting a Snake (蛇).',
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
    num: 18, title: 'Heart & Meat Radical (心/月)', subtitle: '心肝脾肺腎 • 肉胃腦臉腳', palette: PALETTES[0],
    parts: [
      {
        id: 'p1', title: 'Five Organs: 心肝脾肺腎',
        desc: 'Master the Five Zang organs combining Heart (心) with the flesh radical (月/肉): Heart, Liver, Spleen, Lung, and Kidney.',
        npcName: 'Imperial Healer', npcHint: 'Unrolls a meridian chart of Heart (心), Liver (肝), Spleen (脾), Lung (肺), and Kidney (腎).',
        words: [
          makeWord('l18_0', '心', 'Heart', 'xīn', { icon: 'heart' }),
          makeWord('l18_2', '肝', 'Liver', 'gān', { badgeBg: '#8c3b27' }),
          makeWord('l18_9', '脾', 'Spleen', 'pí', { badgeBg: '#b8861e' }),
          makeWord('l18_3', '肺', 'Lung', 'fèi', { badgeBg: '#b85a5a' }),
          makeWord('l18_10', '腎', 'Kidney', 'shèn', { badgeBg: '#2e3b5e' })
        ]
      },
      {
        id: 'p2', title: 'Flesh & Body: 肉胃腦臉腳',
        desc: 'Decipher Meat/Flesh, Stomach, Brain, Face, and Foot/Leg.',
        npcName: 'Apothecary', npcHint: 'Gestures to the flesh radical (月) across Meat, Stomach, Brain, Face, and Foot.',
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
    num: 19, title: 'Hundreds & Thousands', subtitle: '百千萬億 • 零半雙兆', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Grand Scale: 百千萬億',
        desc: 'Press the magnitude runes in ascending order: 100 → 1,000 → 10,000 → 100,000,000.',
        npcName: 'Treasurer', npcHint: 'Counts brass ledgers from Hundred (百) to Hundred Million (億).',
        words: [
          makeWord('l19_1', '百', 'Hundred', 'bǎi', { visualType: 'badge', visualVal: '100', badgeBg: '#2a7b76' }),
          makeWord('l19_2', '千', 'Thousand', 'qiān', { visualType: 'badge', visualVal: '1,000', badgeBg: '#2b4c7e' }),
          makeWord('l19_3', '萬', 'Ten Thousand', 'wàn', { visualType: 'badge', visualVal: '10,000', badgeBg: '#b86b14' }),
          makeWord('l19_4', '億', '100 Million', 'yì', { visualType: 'badge', visualVal: '10^8', badgeBg: '#b83b2b' })
        ]
      },
      {
        id: 'p2', title: 'Measures: 零半雙兆',
        desc: 'Decipher Zero, Half, Pair/Double, and Trillion.',
        npcName: 'Mathematician', npcHint: 'Draws Zero (零), splits a tile in Half (半), shows a Pair (雙), and Trillion (兆).',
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
    num: 20, title: 'Oracle Turtle Summit', subtitle: '龜', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Sacred Shell: 龜',
        desc: 'Activate the ancient Oracle Turtle rune (龜) before the giant jade statue.',
        npcName: 'Oracle Keeper', npcHint: 'Bows before the jade Turtle (龜) whose shell bore the earliest Chinese script.',
        words: [
          makeWord('l20_1', '龜', 'Turtle', 'guī', { icon: 'turtle' })
        ]
      }
    ]
  },
  {
    num: 21, title: 'Seasons, Weather & 24 Solar Terms', subtitle: '春夏秋冬 • 風雨雲雪雷霧 • 二十四節氣', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Four Seasons: 春夏秋冬',
        desc: 'Press the Four Seasons in chronological order: Spring → Summer → Autumn → Winter.',
        npcName: 'Season Sage', npcHint: 'Turns the seasonal wheel from Spring (春) through Winter (冬).',
        words: [
          makeWord('l21_1', '春', 'Spring', 'chūn', { visualType: 'badge', visualVal: 'Spring', badgeBg: '#468c5a' }),
          makeWord('l21_2', '夏', 'Summer', 'xià', { visualType: 'badge', visualVal: 'Summer', badgeBg: '#d95b38' }),
          makeWord('l21_3', '秋', 'Autumn', 'qiū', { visualType: 'badge', visualVal: 'Autumn', badgeBg: '#c88a24' }),
          makeWord('l21_4', '冬', 'Winter', 'dōng', { visualType: 'badge', visualVal: 'Winter', badgeBg: '#2e5d8c' })
        ]
      },
      {
        id: 'p2', title: 'Weather Console: 風雨雲雪雷霧',
        desc: 'Decipher Wind, Rain, Cloud, Snow, Thunder, and Fog.',
        npcName: 'Sky Watcher', npcHint: 'Points to six weather banners: Wind, Rain, Cloud, Snow, Thunder, and Fog.',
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
        id: 'p3', title: '24 Solar Terms I (Spring–Summer)',
        desc: 'Align key Spring & Summer solar terms in order: 立春 → 清明 → 立夏 → 夏至 → 大暑.',
        npcName: 'Calendar Monk', npcHint: 'Traces the first half of the 24 Solar Terms (二十四節氣).',
        words: [
          makeWord('l21_11', '立春', 'Start of Spring', 'lìchūn', { visualType: 'badge', visualVal: '1/24', badgeBg: '#468c5a' }),
          makeWord('l21_12', '清明', 'Pure Brightness', 'qīngmíng', { visualType: 'badge', visualVal: '5/24', badgeBg: '#2a7b76' }),
          makeWord('l21_13', '立夏', 'Start of Summer', 'lìxià', { visualType: 'badge', visualVal: '7/24', badgeBg: '#c87a24' }),
          makeWord('l21_14', '夏至', 'Summer Solstice', 'xiàzhì', { visualType: 'badge', visualVal: '10/24', badgeBg: '#d95b38' }),
          makeWord('l21_15', '大暑', 'Major Heat', 'dàshǔ', { visualType: 'badge', visualVal: '12/24', badgeBg: '#b83b2b' })
        ]
      },
      {
        id: 'p4', title: '24 Solar Terms II (Autumn–Winter)',
        desc: 'Complete the solar year: 立秋 → 白露 → 秋分 → 立冬 → 冬至 → 大寒.',
        npcName: 'Solstice Keeper', npcHint: 'Completes the 24 Solar Terms from Start of Autumn to Major Cold.',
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
    num: 22, title: 'Four Gentlemen (四君子)', subtitle: '梅蘭竹菊', palette: PALETTES[1],
    parts: [
      {
        id: 'p1', title: 'Botanical Console: 梅蘭竹菊',
        desc: 'Decipher the Four Noble Plants of Chinese ink painting: Plum Blossom, Orchid, Bamboo, and Chrysanthemum.',
        npcName: 'Ink Painter', npcHint: 'Unfurls four scrolls of Plum Blossom (梅), Orchid (蘭), Bamboo (竹), and Chrysanthemum (菊).',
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
    num: 23, title: 'Nine Colors (九色)', subtitle: '黑白紅橙黃綠青藍紫', palette: PALETTES[2],
    parts: [
      {
        id: 'p1', title: 'Ink & Warmth: 黑白紅橙黃',
        desc: 'Mix pigments on the dye console: Black, White, Red, Orange, and Yellow.',
        npcName: 'Silk Dyer', npcHint: 'Holds up dyed silk banners of Black (黑), White (白), Red (紅), Orange (橙), and Yellow (黃).',
        words: [
          makeWord('l23_1', '黑', 'Black', 'hēi', { icon: 'swatch', swatchHex: '#1f1f24', radical: '黑', magic: 'fire' }),
          makeWord('l23_2', '白', 'White', 'bái', { icon: 'swatch', swatchHex: '#f5f2eb', radical: '白', magic: 'sky' }),
          makeWord('l23_3', '紅', 'Red', 'hóng', { icon: 'swatch', swatchHex: '#c83b2b', radical: '糸', magic: 'fire' }),
          makeWord('l23_4', '橙', 'Orange', 'chéng', { icon: 'swatch', swatchHex: '#e07a24', radical: '木', magic: 'wood' }),
          makeWord('l23_5', '黃', 'Yellow', 'huáng', { icon: 'swatch', swatchHex: '#e8b923', radical: '黃', magic: 'earth' })
        ]
      },
      {
        id: 'p2', title: 'Jade & Sky: 綠青藍紫',
        desc: 'Complete the spectrum: Green, Cyan/Teal, Blue, and Purple.',
        npcName: 'Glaze Master', npcHint: 'Reveals porcelain bowls glazed in Green (綠), Cyan (青), Blue (藍), and Purple (紫).',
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
    num: 24, title: 'Family & Kinship (親屬)', subtitle: '男女爸媽兄弟姐妹子女叔姨婆公', palette: PALETTES[3],
    parts: [
      {
        id: 'p1', title: 'Parents: 男女爸媽',
        desc: 'Decipher Man (男), Woman (女), Father/Dad (爸), and Mother/Mom (媽).',
        npcName: 'Clan Elder', npcHint: 'Points to the ancestral tablet of Man, Woman, Father, and Mother.',
        words: [
          makeWord('l24_1', '男', 'Man / Male', 'nán', { icon: 'male', radical: '田', magic: 'person' }),
          makeWord('l24_2', '女', 'Woman / Female', 'nǚ', { icon: 'female', radical: '女', magic: 'person' }),
          makeWord('l24_3', '爸', 'Dad / Father', 'bà', { badgeBg: '#2e3b5e', radical: '父', magic: 'person' }),
          makeWord('l24_4', '媽', 'Mom / Mother', 'mā', { badgeBg: '#b8533b', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p2', title: 'Siblings: 兄弟姐妹',
        desc: 'Decipher Older Brother (兄), Younger Brother (弟), Older Sister (姐), and Younger Sister (妹).',
        npcName: 'Storyteller', npcHint: 'Gestures to four sibling portraits arranged from eldest to youngest.',
        words: [
          makeWord('l24_5', '兄', 'Older Brother', 'xiōng', { badgeBg: '#2e5d8c', radical: '儿', magic: 'person' }),
          makeWord('l24_6', '弟', 'Younger Brother', 'dì', { badgeBg: '#3a7a9e', radical: '弓', magic: 'person' }),
          makeWord('l24_7', '姐', 'Older Sister', 'jiě', { badgeBg: '#b84a62', radical: '女', magic: 'person' }),
          makeWord('l24_8', '妹', 'Younger Sister', 'mèi', { badgeBg: '#c86b7e', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p3', title: 'Children & Aunts/Uncles: 子女叔姨',
        desc: 'Decipher Son/Child (子), Daughter (女), Uncle (叔), and Aunt (姨).',
        npcName: 'Hearth Keeper', npcHint: 'Introduces Son, Daughter, Uncle, and Aunt gathered in the hall.',
        words: [
          makeWord('l24_9', '子', 'Son / Child', 'zǐ', { badgeBg: '#266b64', radical: '子', magic: 'person' }),
          makeWord('l24_10', '女', 'Daughter', 'nǚ', { icon: 'female', radical: '女', magic: 'person' }),
          makeWord('l24_11', '叔', 'Uncle', 'shū', { badgeBg: '#5c4d3e', radical: '又', magic: 'person' }),
          makeWord('l24_12', '姨', 'Aunt', 'yí', { badgeBg: '#8c4b6e', radical: '女', magic: 'person' })
        ]
      },
      {
        id: 'p4', title: 'Grandparents: 婆公',
        desc: 'Honor Grandmother (婆) and Grandfather (公) at the family hearth.',
        npcName: 'Ancestral Guide', npcHint: 'Bows respectfully toward the seats of Grandmother (婆) and Grandfather (公).',
        words: [
          makeWord('l24_13', '婆', 'Grandmother', 'pó', { badgeBg: '#9c4b5a', radical: '女', magic: 'person' }),
          makeWord('l24_14', '公', 'Grandfather', 'gōng', { badgeBg: '#7a5a32', radical: '八', magic: 'person' })
        ]
      }
    ]
  },
  {
    num: 25, title: 'Ghost & Spirit Realm (鬼)', subtitle: '鬼魂魄 • 魔魅魁', palette: PALETTES[4], spiritLevel: true,
    parts: [
      {
        id: 'p1', title: 'Unseen Spirits: 鬼魂魄',
        desc: 'Inspect the spirit console to discover 鬼, then equip 鬼 to see the unseen guardians of this tier.',
        npcName: 'Phantom Guide', npcHint: 'Emerges from the mist only when 鬼 is active, gesturing to Ghost (鬼), Soul (魂), and Spirit (魄).',
        words: [
          makeWord('l25_1', '鬼', 'Ghost / Spirit', 'guǐ', { icon: 'ghost', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_2', '魂', 'Soul', 'hún', { badgeBg: '#5b21b6', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_3', '魄', 'Vigor / Spirit', 'pò', { badgeBg: '#4c1d95', radical: '鬼', magic: 'spirit' })
        ]
      },
      {
        id: 'p2', title: 'Mystic Phantoms: 魔魅魁',
        desc: 'Decipher Demon/Magic (魔), Charm/Enchant (魅), and Chief/Leader (魁).',
        npcName: 'Mist Watcher', npcHint: 'Whispers through the spirit veil of Magic (魔), Enchantment (魅), and Chief (魁).',
        words: [
          makeWord('l25_4', '魔', 'Demon / Magic', 'mó', { badgeBg: '#6d28d9', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_5', '魅', 'Charm / Enchant', 'mèi', { badgeBg: '#7c3aed', radical: '鬼', magic: 'spirit' }),
          makeWord('l25_6', '魁', 'Chief / Leader', 'kuí', { badgeBg: '#3b0764', radical: '鬼', magic: 'spirit' })
        ]
      }
    ]
  }
];