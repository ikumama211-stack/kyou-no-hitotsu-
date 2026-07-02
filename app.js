"use strict";

/* ============================================
   きょうの ひとつ - アプリ本体
   ============================================ */

// ---------- 曜日ごとの「きょうの ひとつ」 ----------
// 0=日曜, 1=月曜, ... 6=土曜
const TASKS = [
  { name: "おやすみ", emoji: "🌙", rest: true,
    note: "きょうは 休む日。それがきょうの「ひとつ」です" },
  { name: "アルバムの写真えらび", emoji: "📷",
    note: "1枚えらべたら、それでもう すごい" },
  { name: "FP3級のべんきょう", emoji: "📖",
    note: "1ページでも、ひらけたら前進です" },
  { name: "メルカリ出品", emoji: "📦",
    note: "写真をとるだけでも りっぱな一歩" },
  { name: "note記事を書く", emoji: "✍️",
    note: "1行でも書けたら、きょうは書けた日" },
  { name: "ゆっくり絵をかく", emoji: "🎨",
    note: "じょうずじゃなくていいの。たのしければ満点" },
  { name: "おやすみ", emoji: "🍵", rest: true,
    note: "きょうは 休む日。それがきょうの「ひとつ」です" },
];

const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"];
const TIMER_MINUTES = 15;

// ---------- カワウソちゃんの ひとこと(64個) ----------
const OTTER_MESSAGES = [
  "全部やらなくて、だいじょうぶ。",
  "15分できたら、それはもう「できた日」です。",
  "休むのも、だいじな予定のひとつだよ。",
  "きのうできなくても、きょうのあなたはゼロじゃないよ。",
  "がんばってるの、ちゃんと知ってるよ。",
  "きょうのあなたは、きょうのままで100点。",
  "小さな一歩は、ちゃんと一歩だよ。",
  "できなかった日も、生きてただけでえらい。",
  "誰かのために動いた時間も、あなたの実績だよ。",
  "ため息は、がんばった証拠。",
  "途中でやめても、始めたことに変わりはないよ。",
  "あなたのペースが、いちばん正しいペース。",
  "完璧じゃない日が、ふつうの日。",
  "「疲れた」って言えたら、それだけで前進。",
  "きょうは きょうのぶんだけで、じゅうぶん。",
  "あしたのことは、あしたのあなたに まかせよう。",
  "休憩は、さぼりじゃなくて充電だよ。",
  "5分でも、ゼロよりずっと大きいよ。",
  "泣きたい日は、泣いてもいい日。",
  "無理に笑わなくても、いいんだよ。",
  "「まあいっか」は、魔法のことば。",
  "きのうの自分と、くらべなくていいんだよ。",
  "洗いものが終わっただけで、きょうは花マル。",
  "予定どおりじゃなくても、ちゃんと進んでる。",
  "がんばれない日は、がんばらない日でいいの。",
  "おつかれさま。それは わたしが言うね。おつかれさま。",
  "深呼吸ひとつでも、自分を大切にできた証拠。",
  "続かなくても、また始めればいいだけ。",
  "「できたこと」は、探すと意外とたくさんあるよ。",
  "時間がなかった日は、あなたのせいじゃないよ。",
  "ちゃんと眠れたら、それも立派な達成。",
  "ごはん、なんでもいいよ。食べられたら はなまる。",
  "手を抜くのは、大事なことに力を回すってこと。",
  "心が重い日は、荷物を減らしていい日。",
  "あなたはもう、じゅうぶんやってる。",
  "「あとでやる」も、立派な計画だよ。",
  "好きなものを「好き」って思う時間も、だいじな時間。",
  "焦らなくていいよ。ちゃんと間に合ってる。",
  "誰にも見えない努力も、わたしは見てるよ。",
  "ひとやすみしたら、景色が少し変わるかも。",
  "できない日があるから、できた日がうれしいんだよ。",
  "あなたの体は、いちばんの味方。いたわる日があっていいよ。",
  "15分は、未来のあなたへのプレゼント。",
  "がんばりやさんこそ、休むのが おしごと。",
  "きょうを なんとかしたあなたは、すごい。",
  "「ちょっとだけ」が、いちばん遠くまで行けるよ。",
  "気分がのらない日は、のらないままでオッケー。",
  "あなたが選んだ「休む」は、逃げじゃないよ。",
  "半分できたら、半分もできたってこと。",
  "心のもやもやは、天気みたいなもの。いつか晴れるよ。",
  "自分にやさしくするのも、練習でうまくなるよ。",
  "きょうの小さな「できた」が、来月のあなたを助けるよ。",
  "何もしない時間が、いちばんの栄養になる日もあるよ。",
  "あなたの代わりはいないから、どうか無理しないでね。",
  "コーヒー1杯ぶんの休憩、とってもいい判断。",
  "「疲れた」は、がんばった人だけが言えることば。",
  "部屋が散らかってても、あなたの価値は散らからないよ。",
  "きょうも ひらいてくれて、ありがとう。",
  "少し進んで、少し休む。それが いちばん強いよ。",
  "あなたのがんばりは、ちゃんと積み重なってるよ。",
  "できたことを数えると、心があったかくなるよ。",
  "「おやすみ」を選べるのは、自分を大切にできる人。",
  "ゆっくりでいいの。きょうは きょうだけの日だから。",
  "大きな夢も、15分のかけらで できてるよ。",
];

// ---------- 日付のユーティリティ ----------
function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function todayKey() { return dateKey(new Date()); }

// 日付の文字列から数値を作る(同じ日なら必ず同じ数になる)
function dailyIndex(key, length) {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return h % length;
}

// ---------- 記録の保存と読み込み(localStorage) ----------
const STORE_KEY = "kyou-no-hitotsu-records";
const TIMER_KEY = "kyou-no-hitotsu-timer";

function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function saveRecords(records) {
  localStorage.setItem(STORE_KEY, JSON.stringify(records));
}
function getRecord(key) {
  return loadRecords()[key] || null;
}
function updateRecord(key, patch) {
  const records = loadRecords();
  records[key] = Object.assign({}, records[key], patch);
  saveRecords(records);
  return records[key];
}

// ---------- 画面の切り替え(下部タブ) ----------
const screens = document.querySelectorAll(".screen");
const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    screens.forEach((s) => (s.hidden = s.id !== tab.dataset.screen));
    if (tab.dataset.screen === "screen-otter") renderOtter();
    if (tab.dataset.screen === "screen-review") renderReview();
    window.scrollTo(0, 0);
  });
});

/* ============================================
   画面1:きょう
   ============================================ */

const el = (id) => document.getElementById(id);

let currentDayKey = todayKey();

function renderToday() {
  const now = new Date();
  currentDayKey = dateKey(now);
  const wd = now.getDay();
  const task = TASKS[wd];

  el("today-date").textContent =
    `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日(${WEEKDAYS_JA[wd]})`;
  el("task-emoji").textContent = task.emoji;
  el("task-name").textContent = task.name;
  el("task-note").textContent = task.note;

  const rec = getRecord(currentDayKey);
  const achieved = rec && (rec.done || rec.rest);

  el("timer-card").hidden = !!achieved;
  el("btn-rest").hidden = !!achieved;
  el("done-card").hidden = !achieved;

  if (achieved) {
    if (rec.rest) {
      el("done-emoji").textContent = "🍵";
      el("done-text").textContent =
        "きょうは おやすみを選びました。\nそれも ちゃんと「できた日」です。";
    } else if (rec.method === "early") {
      el("done-emoji").textContent = "🌸";
      el("done-text").textContent =
        `「${rec.task}」できました!\n自分のこと、ほめてあげてね。`;
    } else {
      el("done-emoji").textContent = "🌸";
      el("done-text").textContent =
        `15分、「${rec.task}」に取り組めました。\nきょうは もう「できた日」です。`;
    }
  }

  renderExtras();
}

// ---------- できたことリスト ----------
function renderExtras() {
  const rec = getRecord(currentDayKey);
  const list = el("extra-list");
  list.innerHTML = "";
  const extras = (rec && rec.extras) || [];
  extras.slice().reverse().forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
}

el("extra-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = el("extra-input");
  const text = input.value.trim();
  if (!text) return;
  const rec = getRecord(currentDayKey) || {};
  const extras = rec.extras || [];
  extras.push(text);
  updateRecord(currentDayKey, { extras });
  input.value = "";
  renderExtras();
});

// ---------- 15分タイマー ----------
// 途中でアプリを閉じても続きから再開できるよう、
// 終わる予定の時刻を localStorage に覚えておく
let timerTick = null;

function loadTimerState() {
  try {
    const s = JSON.parse(localStorage.getItem(TIMER_KEY));
    if (s && s.date === todayKey()) return s;
  } catch (e) { /* 壊れたデータは無視 */ }
  return null;
}
function saveTimerState(state) {
  if (state) localStorage.setItem(TIMER_KEY, JSON.stringify(state));
  else localStorage.removeItem(TIMER_KEY);
}

function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function remainingMs(state) {
  if (state.paused) return state.remaining;
  return state.endAt - Date.now();
}

function showTimerUI(state) {
  el("timer-idle").hidden = !!state;
  el("timer-active").hidden = !state;
  if (!state) return;
  el("timer-display").textContent = formatTime(remainingMs(state));
  if (state.paused) {
    el("btn-pause").textContent = "つづきをやる";
    el("timer-sub").textContent = "休憩中。あわてなくて だいじょうぶ";
  } else {
    el("btn-pause").textContent = "いったん休憩";
    el("timer-sub").textContent = "じぶんの15分、はじまってます";
  }
}

function startTicking() {
  stopTicking();
  timerTick = setInterval(() => {
    const state = loadTimerState();
    if (!state) { stopTicking(); showTimerUI(null); return; }
    if (!state.paused && remainingMs(state) <= 0) {
      finishTask("timer");
      return;
    }
    showTimerUI(state);
  }, 300);
}
function stopTicking() {
  if (timerTick) { clearInterval(timerTick); timerTick = null; }
}

el("btn-start").addEventListener("click", () => {
  const state = {
    date: todayKey(),
    endAt: Date.now() + TIMER_MINUTES * 60 * 1000,
    paused: false,
    remaining: null,
  };
  saveTimerState(state);
  showTimerUI(state);
  startTicking();
});

el("btn-pause").addEventListener("click", () => {
  const state = loadTimerState();
  if (!state) return;
  if (state.paused) {
    state.endAt = Date.now() + state.remaining;
    state.paused = false;
    state.remaining = null;
  } else {
    state.remaining = remainingMs(state);
    state.paused = true;
  }
  saveTimerState(state);
  showTimerUI(state);
});

el("btn-done").addEventListener("click", () => finishTask("early"));

function finishTask(method) {
  stopTicking();
  saveTimerState(null);
  const wd = new Date().getDay();
  updateRecord(todayKey(), {
    done: true,
    rest: false,
    method: method, // "timer" = 15分完了 / "early" = もうできた!
    task: TASKS[wd].name,
  });
  if (navigator.vibrate) navigator.vibrate(200);
  renderToday();
}

// ---------- おやすみボタン ----------
el("btn-rest").addEventListener("click", () => {
  stopTicking();
  saveTimerState(null);
  const wd = new Date().getDay();
  updateRecord(todayKey(), {
    done: false,
    rest: true,
    method: "rest",
    task: TASKS[wd].name,
  });
  el("rest-overlay").hidden = false;
});

el("btn-rest-close").addEventListener("click", () => {
  el("rest-overlay").hidden = true;
  renderToday();
});

// ---------- 記録のとりなおし ----------
el("btn-undo").addEventListener("click", () => {
  const records = loadRecords();
  const rec = records[todayKey()];
  if (rec) {
    delete rec.done;
    delete rec.rest;
    delete rec.method;
    saveRecords(records);
  }
  renderToday();
});

/* ============================================
   画面2:カワウソちゃん
   ============================================ */

function renderOtter() {
  const key = todayKey();
  const msg = OTTER_MESSAGES[dailyIndex(key, OTTER_MESSAGES.length)];
  el("otter-message").textContent = msg;

  // おやすみの日(土日 or きょう「おやすみ」を選んだ日)は目を閉じて一緒に休む
  const wd = new Date().getDay();
  const rec = getRecord(key);
  const resting = TASKS[wd].rest || (rec && rec.rest);

  document.getElementById("eyes-open").style.display = resting ? "none" : "";
  document.getElementById("eyes-closed").style.display = resting ? "" : "none";
  el("otter-status").textContent = resting
    ? "きょうは いっしょに おやすみ中 💤"
    : "カワウソちゃんは きょうも みかたです";
}

/* ============================================
   画面3:ふりかえり
   ============================================ */

let viewYear, viewMonth; // 表示中の年月(month は 0〜11)

function initReviewMonth() {
  const now = new Date();
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();
}

el("cal-prev").addEventListener("click", () => {
  viewMonth--;
  if (viewMonth < 0) { viewMonth = 11; viewYear--; }
  renderReview(true);
});
el("cal-next").addEventListener("click", () => {
  viewMonth++;
  if (viewMonth > 11) { viewMonth = 0; viewYear++; }
  renderReview(true);
});

function renderReview(keepMonth) {
  if (!keepMonth && viewYear === undefined) initReviewMonth();

  const now = new Date();
  const isThisMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth();

  // やさしい導入文
  const monthName = `${viewMonth + 1}月`;
  el("review-intro").textContent = isThisMonth
    ? "今月のあなたは、こんなことが\nできていました 🌷"
    : `${monthName}のあなたは、こんなことが\nできていました 🌷`;
  el("review-intro").style.whiteSpace = "pre-line";

  el("cal-title").textContent = `${viewYear}年 ${monthName}`;

  // ---- カレンダー ----
  const grid = el("cal-grid");
  grid.innerHTML = "";

  WEEKDAYS_JA.forEach((w) => {
    const div = document.createElement("div");
    div.className = "cal-wday";
    div.textContent = w;
    grid.appendChild(div);
  });

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const records = loadRecords();

  for (let i = 0; i < firstDay; i++) {
    grid.appendChild(document.createElement("div"));
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const key = dateKey(new Date(viewYear, viewMonth, d));
    const rec = records[key];
    const btn = document.createElement("button");
    btn.className = "cal-day";
    if (key === todayKey()) btn.classList.add("today-cell");

    let mark = "";
    if (rec && rec.done) mark = "🌸";
    else if (rec && rec.rest) mark = "🍵";
    else if (rec && rec.extras && rec.extras.length > 0) mark = "🌼";

    btn.innerHTML = `<span class="mark">${mark}</span>${d}`;
    btn.addEventListener("click", () => showDayDetail(key, btn));
    grid.appendChild(btn);
  }

  // ---- この月にできたことリスト(新しい順) ----
  el("month-list-title").textContent = `${monthName}に できたこと`;
  const list = el("month-list");
  list.innerHTML = "";

  const items = [];
  for (let d = daysInMonth; d >= 1; d--) {
    const key = dateKey(new Date(viewYear, viewMonth, d));
    const rec = records[key];
    if (!rec) continue;
    const label = `${viewMonth + 1}月${d}日`;
    // その日の「できたこと」メモ(新しい順)
    if (rec.extras) {
      rec.extras.slice().reverse().forEach((t) => {
        items.push({ label, text: `🌼 ${t}` });
      });
    }
    if (rec.done) {
      const how = rec.method === "early" ? "できた!" : "15分 取り組めた";
      items.push({ label, text: `🌸 ${rec.task}(${how})` });
    } else if (rec.rest) {
      items.push({ label, text: "🍵 ゆっくり休めた(それも正解)" });
    }
  }

  if (items.length === 0) {
    const li = document.createElement("li");
    li.className = "month-empty";
    li.textContent = "この月の記録は まだここにありません。これから いっしょに ためていこうね。";
    list.appendChild(li);
  } else {
    items.forEach((item) => {
      const li = document.createElement("li");
      const date = document.createElement("span");
      date.className = "ml-date";
      date.textContent = item.label;
      li.appendChild(date);
      li.appendChild(document.createTextNode(item.text));
      list.appendChild(li);
    });
  }

  el("day-detail").hidden = true;
}

function showDayDetail(key, btn) {
  document.querySelectorAll(".cal-day.selected").forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");

  const rec = getRecord(key);
  const [y, m, d] = key.split("-").map(Number);
  el("day-detail-title").textContent = `${m}月${d}日の記録`;

  const body = el("day-detail-body");
  body.innerHTML = "";

  const add = (text) => {
    const p = document.createElement("p");
    p.textContent = text;
    body.appendChild(p);
  };

  if (!rec || (!rec.done && !rec.rest && (!rec.extras || rec.extras.length === 0))) {
    add("この日の記録は ありません。");
    add("記録がない日も、ちゃんと過ごせた日です 🌿");
  } else {
    if (rec.done) {
      const how = rec.method === "early" ? "「もう できた!」で達成" : "15分タイマーで達成";
      add(`🌸 ${rec.task}(${how})`);
    } else if (rec.rest) {
      add("🍵 おやすみの日(それも正解)");
    }
    if (rec.extras && rec.extras.length > 0) {
      add("できたこと:");
      rec.extras.forEach((t) => add(`・${t}`));
    }
  }

  el("day-detail").hidden = false;
}

/* ============================================
   データの書き出し(バックアップ)
   ============================================ */

el("btn-export").addEventListener("click", () => {
  const data = {
    app: "きょうの ひとつ",
    exportedAt: new Date().toISOString(),
    records: loadRecords(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kyou-no-hitotsu-backup-${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

/* ============================================
   起動時の処理
   ============================================ */

function boot() {
  initReviewMonth();
  renderToday();

  // 開いた時にタイマーが動いていたら続きから再開
  const state = loadTimerState();
  if (state) {
    const rec = getRecord(todayKey());
    if (rec && (rec.done || rec.rest)) {
      saveTimerState(null); // すでに達成済みならタイマーは片づける
    } else if (!state.paused && remainingMs(state) <= 0) {
      finishTask("timer"); // 閉じている間に15分たっていた
    } else {
      showTimerUI(state);
      startTicking();
    }
  }
}

// アプリを開き直した時に日付が変わっていたら画面を作り直す
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && currentDayKey !== todayKey()) {
    boot();
  }
});

boot();

// ---------- Service Worker(オフライン対応の裏方さん)の登録 ----------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // 登録に失敗してもアプリ自体はそのまま使える
    });
  });
}
