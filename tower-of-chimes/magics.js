/* =========================================================================
   3. RADICAL MAGIC SYSTEM (12 Magics + No Earth Default for Numbers/Stems)
   ========================================================================= */
const RADICAL_MAGICS = {
  gold:   { id: 'gold',   radical: '金/釒',    char: '金', color: '#e6b32e', glow: 'rgba(230,179,46,0.9)',   hex: 0xf6c754 },
  wood:   { id: 'wood',   radical: '木/艸/竹', char: '木', color: '#468c5a', glow: 'rgba(70,140,90,0.75)',   hex: 0x468c5a },
  water:  { id: 'water',  radical: '水/氵/魚', char: '水', color: '#3a98b9', glow: 'rgba(58,152,185,0.85)',  hex: 0x3a98b9 },
  fire:   { id: 'fire',   radical: '火/灬',    char: '火', color: '#d95b38', glow: 'rgba(217,91,56,0.85)',   hex: 0xd95b38 },
  earth:  { id: 'earth',  radical: '土/山/田', char: '土', color: '#b8861e', glow: 'rgba(184,134,30,0.8)',   hex: 0xd49b27 },
  sky:    { id: 'sky',    radical: '日/月',    char: '日', color: '#d49b27', glow: 'rgba(246,213,122,0.8)',  hex: 0xf6d57a },
  stone:  { id: 'stone',  radical: '石',       char: '石', color: '#8c857b', glow: 'rgba(168,162,158,0.85)', hex: 0xa8a29e },
  wind:   { id: 'wind',   radical: '風/鳥/虫', char: '風', color: '#38bdf8', glow: 'rgba(56,189,248,0.85)',  hex: 0x38bdf8 },
  rain:   { id: 'rain',   radical: '雨/冫',    char: '雨', color: '#60a5fa', glow: 'rgba(96,165,250,0.85)',  hex: 0x60a5fa },
  heart:  { id: 'heart',  radical: '心/月/肉', char: '心', color: '#e11d48', glow: 'rgba(225,29,72,0.85)',   hex: 0xf43f5e },
  person: { id: 'person', radical: '人/亻/女', char: '人', color: '#f59e0b', glow: 'rgba(245,158,11,0.85)',  hex: 0xfbbf24 },
  spirit: { id: 'spirit', radical: '鬼',       char: '鬼', color: '#8b5cf6', glow: 'rgba(139,92,246,0.85)',  hex: 0xa78bfa }
};

const NO_MAGIC = {
  id: null,
  radical: '',
  char: '文',
  color: '#8f7f6d',
  glow: 'rgba(143,127,109,0.4)',
  hex: 0x8f7f6d
};

const EXPLICIT_RADICALS = {
  '水':'水','河':'氵','海':'氵','湖':'氵','泉':'水','浪':'氵','泳':'氵','湯':'氵','川':'川','魚':'魚','鯨':'魚','鯊':'魚','鯉':'魚','鮭':'魚','鰻':'魚','鮮':'魚','魯':'魚',
  '雨':'雨','雪':'雨','霧':'雨','雲':'雨','雷':'雨','白露':'雨','大寒':'冫','清明':'氵','冬':'冫','立冬':'冫','冬至':'冫',
  '風':'風','雞':'隹','鴨':'鳥','鵝':'鳥','蝦':'虫','蟹':'虫','虫':'虫','蜂':'虫','蝶':'虫','蟻':'虫','蚊':'虫','蛇':'虫','蛙':'虫','蟬':'虫',
  '火':'火','炎':'火','燈':'火','燒':'火','煙':'火','烤':'火','暖':'日','熱':'灬','黑':'黑','紅':'糸','紫':'糸','夏':'夊','立夏':'夊','夏至':'夊','大暑':'日',
  '木':'木','林':'木','森':'木','樹':'木','橋':'木','桌':'木','椅':'木','桃':'木','梅':'木','蘭':'艸','竹':'竹','菊':'艸','米':'米','綠':'糸','藍':'艸','橙':'木','春':'日','立春':'立','秋':'禾','立秋':'禾','秋分':'禾',
  '花':'艹','草':'艹','芽':'艹','葉':'艹','茶':'艹','藥':'艹','蓮':'艹','荷':'艹',
  '手':'手','打':'扌','推':'扌','拉':'扌','抓':'扌','拍':'扌','抱':'扌','找':'扌','拿':'手',
  '足':'足','跑':'⻊','跳':'⻊','踢':'⻊','踩':'⻊','踏':'⻊','路':'⻊','跌':'⻊','蹲':'⻊',
  '日':'日','月':'月','明':'日','晴':'日','早':'日','晚':'日','時':'日','星':'日','朝':'月','朗':'月','白':'白','青':'青','上':'一','下':'一','左':'工','右':'口','前':'刀','後':'彳',
  '金':'金','銀':'釒','銅':'釒','鐵':'釒','鐘':'釒','鏡':'釒','針':'釒','錢':'釒',
  '石':'石','岩':'山','磚':'石','碗':'石','破':'石','碎':'石','碑':'石','礦':'石',
  '土':'土','地':'土','城':'土','牆':'土','塔':'土','塊':'土','坡':'土','堂':'土','山':'山','田':'田','龜':'龜','黃':'黃',
  '心':'心','肉':'肉','肝':'月','脾':'月','肺':'月','腎':'月','胃':'月','腦':'月','臉':'月','腳':'月',
  '鬼':'鬼','魂':'鬼','魄':'鬼','魔':'鬼','魅':'鬼','魁':'鬼',
  '人':'人','大':'大','小':'小','休':'亻','你':'亻','他':'亻','信':'亻','男':'田','女':'女','爸':'父','媽':'女','兄':'儿','弟':'弓','姐':'女','妹':'女','子':'子','叔':'又','姨':'女','婆':'女','公':'八',
  '犬':'犬','狗':'犭','貓':'犭','狼':'犭','狐':'犭','猴':'犭','獅':'犭','獨':'犭'
};

const SPIRIT_SET = new Set(['鬼','魂','魄','魔','魅','魁']);
const GOLD_SET   = new Set(['金','銀','銅','鐵','鐘','鏡','針','錢']);
const STONE_SET  = new Set(['石','岩','磚','碗','破','碎','碑','礦']);
const RAIN_SET   = new Set(['雨','雪','霧','雲','雷','白露','大寒','清明','冬','立冬','冬至']);
const WIND_SET   = new Set(['風','雞','鴨','鵝','蝦','蟹','虫','蜂','蝶','蟻','蚊','蛇','蛙','蟬']);
const HEART_SET  = new Set(['心','肉','肝','脾','肺','腎','胃','腦','臉','腳']);
const PERSON_SET = new Set(['人','大','小','休','你','他','信','男','女','爸','媽','兄','弟','姐','妹','子','叔','姨','婆','公']);
const WATER_SET  = new Set(['水','河','海','湖','泉','浪','泳','湯','川','魚','鯨','鯊','鯉','鮭','鰻','鮮','魯']);
const FIRE_SET   = new Set(['火','炎','燈','燒','煙','烤','暖','熱','黑','紅','紫','夏','立夏','夏至','大暑']);
const WOOD_SET   = new Set(['木','林','森','樹','橋','桌','椅','桃','梅','蘭','竹','菊','米','綠','藍','橙','春','立春','秋','立秋','秋分','花','草','芽','葉','茶','藥','蓮','荷']);
const SKY_SET    = new Set(['日','月','明','晴','早','晚','時','星','朝','朗','白','青','上','下','左','右','前','後']);
const EARTH_SET  = new Set(['土','地','城','牆','塔','塊','坡','堂','山','田','龜','黃']);

function getWordMagic(word) {
  const g = word.glyph;
  let magicId = word.magic || null;
  if (!magicId || !RADICAL_MAGICS[magicId]) {
    if (SPIRIT_SET.has(g)) magicId = 'spirit';
    else if (GOLD_SET.has(g)) magicId = 'gold';
    else if (STONE_SET.has(g)) magicId = 'stone';
    else if (RAIN_SET.has(g)) magicId = 'rain';
    else if (WIND_SET.has(g)) magicId = 'wind';
    else if (HEART_SET.has(g)) magicId = 'heart';
    else if (PERSON_SET.has(g)) magicId = 'person';
    else if (WATER_SET.has(g)) magicId = 'water';
    else if (FIRE_SET.has(g)) magicId = 'fire';
    else if (WOOD_SET.has(g)) magicId = 'wood';
    else if (SKY_SET.has(g)) magicId = 'sky';
    else if (EARTH_SET.has(g)) magicId = 'earth';
    else magicId = null;
  }
  const m = magicId ? RADICAL_MAGICS[magicId] : NO_MAGIC;
  const rad = word.radical || EXPLICIT_RADICALS[g] || g;
  return { ...m, glyphRadical: rad };
}