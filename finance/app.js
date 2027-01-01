const STORAGE_KEY = "jianzhang-data-v1";
const APP_VERSION = 1;
const BACKUP_DB_NAME = "jianzhang-local-backups";
const BACKUP_STORE_NAME = "snapshots";
const MAX_DAILY_BACKUPS = 14;

const CATEGORY_SETS = {
  expense: [
    { id: "food", name: "餐饮", icon: "utensils", color: "#d95755", soft: "#fdeceb" },
    { id: "transport", name: "交通", icon: "bus", color: "#2f70cf", soft: "#eaf2ff" },
    { id: "shopping", name: "购物", icon: "shopping-bag", color: "#c88b22", soft: "#fff4dc" },
    { id: "housing", name: "居住", icon: "house", color: "#24817a", soft: "#e5f4f2" },
    { id: "entertainment", name: "娱乐", icon: "gamepad", color: "#7b5bc7", soft: "#f0ebfb" },
    { id: "health", name: "医疗", icon: "heart-pulse", color: "#d35d7f", soft: "#fcebf1" },
    { id: "study", name: "学习", icon: "book-open", color: "#2f6f9e", soft: "#e8f2f8" },
    { id: "communication", name: "通讯", icon: "phone", color: "#55845b", soft: "#ebf5ec" },
    { id: "social", name: "人情", icon: "gift", color: "#b5673a", soft: "#fbeee6" },
    { id: "other-expense", name: "其他", icon: "more-horizontal", color: "#728096", soft: "#edf0f5" }
  ],
  income: [
    { id: "salary", name: "工资", icon: "briefcase", color: "#198a61", soft: "#e6f5ee" },
    { id: "bonus", name: "奖金", icon: "award", color: "#c88b22", soft: "#fff4dc" },
    { id: "side-job", name: "兼职", icon: "coins", color: "#2858d8", soft: "#eaf0ff" },
    { id: "investment", name: "理财", icon: "trending-up", color: "#24817a", soft: "#e5f4f2" },
    { id: "reimbursement", name: "报销", icon: "receipt", color: "#2f6f9e", soft: "#e8f2f8" },
    { id: "red-packet", name: "红包", icon: "gift", color: "#d95755", soft: "#fdeceb" },
    { id: "other-income", name: "其他", icon: "more-horizontal", color: "#728096", soft: "#edf0f5" }
  ]
};

const ACCOUNTS = [
  { id: "wechat", name: "微信" },
  { id: "alipay", name: "支付宝" },
  { id: "bank", name: "银行卡" },
  { id: "cash", name: "现金" },
  { id: "credit", name: "信用卡" }
];

const TRANSFER_VISUALS = {
  invest: { id: "invest", name: "转入投资", icon: "trending-up", color: "#2858d8", soft: "#eaf0ff" },
  redeem: { id: "redeem", name: "赎回转回", icon: "wallet", color: "#198a61", soft: "#e6f5ee" }
};

const ICONS = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  receipt: '<path d="M5 3v18l2-1.5L9 21l2-1.5L13 21l2-1.5L17 21l2-1.5V3l-2 1.5L15 3l-2 1.5L11 3 9 4.5 7 3 5 4.5Z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h4"/>',
  "pie-chart": '<path d="M21 12a9 9 0 1 1-9-9v9Z"/><path d="M12 3a9 9 0 0 1 9 9h-9Z"/>',
  settings: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  "arrow-down-left": '<path d="M17 7 7 17"/><path d="M17 17H7V7"/>',
  wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v12H5a3 3 0 0 1-3-3V6"/><path d="M16 14h2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M3 11h18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
  "shield-check": '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  sparkles: '<path d="m12 3-1.3 3.7L7 8l3.7 1.3L12 13l1.3-3.7L17 8l-3.7-1.3Z"/><path d="m5 14-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7Z"/><path d="m19 14-.7 2.3L16 17l2.3.7L19 20l.7-2.3L22 17l-2.3-.7Z"/>',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  bus: '<rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16"/><path d="M8 19v2"/><path d="M16 19v2"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>',
  "shopping-bag": '<path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  house: '<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-6h6v6"/>',
  gamepad: '<path d="M7 8h10a5 5 0 0 1 4.6 7l-1.1 2.4a2 2 0 0 1-3.4.4L14.7 15H9.3L6.9 17.8a2 2 0 0 1-3.4-.4L2.4 15A5 5 0 0 1 7 8Z"/><path d="M7 11v4"/><path d="M5 13h4"/><circle cx="16" cy="12" r="1"/><circle cx="18" cy="14" r="1"/>',
  "heart-pulse": '<path d="M19 14c1.4-1.4 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5.4 5.5 5.5 0 0 0 2 8.5c0 2.3 1.6 4.1 3 5.5l7 7Z"/><path d="M3.2 12H8l1.5-3 3 6 1.5-3h6.8"/>',
  "book-open": '<path d="M2 5.5A8 8 0 0 1 12 7a8 8 0 0 1 10-1.5V20a8 8 0 0 0-10 1 8 8 0 0 0-10-1Z"/><path d="M12 7v14"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8C9 8 8 6.5 8 5a2 2 0 0 1 4 0c0 1.5-1 3-1 3Z"/><path d="M12 8c3 0 4-1.5 4-3a2 2 0 0 0-4 0c0 1.5 1 3 1 3Z"/>',
  "more-horizontal": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/>',
  coins: '<circle cx="8" cy="8" r="5"/><path d="M7 6.5 8 8l1-1.5"/><path d="M8 8v2.5"/><path d="M14 7a5 5 0 1 1-1 9.9"/><path d="M13 12.5h4"/>',
  "trending-up": '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>'
};

function icon(name, className = "") {
  return `<svg class="fin-icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.receipt}</svg>`;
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

function currentMonth() {
  return todayISO().slice(0, 7);
}

function monthFromISO(date) {
  return String(date || todayISO()).slice(0, 7);
}

function shiftMonth(month, amount) {
  const [year, monthNumber] = month.split("-").map(Number);
  return toISO(new Date(year, monthNumber - 1 + amount, 1)).slice(0, 7);
}

function addDaysISO(value, days) {
  const date = fromISO(value);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

function monthLabel(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  return `${year}年${monthNumber}月`;
}

function formatShortDate(value) {
  const date = fromISO(value);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatLongDate(value = todayISO()) {
  const date = fromISO(value);
  const weekday = new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(date);
  return `${date.getMonth() + 1}月${date.getDate()}日 · ${weekday}`;
}

function relativeDay(value) {
  if (value === todayISO()) return "今天";
  const date = fromISO(value);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (value === toISO(yesterday)) return "昨天";
  return formatShortDate(value);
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

function formatMoney(value, withSymbol = true) {
  const amount = Math.abs(numberValue(value));
  const text = new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: amount % 1 ? 2 : 0,
    maximumFractionDigits: 2
  }).format(amount);
  return withSymbol ? `¥${text}` : text;
}

function signedMoney(type, value) {
  return `${type === "income" ? "+" : "-"}${formatMoney(value)}`;
}

function getCategory(type, id) {
  if (TRANSFER_VISUALS[type]) return TRANSFER_VISUALS[type];
  const set = CATEGORY_SETS[type] || CATEGORY_SETS.expense;
  return set.find((category) => category.id === id) || set.at(-1);
}

function accountName(id) {
  return ACCOUNTS.find((account) => account.id === id)?.name || "其他";
}

function defaultState() {
  const now = new Date().toISOString();
  return {
    version: APP_VERSION,
    meta: { createdAt: now, updatedAt: now },
    settings: {
      monthlyBudget: 5000,
      openingBalance: 0,
      investmentValue: 0,
      unlistedInvestmentValue: 0,
      balanceConfigured: false,
      balanceCalibratedAt: "",
      balancePromptDismissed: false
    },
    transactions: [],
    funds: [],
    recurringPlans: []
  };
}

function migrateState(raw) {
  const source = raw && typeof raw === "object" ? { ...raw } : {};
  source.version = APP_VERSION;
  return source;
}

function normalizeState(raw) {
  const fallback = defaultState();
  if (!raw || typeof raw !== "object") return fallback;
  const migrated = migrateState(raw);
  const funds = Array.isArray(migrated.funds) ? migrated.funds : [];
  const recurringPlans = Array.isArray(migrated.recurringPlans) ? migrated.recurringPlans : [];
  const settings = { ...fallback.settings, ...(migrated.settings || {}) };
  if (migrated.settings?.unlistedInvestmentValue == null) {
    settings.unlistedInvestmentValue = funds.length ? 0 : numberValue(settings.investmentValue);
  }
  return {
    version: APP_VERSION,
    meta: { ...fallback.meta, ...(migrated.meta || {}) },
    settings,
    transactions: Array.isArray(migrated.transactions) ? migrated.transactions : [],
    funds,
    recurringPlans
  };
}

let backupDbPromise = null;
let backupWriteQueue = Promise.resolve();
let backupStatus = { available: false, lastSavedAt: null, restored: false };

function openBackupDb() {
  if (!("indexedDB" in globalThis)) return Promise.reject(new Error("IndexedDB unavailable"));
  if (!backupDbPromise) {
    backupDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(BACKUP_DB_NAME, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(BACKUP_STORE_NAME)) {
          request.result.createObjectStore(BACKUP_STORE_NAME, { keyPath: "id" });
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
  });
}

async function putBackupRecord(record) {
  const database = await openBackupDb();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    transaction.objectStore(BACKUP_STORE_NAME).put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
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
  const daily = keys.map(String).filter((key) => key.startsWith("day:")).sort();
  const stale = daily.slice(0, Math.max(daily.length - MAX_DAILY_BACKUPS, 0));
  if (!stale.length) return;
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    const store = transaction.objectStore(BACKUP_STORE_NAME);
    stale.forEach((key) => store.delete(key));
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

function mirrorLocalBackup(value) {
  const savedAt = Date.now();
  const snapshot = JSON.parse(JSON.stringify(value));
  backupWriteQueue = backupWriteQueue
    .catch(() => {})
    .then(async () => {
      await putBackupRecord({ id: "latest", kind: "latest", savedAt, state: snapshot });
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

async function clearLocalBackups() {
  const database = await openBackupDb();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(BACKUP_STORE_NAME, "readwrite");
    transaction.objectStore(BACKUP_STORE_NAME).clear();
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  backupStatus.available = false;
  backupStatus.lastSavedAt = null;
}

function writeLocalSnapshot(value) {
  const payload = JSON.stringify(value);
  localStorage.setItem(STORAGE_KEY, payload);
  if (localStorage.getItem(STORAGE_KEY) !== payload) throw new Error("Snapshot verification failed");
}

async function loadInitialState() {
  let parsed = null;
  let latestBackup = null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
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
    const localUpdated = Date.parse(parsed.meta?.updatedAt || "") || 0;
    const backupUpdated = Date.parse(latestBackup?.state?.meta?.updatedAt || "") || 0;
    if (latestBackup?.state && backupUpdated > localUpdated) {
      const recovered = normalizeState(latestBackup.state);
      backupStatus.restored = true;
      backupStatus.lastSavedAt = latestBackup.savedAt || null;
      try {
        writeLocalSnapshot(recovered);
      } catch {}
      return recovered;
    }
    const normalized = normalizeState(parsed);
    try {
      writeLocalSnapshot(normalized);
    } catch {}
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
    } catch {}
    return recovered;
  }
  return defaultState();
}

let state = await loadInitialState();
let currentRoute = "home";
let activeMonth = currentMonth();
let billFilter = "all";
let billSearch = "";
let deferredInstallPrompt = null;
let toastAction = null;
let toastTimer = null;
let transactionClockTimer = null;

function saveState() {
  state.meta = { ...(state.meta || {}), updatedAt: new Date().toISOString() };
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
      .then(() => showToast("主存储异常，已写入本机独立备份"))
      .catch(() => showToast("保存失败，请立即导出备份"));
  } else {
    mirror.catch(() => {
      backupStatus.available = false;
    });
  }
}

function routeFromHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const route = raw.split("?")[0];
  return ["home", "bills", "stats", "settings"].includes(route) ? route : "home";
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

function transactionsForMonth(month) {
  return state.transactions.filter((item) => monthFromISO(item.date) === month);
}

function totalsFor(items) {
  const income = sum(items.filter((item) => item.type === "income"), "amount");
  const expense = sum(items.filter((item) => item.type === "expense"), "amount");
  const invest = sum(items.filter((item) => item.type === "invest"), "amount");
  const redeem = sum(items.filter((item) => item.type === "redeem"), "amount");
  return { income, expense, invest, redeem, balance: income - expense };
}

function fundsMarketValue(funds = state.funds || []) {
  return funds.reduce(
    (total, fund) => total + numberValue(fund.shares) * numberValue(fund.nav),
    0
  );
}

function recalculateInvestmentValue() {
  const trackedFundsValue = fundsMarketValue();
  const unlisted = Math.max(numberValue(state.settings.unlistedInvestmentValue), 0);
  state.settings.investmentValue =
    Math.round((trackedFundsValue + unlisted) * 100) / 100;
  return state.settings.investmentValue;
}

function currentTotalBalance() {
  return balanceSummary().total;
}

function balanceSummary() {
  const allTime = totalsFor(state.transactions);
  const cash =
    numberValue(state.settings.openingBalance) +
    allTime.income +
    allTime.redeem -
    allTime.expense -
    allTime.invest;
  const investment = Math.max(numberValue(state.settings.investmentValue), 0);
  return {
    opening: numberValue(state.settings.openingBalance),
    income: allTime.income,
    expense: allTime.expense,
    invest: allTime.invest,
    redeem: allTime.redeem,
    cash,
    investment,
    total: cash + investment,
    current: cash + investment
  };
}

async function fetchFundNav(code) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      script.remove();
      reject(new Error("Fund request timeout"));
    }, 15000);
    script.src = `https://fund.eastmoney.com/pingzhongdata/${encodeURIComponent(code)}.js?rt=${Date.now()}`;
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timeout);
      const trend = Array.isArray(window.Data_netWorthTrend) ? window.Data_netWorthTrend : [];
      const latest = trend.at(-1);
      const nav = numberValue(latest?.y);
      const name = window.fS_name;
      script.remove();
      if (!nav) {
        reject(new Error("Fund data unavailable"));
        return;
      }
      const navDate = latest?.x
        ? new Date(latest.x).toLocaleDateString("sv-SE")
        : todayISO();
      window.Data_netWorthTrend = undefined;
      window.fS_name = undefined;
      resolve({
        code: String(code),
        name: name || `基金 ${code}`,
        nav,
        navDate,
        change: numberValue(latest?.equityReturn)
      });
    };
    script.onerror = () => {
      window.clearTimeout(timeout);
      script.remove();
      reject(new Error("Fund request failed"));
    };
    document.head.appendChild(script);
  });
}

async function syncFunds({ silent = false } = {}) {
  if (!state.funds.length) {
    if (!silent) {
      showToast("还没有添加基金持仓");
      openFundManagerModal();
    }
    return 0;
  }
  let updated = 0;
  for (const fund of state.funds) {
    try {
      const result = await fetchFundNav(fund.code);
      Object.assign(fund, result, { updatedAt: new Date().toISOString() });
      updated += 1;
    } catch {
      // Keep the last successfully saved NAV when a public source is temporarily unavailable.
    }
  }
  if (updated) {
    recalculateInvestmentValue();
    saveState();
    render();
  }
  if (!silent) {
    showToast(updated ? `已更新 ${updated} 只基金净值` : "暂时无法获取基金净值，已保留上次数值");
  }
  return updated;
}

function frequencyLabel(plan) {
  if (plan.frequency === "daily") return "每天";
  if (plan.frequency === "weekly") {
    return `每周${["日", "一", "二", "三", "四", "五", "六"][numberValue(plan.weeklyDay) % 7]}`;
  }
  return `每月 ${Math.max(numberValue(plan.monthlyDay, 1), 1)} 日`;
}

function firstPlanDate(plan, startDate) {
  if (plan.frequency === "daily") return startDate;
  if (plan.frequency === "weekly") {
    const start = fromISO(startDate);
    const target = numberValue(plan.weeklyDay, 1) % 7;
    const offset = (target - start.getDay() + 7) % 7;
    return addDaysISO(startDate, offset);
  }
  const [year, month] = startDate.split("-").map(Number);
  const day = clamp(numberValue(plan.monthlyDay, 1), 1, 28);
  let candidate = `${year}-${pad(month)}-${pad(day)}`;
  if (candidate < startDate) {
    const next = new Date(year, month, 1);
    candidate = `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(day)}`;
  }
  return candidate;
}

function advancePlanDate(plan, dueDate) {
  if (plan.frequency === "daily") return addDaysISO(dueDate, 1);
  if (plan.frequency === "weekly") return addDaysISO(dueDate, 7);
  const [year, month] = dueDate.split("-").map(Number);
  const next = new Date(year, month, 1);
  return `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(clamp(numberValue(plan.monthlyDay, 1), 1, 28))}`;
}

function processDueRecurringPlans({ silent = false } = {}) {
  const today = todayISO();
  let processed = 0;
  let transferred = 0;
  state.recurringPlans
    .filter((plan) => plan.enabled !== false)
    .forEach((plan) => {
      let guard = 0;
      while (plan.nextDate && plan.nextDate <= today && guard < 400) {
        const dueDate = plan.nextDate;
        const duplicate = state.transactions.some(
          (item) => item.recurringPlanId === plan.id && item.date === dueDate
        );
        if (!duplicate) {
          const amount = Math.max(numberValue(plan.amount), 0);
          const fund = state.funds.find((item) => item.id === plan.fundId);
          let units = 0;
          if (fund && numberValue(fund.nav) > 0) {
            units = Math.round((amount / numberValue(fund.nav)) * 10000) / 10000;
            fund.shares = Math.round((numberValue(fund.shares) + units) * 10000) / 10000;
            fund.updatedAt = new Date().toISOString();
          } else {
            state.settings.unlistedInvestmentValue =
              Math.round((numberValue(state.settings.unlistedInvestmentValue) + amount) * 100) / 100;
          }
          state.transactions.push({
            id: uid(),
            type: "invest",
            amount,
            account: plan.account || "bank",
            date: dueDate,
            time: "09:00",
            note: `定投 · ${plan.name}`,
            recurringPlanId: plan.id,
            fundId: plan.fundId || "",
            units,
            createdAt: new Date().toISOString()
          });
          processed += 1;
          transferred += amount;
        }
        plan.lastRunDate = dueDate;
        plan.nextDate = advancePlanDate(plan, dueDate);
        guard += 1;
      }
    });
  if (processed) {
    recalculateInvestmentValue();
    saveState();
    render();
    if (!silent) {
      showToast(`已自动补记 ${processed} 笔定投，共 ${formatMoney(transferred)}`);
    }
  }
  return { processed, transferred };
}

function sortedTransactions(items) {
  return [...items].sort((a, b) =>
    `${b.date}T${b.time || "00:00"}`.localeCompare(`${a.date}T${a.time || "00:00"}`)
  );
}

function categoryTotals(items, type = "expense") {
  const filtered = items.filter((item) => item.type === type);
  const total = sum(filtered, "amount");
  const map = new Map();
  filtered.forEach((item) => {
    const current = map.get(item.category) || 0;
    map.set(item.category, current + numberValue(item.amount));
  });
  return Array.from(map.entries())
    .map(([categoryId, amount]) => ({
      category: getCategory(type, categoryId),
      amount,
      percent: total ? Math.round((amount / total) * 100) : 0
    }))
    .sort((a, b) => b.amount - a.amount);
}

function accountTotals(items) {
  const map = new Map();
  items
    .filter((item) => item.type === "expense")
    .forEach((item) => map.set(item.account, (map.get(item.account) || 0) + numberValue(item.amount)));
  return Array.from(map.entries())
    .map(([account, amount]) => ({ account, name: accountName(account), amount }))
    .sort((a, b) => b.amount - a.amount);
}

function renderSidebar() {
  const nav = [
    { route: "home", label: "首页", icon: "home" },
    { route: "bills", label: "账单", icon: "receipt" },
    { route: "stats", label: "统计", icon: "pie-chart" },
    { route: "settings", label: "设置", icon: "settings" }
  ];
  const balance = balanceSummary();
  return `
    <aside class="fin-sidebar">
      <div class="fin-brand">
        <div class="fin-brand-mark">¥</div>
        <div>
          <div class="fin-brand-name">简账</div>
          <div class="fin-brand-tagline">每天的收入与支出</div>
        </div>
      </div>
      <nav class="fin-nav" aria-label="主导航">
        ${nav
          .map(
            (item) => `
              <button class="fin-nav-item ${currentRoute === item.route ? "active" : ""}" data-action="navigate" data-route="${item.route}">
                ${icon(item.icon)}<span>${item.label}</span>
              </button>
            `
          )
          .join("")}
      </nav>
      <div class="fin-sidebar-spacer"></div>
      <div class="fin-sidebar-note">
        <span>${icon("wallet")}当前总资产</span>
        <strong>${balance.total < 0 ? "-" : ""}${formatMoney(balance.total)}</strong>
        <p>可用余额 ${formatMoney(balance.cash)} · 投资资产 ${formatMoney(balance.investment)}</p>
      </div>
      <div class="fin-sidebar-footer">
        <div class="fin-user-avatar">账</div>
        <div>
          <div class="fin-user-name">本地账本</div>
          <div class="fin-user-caption">数据仅保存在此设备</div>
        </div>
      </div>
    </aside>
  `;
}

function renderMobileChrome() {
  const nav = [
    { route: "home", label: "首页", icon: "home" },
    { route: "bills", label: "账单", icon: "receipt" },
    { route: "stats", label: "统计", icon: "pie-chart" },
    { route: "settings", label: "设置", icon: "settings" }
  ];
  return {
    header: `
      <header class="fin-mobile-header">
        <div class="fin-mobile-brand"><div class="fin-brand-mark">¥</div><span>简账</span></div>
        <button class="fin-mobile-add" data-action="add-tx" data-type="expense" aria-label="记一笔">${icon("plus")}</button>
      </header>
    `,
    nav: `
      <nav class="fin-mobile-nav" aria-label="手机主导航">
        ${nav
          .map(
            (item) => `
              <button class="fin-mobile-nav-item ${currentRoute === item.route ? "active" : ""}" data-action="navigate" data-route="${item.route}">
                ${icon(item.icon)}<span>${item.label}</span>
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
    <header class="fin-page-head">
      <div>
        <p class="fin-eyebrow">${escapeHTML(eyebrow)}</p>
        <h1>${escapeHTML(title)}</h1>
        ${subtitle ? `<p class="fin-page-sub">${escapeHTML(subtitle)}</p>` : ""}
      </div>
      ${actions ? `<div class="fin-actions">${actions}</div>` : ""}
    </header>
  `;
}

function renderCategoryIcon(category, className = "") {
  return `<span class="category-icon ${className}" style="--category-color:${category.color};--category-soft:${category.soft}">${icon(category.icon)}</span>`;
}

function renderTxRow(item, compact = false) {
  const category = getCategory(item.type, item.category);
  const isTransfer = Boolean(TRANSFER_VISUALS[item.type]);
  return `
    <div class="tx-row">
      ${renderCategoryIcon(category, "fin-icon-22")}
      <div class="tx-copy">
        <div class="tx-title">${escapeHTML(item.note || category.name)}</div>
        <div class="tx-meta">${escapeHTML(category.name)} · ${escapeHTML(accountName(item.account))} · ${escapeHTML(item.time || "未记时间")}${item.recurringPlanId ? " · 自动定投" : ""}</div>
      </div>
      <div class="tx-amount ${isTransfer ? "transfer" : item.type}">${isTransfer ? formatMoney(item.amount) : signedMoney(item.type, item.amount)}</div>
      ${
        compact || item.recurringPlanId
          ? ""
          : `
            <div class="tx-actions">
              ${isTransfer ? "" : `<button class="icon-action" data-action="edit-tx" data-id="${item.id}" aria-label="编辑">${icon("edit")}</button>`}
              <button class="icon-action danger" data-action="delete-tx" data-id="${item.id}" aria-label="删除">${icon("trash")}</button>
            </div>
          `
      }
    </div>
  `;
}

function renderInsightList(items, type = "expense") {
  const rows = categoryTotals(items, type).slice(0, 4);
  if (!rows.length) {
    return '<div class="empty-state" style="padding:18px 4px"><p>这个月还没有可统计的数据</p></div>';
  }
  return `
    <div class="insight-list">
      ${rows
        .map(
          (row) => `
            <div class="insight-row">
              <div class="insight-head">
                <span class="insight-name">
                  <span style="color:${row.category.color}">${icon(row.category.icon)}</span>
                  <span>${escapeHTML(row.category.name)}</span>
                </span>
                <span class="insight-amount">${formatMoney(row.amount)}</span>
              </div>
              <div class="progress-track"><span style="width:${row.percent}%;--bar-color:${row.category.color}"></span></div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderHome() {
  const month = currentMonth();
  const monthItems = transactionsForMonth(month);
  const todayItems = sortedTransactions(state.transactions.filter((item) => item.date === todayISO()));
  const todayTotals = totalsFor(todayItems);
  const balance = balanceSummary();
  const quickCategories = CATEGORY_SETS.expense.slice(0, 8);

  return `
    ${renderPageHeader(
      formatLongDate(),
      "钱有多少，一目了然",
      "先记下现在总共有多少钱，之后每记一笔收入或支出，余额都会自动变化。",
      `
        <button class="fin-btn fin-btn-primary" data-action="add-tx" data-type="expense">${icon("plus")}记一笔</button>
        <button class="fin-btn fin-btn-secondary" data-action="add-tx" data-type="income">${icon("arrow-down-left")}记收入</button>
      `
    )}
    <section class="fin-summary-band">
      <div class="summary-copy">
        <div>
          <div class="summary-kicker">${icon("wallet")}当前总资产</div>
          <p class="summary-label">可用余额加上基金等投资资产的当前市值</p>
          <div class="summary-balance"><strong>${balance.total < 0 ? "-" : ""}${formatMoney(balance.total)}</strong></div>
        </div>
        <div class="summary-stats">
          <div class="summary-stat income"><span>${icon("arrow-down-left")}今日收入</span><strong>+${formatMoney(todayTotals.income)}</strong></div>
          <div class="summary-stat expense"><span>${icon("arrow-up-right")}今日支出</span><strong>-${formatMoney(todayTotals.expense)}</strong></div>
        </div>
      </div>
      <div class="budget-side balance-side">
        <div class="balance-line"><span>可用余额</span><strong>${balance.cash < 0 ? "-" : ""}${formatMoney(balance.cash)}</strong></div>
        <div class="balance-line income"><span>投资资产</span><strong>${formatMoney(balance.investment)}</strong></div>
        <div class="balance-line"><span>资产总计</span><strong>${balance.total < 0 ? "-" : ""}${formatMoney(balance.total)}</strong></div>
        <div class="balance-actions">
          <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-balance">${icon("edit")}校准资产</button>
          <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-transfer" data-direction="invest">${icon("trending-up")}定投转入</button>
        </div>
      </div>
    </section>

    <div class="home-grid">
      <section class="fin-panel">
        <div class="fin-panel-head">
          <div><h2 class="fin-panel-title">今天的账单</h2><p class="fin-panel-sub">${todayItems.length ? `共 ${todayItems.length} 笔` : "还没有记录"}</p></div>
          <button class="fin-link" data-action="navigate" data-route="bills">全部账单 ${icon("arrow-right")}</button>
        </div>
        ${
          todayItems.length
            ? `<div class="tx-list">${todayItems.map((item) => renderTxRow(item)).join("")}</div>`
            : `
              <div class="empty-state">
                <div class="empty-icon">${icon("receipt")}</div>
                <h3>今天还没有账单</h3>
                <p>花几秒钟记下第一笔，月底会轻松很多。</p>
                <button class="fin-btn fin-btn-primary fin-btn-sm" data-action="add-tx" data-type="expense">${icon("plus")}记下第一笔</button>
              </div>
            `
        }
      </section>
      <div class="home-side">
        <section class="fin-panel">
          <div class="fin-panel-head">
            <div><h2 class="fin-panel-title">快速记一笔</h2><p class="fin-panel-sub">点分类直接填写</p></div>
          </div>
          <div class="quick-grid">
            ${quickCategories
              .map(
                (category) => `
                  <button class="quick-category" data-action="add-tx" data-type="expense" data-category="${category.id}">
                    ${renderCategoryIcon(category)}
                    <span>${escapeHTML(category.name)}</span>
                  </button>
                `
              )
              .join("")}
          </div>
          <div class="investment-quick">
            <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-transfer" data-direction="invest">${icon("trending-up")}定投 / 转入投资</button>
            <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-transfer" data-direction="redeem" ${balance.investment <= 0 ? "disabled" : ""}>${icon("wallet")}赎回转回</button>
            <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-funds">${icon("rotate-ccw")}基金自动净值</button>
            <button class="fin-btn fin-btn-secondary fin-btn-sm" data-action="open-plans">${icon("calendar")}定投计划</button>
          </div>
        </section>
        <section class="fin-panel">
          <div class="fin-panel-head">
            <div><h2 class="fin-panel-title">本月支出去向</h2><p class="fin-panel-sub">按分类统计</p></div>
            <button class="fin-link" data-action="navigate" data-route="stats">看统计 ${icon("arrow-right")}</button>
          </div>
          ${renderInsightList(monthItems, "expense")}
        </section>
      </div>
    </div>
  `;
}

function filterTransactions() {
  let items = transactionsForMonth(activeMonth);
  if (billFilter === "transfer") {
    items = items.filter((item) => item.type === "invest" || item.type === "redeem");
  } else if (billFilter !== "all") {
    items = items.filter((item) => item.type === billFilter);
  }
  const keyword = billSearch.trim().toLowerCase();
  if (keyword) {
    items = items.filter((item) => {
      const category = getCategory(item.type, item.category);
      return (
        String(item.note || "").toLowerCase().includes(keyword) ||
        category.name.toLowerCase().includes(keyword) ||
        accountName(item.account).toLowerCase().includes(keyword) ||
        String(item.amount).includes(keyword)
      );
    });
  }
  return sortedTransactions(items);
}

function groupTransactionsByDay(items) {
  const groups = new Map();
  items.forEach((item) => {
    if (!groups.has(item.date)) groups.set(item.date, []);
    groups.get(item.date).push(item);
  });
  return Array.from(groups.entries()).map(([date, transactions]) => ({
    date,
    transactions,
    totals: totalsFor(transactions)
  }));
}

function renderBills() {
  const monthTotals = totalsFor(transactionsForMonth(activeMonth));
  const filtered = filterTransactions();
  const groups = groupTransactionsByDay(filtered);
  return `
    ${renderPageHeader(
      "账单明细",
      "每一笔都有迹可循",
      "按月查看、筛选和搜索，也可以随时修改分类、金额和备注。",
      `<button class="fin-btn fin-btn-primary" data-action="add-tx" data-type="expense">${icon("plus")}记一笔</button>`
    )}
    <div class="month-toolbar">
      <div class="month-switch">
        <button class="fin-icon-btn" data-action="shift-month" data-direction="-1" aria-label="上个月">${icon("chevron-left")}</button>
        <div class="month-label">${escapeHTML(monthLabel(activeMonth))}</div>
        <button class="fin-icon-btn" data-action="shift-month" data-direction="1" aria-label="下个月">${icon("chevron-right")}</button>
      </div>
      <div class="month-summary-mini">
        <span>收入<strong>+${formatMoney(monthTotals.income)}</strong></span>
        <span>支出<strong>-${formatMoney(monthTotals.expense)}</strong></span>
      </div>
    </div>
    <div class="filter-bar">
      <div class="filter-tabs">
        <button class="filter-tab ${billFilter === "all" ? "active" : ""}" data-action="bill-filter" data-filter="all">全部</button>
        <button class="filter-tab ${billFilter === "expense" ? "active" : ""}" data-action="bill-filter" data-filter="expense">支出</button>
        <button class="filter-tab ${billFilter === "income" ? "active" : ""}" data-action="bill-filter" data-filter="income">收入</button>
        <button class="filter-tab ${billFilter === "transfer" ? "active" : ""}" data-action="bill-filter" data-filter="transfer">投资转移</button>
      </div>
      <label class="search-box">
        <span class="sr-only">搜索账单</span>
        ${icon("search")}
        <input id="bill-search" type="search" value="${escapeHTML(billSearch)}" placeholder="搜索分类、账户或备注" />
      </label>
    </div>
    <section class="fin-panel bills-panel">
      ${
        groups.length
          ? groups
              .map(
                (group) => `
                  <div class="tx-group">
                    <div class="tx-day-head">
                      <strong>${escapeHTML(relativeDay(group.date))} · ${escapeHTML(formatShortDate(group.date))}</strong>
                      <span>${[
                        group.totals.income ? `收入 +${formatMoney(group.totals.income)}` : "",
                        group.totals.expense ? `支出 -${formatMoney(group.totals.expense)}` : "",
                        group.totals.invest ? `转入投资 ${formatMoney(group.totals.invest)}` : "",
                        group.totals.redeem ? `赎回转回 ${formatMoney(group.totals.redeem)}` : ""
                      ].filter(Boolean).join(" · ")}</span>
                    </div>
                    <div class="tx-list">${group.transactions.map((item) => renderTxRow(item)).join("")}</div>
                  </div>
                `
              )
              .join("")
          : `
            <div class="empty-state">
              <div class="empty-icon">${icon("search")}</div>
              <h3>没有找到符合条件的账单</h3>
              <p>可以切换月份、收支类型，或清空搜索关键词。</p>
            </div>
          `
      }
    </section>
  `;
}

function renderDailyBars(month, transactions) {
  const [year, monthNumber] = month.split("-").map(Number);
  const dayCount = new Date(year, monthNumber, 0).getDate();
  const expenses = Array.from({ length: dayCount }, (_, index) => {
    const date = `${month}-${pad(index + 1)}`;
    return {
      day: index + 1,
      amount: sum(transactions.filter((item) => item.date === date && item.type === "expense"), "amount")
    };
  });
  const max = Math.max(...expenses.map((item) => item.amount), 1);
  const today = todayISO();
  return `
    <div class="daily-bars">
      ${expenses
        .map((item) => {
          const date = `${month}-${pad(item.day)}`;
          const height = item.amount > 0 ? Math.max(4, Math.round((item.amount / max) * 100)) : 2;
          return `
            <div class="daily-bar-col ${date === today ? "today" : ""}" title="${item.day}日：${formatMoney(item.amount)}">
              <div class="daily-bar-track"><div class="daily-bar-fill" style="height:${height}%"></div></div>
              <span class="daily-bar-label">${item.day}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderStats() {
  const items = transactionsForMonth(activeMonth);
  const totals = totalsFor(items);
  const savingsRate = totals.income > 0 ? Math.round((totals.balance / totals.income) * 100) : 0;
  const categories = categoryTotals(items, "expense");
  const accounts = accountTotals(items);
  return `
    ${renderPageHeader(
      "收支统计",
      "看见钱的方向",
      "统计用于理解自己的节奏，不需要因为某一天花得多而焦虑。",
      `<button class="fin-btn fin-btn-primary" data-action="add-tx" data-type="expense">${icon("plus")}记一笔</button>`
    )}
    <div class="month-toolbar">
      <div class="month-switch">
        <button class="fin-icon-btn" data-action="shift-month" data-direction="-1" aria-label="上个月">${icon("chevron-left")}</button>
        <div class="month-label">${escapeHTML(monthLabel(activeMonth))}</div>
        <button class="fin-icon-btn" data-action="shift-month" data-direction="1" aria-label="下个月">${icon("chevron-right")}</button>
      </div>
      <div class="month-summary-mini"><span>共 ${items.length} 笔记录</span></div>
    </div>
    <section class="metric-grid">
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">本月收入</span><span class="metric-icon income">${icon("arrow-down-left")}</span></div>
        <div class="metric-value">+${formatMoney(totals.income)}</div>
        <div class="metric-hint">所有收入账户合计</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">本月支出</span><span class="metric-icon expense">${icon("arrow-up-right")}</span></div>
        <div class="metric-value">-${formatMoney(totals.expense)}</div>
        <div class="metric-hint">${items.filter((item) => item.type === "expense").length} 笔支出</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">本月结余</span><span class="metric-icon">${icon("wallet")}</span></div>
        <div class="metric-value">${totals.balance < 0 ? "-" : ""}${formatMoney(totals.balance)}</div>
        <div class="metric-hint">收入减去支出</div>
      </article>
      <article class="metric-card">
        <div class="metric-top"><span class="metric-label">储蓄率</span><span class="metric-icon amber">${icon("target")}</span></div>
        <div class="metric-value">${totals.income ? `${savingsRate}%` : "--"}</div>
        <div class="metric-hint">${totals.income ? (savingsRate >= 20 ? "保持得不错" : "可作为下月参考") : "录入收入后计算"}</div>
      </article>
    </section>
    <div class="stats-grid">
      <section class="fin-panel">
        <div class="fin-panel-head">
          <div><h2 class="fin-panel-title">每日支出</h2><p class="fin-panel-sub">橙色代表今天</p></div>
          <span class="budget-badge" style="color:var(--muted);background:var(--surface-soft)">${formatMoney(totals.expense)}</span>
        </div>
        ${items.length ? renderDailyBars(activeMonth, items) : '<div class="empty-state"><div class="empty-icon">' + icon("pie-chart") + '</div><h3>还没有统计数据</h3><p>记录几笔账单后，这里会出现每日柱状图。</p></div>'}
      </section>
      <section class="fin-panel">
        <div class="fin-panel-head">
          <div><h2 class="fin-panel-title">分类占比</h2><p class="fin-panel-sub">本月支出分类</p></div>
        </div>
        ${
          categories.length
            ? `
              <div class="category-bars">
                ${categories
                  .slice(0, 8)
                  .map(
                    (row) => `
                      <div class="category-bar-row">
                        <div class="category-bar-head">
                          <span class="category-bar-name"><span style="color:${row.category.color}">${icon(row.category.icon)}</span><strong>${escapeHTML(row.category.name)}</strong><span>${row.percent}%</span></span>
                          <span class="category-bar-amount">${formatMoney(row.amount)}</span>
                        </div>
                        <div class="progress-track"><span style="width:${row.percent}%;--bar-color:${row.category.color}"></span></div>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            `
            : '<div class="empty-state" style="padding:18px 4px"><p>暂无支出分类数据</p></div>'
        }
      </section>
      <section class="fin-panel">
        <div class="fin-panel-head">
          <div><h2 class="fin-panel-title">支出账户</h2><p class="fin-panel-sub">本月各账户支出</p></div>
        </div>
        ${
          accounts.length
            ? `<div class="account-list">${accounts.map((item) => `<div class="account-row"><span>${escapeHTML(item.name)}</span><strong>${formatMoney(item.amount)}</strong></div>`).join("")}</div>`
            : '<div class="empty-state" style="padding:18px 4px"><p>暂无账户数据</p></div>'
        }
      </section>
    </div>
  `;
}

function renderSettings() {
  const balance = balanceSummary();
  const budget = numberValue(state.settings.monthlyBudget, 5000);
  const storageSize = new Blob([JSON.stringify(state)]).size;
  const backupTime = backupStatus.lastSavedAt
    ? new Intl.DateTimeFormat("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(backupStatus.lastSavedAt))
    : "等待首次保存";
  return `
    ${renderPageHeader("设置", "把账本调成适合你的样子", "总资产、可用余额、投资资产、可选预算和数据都保存在当前设备。")}
    <div class="settings-layout">
      <section class="settings-panel">
        <div class="section-heading">
          <div><h2>资产总览</h2><p>总资产 = 可用余额 + 投资资产当前市值</p></div>
          <span class="metric-icon">${icon("wallet")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title" style="font-size:18px">${balance.total < 0 ? "-" : ""}${formatMoney(balance.total)}</div>
            <p>可用余额 ${balance.cash < 0 ? "-" : ""}${formatMoney(balance.cash)} · 投资资产 ${formatMoney(balance.investment)}</p>
            <p>定投和赎回只改变资产构成，不会增加消费或收入。</p>
          </div>
          <div class="settings-action-group">
            <button class="fin-btn fin-btn-primary" data-action="open-balance">${icon("edit")}校准余额与基金</button>
            <button class="fin-btn fin-btn-secondary" data-action="open-transfer" data-direction="invest">${icon("trending-up")}定投转入</button>
            <button class="fin-btn fin-btn-secondary" data-action="open-transfer" data-direction="redeem" ${balance.investment <= 0 ? "disabled" : ""}>${icon("wallet")}赎回转回</button>
            <button class="fin-btn fin-btn-secondary" data-action="open-funds">${icon("rotate-ccw")}基金管理</button>
            <button class="fin-btn fin-btn-secondary" data-action="open-plans">${icon("calendar")}定投计划</button>
          </div>
        </div>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div><h2>可选：每月预算</h2><p>不设预算也完全可以正常记账</p></div>
          <span class="metric-icon amber">${icon("target")}</span>
        </div>
        <form id="budget-form">
          <div class="form-grid">
            <div class="field span-2">
              <label for="monthly-budget">每月支出预算</label>
              <div class="input-unit"><input id="monthly-budget" name="monthlyBudget" type="number" min="0" max="1000000" step="100" value="${budget}" required /><span>元</span></div>
              <span class="field-help">设置为 0 表示不使用预算功能。</span>
            </div>
          </div>
          <div class="budget-preview">${icon("info")}<span>首页默认突出总资产和今日收支。预算作为可选功能保留在统计与设置中。</span></div>
          <div class="settings-form-footer"><button class="fin-btn fin-btn-primary" type="submit">${icon("check")}保存预算</button></div>
        </form>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div><h2>手机与离线使用</h2><p>添加到主屏幕后可以像普通应用一样打开</p></div>
          <span class="metric-icon">${icon("smartphone")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy">
            <div class="settings-row-title">${icon("smartphone")}安装简账</div>
            <p>${deferredInstallPrompt ? "当前浏览器支持直接安装。" : "iPhone 可在 Safari 分享菜单中选择“添加到主屏幕”。"}</p>
          </div>
          <button class="fin-btn fin-btn-secondary" data-action="install-app">${icon("download")}${deferredInstallPrompt ? "安装到设备" : "查看安装说明"}</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("shield-check")}离线可用</div><p>应用界面和已打开的功能会缓存到本机。</p></div>
          <span class="budget-badge" style="color:var(--income);background:var(--income-soft)">已启用</span>
        </div>
        <div class="privacy-note">${icon("shield-check")}<span>简账当前不上传任何账单数据。所有收支记录都保存在这个浏览器中，清除网站数据前请先导出备份。</span></div>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div><h2>数据与备份</h2><p>当前本地数据约 ${(storageSize / 1024).toFixed(1)} KB</p></div>
          <span class="metric-icon amber">${icon("database")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("download")}导出备份</div><p>下载包含全部账单、总资产、基金市值与预算的 JSON 文件，可用于换手机迁移。</p></div>
          <button class="fin-btn fin-btn-secondary" data-action="export-data">${icon("download")}导出数据</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("upload")}导入备份</div><p>从另一台设备恢复账单，将覆盖当前数据。</p></div>
          <button class="fin-btn fin-btn-secondary" data-action="import-data">${icon("upload")}选择文件</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("shield-check")}本机自动备份</div><p>每次保存会镜像到独立数据库，并按天保留最近 ${MAX_DAILY_BACKUPS} 份快照。最近备份：${escapeHTML(backupTime)}。</p></div>
          <button class="fin-btn fin-btn-secondary" data-action="restore-backup" ${backupStatus.available ? "" : "disabled"}>${icon("rotate-ccw")}恢复最近备份</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("sparkles")}体验数据</div><p>载入一组收入与支出示例，快速查看完整界面。</p></div>
          <button class="fin-btn fin-btn-secondary" data-action="load-demo">${icon("sparkles")}载入示例</button>
        </div>
      </section>

      <section class="settings-panel">
        <div class="section-heading">
          <div><h2>重新开始</h2><p>清空当前浏览器里的全部简账数据</p></div>
          <span class="metric-icon expense">${icon("rotate-ccw")}</span>
        </div>
        <div class="settings-row">
          <div class="settings-row-copy"><div class="settings-row-title">${icon("trash")}清空全部数据</div><p>建议先导出备份，清空后无法从浏览器恢复。</p></div>
          <button class="fin-btn fin-btn-danger" data-action="clear-data">${icon("trash")}清空数据</button>
        </div>
      </section>
    </div>
  `;
}

function renderCurrentPage() {
  if (currentRoute === "bills") return renderBills();
  if (currentRoute === "stats") return renderStats();
  if (currentRoute === "settings") return renderSettings();
  return renderHome();
}

function render() {
  currentRoute = routeFromHash();
  const mobile = renderMobileChrome();
  document.getElementById("app").innerHTML = `
    <div class="fin-app">
      ${renderSidebar()}
      <div class="fin-main">
        ${mobile.header}
        <main class="fin-page">${renderCurrentPage()}</main>
      </div>
      ${mobile.nav}
    </div>
  `;
  document.title = `${routeTitle(currentRoute)} · 简账`;
  if (billSearch) {
    const search = document.getElementById("bill-search");
    if (search) {
      search.focus();
      search.setSelectionRange(search.value.length, search.value.length);
    }
  }
}

function routeTitle(route) {
  return { home: "首页", bills: "账单", stats: "统计", settings: "设置" }[route] || "首页";
}

function openModal({ eyebrow = "", title, description = "", body, footer = "", locked = false }) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-backdrop" data-action="${locked ? "" : "modal-backdrop"}">
      <div class="fin-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <div>
            ${eyebrow ? `<p class="modal-eyebrow">${escapeHTML(eyebrow)}</p>` : ""}
            <h2 class="modal-title" id="modal-title">${escapeHTML(title)}</h2>
            ${description ? `<p class="modal-desc">${escapeHTML(description)}</p>` : ""}
          </div>
          ${locked ? "" : `<button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">${icon("x")}</button>`}
        </div>
        <div class="modal-body">${body}</div>
        ${footer}
      </div>
    </div>
  `;
  document.body.classList.add("fin-modal-root-open");
  window.setTimeout(() => root.querySelector("input:not([type=hidden]), select, button")?.focus({ preventScroll: true }), 30);
}

function closeModal() {
  window.clearInterval(transactionClockTimer);
  transactionClockTimer = null;
  document.getElementById("modal-root").innerHTML = "";
  document.body.classList.remove("fin-modal-root-open");
}

function renderCategoryChoices(type, selectedId) {
  return CATEGORY_SETS[type]
    .map(
      (category) => `
        <button
          type="button"
          class="category-choice ${category.id === selectedId ? "active" : ""}"
          data-action="select-category"
          data-category="${category.id}"
          style="--choice-color:${category.color};--choice-soft:${category.soft};--choice-border:${category.color}55"
        >
          ${icon(category.icon)}
          <span>${escapeHTML(category.name)}</span>
        </button>
      `
    )
    .join("");
}

function renderAccountChoices(selectedId) {
  return ACCOUNTS.map(
    (account) => `
      <button type="button" class="account-choice ${account.id === selectedId ? "active" : ""}" data-action="select-account" data-account="${account.id}">
        ${escapeHTML(account.name)}
      </button>
    `
  ).join("");
}

function defaultTransactionDate() {
  return todayISO();
}

function currentTimeValue(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function updateAutoTransactionTime(form, { force = false } = {}) {
  if (!form) return;
  const now = new Date();
  if (force || form.dataset.dateManual !== "true") {
    form.elements.date.value = toISO(now);
  }
  if (force || form.dataset.timeManual !== "true") {
    form.elements.time.value = currentTimeValue(now);
  }
}

function startTransactionClock() {
  window.clearInterval(transactionClockTimer);
  transactionClockTimer = window.setInterval(() => {
    const form =
      document.getElementById("transaction-form") || document.getElementById("transfer-form");
    if (form) updateAutoTransactionTime(form);
  }, 30000);
}

function openBalanceModal({ firstRun = false } = {}) {
  const balance = balanceSummary();
  openModal({
    eyebrow: firstRun ? "先设置资产" : "校准资产",
    title: "你现在总共有多少钱？",
    description: "可用余额是银行卡、微信、支付宝、现金等能直接花的钱；投资资产是基金等当前市值。",
    body: `
      <form id="balance-form">
        <div class="field">
          <span class="field-label">可用余额</span>
          <div class="amount-box" style="margin-top:6px">
            <span>¥</span>
            <input id="current-balance" name="currentBalance" type="number" inputmode="decimal" min="-999999999" max="999999999" step="0.01" value="${state.settings.balanceConfigured ? numberValue(balance.cash).toFixed(2).replace(/\\.00$/, "") : ""}" placeholder="0.00" required />
          </div>
        </div>
        <div class="field" style="margin-top:15px">
          <span class="field-label">投资资产当前市值</span>
          <div class="amount-box" style="margin-top:6px">
            <span>¥</span>
            <input id="investment-value" name="investmentValue" type="number" inputmode="decimal" min="0" max="999999999" step="0.01" value="${numberValue(state.settings.investmentValue).toFixed(2).replace(/\\.00$/, "")}" placeholder="0.00" required />
          </div>
        </div>
        <div class="privacy-note" style="margin-top:16px;color:#35506f;background:var(--brand-soft)">
          ${icon("info")}
          <span>这里填写“现在此刻”的金额。系统会根据已有账单自动倒推出起始可用余额；定投和赎回只在不同资产之间转移，不会重复算作收入或支出。</span>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="fin-btn fin-btn-secondary" data-action="${firstRun ? "dismiss-balance" : "close-modal"}">${firstRun ? "稍后再设" : "取消"}</button>
          <button type="submit" class="fin-btn fin-btn-primary">${icon("check")}保存资产</button>
        </div>
      </form>
    `
  });
}

function openTransferModal(direction = "invest") {
  const isInvest = direction === "invest";
  const balance = balanceSummary();
  const now = new Date();
  const fundOptions = isInvest
    ? [
        '<option value="">暂不指定基金（计入其他投资）</option>',
        ...state.funds.map(
          (fund) => `<option value="${fund.id}">${escapeHTML(fund.name || fund.code)}</option>`
        )
      ].join("")
    : [
        ...(numberValue(state.settings.unlistedInvestmentValue) > 0
          ? ['<option value="unlisted">其他投资</option>']
          : []),
        ...state.funds.map(
          (fund) => `<option value="${fund.id}">${escapeHTML(fund.name || fund.code)}</option>`
        )
      ].join("");
  openModal({
    eyebrow: isInvest ? "资产转移" : "资产转移",
    title: isInvest ? "定投 / 转入投资" : "基金赎回 / 转回余额",
    description: isInvest
      ? "这笔钱会从可用余额转入投资资产，总资产不变，不计作消费。"
      : "这笔钱会从投资资产转回可用余额，总资产不变，不计作收入。",
    body: `
      <form id="transfer-form" data-date-manual="false" data-time-manual="false">
        <input type="hidden" name="direction" value="${isInvest ? "invest" : "redeem"}" />
        <div class="amount-box">
          <span>¥</span>
          <input id="transfer-amount" name="amount" type="number" inputmode="decimal" min="0.01" max="${isInvest ? "99999999" : Math.max(balance.investment, 0).toFixed(2)}" step="0.01" placeholder="0.00" required />
        </div>
        <div class="quick-amounts">
          ${(isInvest ? [100, 500, 1000, 5000] : [100, 500, 1000])
            .map((amount) => `<button type="button" class="quick-amount" data-action="transfer-quick-amount" data-amount="${amount}">${amount}</button>`)
            .join("")}
          <button type="button" class="quick-amount" data-action="transfer-quick-amount" data-amount="clear">清零</button>
        </div>
        <div class="privacy-note" style="margin-top:15px;color:#35506f;background:var(--brand-soft)">
          ${icon("info")}
          <span>${isInvest ? `当前可用余额 ${formatMoney(balance.cash)}` : `当前投资资产市值 ${formatMoney(balance.investment)}`}</span>
        </div>
        <div class="form-grid" style="margin-top:16px">
          <div class="field span-2">
            <span class="field-label">${isInvest ? "资金来源账户" : "转回账户"}</span>
            <div class="account-picker" id="transfer-account-picker">${renderAccountChoices("bank")}</div>
            <input type="hidden" name="account" id="transfer-account" value="bank" />
          </div>
          <div class="field span-2">
            <label for="transfer-fund">${isInvest ? "买入基金（可选）" : "赎回来源"}</label>
            <select id="transfer-fund" name="fundId" ${isInvest ? "" : "required"}>${fundOptions}</select>
            <span class="field-help">${isInvest ? "选择具体基金会按最新净值估算新增份额；不选则计入其他投资。" : "选择要赎回的基金；其他投资可计入手动维护的投资市值。"}</span>
          </div>
          <div class="field">
            <div class="label-line">
              <label for="transfer-date">日期</label>
              <button class="inline-action" type="button" data-action="use-current-time">自动时间</button>
            </div>
            <input id="transfer-date" name="date" type="date" value="${todayISO()}" required />
          </div>
          <div class="field">
            <label for="transfer-time">时间</label>
            <input id="transfer-time" name="time" type="time" value="${currentTimeValue(now)}" />
          </div>
          <div class="field span-2">
            <label for="transfer-note">备注（选填）</label>
            <input id="transfer-note" name="note" type="text" maxlength="80" value="${isInvest ? "基金定投" : "基金赎回"}" />
            <span class="field-help">日期和时间会自动读取并校准手机当前时间，保存后不会影响总资产。</span>
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="fin-btn fin-btn-secondary" data-action="close-modal">取消</button>
          <button type="submit" class="fin-btn fin-btn-primary">${icon("check")}${isInvest ? "确认转入投资" : "确认赎回转回"}</button>
        </div>
      </form>
    `
  });
  startTransactionClock();
}

function openFundManagerModal() {
  const funds = state.funds || [];
  const fundsValue = fundsMarketValue(funds);
  openModal({
    eyebrow: "基金自动净值",
    title: "管理基金持仓",
    description: "填写基金代码和持有份额，打开简账时会自动获取最新单位净值并更新市值。",
    body: `
      <div class="fund-total-box">
        <span>已管理基金市值</span>
        <strong>${formatMoney(fundsValue)}</strong>
        <small>净值来自公开数据源，仅供记账参考</small>
      </div>
      <div class="fund-list">
        ${
          funds.length
            ? funds
                .map(
                  (fund) => `
                    <div class="fund-row">
                      <div class="fund-copy">
                        <strong>${escapeHTML(fund.name || `基金 ${fund.code}`)}</strong>
                        <span>${escapeHTML(fund.code)} · ${numberValue(fund.shares).toFixed(2)} 份 · 净值 ${numberValue(fund.nav).toFixed(4)}${fund.navDate ? `（${escapeHTML(fund.navDate)}）` : ""}</span>
                      </div>
                      <strong class="fund-value">${formatMoney(numberValue(fund.shares) * numberValue(fund.nav))}</strong>
                      <button class="icon-action danger" type="button" data-action="delete-fund" data-id="${fund.id}" aria-label="删除基金">${icon("trash")}</button>
                    </div>
                  `
                )
                .join("")
            : '<div class="fund-empty">还没有基金持仓，可以在下面添加一只。</div>'
        }
      </div>
      <form id="fund-form">
        <div class="form-grid" style="margin-top:15px">
          <div class="field">
            <label for="fund-code">基金代码</label>
            <input id="fund-code" name="code" type="text" inputmode="numeric" pattern="\\d{6}" maxlength="6" placeholder="例如 001186" required />
          </div>
          <div class="field">
            <label for="fund-shares">持有份额</label>
            <input id="fund-shares" name="shares" type="number" inputmode="decimal" min="0.0001" max="999999999" step="0.0001" placeholder="持仓页面显示的份额" required />
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button class="fin-btn fin-btn-secondary" type="button" data-action="refresh-funds">${icon("rotate-ccw")}刷新净值</button>
          <button class="fin-btn fin-btn-primary" type="submit">${icon("plus")}添加基金</button>
        </div>
      </form>
    `
  });
}

function openPlanManagerModal() {
  const plans = state.recurringPlans || [];
  const fundOptions = [
    '<option value="">不指定基金（计入其他投资）</option>',
    ...state.funds.map(
      (fund) => `<option value="${fund.id}">${escapeHTML(fund.name || fund.code)}</option>`
    )
  ].join("");
  const accountOptions = ACCOUNTS.map(
    (account) => `<option value="${account.id}" ${account.id === "bank" ? "selected" : ""}>${escapeHTML(account.name)}</option>`
  ).join("");
  openModal({
    eyebrow: "自动定投",
    title: "定投计划",
    description: "设置一次即可。到期后打开简账会自动从可用余额转入投资资产，并补记错过的日期。",
    body: `
      <div class="plan-list">
        ${
          plans.length
            ? plans
                .map((plan) => {
                  const fund = state.funds.find((item) => item.id === plan.fundId);
                  return `
                    <div class="plan-row">
                      <div class="plan-copy">
                        <strong>${escapeHTML(plan.name)} · ${formatMoney(plan.amount)}</strong>
                        <span>${escapeHTML(frequencyLabel(plan))} · 下次 ${escapeHTML(plan.nextDate || "待计算")}${fund ? ` · ${escapeHTML(fund.name || fund.code)}` : ""}</span>
                      </div>
                      <button class="icon-action danger" type="button" data-action="delete-plan" data-id="${plan.id}" aria-label="删除计划">${icon("trash")}</button>
                    </div>
                  `;
                })
                .join("")
            : '<div class="fund-empty">还没有定投计划。添加后不需要每天手动记。</div>'
        }
      </div>
      <form id="plan-form">
        <div class="form-grid" style="margin-top:15px">
          <div class="field span-2">
            <label for="plan-name">计划名称</label>
            <input id="plan-name" name="name" type="text" maxlength="30" value="基金定投" required />
          </div>
          <div class="field">
            <label for="plan-amount">每次金额</label>
            <div class="input-unit"><input id="plan-amount" name="amount" type="number" min="0.01" max="99999999" step="0.01" placeholder="100" required /><span>元</span></div>
          </div>
          <div class="field">
            <label for="plan-frequency">频率</label>
            <select id="plan-frequency" name="frequency">
              <option value="daily">每天</option>
              <option value="weekly">每周</option>
              <option value="monthly" selected>每月</option>
            </select>
          </div>
          <div class="field">
            <label for="plan-weekly-day">每周执行日</label>
            <select id="plan-weekly-day" name="weeklyDay">
              ${["一", "二", "三", "四", "五", "六", "日"].map((day, index) => `<option value="${index + 1}">周${day}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="plan-monthly-day">每月执行日</label>
            <div class="input-unit"><input id="plan-monthly-day" name="monthlyDay" type="number" min="1" max="28" step="1" value="1" required /><span>日</span></div>
          </div>
          <div class="field">
            <label for="plan-fund">买入基金</label>
            <select id="plan-fund" name="fundId">${fundOptions}</select>
          </div>
          <div class="field">
            <label for="plan-account">资金来源账户</label>
            <select id="plan-account" name="account">${accountOptions}</select>
          </div>
          <div class="field span-2">
            <label for="plan-start">开始日期</label>
            <input id="plan-start" name="startDate" type="date" value="${todayISO()}" required />
            <span class="field-help">选择“每天”时忽略每周/每月执行日；选择每周或每月时按对应日期自动补记。</span>
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button class="fin-btn fin-btn-secondary" type="button" data-action="close-modal">关闭</button>
          <button class="fin-btn fin-btn-primary" type="submit">${icon("check")}保存定投计划</button>
        </div>
      </form>
    `
  });
}

function openTransactionModal({ type = "expense", category = null, id = null } = {}) {
  const existing = id ? state.transactions.find((item) => item.id === id) : null;
  const txType = existing?.type || type;
  const selectedCategory = existing?.category || category || CATEGORY_SETS[txType][0].id;
  const selectedAccount = existing?.account || "wechat";
  const tx = existing || {
    amount: "",
    date: defaultTransactionDate(),
    time: currentTimeValue(),
    note: ""
  };
  openModal({
    eyebrow: existing ? "修改账单" : "快速记账",
    title: existing ? "编辑这笔记录" : txType === "income" ? "记一笔收入" : "记一笔支出",
    description: "金额是必填项，其余内容可以按需要补充。",
    body: `
      <form id="transaction-form" data-date-manual="${existing ? "true" : "false"}" data-time-manual="${existing ? "true" : "false"}">
        <input type="hidden" name="id" value="${existing?.id || ""}" />
        <input type="hidden" name="type" id="tx-type" value="${txType}" />
        <input type="hidden" name="category" id="tx-category" value="${selectedCategory}" />
        <input type="hidden" name="account" id="tx-account" value="${selectedAccount}" />
        <div class="type-switch">
          <button type="button" class="type-option ${txType === "expense" ? "active" : ""}" data-action="select-tx-type" data-type="expense">支出</button>
          <button type="button" class="type-option ${txType === "income" ? "active" : ""}" data-action="select-tx-type" data-type="income">收入</button>
        </div>
        <div class="amount-box">
          <span>¥</span>
          <input id="tx-amount" name="amount" type="number" inputmode="decimal" min="0.01" max="99999999" step="0.01" value="${existing ? numberValue(existing.amount) : ""}" placeholder="0.00" required />
        </div>
        <div class="quick-amounts">
          ${[10, 20, 50, 100, 200].map((amount) => `<button type="button" class="quick-amount" data-action="quick-amount" data-amount="${amount}">+${amount}</button>`).join("")}
          <button type="button" class="quick-amount" data-action="quick-amount" data-amount="clear">清零</button>
        </div>
        <div class="form-grid" style="margin-top:17px">
          <div class="field span-2">
            <span class="field-label">分类</span>
            <div class="category-picker" id="tx-category-picker">${renderCategoryChoices(txType, selectedCategory)}</div>
          </div>
          <div class="field span-2">
            <span class="field-label">账户</span>
            <div class="account-picker" id="tx-account-picker">${renderAccountChoices(selectedAccount)}</div>
          </div>
          <div class="field">
            <div class="label-line">
              <label for="tx-date">日期</label>
              <button class="inline-action" type="button" data-action="use-current-time">${existing ? "改为现在" : "自动时间"}</button>
            </div>
            <input id="tx-date" name="date" type="date" value="${escapeHTML(tx.date)}" required />
          </div>
          <div class="field">
            <label for="tx-time">时间</label>
            <input id="tx-time" name="time" type="time" value="${escapeHTML(tx.time || "")}" />
          </div>
          <div class="field span-2">
            <span class="field-help">${existing ? "编辑旧账单时默认保留原时间；点击“改为现在”可校准为手机当前时间。" : "日期和时间会自动读取手机当前时间，保存时会再次校准；手动修改后则按填写内容保存。"}</span>
          </div>
          <div class="field span-2">
            <label for="tx-note">备注（选填）</label>
            <input id="tx-note" name="note" type="text" maxlength="80" value="${escapeHTML(tx.note || "")}" placeholder="例如：午饭、地铁、工资到账" />
          </div>
        </div>
        <div class="modal-footer form-modal-footer">
          <button type="button" class="fin-btn fin-btn-secondary" data-action="close-modal">取消</button>
          <button type="submit" class="fin-btn fin-btn-primary">${icon("check")}${existing ? "保存修改" : "保存账单"}</button>
        </div>
      </form>
    `
  });
  if (!existing) startTransactionClock();
}

function selectTransactionType(type) {
  const form = document.getElementById("transaction-form");
  if (!form) return;
  const firstCategory = CATEGORY_SETS[type][0].id;
  form.elements.type.value = type;
  form.elements.category.value = firstCategory;
  form.querySelectorAll(".type-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.type === type);
  });
  form.querySelector("#tx-category-picker").innerHTML = renderCategoryChoices(type, firstCategory);
  const title = document.querySelector(".modal-title");
  if (title) title.textContent = type === "income" ? "记一笔收入" : "记一笔支出";
}

function showToast(message, action = null) {
  window.clearTimeout(toastTimer);
  toastAction = action?.callback || null;
  const root = document.getElementById("toast-root");
  root.innerHTML = `
    <div class="toast" role="status">
      <span class="toast-icon">${icon("shield-check")}</span>
      <span class="toast-message">${escapeHTML(message)}</span>
      ${action?.label ? `<button class="toast-action" data-action="toast-action">${escapeHTML(action.label)}</button>` : ""}
    </div>
  `;
  toastTimer = window.setTimeout(() => {
    root.innerHTML = "";
    toastAction = null;
  }, action ? 6500 : 3200);
}

function deleteTransaction(id) {
  const index = state.transactions.findIndex((item) => item.id === id);
  if (index === -1) return;
  const assetSnapshot = JSON.parse(
    JSON.stringify({ settings: state.settings, funds: state.funds })
  );
  const [removed] = state.transactions.splice(index, 1);
  if (removed.type === "invest" || removed.type === "redeem") {
    const fund = removed.fundId
      ? state.funds.find((item) => item.id === removed.fundId)
      : null;
    if (fund) {
      const units =
        numberValue(removed.units) ||
        (numberValue(fund.nav) ? numberValue(removed.amount) / numberValue(fund.nav) : 0);
      fund.shares =
        removed.type === "invest"
          ? Math.max(Math.round((numberValue(fund.shares) - units) * 10000) / 10000, 0)
          : Math.round((numberValue(fund.shares) + units) * 10000) / 10000;
    } else if (removed.type === "invest") {
      state.settings.unlistedInvestmentValue = Math.max(
        numberValue(state.settings.unlistedInvestmentValue) - numberValue(removed.amount),
        0
      );
    } else {
      state.settings.unlistedInvestmentValue =
        numberValue(state.settings.unlistedInvestmentValue) + numberValue(removed.amount);
    }
    recalculateInvestmentValue();
  }
  saveState();
  render();
  showToast("已删除这笔账单", {
    label: "撤销",
    callback: () => {
      state.settings = assetSnapshot.settings;
      state.funds = assetSnapshot.funds;
      state.transactions.splice(index, 0, removed);
      saveState();
      render();
      showToast("已恢复刚才的账单");
    }
  });
}

function exportData() {
  const payload = {
    app: "JianZhang",
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `jianzhang-backup-${todayISO()}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("备份文件已导出");
}

async function importData(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const candidate = parsed.app === "JianZhang" ? parsed.data : parsed;
    if (!candidate || !Array.isArray(candidate.transactions)) throw new Error("格式不正确");
    state = normalizeState(candidate);
    saveState();
    render();
    showToast("备份已导入，账单恢复完成");
  } catch {
    showToast("导入失败：请选择简账导出的 JSON 备份");
  }
}

function buildDemoState() {
  const month = currentMonth();
  const today = todayISO();
  const currentDay = new Date().getDate();
  const monthDate = (offset) => `${month}-${pad(Math.max(1, currentDay - offset))}`;
  const transactions = [
    { id: uid(), type: "income", amount: 8500, category: "salary", account: "bank", date: monthDate(8), time: "09:20", note: "本月工资" },
    { id: uid(), type: "expense", amount: 28, category: "food", account: "wechat", date: today, time: "08:10", note: "早餐和咖啡" },
    { id: uid(), type: "expense", amount: 42, category: "food", account: "wechat", date: today, time: "12:25", note: "午饭" },
    { id: uid(), type: "expense", amount: 6, category: "transport", account: "alipay", date: today, time: "18:20", note: "地铁" },
    { id: uid(), type: "expense", amount: 126, category: "shopping", account: "alipay", date: monthDate(1), time: "20:10", note: "日用品" },
    { id: uid(), type: "expense", amount: 32, category: "food", account: "wechat", date: monthDate(1), time: "12:05", note: "午餐" },
    { id: uid(), type: "expense", amount: 46, category: "transport", account: "wechat", date: monthDate(2), time: "08:30", note: "打车" },
    { id: uid(), type: "expense", amount: 89, category: "entertainment", account: "wechat", date: monthDate(3), time: "19:30", note: "电影" },
    { id: uid(), type: "expense", amount: 2600, category: "housing", account: "bank", date: monthDate(5), time: "10:00", note: "房租" },
    { id: uid(), type: "expense", amount: 168, category: "study", account: "alipay", date: monthDate(6), time: "21:15", note: "电子书和课程" },
    { id: uid(), type: "income", amount: 600, category: "side-job", account: "alipay", date: monthDate(4), time: "16:40", note: "周末兼职" },
    { id: uid(), type: "invest", amount: 1000, account: "bank", date: monthDate(2), time: "09:30", note: "基金定投" }
  ];
  return {
    ...defaultState(),
    settings: {
      monthlyBudget: 5000,
      openingBalance: 12000,
      investmentValue: 3000,
      balanceConfigured: true,
      balanceCalibratedAt: new Date().toISOString(),
      balancePromptDismissed: true
    },
    transactions
  };
}

function loadDemo() {
  state = buildDemoState();
  activeMonth = currentMonth();
  saveState();
  closeModal();
  navigate("home");
  showToast("示例账单已载入，可以随意修改或清空");
}

async function clearAllData() {
  try {
    await backupWriteQueue.catch(() => {});
    await clearLocalBackups();
  } catch {}
  state = defaultState();
  localStorage.removeItem(STORAGE_KEY);
  closeModal();
  saveState();
  activeMonth = currentMonth();
  render();
  showToast("数据已清空，可以重新开始");
}

async function restoreLatestBackup() {
  try {
    await backupWriteQueue.catch(() => {});
    const backup = await getBackupRecord("latest");
    if (!backup?.state) throw new Error("No backup");
    state = normalizeState(backup.state);
    backupStatus.restored = true;
    backupStatus.lastSavedAt = backup.savedAt || Date.now();
    closeModal();
    saveState();
    render();
    showToast("已从本机自动备份恢复账单");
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
      <div class="privacy-note" style="margin-top:0;color:#8a403e;background:var(--expense-soft)">
        ${icon("info")}<span>此操作无法撤销，请确认已经准备好继续。</span>
      </div>
      <div class="modal-footer form-modal-footer">
        <button type="button" class="fin-btn fin-btn-secondary" data-action="close-modal">取消</button>
        <button type="button" class="fin-btn fin-btn-danger" id="confirm-fin-action">${escapeHTML(confirmLabel)}</button>
      </div>
    `
  });
  document.getElementById("confirm-fin-action").addEventListener("click", onConfirm);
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
  showToast(isIOS ? "在 Safari 中点击分享，再选择“添加到主屏幕”" : "在浏览器菜单中选择“安装应用”或“添加到主屏幕”");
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
  if (action === "open-balance") {
    openBalanceModal();
    return;
  }
  if (action === "dismiss-balance") {
    state.settings.balancePromptDismissed = true;
    saveState();
    closeModal();
    render();
    return;
  }
  if (action === "add-tx") {
    openTransactionModal({ type: target.dataset.type || "expense", category: target.dataset.category || null });
    return;
  }
  if (action === "edit-tx") {
    openTransactionModal({ id: target.dataset.id });
    return;
  }
  if (action === "delete-tx") {
    deleteTransaction(target.dataset.id);
    return;
  }
  if (action === "shift-month") {
    activeMonth = shiftMonth(activeMonth, Number(target.dataset.direction));
    render();
    return;
  }
  if (action === "bill-filter") {
    billFilter = target.dataset.filter;
    render();
    return;
  }
  if (action === "select-tx-type") {
    selectTransactionType(target.dataset.type);
    return;
  }
  if (action === "select-category") {
    const form = document.getElementById("transaction-form");
    if (!form) return;
    form.elements.category.value = target.dataset.category;
    form.querySelectorAll(".category-choice").forEach((button) => button.classList.toggle("active", button === target));
    return;
  }
  if (action === "select-account") {
    const form = target.closest("form");
    if (!form?.elements.account) return;
    form.elements.account.value = target.dataset.account;
    form.querySelectorAll(".account-choice").forEach((button) => button.classList.toggle("active", button === target));
    return;
  }
  if (action === "use-current-time") {
    const form = target.closest("form");
    if (form) {
      form.dataset.dateManual = "false";
      form.dataset.timeManual = "false";
      updateAutoTransactionTime(form, { force: true });
      form.elements.amount.focus();
    }
    return;
  }
  if (action === "quick-amount") {
    const input = document.getElementById("tx-amount");
    if (!input) return;
    if (target.dataset.amount === "clear") input.value = "";
    else input.value = (numberValue(input.value) + Number(target.dataset.amount)).toFixed(2).replace(/\.00$/, "");
    input.focus();
    return;
  }
  if (action === "transfer-quick-amount") {
    const input = document.getElementById("transfer-amount");
    if (!input) return;
    if (target.dataset.amount === "clear") input.value = "";
    else input.value = Number(target.dataset.amount);
    input.focus();
    return;
  }
  if (action === "open-transfer") {
    openTransferModal(target.dataset.direction || "invest");
    return;
  }
  if (action === "open-funds") {
    openFundManagerModal();
    return;
  }
  if (action === "open-plans") {
    openPlanManagerModal();
    return;
  }
  if (action === "refresh-funds") {
    syncFunds().then(() => openFundManagerModal());
    return;
  }
  if (action === "delete-fund") {
    const fund = state.funds.find((item) => item.id === target.dataset.id);
    if (fund) {
      state.settings.unlistedInvestmentValue =
        Math.round(
          (numberValue(state.settings.unlistedInvestmentValue) +
            numberValue(fund.shares) * numberValue(fund.nav)) *
            100
        ) / 100;
      state.funds = state.funds.filter((item) => item.id !== fund.id);
      state.recurringPlans.forEach((plan) => {
        if (plan.fundId === fund.id) plan.fundId = "";
      });
      recalculateInvestmentValue();
      saveState();
      render();
      openFundManagerModal();
      showToast("已移除基金跟踪，对应市值转入其他投资");
    }
    return;
  }
  if (action === "delete-plan") {
    state.recurringPlans = state.recurringPlans.filter((plan) => plan.id !== target.dataset.id);
    saveState();
    render();
    openPlanManagerModal();
    showToast("定投计划已删除，过去已生成的账单仍保留");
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
      description: "当前账单会被本机最近一次自动备份替换。",
      confirmLabel: "恢复备份",
      onConfirm: restoreLatestBackup
    });
    return;
  }
  if (action === "load-demo") {
    confirmAction({
      title: "载入示例账单？",
      description: "当前账单会被示例数据替换，建议先导出备份。",
      confirmLabel: "载入示例",
      onConfirm: loadDemo
    });
    return;
  }
  if (action === "clear-data") {
    confirmAction({
      title: "清空全部账单？",
      description: "所有收入、支出和预算都会从当前浏览器删除。",
      confirmLabel: "确认清空",
      onConfirm: clearAllData
    });
    return;
  }
  if (action === "install-app") {
    installApp();
    return;
  }
  if (action === "close-modal") {
    closeModal();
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
  const formId = form.getAttribute("id");
  if (!formId) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if (formId === "balance-form") {
    const desiredCash = clamp(numberValue(data.currentBalance), -999999999, 999999999);
    const desiredInvestment = clamp(numberValue(data.investmentValue), 0, 999999999);
    const allTime = totalsFor(state.transactions);
    const cashMovementWithoutOpening =
      allTime.income + allTime.redeem - allTime.expense - allTime.invest;
    state.settings.openingBalance =
      Math.round((desiredCash - cashMovementWithoutOpening) * 100) / 100;
    const trackedFundsValue = fundsMarketValue();
    if (state.funds.length && desiredInvestment + 0.001 < trackedFundsValue) {
      showToast(`投资资产不能低于已管理基金当前市值 ${formatMoney(trackedFundsValue)}`);
      return;
    }
    state.settings.unlistedInvestmentValue =
      state.funds.length
        ? Math.round((desiredInvestment - trackedFundsValue) * 100) / 100
        : Math.round(desiredInvestment * 100) / 100;
    recalculateInvestmentValue();
    state.settings.balanceConfigured = true;
    state.settings.balancePromptDismissed = true;
    state.settings.balanceCalibratedAt = new Date().toISOString();
    saveState();
    closeModal();
    render();
    showToast(
      `资产已更新：总资产 ${formatMoney(desiredCash + desiredInvestment)}`
    );
    if (location.hash.includes("add=1")) {
      window.setTimeout(() => {
        openTransactionModal({ type: "expense" });
        history.replaceState(null, "", "#home");
      }, 120);
    }
    return;
  }
  if (formId === "fund-form") {
    const code = String(data.code || "").trim();
    const shares = clamp(numberValue(data.shares), 0.0001, 999999999);
    if (!/^\d{6}$/.test(code)) {
      showToast("请输入 6 位基金代码");
      return;
    }
    fetchFundNav(code)
      .then((fundData) => {
        const existing = state.funds.find((fund) => fund.code === code);
        const oldValue = existing
          ? numberValue(existing.shares) * numberValue(existing.nav)
          : 0;
        if (existing) {
          state.settings.unlistedInvestmentValue =
            numberValue(state.settings.unlistedInvestmentValue) + oldValue;
          Object.assign(existing, fundData, {
            shares,
            updatedAt: new Date().toISOString()
          });
        } else {
          state.funds.push({
            id: uid(),
            ...fundData,
            shares,
            updatedAt: new Date().toISOString()
          });
        }
        const newValue = shares * fundData.nav;
        state.settings.unlistedInvestmentValue = Math.max(
          Math.round((numberValue(state.settings.unlistedInvestmentValue) - newValue) * 100) / 100,
          0
        );
        recalculateInvestmentValue();
        saveState();
        render();
        closeModal();
        openFundManagerModal();
        showToast(`已添加 ${fundData.name}，最新净值 ${fundData.nav.toFixed(4)}`);
      })
      .catch(() => {
        showToast("暂时无法获取这只基金的净值，请检查基金代码或稍后再试");
      });
    return;
  }
  if (formId === "plan-form") {
    const frequency = ["daily", "weekly", "monthly"].includes(data.frequency)
      ? data.frequency
      : "monthly";
    const plan = {
      id: uid(),
      name: String(data.name || "").trim() || "基金定投",
      amount: Math.round(clamp(numberValue(data.amount), 0.01, 99999999) * 100) / 100,
      frequency,
      weeklyDay: clamp(numberValue(data.weeklyDay, 1), 1, 7),
      monthlyDay: clamp(numberValue(data.monthlyDay, 1), 1, 28),
      fundId: state.funds.some((fund) => fund.id === data.fundId) ? data.fundId : "",
      account: ACCOUNTS.some((account) => account.id === data.account) ? data.account : "bank",
      startDate: data.startDate || todayISO(),
      enabled: true,
      createdAt: new Date().toISOString()
    };
    plan.nextDate = firstPlanDate(plan, plan.startDate);
    state.recurringPlans.push(plan);
    saveState();
    closeModal();
    const dueResult = processDueRecurringPlans({ silent: true });
    render();
    showToast(
      dueResult.processed
        ? `定投计划已保存，并自动补记 ${dueResult.processed} 笔`
        : `定投计划已保存，下次执行日 ${plan.nextDate}`
    );
    return;
  }
  if (formId === "transfer-form") {
    const direction = data.direction === "redeem" ? "redeem" : "invest";
    const amount = Math.round(clamp(numberValue(data.amount), 0.01, 99999999) * 100) / 100;
    const selectedFund =
      data.fundId && data.fundId !== "unlisted"
        ? state.funds.find((fund) => fund.id === data.fundId)
        : null;
    let units = 0;
    if (direction === "invest") {
      if (selectedFund && numberValue(selectedFund.nav) > 0) {
        units = Math.round((amount / numberValue(selectedFund.nav)) * 10000) / 10000;
        selectedFund.shares =
          Math.round((numberValue(selectedFund.shares) + units) * 10000) / 10000;
        selectedFund.updatedAt = new Date().toISOString();
      } else {
        state.settings.unlistedInvestmentValue =
          Math.round((numberValue(state.settings.unlistedInvestmentValue) + amount) * 100) / 100;
      }
    } else if (selectedFund) {
      const available = numberValue(selectedFund.shares) * numberValue(selectedFund.nav);
      if (amount > available + 0.001) {
        showToast(`该基金可赎回市值只有 ${formatMoney(available)}`);
        return;
      }
      units = Math.round((amount / numberValue(selectedFund.nav)) * 10000) / 10000;
      selectedFund.shares = Math.max(
        Math.round((numberValue(selectedFund.shares) - units) * 10000) / 10000,
        0
      );
      selectedFund.updatedAt = new Date().toISOString();
    } else {
      if (amount > numberValue(state.settings.unlistedInvestmentValue) + 0.001) {
        showToast("其他投资市值不足，无法赎回这笔金额");
        return;
      }
      state.settings.unlistedInvestmentValue =
        Math.round((numberValue(state.settings.unlistedInvestmentValue) - amount) * 100) / 100;
    }
    const now = new Date();
    const useCurrentDate = form.dataset.dateManual !== "true";
    const useCurrentTime = form.dataset.timeManual !== "true";
    const item = {
      id: uid(),
      type: direction,
      amount,
      account: ACCOUNTS.some((account) => account.id === data.account) ? data.account : "bank",
      date: useCurrentDate ? toISO(now) : data.date || todayISO(),
      time: useCurrentTime ? currentTimeValue(now) : data.time || "",
      note: String(data.note || "").trim() || (direction === "invest" ? "基金定投" : "基金赎回"),
      fundId: selectedFund?.id || "",
      units,
      createdAt: new Date().toISOString()
    };
    state.transactions.push(item);
    recalculateInvestmentValue();
    activeMonth = monthFromISO(item.date);
    saveState();
    closeModal();
    render();
    showToast(
      `${direction === "invest" ? "已转入投资" : "已赎回转回"} ${formatMoney(amount)}，总资产保持 ${formatMoney(currentTotalBalance())}`
    );
    return;
  }
  if (formId === "transaction-form") {
    const existing = data.id ? state.transactions.find((item) => item.id === data.id) : null;
    const type = data.type === "income" ? "income" : "expense";
    const categories = CATEGORY_SETS[type];
    const now = new Date();
    const useCurrentDate = form.dataset.dateManual !== "true";
    const useCurrentTime = form.dataset.timeManual !== "true";
    const item = {
      id: existing?.id || uid(),
      type,
      amount: Math.round(clamp(numberValue(data.amount), 0.01, 99999999) * 100) / 100,
      category: categories.some((category) => category.id === data.category) ? data.category : categories[0].id,
      account: ACCOUNTS.some((account) => account.id === data.account) ? data.account : "wechat",
      date: useCurrentDate ? toISO(now) : data.date || todayISO(),
      time: useCurrentTime ? currentTimeValue(now) : data.time || "",
      note: String(data.note || "").trim(),
      createdAt: existing?.createdAt || new Date().toISOString()
    };
    if (existing) Object.assign(existing, item);
    else state.transactions.push(item);
    activeMonth = monthFromISO(item.date);
    saveState();
    closeModal();
    render();
    showToast(
      `${existing ? "账单已更新" : `${item.type === "income" ? "收入" : "支出"} ${formatMoney(item.amount)} 已记录`}，当前总资产 ${formatMoney(currentTotalBalance())}`
    );
    return;
  }
  if (formId === "budget-form") {
    state.settings.monthlyBudget = clamp(numberValue(data.monthlyBudget), 0, 1000000);
    saveState();
    render();
    showToast("每月预算已保存");
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "bill-search") {
    billSearch = event.target.value;
    render();
    return;
  }
  const form = event.target.form;
  if (["transaction-form", "transfer-form"].includes(form?.getAttribute("id"))) {
    if (event.target.name === "date") form.dataset.dateManual = "true";
    if (event.target.name === "time") form.dataset.timeManual = "true";
  }
});

document.getElementById("import-file").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) importData(file);
  event.target.value = "";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("modal-root").children.length) closeModal();
});

window.addEventListener("hashchange", () => {
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (location.hash.includes("add=1")) {
    if (!state.settings.balanceConfigured && !state.settings.balancePromptDismissed) {
      window.setTimeout(() => openBalanceModal({ firstRun: true }), 80);
    } else {
      window.setTimeout(() => {
        openTransactionModal({ type: "expense" });
        history.replaceState(null, "", "#home");
      }, 80);
    }
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY && event.newValue) {
    try {
      state = normalizeState(JSON.parse(event.newValue));
      render();
    } catch {}
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (currentRoute === "settings") render();
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  render();
  showToast("简账已安装到设备");
});

if ("serviceWorker" in navigator) {
  const register = () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  };
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}

render();
const startupDue = processDueRecurringPlans({ silent: true });
if (startupDue.processed) {
  window.setTimeout(
    () => showToast(`已自动补记 ${startupDue.processed} 笔定投，共 ${formatMoney(startupDue.transferred)}`),
    240
  );
}
const latestFundUpdate = Math.max(
  ...state.funds.map((fund) => Date.parse(fund.updatedAt || "") || 0),
  0
);
if (state.funds.length && Date.now() - latestFundUpdate > 6 * 60 * 60 * 1000) {
  window.setTimeout(() => syncFunds({ silent: true }), 600);
}
if (backupStatus.restored) {
  window.setTimeout(() => showToast("主存储异常，已从本机备份恢复账单"), 220);
}
if (!state.settings.balanceConfigured && !state.settings.balancePromptDismissed) {
  window.setTimeout(() => openBalanceModal({ firstRun: true }), 100);
} else if (location.hash.includes("add=1")) {
  window.setTimeout(() => {
    openTransactionModal({ type: "expense" });
    history.replaceState(null, "", "#home");
  }, 100);
}
