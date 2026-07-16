// ---------- 背景の星空アニメーション ----------
const bg = document.getElementById("bg");
const bgCtx = bg.getContext("2d");
let bgStars = [];

function resizeBg() {
  bg.width = window.innerWidth;
  bg.height = window.innerHeight;
  const count = Math.floor((bg.width * bg.height) / 4000);
  bgStars = Array.from({ length: count }, () => ({
    x: Math.random() * bg.width,
    y: Math.random() * bg.height,
    r: Math.random() * 1.2 + 0.2,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.005,
  }));
}

function drawBg(t) {
  bgCtx.clearRect(0, 0, bg.width, bg.height);
  for (const s of bgStars) {
    const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(232, 233, 245, ${0.2 + twinkle * 0.6})`;
    bgCtx.fill();
  }
  requestAnimationFrame(drawBg);
}

window.addEventListener("resize", resizeBg);
resizeBg();
requestAnimationFrame(drawBg);

// ---------- バナー画像が無い場合のフォールバック ----------
const bannerImg = document.getElementById("bannerImg");
const fallbackTitle = document.getElementById("fallbackTitle");
bannerImg.addEventListener("error", () => {
  bannerImg.classList.add("hidden");
  fallbackTitle.classList.remove("hidden");
});

// ---------- 月齢の計算 ----------
const SYNODIC_MONTH = 29.530588861;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14, 0);

function getMoonInfo(date) {
  const diffDays = (date.getTime() - KNOWN_NEW_MOON) / 86400000;
  let age = diffDays % SYNODIC_MONTH;
  if (age < 0) age += SYNODIC_MONTH;
  const phaseFrac = age / SYNODIC_MONTH; // 0..1, 0=新月 0.5=満月
  const illumination = (1 - Math.cos(phaseFrac * Math.PI * 2)) / 2;
  const waxing = phaseFrac < 0.5;

  const names = ["新月", "三日月", "上弦の月", "十三夜月", "満月", "居待月", "下弦の月", "有明の月"];
  const idx = Math.round(phaseFrac * 8) % 8;

  let guide, category;
  if (phaseFrac < 0.07 || phaseFrac > 0.93) {
    category = "new";
    guide = "新しい願いを書くのに最も適した時期です。何もない暗闇に、そっと種をまきましょう。";
  } else if (phaseFrac > 0.43 && phaseFrac < 0.57) {
    category = "full";
    guide = "満月です。叶った願いに感謝を。まだ叶っていない願いへの執着は、そっと手放してみましょう。";
  } else if (waxing) {
    category = "waxing";
    guide = "願いは満ちていく途中です。宇宙を漂う願いを信じて、日常を過ごしましょう。";
  } else {
    category = "waning";
    guide = "願いは形を整えている最中です。焦らず、日々のサイン（前兆）を見逃さないようにしましょう。";
  }

  return { phaseFrac, illumination, waxing, name: names[idx], guide, category, age };
}

function drawMoonShape(ctx, cx, cy, r, phaseFrac) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#22243d";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const theta = phaseFrac * Math.PI * 2;
  const signedRx = Math.cos(theta) * r;
  const rx = Math.abs(signedRx);
  const waxing = phaseFrac < 0.5;

  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  if (waxing) {
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
  } else {
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, true);
  }
  const ccw = waxing ? signedRx > 0 : signedRx < 0;
  ctx.ellipse(cx, cy, rx, r, 0, Math.PI / 2, -Math.PI / 2, ccw);
  ctx.closePath();
  ctx.fillStyle = "#f2e9d0";
  ctx.shadowColor = "rgba(242,233,208,0.6)";
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.restore();
}

// ---------- データ管理: 願い ----------
const WISH_KEY = "cosmosnote_wishes";
const SIGN_KEY = "cosmosnote_signs";

function loadWishes() {
  try {
    return JSON.parse(localStorage.getItem(WISH_KEY)) || [];
  } catch {
    return [];
  }
}
function saveWishes(list) {
  try {
    localStorage.setItem(WISH_KEY, JSON.stringify(list));
  } catch {
    alert(
      "保存に失敗しました。プライベートブラウジングモードや、ブラウザのストレージ容量の上限が原因かもしれません。"
    );
    throw new Error("saveWishes failed");
  }
}

function addWish(title, text, noteStyle) {
  const list = loadWishes();
  const moon = getMoonInfo(new Date());
  const wish = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title: title || "名もなき願い",
    text,
    createdAt: new Date().toISOString(),
    status: "sending",
    manifestedAt: null,
    moonNameAtCreation: moon.name,
    noteStyle: noteStyle || "gold",
  };
  list.push(wish);
  saveWishes(list);
  return wish;
}

function toggleWishStatus(id) {
  const list = loadWishes();
  const wish = list.find((w) => w.id === id);
  if (!wish) return;
  if (wish.status === "sending") {
    wish.status = "manifested";
    wish.manifestedAt = new Date().toISOString();
  } else {
    wish.status = "sending";
    wish.manifestedAt = null;
  }
  saveWishes(list);
}

function deleteWish(id) {
  saveWishes(loadWishes().filter((w) => w.id !== id));
  saveSigns(loadSigns().filter((s) => s.wishId !== id));
}

// ---------- データ管理: 前兆（シンクロニシティ） ----------
function loadSigns() {
  try {
    return JSON.parse(localStorage.getItem(SIGN_KEY)) || [];
  } catch {
    return [];
  }
}
function saveSigns(list) {
  try {
    localStorage.setItem(SIGN_KEY, JSON.stringify(list));
  } catch {
    alert(
      "保存に失敗しました。プライベートブラウジングモードや、ブラウザのストレージ容量の上限が原因かもしれません。"
    );
    throw new Error("saveSigns failed");
  }
}

function addSign(text, wishId) {
  const list = loadSigns();
  list.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text,
    createdAt: new Date().toISOString(),
    wishId: wishId || null,
  });
  saveSigns(list);
}

function deleteSign(id) {
  saveSigns(loadSigns().filter((s) => s.id !== id));
}

function formatDate(iso) {
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// ---------- タブ切り替え ----------
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function switchTab(name) {
  tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  tabPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${name}`));
  if (name === "sky") renderBoard();
  if (name === "moon") renderMoonTab();
  if (name === "signs") renderSigns();
}

tabBtns.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

// ---------- 願いを書くタブ ----------
const titleInput = document.getElementById("titleInput");
const entryInput = document.getElementById("entryInput");
const submitBtn = document.getElementById("submitBtn");

// ---------- 付箋のデザイン選択 ----------
const NOTE_STYLES = [
  { id: "gold", label: "金の星屑" },
  { id: "silver", label: "銀の夜空" },
  { id: "pink", label: "桜色の星雲" },
  { id: "blue", label: "青い星空" },
  { id: "green", label: "翠の銀河" },
  { id: "purple", label: "紫の夜霧" },
  { id: "navygold", label: "紺と金の夜" },
];
const DEFAULT_NOTE_STYLE = NOTE_STYLES[0].id;
let selectedNoteStyle = DEFAULT_NOTE_STYLE;

const styleSwatchesEl = document.getElementById("styleSwatches");
NOTE_STYLES.forEach((style) => {
  const swatch = document.createElement("div");
  swatch.className = "style-swatch" + (style.id === selectedNoteStyle ? " selected" : "");
  swatch.style.backgroundImage = `url(assets/note-${style.id}.png)`;
  swatch.title = style.label;
  swatch.addEventListener("click", () => {
    selectedNoteStyle = style.id;
    styleSwatchesEl.querySelectorAll(".style-swatch").forEach((el) => el.classList.remove("selected"));
    swatch.classList.add("selected");
  });
  styleSwatchesEl.appendChild(swatch);
});

const entryPlaceholderDefault = entryInput.placeholder;
submitBtn.addEventListener("click", () => {
  const text = entryInput.value.trim();
  if (!text) {
    entryInput.classList.add("input-error");
    entryInput.placeholder = "ここに願いの内容を書いてから送ってください";
    entryInput.focus();
    setTimeout(() => {
      entryInput.classList.remove("input-error");
      entryInput.placeholder = entryPlaceholderDefault;
    }, 1600);
    return;
  }
  try {
    const wish = addWish(titleInput.value.trim(), text, selectedNoteStyle);
    titleInput.value = "";
    entryInput.value = "";
    showWishModal(wish.id, { justSent: true });
  } catch {
    // saveWishes already alerted the user; keep their input intact so nothing is lost
  }
});

// ---------- 色（付箋デザイン）でのフィルター ----------
let currentColorFilter = "all";
const colorFilterRowEl = document.getElementById("colorFilterRow");

const allColorsBtn = document.createElement("button");
allColorsBtn.className = "color-filter-btn all-colors active";
allColorsBtn.textContent = "すべて";
allColorsBtn.title = "すべての色";
colorFilterRowEl.appendChild(allColorsBtn);

NOTE_STYLES.forEach((style) => {
  const btn = document.createElement("button");
  btn.className = "color-filter-btn";
  btn.style.backgroundImage = `url(assets/note-${style.id}.png)`;
  btn.title = style.label;
  btn.dataset.color = style.id;
  colorFilterRowEl.appendChild(btn);
});

colorFilterRowEl.querySelectorAll(".color-filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    colorFilterRowEl.querySelectorAll(".color-filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentColorFilter = btn.dataset.color || "all";
    renderBoard();
  });
});

// ---------- 星々タブ（付箋ボード） ----------
const board = document.getElementById("board");
const boardWrap = document.querySelector(".board-wrap");
const emptyMsg = document.getElementById("emptyMsg");
let currentFilter = "all";

// ---------- 付箋ボードのズーム ----------
let boardZoom = 1;
const BOARD_ZOOM_MIN = 0.5;
const BOARD_ZOOM_MAX = 2;

function applyBoardZoom() {
  board.style.transform = `scale(${boardZoom})`;
  board.style.transformOrigin = "0 0";
}

function setBoardZoom(next, pivotX, pivotY) {
  const prevZoom = boardZoom;
  boardZoom = Math.min(BOARD_ZOOM_MAX, Math.max(BOARD_ZOOM_MIN, next));
  if (boardZoom === prevZoom) return;

  if (typeof pivotX === "number") {
    // ピボット位置がズーム前後で画面上の同じ場所に留まるよう、スクロール位置を補正する
    const rect = boardWrap.getBoundingClientRect();
    const offsetX = pivotX - rect.left + boardWrap.scrollLeft;
    const offsetY = pivotY - rect.top + boardWrap.scrollTop;
    const ratio = boardZoom / prevZoom;
    boardWrap.scrollLeft += offsetX * (ratio - 1);
    boardWrap.scrollTop += offsetY * (ratio - 1);
  }
  applyBoardZoom();
}

try {
  boardWrap.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.01);
      setBoardZoom(boardZoom * factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  let pinchStartDist = null;
  let pinchStartZoom = 1;

  const touchDist = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  boardWrap.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = touchDist(e.touches);
        pinchStartZoom = boardZoom;
      }
    },
    { passive: true }
  );

  boardWrap.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist) {
        e.preventDefault();
        const dist = touchDist(e.touches);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setBoardZoom(pinchStartZoom * (dist / pinchStartDist), midX, midY);
      }
    },
    { passive: false }
  );

  boardWrap.addEventListener("touchend", (e) => {
    if (e.touches.length < 2) pinchStartDist = null;
  });
} catch {
  // ズーム操作が使えない環境でも、他の機能に影響しないようにする
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderBoard();
  });
});

const CARD_WIDTH = 150;
const CARD_HEIGHT = 150;

function defaultPosition(index, cols) {
  const col = index % cols;
  const row = Math.floor(index / cols);
  const jitterX = (seededRandom(index * 13 + 1) - 0.5) * 16;
  const jitterY = (seededRandom(index * 17 + 2) - 0.5) * 16;
  return { x: 16 + col * (CARD_WIDTH + 18) + jitterX, y: 16 + row * (CARD_HEIGHT + 20) + jitterY };
}

function renderBoard() {
  const all = loadWishes();
  const boardWidth = board.clientWidth || 320;
  const cols = Math.max(2, Math.floor((boardWidth - 16) / (CARD_WIDTH + 18)));
  const maxLeft = Math.max(0, boardWidth - CARD_WIDTH - 8);

  let dirty = false;
  all.forEach((wish, i) => {
    if (typeof wish.x !== "number" || typeof wish.y !== "number") {
      const pos = defaultPosition(i, cols);
      wish.x = pos.x;
      wish.y = pos.y;
      dirty = true;
    }
  });
  if (dirty) saveWishes(all);

  const wishes = all.filter((w) => {
    const statusOk = currentFilter === "all" || w.status === currentFilter;
    const colorOk = currentColorFilter === "all" || (w.noteStyle || "gold") === currentColorFilter;
    return statusOk && colorOk;
  });

  board.innerHTML = "";
  emptyMsg.classList.toggle("show", wishes.length === 0);

  let neededHeight = 480;
  wishes.forEach((wish) => {
    const card = document.createElement("div");
    card.className = `note-card status-${wish.status}`;
    const displayX = Math.min(wish.x, maxLeft);
    card.style.left = `${displayX}px`;
    card.style.top = `${wish.y}px`;
    const rot = (hashSeed(wish.id) % 7) - 3;
    card.style.transform = `rotate(${rot}deg)`;
    card.style.backgroundImage = `url(assets/note-${wish.noteStyle || "gold"}.png)`;
    const manifested = wish.status === "manifested";
    const statusLabel = manifested ? "叶った ✦" : "送信中";
    card.innerHTML = `
      <div class="note-pin"></div>
      ${manifested ? '<img class="note-stamp" src="assets/hanko-manifested.png" alt="叶った" />' : ""}
      <div class="note-title"></div>
      <div class="note-preview"></div>
      <div class="note-date">${statusLabel}・${formatDate(wish.createdAt)}</div>
    `;
    card.querySelector(".note-title").textContent = wish.title;
    card.querySelector(".note-preview").textContent = wish.text;
    makeDraggable(card, wish);
    board.appendChild(card);
    neededHeight = Math.max(neededHeight, wish.y + CARD_HEIGHT + 20);
  });
  board.style.minHeight = `${neededHeight}px`;
  applyBoardZoom();
}

function updateWishPosition(id, x, y) {
  const list = loadWishes();
  const wish = list.find((w) => w.id === id);
  if (!wish) return;
  wish.x = x;
  wish.y = y;
  saveWishes(list);
}

function makeDraggable(card, wish) {
  card.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    const pointerId = e.pointerId;
    card.setPointerCapture(pointerId);
    const startX = e.clientX;
    const startY = e.clientY;
    const origLeft = parseFloat(card.style.left) || 0;
    const origTop = parseFloat(card.style.top) || 0;
    let moved = false;

    function onMove(ev) {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 4) {
        moved = true;
        card.classList.add("dragging");
      }
      if (moved) {
        const maxLeft = board.clientWidth - card.offsetWidth;
        const newLeft = Math.max(0, Math.min(origLeft + dx / boardZoom, Math.max(0, maxLeft)));
        const newTop = Math.max(0, origTop + dy / boardZoom);
        card.style.left = `${newLeft}px`;
        card.style.top = `${newTop}px`;
      }
    }

    function onUp() {
      card.releasePointerCapture(pointerId);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.classList.remove("dragging");
      if (moved) {
        const x = parseFloat(card.style.left);
        const y = parseFloat(card.style.top);
        updateWishPosition(wish.id, x, y);
        board.style.minHeight = `${Math.max(480, y + CARD_HEIGHT + 20)}px`;
      } else {
        showWishModal(wish.id);
      }
    }

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
  });
}

window.addEventListener("resize", () => {
  if (document.getElementById("tab-sky").classList.contains("active")) renderBoard();
});

// ---------- 月の儀式タブ ----------
const moonCanvas = document.getElementById("moonCanvas");
const moonCtx = moonCanvas.getContext("2d");
const moonPhaseName = document.getElementById("moonPhaseName");
const moonGuide = document.getElementById("moonGuide");
const moonAction = document.getElementById("moonAction");

function renderMoonTab() {
  const moon = getMoonInfo(new Date());
  drawMoonShape(moonCtx, 70, 70, 58, moon.phaseFrac);
  moonPhaseName.textContent = moon.name;
  moonGuide.textContent = moon.guide;

  moonAction.innerHTML = "";

  if (moon.category === "new") {
    const btn = document.createElement("button");
    btn.className = "moon-action-btn";
    btn.innerHTML = `<div class="moon-action-title">新しい願いを書く</div><div>新月のエネルギーを使って、無意識という宇宙に願いを送りましょう。</div>`;
    btn.addEventListener("click", () => switchTab("write"));
    moonAction.appendChild(btn);
  }

  if (moon.category === "full") {
    const sending = loadWishes().filter((w) => w.status === "sending");
    if (sending.length === 0) {
      const note = document.createElement("div");
      note.className = "moon-action-btn";
      note.innerHTML = `<div class="moon-action-title">感謝を捧げる</div><div>今は送信中の願いがありません。これまで叶った願いに、静かに感謝してみましょう。</div>`;
      moonAction.appendChild(note);
    } else {
      sending.forEach((wish) => {
        const btn = document.createElement("button");
        btn.className = "moon-action-btn";
        btn.innerHTML = `<div class="moon-action-title">『${escapeHtml(wish.title)}』は届きましたか？</div><div>叶っていたら、宇宙からの受け取りを記録しましょう。まだなら、そのまま漂わせておきましょう。</div>`;
        btn.addEventListener("click", () => showWishModal(wish.id));
        moonAction.appendChild(btn);
      });
    }
  }

  const signBtn = document.createElement("button");
  signBtn.className = "moon-action-btn";
  signBtn.innerHTML = `<div class="moon-action-title">前兆を記録する</div><div>偶然の一致や虫の知らせに気づいたら、前兆ログに残しておきましょう。</div>`;
  signBtn.addEventListener("click", () => switchTab("signs"));
  moonAction.appendChild(signBtn);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---------- 前兆ログタブ ----------
const signInput = document.getElementById("signInput");
const signWishSelect = document.getElementById("signWishSelect");
const signSubmitBtn = document.getElementById("signSubmitBtn");
const signListEl = document.getElementById("signList");
const signEmptyMsg = document.getElementById("signEmptyMsg");

function populateSignWishSelect() {
  const wishes = loadWishes();
  const current = signWishSelect.value;
  signWishSelect.innerHTML = '<option value="">関連する願い（任意）</option>';
  wishes.forEach((w) => {
    const opt = document.createElement("option");
    opt.value = w.id;
    opt.textContent = w.title;
    signWishSelect.appendChild(opt);
  });
  signWishSelect.value = current;
}

const signPlaceholderDefault = signInput.placeholder;
signSubmitBtn.addEventListener("click", () => {
  const text = signInput.value.trim();
  if (!text) {
    signInput.classList.add("input-error");
    signInput.placeholder = "ここに前兆の内容を書いてから記録してください";
    signInput.focus();
    setTimeout(() => {
      signInput.classList.remove("input-error");
      signInput.placeholder = signPlaceholderDefault;
    }, 1600);
    return;
  }
  try {
    addSign(text, signWishSelect.value || null);
    signInput.value = "";
    signWishSelect.value = "";
    renderSigns();
  } catch {
    // saveSigns already alerted the user; keep their input intact so nothing is lost
  }
});

function renderSigns() {
  populateSignWishSelect();
  const wishes = loadWishes();
  const signs = loadSigns().slice().reverse();
  signListEl.innerHTML = "";
  signEmptyMsg.classList.toggle("show", signs.length === 0);

  signs.forEach((sign) => {
    const wish = wishes.find((w) => w.id === sign.wishId);
    const item = document.createElement("div");
    item.className = "entry-item";
    item.innerHTML = `
      <div class="entry-top">
        <span class="entry-date">${formatDate(sign.createdAt)}</span>
        <button class="delete-sign" style="background:none;border:none;color:var(--dim);font-size:0.72rem;cursor:pointer;">消す</button>
      </div>
      <div class="entry-preview"></div>
      ${wish ? `<div style="margin-top:6px;font-size:0.75rem;color:var(--accent2);">→ ${escapeHtml(wish.title)}</div>` : ""}
    `;
    item.querySelector(".entry-preview").textContent = sign.text;
    item.querySelector(".delete-sign").addEventListener("click", (ev) => {
      ev.stopPropagation();
      deleteSign(sign.id);
      renderSigns();
    });
    signListEl.appendChild(item);
  });
}

// ---------- モーダル ----------
const modal = document.getElementById("modal");
const modalStatus = document.getElementById("modalStatus");
const modalSendImg = document.getElementById("modalSendImg");
const modalStamp = document.getElementById("modalStamp");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalText = document.getElementById("modalText");
const modalSigns = document.getElementById("modalSigns");
const modalToggleStatus = document.getElementById("modalToggleStatus");
const modalDelete = document.getElementById("modalDelete");
const modalClose = document.getElementById("modalClose");

let currentModalWishId = null;

function showWishModal(id, options = {}) {
  const wish = loadWishes().find((w) => w.id === id);
  if (!wish) return;
  currentModalWishId = id;

  modalSendImg.classList.toggle("hidden", !options.justSent);
  modal.classList.toggle("just-sent", !!options.justSent);

  const manifested = wish.status === "manifested";
  modalStamp.classList.toggle("hidden", !manifested || !!options.justSent);
  modalStatus.textContent = manifested ? "叶いました" : "宇宙へ送信中";
  modalStatus.style.color = manifested ? "var(--gold)" : "var(--accent)";
  modalStatus.style.borderColor = manifested ? "var(--gold)" : "var(--accent)";
  modalTitle.textContent = wish.title;

  let dateLine = `${formatDate(wish.createdAt)}（${wish.moonNameAtCreation}に送信）`;
  if (manifested) dateLine += ` ／ ${formatDate(wish.manifestedAt)} に受け取り`;
  modalDate.textContent = dateLine;

  modalText.textContent = wish.text;

  const linkedSigns = loadSigns().filter((s) => s.wishId === wish.id);
  modalSigns.innerHTML = linkedSigns.length
    ? linkedSigns.map((s) => `<div class="sign-line">${formatDate(s.createdAt)}　${escapeHtml(s.text)}</div>`).join("")
    : "";

  modalToggleStatus.textContent = manifested ? "送信中に戻す" : "叶ったことにする";

  modal.classList.remove("hidden");
}

modalToggleStatus.addEventListener("click", () => {
  if (!currentModalWishId) return;
  toggleWishStatus(currentModalWishId);
  showWishModal(currentModalWishId);
  renderBoard();
});

modalDelete.addEventListener("click", () => {
  if (!currentModalWishId) return;
  if (confirm("この願いを消しますか？関連する前兆の記録も消えます。")) {
    deleteWish(currentModalWishId);
    modal.classList.add("hidden");
    renderBoard();
  }
});

modalClose.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// ---------- ホーム画面に追加 ----------
const installBtn = document.getElementById("installBtn");
const installModal = document.getElementById("installModal");
const installSteps = document.getElementById("installSteps");
const installModalClose = document.getElementById("installModalClose");

const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

let deferredInstallPrompt = null;

if (!isStandalone) {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.remove("hidden");
  });

  if (isIos) {
    installBtn.classList.remove("hidden");
  }
}

installBtn.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.classList.add("hidden");
    return;
  }
  if (isIos) {
    installSteps.textContent =
      "1. 画面下（または上）の「共有」ボタン 􀈂 をタップ\n2. 「ホーム画面に追加」を選ぶ\n3. 右上の「追加」をタップ";
  } else {
    installSteps.textContent =
      "お使いのブラウザのメニューから「ホーム画面に追加」または「アプリをインストール」を選んでください。";
  }
  installModal.classList.remove("hidden");
});

installModalClose.addEventListener("click", () => installModal.classList.add("hidden"));
installModal.addEventListener("click", (e) => {
  if (e.target === installModal) installModal.classList.add("hidden");
});

// ---------- 初期化 ----------
populateSignWishSelect();
