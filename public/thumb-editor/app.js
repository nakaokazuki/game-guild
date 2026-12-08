const W = 640;
const H = 360;
const SLASH_SKEW = 78;
const SLASH_WIDTH = 14;

const DEFAULTS = {
  bandHeight: 61,
  bandOpacity: 58,
  fontRatio: 67,
  fontWeight: 600,
  leftZoom: 163,
  rightZoom: 163,
  leftOffsetX: 0,
  leftOffsetY: 0,
  rightOffsetX: 0,
  rightOffsetY: 0,
};

/** @typedef {{id:string,name:string,src:string}} Card */
/** @typedef {{slug:string,name:string,shortName:string,defaultLeft:string,defaultRight:string,pokemon:Card[]}} Deck */

const els = {
  deckSelect: document.getElementById("deckSelect"),
  leftCardSelect: document.getElementById("leftCardSelect"),
  rightCardSelect: document.getElementById("rightCardSelect"),
  titleText: document.getElementById("titleText"),
  bandHeight: document.getElementById("bandHeight"),
  bandOpacity: document.getElementById("bandOpacity"),
  fontRatio: document.getElementById("fontRatio"),
  fontWeight: document.getElementById("fontWeight"),
  leftZoom: document.getElementById("leftZoom"),
  rightZoom: document.getElementById("rightZoom"),
  leftOffsetX: /** @type {HTMLInputElement} */ (document.getElementById("leftOffsetX")),
  leftOffsetY: /** @type {HTMLInputElement} */ (document.getElementById("leftOffsetY")),
  rightOffsetX: /** @type {HTMLInputElement} */ (document.getElementById("rightOffsetX")),
  rightOffsetY: /** @type {HTMLInputElement} */ (document.getElementById("rightOffsetY")),
  bandVal: document.getElementById("bandVal"),
  opacityVal: document.getElementById("opacityVal"),
  fontVal: document.getElementById("fontVal"),
  weightVal: document.getElementById("weightVal"),
  leftZoomVal: document.getElementById("leftZoomVal"),
  rightZoomVal: document.getElementById("rightZoomVal"),
  resetBtn: document.getElementById("resetBtn"),
  downloadBtn: document.getElementById("downloadBtn"),
  preview: /** @type {HTMLCanvasElement} */ (document.getElementById("preview")),
};

const ctx = els.preview.getContext("2d");
/** @type {Deck[]} */
let decks = [];
/** @type {Deck | null} */
let currentDeck = null;
/** @type {HTMLImageElement | null} */
let leftImg = null;
/** @type {HTMLImageElement | null} */
let rightImg = null;
/** @type {string} */
let leftCardId = "";
/** @type {string} */
let rightCardId = "";
/** keep title in sync with deck until the user edits it */
let titleTouched = false;

const pose = {
  leftOffsetX: DEFAULTS.leftOffsetX,
  leftOffsetY: DEFAULTS.leftOffsetY,
  rightOffsetX: DEFAULTS.rightOffsetX,
  rightOffsetY: DEFAULTS.rightOffsetY,
};

let activeSide = "left";
/** @type {{side:"left"|"right", startX:number, startY:number, originX:number, originY:number} | null} */
let drag = null;

function slashAxis() {
  const cx = W / 2;
  return {
    topX: cx + SLASH_SKEW,
    bottomX: cx - SLASH_SKEW,
    half: SLASH_WIDTH / 2,
  };
}

function panelFaceCenter(side) {
  const { topX, bottomX, half } = slashAxis();
  const midY = H * 0.38;
  const t = midY / H;
  const axisX = topX + (bottomX - topX) * t;
  if (side === "left") {
    const edge = axisX - half;
    return { x: edge * 0.5, y: midY };
  }
  const edge = axisX + half;
  return { x: (edge + W) * 0.5, y: midY };
}

function stateFromControls() {
  return {
    title: els.titleText.value.trim(),
    bandHeight: Number(els.bandHeight.value),
    bandOpacity: Number(els.bandOpacity.value) / 100,
    fontRatio: Number(els.fontRatio.value) / 100,
    fontWeight: Number(els.fontWeight.value),
    leftZoom: Number(els.leftZoom.value) / 100,
    rightZoom: Number(els.rightZoom.value) / 100,
  };
}

function updateLabels() {
  els.bandVal.textContent = `${els.bandHeight.value}px`;
  els.opacityVal.textContent = `${els.bandOpacity.value}%`;
  els.fontVal.textContent = `${els.fontRatio.value}%`;
  els.weightVal.textContent = String(els.fontWeight.value);
  els.leftZoomVal.textContent = `${els.leftZoom.value}%`;
  els.rightZoomVal.textContent = `${els.rightZoom.value}%`;
}

function syncOffsetInputs() {
  els.leftOffsetX.value = String(Math.round(pose.leftOffsetX));
  els.leftOffsetY.value = String(Math.round(pose.leftOffsetY));
  els.rightOffsetX.value = String(Math.round(pose.rightOffsetX));
  els.rightOffsetY.value = String(Math.round(pose.rightOffsetY));
}

function readOffsetInput(el, fallback = 0) {
  const n = Number(el.value);
  return Number.isFinite(n) ? n : fallback;
}

function applyOffsetInputs(side) {
  if (side === "left") {
    pose.leftOffsetX = readOffsetInput(els.leftOffsetX, pose.leftOffsetX);
    pose.leftOffsetY = readOffsetInput(els.leftOffsetY, pose.leftOffsetY);
  } else {
    pose.rightOffsetX = readOffsetInput(els.rightOffsetX, pose.rightOffsetX);
    pose.rightOffsetY = readOffsetInput(els.rightOffsetY, pose.rightOffsetY);
  }
  syncOffsetInputs();
  draw();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`画像の読み込みに失敗: ${src}`));
    img.src = src;
  });
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function findDeck(slug) {
  return decks.find((d) => d.slug === slug) ?? null;
}

function findCardInDeck(deck, id) {
  return deck.pokemon.find((c) => c.id === id) ?? null;
}

function syncTitleFromDeck() {
  if (titleTouched || !currentDeck) return;
  els.titleText.value = currentDeck.name;
}

function drawCoverImage(img, center, zoom, offsetX, offsetY, clipPath) {
  if (zoom <= 0) return;
  const size = Math.max(W, H) * zoom;
  const x = center.x - size / 2 + offsetX;
  const y = center.y - size / 2 + offsetY;
  ctx.save();
  ctx.beginPath();
  clipPath();
  ctx.clip();
  ctx.drawImage(img, x, y, size, size);
  ctx.restore();
}

function drawSlash() {
  const { topX, bottomX, half } = slashAxis();
  ctx.beginPath();
  ctx.moveTo(topX - half, 0);
  ctx.lineTo(topX + half, 0);
  ctx.lineTo(bottomX + half, H);
  ctx.lineTo(bottomX - half, H);
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
}

function draw() {
  if (!leftImg || !rightImg) return;
  const s = stateFromControls();
  const { topX, bottomX, half } = slashAxis();
  const leftCenter = panelFaceCenter("left");
  const rightCenter = panelFaceCenter("right");

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0e0e14";
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  drawCoverImage(
    leftImg,
    leftCenter,
    s.leftZoom,
    pose.leftOffsetX,
    pose.leftOffsetY,
    () => {
      ctx.moveTo(0, 0);
      ctx.lineTo(topX - half, 0);
      ctx.lineTo(bottomX - half, H);
      ctx.lineTo(0, H);
      ctx.closePath();
    },
  );

  drawCoverImage(
    rightImg,
    rightCenter,
    s.rightZoom,
    pose.rightOffsetX,
    pose.rightOffsetY,
    () => {
      ctx.moveTo(topX + half, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, H);
      ctx.lineTo(bottomX + half, H);
      ctx.closePath();
    },
  );

  drawSlash();

  const bandTop = H - s.bandHeight;
  ctx.fillStyle = `rgba(0,0,0,${s.bandOpacity})`;
  ctx.fillRect(0, bandTop, W, s.bandHeight);

  const fontSize = Math.max(18, Math.round(s.bandHeight * s.fontRatio));
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${s.fontWeight} ${fontSize}px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`;
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  ctx.fillText(s.title || "デッキ名", W / 2, bandTop + s.bandHeight / 2);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

function applyDefaults() {
  els.bandHeight.value = String(DEFAULTS.bandHeight);
  els.bandOpacity.value = String(DEFAULTS.bandOpacity);
  els.fontRatio.value = String(DEFAULTS.fontRatio);
  els.fontWeight.value = String(DEFAULTS.fontWeight);
  els.leftZoom.value = String(DEFAULTS.leftZoom);
  els.rightZoom.value = String(DEFAULTS.rightZoom);
  pose.leftOffsetX = DEFAULTS.leftOffsetX;
  pose.leftOffsetY = DEFAULTS.leftOffsetY;
  pose.rightOffsetX = DEFAULTS.rightOffsetX;
  pose.rightOffsetY = DEFAULTS.rightOffsetY;
  syncOffsetInputs();
  updateLabels();
}

function fillDeckSelect() {
  els.deckSelect.innerHTML = decks
    .map((d) => `<option value="${d.slug}">${escapeHtml(d.name)}</option>`)
    .join("");
}

function fillCardSelects(deck) {
  const options = deck.pokemon
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
    .join("");
  els.leftCardSelect.innerHTML = options;
  els.rightCardSelect.innerHTML = options;
}

async function setSideCard(side, id, { resetPose = true } = {}) {
  if (!currentDeck) return;
  const card = findCardInDeck(currentDeck, id) ?? currentDeck.pokemon[0];
  if (!card) return;
  const img = await loadImage(card.src);
  if (side === "left") {
    leftCardId = card.id;
    leftImg = img;
    els.leftCardSelect.value = card.id;
    if (resetPose) {
      pose.leftOffsetX = 0;
      pose.leftOffsetY = 0;
    }
  } else {
    rightCardId = card.id;
    rightImg = img;
    els.rightCardSelect.value = card.id;
    if (resetPose) {
      pose.rightOffsetX = 0;
      pose.rightOffsetY = 0;
    }
  }
  syncOffsetInputs();
  draw();
}

async function selectDeck(slug) {
  const deck = findDeck(slug) ?? decks[0];
  if (!deck) return;
  currentDeck = deck;
  els.deckSelect.value = deck.slug;
  titleTouched = false;
  syncTitleFromDeck();
  fillCardSelects(deck);
  applyDefaults();
  await Promise.all([
    setSideCard("left", deck.defaultLeft, { resetPose: true }),
    setSideCard("right", deck.defaultRight, { resetPose: true }),
  ]);
}

function canvasPoint(evt) {
  const rect = els.preview.getBoundingClientRect();
  const clientX = "touches" in evt ? evt.touches[0].clientX : evt.clientX;
  const clientY = "touches" in evt ? evt.touches[0].clientY : evt.clientY;
  return {
    x: ((clientX - rect.left) / rect.width) * W,
    y: ((clientY - rect.top) / rect.height) * H,
  };
}

function sideAtX(x) {
  const { topX, bottomX } = slashAxis();
  const axis = (topX + bottomX) / 2;
  return x < axis ? "left" : "right";
}

function startDrag(evt) {
  if (!leftImg || !rightImg) return;
  evt.preventDefault();
  const p = canvasPoint(evt);
  const side = sideAtX(p.x);
  activeSide = side;
  setTab(side);
  drag = {
    side,
    startX: p.x,
    startY: p.y,
    originX: side === "left" ? pose.leftOffsetX : pose.rightOffsetX,
    originY: side === "left" ? pose.leftOffsetY : pose.rightOffsetY,
  };
}

function moveDrag(evt) {
  if (!drag) return;
  evt.preventDefault();
  const p = canvasPoint(evt);
  const dx = p.x - drag.startX;
  const dy = p.y - drag.startY;
  if (drag.side === "left") {
    pose.leftOffsetX = drag.originX + dx;
    pose.leftOffsetY = drag.originY + dy;
  } else {
    pose.rightOffsetX = drag.originX + dx;
    pose.rightOffsetY = drag.originY + dy;
  }
  syncOffsetInputs();
  draw();
}

function endDrag() {
  drag = null;
}

function setTab(side) {
  activeSide = side;
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-side") === side);
  });
  document.querySelectorAll(".controls[data-panel]").forEach((panel) => {
    panel.classList.toggle(
      "is-hidden",
      panel.getAttribute("data-panel") !== side,
    );
  });
}

function downloadPng() {
  const slug = currentDeck?.slug ?? "deck";
  const a = document.createElement("a");
  a.href = els.preview.toDataURL("image/png");
  a.download = `${slug}-thumb.png`;
  a.click();
}

function bind() {
  for (const el of [
    els.bandHeight,
    els.bandOpacity,
    els.fontRatio,
    els.fontWeight,
    els.leftZoom,
    els.rightZoom,
  ]) {
    el.addEventListener("input", () => {
      updateLabels();
      draw();
    });
  }

  els.titleText.addEventListener("input", () => {
    titleTouched = true;
    draw();
  });

  els.deckSelect.addEventListener("change", () => {
    void selectDeck(els.deckSelect.value);
  });
  els.leftCardSelect.addEventListener("change", () => {
    void setSideCard("left", els.leftCardSelect.value);
  });
  els.rightCardSelect.addEventListener("change", () => {
    void setSideCard("right", els.rightCardSelect.value);
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTab(btn.getAttribute("data-side") || "left");
    });
  });

  for (const el of [
    els.leftOffsetX,
    els.leftOffsetY,
    els.rightOffsetX,
    els.rightOffsetY,
  ]) {
    el.addEventListener("input", () => {
      const side = el.id.startsWith("left") ? "left" : "right";
      applyOffsetInputs(side);
    });
    el.addEventListener("change", () => {
      const side = el.id.startsWith("left") ? "left" : "right";
      applyOffsetInputs(side);
    });
  }

  document.querySelectorAll("[data-nudge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const raw = btn.getAttribute("data-nudge") || "left:0,0";
      const [side, xy] = raw.split(":");
      const [dx, dy] = xy.split(",").map(Number);
      if (side === "left") {
        pose.leftOffsetX += dx;
        pose.leftOffsetY += dy;
      } else {
        pose.rightOffsetX += dx;
        pose.rightOffsetY += dy;
      }
      syncOffsetInputs();
      draw();
    });
  });

  els.resetBtn.addEventListener("click", () => {
    if (!currentDeck) return;
    titleTouched = false;
    syncTitleFromDeck();
    applyDefaults();
    void Promise.all([
      setSideCard("left", currentDeck.defaultLeft, { resetPose: true }),
      setSideCard("right", currentDeck.defaultRight, { resetPose: true }),
    ]);
  });
  els.downloadBtn.addEventListener("click", downloadPng);

  els.preview.addEventListener("pointerdown", startDrag);
  window.addEventListener("pointermove", moveDrag);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
}

async function main() {
  const res = await fetch("./decks.json");
  decks = await res.json();
  if (!decks.length) throw new Error("デッキ一覧が空です");
  fillDeckSelect();
  applyDefaults();
  setTab("left");
  bind();
  await selectDeck(decks[0].slug);
}

main().catch((err) => {
  console.error(err);
  alert(err instanceof Error ? err.message : String(err));
});
