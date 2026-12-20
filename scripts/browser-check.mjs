import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];
const browserPath = chromeCandidates.find((candidate) => existsSync(candidate));
if (!browserPath) throw new Error("No Chromium browser found.");

const port = 9330 + Math.floor(Math.random() * 200);
const profileDir = join(tmpdir(), `fitlife-browser-check-${Date.now()}`);
const artifactsDir = resolve("artifacts");
const baseUrl = process.env.FITLIFE_URL || "http://localhost:4173";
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
    } catch {
      // Browser is still starting.
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

const targets = await waitForJson(`http://127.0.0.1:${port}/json/list`);
const pageTarget = targets.find((target) => target.type === "page");
if (!pageTarget) throw new Error("No page target found.");

const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolvePromise, reject) => {
  socket.addEventListener("open", resolvePromise, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let commandId = 0;
const pending = new Map();
const listeners = new Map();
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
  for (const listener of listeners.get(message.method) || []) listener(message.params);
});

function send(method, params = {}) {
  commandId += 1;
  const id = commandId;
  return new Promise((resolvePromise, reject) => {
    pending.set(id, { resolve: resolvePromise, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

function once(method) {
  return new Promise((resolvePromise) => {
    const handler = (params) => {
      listeners.set(
        method,
        (listeners.get(method) || []).filter((item) => item !== handler)
      );
      resolvePromise(params);
    };
    listeners.set(method, [...(listeners.get(method) || []), handler]);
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

async function waitFor(expression, timeout = 5000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeout) {
    try {
      if (await evaluate(expression)) return;
    } catch {
      // The execution context can disappear briefly while a page reloads.
    }
    await sleep(80);
  }
  throw new Error(`Timed out waiting for: ${expression}`);
}

async function navigate(url) {
  await send("Page.navigate", { url });
  await sleep(180);
  await waitFor('document.readyState !== "loading" && document.querySelector("#app .page-content")');
}

async function reloadPage() {
  await evaluate("window.__fitlifeReloadMarker = true");
  await send("Page.reload", { ignoreCache: true });
  await sleep(250);
  await waitFor(
    '!window.__fitlifeReloadMarker && document.readyState === "complete" && document.querySelector("#app .page-content")'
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
  errors: browserErrors,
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
  await waitFor('document.querySelector("#onboarding-form")');
  await sleep(260);
  await screenshot("01-onboarding-desktop.png");
  results.screenshots.push("01-onboarding-desktop.png");
  results.checks.onboardingVisible = true;
  results.checks.recompositionOptionVisible = await evaluate(
    'Boolean(document.querySelector(".goal-option[data-goal=recomp]")) && document.body.innerText.includes("增肌减脂")'
  );
  const recommendationCheck = await evaluate(`(() => {
    const form = document.querySelector("#onboarding-form");
    form.elements.sex.value = "male";
    form.elements.age.value = "30";
    form.elements.height.value = "175";
    form.elements.weight.value = "70";
    form.elements.activityLevel.value = "moderate";
    ["sex", "age", "height", "weight", "activityLevel"].forEach((name) => {
      form.elements[name].dispatchEvent(new Event("input", { bubbles: true }));
    });
    document.querySelector(".goal-option[data-goal=recomp]").click();
    const target = document.querySelector(".rec-target strong").innerText.replace(/[^0-9]/g, "");
    const text = document.querySelector(".recommendation-box").innerText;
    return {
      target: Number(target),
      hasDeficit: text.includes("每日缺口约 386 千卡"),
      hasProtein: text.includes("蛋白质 140 g"),
      hasFormula: text.includes("Mifflin-St Jeor")
    };
  })()`);
  results.checks.recommendationScience =
    recommendationCheck.target === 2170 &&
    recommendationCheck.hasDeficit &&
    recommendationCheck.hasProtein &&
    recommendationCheck.hasFormula;
  await evaluate('document.querySelector(".modal").scrollTop = document.querySelector(".modal").scrollHeight');
  await sleep(180);
  await screenshot("01b-onboarding-recommendation.png");
  results.screenshots.push("01b-onboarding-recommendation.png");

  await evaluate('document.querySelector("[data-action=use-demo]").click()');
  await waitFor('document.querySelector(".summary-band") && !document.querySelector("#onboarding-form")');
  await sleep(350);
  await screenshot("02-dashboard-desktop.png");
  results.screenshots.push("02-dashboard-desktop.png");

  results.checks.desktopNoHorizontalOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );
  results.checks.demoMealsLoaded = await evaluate(
    'JSON.parse(localStorage.getItem("fitlife-data-v1")).meals.length'
  );
  results.checks.demoUsesRecomposition = await evaluate(`(() => {
    const profile = JSON.parse(localStorage.getItem("fitlife-data-v1")).profile;
    return profile.goalMode === "recomp" && profile.activityLevel === "moderate" && profile.sex === "male";
  })()`);

  const waterBefore = await evaluate('JSON.parse(localStorage.getItem("fitlife-data-v1")).water[Object.keys(JSON.parse(localStorage.getItem("fitlife-data-v1")).water)[0]]');
  await evaluate('document.querySelector("[data-action=water-add][data-amount=\\"250\\"]").click()');
  await sleep(120);
  const waterAfter = await evaluate('JSON.parse(localStorage.getItem("fitlife-data-v1")).water[Object.keys(JSON.parse(localStorage.getItem("fitlife-data-v1")).water)[0]]');
  results.checks.waterIncrement = { before: waterBefore, after: waterAfter, passed: waterAfter === waterBefore + 250 };

  await evaluate('document.querySelector("[data-action=open-meal][data-meal=dinner]").click()');
  await waitFor('document.querySelector("#meal-form")');
  const foodEstimate = await evaluate(`(() => {
    const form = document.querySelector("#meal-form");
    form.elements.title.value = "鸡胸肉";
    form.elements.grams.value = "150";
    form.elements.title.dispatchEvent(new Event("input", { bubbles: true }));
    form.elements.type.value = "dinner";
    form.elements.time.value = "19:30";
    return {
      calories: Number(form.elements.calories.value),
      protein: Number(form.elements.protein.value),
      carbs: Number(form.elements.carbs.value),
      fat: Number(form.elements.fat.value),
      hint: form.querySelector("[data-food-estimate-hint]").innerText
    };
  })()`);
  results.checks.foodEstimateFromWeight =
    foodEstimate.calories === 248 &&
    foodEstimate.protein === 46.5 &&
    foodEstimate.carbs === 0 &&
    foodEstimate.fat === 5.4 &&
    foodEstimate.hint.includes("鸡胸肉");
  await sleep(120);
  await screenshot("02b-meal-estimate-desktop.png");
  results.screenshots.push("02b-meal-estimate-desktop.png");
  const mealFormState = await evaluate(`(() => {
    const form = document.querySelector("#meal-form");
    const invalid = Array.from(form.elements).find((element) => !element.checkValidity());
    form.querySelector('button[type="submit"]').click();
    return { valid: form.checkValidity(), invalid: invalid ? invalid.name : null };
  })()`);
  results.checks.mealFormValid = mealFormState.valid && mealFormState.invalid === null;
  await waitFor('!document.querySelector("#meal-form")');
  results.checks.addMeal = await evaluate(
    'JSON.parse(localStorage.getItem("fitlife-data-v1")).meals.some((meal) => meal.title === "鸡胸肉" && meal.grams === 150 && meal.calories === 248)'
  );

  await evaluate('location.hash = "training"');
  await waitFor('document.querySelector(".training-layout")');
  await sleep(220);
  await screenshot("03-training-desktop.png");
  results.screenshots.push("03-training-desktop.png");
  results.checks.trainingPageRendered = await evaluate('document.body.innerText.includes("本周训练节奏")');

  await evaluate('document.querySelector("[data-action=open-workout]").click()');
  await waitFor('document.querySelector("#workout-form")');
  const workoutEstimate = await evaluate(`(() => {
    const form = document.querySelector("#workout-form");
    form.elements.title.value = "自动化测试力量训练";
    form.elements.type.value = "strength";
    form.elements.duration.value = "45";
    const row = form.querySelector("[data-exercise-row]");
    row.querySelector('[data-exercise-field="name"]').value = "哑铃卧推";
    row.querySelector('[data-exercise-field="weight"]').value = "20";
    row.querySelector('[data-exercise-field="sets"]').value = "4";
    row.querySelector('[data-exercise-field="reps"]').value = "10";
    row.querySelector('[data-exercise-field="name"]').dispatchEvent(new Event("input", { bubbles: true }));
    form.elements.note.value = "验证训练记录表单";
    return {
      calories: Number(form.elements.calories.value),
      hint: form.querySelector("[data-workout-estimate-hint]").innerText,
      exerciseCount: form.querySelectorAll("[data-exercise-row]").length
    };
  })()`);
  results.checks.workoutEstimateFromContent =
    workoutEstimate.calories >= 200 &&
    workoutEstimate.calories <= 320 &&
    workoutEstimate.hint.includes("自动估算") &&
    workoutEstimate.exerciseCount === 1;
  await sleep(120);
  await screenshot("03b-workout-structure-desktop.png");
  results.screenshots.push("03b-workout-structure-desktop.png");
  await evaluate(`(() => {
    const form = document.querySelector("#workout-form");
    form.querySelector('button[type="submit"]').click();
  })()`);
  await waitFor('!document.querySelector("#workout-form")');
  results.checks.addWorkout = await evaluate(`(() => {
    const workout = JSON.parse(localStorage.getItem("fitlife-data-v1")).workouts.find((item) => item.title === "自动化测试力量训练");
    return Boolean(workout) &&
      workout.exercises.length === 1 &&
      workout.exercises[0].name === "哑铃卧推" &&
      workout.exercises[0].weight === 20 &&
      workout.exercises[0].sets === 4 &&
      workout.exercises[0].reps === 10 &&
      workout.calorieSource === "estimated";
  })()`);

  await evaluate('location.hash = "diet"');
  await waitFor('document.querySelector(".diet-layout")');
  await sleep(150);
  await evaluate('location.hash = "body"');
  await waitFor('document.querySelector(".body-layout")');
  await sleep(220);
  await screenshot("04-body-desktop.png");
  results.screenshots.push("04-body-desktop.png");
  results.checks.bodyChartRendered = await evaluate('Boolean(document.querySelector(".line-chart-wrap svg"))');

  await evaluate('document.querySelector("[data-action=open-weight]").click()');
  await waitFor('document.querySelector("#weight-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#weight-form");
    form.elements.weight.value = "70";
    form.elements.bodyFat.value = "18.4";
    form.querySelector('button[type="submit"]').click();
  })()`);
  await waitFor('!document.querySelector("#weight-form")');
  results.checks.updateWeight = await evaluate(`(() => {
    const weights = JSON.parse(localStorage.getItem("fitlife-data-v1")).weights;
    const latest = weights.sort((a, b) => a.date.localeCompare(b.date)).at(-1);
    return latest.weight === 70 && latest.bodyFat === 18.4;
  })()`);
  results.checks.weightAutoSyncsGoals = await evaluate(`(() => {
    const profile = JSON.parse(localStorage.getItem("fitlife-data-v1")).profile;
    return profile.autoUpdateGoals === true &&
      profile.goalMode === "recomp" &&
      profile.calorieGoal === 2150 &&
      profile.proteinGoal === 140;
  })()`);

  await evaluate('location.hash = "settings"');
  await waitFor('document.querySelector("#profile-form .recommendation-box")');
  await sleep(180);
  results.checks.settingsHasGoalModes = await evaluate(
    'document.querySelectorAll("#profile-goal-mode option").length === 4'
  );
  results.checks.autoGoalsEnabled = await evaluate(`(() => {
    const form = document.querySelector("#profile-form");
    return form.elements.autoUpdateGoals.checked &&
      form.elements.calorieGoal.disabled &&
      document.querySelector("[data-action=apply-recommendation]").disabled;
  })()`);
  results.checks.autoBackupEnabled = await evaluate(
    'Boolean(document.querySelector("[data-action=restore-backup]:not(:disabled)")) && document.body.innerText.includes("本机自动备份")'
  );
  const appliedRecommendation = await evaluate(`(() => {
    const form = document.querySelector("#profile-form");
    form.elements.autoUpdateGoals.click();
    document.querySelector("[data-action=apply-recommendation]").click();
    const values = {
      calories: Number(form.elements.calorieGoal.value),
      protein: Number(form.elements.proteinGoal.value),
      carbs: Number(form.elements.carbGoal.value),
      fat: Number(form.elements.fatGoal.value)
    };
    form.querySelector('button[type="submit"]').click();
    return values;
  })()`);
  results.checks.applyRecommendation = await evaluate(`(() => {
    const profile = JSON.parse(localStorage.getItem("fitlife-data-v1")).profile;
    return profile.autoUpdateGoals === false &&
      profile.goalMode === "recomp" &&
      profile.calorieGoal === ${appliedRecommendation.calories} &&
      profile.proteinGoal === ${appliedRecommendation.protein};
  })()`);

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
    screenWidth: 390,
    screenHeight: 844
  });
  await navigate(`${baseUrl}/#dashboard`);
  await waitFor('document.querySelector(".summary-band")');
  await sleep(300);
  await screenshot("05-dashboard-mobile.png");
  results.screenshots.push("05-dashboard-mobile.png");
  results.checks.mobileNoHorizontalOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );
  results.checks.mobileNavVisible = await evaluate(
    'getComputedStyle(document.querySelector(".mobile-nav")).display !== "none"'
  );

  await evaluate('document.querySelector(".mobile-nav-item[data-route=diet]").click()');
  await waitFor('document.querySelector(".diet-layout")');
  await sleep(220);
  await screenshot("06-diet-mobile.png");
  results.screenshots.push("06-diet-mobile.png");
  await evaluate('document.querySelector(".page-content [data-action=open-meal]").click()');
  await waitFor('document.querySelector("#meal-form")');
  await evaluate(`(() => {
    const form = document.querySelector("#meal-form");
    form.elements.title.value = "香蕉";
    form.elements.grams.value = "120";
    form.elements.title.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await sleep(160);
  await screenshot("06b-food-estimate-mobile.png");
  results.screenshots.push("06b-food-estimate-mobile.png");
  results.checks.mobileFoodModalNoOverflow = await evaluate(`(() => {
    const modal = document.querySelector(".modal");
    return modal.scrollWidth <= modal.clientWidth + 1;
  })()`);
  await evaluate('document.querySelector("#meal-form [data-action=close-modal]").click()');

  await evaluate('location.hash = "settings"');
  await waitFor('document.querySelector(".settings-layout")');
  await sleep(180);
  await screenshot("07-settings-mobile.png");
  results.screenshots.push("07-settings-mobile.png");
  await evaluate(
    'document.querySelector("#profile-form [data-recommendation-preview]").scrollIntoView({ block: "center" })'
  );
  await sleep(180);
  await screenshot("07b-settings-recommendation-mobile.png");
  results.screenshots.push("07b-settings-recommendation-mobile.png");
  await evaluate(
    'document.querySelector("[data-action=restore-backup]").scrollIntoView({ block: "center" })'
  );
  await sleep(180);
  await screenshot("07c-settings-backup-mobile.png");
  results.screenshots.push("07c-settings-backup-mobile.png");
  results.checks.mobileSettingsNoOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );

  await evaluate('location.hash = "body"');
  await waitFor('document.querySelector(".body-layout")');
  await sleep(180);
  await screenshot("08-body-mobile.png");
  results.screenshots.push("08-body-mobile.png");
  results.checks.mobileBodyNoOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );

  await send("Emulation.setDeviceMetricsOverride", {
    width: 360,
    height: 800,
    deviceScaleFactor: 2,
    mobile: true,
    screenWidth: 360,
    screenHeight: 800
  });
  await navigate(`${baseUrl}/#training`);
  await waitFor('document.querySelector(".training-layout")');
  await sleep(180);
  results.checks.smallMobileNoOverflow = await evaluate(
    "document.documentElement.scrollWidth <= window.innerWidth + 1"
  );
  await evaluate('document.querySelector(".page-content [data-action=open-workout]").click()');
  await waitFor('document.querySelector("#workout-form")');
  await sleep(180);
  await screenshot("09-workout-structure-mobile.png");
  results.screenshots.push("09-workout-structure-mobile.png");
  results.checks.mobileWorkoutModalNoOverflow = await evaluate(`(() => {
    const modal = document.querySelector(".modal");
    return modal.scrollWidth <= modal.clientWidth + 1;
  })()`);
  await evaluate('document.querySelector(".modal").scrollTop = 520');
  await sleep(160);
  await screenshot("09b-workout-exercises-mobile.png");
  results.screenshots.push("09b-workout-exercises-mobile.png");
  await evaluate('document.querySelector("#workout-form [data-action=close-modal]").click()');

  const legacyState = {
    version: 1,
    onboarded: true,
    profile: {
      name: "旧版用户",
      height: 168,
      calorieGoal: 1950,
      proteinGoal: 115,
      carbGoal: 210,
      fatGoal: 60,
      waterGoal: 1800,
      weeklyWorkoutGoal: 3
    },
    meals: [
      {
        id: "legacy-meal",
        date: "2026-12-19",
        type: "lunch",
        title: "必须保留的旧版饮食",
        time: "12:00",
        calories: 520,
        protein: 42,
        carbs: 55,
        fat: 16
      }
    ],
    workouts: [],
    weights: [{ id: "legacy-weight", date: "2026-12-19", weight: 68.5, bodyFat: "" }],
    water: { "2026-12-19": 1500 }
  };
  await evaluate(`new Promise((resolve) => {
    const request = indexedDB.open("fitlife-local-backups");
    request.onerror = () => resolve(false);
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction("snapshots", "readwrite");
      transaction.objectStore("snapshots").clear();
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => resolve(false);
    };
  })`);
  await evaluate(
    `localStorage.setItem("fitlife-data-v1", ${JSON.stringify(JSON.stringify(legacyState))})`
  );
  await reloadPage();
  results.checks.legacyMigrationPreservesData = await evaluate(`(() => {
    const migrated = JSON.parse(localStorage.getItem("fitlife-data-v1"));
    return migrated.version === 3 &&
      migrated.profile.name === "旧版用户" &&
      migrated.profile.calorieGoal === 1770 &&
      migrated.profile.proteinGoal === 135 &&
      migrated.profile.autoUpdateGoals === true &&
      migrated.profile.sex === "unspecified" &&
      migrated.profile.goalMode === "recomp" &&
      migrated.meals.some((meal) => meal.id === "legacy-meal" && meal.title === "必须保留的旧版饮食") &&
      migrated.weights.some((weight) => weight.id === "legacy-weight");
  })()`);
  results.checks.preMigrationBackupCreated = await evaluate(`new Promise((resolve) => {
    const request = indexedDB.open("fitlife-local-backups");
    request.onerror = () => resolve(false);
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction("snapshots", "readonly");
      const keysRequest = transaction.objectStore("snapshots").getAllKeys();
      keysRequest.onerror = () => resolve(false);
      keysRequest.onsuccess = () => resolve(keysRequest.result.some((key) => String(key).startsWith("migration:")));
    };
  })`);

  await evaluate('localStorage.removeItem("fitlife-data-v1")');
  await reloadPage();
  await sleep(260);
  results.checks.autoBackupRecovery = await evaluate(`(() => {
    const recovered = JSON.parse(localStorage.getItem("fitlife-data-v1"));
    return recovered &&
      recovered.profile.name === "旧版用户" &&
      recovered.meals.some((meal) => meal.id === "legacy-meal");
  })()`);

  results.checks.serviceWorkerSupported = await evaluate('"serviceWorker" in navigator');
  results.checks.serviceWorkerReady = await evaluate(
    'Promise.race([navigator.serviceWorker.ready.then((registration) => Boolean(registration.active)), new Promise((resolve) => setTimeout(() => resolve(false), 5000))])'
  );
  results.checks.shellCacheReady = await evaluate(
    'caches.keys().then((keys) => keys.includes("fitlife-shell-v4"))'
  );
  results.checks.manifestLinked = await evaluate(
    'Boolean(document.querySelector(\'link[rel="manifest"]\'))'
  );
  results.errors = browserErrors;
  results.passed = Object.values(results.checks).every((value) =>
    typeof value === "object" && value !== null && "passed" in value ? value.passed : Boolean(value)
  ) && browserErrors.length === 0;

  await writeFile(join(artifactsDir, "check-results.json"), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));

  await send("Browser.close");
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
