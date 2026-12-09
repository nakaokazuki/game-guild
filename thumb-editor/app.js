const W = 640;
const H = 360;
const SLASH_SKEW = 78;
const SLASH_WIDTH = 14;

const DEFAULTS = {
  bandHeight: 56,
  bandOpacity: 92,
  fontRatio: 62,
  fontWeight: 700,
  leftZoom: 163,
  rightZoom: 163,
  leftOffsetX: 0,
  leftOffsetY: 0,
  rightOffsetX: 0,
  rightOffsetY: 0,
};

/** タイトル背景（オレンジ角丸） */
const TITLE_BADGE = {
  fill: "#FF8A00",
  text: "#ffffff",
  padXRatio: 0.72,
  padYRatio: 0.38,
  radiusRatio: 0.42,
  bottomMargin: 18,
};

const GUIDE_DEFAULTS = {
  line1Text: "βテスト攻略",
  line1Size: 72,
  line1X: 0,
  line1Y: 0,
  line2Text: "日程・ランキング・デッキ・参加条件",
  line2Size: 26,
  line2X: 0,
  line2Y: 0,
};

const GUIDE_BASE = {
  line1X: W / 2,
  line1Y: 145,
  line2X: W / 2,
  line2Y: 255,
};

/** @typedef {{id:string,name:string,src:string}} Card */
/** @typedef {{slug:string,name:string,shortName:string,defaultLeft:string,defaultRight:string,pokemon:Card[]}} Deck */
/** @typedef {"deck"|"guide"} TemplateId */
/** @typedef {"split"|"single"} DeckLayout */

const els = {
  deckSelect: document.getElementById("deckSelect"),
  leftCardSelect: document.getElementById("leftCardSelect"),
  rightCardSelect: document.getElementById("rightCardSelect"),
  cardPickerTitle: document.getElementById("cardPickerTitle"),
  leftCardLabel: document.getElementById("leftCardLabel"),
  rightCardLabel: document.getElementById("rightCardLabel"),
  leftSideTab: document.getElementById("leftSideTab"),
  leftZoomLabel: document.getElementById("leftZoomLabel"),
  deckSideTabs: document.getElementById("deckSideTabs"),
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
  guideLine1Text: /** @type {HTMLInputElement} */ (document.getElementById("guideLine1Text")),
  guideLine1Size: /** @type {HTMLInputElement} */ (document.getElementById("guideLine1Size")),
  guideLine1SizeVal: document.getElementById("guideLine1SizeVal"),
  guideLine1X: /** @type {HTMLInputElement} */ (document.getElementById("guideLine1X")),
  guideLine1Y: /** @type {HTMLInputElement} */ (document.getElementById("guideLine1Y")),
  guideLine2Text: /** @type {HTMLInputElement} */ (document.getElementById("guideLine2Text")),
  guideLine2Size: /** @type {HTMLInputElement} */ (document.getElementById("guideLine2Size")),
  guideLine2SizeVal: document.getElementById("guideLine2SizeVal"),
  guideLine2X: /** @type {HTMLInputElement} */ (document.getElementById("guideLine2X")),
  guideLine2Y: /** @type {HTMLInputElement} */ (document.getElementById("guideLine2Y")),
  dragHint: document.getElementById("dragHint"),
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
/** @type {HTMLImageElement | null} */
let guideBgImg = null;
/** @type {HTMLImageElement | null} */
let deckFrameImg = null;
/** @type {string} */
let leftCardId = "";
/** @type {string} */
let rightCardId = "";
/** keep title in sync with deck until the user edits it */
let titleTouched = false;
/** @type {TemplateId} */
let template = "deck";
/** @type {DeckLayout} */
let deckLayout = "split";

const pose = {
  leftOffsetX: DEFAULTS.leftOffsetX,
  leftOffsetY: DEFAULTS.leftOffsetY,
  rightOffsetX: DEFAULTS.rightOffsetX,
  rightOffsetY: DEFAULTS.rightOffsetY,
};

const guidePose = {
  line1X: GUIDE_DEFAULTS.line1X,
  line1Y: GUIDE_DEFAULTS.line1Y,
  line2X: GUIDE_DEFAULTS.line2X,
  line2Y: GUIDE_DEFAULTS.line2Y,
};

let activeSide = "left";
let activeGuideLine = 1;
/** @type {{kind:"deck", side:"left"|"right", startX:number, startY:number, originX:number, originY:number} | {kind:"guide", line:1|2, startX:number, startY:number, originX:number, originY:number} | null} */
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

function guideStateFromControls() {
  return {
    line1Text: els.guideLine1Text.value.trim() || GUIDE_DEFAULTS.line1Text,
    line1Size: Number(els.guideLine1Size.value),
    line2Text: els.guideLine2Text.value.trim() || GUIDE_DEFAULTS.line2Text,
    line2Size: Number(els.guideLine2Size.value),
  };
}

function updateLabels() {
  els.bandVal.textContent = `${els.bandHeight.value}px`;
  els.opacityVal.textContent = `${els.bandOpacity.value}%`;
  els.fontVal.textContent = `${els.fontRatio.value}%`;
  els.weightVal.textContent = String(els.fontWeight.value);
  els.leftZoomVal.textContent = `${els.leftZoom.value}%`;
  els.rightZoomVal.textContent = `${els.rightZoom.value}%`;
  els.guideLine1SizeVal.textContent = `${els.guideLine1Size.value}px`;
  els.guideLine2SizeVal.textContent = `${els.guideLine2Size.value}px`;
}

function syncOffsetInputs() {
  els.leftOffsetX.value = String(Math.round(pose.leftOffsetX));
  els.leftOffsetY.value = String(Math.round(pose.leftOffsetY));
  els.rightOffsetX.value = String(Math.round(pose.rightOffsetX));
  els.rightOffsetY.value = String(Math.round(pose.rightOffsetY));
}

function syncGuideOffsetInputs() {
  els.guideLine1X.value = String(Math.round(guidePose.line1X));
  els.guideLine1Y.value = String(Math.round(guidePose.line1Y));
  els.guideLine2X.value = String(Math.round(guidePose.line2X));
  els.guideLine2Y.value = String(Math.round(guidePose.line2Y));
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

function applyGuideOffsetInputs(line) {
  if (line === 1) {
    guidePose.line1X = readOffsetInput(els.guideLine1X, guidePose.line1X);
    guidePose.line1Y = readOffsetInput(els.guideLine1Y, guidePose.line1Y);
  } else {
    guidePose.line2X = readOffsetInput(els.guideLine2X, guidePose.line2X);
    guidePose.line2Y = readOffsetInput(els.guideLine2Y, guidePose.line2Y);
  }
  syncGuideOffsetInputs();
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

function drawOutlinedText(text, x, y, fontSize, fill, strokeWidth) {
  ctx.font = `900 ${fontSize}px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.miterLimit = 2;
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = Math.max(2, fontSize * 0.04);
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = Math.max(2, fontSize * 0.04);
  ctx.lineWidth = strokeWidth;
  ctx.strokeStyle = "#05050a";
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

function drawTaperLine(x0, y0, x1, y1, width) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const half = width / 2;
  ctx.beginPath();
  ctx.moveTo(x0 + nx * half, y0 + ny * half);
  ctx.lineTo(x0 - nx * half, y0 - ny * half);
  ctx.lineTo(x1, y1);
  ctx.closePath();
  ctx.fill();
}

function drawSpeedLines(centerX, centerY, textWidth, fontSize) {
  const gap = Math.max(12, fontSize * 0.45);
  const leftEdge = centerX - textWidth / 2 - gap;
  const rightEdge = centerX + textWidth / 2 + gap;
  const lengths = [fontSize * 1.55, fontSize * 1.05, fontSize * 0.7];
  const spreads = [-fontSize * 0.42, 0, fontSize * 0.42];
  const widths = [fontSize * 0.16, fontSize * 0.13, fontSize * 0.1];
  ctx.fillStyle = "#FFE44A";
  for (let i = 0; i < 3; i++) {
    const y = centerY + spreads[i];
    const len = lengths[i];
    const w = Math.max(2.5, widths[i]);
    drawTaperLine(leftEdge, y, leftEdge - len, y, w);
    drawTaperLine(rightEdge, y, rightEdge + len, y, w);
  }
}

function drawTitleBand(s) {
  const title = s.title || "デッキ名";
  const fontSize = Math.max(18, Math.round(s.bandHeight * s.fontRatio));
  ctx.font = `${s.fontWeight} ${fontSize}px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const textW = ctx.measureText(title).width;
  const padX = Math.max(16, fontSize * TITLE_BADGE.padXRatio);
  const padY = Math.max(8, fontSize * TITLE_BADGE.padYRatio);
  const boxW = Math.min(W - 24, textW + padX * 2);
  const boxH = Math.max(s.bandHeight * 0.9, fontSize + padY * 2);
  const boxX = (W - boxW) / 2;
  const boxY = H - TITLE_BADGE.bottomMargin - boxH;
  const radius = Math.min(boxH * TITLE_BADGE.radiusRatio, boxW / 2);

  ctx.save();
  ctx.fillStyle = TITLE_BADGE.fill;
  ctx.globalAlpha = Math.max(0.2, Math.min(1, s.bandOpacity));
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, radius);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = TITLE_BADGE.text;
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  ctx.fillText(title, W / 2, boxY + boxH / 2);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.restore();
}

function drawDeckFrame() {
  if (!deckFrameImg) return;
  ctx.drawImage(deckFrameImg, 0, 0, W, H);
}

function drawDeckSingle(s) {
  if (!leftImg) return;
  drawCoverImage(
    leftImg,
    { x: W / 2, y: H * 0.38 },
    s.leftZoom,
    pose.leftOffsetX,
    pose.leftOffsetY,
    () => {
      ctx.rect(0, 0, W, H);
    },
  );
  drawDeckFrame();
  drawTitleBand(s);
}

function drawDeckSplit(s) {
  if (!leftImg || !rightImg) return;
  const { topX, bottomX, half } = slashAxis();
  const leftCenter = panelFaceCenter("left");
  const rightCenter = panelFaceCenter("right");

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
  drawDeckFrame();
  drawTitleBand(s);
}

function drawDeck() {
  const s = stateFromControls();

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0e0e14";
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (deckLayout === "single") {
    drawDeckSingle(s);
    return;
  }
  drawDeckSplit(s);
}

function drawGuide() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0b0a18";
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (guideBgImg) {
    ctx.drawImage(guideBgImg, 0, 0, W, H);
  }

  const g = guideStateFromControls();
  const x1 = GUIDE_BASE.line1X + guidePose.line1X;
  const y1 = GUIDE_BASE.line1Y + guidePose.line1Y;
  const x2 = GUIDE_BASE.line2X + guidePose.line2X;
  const y2 = GUIDE_BASE.line2Y + guidePose.line2Y;

  drawOutlinedText(
    g.line1Text,
    x1,
    y1,
    g.line1Size,
    "#FFE44A",
    Math.max(6, Math.round(g.line1Size * 0.14)),
  );

  ctx.font = `800 ${g.line2Size}px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`;
  const metrics = ctx.measureText(g.line2Text);
  drawSpeedLines(x2, y2, metrics.width, g.line2Size);
  drawOutlinedText(
    g.line2Text,
    x2,
    y2,
    g.line2Size,
    "#ffffff",
    Math.max(3, Math.round(g.line2Size * 0.12)),
  );
}

function draw() {
  if (template === "guide") {
    drawGuide();
    return;
  }
  drawDeck();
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

function applyGuideDefaults() {
  els.guideLine1Text.value = GUIDE_DEFAULTS.line1Text;
  els.guideLine1Size.value = String(GUIDE_DEFAULTS.line1Size);
  els.guideLine2Text.value = GUIDE_DEFAULTS.line2Text;
  els.guideLine2Size.value = String(GUIDE_DEFAULTS.line2Size);
  guidePose.line1X = GUIDE_DEFAULTS.line1X;
  guidePose.line1Y = GUIDE_DEFAULTS.line1Y;
  guidePose.line2X = GUIDE_DEFAULTS.line2X;
  guidePose.line2Y = GUIDE_DEFAULTS.line2Y;
  syncGuideOffsetInputs();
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

function guideLineAtY(y) {
  const y1 = GUIDE_BASE.line1Y + guidePose.line1Y;
  const y2 = GUIDE_BASE.line2Y + guidePose.line2Y;
  return Math.abs(y - y1) <= Math.abs(y - y2) ? 1 : 2;
}

function startDrag(evt) {
  evt.preventDefault();
  const p = canvasPoint(evt);
  if (template === "guide") {
    const line = /** @type {1|2} */ (guideLineAtY(p.y));
    activeGuideLine = line;
    setGuideLineTab(line);
    drag = {
      kind: "guide",
      line,
      startX: p.x,
      startY: p.y,
      originX: line === 1 ? guidePose.line1X : guidePose.line2X,
      originY: line === 1 ? guidePose.line1Y : guidePose.line2Y,
    };
    return;
  }
  if (deckLayout === "single") {
    if (!leftImg) return;
    activeSide = "left";
    setTab("left");
    drag = {
      kind: "deck",
      side: "left",
      startX: p.x,
      startY: p.y,
      originX: pose.leftOffsetX,
      originY: pose.leftOffsetY,
    };
    return;
  }
  if (!leftImg || !rightImg) return;
  const side = sideAtX(p.x);
  activeSide = side;
  setTab(side);
  drag = {
    kind: "deck",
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
  if (drag.kind === "guide") {
    if (drag.line === 1) {
      guidePose.line1X = drag.originX + dx;
      guidePose.line1Y = drag.originY + dy;
    } else {
      guidePose.line2X = drag.originX + dx;
      guidePose.line2Y = drag.originY + dy;
    }
    syncGuideOffsetInputs();
    draw();
    return;
  }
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
  const nextSide =
    deckLayout === "single" && side === "right" ? "left" : side;
  activeSide = nextSide;
  document.querySelectorAll(".mode-deck .tab").forEach((btn) => {
    btn.classList.toggle(
      "is-active",
      btn.getAttribute("data-side") === nextSide,
    );
  });
  document.querySelectorAll(".mode-deck.controls[data-panel]").forEach((panel) => {
    panel.classList.toggle(
      "is-hidden",
      panel.getAttribute("data-panel") !== nextSide,
    );
  });
}

function setDeckLayout(next) {
  deckLayout = next;
  document.querySelectorAll(".layout-tab").forEach((btn) => {
    const active = btn.getAttribute("data-deck-layout") === next;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".deck-split-only").forEach((el) => {
    el.classList.toggle("is-hidden", next === "single");
  });
  els.deckSideTabs?.classList.toggle("is-single", next === "single");
  if (els.cardPickerTitle) {
    els.cardPickerTitle.textContent =
      next === "single" ? "カード" : "左右のカード";
  }
  if (els.leftCardLabel) {
    els.leftCardLabel.textContent =
      next === "single"
        ? "カード（デッキ内ポケモン）"
        : "左カード（デッキ内ポケモン）";
  }
  if (els.leftSideTab) {
    els.leftSideTab.textContent = next === "single" ? "カード" : "左カード";
  }
  if (els.leftZoomLabel) {
    els.leftZoomLabel.textContent = next === "single" ? "ズーム" : "左ズーム";
  }
  if (template === "deck") {
    els.dragHint.textContent =
      next === "single"
        ? "ドラッグで位置調整"
        : "左半分 / 右半分をドラッグで位置調整";
    setTab(next === "single" ? "left" : activeSide);
  }
  draw();
}

function setGuideLineTab(line) {
  activeGuideLine = line;
  document.querySelectorAll(".mode-guide .tab").forEach((btn) => {
    btn.classList.toggle(
      "is-active",
      Number(btn.getAttribute("data-guide-line")) === line,
    );
  });
  document.querySelectorAll(".mode-guide.controls[data-guide-panel]").forEach((panel) => {
    panel.classList.toggle(
      "is-hidden",
      Number(panel.getAttribute("data-guide-panel")) !== line,
    );
  });
}

function setTemplate(next) {
  template = next;
  document.querySelectorAll(".template-tab").forEach((btn) => {
    const active = btn.getAttribute("data-template") === next;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".mode-deck").forEach((el) => {
    el.classList.toggle("is-hidden", next !== "deck");
  });
  document.querySelectorAll(".mode-guide").forEach((el) => {
    el.classList.toggle("is-hidden", next !== "guide");
  });
  if (next === "deck") {
    setDeckLayout(deckLayout);
  } else {
    els.dragHint.textContent = "文字をドラッグ、または数値で位置調整";
    setGuideLineTab(activeGuideLine);
    draw();
  }
}

function isLikelyMobile() {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

function canvasToPngBlob() {
  return new Promise((resolve, reject) => {
    els.preview.toBlob((blob) => {
      if (!blob) {
        reject(new Error("画像の生成に失敗しました"));
        return;
      }
      resolve(blob);
    }, "image/png");
  });
}

function triggerFileDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Open PNG so the user can long-press → 写真に追加 on iOS/Android. */
function openPngForPhotoSave(blob) {
  const url = URL.createObjectURL(blob);
  const opened = window.open(url, "_blank");
  if (!opened) {
    // Popup blocked: same-tab navigation still allows Save Image
    location.assign(url);
  } else {
    setTimeout(() => URL.revokeObjectURL(url), 120_000);
  }
}

async function downloadPng() {
  const slug =
    template === "guide"
      ? "guide-article"
      : (currentDeck?.slug ?? "deck");
  const filename = `${slug}-thumb.png`;
  const blob = await canvasToPngBlob();
  const file = new File([blob], filename, { type: "image/png" });

  // Share sheet → 「画像を保存」 / 「写真に追加」 goes to the camera roll
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: filename,
      });
      return;
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
    }
  }

  if (isLikelyMobile()) {
    openPngForPhotoSave(blob);
    return;
  }

  triggerFileDownload(blob, filename);
}

function bind() {
  for (const el of [
    els.bandHeight,
    els.bandOpacity,
    els.fontRatio,
    els.fontWeight,
    els.leftZoom,
    els.rightZoom,
    els.guideLine1Size,
    els.guideLine2Size,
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
  els.guideLine1Text.addEventListener("input", draw);
  els.guideLine2Text.addEventListener("input", draw);

  els.deckSelect.addEventListener("change", () => {
    void selectDeck(els.deckSelect.value);
  });
  els.leftCardSelect.addEventListener("change", () => {
    void setSideCard("left", els.leftCardSelect.value);
  });
  els.rightCardSelect.addEventListener("change", () => {
    void setSideCard("right", els.rightCardSelect.value);
  });

  document.querySelectorAll(".template-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-template") === "guide" ? "guide" : "deck";
      setTemplate(next);
    });
  });

  document.querySelectorAll(".layout-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next =
        btn.getAttribute("data-deck-layout") === "single" ? "single" : "split";
      setDeckLayout(next);
    });
  });

  document.querySelectorAll(".mode-deck .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTab(btn.getAttribute("data-side") || "left");
    });
  });

  document.querySelectorAll(".mode-guide .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      setGuideLineTab(Number(btn.getAttribute("data-guide-line")) === 2 ? 2 : 1);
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

  for (const el of [
    els.guideLine1X,
    els.guideLine1Y,
    els.guideLine2X,
    els.guideLine2Y,
  ]) {
    el.addEventListener("input", () => {
      const line = el.id.includes("Line1") ? 1 : 2;
      applyGuideOffsetInputs(line);
    });
    el.addEventListener("change", () => {
      const line = el.id.includes("Line1") ? 1 : 2;
      applyGuideOffsetInputs(line);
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

  document.querySelectorAll("[data-guide-nudge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const raw = btn.getAttribute("data-guide-nudge") || "1:0,0";
      const [lineRaw, xy] = raw.split(":");
      const line = Number(lineRaw) === 2 ? 2 : 1;
      const [dx, dy] = xy.split(",").map(Number);
      if (line === 1) {
        guidePose.line1X += dx;
        guidePose.line1Y += dy;
      } else {
        guidePose.line2X += dx;
        guidePose.line2Y += dy;
      }
      syncGuideOffsetInputs();
      draw();
    });
  });

  els.resetBtn.addEventListener("click", () => {
    if (template === "guide") {
      applyGuideDefaults();
      draw();
      return;
    }
    if (!currentDeck) return;
    titleTouched = false;
    syncTitleFromDeck();
    applyDefaults();
    void Promise.all([
      setSideCard("left", currentDeck.defaultLeft, { resetPose: true }),
      setSideCard("right", currentDeck.defaultRight, { resetPose: true }),
    ]);
  });
  els.downloadBtn.addEventListener("click", () => {
    void downloadPng().catch((err) => {
      console.error(err);
      alert(err instanceof Error ? err.message : String(err));
    });
  });

  els.preview.addEventListener("pointerdown", startDrag);
  window.addEventListener("pointermove", moveDrag);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
}

async function main() {
  const [deckRes, bg, frame] = await Promise.all([
    fetch("./decks.json"),
    loadImage("./assets/guide-bg.webp").catch(() => null),
    loadImage("./assets/deck-frame.png").catch(() => null),
  ]);
  guideBgImg = bg;
  deckFrameImg = frame;
  decks = await deckRes.json();
  if (!decks.length) throw new Error("デッキ一覧が空です");
  fillDeckSelect();
  applyDefaults();
  applyGuideDefaults();
  setTemplate("deck");
  bind();
  await selectDeck(decks[0].slug);
}

main().catch((err) => {
  console.error(err);
  alert(err instanceof Error ? err.message : String(err));
});
