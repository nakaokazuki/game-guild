const W = 640;
const H = 360;

const DEFAULTS = {
  bandHeight: 61,
  bandOpacity: 58,
  fontRatio: 67,
  fontWeight: 600,
};

const els = {
  deckSelect: document.getElementById("deckSelect"),
  titleText: document.getElementById("titleText"),
  bandHeight: document.getElementById("bandHeight"),
  bandOpacity: document.getElementById("bandOpacity"),
  fontRatio: document.getElementById("fontRatio"),
  fontWeight: document.getElementById("fontWeight"),
  bandVal: document.getElementById("bandVal"),
  opacityVal: document.getElementById("opacityVal"),
  fontVal: document.getElementById("fontVal"),
  weightVal: document.getElementById("weightVal"),
  resetBtn: document.getElementById("resetBtn"),
  downloadBtn: document.getElementById("downloadBtn"),
  preview: document.getElementById("preview"),
};

const ctx = els.preview.getContext("2d");
/** @type {{slug:string,name:string,shortName:string,image:string}[]} */
let decks = [];
/** @type {HTMLImageElement | null} */
let currentImage = null;

function stateFromControls() {
  return {
    title: els.titleText.value.trim(),
    bandHeight: Number(els.bandHeight.value),
    bandOpacity: Number(els.bandOpacity.value) / 100,
    fontRatio: Number(els.fontRatio.value) / 100,
    fontWeight: Number(els.fontWeight.value),
  };
}

function updateLabels() {
  els.bandVal.textContent = `${els.bandHeight.value}px`;
  els.opacityVal.textContent = `${els.bandOpacity.value}%`;
  els.fontVal.textContent = `${els.fontRatio.value}%`;
  els.weightVal.textContent = String(els.fontWeight.value);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`画像の読み込みに失敗: ${src}`));
    img.src = src;
  });
}

function draw() {
  if (!currentImage) return;
  const s = stateFromControls();
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(currentImage, 0, 0, W, H);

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

async function selectDeck(slug) {
  const deck = decks.find((d) => d.slug === slug) ?? decks[0];
  if (!deck) return;
  els.deckSelect.value = deck.slug;
  els.titleText.value = deck.name;
  currentImage = await loadImage(deck.image);
  draw();
}

function applyDefaults() {
  els.bandHeight.value = String(DEFAULTS.bandHeight);
  els.bandOpacity.value = String(DEFAULTS.bandOpacity);
  els.fontRatio.value = String(DEFAULTS.fontRatio);
  els.fontWeight.value = String(DEFAULTS.fontWeight);
  updateLabels();
}

function downloadPng() {
  const deck = decks.find((d) => d.slug === els.deckSelect.value);
  const slug = deck?.slug ?? "deck";
  const a = document.createElement("a");
  a.href = els.preview.toDataURL("image/png");
  a.download = `${slug}-thumb.png`;
  a.click();
}

function bind() {
  for (const el of [
    els.titleText,
    els.bandHeight,
    els.bandOpacity,
    els.fontRatio,
    els.fontWeight,
  ]) {
    el.addEventListener("input", () => {
      updateLabels();
      draw();
    });
  }
  els.deckSelect.addEventListener("change", () => {
    void selectDeck(els.deckSelect.value);
  });
  els.resetBtn.addEventListener("click", () => {
    const deck = decks.find((d) => d.slug === els.deckSelect.value);
    if (deck) els.titleText.value = deck.name;
    applyDefaults();
    draw();
  });
  els.downloadBtn.addEventListener("click", downloadPng);
}

async function main() {
  const res = await fetch("./decks.json");
  decks = await res.json();
  els.deckSelect.innerHTML = decks
    .map((d) => `<option value="${d.slug}">${d.name}</option>`)
    .join("");
  applyDefaults();
  bind();
  await selectDeck(decks[0]?.slug);
}

main().catch((err) => {
  console.error(err);
  alert(err instanceof Error ? err.message : String(err));
});
