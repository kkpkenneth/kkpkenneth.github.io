/********************************************************************
 * doctor.js
 * South Asia Region Gimmick (INDIA): 4x4 Taj Mahal Monument &
 * Doctor Anatomy Clinic — 5-Tier + Bonus Drag-and-Drop Puzzles
 * (Kids -> Body Systems -> Cells & Tissues -> Pro Bones/Muscles ->
 *  Chief Surgeon 3-Layer Capstone + Chakras, Senses & Vet Clinic)
 * Pulls all 16x16 sprites directly from visuals-body.js (243 entries)
 ********************************************************************/

const TAJ_MAHAL_PLACEMENT = {
  mapId: 'INDIA',
  x: 12,
  y: 2,
  w: 4,
  h: 4,
  doorX: 13,
  doorW: 2,
  doorY: 6
};

function isTajMahalMap() {
  return typeof state !== 'undefined' && state && String(state.currentMapId || '').toUpperCase() === 'INDIA';
}

function isTajMahalBlockedTile(col, row) {
  if (!isTajMahalMap()) return false;
  const p = TAJ_MAHAL_PLACEMENT;
  return col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h;
}

function isTajMahalEntranceTile(col, row) {
  if (!isTajMahalMap()) return false;
  const p = TAJ_MAHAL_PLACEMENT;
  return row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW;
}

let _tajMahalWasOnMat = false;

function drawTajMahalOnCanvas(ctx, animTick) {
  if (!isTajMahalMap()) return;
  const p = TAJ_MAHAL_PLACEMENT;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts;
  const h = p.h * ts;

  ctx.save();

  // 1. Pulsing golden entrance mat at (13..14, 6)
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const pulse = Math.sin((animTick || performance.now()) / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(dx + Math.floor(dw / 2) - 2, dy + 11, 4, 10);
  ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 14, 10, 4);

  // 2. 4x4 Taj Mahal Pixel-Art Monument
  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.fillRect(x + 4, y + h - 6, w - 8, 8);

  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + 4, y + h - 18, w - 8, 14);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 6, y + h - 22, w - 12, 8);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + Math.floor(w / 2) - 18, y + h - 12, 36, 6);

  const drawMinaret = (mx, my, mw, mh) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(mx, my + 8, mw, mh - 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mx + 1, my + 8, Math.max(2, mw - 3), mh - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.38), mw + 2, 2);
    ctx.fillRect(mx - 1, my + Math.floor(mh * 0.66), mw + 2, 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(mx, my + 3, mw, 5);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(mx + Math.floor(mw / 2) - 1, my, 2, 4);
  };
  drawMinaret(x + 6, y + 22, 8, h - 42);
  drawMinaret(x + w - 14, y + 22, 8, h - 42);
  drawMinaret(x + 22, y + 34, 6, h - 54);
  drawMinaret(x + w - 28, y + 34, 6, h - 54);

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x + 26, y + 54, w - 52, h - 76);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 30, y + 54, w - 60, h - 76);

  const drawSmallDome = (cx, cy) => {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(cx - 8, cy + 4, 16, 8);
    ctx.fillRect(cx - 6, cy + 1, 12, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 1, cy - 3, 2, 4);
  };
  drawSmallDome(x + 38, y + 42);
  drawSmallDome(x + w - 38, y + 42);

  const midX = x + Math.floor(w / 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(midX - 20, y + 34, 40, 20);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(midX - 18, y + 24, 36, 16);
  ctx.fillRect(midX - 13, y + 18, 26, 8);
  ctx.fillRect(midX - 7, y + 14, 14, 5);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(midX + 10, y + 24, 8, 28);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(midX - 2, y + 6, 4, 9);
  ctx.fillRect(midX - 1, y + 2, 2, 5);

  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(midX - 15, y + 62, 30, 44);
  ctx.fillStyle = '#334155';
  ctx.fillRect(midX - 11, y + 70, 22, 36);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(midX - 8, y + 76, 16, 30);

  ctx.fillStyle = '#64748b';
  [x + 31, x + w - 41].forEach(nx => {
    ctx.fillRect(nx, y + 66, 10, 14);
    ctx.fillRect(nx, y + 86, 10, 16);
  });

  ctx.restore();

  const pw = state && state.playerWorld;
  const onMat = pw && !pw.isStepping && isTajMahalEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_tajMahalWasOnMat && !state.busy) {
    _tajMahalWasOnMat = true;
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') sfx.blip();
    openDoctorPuzzle();
  } else if (!onMat) {
    _tajMahalWasOnMat = false;
  }
}

/********************************************************************
 * TIERS & 28 REORGANIZED ANATOMY LEVELS
 * Every slot references a part name that exists in visuals-body.js!
 ********************************************************************/
const DOCTOR_TIERS = [
  { id: 't1', label: '1. Kids', color: 'emerald' },
  { id: 't2', label: '2. Systems', color: 'sky' },
  { id: 't3', label: '3. Cells', color: 'purple' },
  { id: 't4', label: '4. Pro', color: 'amber' },
  { id: 't5', label: '5. Master', color: 'rose' },
  { id: 'bonus', label: '6. Bonus', color: 'teal' }
];

// Compact Chinese glosses for bilingual learning
const DOCTOR_ZH_MAP = {
  'Head': '頭', 'Forehead': '前額', 'Eyebrows': '眉毛', 'Eyelashes': '睫毛', 'Eye': '眼睛',
  'Pupil': '瞳孔', 'Iris': '虹膜', 'Retina': '視網膜', 'Ear': '耳朵', 'Nose': '鼻子',
  'Nostrils': '鼻孔', 'Cheek': '臉頰', 'Dimples': '酒窩', 'Philtrum': '人中', 'Mouth / Lips': '嘴',
  'Tooth': '牙齒', 'Gums': '牙齦', 'Tongue': '舌頭', 'Uvula': '懸雍垂', 'Throat': '喉嚨',
  "Adam's apple": '喉結', 'Skin': '皮膚', 'Mole': '痣', 'Shoulders': '肩膀', 'Armpits': '腋窩',
  'Chest': '胸部', 'Arm / Bicep': '手臂', 'Elbows': '手肘', 'Forearms': '前臂', 'Wrist': '手腕',
  'Hand': '手', 'Palms': '手掌', 'Fingers': '手指', 'Thumb': '大拇指', 'Index finger': '食指',
  'Middle finger': '中指', 'Ring finger': '無名指', 'Pinky finger': '小指', 'Nails': '指甲',
  'Waist': '腰部', 'Navel / Belly button': '肚臍', 'Hip': '髖部', 'Buttocks': '臀部', 'Leg': '腿',
  'Thigh': '大腿', 'Knee / Bent Leg': '膝蓋', 'Calf': '小腿', 'Ankle': '腳踝', 'Foot': '腳',
  'Heel': '腳跟', 'Sole': '腳底', 'Toes': '腳趾', 'Skeleton': '骨骼', 'Bone': '骨頭',
  'Skull': '顱骨', 'Rib cage': '胸廓', 'Spine / Vertebrae': '脊椎', 'Clavicle': '鎖骨',
  'Pelvis': '骨盆', 'Femur': '股骨', 'Kneecap / Patella': '髕骨', 'Tendon': '肌腱', 'Ligament': '韌帶',
  'Brain': '腦', 'Cerebrum': '大腦', 'Cerebellum': '小腦', 'Midbrain': '中腦', 'Pons': '腦橋',
  'Medulla': '延髓', 'Amygdala': '杏仁核', 'Hippocampus': '海馬體', 'Spinal cord': '脊髓', 'Nerve': '神經',
  'Heart': '心臟', 'Blood': '血液', 'Blood vessels': '血管', 'Aorta': '主動脈', 'Vena cava': '腔靜脈',
  'Arteries': '動脈', 'Veins': '靜脈', 'Lymph': '淋巴', 'Pharynx': '咽', 'Larynx': '喉',
  'Vocal cords': '聲帶', 'Epiglottis': '會厭', 'Trachea': '氣管', 'Bronchioles': '細支氣管',
  'Air sacs (Alveoli)': '肺泡', 'Lungs': '肺', 'Diaphragm': '橫膈膜', 'Liver': '肝臟',
  'Gallbladder': '膽囊', 'Pancreas': '胰臟', 'Spleen': '脾臟', 'Thyroid': '甲狀腺', 'Tonsils': '扁桃體',
  'Kidney': '腎臟', 'Bladder': '膀胱', 'Urethra': '尿道', 'Oesophagus': '食道', 'Stomach': '胃',
  'Duodenum': '十二指腸', 'Jejunum': '空腸', 'Ileum': '迴腸', 'Caecum': '盲腸', 'Appendix': '闌尾',
  'Colon': '結腸', 'Rectum': '直腸', 'Anus': '肛門', 'Sweet': '甜', 'Salty': '鹹', 'Sour': '酸',
  'Bitter': '苦', 'Umami': '鮮', 'Crown Chakra': '頂輪', 'Third-eye Chakra': '眉心輪',
  'Throat Chakra': '喉輪', 'Heart Chakra': '心輪', 'Navel Chakra': '臍輪', 'Sacral Chakra': '生殖輪',
  'Root Chakra': '海底輪', 'Light': '光', 'Sound': '聲音', 'Taste / Flavor': '味道',
  'Smell / Odor': '氣味', 'Texture': '質感', 'Penis': '陰莖', 'Testes': '睪丸', 'Sperm': '精子',
  'Ovaries': '卵巢', 'Eggs (Ova)': '卵子', 'Uterus': '子宮', 'Vagina': '陰道',
  'Cell Membrane': '細胞膜', 'Cytoplasm': '細胞質', 'Nucleus': '細胞核', 'Mitochondria': '線粒體',
  'Ribosome': '核糖體', 'Endoplasmic Reticulum': '內質網', 'Golgi Apparatus': '高基氏體', 'Lysosome': '溶酶體',
  'Epithelial Tissue': '上皮組織', 'Connective Tissue': '結締組織', 'Muscle Tissue': '肌肉組織', 'Nervous Tissue': '神經組織',
  'Epidermis': '表皮', 'Dermis': '真皮', 'Sweat Gland': '汗腺', 'Hair Follicle': '毛囊',
  'Sternum': '胸骨', 'Sacrum': '薦骨', 'Scapula': '肩胛骨', 'Humerus': '肱骨', 'Radius': '橈骨',
  'Ulna': '尺骨', 'Carpals': '腕骨', 'Tibia': '脛骨', 'Fibula': '腓骨',
  'Sternocleidomastoid': '胸鎖乳突肌', 'Deltoid': '三角肌', 'Pectoralis Major': '胸大肌',
  'Biceps Brachii': '肱二頭肌', 'Rectus Abdominis': '腹直肌', 'External Oblique': '腹外斜肌',
  'Quadriceps Femoris': '股四頭肌', 'Trapezius': '斜方肌', 'Latissimus Dorsi': '闊背肌',
  'Triceps Brachii': '肱三頭肌', 'Gluteus Maximus': '臀大肌',
  'Tuft': '羽冠', 'Rostrum / Beak': '喙', 'Plumage': '全身羽毛', 'Feather': '羽毛', 'Wing': '翅膀',
  'Comb': '雞冠', 'Talon': '猛禽爪', 'Exoskeleton': '外骨骼', 'Proboscis': '口器', 'Antennae': '觸角',
  'Stinger': '毒針', 'Tusk': '象牙', 'Fang': '尖牙', 'Carapace': '背甲', 'Plastron': '腹甲',
  'Claw': '爪', 'Paw': '爪掌', 'Hoof': '蹄', 'Tail': '尾巴', 'Fur': '毛皮', 'Mane': '鬃毛',
  'Whiskers': '觸鬚', 'Trunk': '象鼻', 'Snout': '吻部', 'Horn': '角', 'Antler': '鹿角', 'Pouch': '育兒袋',
  'Mantle': '外套膜', 'Webbed foot': '蹼', 'Tentacles': '觸手', 'Gills': '鰓', 'Operculum': '鰓蓋',
  'Fin': '鰭', 'Flipper': '鰭狀肢', 'Scale': '鱗片', 'Blowhole': '噴氣孔'
};

const DOCTOR_LEVELS = [
  // ==================== TIER 1: JUNIOR EXPLORER (KIDS) ====================
  {
    level: 1, tier: 't1', id: 'face_features', title: 'My Face & Features', subtitle: 'Kids • 8 Parts',
    diagram: 'face', hintMode: 'full', timeLimit: 85,
    slots: [
      { part: 'Forehead',  label: 'Forehead',  x: 50, y: 20 },
      { part: 'Eyebrows',  label: 'Eyebrows',  x: 50, y: 33 },
      { part: 'Eye',       label: 'Eye',       x: 34, y: 45 },
      { part: 'Eyelashes', label: 'Eyelashes', x: 66, y: 45 },
      { part: 'Ear',       label: 'Ear',       x: 16, y: 52 },
      { part: 'Nose',      label: 'Nose',      x: 50, y: 58 },
      { part: 'Cheek',     label: 'Cheek',     x: 72, y: 64 },
      { part: 'Mouth / Lips', label: 'Mouth',  x: 50, y: 78 }
    ]
  },
  {
    level: 2, tier: 't1', id: 'eye_mouth', title: 'Eye & Mouth Zoom', subtitle: 'Kids • 8 Parts',
    diagram: 'eye_mouth', hintMode: 'full', timeLimit: 85,
    slots: [
      { part: 'Pupil',        label: 'Pupil',        x: 50, y: 22 },
      { part: 'Iris',         label: 'Iris',         x: 32, y: 22 },
      { part: 'Retina',       label: 'Retina',       x: 72, y: 22 },
      { part: 'Tooth',        label: 'Teeth',        x: 34, y: 55 },
      { part: 'Gums',         label: 'Gums',         x: 66, y: 55 },
      { part: 'Uvula',        label: 'Uvula',        x: 50, y: 66 },
      { part: 'Tongue',       label: 'Tongue',       x: 50, y: 78 },
      { part: "Adam's apple", label: "Adam's Apple", x: 50, y: 90 }
    ]
  },
  {
    level: 3, tier: 't1', id: 'upper_hand', title: 'Upper Body & Hand', subtitle: 'Kids • 9 Parts',
    diagram: 'hand_arm', hintMode: 'full', timeLimit: 90,
    slots: [
      { part: 'Shoulders',     label: 'Shoulders', x: 24, y: 24 },
      { part: 'Arm / Bicep',   label: 'Upper Arm', x: 24, y: 42 },
      { part: 'Elbows',        label: 'Elbow',     x: 24, y: 58 },
      { part: 'Forearms',      label: 'Forearm',   x: 24, y: 74 },
      { part: 'Wrist',         label: 'Wrist',     x: 64, y: 80 },
      { part: 'Palms',         label: 'Palm',      x: 64, y: 60 },
      { part: 'Thumb',         label: 'Thumb',     x: 44, y: 52 },
      { part: 'Index finger',  label: 'Index',     x: 56, y: 28 },
      { part: 'Pinky finger',  label: 'Pinky',     x: 82, y: 36 }
    ]
  },
  {
    level: 4, tier: 't1', id: 'lower_foot', title: 'Lower Body & Foot', subtitle: 'Kids • 8 Parts',
    diagram: 'body', hintMode: 'full', timeLimit: 85,
    slots: [
      { part: 'Waist',                label: 'Waist',  x: 50, y: 48 },
      { part: 'Navel / Belly button', label: 'Navel',  x: 50, y: 56 },
      { part: 'Hip',                  label: 'Hip',    x: 34, y: 60 },
      { part: 'Thigh',                label: 'Thigh',  x: 42, y: 70 },
      { part: 'Knee / Bent Leg',      label: 'Knee',   x: 58, y: 76 },
      { part: 'Calf',                 label: 'Calf',   x: 42, y: 83 },
      { part: 'Ankle',                label: 'Ankle',  x: 58, y: 89 },
      { part: 'Toes',                 label: 'Toes',   x: 42, y: 94 }
    ]
  },
  {
    level: 5, tier: 't1', id: 'tongue_map', title: 'Tongue Taste Map', subtitle: '5 Primary Tastes',
    diagram: 'tongue', hintMode: 'full', timeLimit: 70,
    slots: [
      { part: 'Bitter', label: 'Back (Bitter)',   x: 50, y: 20 },
      { part: 'Sour',   label: 'Sides (Sour)',    x: 24, y: 44 },
      { part: 'Umami',  label: 'Center (Umami)',  x: 50, y: 48 },
      { part: 'Salty',  label: 'Front (Salty)',   x: 76, y: 62 },
      { part: 'Sweet',  label: 'Tip (Sweet)',     x: 50, y: 80 }
    ]
  },

  // ==================== TIER 2: BODY SYSTEMS ====================
  {
    level: 6, tier: 't2', id: 'skeletal_basics', title: 'Skeletal Basics', subtitle: '206 Bones',
    diagram: 'body', hintMode: 'region', timeLimit: 80,
    slots: [
      { part: 'Skull',             label: 'Head Bone',    x: 50, y: 15 },
      { part: 'Clavicle',          label: 'Collarbone',   x: 50, y: 30 },
      { part: 'Rib cage',          label: 'Chest Cage',   x: 50, y: 42 },
      { part: 'Spine / Vertebrae', label: 'Backbone',     x: 35, y: 49 },
      { part: 'Pelvis',            label: 'Hip Basin',    x: 50, y: 59 },
      { part: 'Femur',             label: 'Thigh Bone',   x: 42, y: 73 },
      { part: 'Kneecap / Patella', label: 'Kneecap',      x: 58, y: 80 },
      { part: 'Ligament',          label: 'Bone-to-Bone', x: 58, y: 90 }
    ]
  },
  {
    level: 7, tier: 't2', id: 'nervous_sys', title: 'Brain & Nervous', subtitle: 'Brain & Signals',
    diagram: 'brain_body', hintMode: 'region', timeLimit: 80,
    slots: [
      { part: 'Cerebrum',    label: 'Upper Brain',   x: 50, y: 14 },
      { part: 'Amygdala',    label: 'Emotion Core',  x: 34, y: 26 },
      { part: 'Hippocampus', label: 'Memory Arch',   x: 52, y: 28 },
      { part: 'Cerebellum',  label: 'Balance Back',  x: 70, y: 32 },
      { part: 'Pons',        label: 'Mid Bridge',    x: 50, y: 42 },
      { part: 'Medulla',     label: 'Lower Stem',    x: 50, y: 54 },
      { part: 'Spinal cord', label: 'Main Highway',  x: 50, y: 70 },
      { part: 'Nerve',       label: 'Branching',     x: 74, y: 78 }
    ]
  },
  {
    level: 8, tier: 't2', id: 'circulatory_sys', title: 'Circulatory & Lymph', subtitle: 'Heart & Vessels',
    diagram: 'body', hintMode: 'region', timeLimit: 80,
    slots: [
      { part: 'Tonsils',   label: 'Throat Defense', x: 50, y: 24 },
      { part: 'Aorta',     label: 'Upper Arch',     x: 50, y: 34 },
      { part: 'Heart',     label: 'Cardiac Pump',   x: 57, y: 44 },
      { part: 'Vena cava', label: 'Right Return',   x: 40, y: 44 },
      { part: 'Spleen',    label: 'Upper Left',     x: 64, y: 54 },
      { part: 'Arteries',  label: 'Arm Outflow',    x: 24, y: 50 },
      { part: 'Veins',     label: 'Arm Return',     x: 76, y: 50 },
      { part: 'Lymph',     label: 'Immune Nodes',   x: 42, y: 68 }
    ]
  },
  {
    level: 9, tier: 't2', id: 'respiratory_sys', title: 'Respiratory System', subtitle: 'Breathing Path',
    diagram: 'body', hintMode: 'region', timeLimit: 80,
    slots: [
      { part: 'Pharynx',            label: 'Upper Throat', x: 50, y: 20 },
      { part: 'Epiglottis',         label: 'Air Flap',     x: 36, y: 25 },
      { part: 'Larynx',             label: 'Voice Box',    x: 50, y: 29 },
      { part: 'Vocal cords',        label: 'Sound Bands',  x: 64, y: 29 },
      { part: 'Trachea',            label: 'Windpipe',     x: 50, y: 38 },
      { part: 'Lungs',              label: 'Chest Lungs',  x: 38, y: 46 },
      { part: 'Bronchioles',        label: 'Air Branches', x: 62, y: 46 },
      { part: 'Air sacs (Alveoli)', label: 'Gas Exchange', x: 50, y: 53 },
      { part: 'Diaphragm',          label: 'Dome Muscle',  x: 50, y: 61 }
    ]
  },
  {
    level: 10, tier: 't2', id: 'digestive_sys', title: 'Digestive System', subtitle: 'Full GI Tract',
    diagram: 'body', hintMode: 'region', timeLimit: 90,
    slots: [
      { part: 'Oesophagus',  label: 'Food Pipe',     x: 50, y: 30 },
      { part: 'Liver',       label: 'Upper Right',   x: 39, y: 42 },
      { part: 'Gallbladder', label: 'Bile Sac',      x: 35, y: 50 },
      { part: 'Stomach',     label: 'Upper Left',    x: 60, y: 44 },
      { part: 'Pancreas',    label: 'Behind Stomach',x: 62, y: 53 },
      { part: 'Duodenum',    label: 'Upper Small',   x: 48, y: 54 },
      { part: 'Jejunum',     label: 'Mid Small',     x: 50, y: 62 },
      { part: 'Colon',       label: 'Outer Bowel',   x: 63, y: 66 },
      { part: 'Appendix',    label: 'Lower Right',   x: 37, y: 68 },
      { part: 'Rectum',      label: 'Lower Chamber', x: 50, y: 74 }
    ]
  },
  {
    level: 11, tier: 't2', id: 'urinary_endo', title: 'Urinary & Endocrine', subtitle: 'Filters & Glands',
    diagram: 'body', hintMode: 'region', timeLimit: 70,
    slots: [
      { part: 'Thyroid',  label: 'Neck Gland',   x: 50, y: 28 },
      { part: 'Pancreas', label: 'Insulin',      x: 60, y: 46 },
      { part: 'Kidney',   label: 'Blood Filter', x: 40, y: 52 },
      { part: 'Bladder',  label: 'Pelvic Sac',   x: 50, y: 64 },
      { part: 'Urethra',  label: 'Exit Tube',    x: 50, y: 75 }
    ]
  },
  {
    level: 12, tier: 't2', id: 'muscular_basics', title: 'Muscular Basics', subtitle: 'Motion & Power',
    diagram: 'body', hintMode: 'region', timeLimit: 75,
    slots: [
      { part: 'Chest',       label: 'Chest',        x: 50, y: 38 },
      { part: 'Arm / Bicep', label: 'Upper Arm',    x: 24, y: 43 },
      { part: 'Forearms',    label: 'Lower Arm',    x: 76, y: 55 },
      { part: 'Thigh',       label: 'Upper Leg',    x: 42, y: 70 },
      { part: 'Calf',        label: 'Lower Leg',    x: 58, y: 82 },
      { part: 'Tendon',      label: 'Muscle->Bone', x: 42, y: 90 }
    ]
  },

  // ==================== TIER 3: MICROSCOPE LAB (CELLS & TISSUES) ====================
  {
    level: 13, tier: 't3', id: 'animal_cell', title: 'Inside an Animal Cell', subtitle: '8 Organelles',
    diagram: 'cell_slide', hintMode: 'region', timeLimit: 85,
    slots: [
      { part: 'Cell Membrane',         label: 'Outer Wall',   x: 50, y: 14 },
      { part: 'Nucleus',               label: 'DNA Core',     x: 50, y: 46 },
      { part: 'Endoplasmic Reticulum', label: 'Folded ER',    x: 30, y: 40 },
      { part: 'Ribosome',              label: 'Protein Dots', x: 72, y: 36 },
      { part: 'Mitochondria',          label: 'ATP Power',    x: 28, y: 64 },
      { part: 'Golgi Apparatus',       label: 'Packaging',    x: 70, y: 62 },
      { part: 'Lysosome',              label: 'Recycling',    x: 50, y: 76 },
      { part: 'Cytoplasm',             label: 'Cell Fluid',   x: 22, y: 48 }
    ]
  },
  {
    level: 14, tier: 't3', id: 'specialized_cells', title: 'Specialized Cells', subtitle: 'Cell Jobs',
    diagram: 'body', hintMode: 'region', timeLimit: 75,
    slots: [
      { part: 'Nerve',             label: 'Brain Signal',  x: 50, y: 15 },
      { part: 'Blood',             label: 'Oxygen Carry',  x: 56, y: 43 },
      { part: 'Lymph',             label: 'Immune Cell',   x: 42, y: 46 },
      { part: 'Muscle Tissue',     label: 'Arm Fiber',     x: 24, y: 46 },
      { part: 'Bone',              label: 'Bone Cell',     x: 42, y: 72 },
      { part: 'Epithelial Tissue', label: 'Skin Barrier',  x: 76, y: 54 }
    ]
  },
  {
    level: 15, tier: 't3', id: 'four_tissues', title: '4 Primary Tissues', subtitle: 'Histology Lab',
    diagram: 'tissue_slide', hintMode: 'region', timeLimit: 65,
    slots: [
      { part: 'Epithelial Tissue', label: 'Lining & Skin',  x: 32, y: 32 },
      { part: 'Connective Tissue', label: 'Bone & Blood',   x: 68, y: 32 },
      { part: 'Muscle Tissue',     label: 'Movement',       x: 32, y: 68 },
      { part: 'Nervous Tissue',    label: 'Fast Signals',   x: 68, y: 68 }
    ]
  },
  {
    level: 16, tier: 't3', id: 'skin_histology', title: 'Skin Histology', subtitle: 'Cross-Section',
    diagram: 'skin_cross_section', hintMode: 'region', timeLimit: 75,
    slots: [
      { part: 'Epidermis',     label: 'Top Layer',    x: 34, y: 24 },
      { part: 'Mole',          label: 'Pigment Spot', x: 66, y: 24 },
      { part: 'Hair Follicle', label: 'Hair Root',    x: 32, y: 54 },
      { part: 'Dermis',        label: 'Middle Layer', x: 52, y: 50 },
      { part: 'Sweat Gland',   label: 'Cooling Coil', x: 72, y: 64 },
      { part: 'Blood vessels', label: 'Capillaries',  x: 50, y: 80 }
    ]
  },

  // ==================== TIER 4: PRO ANATOMY (BLIND CLINICAL) ====================
  {
    level: 17, tier: 't4', id: 'axial_skeleton', title: 'Axial Skeleton', subtitle: 'Pro • Blind Test',
    diagram: 'skeleton_front', hintMode: 'blind', timeLimit: 80,
    slots: [
      { part: 'Skull',             label: 'Cranium',    x: 50, y: 12 },
      { part: 'Mandible',          label: 'Jawbone',    x: 50, y: 22 },
      { part: 'Clavicle',          label: 'Collarbone', x: 50, y: 31 },
      { part: 'Sternum',           label: 'Breastbone', x: 50, y: 40 },
      { part: 'Rib cage',          label: 'Ribs',       x: 36, y: 44 },
      { part: 'Spine / Vertebrae', label: 'Vertebrae',  x: 64, y: 48 },
      { part: 'Sacrum',            label: 'Sacrum',     x: 50, y: 60 }
    ]
  },
  {
    level: 18, tier: 't4', id: 'appendicular_skeleton', title: 'Appendicular Skeleton', subtitle: 'Pro • 10 Bones',
    diagram: 'skeleton_front', hintMode: 'blind', timeLimit: 95,
    slots: [
      { part: 'Scapula',           label: 'Shoulder Blade', x: 35, y: 32 },
      { part: 'Humerus',           label: 'Upper Arm',      x: 24, y: 42 },
      { part: 'Radius',            label: 'Thumb Side',     x: 18, y: 56 },
      { part: 'Ulna',              label: 'Pinky Side',     x: 30, y: 56 },
      { part: 'Carpals',           label: 'Wrist Bones',    x: 24, y: 67 },
      { part: 'Pelvis',            label: 'Pelvis',         x: 50, y: 58 },
      { part: 'Femur',             label: 'Femur',          x: 42, y: 70 },
      { part: 'Kneecap / Patella', label: 'Patella',        x: 58, y: 78 },
      { part: 'Tibia',             label: 'Shinbone',       x: 42, y: 85 },
      { part: 'Fibula',            label: 'Outer Leg',      x: 58, y: 88 }
    ]
  },
  {
    level: 19, tier: 't4', id: 'anterior_myology', title: 'Anterior Myology', subtitle: 'Pro • Front Muscles',
    diagram: 'muscle_front', hintMode: 'blind', timeLimit: 90,
    slots: [
      { part: 'Sternocleidomastoid', label: 'Neck V',      x: 50, y: 26 },
      { part: 'Deltoid',             label: 'Shoulder',    x: 28, y: 34 },
      { part: 'Pectoralis Major',    label: 'Chest Fan',   x: 50, y: 38 },
      { part: 'Biceps Brachii',      label: 'Front Arm',   x: 74, y: 44 },
      { part: 'Rectus Abdominis',    label: 'Center Core', x: 50, y: 50 },
      { part: 'External Oblique',    label: 'Side Core',   x: 36, y: 54 },
      { part: 'Quadriceps Femoris',  label: 'Front Thigh', x: 42, y: 72 },
      { part: 'Tendon',              label: 'Tendon',      x: 58, y: 88 }
    ]
  },
  {
    level: 20, tier: 't4', id: 'posterior_myology', title: 'Posterior Myology', subtitle: 'Pro • Back Muscles',
    diagram: 'muscle_back', hintMode: 'blind', timeLimit: 85,
    slots: [
      { part: 'Trapezius',       label: 'Upper Back',  x: 50, y: 32 },
      { part: 'Deltoid',         label: 'Rear Cap',    x: 28, y: 36 },
      { part: 'Triceps Brachii', label: 'Back Arm',    x: 74, y: 44 },
      { part: 'Latissimus Dorsi',label: 'Mid Back V',  x: 50, y: 46 },
      { part: 'Gluteus Maximus', label: 'Glutes',      x: 50, y: 60 },
      { part: 'Calf',            label: 'Gastroc',     x: 42, y: 80 },
      { part: 'Tendon',          label: 'Achilles',    x: 58, y: 90 }
    ]
  },

  // ==================== TIER 5: CHIEF SURGEON CAPSTONES ====================
  {
    level: 21, tier: 't5', id: 'visceral_checkup', title: 'Blind Visceral Checkup', subtitle: 'Master • 10 Organs',
    diagram: 'body', hintMode: 'blind', timeLimit: 95,
    slots: [
      { part: 'Brain',    label: 'Brain',   x: 50, y: 12 },
      { part: 'Thyroid',  label: 'Thyroid', x: 50, y: 27 },
      { part: 'Lungs',    label: 'Lungs',   x: 38, y: 38 },
      { part: 'Heart',    label: 'Heart',   x: 58, y: 42 },
      { part: 'Liver',    label: 'Liver',   x: 38, y: 50 },
      { part: 'Stomach',  label: 'Stomach', x: 60, y: 51 },
      { part: 'Spleen',   label: 'Spleen',  x: 70, y: 56 },
      { part: 'Kidney',   label: 'Kidney',  x: 34, y: 60 },
      { part: 'Jejunum',  label: 'Small I.',x: 50, y: 62 },
      { part: 'Colon',    label: 'Colon',   x: 62, y: 70 }
    ]
  },
  {
    level: 22, tier: 't5', id: 'chief_surgeon_3layer', title: 'Chief of Surgery', subtitle: '3-Layer Capstone',
    diagram: 'body', hintMode: 'blind', timeLimit: 130,
    layers: [
      {
        name: 'Layer 1/3: Skeleton',
        slots: [
          { part: 'Skull',             label: 'Skull',    x: 50, y: 14 },
          { part: 'Clavicle',          label: 'Clavicle', x: 50, y: 30 },
          { part: 'Rib cage',          label: 'Rib Cage', x: 50, y: 42 },
          { part: 'Spine / Vertebrae', label: 'Spine',    x: 36, y: 50 },
          { part: 'Pelvis',            label: 'Pelvis',   x: 50, y: 60 },
          { part: 'Femur',             label: 'Femur',    x: 42, y: 74 }
        ]
      },
      {
        name: 'Layer 2/3: Vital Organs',
        slots: [
          { part: 'Brain',   label: 'Brain',   x: 50, y: 14 },
          { part: 'Lungs',   label: 'Lungs',   x: 40, y: 39 },
          { part: 'Heart',   label: 'Heart',   x: 58, y: 42 },
          { part: 'Liver',   label: 'Liver',   x: 40, y: 51 },
          { part: 'Stomach', label: 'Stomach', x: 58, y: 53 },
          { part: 'Colon',   label: 'Colon',   x: 50, y: 64 }
        ]
      },
      {
        name: 'Layer 3/3: Superficial Muscles',
        slots: [
          { part: 'Deltoid',            label: 'Deltoid',  x: 28, y: 34 },
          { part: 'Pectoralis Major',   label: 'Pecs',     x: 50, y: 38 },
          { part: 'Biceps Brachii',     label: 'Biceps',   x: 74, y: 44 },
          { part: 'Rectus Abdominis',   label: 'Abs',      x: 50, y: 52 },
          { part: 'Quadriceps Femoris', label: 'Quads',    x: 42, y: 72 },
          { part: 'Calf',               label: 'Calf',     x: 58, y: 84 }
        ]
      }
    ]
  },

  // ==================== BONUS MODULES (INDIA, SENSES & VET CLINIC) ====================
  {
    level: 'B1', tier: 'bonus', id: 'seven_chakras', title: '7 Chakras (India)', subtitle: 'Taj Mahal Special',
    diagram: 'meditate', hintMode: 'full', timeLimit: 75,
    slots: [
      { part: 'Crown Chakra',     label: 'Crown (Violet)',   x: 50, y: 10 },
      { part: 'Third-eye Chakra', label: 'Third-Eye',        x: 50, y: 22 },
      { part: 'Throat Chakra',    label: 'Throat (Blue)',    x: 50, y: 34 },
      { part: 'Heart Chakra',     label: 'Heart (Green)',    x: 50, y: 47 },
      { part: 'Navel Chakra',     label: 'Navel (Yellow)',   x: 50, y: 60 },
      { part: 'Sacral Chakra',    label: 'Sacral (Orange)',  x: 50, y: 73 },
      { part: 'Root Chakra',      label: 'Root (Red)',       x: 50, y: 86 }
    ]
  },
  {
    level: 'B2', tier: 'bonus', id: 'five_senses', title: '5 Senses & Stimuli', subtitle: 'Match Sense -> Cue',
    diagram: 'senses_match', hintMode: 'full', timeLimit: 70,
    slots: [
      { part: 'Light',          label: 'Eye (Vision)',   x: 68, y: 18 },
      { part: 'Sound',          label: 'Ear (Hearing)',  x: 68, y: 34 },
      { part: 'Taste / Flavor', label: 'Tongue (Taste)', x: 68, y: 50 },
      { part: 'Smell / Odor',   label: 'Nose (Smell)',   x: 68, y: 66 },
      { part: 'Texture',        label: 'Hand (Touch)',   x: 68, y: 82 }
    ]
  },
  {
    level: 'B3', tier: 'bonus', id: 'repro_bio', title: 'Human Reproduction', subtitle: 'Optional Biology',
    diagram: 'body', hintMode: 'region', timeLimit: 75,
    slots: [
      { part: 'Testes',     label: 'Male Glands',  x: 34, y: 68 },
      { part: 'Sperm',      label: 'Male Cell',    x: 24, y: 54 },
      { part: 'Penis',      label: 'Male Organ',   x: 36, y: 78 },
      { part: 'Ovaries',    label: 'Female Glands',x: 66, y: 62 },
      { part: 'Eggs (Ova)', label: 'Female Cell',  x: 76, y: 52 },
      { part: 'Uterus',     label: 'Womb',         x: 54, y: 64 },
      { part: 'Vagina',     label: 'Lower Canal',  x: 54, y: 78 }
    ]
  },
  {
    level: 'B4', tier: 'bonus', id: 'vet_birds_bugs', title: 'Vet: Birds & Bugs', subtitle: 'Animal Anatomy',
    diagram: 'bird_bug', hintMode: 'full', timeLimit: 85,
    slots: [
      { part: 'Comb',           label: 'Crest/Comb',  x: 28, y: 18 },
      { part: 'Rostrum / Beak', label: 'Beak',        x: 16, y: 28 },
      { part: 'Wing',           label: 'Wing',        x: 42, y: 36 },
      { part: 'Feather',        label: 'Feather',     x: 62, y: 28 },
      { part: 'Talon',          label: 'Raptor Claw', x: 34, y: 52 },
      { part: 'Antennae',       label: 'Feelers',     x: 72, y: 64 },
      { part: 'Proboscis',      label: 'Sucking Tube',x: 56, y: 74 },
      { part: 'Exoskeleton',    label: 'Outer Armor', x: 74, y: 78 },
      { part: 'Stinger',        label: 'Rear Stinger',x: 86, y: 86 }
    ]
  },
  {
    level: 'B5', tier: 'bonus', id: 'vet_mammals', title: 'Vet: Mammals & Shell', subtitle: 'Animal Anatomy',
    diagram: 'mammal_reptile', hintMode: 'full', timeLimit: 90,
    slots: [
      { part: 'Antler',   label: 'Branched Horn', x: 26, y: 16 },
      { part: 'Mane',     label: 'Neck Hair',     x: 44, y: 26 },
      { part: 'Trunk',    label: 'Elephant Nose', x: 18, y: 36 },
      { part: 'Tusk',     label: 'Ivory Tooth',   x: 32, y: 42 },
      { part: 'Carapace', label: 'Upper Shell',   x: 64, y: 40 },
      { part: 'Plastron', label: 'Lower Shell',   x: 64, y: 56 },
      { part: 'Pouch',    label: 'Belly Pocket',  x: 44, y: 62 },
      { part: 'Tail',     label: 'Rear Tail',     x: 84, y: 50 },
      { part: 'Paw',      label: 'Padded Foot',   x: 30, y: 82 },
      { part: 'Hoof',     label: 'Hard Toe',      x: 56, y: 84 }
    ]
  },
  {
    level: 'B6', tier: 'bonus', id: 'vet_aquatic', title: 'Vet: Aquatic Life', subtitle: 'Marine Anatomy',
    diagram: 'fish_marine', hintMode: 'full', timeLimit: 85,
    slots: [
      { part: 'Blowhole',    label: 'Top Nostril',  x: 36, y: 18 },
      { part: 'Gills',       label: 'Water Breath', x: 34, y: 44 },
      { part: 'Operculum',   label: 'Gill Cover',   x: 46, y: 44 },
      { part: 'Fin',         label: 'Dorsal Fin',   x: 56, y: 28 },
      { part: 'Scale',       label: 'Body Scales',  x: 62, y: 48 },
      { part: 'Flipper',     label: 'Swim Paddle',  x: 48, y: 62 },
      { part: 'Webbed foot', label: 'Webbed Foot',  x: 24, y: 74 },
      { part: 'Mantle',      label: 'Squid Body',   x: 76, y: 68 },
      { part: 'Tentacles',   label: 'Suction Arms', x: 76, y: 84 }
    ]
  }
];

/********************************************************************
 * SVG ANATOMICAL BLUEPRINTS (14 views)
 ********************************************************************/
function getDoctorDiagramSVG(diagramType) {
  const cls = 'w-full h-[340px] max-w-[270px] pointer-events-none select-none';
  if (diagramType === 'face') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <ellipse cx="100" cy="160" rx="68" ry="96" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
      <ellipse cx="28" cy="162" rx="10" ry="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <ellipse cx="172" cy="162" rx="10" ry="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <path d="M55 110 Q75 100 90 110 M110 110 Q125 100 145 110" stroke="#64748b" stroke-width="3" fill="none"/>
      <ellipse cx="72" cy="140" rx="14" ry="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
      <ellipse cx="128" cy="140" rx="14" ry="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
      <path d="M100 142 L94 182 L106 182" fill="none" stroke="#64748b" stroke-width="2.5"/>
      <path d="M76 218 Q100 234 124 218" fill="none" stroke="#f43f5e" stroke-width="3"/>
    </svg>`;
  }
  if (diagramType === 'eye_mouth') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <rect x="14" y="16" width="172" height="110" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path d="M28 72 Q100 24 172 72 Q100 120 28 72 Z" fill="#1e293b" stroke="#bae6fd" stroke-width="3"/>
      <circle cx="100" cy="72" r="24" fill="#0369a1" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="100" cy="72" r="10" fill="#020617"/>
      <rect x="14" y="142" width="172" height="164" rx="16" fill="#0f172a" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5 4"/>
      <ellipse cx="100" cy="212" rx="64" ry="44" fill="#4c0519" stroke="#f43f5e" stroke-width="3"/>
      <path d="M56 232 Q100 206 144 232 Q100 264 56 232 Z" fill="#9f1239"/>
      <rect x="86" y="266" width="28" height="36" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
    </svg>`;
  }
  if (diagramType === 'hand_arm') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <rect x="20" y="64" width="54" height="200" rx="18" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
      <line x1="20" y1="168" x2="74" y2="168" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="96" y="160" width="76" height="92" rx="18" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
      <rect x="114" y="252" width="40" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="78" y="144" width="20" height="44" rx="8" transform="rotate(-24 88 166)" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="102" y="76" width="15" height="86" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="120" y="64" width="15" height="98" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="138" y="74" width="15" height="88" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="156" y="96" width="14" height="68" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
    </svg>`;
  }
  if (diagramType === 'tongue') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <ellipse cx="100" cy="160" rx="82" ry="138" fill="#1e1b2e" stroke="#f43f5e" stroke-width="3" stroke-dasharray="6 4"/>
      <path d="M 42 56 Q 100 30 158 56 L 166 172 Q 166 278 100 292 Q 34 278 34 172 Z" fill="#881337" stroke="#fb7185" stroke-width="4"/>
      <line x1="100" y1="68" x2="100" y2="258" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5 5" opacity="0.65"/>
      <path d="M 48 92 Q 100 112 152 92" fill="none" stroke="#c084fc" stroke-width="2" opacity="0.5"/>
      <path d="M 42 216 Q 100 236 158 216" fill="none" stroke="#facc15" stroke-width="2" opacity="0.5"/>
    </svg>`;
  }
  if (diagramType === 'brain_body') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <ellipse cx="100" cy="76" rx="68" ry="52" fill="#3b0764" stroke="#f472b6" stroke-width="3.5"/>
      <ellipse cx="136" cy="110" rx="26" ry="18" fill="#581c87" stroke="#f472b6" stroke-width="2.5"/>
      <rect x="88" y="122" width="24" height="176" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="3"/>
      <path d="M112 200 L158 232 M112 230 L162 256 M88 210 L42 242" stroke="#facc15" stroke-width="2.5" stroke-dasharray="5 4"/>
    </svg>`;
  }
  if (diagramType === 'cell_slide') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <circle cx="100" cy="160" r="88" fill="#0c4a6e" stroke="#38bdf8" stroke-width="5"/>
      <circle cx="100" cy="160" r="78" fill="#082f49" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="100" cy="148" r="28" fill="#581c87" stroke="#c084fc" stroke-width="3"/>
      <circle cx="100" cy="148" r="10" fill="#3b0764"/>
    </svg>`;
  }
  if (diagramType === 'tissue_slide') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <rect x="14" y="34" width="172" height="252" rx="16" fill="#0f172a" stroke="#a855f7" stroke-width="3"/>
      <line x1="100" y1="34" x2="100" y2="286" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 4"/>
      <line x1="14" y1="160" x2="186" y2="160" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 4"/>
    </svg>`;
  }
  if (diagramType === 'skin_cross_section') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <rect x="14" y="40" width="172" height="66" rx="8" fill="#7c2d12" stroke="#fed7aa" stroke-width="2.5"/>
      <rect x="14" y="106" width="172" height="114" fill="#881337" stroke="#fb7185" stroke-width="2.5"/>
      <rect x="14" y="220" width="172" height="64" rx="8" fill="#713f12" stroke="#facc15" stroke-width="2.5"/>
      <text x="22" y="56" fill="#fed7aa" font-size="9" font-weight="bold">EPIDERMIS</text>
      <text x="22" y="124" fill="#fecdd3" font-size="9" font-weight="bold">DERMIS</text>
      <text x="22" y="238" fill="#fef08a" font-size="9" font-weight="bold">HYPODERMIS</text>
    </svg>`;
  }
  if (diagramType === 'skeleton_front' || diagramType === 'muscle_front' || diagramType === 'muscle_back') {
    const stroke = diagramType === 'skeleton_front' ? '#e2e8f0' : (diagramType === 'muscle_front' ? '#f87171' : '#fb923c');
    const fill = diagramType === 'skeleton_front' ? '#1e293b' : '#2a1215';
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <circle cx="100" cy="44" r="24" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      <rect x="90" y="68" width="20" height="18" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <path d="M58 90 L142 90 L132 192 L68 192 Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      <rect x="30" y="92" width="22" height="98" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="148" y="92" width="22" height="98" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="68" y="194" width="26" height="108" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="106" y="194" width="26" height="108" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <text x="100" y="314" text-anchor="middle" fill="${stroke}" font-size="9" font-weight="bold">${diagramType.replace('_', ' ').toUpperCase()}</text>
    </svg>`;
  }
  if (diagramType === 'meditate') {
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <circle cx="100" cy="64" r="26" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>
      <path d="M62 104 Q100 92 138 104 L144 216 Q100 232 56 216 Z" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>
      <ellipse cx="100" cy="252" rx="74" ry="26" fill="#1e1b4b" stroke="#a855f7" stroke-width="3"/>
      <line x1="100" y1="24" x2="100" y2="282" stroke="#fde047" stroke-width="2" stroke-dasharray="4 4" opacity="0.6"/>
    </svg>`;
  }
  if (diagramType === 'senses_match') {
    const labels = ['EYE', 'EAR', 'TONGUE', 'NOSE', 'HAND'];
    const ys = [58, 109, 160, 211, 262];
    const rows = labels.map((lb, i) => `
      <rect x="18" y="${ys[i] - 18}" width="72" height="34" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <text x="54" y="${ys[i] + 3}" text-anchor="middle" fill="#e0f2fe" font-size="10" font-weight="bold">${lb}</text>
      <line x1="90" y1="${ys[i]}" x2="118" y2="${ys[i]}" stroke="#facc15" stroke-width="2.5" stroke-dasharray="4 3"/>
    `).join('');
    return `<svg viewBox="0 0 200 320" class="${cls}">${rows}</svg>`;
  }
  if (diagramType === 'bird_bug' || diagramType === 'mammal_reptile' || diagramType === 'fish_marine') {
    const col = diagramType === 'fish_marine' ? '#38bdf8' : (diagramType === 'bird_bug' ? '#facc15' : '#4ade80');
    return `<svg viewBox="0 0 200 320" class="${cls}">
      <rect x="12" y="18" width="176" height="134" rx="16" fill="#0f172a" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 4"/>
      <rect x="12" y="168" width="176" height="134" rx="16" fill="#0f172a" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 200 320" class="${cls}">
    <circle cx="100" cy="48" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <rect x="90" y="76" width="20" height="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
    <rect x="64" y="92" width="72" height="106" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <rect x="34" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <rect x="142" y="96" width="24" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <rect x="68" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <rect x="106" y="198" width="26" height="104" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
  </svg>`;
}

/********************************************************************
 * SPRITE & FACT LOOKUP FROM visuals-body.js (VISUAL_QUESTIONS)
 ********************************************************************/
const _doctorPartDataUrlCache = new Map();

function findVisualEntryByName(partName) {
  const target = String(partName || '').toLowerCase();
  const pools = [];
  if (typeof BODY_VISUAL_QUESTIONS !== 'undefined' && Array.isArray(BODY_VISUAL_QUESTIONS)) pools.push(BODY_VISUAL_QUESTIONS);
  if (typeof VISUAL_QUESTIONS !== 'undefined' && Array.isArray(VISUAL_QUESTIONS)) pools.push(VISUAL_QUESTIONS);
  for (const list of pools) {
    const found = list.find(v => v && Array.isArray(v.options) && v.options[0] && String(v.options[0]).toLowerCase() === target);
    if (found) return found;
  }
  return null;
}

function getDoctorPartFact(partName) {
  const entry = findVisualEntryByName(partName);
  const zh = DOCTOR_ZH_MAP[partName] ? ` (${DOCTOR_ZH_MAP[partName]})` : '';
  if (entry && entry.desc) return `${partName}${zh}: ${entry.desc}`;
  return `${partName}${zh} placed in its correct anatomical position!`;
}

function getDoctorBodyPartDataURL(partName) {
  if (_doctorPartDataUrlCache.has(partName)) return _doctorPartDataUrlCache.get(partName);
  const entry = findVisualEntryByName(partName);
  const off = document.createElement('canvas');
  off.width = 16;
  off.height = 16;
  const octx = off.getContext('2d');

  if (entry && entry.pixelArt && entry.pixelArt.grid && entry.pixelArt.palette) {
    const art = entry.pixelArt;
    for (let r = 0; r < art.grid.length; r++) {
      const rowStr = art.grid[r] || '';
      for (let c = 0; c < rowStr.length; c++) {
        const ch = rowStr.charAt(c);
        if (!ch || ch === '.' || ch === ' ') continue;
        const color = art.palette[ch];
        if (!color) continue;
        octx.fillStyle = color;
        octx.fillRect(c, r, 1, 1);
      }
    }
  } else {
    octx.fillStyle = '#38bdf8';
    octx.fillRect(2, 2, 12, 12);
    octx.fillStyle = '#0f172a';
    octx.fillRect(4, 4, 8, 8);
    octx.fillStyle = '#fde047';
    octx.fillRect(6, 6, 4, 4);
  }
  const url = off.toDataURL();
  _doctorPartDataUrlCache.set(partName, url);
  return url;
}

let _doctorAudio = null;
let _doctorState = null;

const DOCTOR_BGM_CANDIDATES = ['audio/doctor.mp3', 'audios/doctor.mp3', 'doctor.mp3'];

function playDoctorBGM(candidateIdx = 0) {
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
    if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
    if (_doctorAudio && !_doctorAudio.paused && candidateIdx === 0) return;
    if (_doctorAudio) {
      _doctorAudio.pause();
      _doctorAudio.onerror = null;
    }
    if (candidateIdx >= DOCTOR_BGM_CANDIDATES.length) return;
    const src = DOCTOR_BGM_CANDIDATES[candidateIdx];
    const aud = new Audio(src);
    aud.loop = true;
    aud.volume = 0.32;
    let retried = false;
    const tryNext = () => {
      if (retried) return;
      retried = true;
      if (candidateIdx + 1 < DOCTOR_BGM_CANDIDATES.length) {
        playDoctorBGM(candidateIdx + 1);
      }
    };
    aud.onerror = tryNext;
    _doctorAudio = aud;
    const p = aud.play();
    if (p && typeof p.catch === 'function') p.catch(tryNext);
  } catch (e) {}
}

function stopDoctorBGM() {
  try {
    if (_doctorAudio) {
      _doctorAudio.pause();
      _doctorAudio.currentTime = 0;
    }
  } catch (e) {}
  if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function' && window.state) {
    sfx.startBGM(window.state.currentMapId);
  }
}

function getClearedDoctorSystems() {
  try {
    return new Set(JSON.parse(localStorage.getItem('tajMahalDoctorCleared') || '[]'));
  } catch (e) {
    return new Set();
  }
}

function markDoctorSystemCleared(sysId) {
  try {
    const s = getClearedDoctorSystems();
    s.add(sysId);
    localStorage.setItem('tajMahalDoctorCleared', JSON.stringify([...s]));
  } catch (e) {}
}

function stopDoctorTimer() {
  if (_doctorState && _doctorState.timerId) {
    clearInterval(_doctorState.timerId);
    _doctorState.timerId = null;
  }
}

function getActiveLevelSlots(lvl, phaseIdx = 0) {
  if (lvl && Array.isArray(lvl.layers) && lvl.layers.length) {
    return (lvl.layers[phaseIdx] || lvl.layers[0]).slots;
  }
  return lvl ? lvl.slots : [];
}

function openDoctorPuzzle() {
  if (window.state) {
    window.state.busy = true;
    window.state.keysHeld = {};
  }

  let modal = document.getElementById('tajMahalDoctorModal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'tajMahalDoctorModal';
  modal.className = 'fixed inset-0 bg-slate-950/92 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-3';
  modal.innerHTML = `
    <div class="w-full max-w-3xl retro-box p-3 sm:p-4 max-h-[94vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-sky-400 bg-slate-900 text-white">
      <div class="flex items-center justify-between border-b-2 border-sky-500/60 pb-1.5 gap-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-sky-300 truncate">TAJ MAHAL ANATOMY CLINIC — 5-TIER ACADEMY</h2>
          <p class="text-[8px] text-slate-300 mt-0.5">Kids Body Parts &rarr; Body Systems &rarr; Cells &amp; Tissues &rarr; Pro Osteology/Myology &rarr; Chief Surgeon</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="docMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[8px] px-2.5 py-1 font-bold">LEVELS</button>
          <button id="closeDoctorBtn" type="button" class="pixel-btn bg-red-600 hover:bg-red-500 text-white text-[10px] px-2.5 py-1 font-bold">X</button>
        </div>
      </div>

      <!-- TIER & LEVEL SELECT VIEW -->
      <div id="docMenuView" class="flex flex-col gap-2.5">
        <div id="docTierTabs" class="flex flex-wrap items-center gap-1.5"></div>
        <div id="docLevelGrid" class="grid grid-cols-2 sm:grid-cols-3 gap-2"></div>
      </div>

      <!-- PUZZLE BOARD VIEW -->
      <div id="docBoardView" class="hidden flex-col gap-2">
        <div class="flex items-center justify-between bg-slate-950 border border-sky-500/50 rounded px-2.5 py-1.5 text-[9px] font-bold gap-2">
          <span id="docLevelTitle" class="text-amber-300 truncate">SYSTEM</span>
          <span id="docProgressText" class="text-emerald-400 shrink-0">PLACED: 0 / 5</span>
          <span class="text-sky-300 shrink-0">TIME: <span id="docTimeLeft">60</span>s</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
          <!-- DIAGRAM BLUEPRINT -->
          <div class="sm:col-span-7 relative bg-slate-950 border-2 border-sky-500/60 rounded min-h-[346px] flex items-center justify-center overflow-hidden">
            <div id="docDiagramWrap" class="w-full flex items-center justify-center pointer-events-none select-none"></div>
            <div id="docUnderLayer" class="absolute inset-0 pointer-events-none opacity-35"></div>
            <div id="docSlotsLayer" class="absolute inset-0"></div>
          </div>

          <!-- BODY PARTS TRAY & ANATOMY FACT -->
          <div class="sm:col-span-5 flex flex-col justify-between gap-2 bg-slate-950/90 border-2 border-slate-700 rounded p-2.5">
            <div>
              <div class="text-[8px] font-bold text-amber-300 mb-1.5">PARTS TRAY (DRAG OR CLICK):</div>
              <div id="docPartsTray" class="grid grid-cols-2 gap-1.5 max-h-[225px] overflow-y-auto pr-0.5"></div>
            </div>
            <div class="bg-slate-900 border border-sky-500/50 rounded p-2 min-h-[68px]">
              <div class="text-[7px] font-bold text-sky-300 mb-0.5">ANATOMY NOTES</div>
              <p id="docFactBox" class="text-[8px] sm:text-[9px] text-slate-200 leading-relaxed">Drag a sprite from the tray and drop it onto its matching glowing slot.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- RESULT VIEW -->
      <div id="docResultView" class="hidden flex-col items-center justify-center gap-3 py-6 text-center bg-slate-950/90 rounded border-2 border-sky-400">
        <h3 id="docResultTitle" class="text-base sm:text-lg font-bold text-emerald-400">EXAM COMPLETE!</h3>
        <p id="docResultStats" class="text-[10px] sm:text-xs text-slate-200 max-w-md"></p>
        <div class="flex items-center gap-2">
          <button id="docRetryBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9px] font-bold px-4 py-2">RETRY</button>
          <button id="docNextBtn" type="button" class="hidden pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[9px] font-bold px-4 py-2">NEXT LEVEL</button>
          <button id="docBackMenuBtn" type="button" class="pixel-btn bg-slate-700 hover:bg-slate-600 text-white text-[9px] font-bold px-4 py-2">ALL LEVELS</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  _doctorState = {
    activeTier: 't1',
    levelIdx: 0,
    phaseIdx: 0,
    placed: new Set(),
    completedLayers: [],
    selectedPart: null,
    mistakes: 0,
    timeLeft: 60,
    timerId: null
  };

  document.getElementById('closeDoctorBtn').onclick = closeDoctorPuzzle;
  document.getElementById('docMenuBtn').onclick = showDoctorMenu;
  document.getElementById('docBackMenuBtn').onclick = showDoctorMenu;
  document.getElementById('docRetryBtn').onclick = () => startDoctorLevel(_doctorState.levelIdx);
  document.getElementById('docNextBtn').onclick = () => startDoctorLevel(Math.min(DOCTOR_LEVELS.length - 1, _doctorState.levelIdx + 1));

  playDoctorBGM();
  showDoctorMenu();
}

function closeDoctorPuzzle() {
  cleanupDoctorDrag();
  stopDoctorTimer();
  stopDoctorBGM();
  const modal = document.getElementById('tajMahalDoctorModal');
  if (modal) modal.remove();
  if (window.state) {
    window.state.busy = false;
    window.state.keysHeld = {};
  }
}

function showDoctorMenu() {
  cleanupDoctorDrag();
  stopDoctorTimer();
  document.getElementById('docMenuView')?.classList.remove('hidden');
  document.getElementById('docBoardView')?.classList.add('hidden');
  document.getElementById('docResultView')?.classList.add('hidden');

  const tabs = document.getElementById('docTierTabs');
  const grid = document.getElementById('docLevelGrid');
  if (!tabs || !grid) return;

  const cleared = getClearedDoctorSystems();
  tabs.innerHTML = '';
  DOCTOR_TIERS.forEach(t => {
    const tierLvls = DOCTOR_LEVELS.filter(l => l.tier === t.id);
    const done = tierLvls.filter(l => cleared.has(l.id)).length;
    const isAct = _doctorState.activeTier === t.id;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pixel-btn text-[8px] px-2.5 py-1.5 font-bold ${
      isAct ? 'bg-amber-400 text-slate-950 border-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600'
    }`;
    b.textContent = `${t.label} (${done}/${tierLvls.length})`;
    b.onclick = () => {
      _doctorState.activeTier = t.id;
      showDoctorMenu();
    };
    tabs.appendChild(b);
  });

  grid.innerHTML = '';
  DOCTOR_LEVELS.forEach((lvl, idx) => {
    if (lvl.tier !== _doctorState.activeTier) return;
    const isCleared = cleared.has(lvl.id);
    const slotCount = lvl.layers ? lvl.layers.reduce((a, ly) => a + ly.slots.length, 0) : lvl.slots.length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pixel-btn p-2.5 flex flex-col items-center justify-center gap-1 text-center ${
      isCleared
        ? 'bg-emerald-950/80 hover:bg-emerald-900/80 border-emerald-400 text-white'
        : 'bg-slate-800 hover:bg-sky-900/60 border-sky-400 text-white'
    }`;
    const modeTag = lvl.hintMode === 'blind' ? 'BLIND' : (lvl.hintMode === 'region' ? 'REGION' : 'KIDS');
    btn.innerHTML = `
      <span class="text-[8px] font-bold ${isCleared ? 'text-emerald-300' : 'text-sky-300'}">${isCleared ? 'CLEARED' : 'LV ' + lvl.level} • ${modeTag}</span>
      <span class="text-[9px] font-bold leading-tight">${lvl.title}</span>
      <span class="text-[7px] text-amber-300">${lvl.subtitle} (${slotCount})</span>
    `;
    btn.onclick = () => startDoctorLevel(idx);
    grid.appendChild(btn);
  });
}

function startDoctorLevel(levelIdx) {
  cleanupDoctorDrag();
  stopDoctorTimer();
  const lvl = DOCTOR_LEVELS[levelIdx] || DOCTOR_LEVELS[0];
  _doctorState.levelIdx = levelIdx;
  _doctorState.activeTier = lvl.tier;
  _doctorState.phaseIdx = 0;
  _doctorState.placed = new Set();
  _doctorState.completedLayers = [];
  _doctorState.selectedPart = null;
  _doctorState.mistakes = 0;
  _doctorState.timeLeft = lvl.timeLimit;

  document.getElementById('docMenuView')?.classList.add('hidden');
  document.getElementById('docResultView')?.classList.add('hidden');
  const bv = document.getElementById('docBoardView');
  if (bv) { bv.classList.remove('hidden'); bv.classList.add('flex'); }

  const diagramWrap = document.getElementById('docDiagramWrap');
  if (diagramWrap) diagramWrap.innerHTML = getDoctorDiagramSVG(lvl.diagram);

  const phaseTitle = lvl.layers ? `${lvl.title} — ${lvl.layers[0].name}` : lvl.title;
  document.getElementById('docLevelTitle').textContent = phaseTitle.toUpperCase();
  document.getElementById('docTimeLeft').textContent = String(_doctorState.timeLeft);
  document.getElementById('docFactBox').textContent = lvl.hintMode === 'blind'
    ? 'PRO BLIND MODE: No slot labels! Drag each sprite to its true anatomical position.'
    : `Drag each ${lvl.title.toLowerCase()} sprite into its matching glowing slot!`;

  renderDoctorBoard();

  _doctorState.timerId = setInterval(() => {
    _doctorState.timeLeft--;
    const tEl = document.getElementById('docTimeLeft');
    if (tEl) tEl.textContent = String(Math.max(0, _doctorState.timeLeft));
    if (_doctorState.timeLeft <= 0) {
      finishDoctorLevel(false);
    }
  }, 1000);
}

function attemptPlaceDoctorPart(targetPart, droppedPart) {
  const partToPlace = droppedPart || _doctorState.selectedPart;
  if (!partToPlace || _doctorState.placed.has(targetPart)) return;

  const factEl = document.getElementById('docFactBox');
  if (partToPlace === targetPart) {
    _doctorState.placed.add(targetPart);
    _doctorState.selectedPart = null;
    if (typeof sfx !== 'undefined') sfx.heal();
    if (factEl) factEl.textContent = getDoctorPartFact(targetPart);
    renderDoctorBoard();

    const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
    const slots = getActiveLevelSlots(lvl, _doctorState.phaseIdx);
    if (_doctorState.placed.size >= slots.length) {
      if (lvl.layers && _doctorState.phaseIdx + 1 < lvl.layers.length) {
        _doctorState.completedLayers.push(slots);
        _doctorState.phaseIdx++;
        _doctorState.placed = new Set();
        const nextLayer = lvl.layers[_doctorState.phaseIdx];
        document.getElementById('docLevelTitle').textContent = `${lvl.title} — ${nextLayer.name}`.toUpperCase();
        if (factEl) factEl.textContent = `LAYER COMPLETE! Now assemble ${nextLayer.name}!`;
        setTimeout(renderDoctorBoard, 400);
      } else {
        setTimeout(() => finishDoctorLevel(true), 450);
      }
    }
  } else {
    _doctorState.mistakes++;
    _doctorState.timeLeft = Math.max(0, _doctorState.timeLeft - 3);
    const tEl = document.getElementById('docTimeLeft');
    if (tEl) tEl.textContent = String(_doctorState.timeLeft);
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    if (factEl) factEl.textContent = 'Not quite! Check the anatomical location (-3s).';
  }
}

let _doctorDragGhost = null;
let _doctorDraggingPart = null;
let _doctorDragMoved = false;
let _doctorDragStartX = 0;
let _doctorDragStartY = 0;

function cleanupDoctorDrag() {
  if (_doctorDragGhost) {
    _doctorDragGhost.remove();
    _doctorDragGhost = null;
  }
  _doctorDraggingPart = null;
  document.querySelectorAll('#docSlotsLayer button[data-part]').forEach(el => {
    el.classList.remove('ring-4', 'ring-sky-300', 'scale-110');
  });
}

function getDoctorSlotUnderPoint(clientX, clientY) {
  const slots = document.querySelectorAll('#docSlotsLayer button[data-part]');
  for (let i = 0; i < slots.length; i++) {
    const el = slots[i];
    const r = el.getBoundingClientRect();
    if (clientX >= r.left - 10 && clientX <= r.right + 10 && clientY >= r.top - 10 && clientY <= r.bottom + 10) {
      return el;
    }
  }
  return null;
}

function startDoctorPointerDrag(e, partName, url) {
  if (e.button !== undefined && e.button !== 0) return;
  e.preventDefault();
  cleanupDoctorDrag();

  _doctorDraggingPart = partName;
  _doctorDragMoved = false;
  _doctorDragStartX = e.clientX;
  _doctorDragStartY = e.clientY;
  _doctorState.selectedPart = partName;

  const ghost = document.createElement('div');
  ghost.className = 'fixed z-[80] pointer-events-none flex items-center gap-1 bg-sky-700/95 border-2 border-amber-300 rounded px-2 py-1 shadow-2xl';
  ghost.style.left = `${e.clientX}px`;
  ghost.style.top = `${e.clientY}px`;
  ghost.style.transform = 'translate(-50%, -50%) scale(1.12)';
  ghost.innerHTML = `<img src="${url}" alt="${partName}" class="w-8 h-8" style="image-rendering:pixelated;" /><span class="text-[8px] font-bold text-white">${partName}</span>`;
  document.body.appendChild(ghost);
  _doctorDragGhost = ghost;

  if (typeof sfx !== 'undefined') sfx.blip();

  const onMove = (ev) => {
    if (!_doctorDragGhost) return;
    if (Math.hypot(ev.clientX - _doctorDragStartX, ev.clientY - _doctorDragStartY) > 5) {
      _doctorDragMoved = true;
    }
    _doctorDragGhost.style.left = `${ev.clientX}px`;
    _doctorDragGhost.style.top = `${ev.clientY}px`;

    const hit = getDoctorSlotUnderPoint(ev.clientX, ev.clientY);
    document.querySelectorAll('#docSlotsLayer button[data-part]').forEach(el => {
      const isHit = el === hit && !_doctorState.placed.has(el.dataset.part);
      el.classList.toggle('ring-4', isHit);
      el.classList.toggle('ring-sky-300', isHit);
      el.classList.toggle('scale-110', isHit);
    });
  };

  const onUp = (ev) => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);

    const dragged = _doctorDraggingPart;
    const hit = getDoctorSlotUnderPoint(ev.clientX, ev.clientY);
    cleanupDoctorDrag();

    if (hit && hit.dataset.part && !_doctorState.placed.has(hit.dataset.part)) {
      attemptPlaceDoctorPart(hit.dataset.part, dragged);
    } else if (!_doctorDragMoved) {
      _doctorState.selectedPart = dragged;
      renderDoctorBoard();
    }
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

function renderDoctorBoard() {
  const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
  const slots = getActiveLevelSlots(lvl, _doctorState.phaseIdx);
  const underLayer = document.getElementById('docUnderLayer');
  const slotsLayer = document.getElementById('docSlotsLayer');
  const tray = document.getElementById('docPartsTray');
  const prog = document.getElementById('docProgressText');
  if (!lvl || !slotsLayer || !tray) return;

  if (prog) prog.textContent = `PLACED: ${_doctorState.placed.size} / ${slots.length}`;

  if (underLayer) {
    underLayer.innerHTML = '';
    _doctorState.completedLayers.forEach(prevSlots => {
      prevSlots.forEach(s => {
        const div = document.createElement('div');
        div.style.left = `${s.x}%`;
        div.style.top = `${s.y}%`;
        div.style.transform = 'translate(-50%, -50%)';
        div.className = 'absolute w-10 h-10 flex items-center justify-center';
        div.innerHTML = `<img src="${getDoctorBodyPartDataURL(s.part)}" alt="" class="w-8 h-8" style="image-rendering:pixelated;" />`;
        underLayer.appendChild(div);
      });
    });
  }

  slotsLayer.innerHTML = '';
  slots.forEach(slot => {
    const isPlaced = _doctorState.placed.has(slot.part);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.part = slot.part;
    btn.style.left = `${slot.x}%`;
    btn.style.top = `${slot.y}%`;
    btn.style.transform = 'translate(-50%, -50%)';
    const isBlind = lvl.hintMode === 'blind';
    btn.className = `absolute ${isBlind && !isPlaced ? 'w-9 h-9 rounded-full' : 'w-11 h-11 rounded-lg'} border-2 flex flex-col items-center justify-center transition ${
      isPlaced
        ? 'bg-emerald-900/90 border-emerald-400'
        : 'bg-slate-900/85 border-amber-400 hover:bg-sky-900/90 animate-pulse'
    }`;

    if (isPlaced) {
      const url = getDoctorBodyPartDataURL(slot.part);
      btn.innerHTML = `<img src="${url}" alt="${slot.part}" class="w-8 h-8" style="image-rendering:pixelated;" />`;
    } else {
      btn.innerHTML = isBlind
        ? `<span class="text-[9px] font-bold text-amber-300">?</span>`
        : `<span class="text-[6px] font-bold text-amber-200 leading-tight px-0.5 text-center">${slot.label}</span>`;
      btn.onclick = () => attemptPlaceDoctorPart(slot.part, null);
    }
    slotsLayer.appendChild(btn);
  });

  tray.innerHTML = '';
  const remaining = slots.filter(s => !_doctorState.placed.has(s.part));
  remaining.forEach(slot => {
    const url = getDoctorBodyPartDataURL(slot.part);
    const zh = DOCTOR_ZH_MAP[slot.part] || '';
    const isSel = _doctorState.selectedPart === slot.part;
    const card = document.createElement('button');
    card.type = 'button';
    card.title = zh ? `${slot.part} (${zh})` : slot.part;
    card.className = `pixel-btn p-1.5 flex items-center gap-1.5 text-left select-none touch-none cursor-grab active:cursor-grabbing ${
      isSel ? 'bg-sky-600 border-amber-300 ring-2 ring-amber-300 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
    }`;
    card.innerHTML = `
      <img src="${url}" alt="${slot.part}" class="w-7 h-7 shrink-0 bg-slate-900 rounded p-0.5 border border-slate-600 pointer-events-none" style="image-rendering:pixelated;" />
      <div class="min-w-0 pointer-events-none">
        <div class="text-[7px] font-bold truncate">${slot.part}</div>
        ${zh ? `<div class="text-[6px] text-amber-300 truncate">${zh}</div>` : ''}
      </div>
    `;
    card.addEventListener('pointerdown', (e) => startDoctorPointerDrag(e, slot.part, url));
    tray.appendChild(card);
  });
}

function finishDoctorLevel(won) {
  cleanupDoctorDrag();
  stopDoctorTimer();
  document.getElementById('docBoardView')?.classList.add('hidden');
  const rv = document.getElementById('docResultView');
  if (rv) { rv.classList.remove('hidden'); rv.classList.add('flex'); }

  const lvl = DOCTOR_LEVELS[_doctorState.levelIdx];
  const titleEl = document.getElementById('docResultTitle');
  const statsEl = document.getElementById('docResultStats');
  const nextBtn = document.getElementById('docNextBtn');

  if (won) {
    markDoctorSystemCleared(lvl.id);
    if (typeof sfx !== 'undefined') sfx.grandVictoryFanfare();
    titleEl.textContent = `${lvl.title.toUpperCase()} COMPLETE!`;
    titleEl.className = 'text-base sm:text-lg font-bold text-emerald-400';
    statsEl.textContent = `Exam cleared with ${_doctorState.timeLeft}s left (${_doctorState.mistakes} mistakes)!`;
    if (_doctorState.levelIdx + 1 < DOCTOR_LEVELS.length) {
      nextBtn?.classList.remove('hidden');
    } else {
      nextBtn?.classList.add('hidden');
    }
  } else {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    titleEl.textContent = 'TIME UP!';
    titleEl.className = 'text-base sm:text-lg font-bold text-rose-400';
    statsEl.textContent = `Out of time on ${lvl.title}. Try again!`;
    nextBtn?.classList.add('hidden');
  }
}

window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._tajMahalWrapped) {
      const orig = window.interactWithFacingNPC;
      window.interactWithFacingNPC = function(...args) {
        if (isTajMahalMap() && window.state && state.playerWorld) {
          const pw = state.playerWorld;
          const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
          const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
          const fx = pw.gridX + dx, fy = pw.gridY + dy;
          if (isTajMahalBlockedTile(fx, fy)) {
            if (typeof sfx !== 'undefined') sfx.npcChime();
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(
                'TAJ MAHAL ANATOMY CLINIC: Step onto the golden medical mat to play the 5-Tier Anatomy Academy!',
                'TAJ MAHAL MONUMENT',
                'INDIA MONUMENT - ANATOMY CLINIC'
              );
            }
            return;
          }
        }
        return orig.apply(this, args);
      };
      window.interactWithFacingNPC._tajMahalWrapped = true;
    }
  }, 280);
});

window.TAJ_MAHAL_PLACEMENT = TAJ_MAHAL_PLACEMENT;
window.isTajMahalBlockedTile = isTajMahalBlockedTile;
window.isTajMahalEntranceTile = isTajMahalEntranceTile;
window.drawTajMahalOnCanvas = drawTajMahalOnCanvas;
window.openDoctorPuzzle = openDoctorPuzzle;
window.closeDoctorPuzzle = closeDoctorPuzzle;
