import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const browserPath = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
].find((candidate) => existsSync(candidate));
if (!browserPath) throw new Error("No Chromium browser found.");

const port = 9550 + Math.floor(Math.random() * 150);
const profileDir = join(tmpdir(), `jianzhang-browser-check-${Date.now()}`);
const artifactsDir = resolve("artifacts");
const baseUrl = process.env.JIANZHANG_URL || "http://localhost:4173/finance/";
await mkdir(artifactsDir, { recursive: true });

const browserProcess = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

const sleep = (milliseconds) => new Promise((resolvePromise) => setTimeout(resolvePromise, milliseconds));

async function waitForJson(url, attempts = 60) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return await response.json();
    } catch {}
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

const targets = await waitForJson(`http://127.0.0.1:${port}/json/list`);
const pageTarget = targets.find((target) => target.type === "page");
if (!pageTarget) throw new Error("No page target.");

const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolvePromise, reject) => {
  socket.addEventListener("open", resolvePromise, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let id = 0;
const pending = new Map();
const browserErrors = [];

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    if (message.error) entry.reject(new Error(message.error.message));
    else entry.resolve(message.result);
    return;
  }
  if (message.method === "Runtime.exceptionThrown") {
    browserErrors.push(message.params.exceptionDetails.text || "Runtime exception");
  }
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    browserErrors.push(message.params.entry.text);
  }
});

function send(method, params = {}) {
  id += 1;
  return new Promise((resolvePromise, reject) => {
    pending.set(id, { resolve: resolvePromise, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression, awaitPromise = true) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

async function waitFor(expression, timeout = 6000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try {
      if (await evaluate(expression)) return;
    } catch {}
    await sleep(80);
  }
  throw new Error(`Timed out waiting for ${expression}`);
}

async function navigate(url) {
  await send("Page.navigate", { url });
  await sleep(200);
  await waitFor('document.readyState !== "loading" && document.querySelector(".fin-page")');
}

async function reloadPage() {
  await evaluate("window.__jianzhangReloadMarker = true");
  await send("Page.reload", { ignoreCache: true });
  await sleep(250);
  await waitFor(
    '!window.__jianzhangReloadMarker && document.readyState === "complete" && document.querySelector(".fin-page")'
  );
}

async function screenshot(name) {
  const result = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
    fromSurface: true
  });
  await writeFile(join(artifactsDir, name), Buffer.from(result.data, "base64"));
}

const results = {
  browser: browserPath,
  url: baseUrl,
  checks: {},
  errors: [],
  screenshots: []
};

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  await navigate(baseUrl);
  await waitFor('document.querySelector("#balance-form")');
  await sleep(140);
  await screenshot("finance-00-balance-setup-desktop.png");
  results.screenshots.push("finance-00-balance-setup-desktop.png");
  await evaluate(`(() => {
    const form = document.querySelector("#balance-form");
    form.elements.currentBalance.value = "10000";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#balance-form")');
  await waitFor('document.querySelector(".fin-summary-band")');
  await sleep(220);
  await screenshot("finance-01-home-empty-desktop.png");
  results.screenshots.push("finance-01-home-empty-desktop.png");
  results.checks.homeLoaded = await evaluate('document.body.innerText.includes("当前总资产")');
  results.checks.initialBalanceSaved = await evaluate(`(() => {
    const settings = JSON.parse(localStorage.getItem("jianzhang-data-v1")).settings;
    return settings.balanceConfigured === true && settings.openingBalance === 10000;
  })()`);
  results.checks.desktopNoOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );

  await evaluate('document.querySelector(".quick-category[data-category=food]").click()');
  await waitFor('document.querySelector("#transaction-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#transaction-form");
    form.elements.amount.value = "38.5";
    form.elements.note.value = "午饭";
    document.querySelector('[data-action=select-account][data-account=alipay]').click();
  })()`);
  await sleep(150);
  await screenshot("finance-02-add-expense-desktop.png");
  results.screenshots.push("finance-02-add-expense-desktop.png");
  results.checks.transactionModalNoOverflow = await evaluate(`(() => {
    const modal = document.querySelector(".fin-modal");
    const form = document.querySelector("#transaction-form");
    return modal.scrollWidth <= modal.clientWidth + 1 &&
      form.dataset.dateManual === "false" &&
      form.dataset.timeManual === "false" &&
      Boolean(form.elements.date.value) &&
      /^\\d{2}:\\d{2}$/.test(form.elements.time.value);
  })()`);
  await evaluate('document.querySelector("#transaction-form button[type=submit]").click()');
  await waitFor('!document.querySelector("#transaction-form")');
  results.checks.addExpense = await evaluate(`(() => {
    const item = JSON.parse(localStorage.getItem("jianzhang-data-v1")).transactions.find((tx) => tx.note === "午饭");
    return item && item.type === "expense" && item.amount === 38.5 && item.category === "food" && item.account === "alipay";
  })()`);
  results.checks.autoCurrentDateAndTime = await evaluate(`(() => {
    const item = JSON.parse(localStorage.getItem("jianzhang-data-v1")).transactions.find((tx) => tx.note === "午饭");
    const now = new Date();
    const today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    return item.date === today && /^\\d{2}:\\d{2}$/.test(item.time);
  })()`);
  results.checks.balanceUpdatesAfterExpense = await evaluate(
    'document.querySelector(".summary-balance strong").innerText.includes("9,961.50")'
  );

  await evaluate('document.querySelector(".fin-page-head [data-action=add-tx][data-type=income]").click()');
  await waitFor('document.querySelector("#transaction-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#transaction-form");
    form.elements.amount.value = "8500";
    form.elements.note.value = "本月工资";
    document.querySelector('[data-action=select-account][data-account=bank]').click();
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#transaction-form")');
  results.checks.addIncome = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    return state.transactions.some((tx) => tx.type === "income" && tx.amount === 8500 && tx.category === "salary");
  })()`);
  results.checks.balanceUpdatesAfterIncome = await evaluate(
    'document.querySelector(".summary-balance strong").innerText.includes("18,461.50")'
  );

  await evaluate('document.querySelector(".investment-quick [data-direction=invest]").click()');
  await waitFor('document.querySelector("#transfer-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#transfer-form");
    form.elements.amount.value = "1000";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#transfer-form")');
  results.checks.investTransferKeepsTotal = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    return state.settings.investmentValue === 1000 &&
      state.transactions.some((tx) => tx.type === "invest" && tx.amount === 1000) &&
      document.querySelector(".summary-balance strong").innerText.includes("18,461.50") &&
      document.body.innerText.includes("17,461.50");
  })()`);

  await evaluate('document.querySelector(".summary-copy + .balance-side [data-action=open-balance]").click()');
  await waitFor('document.querySelector("#balance-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#balance-form");
    form.elements.investmentValue.value = "1200";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#balance-form")');
  results.checks.investmentMarketValueUpdates = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    return state.settings.investmentValue === 1200 &&
      document.querySelector(".summary-balance strong").innerText.includes("18,661.50");
  })()`);

  await evaluate('document.querySelector(".investment-quick [data-direction=redeem]").click()');
  await waitFor('document.querySelector("#transfer-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#transfer-form");
    form.elements.amount.value = "500";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#transfer-form")');
  results.checks.redeemKeepsTotal = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    return state.settings.investmentValue === 700 &&
      state.transactions.some((tx) => tx.type === "redeem" && tx.amount === 500) &&
      document.querySelector(".summary-balance strong").innerText.includes("18,661.50");
  })()`);

  await sleep(220);
  await screenshot("finance-03-home-data-desktop.png");
  results.screenshots.push("finance-03-home-data-desktop.png");

  await evaluate('location.hash = "bills"');
  await waitFor('document.querySelector(".bills-panel")');
  await sleep(150);
  await screenshot("finance-04-bills-desktop.png");
  results.screenshots.push("finance-04-bills-desktop.png");
  results.checks.billsRendered = await evaluate(
    'document.querySelectorAll(".tx-row").length === 4 && document.body.innerText.includes("本月工资") && document.body.innerText.includes("基金定投") && document.body.innerText.includes("基金赎回")'
  );
  await evaluate(`(() => {
    const input = document.querySelector("#bill-search");
    input.value = "午饭";
    input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: "午饭" }));
  })()`);
  await sleep(160);
  results.checks.billSearch = await evaluate(
    'document.querySelectorAll(".tx-row").length === 1 && document.querySelector("#bill-search").value === "午饭"'
  );
  await evaluate(`(() => {
    const input = document.querySelector("#bill-search");
    input.value = "";
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
  })()`);
  await evaluate('document.querySelector(".filter-tab[data-filter=transfer]").click()');
  await sleep(100);
  results.checks.transferFilter = await evaluate(
    'document.querySelectorAll(".tx-row").length === 2'
  );
  await evaluate('document.querySelector(".filter-tab[data-filter=income]").click()');
  await sleep(100);
  results.checks.billFilter = await evaluate(
    'document.querySelectorAll(".tx-row").length === 1 && document.body.innerText.includes("本月工资")'
  );

  await evaluate('location.hash = "stats"');
  await waitFor('document.querySelector(".stats-grid")');
  await sleep(180);
  await screenshot("finance-05-stats-desktop.png");
  results.screenshots.push("finance-05-stats-desktop.png");
  results.checks.statsRendered = await evaluate(
    'document.querySelectorAll(".daily-bar-col").length >= 28 && document.querySelectorAll(".category-bar-row").length >= 1'
  );

  await evaluate('location.hash = "settings"');
  await waitFor('document.querySelector("#budget-form")');
  await evaluate('document.querySelector("[data-action=open-balance]").click()');
  await waitFor('document.querySelector("#balance-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#balance-form");
    form.elements.currentBalance.value = "20000";
    form.elements.investmentValue.value = "1000";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#balance-form")');
  results.checks.balanceCalibration = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    const movement = state.transactions.reduce((total, item) => {
      if (item.type === "income" || item.type === "redeem") return total + item.amount;
      if (item.type === "expense" || item.type === "invest") return total - item.amount;
      return total;
    }, 0);
    return Math.abs(state.settings.openingBalance + movement - 20000) < 0.01 &&
      state.settings.investmentValue === 1000 &&
      document.body.innerText.includes("¥21,000");
  })()`);

  await evaluate('document.querySelector("[data-action=open-funds]").click()');
  await waitFor('document.querySelector("#fund-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#fund-form");
    form.elements.code.value = "001186";
    form.elements.shares.value = "100";
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('JSON.parse(localStorage.getItem("jianzhang-data-v1")).funds.length === 1', 10000);
  results.checks.fundNavFetched = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    const fund = state.funds[0];
    const fundValue = fund.shares * fund.nav;
    return fund.code === "001186" &&
      fund.nav > 0 &&
      Boolean(fund.name) &&
      Boolean(fund.navDate) &&
      Math.abs(state.settings.investmentValue - (fundValue + state.settings.unlistedInvestmentValue)) < 0.02;
  })()`);
  await sleep(150);
  await screenshot("finance-06b-fund-manager-desktop.png");
  results.screenshots.push("finance-06b-fund-manager-desktop.png");
  await evaluate('document.querySelector(".fin-modal .modal-close").click()');

  await evaluate('document.querySelector("[data-action=open-plans]").click()');
  await waitFor('document.querySelector("#plan-form")');
  await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    const form = document.querySelector("#plan-form");
    form.elements.name.value = "每日基金定投";
    form.elements.amount.value = "100";
    form.elements.frequency.value = "daily";
    form.elements.fundId.value = state.funds[0].id;
    form.querySelector("button[type=submit]").click();
  })()`);
  await waitFor('!document.querySelector("#plan-form")');
  await sleep(160);
  results.checks.recurringPlanAutoInvests = await evaluate(`(() => {
    const state = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    const plan = state.recurringPlans[0];
    const generated = state.transactions.find((tx) => tx.recurringPlanId === plan.id);
    return Boolean(plan) &&
      Boolean(generated) &&
      generated.type === "invest" &&
      generated.amount === 100 &&
      generated.fundId === state.funds[0].id &&
      state.funds[0].shares > 100 &&
      Math.abs(state.settings.investmentValue - 1100) < 0.05 &&
      document.body.innerText.includes("¥21,000");
  })()`);
  await evaluate(`(() => {
    const form = document.querySelector("#budget-form");
    form.elements.monthlyBudget.value = "4000";
    form.querySelector("button[type=submit]").click();
  })()`);
  await sleep(160);
  await screenshot("finance-06-settings-desktop.png");
  results.screenshots.push("finance-06-settings-desktop.png");
  results.checks.budgetSaved = await evaluate(
    'JSON.parse(localStorage.getItem("jianzhang-data-v1")).settings.monthlyBudget === 4000'
  );
  results.checks.autoBackupEnabled = await evaluate(
    'Boolean(document.querySelector("[data-action=restore-backup]:not(:disabled)"))'
  );

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
    screenWidth: 390,
    screenHeight: 844
  });
  await navigate(`${baseUrl}#home`);
  await waitFor('document.querySelector(".fin-summary-band")');
  await sleep(220);
  await screenshot("finance-07-home-mobile.png");
  results.screenshots.push("finance-07-home-mobile.png");
  results.checks.mobileNoOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );
  results.checks.mobileNavVisible = await evaluate(
    'getComputedStyle(document.querySelector(".fin-mobile-nav")).display !== "none"'
  );
  results.checks.mobileShowsTotalBalance = await evaluate(
    'document.querySelector(".summary-balance strong").innerText.includes("21,000")'
  );
  await evaluate('document.querySelector(".fin-mobile-add").click()');
  await waitFor('document.querySelector("#transaction-form")');
  await sleep(170);
  await screenshot("finance-08-add-mobile.png");
  results.screenshots.push("finance-08-add-mobile.png");
  results.checks.mobileModalNoOverflow = await evaluate(`(() => {
    const modal = document.querySelector(".fin-modal");
    return modal.scrollWidth <= modal.clientWidth + 1;
  })()`);
  await evaluate('document.querySelector("#transaction-form [data-action=close-modal]").click()');

  const transactionCount = await evaluate(
    'JSON.parse(localStorage.getItem("jianzhang-data-v1")).transactions.length'
  );
  await evaluate('localStorage.removeItem("jianzhang-data-v1")');
  await reloadPage();
  await sleep(260);
  results.checks.autoBackupRecovery = await evaluate(`(() => {
    const recovered = JSON.parse(localStorage.getItem("jianzhang-data-v1"));
    return recovered && recovered.transactions.length === ${transactionCount};
  })()`);

  results.checks.serviceWorkerSupported = await evaluate('"serviceWorker" in navigator');
  results.checks.serviceWorkerReady = await evaluate(
    'Promise.race([navigator.serviceWorker.ready.then((registration) => Boolean(registration.active)), new Promise((resolve) => setTimeout(() => resolve(false), 5000))])'
  );
  results.checks.shellCacheReady = await evaluate(
    'caches.keys().then((keys) => keys.includes("jianzhang-shell-v5"))'
  );
  results.checks.manifestLinked = await evaluate(
    'Boolean(document.querySelector(\'link[rel="manifest"]\'))'
  );
  results.errors = browserErrors;
  results.passed =
    Object.values(results.checks).every((value) => Boolean(value)) && browserErrors.length === 0;
  await writeFile(join(artifactsDir, "finance-check-results.json"), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  await send("Browser.close");
} catch (error) {
  console.error("Finance browser check failed:", error.message);
  console.error("Browser errors:", JSON.stringify(browserErrors, null, 2));
  throw error;
} finally {
  if (socket.readyState === WebSocket.OPEN) socket.close();
  if (!browserProcess.killed) browserProcess.kill();
  await sleep(250);
  const resolvedProfile = resolve(profileDir);
  const resolvedTemp = resolve(tmpdir());
  if (resolvedProfile.startsWith(resolvedTemp) && existsSync(resolvedProfile)) {
    await rm(resolvedProfile, { recursive: true, force: true });
  }
}
