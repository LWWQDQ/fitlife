const STORAGE_KEY = "fitlife-data-v1";
const APP_VERSION = 3;
const BACKUP_DB_NAME = "fitlife-local-backups";
const BACKUP_STORE_NAME = "snapshots";
const MAX_DAILY_BACKUPS = 14;

const MEALS = {
  breakfast: { label: "早餐", helper: "开启一天的精力", icon: "sunrise" },
  lunch: { label: "午餐", helper: "补充午后精力", icon: "utensils" },
  dinner: { label: "晚餐", helper: "收尾一天的营养", icon: "moon" },
  snack: { label: "加餐", helper: "训练前后的小补充", icon: "apple" }
};

const WORKOUT_TYPES = {
  strength: { label: "力量", icon: "dumbbell" },
  cardio: { label: "有氧", icon: "heart-pulse" },
  run: { label: "跑步", icon: "footprints" },
  cycle: { label: "骑行", icon: "bike" },
  yoga: { label: "拉伸", icon: "activity" },
  other: { label: "其他", icon: "flame" }
};

const FOOD_DATABASE = [
  { name: "鸡胸肉糙米饭", aliases: ["鸡肉糙米饭"], calories: 135, protein: 13.4, carbs: 14.3, fat: 2.9, defaultGrams: 350 },
  { name: "燕麦牛奶碗", aliases: ["牛奶燕麦"], calories: 105, protein: 5.2, carbs: 16.5, fat: 2.3, defaultGrams: 350 },
  { name: "希腊酸奶水果杯", aliases: ["酸奶水果杯"], calories: 70, protein: 5.5, carbs: 9, fat: 1.3, defaultGrams: 300 },
  { name: "清蒸鱼配时蔬", aliases: ["鱼配蔬菜", "清蒸鱼"], calories: 85, protein: 8.3, carbs: 5.2, fat: 3.3, defaultGrams: 460 },
  { name: "鸡胸肉", aliases: ["鸡胸", "鸡脯肉"], calories: 165, protein: 31, carbs: 0, fat: 3.6, defaultGrams: 150 },
  { name: "糙米饭", aliases: ["糙米"], calories: 112, protein: 2.6, carbs: 23, fat: 0.9, defaultGrams: 180 },
  { name: "白米饭", aliases: ["米饭", "大米饭"], calories: 116, protein: 2.6, carbs: 25.9, fat: 0.3, defaultGrams: 180 },
  { name: "鸡蛋", aliases: ["水煮蛋", "煎蛋", "蛋"], calories: 143, protein: 12.6, carbs: 0.7, fat: 9.5, defaultGrams: 55 },
  { name: "燕麦", aliases: ["燕麦片"], calories: 379, protein: 13.2, carbs: 67.7, fat: 6.5, defaultGrams: 50 },
  { name: "牛奶", aliases: ["纯牛奶", "鲜奶"], calories: 54, protein: 3, carbs: 4.8, fat: 3.2, defaultGrams: 250 },
  { name: "希腊酸奶", aliases: ["无糖希腊酸奶"], calories: 97, protein: 9, carbs: 4, fat: 5, defaultGrams: 150 },
  { name: "酸奶", aliases: ["无糖酸奶"], calories: 63, protein: 5.3, carbs: 7, fat: 1.5, defaultGrams: 150 },
  { name: "瘦牛肉", aliases: ["牛肉"], calories: 180, protein: 26, carbs: 0, fat: 8, defaultGrams: 150 },
  { name: "三文鱼", aliases: ["鲑鱼"], calories: 208, protein: 20, carbs: 0, fat: 13, defaultGrams: 150 },
  { name: "虾仁", aliases: ["虾", "大虾"], calories: 99, protein: 24, carbs: 0.2, fat: 0.3, defaultGrams: 120 },
  { name: "豆腐", aliases: ["北豆腐", "嫩豆腐"], calories: 84, protein: 8.1, carbs: 3.4, fat: 4.8, defaultGrams: 150 },
  { name: "红薯", aliases: ["地瓜"], calories: 86, protein: 1.6, carbs: 20.1, fat: 0.1, defaultGrams: 180 },
  { name: "土豆", aliases: ["马铃薯"], calories: 77, protein: 2, carbs: 17, fat: 0.1, defaultGrams: 180 },
  { name: "西兰花", aliases: ["花椰菜"], calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, defaultGrams: 150 },
  { name: "苹果", aliases: [], calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, defaultGrams: 180 },
  { name: "香蕉", aliases: [], calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, defaultGrams: 120 },
  { name: "全麦面包", aliases: ["全麦吐司"], calories: 247, protein: 13, carbs: 41, fat: 4.2, defaultGrams: 70 },
  { name: "牛油果", aliases: ["鳄梨"], calories: 160, protein: 2, carbs: 8.5, fat: 14.7, defaultGrams: 100 },
  { name: "杏仁", aliases: ["坚果"], calories: 579, protein: 21, carbs: 22, fat: 50, defaultGrams: 25 },
  { name: "熟面条", aliases: ["面条", "挂面"], calories: 138, protein: 4.5, carbs: 25, fat: 2.1, defaultGrams: 200 }
];

const FOOD_PRESETS = [
  { title: "鸡胸肉糙米饭", grams: 350, type: "lunch", time: "12:20" },
  { title: "燕麦牛奶碗", grams: 350, type: "breakfast", time: "08:10" },
  { title: "希腊酸奶水果杯", grams: 300, type: "snack", time: "16:00" },
  { title: "清蒸鱼配时蔬", grams: 460, type: "dinner", time: "19:00" }
];

const WORKOUT_PRESETS = [
  {
    title: "全身力量训练",
    type: "strength",
    duration: 50,
    note: "",
    exercises: [
      { name: "深蹲", weight: "", sets: 3, reps: 10 },
      { name: "卧推", weight: "", sets: 3, reps: 10 },
      { name: "杠铃划船", weight: "", sets: 3, reps: 10 }
    ]
  },
  { title: "轻松慢跑", type: "run", duration: 35, note: "保持轻松配速", exercises: [] },
  { title: "下班快走", type: "cardio", duration: 30, note: "", exercises: [] },
  {
    title: "舒展拉伸",
    type: "yoga",
    duration: 20,
    note: "肩颈、髋部与腿后侧",
    exercises: [{ name: "全身拉伸", weight: "", sets: 3, reps: 10 }]
  }
];

const ACTIVITY_LEVELS = {
  sedentary: { label: "久坐少动", description: "久坐工作，几乎不运动", factor: 1.2 },
  light: { label: "轻度活动", description: "每周运动 1-3 次", factor: 1.375 },
  moderate: { label: "中度活动", description: "每周运动 3-5 次", factor: 1.55 },
  high: { label: "高度活动", description: "每周运动 6-7 次", factor: 1.725 },
  veryHigh: { label: "极高活动", description: "高强度训练或体力工作", factor: 1.9 }
};

const GOAL_PRESETS = {
  recomp: {
    label: "增肌减脂",
    short: "15% 缺口 · 高蛋白",
    calorieFactor: 0.85,
    proteinPerKg: 2.0,
    fatPerKg: 0.8,
    note: "用温和热量缺口配合高蛋白和力量训练，适合训练新手或体脂较高的人。身体重组通常比单独减脂或增肌更慢。"
  },
  lose: {
    label: "减脂",
    short: "20% 缺口",
    calorieFactor: 0.8,
    proteinPerKg: 1.8,
    fatPerKg: 0.75,
    note: "用中等热量缺口降低体重，同时保留较高蛋白质和抗阻训练，尽量减少肌肉流失。"
  },
  keep: {
    label: "保持",
    short: "接近维持消耗",
    calorieFactor: 1,
    proteinPerKg: 1.6,
    fatPerKg: 0.8,
    note: "让摄入接近每日总消耗，适合维持体重、巩固习惯或暂不设定体重方向。"
  },
  gain: {
    label: "增肌",
    short: "10% 盈余",
    calorieFactor: 1.1,
    proteinPerKg: 1.8,
    fatPerKg: 0.8,
    note: "用小幅热量盈余支持肌肉增长，配合渐进超负荷训练，尽量减少不必要的脂肪增加。"
  }
};

const ICONS = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  settings: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5 12 2C11.5 5 10 7.9 8 9.5S5 13 5 15a7 7 0 0 0 7 7Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  "trending-down": '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
  "trending-up": '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
  sparkles: '<path d="m12 3-1.3 3.7L7 8l3.7 1.3L12 13l1.3-3.7L17 8l-3.7-1.3Z"/><path d="m5 14-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7Z"/><path d="m19 14-.7 2.3L16 17l2.3.7L19 20l.7-2.3L22 17l-2.3-.7Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M3 11h18"/>',
  apple: '<path d="M12 7c-1.2-2.5-4.4-2-5.6.5C4.8 10.5 6.5 19 10 20c1 .3 1.4-.4 2-.4s1 .7 2 .4c3.5-1 5.2-9.5 3.6-12.5C16.4 5 13.2 4.5 12 7Z"/><path d="M12 7c.2-2.5 1.8-4 4-4"/>',
  sunrise: '<path d="M12 2v4"/><path d="m4.9 6.9 2.8 2.8"/><path d="m19.1 6.9-2.8 2.8"/><path d="M2 18h20"/><path d="M5 14a7 7 0 0 1 14 0"/><path d="M8 22h8"/>',
  moon: '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>',
  "heart-pulse": '<path d="M19 14c1.4-1.4 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5.4 5.5 5.5 0 0 0 2 8.5c0 2.3 1.6 4.1 3 5.5l7 7Z"/><path d="M3.2 12H8l1.5-3 3 6 1.5-3h6.8"/>',
  footprints: '<path d="M4 16c0-1.5.6-2.5 1.4-2.7.8-.2 1.6.5 1.8 1.5.2 1-.1 2.3-1 3.2-.7.7-2.2 1.4-2.2-.1V16Z"/><path d="M6 11c-.9-.7-1.5-1.8-1.2-2.8.2-.8.9-1.3 1.6-1.1.8.2 1.3 1.1 1.2 2.1 0 .9-.5 1.8-1.6 1.8Z"/><path d="M14.5 20c0-1.5.6-2.5 1.4-2.7.8-.2 1.6.5 1.8 1.5.2 1-.1 2.3-1 3.2-.7.7-2.2 1.4-2.2-.1V20Z"/><path d="M16.5 15c-.9-.7-1.5-1.8-1.2-2.8.2-.8.9-1.3 1.6-1.1.8.2 1.3 1.1 1.2 2.1 0 .9-.5 1.8-1.6 1.8Z"/><path d="M11 12c0-2 .9-3.4 2-3.6 1.1-.2 2 .7 2.2 2 .2 1.4-.3 2.9-1.3 3.8-.8.7-2.9 1.3-2.9-.7V12Z"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-4-3 4-2 2 4h3l-3 4.5"/><path d="m9 9-3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  "shield-check": '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/>',
  "circle-check": '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'
};

function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.activity}</svg>`;
}

function uid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function toISO(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromISO(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function todayISO() {
  return toISO(new Date());
}

function shiftISO(value, days) {
  const date = fromISO(value);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

function formatLongDate(value) {
  const date = fromISO(value);
  const weekday = new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(date);
  return `${date.getMonth() + 1}月${date.getDate()}日 · ${weekday}`;
}

function formatShortDate(value) {
  const date = fromISO(value);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function relativeDate(value) {
  const today = todayISO();
  if (value === today) return "今天";
  if (value === shiftISO(today, -1)) return "昨天";
  if (value === shiftISO(today, 1)) return "明天";
  return formatShortDate(value);
}

function getLastDates(count) {
  const dates = [];
  for (let index = count - 1; index >= 0; index -= 1) {
    dates.push(shiftISO(todayISO(), -index));
  }
  return dates;
}

function numberValue(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function sum(items, key) {
  return items.reduce((total, item) => total + numberValue(item[key]), 0);
}

function defaultState() {
  const now = new Date().toISOString();
  return {
    version: APP_VERSION,
    onboarded: false,
    meta: {
      createdAt: now,
      updatedAt: now
    },
    profile: {
      name: "",
      sex: "unspecified",
      age: 28,
      height: 170,
      activityLevel: "light",
      goalMode: "recomp",
      autoUpdateGoals: true,
      calorieGoal: 2100,
      proteinGoal: 120,
      carbGoal: 245,
      fatGoal: 70,
      waterGoal: 2000,
      weeklyWorkoutGoal: 4
    },
    meals: [],
    workouts: [],
    weights: [],
    water: {}
  };
}

function migrateState(raw) {
  const source = raw && typeof raw === "object" ? { ...raw } : {};
  const sourceVersion = numberValue(source.version, 1);

  // Each migration keeps existing records and only fills new fields with compatible defaults.
  if (sourceVersion < 2) {
    source.profile = {
      sex: "unspecified",
      age: 28,
      activityLevel: "light",
      goalMode: "recomp",
      ...(source.profile || {})
    };
  }

  source.version = APP_VERSION;
  return source;
}

function normalizeState(raw) {
  const fallback = defaultState();
  if (!raw || typeof raw !== "object") return fallback;
  const migrated = migrateState(raw);
  const normalized = {
    version: APP_VERSION,
    onboarded: Boolean(migrated.onboarded),
    meta: { ...fallback.meta, ...(migrated.meta || {}) },
    profile: { ...fallback.profile, ...(migrated.profile || {}) },
    meals: Array.isArray(migrated.meals) ? migrated.meals.map((meal) => ({ ...meal })) : [],
    workouts: Array.isArray(migrated.workouts)
      ? migrated.workouts.map((workout) => ({
          ...workout,
          exercises: Array.isArray(workout.exercises) ? workout.exercises : []
        }))
      : [],
    weights: Array.isArray(migrated.weights) ? migrated.weights : [],
    water: migrated.water && typeof migrated.water === "object" ? migrated.water : {}
  };

  if (normalized.profile.autoUpdateGoals !== false && normalized.weights.length) {
    const latestWeight = [...normalized.weights].sort((a, b) => a.date.localeCompare(b.date)).at(-1);
    const recommendations = calculateRecommendations({
      sex: normalized.profile.sex,
      age: normalized.profile.age,
      height: normalized.profile.height,
      weight: numberValue(latestWeight?.weight, 65),
      activityLevel: normalized.profile.activityLevel,
      goalMode: normalized.profile.goalMode
    });
    normalized.profile.calorieGoal = recommendations.calorieTarget;
    normalized.profile.proteinGoal = recommendations.protein;
    normalized.profile.carbGoal = recommendations.carb;
    normalized.profile.fatGoal = recommendations.fat;
  }

  return normalized;
}

let backupDbPromise = null;

function openBackupDb() {
  if (!("indexedDB" in globalThis)) {
    return Promise.reject(new Error("IndexedDB unavailable"));
  }
  if (!backupDbPromise) {
    backupDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(BACKUP_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(BACKUP_STORE_NAME)) {
          database.createObjectStore(BACKUP_STORE_NAME, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Cannot open backup database"));
      request.onblocked = () => reject(new Error("Backup database blocked"));
    });
  }
  return backupDbPromise;
}

async function getBackupRecord(id) {
  const database = await openBackupDb();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readonly");
    const request = transaction.objectStore(BACKUP_STORE_NAME).get(id);
    let result = null;
    request.onsuccess = () => {
      result = request.result || null;
    };
    transaction.oncomplete = () => resolve(result);
    transaction.onerror = () => reject(transaction.error || request.error);
    transaction.onabort = () => reject(transaction.error || request.error);
  });
}

async function putBackupRecord(record) {
  const database = await openBackupDb();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    transaction.objectStore(BACKUP_STORE_NAME).put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function pruneDailyBackups() {
  const database = await openBackupDb();
  const keys = await new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readonly");
    const request = transaction.objectStore(BACKUP_STORE_NAME).getAllKeys();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
  const dailyKeys = keys
    .map(String)
    .filter((key) => key.startsWith("day:"))
    .sort();
  const staleKeys = dailyKeys.slice(0, Math.max(dailyKeys.length - MAX_DAILY_BACKUPS, 0));
  if (!staleKeys.length) return;

  await new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    const store = transaction.objectStore(BACKUP_STORE_NAME);
    staleKeys.forEach((key) => store.delete(key));
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

let backupWriteQueue = Promise.resolve();

function mirrorLocalBackup(value) {
  const savedAt = Date.now();
  const snapshot = JSON.parse(JSON.stringify(value));
  backupWriteQueue = backupWriteQueue
    .catch(() => {})
    .then(async () => {
      await putBackupRecord({
        id: "latest",
        kind: "latest",
        savedAt,
        state: snapshot
      });
      await putBackupRecord({
        id: `day:${todayISO()}`,
        kind: "daily",
        savedAt,
        date: todayISO(),
        state: snapshot
      });
      await pruneDailyBackups();
      backupStatus.available = true;
      backupStatus.lastSavedAt = savedAt;
    });
  return backupWriteQueue;
}

async function saveMigrationBackup(raw, fromVersion) {
  try {
    await putBackupRecord({
      id: `migration:${fromVersion}-to-${APP_VERSION}:${Date.now()}`,
      kind: "migration",
      savedAt: Date.now(),
      fromVersion,
      toVersion: APP_VERSION,
      state: JSON.parse(JSON.stringify(raw))
    });
  } catch {
    // Migration continues because the normalized state is also written to both primary stores.
  }
}

async function clearLocalBackups() {
  const database = await openBackupDb();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    transaction.objectStore(BACKUP_STORE_NAME).clear();
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
  backupStatus.available = false;
  backupStatus.lastSavedAt = null;
}

function writeLocalSnapshot(value) {
  const payload = JSON.stringify(value);
  localStorage.setItem(STORAGE_KEY, payload);
  if (localStorage.getItem(STORAGE_KEY) !== payload) {
    throw new Error("Local snapshot verification failed");
  }
}

async function loadInitialState() {
  let stored = null;
  let parsed = null;
  let latestBackup = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
    if (stored) parsed = JSON.parse(stored);
  } catch {
    parsed = null;
  }
  try {
    latestBackup = await getBackupRecord("latest");
  } catch {
    backupStatus.available = false;
  }

  if (parsed && typeof parsed === "object") {
    const localUpdatedAt = Date.parse(parsed.meta?.updatedAt || "") || 0;
    const backupUpdatedAt = Date.parse(latestBackup?.state?.meta?.updatedAt || "") || 0;
    if (latestBackup?.state && backupUpdatedAt > localUpdatedAt) {
      const recovered = normalizeState(latestBackup.state);
      backupStatus.restored = true;
      backupStatus.lastSavedAt = latestBackup.savedAt || null;
      try {
        writeLocalSnapshot(recovered);
      } catch {
        // The backup remains authoritative when the primary store cannot be written.
      }
      return recovered;
    }

    const sourceVersion = numberValue(parsed.version, 1);
    if (sourceVersion < APP_VERSION) {
      await saveMigrationBackup(parsed, sourceVersion);
    }
    const normalized = normalizeState(parsed);
    try {
      writeLocalSnapshot(normalized);
    } catch {
      // IndexedDB remains available as the secondary copy.
    }
    try {
      await mirrorLocalBackup(normalized);
    } catch {
      backupStatus.available = false;
    }
    return normalized;
  }

  if (latestBackup?.state) {
    const recovered = normalizeState(latestBackup.state);
    backupStatus.restored = true;
    backupStatus.lastSavedAt = latestBackup.savedAt || null;
    try {
      writeLocalSnapshot(recovered);
    } catch {
      // The in-memory copy is still returned and will be retried on the next save.
    }
    return recovered;
  }

  return defaultState();
}

let backupStatus = {
  available: false,
  lastSavedAt: null,
  restored: false
};
let state = await loadInitialState();
let activeDate = todayISO();
let currentRoute = "dashboard";
let deferredInstallPrompt = null;
let toastAction = null;
let toastTimer = null;

function saveState() {
  state.meta = {
    ...(state.meta || {}),
    updatedAt: new Date().toISOString()
  };
  let localSaved = true;
  try {
    writeLocalSnapshot(state);
  } catch {
    localSaved = false;
  }

  backupStatus.available = "indexedDB" in globalThis;
  backupStatus.lastSavedAt = Date.now();
  const mirror = mirrorLocalBackup(state);
  if (!localSaved) {
    mirror
      .then(() => showToast("主存储异常，已写入设备独立备份"))
      .catch(() => showToast("保存失败，请立即在设置中导出备份"));
  } else {
    mirror.catch(() => {
      backupStatus.available = false;
    });
  }
}

function routeFromHash() {
  const route = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ["dashboard", "diet", "training", "body", "settings"].includes(route)
    ? route
    : "dashboard";
}

function navigate(route) {
  if (routeFromHash() === route) {
    currentRoute = route;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    location.hash = route;
  }
}

function getMealsFor(date) {
  return state.meals.filter((meal) => meal.date === date);
}

function getWorkoutsFor(date) {
  return state.workouts.filter((workout) => workout.date === date);
}

function nutritionFor(date) {
  const meals = getMealsFor(date);
  return {
    meals,
    calories: sum(meals, "calories"),
    protein: sum(meals, "protein"),
    carbs: sum(meals, "carbs"),
    fat: sum(meals, "fat")
  };
}

function workoutTotals(workouts) {
  return {
    count: workouts.length,
    minutes: sum(workouts, "duration"),
    calories: sum(workouts, "calories")
  };
}

function sortedMealsByDate() {
  return [...state.meals].sort((a, b) =>
    `${b.date}T${b.time || "00:00"}`.localeCompare(`${a.date}T${a.time || "00:00"}`)
  );
}

function sortedWorkouts() {
  return [...state.workouts].sort((a, b) => b.date.localeCompare(a.date));
}

function sortedWeights() {
  return [...state.weights].sort((a, b) => a.date.localeCompare(b.date));
}

function roundTo(value, step) {
  return Math.round(value / step) * step;
}

function calculateRecommendations({
  sex = "unspecified",
  age = 28,
  height = 170,
  weight = 65,
  activityLevel = "light",
  goalMode = "recomp"
}) {
  const safeWeight = clamp(numberValue(weight, 65), 30, 350);
  const safeHeight = clamp(numberValue(height, 170), 100, 230);
  const safeAge = clamp(numberValue(age, 28), 16, 100);
  const activity = ACTIVITY_LEVELS[activityLevel] || ACTIVITY_LEVELS.light;
  const mode = GOAL_PRESETS[goalMode] || GOAL_PRESETS.recomp;
  const sexOffset = sex === "male" ? 5 : sex === "female" ? -161 : -78;

  // Mifflin-St Jeor estimates resting energy; the activity factor estimates total daily expenditure.
  const bmr = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + sexOffset;
  const tdee = bmr * activity.factor;
  const minimumCalories = sex === "male" ? 1500 : sex === "female" ? 1200 : 1350;
  const rawCalories = tdee * mode.calorieFactor;
  const calorieTarget = Math.max(minimumCalories, roundTo(rawCalories, 10));
  const minimumApplied = rawCalories < minimumCalories;
  const deficit = Math.round(tdee - calorieTarget);
  const protein = roundTo(clamp(safeWeight * mode.proteinPerKg, 40, 300), 5);
  let fat = roundTo(
    clamp(Math.max(safeWeight * mode.fatPerKg, (calorieTarget * 0.2) / 9), 35, 200),
    5
  );
  let carbCalories = calorieTarget - protein * 4 - fat * 9;
  if (carbCalories < 200) {
    fat = Math.max(35, roundTo((calorieTarget - protein * 4 - 200) / 9, 5));
    carbCalories = calorieTarget - protein * 4 - fat * 9;
  }
  const carb = Math.max(50, roundTo(carbCalories / 4, 5));

  return {
    sex,
    age: safeAge,
    height: safeHeight,
    weight: safeWeight,
    activityLevel,
    goalMode,
    activityFactor: activity.factor,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calorieTarget,
    deficit,
    protein,
    carb,
    fat,
    minimumApplied
  };
}

function normalizeFoodText(value = "") {
  return String(value).toLowerCase().replace(/[\s\-_/\\（）()]/g, "");
}

function findFoodEstimate(name) {
  const normalizedName = normalizeFoodText(name);
  if (!normalizedName) return null;
  const candidates = FOOD_DATABASE.flatMap((food) =>
    [food.name, ...(food.aliases || [])].map((term) => ({
      food,
      term: normalizeFoodText(term)
    }))
  ).sort((a, b) => b.term.length - a.term.length);
  return candidates.find(({ term }) => normalizedName.includes(term))?.food || null;
}

function estimateFoodNutrition(name, grams) {
  const food = findFoodEstimate(name);
  const safeGrams = clamp(numberValue(grams), 0, 5000);
  if (!food || !safeGrams) return null;
  const ratio = safeGrams / 100;
  return {
    food,
    grams: safeGrams,
    calories: Math.round(food.calories * ratio),
    protein: Math.round(food.protein * ratio * 10) / 10,
    carbs: Math.round(food.carbs * ratio * 10) / 10,
    fat: Math.round(food.fat * ratio * 10) / 10
  };
}

const WORKOUT_METS = {
  strength: 4.8,
  cardio: 6,
  run: 8.3,
  cycle: 7,
  yoga: 3,
  other: 4.5
};

function estimateWorkoutCalories({ type = "other", duration = 0, exercises = [], bodyWeight = 65 }) {
  const minutes = clamp(numberValue(duration), 0, 600);
  const weight = clamp(numberValue(bodyWeight, 65), 30, 350);
  const rows = Array.isArray(exercises) ? exercises : [];
  const setCount = rows.reduce((total, exercise) => total + Math.max(numberValue(exercise.sets), 0), 0);
  const volume = rows.reduce(
    (total, exercise) =>
      total +
      Math.max(numberValue(exercise.weight), 0) *
        Math.max(numberValue(exercise.reps), 0) *
        Math.max(numberValue(exercise.sets), 0),
    0
  );
  let met = WORKOUT_METS[type] || WORKOUT_METS.other;

  if (type === "strength" && rows.length) {
    const volumePerKg = volume / weight;
    met += clamp((volumePerKg / 80) * 0.9, 0, 1.8);
    met += clamp((setCount - 6) * 0.025, 0, 0.25);
  } else if ((type === "run" || type === "cycle" || type === "cardio") && rows.length) {
    met += clamp(rows.length * 0.08, 0, 0.35);
  }

  const calories = (met * 3.5 * weight * minutes) / 200;
  return {
    calories: Math.max(0, roundTo(calories, 5)),
    met: Math.round(met * 100) / 100,
    volume: Math.round(volume),
    setCount
  };
}

function recommendationMarkup(result, { estimatedWeight = false, autoSync = false } = {}) {
  const mode = GOAL_PRESETS[result.goalMode] || GOAL_PRESETS.recomp;
  const energyBalance =
    result.deficit > 0
      ? `每日缺口约 ${result.deficit} 千卡`
      : result.deficit < 0
        ? `每日盈余约 ${Math.abs(result.deficit)} 千卡`
        : "摄入接近每日总消耗";
  const sexLabel = { male: "男性公式", female: "女性公式", unspecified: "性别常数取中值" }[result.sex];

  return `
    <div class="recommendation-box">
      <div class="rec-head">
        <div>
          <span class="rec-kicker">${escapeHTML(mode.label)} · 科学估算</span>
          <strong class="rec-balance">${escapeHTML(energyBalance)}</strong>
        </div>
        <div class="rec-target">
          <span>建议每日摄入</span>
          <strong>${result.calorieTarget} <small>千卡</small></strong>
        </div>
      </div>
      <div class="rec-metrics">
        <div><span>基础代谢 BMR</span><strong>${result.bmr} 千卡</strong></div>
        <div><span>每日总消耗 TDEE</span><strong>${result.tdee} 千卡</strong></div>
        <div><span>活动系数</span><strong>× ${result.activityFactor.toFixed(3)}</strong></div>
      </div>
      <div class="rec-macros">
        <span><b>蛋白质</b> ${result.protein} g</span>
        <span><b>碳水</b> ${result.carb} g</span>
        <span><b>脂肪</b> ${result.fat} g</span>
      </div>
      <p class="rec-note">${escapeHTML(mode.note)}</p>
      <p class="rec-source">按 Mifflin-St Jeor 公式估算：${sexLabel}，${result.age} 岁，${result.height} cm，${result.weight.toFixed(1)} kg。${autoSync ? " 已开启自动同步，下面的每日目标会跟随计算结果。" : " 当前使用手动目标。"}${estimatedWeight ? " 当前没有体重记录，暂按 65 kg 估算。" : ""}${result.minimumApplied ? " 已应用最低摄入保护，实际缺口可能小于目标比例。" : ""}</p>
    </div>
  `;
}

function readRecommendationInputs(form) {
  const isProfileForm = form.getAttribute("id") === "profile-form";
  const weightInput = form.elements.weight;
  const latestWeight = numberValue(sortedWeights().at(-1)?.weight, 65);
  const weight = weightInput ? numberValue(weightInput.value, latestWeight) : latestWeight;
  return {
    sex: form.elements.sex?.value || "unspecified",
    age: numberValue(form.elements.age?.value, 28),
    height: numberValue(form.elements.height?.value, 170),
    weight,
    activityLevel: form.elements.activityLevel?.value || "light",
    goalMode: isProfileForm
      ? form.elements.goalMode?.value || "recomp"
      : form.elements.goal?.value || "recomp",
    estimatedWeight: !weightInput && sortedWeights().length === 0
  };
}

function updateRecommendationPreview(form) {
  if (!form) return null;
  const preview = form.querySelector("[data-recommendation-preview]");
  if (!preview) return null;
  const inputs = readRecommendationInputs(form);
  const autoSync =
    form.getAttribute("id") === "profile-form" && form.elements.autoUpdateGoals
      ? form.elements.autoUpdateGoals.checked
      : true;
  if (!inputs.weight || !inputs.height || !inputs.age) {
    preview.innerHTML = '<div class="recommendation-box recommendation-empty">填写身高、体重和年龄后，这里会显示推荐摄入量。</div>';
    return null;
  }
  const result = calculateRecommendations(inputs);
  preview.innerHTML = recommendationMarkup(result, {
    estimatedWeight: inputs.estimatedWeight,
    autoSync
  });
  if (form.getAttribute("id") === "profile-form" && autoSync) {
    fillGoalFieldsFromRecommendation(form, result);
  }
  return result;
}

function fillGoalFieldsFromRecommendation(form, result) {
  if (!form?.elements.calorieGoal || !result) return;
  form.elements.calorieGoal.value = result.calorieTarget;
  form.elements.proteinGoal.value = result.protein;
  form.elements.carbGoal.value = result.carb;
  form.elements.fatGoal.value = result.fat;
}

function applyRecommendationToForm(form) {
  if (!form) return;
  const result = updateRecommendationPreview(form);
  if (!result) return;
  fillGoalFieldsFromRecommendation(form, result);
  showToast("已按当前身体数据填入推荐摄入量");
}

function firstName() {
  const name = String(state.profile.name || "").trim();
  return name || "朋友";
}

function initials() {
  return firstName().trim().slice(0, 1).toUpperCase() || "F";
}

function macroPercent(value, goal) {
  if (!goal) return 0;
  return clamp(Math.round((value / goal) * 100), 0, 100);
}

function renderRing(value, label, caption) {
  const safeValue = clamp(Math.round(value), 0, 100);
  return `
    <div class="ring-wrap">
      <div class="progress-ring" style="--value:${safeValue}">
        <div class="ring-center">
          <span class="ring-value">${safeValue}%</span>
          <span class="ring-label">${escapeHTML(label)}</span>
        </div>
      </div>
      <div class="ring-caption">${caption}</div>
    </div>
  `;
}

function renderMacros(nutrition, dark = false) {
  const profile = state.profile;
  const items = [
    { key: "protein", name: "蛋白质", value: nutrition.protein, goal: profile.proteinGoal },
    { key: "carb", name: "碳水", value: nutrition.carbs, goal: profile.carbGoal },
    { key: "fat", name: "脂肪", value: nutrition.fat, goal: profile.fatGoal }
  ];

  if (!dark) {
    return items
      .map(
        (item) => `
          <div class="stat-row">
            <div class="stat-row-head">
              <span>${item.name}</span>
              <strong>${Math.round(item.value)} / ${Math.round(item.goal)} g</strong>
            </div>
            <div class="mini-progress">
              <span class="${item.key}" style="width:${macroPercent(item.value, item.goal)}%"></span>
            </div>
          </div>
        `
      )
      .join("");
  }

  return items
    .map(
      (item) => `
        <div class="macro-item">
          <div class="macro-head">
            <span class="macro-name"><i class="macro-dot ${item.key}"></i>${item.name}</span>
            <span class="macro-value">${Math.round(item.value)} / ${Math.round(item.goal)} g</span>
          </div>
          <div class="macro-track">
            <div class="macro-fill ${item.key}" style="width:${macroPercent(item.value, item.goal)}%"></div>
          </div>
        </div>
      `
    )
    .join("");
}

function renderWeekBars(values, labels, todayIndex = 6, unit = "") {
  const max = Math.max(...values, 1);
  return `
    <div class="week-bars">
      ${values
        .map((value, index) => {
          const height = value > 0 ? Math.max(7, Math.round((value / max) * 100)) : 3;
          return `
            <div class="week-bar-col ${index === todayIndex ? "today" : ""}">
              <span class="week-bar-val">${value ? `${Math.round(value)}${unit}` : ""}</span>
              <div class="week-bar-track">
                <div class="week-bar-fill" style="height:${height}%"></div>
              </div>
              <span class="week-bar-day">${escapeHTML(labels[index])}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function svgWeightChart(weights, compact = false) {
  const points = [...weights].sort((a, b) => a.date.localeCompare(b.date)).slice(compact ? -10 : -18);
  if (points.length < 2) {
    return compact
      ? '<div class="chart-empty-mini">记录两次体重后，这里会显示趋势</div>'
      : "";
  }

  const width = 560;
  const height = compact ? 142 : 250;
  const padding = compact ? { top: 14, right: 12, bottom: 20, left: 12 } : { top: 20, right: 22, bottom: 34, left: 42 };
  const values = points.map((point) => numberValue(point.weight));
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const range = Math.max(rawMax - rawMin, 1.5);
  const min = rawMin - range * 0.22;
  const max = rawMax + range * 0.22;
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const coordinates = points.map((point, index) => {
    const x = padding.left + (points.length === 1 ? plotWidth / 2 : (index / (points.length - 1)) * plotWidth);
    const y = padding.top + ((max - numberValue(point.weight)) / (max - min)) * plotHeight;
    return { x, y, point };
  });
  const path = coordinates.map((entry, index) => `${index === 0 ? "M" : "L"} ${entry.x.toFixed(1)} ${entry.y.toFixed(1)}`).join(" ");
  const gridCount = compact ? 2 : 4;
  const grid = Array.from({ length: gridCount + 1 }, (_, index) => {
    const y = padding.top + (index / gridCount) * plotHeight;
    const value = max - (index / gridCount) * (max - min);
    return `
      <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#e6ece8" stroke-width="1" stroke-dasharray="4 5"/>
      ${compact ? "" : `<text x="${padding.left - 8}" y="${y + 3}" text-anchor="end" fill="#819089" font-size="9">${value.toFixed(1)}</text>`}
    `;
  }).join("");
  const dots = coordinates
    .map(
      (entry, index) => `
        <circle cx="${entry.x}" cy="${entry.y}" r="${index === coordinates.length - 1 ? 5 : 3.5}" fill="#ffffff" stroke="#2f7d5b" stroke-width="${index === coordinates.length - 1 ? 3.2 : 2.2}"/>
        ${
          compact
            ? ""
            : `<text x="${entry.x}" y="${height - 10}" text-anchor="middle" fill="#819089" font-size="9">${fromISO(entry.point.date).getMonth() + 1}/${fromISO(entry.point.date).getDate()}</text>`
        }
      `
    )
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="体重趋势图" preserveAspectRatio="none">
      ${grid}
      <path d="${path}" fill="none" stroke="#2f7d5b" stroke-width="${compact ? 3 : 3.5}" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>
  `;
}

function renderSidebar() {
  const navItems = [
    { route: "dashboard", label: "今日", icon: "home" },
    { route: "diet", label: "饮食", icon: "utensils" },
    { route: "training", label: "训练", icon: "dumbbell" },
    { route: "body", label: "身体", icon: "scale" },
    { route: "settings", label: "设置", icon: "settings" }
  ];
  const weekDates = getLastDates(7);
  const weeklyWorkouts = state.workouts.filter((item) => weekDates.includes(item.date));
  const weeklyTotals = workoutTotals(weeklyWorkouts);
  const goal = Math.max(numberValue(state.profile.weeklyWorkoutGoal, 4), 1);

  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">F</div>
        <div>
          <div class="brand-name">FitLife</div>
          <div class="brand-tagline">轻量健身饮食记录</div>
        </div>
      </div>
      <nav class="sidebar-nav" aria-label="主导航">
        ${navItems
          .map(
            (item) => `
              <button class="nav-item ${currentRoute === item.route ? "active" : ""}" data-action="navigate" data-route="${item.route}">
                ${icon(item.icon, "nav-icon")}
                <span class="nav-label">${item.label}</span>
              </button>
            `
          )
          .join("")}
      </nav>
      <div class="sidebar-spacer"></div>
      <div class="sidebar-note">
        <div class="sidebar-note-label">${icon("trophy")}本周训练</div>
        <strong>${weeklyTotals.count} / ${goal} 次</strong>
        <p>${weeklyTotals.count ? `已累计 ${weeklyTotals.minutes} 分钟，继续保持节奏。` : "从一次轻松的训练开始，身体会记住。"}</p>
      </div>
      <div class="sidebar-footer">
        <div class="user-avatar">${escapeHTML(initials())}</div>
        <div class="user-copy">
          <div class="user-name">${escapeHTML(firstName())}</div>
          <div class="user-caption">本地数据 · 私密保存</div>
        </div>
      </div>
    </aside>
  `;
}

function renderMobileChrome() {
  const navItems = [
    { route: "dashboard", label: "今日", icon: "home" },
    { route: "diet", label: "饮食", icon: "utensils" },
    { route: "training", label: "训练", icon: "dumbbell" },
    { route: "body", label: "身体", icon: "scale" },
    { route: "settings", label: "设置", icon: "settings" }
  ];

  return {
    header: `
      <header class="mobile-header">
        <div class="mobile-brand"><div class="brand-mark">F</div><span>FitLife</span></div>
        <div class="mobile-header-right">
          <div class="user-avatar">${escapeHTML(initials())}</div>
        </div>
      </header>
    `,
    nav: `
      <nav class="mobile-nav" aria-label="手机主导航">
        ${navItems
          .map(
            (item) => `
              <button class="mobile-nav-item ${currentRoute === item.route ? "active" : ""}" data-action="navigate" data-route="${item.route}">
                ${icon(item.icon)}
                <span>${item.label}</span>
              </button>
            `
          )
          .join("")}
      </nav>
    `
  };
}

function renderPageHeader(eyebrow, title, subtitle, actions = "") {
  return `
    <header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">${escapeHTML(eyebrow)}</p>
        <h1>${escapeHTML(title)}</h1>
        ${subtitle ? `<p class="page-sub">${escapeHTML(subtitle)}</p>` : ""}
      </div>
      ${actions ? `<div class="page-actions">${actions}</div>` : ""}
    </header>
  `;
}

function renderDateToolbar(actionPrefix = "dashboard-date") {
  const isToday = activeDate === todayISO();
  return `
    <div class="date-toolbar">
      <div class="date-switcher">
        <button class="icon-btn" data-action="shift-date" data-direction="-1" aria-label="前一天">${icon("chevron-left")}</button>
        <div class="date-label">${escapeHTML(relativeDate(activeDate))} · ${escapeHTML(formatShortDate(activeDate))}</div>
        <button class="icon-btn" data-action="shift-date" data-direction="1" aria-label="后一天">${icon("chevron-right")}</button>
      </div>
      ${
        isToday
          ? `<span class="panel-sub">正在查看今天的记录</span>`
          : `<button class="btn btn-secondary btn-sm" data-action="set-today">${icon("calendar")}回到今天</button>`
      }
    </div>
  `;
}

function renderMealSummaryRows(date) {
  return Object.entries(MEALS)
    .map(([key, meta]) => {
      const meals = getMealsFor(date).filter((meal) => meal.type === key);
      const calories = sum(meals, "calories");
      const title = meals.length ? meals.map((meal) => meal.title).join("、") : "尚未记录";
      const metaText = meals.length
        ? `${meals.length} 项 · 蛋白质 ${Math.round(sum(meals, "protein"))}g`
        : meta.helper;
      return `
        <button class="meal-summary-row" data-action="open-meal" data-meal="${key}" style="width:100%;border-left:0;border-right:0;border-bottom:0;background:transparent;cursor:pointer;text-align:left">
          <span class="meal-symbol" data-meal="${key}">${icon(meta.icon, "icon-22")}</span>
          <span class="meal-summary-copy">
            <span class="meal-summary-title" style="display:block">${escapeHTML(meals.length ? `${meta.label} · ${title}` : meta.label)}</span>
            <span class="meal-summary-meta" style="display:block">${escapeHTML(metaText)}</span>
          </span>
          <span class="meal-summary-cal">${meals.length ? `${Math.round(calories)} <small>千卡</small>` : `<span style="color:#2f7d5b">+ 记录</span>`}</span>
        </button>
      `;
    })
    .join("");
}

function renderDashboard() {
  const date = activeDate;
  const nutrition = nutritionFor(date);
  const profile = state.profile;
  const goalMode = GOAL_PRESETS[profile.goalMode] || GOAL_PRESETS.recomp;
  const goal = Math.max(numberValue(profile.calorieGoal, 2100), 1);
  const remaining = goal - nutrition.calories;
  const percent = Math.round((nutrition.calories / goal) * 100);
  const water = numberValue(state.water[date]);
  const waterGoal = Math.max(numberValue(profile.waterGoal, 2000), 1);
  const waterPercent = clamp((water / waterGoal) * 100, 0, 100);
  const dayWorkouts = getWorkoutsFor(date);
  const recentDates = getLastDates(7);
  const workoutMinutes = recentDates.map((item) =>
    sum(state.workouts.filter((workout) => workout.date === item), "duration")
  );
  const dayLabels = recentDates.map((item) => {
    const day = fromISO(item).getDay();
    return ["日", "一", "二", "三", "四", "五", "六"][day];
  });
  const weights = sortedWeights();
  const latestWorkout = [...dayWorkouts].sort((a, b) => b.date.localeCompare(a.date))[0];

  const remainingTitle = remaining >= 0 ? `今天还有 ${Math.round(remaining)} 千卡额度` : `今天已超出 ${Math.round(Math.abs(remaining))} 千卡`;
  const introCopy =
    nutrition.meals.length === 0
      ? "先记下第一餐，FitLife 会帮你把全天的营养安排算清楚。"
      : remaining >= 0
        ? "当前节奏很稳，接下来优先选择蛋白质和蔬菜。"
        : "今天稍微超了一点，不必焦虑，下一餐吃得更清淡些。";

  return `
    ${renderPageHeader(
      formatLongDate(date),
      `今天状态不错，${firstName()}`,
      "把每一餐和每一次训练记下来，进步就会变得看得见。",
      `
        <button class="btn btn-primary" data-action="open-meal" data-meal="lunch">${icon("plus")}记录饮食</button>
        <button class="btn btn-secondary" data-action="open-workout">${icon("dumbbell")}记录训练</button>
      `
    )}
    ${renderDateToolbar()}
    <section class="summary-band" aria-label="今日热量与营养摘要">
      <div class="summary-intro">
        <div>
          <div class="summary-kicker">${icon("flame")}${escapeHTML(goalMode.label)}模式 · 今日热量预算</div>
          <h2 class="summary-title">${escapeHTML(remainingTitle)}</h2>
          <p class="summary-copy">${escapeHTML(introCopy)}</p>
        </div>
        ${renderRing(
          percent,
          "已摄入",
          `<strong>${nutrition.calories > goal ? "额度已用完" : "预算使用中"}</strong><span>目标 ${Math.round(goal)} 千卡</span>`
        )}
      </div>
      <div class="summary-main">
        <div class="budget-line">
          <div>
            <div class="budget-number"><strong>${Math.round(nutrition.calories)}</strong><span>千卡已摄入</span></div>
            <div class="budget-caption">已记录 ${nutrition.meals.length} 项食物</div>
          </div>
          <div class="budget-stats">
            <div class="budget-stat"><span>每日目标</span><strong>${Math.round(goal)}</strong></div>
            <div class="budget-stat"><span>剩余额度</span><strong>${Math.round(remaining)}</strong></div>
          </div>
        </div>
        <div class="macro-list">
          ${renderMacros(nutrition, true)}
        </div>
      </div>
    </section>

    <div class="dashboard-grid">
      <div class="dashboard-main">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">今日饮食</h2>
              <p class="panel-sub">点击任意餐次即可快速添加</p>
            </div>
            <button class="link-btn" data-action="navigate" data-route="diet">查看详情 ${icon("arrow-right")}</button>
          </div>
          ${nutrition.meals.length ? renderMealSummaryRows(date) : renderMealSummaryRows(date)}
        </section>
      </div>
      <div class="dashboard-side">
        <section class="panel water-panel">
          <div class="water-top">
            <div>
              <div class="panel-title">饮水</div>
              <div class="water-number">${water}<small> / ${waterGoal} ml</small></div>
            </div>
            <div class="water-icon">${icon("droplet", "icon-22")}</div>
          </div>
          <div class="water-progress"><span style="width:${waterPercent}%"></span></div>
          <div class="water-meta">
            <span>${water >= waterGoal ? "今日饮水目标已完成" : `还差 ${Math.max(waterGoal - water, 0)} ml`}</span>
            <span>${Math.round(waterPercent)}%</span>
          </div>
          <div class="water-controls">
            <button class="btn btn-secondary btn-sm" data-action="water-add" data-amount="-250" ${water <= 0 ? "disabled" : ""}>${icon("minus")}250</button>
            <button class="btn btn-primary btn-sm" data-action="water-add" data-amount="250">${icon("plus")}250 ml</button>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">今日训练</h2>
              <p class="panel-sub">${dayWorkouts.length ? "已完成训练记录" : "还没有训练安排"}</p>
            </div>
            <button class="icon-btn" data-action="open-workout" aria-label="添加训练">${icon("plus")}</button>
          </div>
          ${
            latestWorkout
              ? `
                <div class="workout-mini-head">
                  <div class="workout-mini-icon">${icon(WORKOUT_TYPES[latestWorkout.type]?.icon || "dumbbell", "icon-22")}</div>
                  <div style="min-width:0">
                    <div class="workout-mini-title">${escapeHTML(latestWorkout.title)}</div>
                    <div class="workout-mini-meta">${escapeHTML(WORKOUT_TYPES[latestWorkout.type]?.label || "训练")} · ${latestWorkout.duration} 分钟</div>
                  </div>
                </div>
                <div class="meta-row">
                  <span class="stat-pill">${icon("flame")}${Math.round(numberValue(latestWorkout.calories))} 千卡</span>
                  <span class="stat-pill">${icon("check")}已记录</span>
                </div>
              `
              : `
                <div class="empty-state" style="padding:12px 5px 4px">
                  <div class="empty-icon">${icon("dumbbell")}</div>
                  <h3>今天动一动？</h3>
                  <p>散步、拉伸或力量训练都算，不追求一次很猛。</p>
                  <button class="btn btn-secondary btn-sm" data-action="open-workout">${icon("plus")}开始记录</button>
                </div>
              `
          }
        </section>
      </div>
    </div>

    <div class="insight-grid">
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">近 7 天训练</h2>
            <p class="panel-sub">柱高代表训练分钟数</p>
          </div>
          <span class="stat-pill">${Math.round(sum(workoutMinutes.map((value) => ({ value })), "value"))} 分钟</span>
        </div>
        ${renderWeekBars(workoutMinutes, dayLabels, 6)}
      </section>
      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">体重趋势</h2>
            <p class="panel-sub">${weights.length ? `最近记录 ${numberValue(weights.at(-1).weight).toFixed(1)} kg` : "记录体重后自动生成"}</p>
          </div>
          <button class="link-btn" data-action="navigate" data-route="body">查看身体数据 ${icon("arrow-right")}</button>
        </div>
        <div class="trend-wrap">${svgWeightChart(weights, true)}</div>
      </section>
    </div>
  `;
}

function renderFoodRow(item) {
  return `
    <div class="food-row">
      <span class="food-index"></span>
      <div class="food-copy">
        <div class="food-name">${escapeHTML(item.title)}</div>
        <div class="food-meta">${numberValue(item.grams) > 0 ? `${Math.round(numberValue(item.grams))}g · ` : ""}${escapeHTML(item.time || "未记时间")} · 蛋白质 ${Math.round(numberValue(item.protein))}g</div>
      </div>
      <div class="food-nutrients">
        <span>碳水 <b>${Math.round(numberValue(item.carbs))}g</b></span>
        <span>脂肪 <b>${Math.round(numberValue(item.fat))}g</b></span>
      </div>
      <div class="food-calories">${Math.round(numberValue(item.calories))} <small>千卡</small></div>
      <div class="food-actions">
        <button class="icon-action" data-action="edit-meal" data-id="${item.id}" aria-label="编辑 ${escapeHTML(item.title)}">${icon("pencil")}</button>
        <button class="icon-action danger" data-action="delete-meal" data-id="${item.id}" aria-label="删除 ${escapeHTML(item.title)}">${icon("trash")}</button>
      </div>
    </div>
  `;
}

function renderDiet() {
  const date = activeDate;
  const nutrition = nutritionFor(date);
  const profile = state.profile;
  const goal = Math.max(numberValue(profile.calorieGoal), 1);
  const remaining = goal - nutrition.calories;
  const macroScore = [
    nutrition.protein >= numberValue(profile.proteinGoal) * 0.75,
    nutrition.carbs >= numberValue(profile.carbGoal) * 0.65,
    nutrition.fat >= numberValue(profile.fatGoal) * 0.6
  ].filter(Boolean).length;
  const scoreText =
    nutrition.meals.length === 0
      ? "从第一餐开始记录"
      : macroScore >= 3
        ? "营养分配很均衡"
        : macroScore === 2
          ? "整体不错，再补齐一项"
          : "优先补充蛋白质和蔬菜";

  return `
    ${renderPageHeader(
      `饮食 · ${formatLongDate(date)}`,
      "今天吃了什么？",
      "按餐次记录食物和营养，估算即可，持续记录比追求精确更重要。",
      `<button class="btn btn-primary" data-action="open-meal" data-meal="lunch">${icon("plus")}添加食物</button>`
    )}
    <div class="date-toolbar">
      <div class="date-switcher">
        <button class="icon-btn" data-action="shift-date" data-direction="-1" aria-label="前一天">${icon("chevron-left")}</button>
        <div class="date-label">${escapeHTML(relativeDate(date))} · ${escapeHTML(formatShortDate(date))}</div>
        <button class="icon-btn" data-action="shift-date" data-direction="1" aria-label="后一天">${icon("chevron-right")}</button>
      </div>
      ${
        date === todayISO()
          ? `<span class="panel-sub">${nutrition.meals.length} 项记录 · ${Math.round(nutrition.calories)} 千卡</span>`
          : `<button class="btn btn-secondary btn-sm" data-action="set-today">${icon("calendar")}回到今天</button>`
      }
    </div>
    <div class="diet-layout">
      <div class="meal-groups">
        ${Object.entries(MEALS)
          .map(([type, meta]) => {
            const items = nutrition.meals
              .filter((item) => item.type === type)
              .sort((a, b) => String(a.time).localeCompare(String(b.time)));
            return `
              <section class="meal-group">
                <div class="meal-group-head">
                  <span class="meal-symbol" data-meal="${type}">${icon(meta.icon, "icon-22")}</span>
                  <div class="meal-group-title">
                    <strong>${meta.label}</strong>
                    <span>${items.length ? `${items.length} 项 · ${Math.round(sum(items, "calories"))} 千卡` : meta.helper}</span>
                  </div>
                  <button class="btn btn-ghost btn-sm" data-action="open-meal" data-meal="${type}">${icon("plus")}添加</button>
                </div>
                ${
                  items.length
                    ? `<div class="meal-items">${items.map(renderFoodRow).join("")}</div>`
                    : `
                      <div class="meal-empty">
                        <span>还没有${meta.label}记录</span>
                        <button class="link-btn" data-action="open-meal" data-meal="${type}">现在添加 ${icon("arrow-right")}</button>
                      </div>
                    `
                }
              </section>
            `;
          })
          .join("")}
      </div>
      <aside class="panel diet-summary">
        <div class="calorie-summary">
          <div class="calorie-summary-label">今日总摄入</div>
          <div class="calorie-summary-value"><strong>${Math.round(nutrition.calories)}</strong><span>/ ${Math.round(goal)} 千卡</span></div>
          <p class="calorie-summary-note">${remaining >= 0 ? `还可以摄入 ${Math.round(remaining)} 千卡` : `已超出目标 ${Math.round(Math.abs(remaining))} 千卡`}</p>
        </div>
        <div class="stat-list">
          ${renderMacros(nutrition)}
        </div>
        <div class="day-score">
          <div class="day-score-icon">${icon("circle-check")}</div>
          <div>
            <strong>${escapeHTML(scoreText)}</strong>
            <span>${nutrition.meals.length ? "已记录餐次会持续更新建议" : "记录越完整，建议越准确"}</span>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function renderWorkoutItem(item) {
  const type = WORKOUT_TYPES[item.type] || WORKOUT_TYPES.other;
  const exercises = Array.isArray(item.exercises) ? item.exercises : [];
  return `
    <article class="workout-item">
      <div class="workout-head">
        <div class="workout-symbol">${icon(type.icon, "icon-22")}</div>
        <div class="workout-title-wrap">
          <div class="workout-title-line">
            <span class="workout-title">${escapeHTML(item.title)}</span>
            <span class="type-badge">${type.label}</span>
          </div>
          <div class="workout-date">${escapeHTML(relativeDate(item.date))} · ${escapeHTML(formatShortDate(item.date))}</div>
        </div>
        <div class="food-actions">
          <button class="icon-action" data-action="edit-workout" data-id="${item.id}" aria-label="编辑训练">${icon("pencil")}</button>
          <button class="icon-action danger" data-action="delete-workout" data-id="${item.id}" aria-label="删除训练">${icon("trash")}</button>
        </div>
      </div>
      ${
        exercises.length
          ? `
            <div class="exercise-list">
              ${exercises
                .map(
                  (exercise) => `
                    <div class="exercise-item">
                      <strong>${escapeHTML(exercise.name || "未命名动作")}</strong>
                      <span>${numberValue(exercise.weight) > 0 ? `${numberValue(exercise.weight)} kg` : "自重"} · ${Math.max(numberValue(exercise.sets), 1)} 组 × ${Math.max(numberValue(exercise.reps), 1)} 次</span>
                    </div>
                  `
                )
                .join("")}
            </div>
          `
          : ""
      }
      <div class="workout-metrics">
        <span class="workout-metric">${icon("clock")}<strong>${Math.round(numberValue(item.duration))} 分钟</strong></span>
        <span class="workout-metric">${icon("flame")}<strong>${Math.round(numberValue(item.calories))} 千卡</strong>${item.calorieSource === "estimated" ? " · 自动估算" : ""}</span>
        ${item.note ? `<span class="workout-metric">${icon("info")}${escapeHTML(item.note)}</span>` : ""}
      </div>
    </article>
  `;
}

function renderTraining() {
  const dates = getLastDates(7);
  const weekWorkouts = state.workouts.filter((item) => dates.includes(item.date));
  const totals = workoutTotals(weekWorkouts);
  const activeDays = new Set(weekWorkouts.map((item) => item.date)).size;
  const profileGoal = Math.max(numberValue(state.profile.weeklyWorkoutGoal, 4), 1);
  const labels = dates.map((item) => {
    const day = fromISO(item).getDay();
    return ["日", "一", "二", "三", "四", "五", "六"][day];
  });
  const minuteValues = dates.map((date) =>
    sum(state.workouts.filter((item) => item.date === date), "duration")
  );
  const recent = sortedWorkouts().slice(0, 20);

  return `
    ${renderPageHeader(
      "训练记录",
      "每一次动起来都算数",
      "记录动作、重量、组数和次数，消耗会根据训练内容与身体数据自动估算。",
      `<button class="btn btn-primary" data-action="open-workout">${icon("plus")}记录训练</button>`
    )}
    <section class="metric-grid" aria-label="近七天训练摘要">
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">本周训练</span><span class="metric-icon">${icon("dumbbell")}</span></div>
        <div class="metric-value">${totals.count} <small>次</small></div>
        <div class="metric-hint ${totals.count >= profileGoal ? "positive" : ""}">目标 ${profileGoal} 次</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">总时长</span><span class="metric-icon orange">${icon("clock")}</span></div>
        <div class="metric-value">${Math.round(totals.minutes)} <small>分钟</small></div>
        <div class="metric-hint">近 7 天累计</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">估算消耗</span><span class="metric-icon amber">${icon("flame")}</span></div>
        <div class="metric-value">${Math.round(totals.calories)} <small>千卡</small></div>
        <div class="metric-hint">仅供日常参考</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">活跃天数</span><span class="metric-icon blue">${icon("calendar")}</span></div>
        <div class="metric-value">${activeDays} <small>天</small></div>
        <div class="metric-hint">休息也是训练的一部分</div>
      </article>
    </section>
    <div class="training-layout">
      <div>
        <section class="panel" style="margin-bottom:20px">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">本周训练节奏</h2>
              <p class="panel-sub">每天的训练分钟数</p>
            </div>
            <span class="stat-pill">${totals.count}/${profileGoal} 次</span>
          </div>
          ${renderWeekBars(minuteValues, labels, 6, "′")}
        </section>
        <div class="panel-head" style="margin:22px 2px 12px">
          <div>
            <h2 class="panel-title">最近记录</h2>
            <p class="panel-sub">${recent.length ? `共 ${state.workouts.length} 条训练记录` : "还没有训练记录"}</p>
          </div>
        </div>
        ${
          recent.length
            ? `<div class="workout-list">${recent.map(renderWorkoutItem).join("")}</div>`
            : `
              <section class="panel empty-state">
                <div class="empty-icon">${icon("dumbbell")}</div>
                <h3>从一次轻松训练开始</h3>
                <p>可以从右侧常用模板快速填入，之后再按实际情况调整。</p>
                <button class="btn btn-primary" data-action="open-workout">${icon("plus")}记录第一次训练</button>
              </section>
            `
        }
      </div>
      <aside class="panel template-panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">常用模板</h2>
            <p class="panel-sub">点击后自动填入表单</p>
          </div>
          <span class="metric-icon orange">${icon("sparkles")}</span>
        </div>
        <div class="template-row">
          ${WORKOUT_PRESETS.map(
            (preset, index) => `
              <button class="template-chip" data-action="workout-template" data-index="${index}">
                ${icon(WORKOUT_TYPES[preset.type].icon)}${escapeHTML(preset.title)}
              </button>
            `
          ).join("")}
        </div>
        <div class="training-tip">
          <strong>${icon("info")}关于消耗数字</strong>
          <p>设备估算会受体重、心率和动作效率影响，把它当作趋势参考即可。</p>
        </div>
      </aside>
    </div>
  `;
}

function getBMI(weight, height) {
  const meters = numberValue(height) / 100;
  if (!meters || !weight) return null;
  return numberValue(weight) / (meters * meters);
}

function bmiLabel(bmi) {
  if (bmi === null) return "暂无";
  if (bmi < 18.5) return "偏轻";
  if (bmi < 24) return "正常范围";
  if (bmi < 28) return "偏重";
  return "建议关注";
}

function renderBody() {
  const weights = sortedWeights();
  const latest = weights.at(-1);
  const first = weights[0];
  const change = latest && first ? numberValue(latest.weight) - numberValue(first.weight) : null;
  const bmi = latest ? getBMI(latest.weight, state.profile.height || 170) : null;
  const latestFat = [...weights].reverse().find((item) => numberValue(item.bodyFat) > 0);
  const recentWeights = weights.slice(-14).reverse();

  return `
    ${renderPageHeader(
      "身体数据",
      "看长期趋势，不被单日带偏",
      "固定时间称重更容易看出趋势，例如起床后、进食前。",
      `<button class="btn btn-primary" data-action="open-weight">${icon("plus")}记录体重</button>`
    )}
    <section class="metric-grid" aria-label="身体数据摘要">
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">当前体重</span><span class="metric-icon">${icon("scale")}</span></div>
        <div class="metric-value">${latest ? numberValue(latest.weight).toFixed(1) : "--"} <small>kg</small></div>
        <div class="metric-hint ${change !== null && change <= 0 ? "positive" : ""}">${latest ? escapeHTML(formatShortDate(latest.date)) : "还没有记录"}</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">BMI</span><span class="metric-icon blue">${icon("activity")}</span></div>
        <div class="metric-value">${bmi ? bmi.toFixed(1) : "--"}</div>
        <div class="metric-hint ${bmi && bmi >= 18.5 && bmi < 24 ? "positive" : ""}">${escapeHTML(bmiLabel(bmi))}</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">记录内变化</span><span class="metric-icon ${change !== null && change > 0 ? "orange" : ""}">${icon(change !== null && change > 0 ? "trending-up" : "trending-down")}</span></div>
        <div class="metric-value">${change === null ? "--" : `${change > 0 ? "+" : ""}${change.toFixed(1)}`} <small>kg</small></div>
        <div class="metric-hint">${weights.length > 1 ? `跨越 ${weights.length} 次记录` : "继续记录以观察趋势"}</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">体脂率</span><span class="metric-icon amber">${icon("heart-pulse")}</span></div>
        <div class="metric-value">${latestFat ? `${numberValue(latestFat.bodyFat).toFixed(1)}` : "--"} <small>%</small></div>
        <div class="metric-hint">${latestFat ? "体脂秤估算值" : "可在记录时选填"}</div>
      </article>
    </section>
    <div class="body-layout">
      <section class="chart-card">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">体重变化</h2>
            <p class="panel-sub">最近 ${Math.min(weights.length, 18)} 次记录</p>
          </div>
          ${weights.length > 1 ? `<span class="stat-pill">${icon("trending-down")}${Math.min(numberValue(weights[0]?.weight), numberValue(weights.at(-1)?.weight)).toFixed(1)} - ${Math.max(numberValue(weights[0]?.weight), numberValue(weights.at(-1)?.weight)).toFixed(1)} kg</span>` : ""}
        </div>
        ${
          weights.length > 1
            ? `<div class="line-chart-wrap">${svgWeightChart(weights)}</div>`
            : `
              <div class="chart-empty">
                <div class="empty-icon">${icon("scale")}</div>
                <strong>至少记录两次体重</strong>
                <p>有了两个数据点后，这里会自动画出变化曲线。</p>
                <button class="btn btn-secondary btn-sm" data-action="open-weight">${icon("plus")}记录体重</button>
              </div>
            `
        }
      </section>
      <aside class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">身体档案</h2>
            <p class="panel-sub">用于 BMI 与基础参考</p>
          </div>
          <button class="icon-btn" data-action="navigate" data-route="settings" aria-label="修改身高">${icon("settings")}</button>
        </div>
        <div class="stat-list" style="margin-top:0">
          <div class="stat-row">
            <div class="stat-row-head"><span>身高</span><strong>${Math.round(numberValue(state.profile.height, 170))} cm</strong></div>
          </div>
          <div class="stat-row">
            <div class="stat-row-head"><span>记录次数</span><strong>${weights.length} 次</strong></div>
          </div>
          <div class="stat-row">
            <div class="stat-row-head"><span>最近记录</span><strong>${latest ? escapeHTML(formatShortDate(latest.date)) : "暂无"}</strong></div>
          </div>
        </div>
        <div class="training-tip">
          <strong>${icon("info")}如何看体重</strong>
          <p>水分、盐分和睡眠都会让体重在一天内波动 0.5-1.5 kg。观察一到两周的平均方向，比盯着单次数字更有意义。</p>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:15px" data-action="open-weight">${icon("plus")}添加新记录</button>
      </aside>
    </div>
    ${
      weights.length
        ? `
          <section class="panel" style="margin-top:20px">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">历史记录</h2>
                <p class="panel-sub">按时间倒序排列</p>
              </div>
            </div>
            <div class="weight-history-list">
              ${recentWeights
                .map(
                  (item) => `
                    <div class="weight-row">
                      <span class="weight-row-date">${escapeHTML(relativeDate(item.date))} · ${escapeHTML(formatShortDate(item.date))}</span>
                      <span class="weight-row-value">${numberValue(item.weight).toFixed(1)}<small>kg</small></span>
                      <span class="weight-row-fat">${numberValue(item.bodyFat) ? `体脂 ${numberValue(item.bodyFat).toFixed(1)}%` : "未记体脂"}</span>
                      <div class="food-actions">
                        <button class="icon-action" data-action="edit-weight" data-id="${item.id}" aria-label="编辑体重记录">${icon("pencil")}</button>
                        <button class="icon-action danger" data-action="delete-weight" data-id="${item.id}" aria-label="删除体重记录">${icon("trash")}</button>
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </section>
        `
        : ""
    }
  `;
}

function renderSettings() {
  const profile = state.profile;
  const autoGoals = profile.autoUpdateGoals !== false;
  const installLabel = deferredInstallPrompt ? "安装到当前设备" : "查看安装说明";
  const storageSize = new Blob([JSON.stringify(state)]).size;
  const latestWeight = sortedWeights().at(-1);
  const backupTime = backupStatus.lastSavedAt
    ? new Intl.DateTimeFormat("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(backupStatus.lastSavedAt))
    : "等待首次保存";

  return `
    ${renderPageHeader(
      "设置",
      "把 FitLife 调成适合你的样子",
      "目标是参考线，不是压力。你可以随时按照生活节奏调整。",
      ""
    )}
    <div class="settings-layout">
      <section class="settings-panel">
        <div class="section-heading">
          <div>
            <h2>个人资料与每日目标</h2>
            <p>用于热量预算、营养素进度和 BMI 计算</p>
          </div>
          <span class="metric-icon">${icon("user")}</span>
        </div>
        <form id="profile-form">
          <div class="form-grid three">
            <div class="field">
              <label for="profile-name">称呼</label>
              <input id="profile-name" name="name" type="text" maxlength="20" value="${escapeHTML(profile.name)}" placeholder="怎么称呼你" required />
            </div>
            <div class="field">
              <label for="profile-sex">生理性别（用于代谢公式）</label>
              <select id="profile-sex" name="sex">
                <option value="unspecified" ${profile.sex === "unspecified" || !profile.sex ? "selected" : ""}>暂不指定</option>
                <option value="female" ${profile.sex === "female" ? "selected" : ""}>女</option>
                <option value="male" ${profile.sex === "male" ? "selected" : ""}>男</option>
              </select>
              <span class="field-help">男女公式常数不同，不指定时取中值。</span>
            </div>
            <div class="field">
              <label for="profile-age">年龄</label>
              <div class="input-with-unit"><input id="profile-age" name="age" type="number" min="16" max="100" step="1" value="${Math.round(numberValue(profile.age, 28))}" required /><span>岁</span></div>
            </div>
            <div class="field">
              <label for="profile-height">身高</label>
              <div class="input-with-unit"><input id="profile-height" name="height" type="number" min="100" max="230" step="0.1" value="${numberValue(profile.height, 170)}" required /><span>cm</span></div>
            </div>
            <div class="field">
              <label for="profile-activity">日常活动量</label>
              <select id="profile-activity" name="activityLevel">
                ${Object.entries(ACTIVITY_LEVELS)
                  .map(
                    ([key, level]) =>
                      `<option value="${key}" ${profile.activityLevel === key ? "selected" : ""}>${level.label} · ${level.description}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="profile-goal-mode">目标策略</label>
              <select id="profile-goal-mode" name="goalMode">
                ${Object.entries(GOAL_PRESETS)
                  .map(
                    ([key, mode]) =>
                      `<option value="${key}" ${(profile.goalMode || "recomp") === key ? "selected" : ""}>${mode.label} · ${mode.short}</option>`
                  )
                  .join("")}
              </select>
              <span class="field-help">当前体重：${latestWeight ? `${numberValue(latestWeight.weight).toFixed(1)} kg（${escapeHTML(formatShortDate(latestWeight.date))}）` : "暂无记录，暂按 65 kg 估算"}</span>
            </div>
            <div class="field">
              <label for="profile-water">每日饮水目标</label>
              <div class="input-with-unit"><input id="profile-water" name="waterGoal" type="number" min="500" max="6000" step="50" value="${numberValue(profile.waterGoal, 2000)}" required /><span>ml</span></div>
            </div>
            <div class="field">
              <label for="profile-workouts">每周训练目标</label>
              <div class="input-with-unit"><input id="profile-workouts" name="weeklyWorkoutGoal" type="number" min="1" max="14" step="1" value="${numberValue(profile.weeklyWorkoutGoal, 4)}" required /><span>次</span></div>
            </div>
            <label class="check-row span-3">
              <input id="profile-auto-goals" name="autoUpdateGoals" type="checkbox" ${autoGoals ? "checked" : ""} />
              <span>
                <strong>自动跟随推荐目标</strong>
                <small>修改身体数据或记录新体重后，热量与三大营养素目标会自动同步，避免推荐值和实际目标不一致。</small>
              </span>
            </label>
            <div class="field">
              <label for="profile-calories">热量目标</label>
              <div class="input-with-unit"><input class="goal-input" id="profile-calories" name="calorieGoal" type="number" min="1000" max="6000" step="10" value="${numberValue(profile.calorieGoal, 2100)}" ${autoGoals ? "disabled" : ""} required /><span>kcal</span></div>
            </div>
            <div class="field">
              <label for="profile-protein">蛋白质目标</label>
              <div class="input-with-unit"><input class="goal-input" id="profile-protein" name="proteinGoal" type="number" min="30" max="400" step="5" value="${numberValue(profile.proteinGoal, 120)}" ${autoGoals ? "disabled" : ""} required /><span>g</span></div>
            </div>
            <div class="field">
              <label for="profile-carbs">碳水目标</label>
              <div class="input-with-unit"><input class="goal-input" id="profile-carbs" name="carbGoal" type="number" min="30" max="700" step="5" value="${numberValue(profile.carbGoal, 245)}" ${autoGoals ? "disabled" : ""} required /><span>g</span></div>
            </div>
            <div class="field">
              <label for="profile-fat">脂肪目标</label>
              <div class="input-with-unit"><input class="goal-input" id="profile-fat" name="fatGoal" type="number" min="20" max="250" step="5" value="${numberValue(profile.fatGoal, 70)}" ${autoGoals ? "disabled" : ""} required /><span>g</span></div>
            </div>
          </div>
          <div data-recommendation-preview></div>
          <div class="settings-form-footer">
            <button class="btn btn-secondary" type="button" data-action="apply-recommendation" ${autoGoals ? "disabled" : ""}>${icon("sparkles")}按推荐值填入</button>
            <button class="btn btn-primary" type="submit">${icon("check")}保存设置</button>
          </div>
        </form>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div>
            <h2>手机与离线使用</h2>
            <p>安装到主屏幕后，可以像普通应用一样全屏打开</p>
          </div>
          <span class="metric-icon blue">${icon("smartphone")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("smartphone")}安装 FitLife</div>
            <p>${deferredInstallPrompt ? "当前浏览器支持直接安装。" : "部署到 HTTPS 网站后，可通过浏览器菜单安装；iPhone 使用 Safari 的“添加到主屏幕”。"}</p>
          </div>
          <button class="btn btn-secondary" data-action="install-app">${icon("download")}${installLabel}</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("shield-check")}离线可用</div>
            <p>应用界面会缓存在本机，已经打开过的页面在没有网络时也能查看。</p>
          </div>
          <span class="stat-pill">${icon("check")}已启用</span>
        </div>
        <div class="privacy-note">
          ${icon("shield-check")}
          <span>FitLife 当前不上传任何健康数据。所有记录都保存在这个浏览器中，清理浏览器数据前请先导出备份。</span>
        </div>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div>
            <h2>数据与备份</h2>
            <p>当前本地数据约 ${(storageSize / 1024).toFixed(1)} KB</p>
          </div>
          <span class="metric-icon amber">${icon("database")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("download")}导出备份</div>
            <p>下载包含饮食、训练、体重与目标的 JSON 文件。</p>
          </div>
          <button class="btn btn-secondary" data-action="export-data">${icon("download")}导出数据</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("upload")}导入备份</div>
            <p>从另一台设备或之前导出的文件恢复记录，将覆盖当前数据。</p>
          </div>
          <button class="btn btn-secondary" data-action="import-data">${icon("upload")}选择文件</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("shield-check")}本机自动备份</div>
            <p>每次保存会镜像到独立数据库，并按天保留最近 ${MAX_DAILY_BACKUPS} 份快照。最近备份：${escapeHTML(backupTime)}。</p>
          </div>
          <button class="btn btn-secondary" data-action="restore-backup" ${backupStatus.available ? "" : "disabled"}>${icon("rotate-ccw")}恢复最近备份</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("sparkles")}体验数据</div>
            <p>载入一组最近两周的示例记录，看看完整状态下的界面。</p>
          </div>
          <button class="btn btn-secondary" data-action="load-demo">${icon("sparkles")}载入示例</button>
        </div>
      </section>

      <section class="settings-panel danger-zone">
        <div class="section-heading">
          <div>
            <h2>重新开始</h2>
            <p>此操作会清空当前浏览器里的全部 FitLife 数据</p>
          </div>
          <span class="metric-icon orange">${icon("rotate-ccw")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("trash")}清空全部数据</div>
            <p>建议先导出备份。清空后无法从浏览器恢复。</p>
          </div>
          <button class="btn btn-danger-soft" data-action="clear-data">${icon("trash")}清空数据</button>
        </div>
      </section>
    </div>
  `;
}

function renderCurrentPage() {
  if (currentRoute === "diet") return renderDiet();
  if (currentRoute === "training") return renderTraining();
  if (currentRoute === "body") return renderBody();
  if (currentRoute === "settings") return renderSettings();
  return renderDashboard();
}

function render() {
  currentRoute = routeFromHash();
  const mobile = renderMobileChrome();
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <div class="app-main">
        ${mobile.header}
        <main class="page-content page-enter" id="main-content">
          ${renderCurrentPage()}
        </main>
      </div>
      ${mobile.nav}
    </div>
  `;
  document.title = `${routeTitle(currentRoute)} · FitLife`;
  const profileForm = document.getElementById("profile-form");
  if (profileForm) updateRecommendationPreview(profileForm);
}

function routeTitle(route) {
  return {
    dashboard: "今日",
    diet: "饮食记录",
    training: "训练记录",
    body: "身体数据",
    settings: "设置"
  }[route] || "今日";
}

function openModal({ eyebrow = "", title, description = "", body, footer = "", large = false, locked = false, onMount }) {
  const modalRoot = document.getElementById("modal-root");
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="${locked ? "" : "modal-backdrop"}">
      <div class="modal ${large ? "modal-lg" : ""}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <div>
            ${eyebrow ? `<p class="modal-eyebrow">${escapeHTML(eyebrow)}</p>` : ""}
            <h2 class="modal-title" id="modal-title">${escapeHTML(title)}</h2>
            ${description ? `<p class="modal-description">${escapeHTML(description)}</p>` : ""}
          </div>
          ${locked ? "" : `<button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">${icon("x")}</button>`}
        </div>
        <div class="modal-body">${body}</div>
        ${footer}
      </div>
    </div>
  `;
  document.body.classList.add("modal-root-open");
  window.setTimeout(() => {
    const firstInput = modalRoot.querySelector("input:not([type=hidden]), select, button");
    if (firstInput) firstInput.focus({ preventScroll: true });
  }, 30);
  if (onMount) onMount(modalRoot);
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
  document.body.classList.remove("modal-root-open");
}

function openOnboarding() {
  const selectedGoal = "recomp";
  openModal({
    eyebrow: "欢迎使用 FITLIFE",
    title: "先认识一下你",
    description: "我们会用身体数据和活动量估算初始摄入目标，之后可以随时手动调整。",
    locked: true,
    large: true,
    body: `
      <form id="onboarding-form">
        <div class="onboarding-brand">
          <div class="brand-mark">F</div>
          <div><strong>FitLife</strong><span>记录身体，也照顾感受</span></div>
        </div>
        <div class="form-grid">
          <div class="field span-2">
            <label for="onboard-name">怎么称呼你？</label>
            <input id="onboard-name" name="name" type="text" maxlength="20" placeholder="例如：小林" autocomplete="nickname" required />
          </div>
          <div class="field">
            <label for="onboard-sex">生理性别（用于代谢公式）</label>
            <select id="onboard-sex" name="sex">
              <option value="unspecified" selected>暂不指定</option>
              <option value="female">女</option>
              <option value="male">男</option>
            </select>
          </div>
          <div class="field">
            <label for="onboard-age">年龄</label>
            <div class="input-with-unit"><input id="onboard-age" name="age" type="number" min="16" max="100" step="1" value="28" required /><span>岁</span></div>
          </div>
          <div class="field">
            <label for="onboard-height">身高</label>
            <div class="input-with-unit"><input id="onboard-height" name="height" type="number" min="100" max="230" step="0.1" value="170" required /><span>cm</span></div>
          </div>
          <div class="field">
            <label for="onboard-weight">当前体重</label>
            <div class="input-with-unit"><input id="onboard-weight" name="weight" type="number" min="30" max="350" step="0.1" value="65" required /><span>kg</span></div>
          </div>
          <div class="field span-2">
            <label for="onboard-activity">日常活动量</label>
            <select id="onboard-activity" name="activityLevel">
              ${Object.entries(ACTIVITY_LEVELS)
                .map(
                  ([key, level]) =>
                    `<option value="${key}" ${key === "light" ? "selected" : ""}>${level.label} · ${level.description}</option>`
                )
                .join("")}
            </select>
            <span class="field-help">活动量不包含刻意的健身训练，只估算日常工作和运动频率。</span>
          </div>
          <div class="field span-2">
            <span class="field-label">现阶段目标</span>
            <div class="goal-options">
              ${Object.entries(GOAL_PRESETS)
                .map(
                  ([key, option]) => `
                    <button type="button" class="goal-option ${key === selectedGoal ? "active" : ""}" data-action="select-goal" data-goal="${key}">
                      <strong>${option.label}</strong>
                      <span>${option.short}</span>
                    </button>
                  `
                )
                .join("")}
            </div>
            <span class="field-help" id="goal-help">${GOAL_PRESETS[selectedGoal].short}，优先保证蛋白质和力量训练。</span>
            <input type="hidden" name="goal" value="${selectedGoal}" />
          </div>
          <div class="field span-2">
            <div data-recommendation-preview></div>
          </div>
        </div>
        <div class="onboarding-actions">
          <button type="button" class="btn btn-ghost" data-action="use-demo">${icon("sparkles")}先看看示例</button>
          <button type="submit" class="btn btn-primary">${icon("arrow-right")}开始记录</button>
        </div>
      </form>
    `,
    onMount: () => updateRecommendationPreview(document.getElementById("onboarding-form"))
  });
}

function selectGoal(key) {
  const option = GOAL_PRESETS[key];
  if (!option) return;
  document.querySelectorAll(".goal-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.goal === key);
  });
  const input = document.querySelector('#onboarding-form input[name="goal"]');
  const help = document.getElementById("goal-help");
  if (input) input.value = key;
  if (help) {
    help.textContent = `${option.short}，优先保证蛋白质和力量训练。`;
  }
  updateRecommendationPreview(document.getElementById("onboarding-form"));
}

function openMealModal(type = "lunch", id = null) {
  const item = id ? state.meals.find((meal) => meal.id === id) : null;
  const selectedType = item?.type || type;
  const date = item?.date || activeDate;

  openModal({
    eyebrow: `${relativeDate(date)} · ${formatShortDate(date)}`,
    title: item ? "编辑饮食记录" : "添加食物",
    description: "输入食物名称和重量后会自动估算营养值，也可以根据包装标签继续手动修改。",
    large: true,
    body: `
      <form id="meal-form">
        <input type="hidden" name="id" value="${item?.id || ""}" />
        <input type="hidden" name="date" value="${escapeHTML(date)}" />
        <div class="field" style="margin-bottom:16px">
          <span class="field-label">快速选择</span>
          <div class="preset-row">
            ${FOOD_PRESETS.map(
              (preset, index) => `<button type="button" class="preset-btn" data-action="food-preset" data-index="${index}">${escapeHTML(preset.title)}</button>`
            ).join("")}
          </div>
        </div>
        <div class="form-grid">
          <div class="field span-2">
            <label for="meal-title">食物名称</label>
            <input id="meal-title" name="title" type="text" maxlength="50" value="${escapeHTML(item?.title || "")}" placeholder="例如：鸡胸肉糙米饭" required />
          </div>
          <div class="field">
            <label for="meal-grams">食物重量</label>
            <div class="input-with-unit"><input id="meal-grams" name="grams" type="number" min="1" max="5000" step="1" value="${numberValue(item?.grams) > 0 ? numberValue(item.grams) : item ? "" : 100}" placeholder="例如：150" /><span>g</span></div>
          </div>
          <div class="field">
            <label for="meal-type">餐次</label>
            <select id="meal-type" name="type">
              ${Object.entries(MEALS)
                .map(([key, meta]) => `<option value="${key}" ${key === selectedType ? "selected" : ""}>${meta.label}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="meal-time">时间</label>
            <input id="meal-time" name="time" type="time" value="${escapeHTML(item?.time || new Date().toTimeString().slice(0, 5))}" />
          </div>
          <div class="field">
            <label for="meal-calories">热量</label>
            <div class="input-with-unit"><input id="meal-calories" name="calories" type="number" min="0" max="10000" step="1" value="${numberValue(item?.calories)}" required /><span>kcal</span></div>
          </div>
          <div class="field">
            <label for="meal-protein">蛋白质</label>
            <div class="input-with-unit"><input id="meal-protein" name="protein" type="number" min="0" max="500" step="0.1" value="${numberValue(item?.protein)}" /><span>g</span></div>
          </div>
          <div class="field">
            <label for="meal-carbs">碳水</label>
            <div class="input-with-unit"><input id="meal-carbs" name="carbs" type="number" min="0" max="1000" step="0.1" value="${numberValue(item?.carbs)}" /><span>g</span></div>
          </div>
          <div class="field">
            <label for="meal-fat">脂肪</label>
            <div class="input-with-unit"><input id="meal-fat" name="fat" type="number" min="0" max="500" step="0.1" value="${numberValue(item?.fat)}" /><span>g</span></div>
          </div>
          <div class="span-2 estimate-note" data-food-estimate-hint>输入常见食物名称和重量后，会自动填入热量与三大营养素。</div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">${icon("check")}${item ? "保存修改" : "添加到记录"}</button>
        </div>
      </form>
    `,
    onMount: () => {
      const form = document.getElementById("meal-form");
      if (item?.grams) {
        updateFoodEstimateFromForm(form);
      } else {
        updateFoodEstimateHint(form);
      }
    }
  });
}

function updateFoodEstimateHint(form, message = "", tone = "") {
  const hint = form?.querySelector("[data-food-estimate-hint]");
  if (!hint) return;
  hint.textContent =
    message ||
    (form.elements.title?.value
      ? "未在本地食物库中匹配到这项食物，请按包装标签填写营养值。"
      : "输入常见食物名称和重量后，会自动填入热量与三大营养素。");
  hint.dataset.tone = tone;
}

function updateFoodEstimateFromForm(form) {
  if (!form) return null;
  const name = form.elements.title?.value || "";
  const grams = numberValue(form.elements.grams?.value);
  if (!name || !grams) {
    updateFoodEstimateHint(form);
    return null;
  }
  const estimate = estimateFoodNutrition(name, grams);
  if (!estimate) {
    updateFoodEstimateHint(form);
    return null;
  }
  form.elements.calories.value = estimate.calories;
  form.elements.protein.value = estimate.protein;
  form.elements.carbs.value = estimate.carbs;
  form.elements.fat.value = estimate.fat;
  updateFoodEstimateHint(
    form,
    `已按「${estimate.food.name}」${Math.round(estimate.grams)}g 自动估算，可继续手动修改。`,
    "success"
  );
  return estimate;
}

function fillFoodPreset(index) {
  const preset = FOOD_PRESETS[index];
  const form = document.getElementById("meal-form");
  if (!preset || !form) return;
  form.elements.title.value = preset.title;
  form.elements.grams.value = preset.grams;
  form.elements.type.value = preset.type;
  form.elements.time.value = preset.time;
  updateFoodEstimateFromForm(form);
  form.elements.grams.focus();
}

function renderExerciseRow(exercise = {}, index = 0) {
  return `
    <div class="exercise-row" data-exercise-row>
      <span class="exercise-index">${index + 1}</span>
      <div class="exercise-fields">
        <label class="exercise-field exercise-field-name">
          <span>动作</span>
          <input data-exercise-field="name" type="text" maxlength="30" value="${escapeHTML(exercise.name || "")}" placeholder="例如：深蹲" />
        </label>
        <label class="exercise-field">
          <span>重量 kg</span>
          <input data-exercise-field="weight" type="number" min="0" max="1000" step="0.5" value="${exercise.weight === "" || exercise.weight == null ? "" : numberValue(exercise.weight)}" placeholder="0=自重" />
        </label>
        <label class="exercise-field">
          <span>组数</span>
          <input data-exercise-field="sets" type="number" min="1" max="50" step="1" value="${numberValue(exercise.sets, 3) || 3}" />
        </label>
        <label class="exercise-field">
          <span>每组次数</span>
          <input data-exercise-field="reps" type="number" min="1" max="500" step="1" value="${numberValue(exercise.reps, 10) || 10}" />
        </label>
      </div>
      <button class="icon-action danger" type="button" data-action="remove-exercise-row" aria-label="删除这个动作">${icon("trash")}</button>
    </div>
  `;
}

function refreshExerciseRows(form) {
  form?.querySelectorAll("[data-exercise-row]").forEach((row, index) => {
    const label = row.querySelector(".exercise-index");
    if (label) label.textContent = String(index + 1);
  });
}

function collectExerciseRows(form) {
  if (!form) return [];
  return Array.from(form.querySelectorAll("[data-exercise-row]"))
    .map((row) => ({
      name: String(row.querySelector('[data-exercise-field="name"]')?.value || "").trim(),
      weight: numberValue(row.querySelector('[data-exercise-field="weight"]')?.value),
      sets: Math.max(numberValue(row.querySelector('[data-exercise-field="sets"]')?.value, 1), 1),
      reps: Math.max(numberValue(row.querySelector('[data-exercise-field="reps"]')?.value, 1), 1)
    }))
    .filter((exercise) => exercise.name);
}

function updateWorkoutEstimateFromForm(form, { force = false } = {}) {
  if (!form) return null;
  const exercises = collectExerciseRows(form);
  const bodyWeight = numberValue(sortedWeights().at(-1)?.weight, 65);
  const estimate = estimateWorkoutCalories({
    type: form.elements.type?.value || "other",
    duration: form.elements.duration?.value,
    exercises,
    bodyWeight
  });
  const hint = form.querySelector("[data-workout-estimate-hint]");
  const manual = form.dataset.caloriesManual === "true";
  if (!manual || force) {
    form.elements.calories.value = estimate.calories;
    form.dataset.caloriesManual = "false";
  }
  if (hint) {
    hint.textContent =
      manual && !force
        ? "当前为手动消耗值；点击“自动估算”可按训练内容重新计算。"
        : `自动估算约 ${estimate.calories} 千卡（MET ${estimate.met.toFixed(2)}，按 ${bodyWeight.toFixed(1)} kg 和 ${Math.round(numberValue(form.elements.duration?.value))} 分钟计算）。可手动修改。`;
  }
  return estimate;
}

function openWorkoutModal(preset = null, id = null) {
  const item = id ? state.workouts.find((workout) => workout.id === id) : null;
  const data = item || preset || {
    title: "",
    type: "strength",
    date: activeDate || todayISO(),
    duration: 30,
    calories: 0,
    note: "",
    exercises: [{ name: "", weight: "", sets: 3, reps: 10 }],
    calorieSource: "estimated"
  };
  const exerciseRows =
    Array.isArray(data.exercises) && data.exercises.length
      ? data.exercises
      : [{ name: "", weight: "", sets: 3, reps: 10 }];

  openModal({
    eyebrow: item ? "修改训练记录" : "记录一次训练",
    title: item ? "编辑训练" : "今天练了什么？",
    description: "记录动作、重量、组数和次数；消耗会根据当前体重、训练时长和总训练量自动估算。",
    large: true,
    body: `
      <form id="workout-form" data-calories-manual="${item && item.calorieSource !== "estimated" ? "true" : "false"}">
        <input type="hidden" name="id" value="${item?.id || ""}" />
        ${
          item
            ? ""
            : `
              <div class="field" style="margin-bottom:16px">
                <span class="field-label">常用模板</span>
                <div class="preset-row">
                  ${WORKOUT_PRESETS.map(
                    (workoutPreset, index) => `<button type="button" class="preset-btn" data-action="workout-preset" data-index="${index}">${escapeHTML(workoutPreset.title)}</button>`
                  ).join("")}
                </div>
              </div>
            `
        }
        <div class="form-grid">
          <div class="field span-2">
            <label for="workout-title">训练名称</label>
            <input id="workout-title" name="title" type="text" maxlength="50" value="${escapeHTML(data.title)}" placeholder="例如：全身力量训练" required />
          </div>
          <div class="field">
            <label for="workout-type">训练类型</label>
            <select id="workout-type" name="type">
              ${Object.entries(WORKOUT_TYPES)
                .map(([key, meta]) => `<option value="${key}" ${key === data.type ? "selected" : ""}>${meta.label}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="workout-date">日期</label>
            <input id="workout-date" name="date" type="date" value="${escapeHTML(data.date)}" required />
          </div>
          <div class="field">
            <label for="workout-duration">训练时长</label>
            <div class="input-with-unit"><input id="workout-duration" name="duration" type="number" min="1" max="600" step="1" value="${numberValue(data.duration)}" required /><span>分钟</span></div>
          </div>
          <div class="field">
            <div class="label-line">
              <label for="workout-calories">估算消耗</label>
              <button class="inline-action" type="button" data-action="estimate-workout-calories">自动估算</button>
            </div>
            <div class="input-with-unit"><input id="workout-calories" name="calories" type="number" min="0" max="5000" step="1" value="${numberValue(data.calories)}" required /><span>kcal</span></div>
          </div>
          <div class="field span-2">
            <div class="exercise-section-head">
              <div>
                <span class="field-label">训练动作</span>
                <span class="field-help">重量填 0 或留空表示自重训练</span>
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-action="add-exercise-row">${icon("plus")}添加动作</button>
            </div>
            <div class="exercise-rows" id="exercise-rows">
              ${exerciseRows.map(renderExerciseRow).join("")}
            </div>
            <span class="field-help" data-workout-estimate-hint></span>
          </div>
          <div class="field span-2">
            <label for="workout-note">训练感受或备注（选填）</label>
            <input id="workout-note" name="note" type="text" maxlength="100" value="${escapeHTML(data.note || "")}" placeholder="例如：最后一组接近力竭，整体状态不错" />
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">${icon("check")}${item ? "保存修改" : "保存训练"}</button>
        </div>
      </form>
    `,
    onMount: (root) => {
      const form = root.querySelector("#workout-form");
      const force = !item || (item?.calorieSource === "estimated" && Array.isArray(item.exercises) && item.exercises.length);
      updateWorkoutEstimateFromForm(form, { force });
      if (!preset && !item) {
        root.querySelector("#workout-title")?.focus();
      }
    }
  });
}

function fillWorkoutPreset(index) {
  const preset = WORKOUT_PRESETS[index];
  const form = document.getElementById("workout-form");
  if (!preset || !form) return;
  form.elements.title.value = preset.title;
  form.elements.type.value = preset.type;
  form.elements.duration.value = preset.duration;
  form.elements.note.value = preset.note || "";
  const rows = preset.exercises?.length ? preset.exercises : [{ name: "", weight: "", sets: 3, reps: 10 }];
  form.querySelector("#exercise-rows").innerHTML = rows.map(renderExerciseRow).join("");
  form.dataset.caloriesManual = "false";
  updateWorkoutEstimateFromForm(form, { force: true });
  form.elements.title.focus();
}

function openWeightModal(id = null) {
  const item = id ? state.weights.find((weight) => weight.id === id) : null;
  const latest = sortedWeights().at(-1);

  openModal({
    eyebrow: item ? "修改身体记录" : "记录身体变化",
    title: item ? "编辑体重记录" : "今天的体重",
    description: "尽量在相似时间和状态下测量，趋势会更清晰。",
    body: `
      <form id="weight-form">
        <input type="hidden" name="id" value="${item?.id || ""}" />
        <div class="form-grid">
          <div class="field">
            <label for="weight-date">日期</label>
            <input id="weight-date" name="date" type="date" value="${escapeHTML(item?.date || todayISO())}" required />
          </div>
          <div class="field">
            <label for="weight-value">体重</label>
            <div class="input-with-unit"><input id="weight-value" name="weight" type="number" min="30" max="350" step="0.1" value="${numberValue(item?.weight ?? latest?.weight ?? 65).toFixed(1)}" required /><span>kg</span></div>
          </div>
          <div class="field span-2">
            <label for="weight-fat">体脂率（选填）</label>
            <div class="input-with-unit"><input id="weight-fat" name="bodyFat" type="number" min="2" max="70" step="0.1" value="${item && numberValue(item.bodyFat) ? numberValue(item.bodyFat).toFixed(1) : ""}" placeholder="例如：18.5" /><span>%</span></div>
            <span class="field-help">只有体脂秤或专业测量时才需要填写。</span>
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">取消</button>
          <button type="submit" class="btn btn-primary">${icon("check")}${item ? "保存修改" : "保存记录"}</button>
        </div>
      </form>
    `
  });
}

function showToast(message, action = null) {
  window.clearTimeout(toastTimer);
  toastAction = action?.callback || null;
  const root = document.getElementById("toast-root");
  root.innerHTML = `
    <div class="toast" role="status">
      <span class="toast-icon">${icon("circle-check")}</span>
      <span class="toast-message">${escapeHTML(message)}</span>
      ${action?.label ? `<button class="toast-action" data-action="toast-action">${escapeHTML(action.label)}</button>` : ""}
    </div>
  `;
  toastTimer = window.setTimeout(() => {
    root.innerHTML = "";
    toastAction = null;
  }, action ? 6500 : 3200);
}

function removeItem(collectionName, id, label) {
  const index = state[collectionName].findIndex((item) => item.id === id);
  if (index === -1) return;
  const [removed] = state[collectionName].splice(index, 1);
  saveState();
  render();
  showToast(`已删除${label}`, {
    label: "撤销",
    callback: () => {
      state[collectionName].splice(index, 0, removed);
      saveState();
      render();
      showToast("已恢复刚才的记录");
    }
  });
}

function exportData() {
  const payload = {
    app: "FitLife",
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `fitlife-backup-${todayISO()}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("备份文件已导出");
}

async function importData(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const candidate = parsed.app === "FitLife" ? parsed.data : parsed;
    if (!candidate || !candidate.profile || !Array.isArray(candidate.meals)) {
      throw new Error("格式不正确");
    }
    state = normalizeState({ ...candidate, onboarded: true });
    saveState();
    render();
    showToast("备份已导入，数据恢复完成");
  } catch {
    showToast("导入失败：请选择 FitLife 导出的 JSON 备份");
  }
}

function buildDemoState() {
  const today = todayISO();
  const demoRecommendation = calculateRecommendations({
    sex: "male",
    age: 29,
    height: 172,
    weight: 65.2,
    activityLevel: "moderate",
    goalMode: "recomp"
  });
  const profile = {
    name: "小林",
    sex: "male",
    age: 29,
    height: 172,
    activityLevel: "moderate",
    goalMode: "recomp",
    autoUpdateGoals: true,
    calorieGoal: demoRecommendation.calorieTarget,
    proteinGoal: demoRecommendation.protein,
    carbGoal: demoRecommendation.carb,
    fatGoal: demoRecommendation.fat,
    waterGoal: 2000,
    weeklyWorkoutGoal: 4
  };
  const meals = [
    { id: uid(), date: today, type: "breakfast", title: "燕麦牛奶碗", grams: 350, calories: 365, protein: 18, carbs: 57, fat: 8, time: "08:10" },
    { id: uid(), date: today, type: "lunch", title: "鸡胸肉糙米饭", grams: 350, calories: 465, protein: 46, carbs: 49, fat: 10, time: "12:20" },
    { id: uid(), date: today, type: "snack", title: "希腊酸奶水果杯", grams: 300, calories: 215, protein: 17, carbs: 28, fat: 4, time: "16:00" },
    { id: uid(), date: shiftISO(today, -1), type: "breakfast", title: "全麦鸡蛋三明治", calories: 420, protein: 25, carbs: 48, fat: 14, time: "08:00" },
    { id: uid(), date: shiftISO(today, -1), type: "lunch", title: "牛肉蔬菜荞麦面", calories: 560, protein: 39, carbs: 67, fat: 16, time: "12:30" },
    { id: uid(), date: shiftISO(today, -1), type: "dinner", title: "豆腐虾仁煲", calories: 445, protein: 37, carbs: 33, fat: 18, time: "19:10" },
    { id: uid(), date: shiftISO(today, -2), type: "breakfast", title: "香蕉花生酱吐司", calories: 395, protein: 13, carbs: 59, fat: 13, time: "07:50" },
    { id: uid(), date: shiftISO(today, -2), type: "lunch", title: "香煎三文鱼沙拉", calories: 520, protein: 41, carbs: 35, fat: 24, time: "12:15" },
    { id: uid(), date: shiftISO(today, -2), type: "dinner", title: "番茄鸡肉意面", calories: 610, protein: 42, carbs: 76, fat: 16, time: "18:55" }
  ];
  const workouts = [
    {
      id: uid(),
      date: today,
      title: "全身力量训练",
      type: "strength",
      duration: 50,
      calories: 330,
      calorieSource: "estimated",
      exercises: [
        { name: "深蹲", weight: 60, sets: 4, reps: 8 },
        { name: "卧推", weight: 40, sets: 4, reps: 8 },
        { name: "杠铃划船", weight: 50, sets: 4, reps: 8 }
      ],
      note: "最后一组接近力竭"
    },
    { id: uid(), date: shiftISO(today, -1), title: "公园轻松跑", type: "run", duration: 36, calories: 286, calorieSource: "estimated", exercises: [], note: "5 公里，配速舒适" },
    { id: uid(), date: shiftISO(today, -3), title: "上肢力量", type: "strength", duration: 42, calories: 235, note: "肩推、引体向上、俯卧撑" },
    { id: uid(), date: shiftISO(today, -5), title: "下班快走", type: "cardio", duration: 32, calories: 165, note: "绕湖两圈" },
    { id: uid(), date: shiftISO(today, -7), title: "舒展拉伸", type: "yoga", duration: 22, calories: 82, note: "肩颈和髋部放松" }
  ];
  const baseWeights = [66.4, 66.2, 66.3, 66.0, 65.9, 65.8, 65.7, 65.6, 65.8, 65.5, 65.4, 65.3, 65.2, 65.2];
  const weights = baseWeights.map((weight, index) => ({
    id: uid(),
    date: shiftISO(today, -(baseWeights.length - 1 - index) * 2),
    weight,
    bodyFat: index === baseWeights.length - 1 ? 18.6 : index === 0 ? 19.8 : ""
  }));

  return {
    version: APP_VERSION,
    onboarded: true,
    profile,
    meals,
    workouts,
    weights,
    water: { [today]: 1250, [shiftISO(today, -1)]: 2000 }
  };
}

function loadDemo() {
  state = buildDemoState();
  activeDate = todayISO();
  saveState();
  closeModal();
  navigate("dashboard");
  showToast("示例数据已载入，可以随意修改或清空");
}

async function clearAllData() {
  try {
    await backupWriteQueue.catch(() => {});
    await clearLocalBackups();
  } catch {
    // Clearing the primary store still proceeds if the secondary store is unavailable.
  }
  state = defaultState();
  localStorage.removeItem(STORAGE_KEY);
  closeModal();
  saveState();
  render();
  showToast("数据已清空，可以重新开始");
  window.setTimeout(openOnboarding, 250);
}

async function restoreLatestBackup() {
  try {
    await backupWriteQueue.catch(() => {});
    const backup = await getBackupRecord("latest");
    if (!backup?.state) throw new Error("No backup found");
    state = normalizeState(backup.state);
    backupStatus.restored = true;
    backupStatus.lastSavedAt = backup.savedAt || Date.now();
    closeModal();
    saveState();
    render();
    showToast("已从本机自动备份恢复数据");
  } catch {
    closeModal();
    showToast("没有找到可恢复的本机备份");
  }
}

function confirmAction({ title, description, confirmLabel, onConfirm }) {
  openModal({
    eyebrow: "请确认",
    title,
    description,
    body: `
      <div class="privacy-note" style="margin-top:0;background:var(--red-soft);color:#85423f">
        ${icon("info")}
        <span>此操作无法撤销，请确认你已经准备好继续。</span>
      </div>
      <div class="modal-footer form-modal-footer">
        <button type="button" class="btn btn-secondary" data-action="close-modal">取消</button>
        <button type="button" class="btn btn-danger-soft" id="confirm-action-button">${escapeHTML(confirmLabel)}</button>
      </div>
    `,
    onMount: (root) => {
      root.querySelector("#confirm-action-button").addEventListener("click", onConfirm);
    }
  });
}

function installApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
      deferredInstallPrompt = null;
      render();
    });
    return;
  }
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  showToast(
    isIOS
      ? "在 Safari 中点击分享，再选择“添加到主屏幕”"
      : "部署到 HTTPS 后，可通过浏览器菜单安装此应用"
  );
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "modal-backdrop") {
    if (target === event.target) closeModal();
    return;
  }
  if (action === "navigate") {
    navigate(target.dataset.route);
    return;
  }
  if (action === "shift-date") {
    activeDate = shiftISO(activeDate, Number(target.dataset.direction));
    render();
    return;
  }
  if (action === "set-today") {
    activeDate = todayISO();
    render();
    return;
  }
  if (action === "open-meal") {
    openMealModal(target.dataset.meal || "lunch");
    return;
  }
  if (action === "edit-meal") {
    openMealModal(undefined, target.dataset.id);
    return;
  }
  if (action === "delete-meal") {
    removeItem("meals", target.dataset.id, "饮食记录");
    return;
  }
  if (action === "water-add") {
    const current = numberValue(state.water[todayISO()]);
    state.water[todayISO()] = Math.max(current + Number(target.dataset.amount), 0);
    saveState();
    render();
    showToast(`今日饮水已更新为 ${state.water[todayISO()]} ml`);
    return;
  }
  if (action === "open-workout") {
    openWorkoutModal();
    return;
  }
  if (action === "workout-template") {
    const preset = WORKOUT_PRESETS[Number(target.dataset.index)];
    openWorkoutModal(preset ? { ...preset, date: activeDate } : null);
    return;
  }
  if (action === "edit-workout") {
    openWorkoutModal(null, target.dataset.id);
    return;
  }
  if (action === "delete-workout") {
    removeItem("workouts", target.dataset.id, "训练记录");
    return;
  }
  if (action === "workout-preset") {
    fillWorkoutPreset(Number(target.dataset.index));
    return;
  }
  if (action === "add-exercise-row") {
    const form = document.getElementById("workout-form");
    const container = form?.querySelector("#exercise-rows");
    if (container) {
      const count = container.querySelectorAll("[data-exercise-row]").length;
      container.insertAdjacentHTML("beforeend", renderExerciseRow({}, count));
      refreshExerciseRows(form);
      updateWorkoutEstimateFromForm(form);
      container.lastElementChild?.querySelector("input")?.focus();
    }
    return;
  }
  if (action === "remove-exercise-row") {
    const form = target.closest("#workout-form");
    target.closest("[data-exercise-row]")?.remove();
    refreshExerciseRows(form);
    updateWorkoutEstimateFromForm(form);
    return;
  }
  if (action === "estimate-workout-calories") {
    updateWorkoutEstimateFromForm(document.getElementById("workout-form"), { force: true });
    return;
  }
  if (action === "open-weight") {
    openWeightModal();
    return;
  }
  if (action === "edit-weight") {
    openWeightModal(target.dataset.id);
    return;
  }
  if (action === "delete-weight") {
    removeItem("weights", target.dataset.id, "体重记录");
    return;
  }
  if (action === "export-data") {
    exportData();
    return;
  }
  if (action === "import-data") {
    document.getElementById("import-file").click();
    return;
  }
  if (action === "restore-backup") {
    confirmAction({
      title: "恢复最近的自动备份？",
      description: "当前记录会被本机最近一次自动备份替换，适合在数据意外损坏时使用。",
      confirmLabel: "恢复备份",
      onConfirm: restoreLatestBackup
    });
    return;
  }
  if (action === "load-demo") {
    confirmAction({
      title: "载入示例数据？",
      description: "当前记录会被示例数据替换。建议先导出备份。",
      confirmLabel: "载入示例",
      onConfirm: loadDemo
    });
    return;
  }
  if (action === "clear-data") {
    confirmAction({
      title: "清空全部数据？",
      description: "饮食、训练、体重和目标都会从当前浏览器中删除，且无法恢复。",
      confirmLabel: "确认清空",
      onConfirm: clearAllData
    });
    return;
  }
  if (action === "install-app") {
    installApp();
    return;
  }
  if (action === "apply-recommendation") {
    applyRecommendationToForm(document.getElementById("profile-form"));
    return;
  }
  if (action === "close-modal") {
    closeModal();
    return;
  }
  if (action === "select-goal") {
    selectGoal(target.dataset.goal);
    return;
  }
  if (action === "use-demo") {
    loadDemo();
    return;
  }
  if (action === "food-preset") {
    fillFoodPreset(Number(target.dataset.index));
    return;
  }
  if (action === "toast-action") {
    const callback = toastAction;
    toastAction = null;
    document.getElementById("toast-root").innerHTML = "";
    if (callback) callback();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  const formId = form.getAttribute("id");
  const data = Object.fromEntries(new FormData(form).entries());

  if (formId === "onboarding-form") {
    const goalKey = data.goal || "recomp";
    const weight = numberValue(data.weight, 65);
    const recommendations = calculateRecommendations({
      sex: data.sex || "unspecified",
      age: numberValue(data.age, 28),
      height: numberValue(data.height, 170),
      weight,
      activityLevel: data.activityLevel || "light",
      goalMode: goalKey
    });
    state = defaultState();
    state.onboarded = true;
    state.profile = {
      ...state.profile,
      name: String(data.name || "").trim() || "朋友",
      sex: ["male", "female", "unspecified"].includes(data.sex) ? data.sex : "unspecified",
      age: clamp(numberValue(data.age, 28), 16, 100),
      height: clamp(numberValue(data.height, 170), 100, 230),
      activityLevel: ACTIVITY_LEVELS[data.activityLevel] ? data.activityLevel : "light",
      goalMode: GOAL_PRESETS[goalKey] ? goalKey : "recomp",
      calorieGoal: recommendations.calorieTarget,
      proteinGoal: recommendations.protein,
      carbGoal: recommendations.carb,
      fatGoal: recommendations.fat
    };
    state.weights.push({ id: uid(), date: todayISO(), weight, bodyFat: "" });
    saveState();
    closeModal();
    activeDate = todayISO();
    navigate("dashboard");
    showToast(`欢迎，${state.profile.name}。初始目标已经设置好了`);
    return;
  }

  if (formId === "meal-form") {
    const existing = data.id ? state.meals.find((meal) => meal.id === data.id) : null;
    const item = {
      id: existing?.id || uid(),
      date: data.date || activeDate || todayISO(),
      type: MEALS[data.type] ? data.type : "snack",
      title: String(data.title || "").trim(),
      time: data.time || "",
      grams: data.grams ? clamp(numberValue(data.grams), 1, 5000) : "",
      calories: Math.max(numberValue(data.calories), 0),
      protein: Math.max(numberValue(data.protein), 0),
      carbs: Math.max(numberValue(data.carbs), 0),
      fat: Math.max(numberValue(data.fat), 0)
    };
    if (existing) Object.assign(existing, item);
    else state.meals.push(item);
    saveState();
    closeModal();
    render();
    showToast(existing ? "饮食记录已更新" : `${item.title} 已添加到${MEALS[item.type].label}`);
    return;
  }

  if (formId === "workout-form") {
    const existing = data.id ? state.workouts.find((workout) => workout.id === data.id) : null;
    const item = {
      id: existing?.id || uid(),
      title: String(data.title || "").trim(),
      type: WORKOUT_TYPES[data.type] ? data.type : "other",
      date: data.date || todayISO(),
      duration: Math.max(numberValue(data.duration), 1),
      calories: Math.max(numberValue(data.calories), 0),
      note: String(data.note || "").trim(),
      exercises: collectExerciseRows(form),
      calorieSource: form.dataset.caloriesManual === "true" ? "manual" : "estimated"
    };
    if (existing) Object.assign(existing, item);
    else state.workouts.push(item);
    saveState();
    closeModal();
    render();
    showToast(existing ? "训练记录已更新" : `已完成记录：${item.title}`);
    return;
  }

  if (formId === "weight-form") {
    const existing = data.id ? state.weights.find((weight) => weight.id === data.id) : null;
    const item = {
      id: existing?.id || uid(),
      date: data.date || todayISO(),
      weight: clamp(numberValue(data.weight), 30, 350),
      bodyFat: data.bodyFat ? clamp(numberValue(data.bodyFat), 2, 70) : ""
    };
    const duplicate = state.weights.find((weight) => weight.date === item.date && weight.id !== item.id);
    if (duplicate) {
      Object.assign(duplicate, item, { id: duplicate.id });
    } else if (existing) {
      Object.assign(existing, item);
    } else {
      state.weights.push(item);
    }
    let syncedGoals = false;
    if (state.profile.autoUpdateGoals !== false) {
      const latest = sortedWeights().at(-1);
      const recommendations = calculateRecommendations({
        sex: state.profile.sex,
        age: state.profile.age,
        height: state.profile.height,
        weight: numberValue(latest?.weight, 65),
        activityLevel: state.profile.activityLevel,
        goalMode: state.profile.goalMode
      });
      state.profile.calorieGoal = recommendations.calorieTarget;
      state.profile.proteinGoal = recommendations.protein;
      state.profile.carbGoal = recommendations.carb;
      state.profile.fatGoal = recommendations.fat;
      syncedGoals = true;
    }
    saveState();
    closeModal();
    render();
    showToast(
      syncedGoals
        ? `${existing ? "体重记录已更新" : "今天的体重已保存"}，推荐目标已同步`
        : existing
          ? "体重记录已更新"
          : "今天的体重已保存"
    );
    return;
  }

  if (formId === "profile-form") {
    const autoUpdateGoals = form.elements.autoUpdateGoals?.checked ?? state.profile.autoUpdateGoals !== false;
    const sex = ["male", "female", "unspecified"].includes(data.sex) ? data.sex : "unspecified";
    const age = clamp(numberValue(data.age, 28), 16, 100);
    const height = clamp(numberValue(data.height), 100, 230);
    const activityLevel = ACTIVITY_LEVELS[data.activityLevel] ? data.activityLevel : "light";
    const goalMode = GOAL_PRESETS[data.goalMode] ? data.goalMode : "recomp";
    const recommendations = autoUpdateGoals
      ? calculateRecommendations({
          sex,
          age,
          height,
          weight: numberValue(sortedWeights().at(-1)?.weight, 65),
          activityLevel,
          goalMode
        })
      : null;
    state.profile = {
      name: String(data.name || "").trim() || "朋友",
      sex,
      age,
      height,
      activityLevel,
      goalMode,
      autoUpdateGoals,
      calorieGoal: recommendations
        ? recommendations.calorieTarget
        : clamp(numberValue(data.calorieGoal), 1000, 6000),
      proteinGoal: recommendations
        ? recommendations.protein
        : clamp(numberValue(data.proteinGoal), 30, 400),
      carbGoal: recommendations
        ? recommendations.carb
        : clamp(numberValue(data.carbGoal), 30, 700),
      fatGoal: recommendations
        ? recommendations.fat
        : clamp(numberValue(data.fatGoal), 20, 250),
      waterGoal: clamp(numberValue(data.waterGoal), 500, 6000),
      weeklyWorkoutGoal: clamp(numberValue(data.weeklyWorkoutGoal), 1, 14)
    };
    saveState();
    render();
    showToast("个人资料与目标已保存");
  }
});

function handleRecommendationInput(event) {
  const target = event.target;
  const form = event.target.form;
  const formId = form?.getAttribute("id");
  if (formId === "onboarding-form" || formId === "profile-form") {
    if (formId === "profile-form" && target.name === "autoUpdateGoals") {
      const autoGoals = target.checked;
      form.querySelectorAll(".goal-input").forEach((input) => {
        input.disabled = autoGoals;
      });
      const applyButton = form.querySelector('[data-action="apply-recommendation"]');
      if (applyButton) applyButton.disabled = autoGoals;
    }
    updateRecommendationPreview(form);
    return;
  }
  if (formId === "meal-form" && (target.name === "title" || target.name === "grams")) {
    updateFoodEstimateFromForm(form);
    return;
  }
  if (formId === "workout-form") {
    if (target.name === "calories" && event.type === "input") {
      form.dataset.caloriesManual = "true";
      const hint = form.querySelector("[data-workout-estimate-hint]");
      if (hint) hint.textContent = "当前为手动消耗值；点击“自动估算”可按训练内容重新计算。";
      return;
    }
    if (
      target.name === "type" ||
      target.name === "duration" ||
      target.dataset.exerciseField
    ) {
      updateWorkoutEstimateFromForm(form);
    }
  }
}

document.addEventListener("input", handleRecommendationInput);
document.addEventListener("change", handleRecommendationInput);

document.getElementById("import-file").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) importData(file);
  event.target.value = "";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("modal-root").children.length) {
    if (document.getElementById("onboarding-form")) return;
    closeModal();
  }
});

window.addEventListener("hashchange", () => {
  currentRoute = routeFromHash();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (currentRoute === "settings") render();
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  showToast("FitLife 已安装到设备");
  render();
});

if ("serviceWorker" in navigator) {
  const registerServiceWorker = () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The app still works without offline caching when running from an unsupported context.
    });
  };
  if (document.readyState === "complete") {
    registerServiceWorker();
  } else {
    window.addEventListener("load", registerServiceWorker, { once: true });
  }
}

currentRoute = routeFromHash();
render();
if (backupStatus.restored) {
  window.setTimeout(() => showToast("主存储异常，已自动从本机备份恢复数据"), 220);
}
if (!state.onboarded) {
  window.setTimeout(openOnboarding, 80);
}
