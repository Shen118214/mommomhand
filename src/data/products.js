export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'MOMMOMHAND 手機編繩',
    subtitle: 'Hand-Braided Crossbody Phone Strap',
    category: 'sling',
    tag: '人氣定番',
    price: 680,
    image: './img/手機編繩.png',
    gallery: ['./img/手機編繩.png', './img/色票.png', './img/客製化手作.png'],
    specs: {
      material: '4mm 戶外級傘繩、霧面合金五金、植鞣皮革標',
      length: '可調節斜背長度（約 110–135 cm）',
      leadTime: '接單手工編織約 5–7 個工作天',
    },
    description:
      '手工多股編織，質感紮實且富有彈性。可調節長度，適合各種身形，為日常穿搭增點層次感。',
  },
  {
    id: 2,
    name: '胖胖杯提繩',
    subtitle: 'Wide-Grip Tumbler Paracord Handle',
    category: 'drink',
    tag: '職人手編',
    price: 450,
    image: './img/胖胖杯提繩.png',
    gallery: ['./img/胖胖杯提繩.png', './img/色票.png', './img/客製化手作.png'],
    specs: {
      material: '雙色傘繩立體編織、防滑定位環、品牌皮標',
      length: '適用市售 700–1000ml 大容量胖胖杯 / 冰霸杯',
      leadTime: '接單手工編織約 3–5 個工作天',
    },
    description:
      '專為大容量胖胖杯設計，加寬提把減輕手部壓力。多色可選，讓喝水也很有型。',
  },
  {
    id: 3,
    name: '飲料提繩',
    subtitle: 'Minimalist Everyday Cup Carrier',
    category: 'drink',
    tag: '日常必備',
    price: 380,
    image: './img/飲料提繩.png',
    gallery: ['./img/飲料提繩.png', './img/色票.png', './img/客製化手作.png'],
    specs: {
      material: '輕量耐磨傘繩、可收納軟式杯套結構',
      length: '適用手搖飲中杯／大杯及超商咖啡杯',
      leadTime: '接單手工編織約 3–5 個工作天',
    },
    description:
      '簡約輕巧的編織提繩，適用於市售大多數手搖飲杯。環保與時尚兼具的小配件。',
  },
  {
    id: 4,
    name: '精緻編織鑰匙圈',
    subtitle: 'Artisan Woven Keychain & Bag Charm',
    category: 'sling',
    tag: '小禮推薦',
    price: 280,
    image: './img/鑰匙圈.png',
    gallery: ['./img/鑰匙圈.png', './img/色票.png', './img/lookbook-atelier.jpg'],
    specs: {
      material: '細緻傘繩平結編織、霧黑／古銅質感旋轉扣環',
      length: '總長約 12–14 cm，輕巧好握',
      leadTime: '現貨 2 日內寄出，客製色約 3–5 個工作天',
    },
    description:
      '細緻的編織工法搭配高品質五金，是鑰匙的最佳夥伴，也是包包上的精緻吊飾。',
  },
  {
    id: 5,
    name: '婚禮小物 / 客製化手作',
    subtitle: 'Bespoke Wedding & Gift Box Editions',
    category: 'custom',
    tag: '客製接單',
    price: 150,
    image: './img/婚禮小物.png',
    gallery: ['./img/婚禮小物.png', './img/lookbook-atelier.jpg', './img/色票.png'],
    specs: {
      material: '牛皮紙禮盒、酒紅緞帶包裝、可指定專屬配色',
      length: '依訂製款式與數量報價，歡迎私訊或下單洽詢',
      leadTime: '大量訂製請提前 2–4 週預約排程',
    },
    description:
      '為特別的時刻留下紀念。提供大量訂製與專屬包裝，傳遞手作的純粹與溫暖。',
  },
  {
    id: 6,
    name: '專屬色票選擇',
    subtitle: 'Curated 12-Tone Paracord Palette Guide',
    category: 'custom',
    tag: '免費選色',
    price: 0,
    image: './img/色票.png',
    gallery: ['./img/色票.png', './img/鑰匙圈.png', './img/客製化手作.png'],
    specs: {
      material: '精選 12 款低飽和大地與莫蘭迪色系傘繩',
      length: '可單色簡約或雙色撞色自由搭配',
      leadTime: '可加入購物車作為選色參考備註',
    },
    description:
      '多款配色供您選擇，打造獨一無二的專屬編繩配件。',
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: './img/hero-craft-1.jpg',
    eyebrow: 'MOMMOMHAND · 2026 HANDCRAFT COLLECTION',
    title: '簡潔有質感的編織美學',
    subtitle:
      '在日常的微光裡，以雙手的溫度逐結編織溫潤耐用的傘繩配件，讓手作靜靜陪伴每一個生活片刻。',
  },
  {
    id: 'slide-2',
    image: './img/hero-craft-2.jpg',
    eyebrow: 'ARTISAN PARACORD · BESPOKE COLOR PALETTE',
    title: '一針一結，織出專屬日常色調',
    subtitle:
      '精選大地與莫蘭迪色系傘繩，搭配霧面五金與皮標細節。從手機編繩、飲品提繩到婚禮客製小物，皆為您親手完成。',
  },
];

export const CATEGORIES = [
  { key: 'all', label: '所有作品', en: 'ALL WORKS' },
  { key: 'sling', label: '手機與隨身', en: 'SLINGS & CHARMS' },
  { key: 'drink', label: '飲品提繩', en: 'CUP CARRIERS' },
  { key: 'custom', label: '婚禮與客製', en: 'GIFTS & PALETTE' },
];

export const CRAFT_STEPS = [
  {
    step: '01',
    title: '挑選作品與色票',
    detail: '加入購物車並於結帳頁選擇蝦皮店到店、超商或自取，填寫色票編號。',
  },
  {
    step: '02',
    title: '複製訂購單私訊 IG',
    detail: '系統自動整理完整訂購明細，一鍵複製後貼到 @mommomhand 私訊確認。',
  },
  {
    step: '03',
    title: '職人逐結手編',
    detail: '確認配色與付款方式後，由媽媽手親手編織、收尾並裝配霧面五金與皮標。',
  },
  {
    step: '04',
    title: '手作包裝寄出',
    detail: '完成品檢後細心包裝寄出，任選 2 件即享免運優惠。',
  },
];
