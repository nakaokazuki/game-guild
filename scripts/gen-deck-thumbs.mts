/**
 * デッキキーカード2枚の顔アップを「／」で斜め分割したサムネを生成する。
 * Usage: npx tsx scripts/gen-deck-thumbs.mts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { gameGuildDecks } from "../src/data/gameGuildDecks";
import { getCardImage } from "../src/data/cardImages";

const require = createRequire(import.meta.url);
const sharpMod = require("sharp");
const sharp = (sharpMod.default ?? sharpMod) as typeof import("sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const OUT_DIR = path.join(root, "public/images/decks");
const FONT_FILE = path.join(
  __dirname,
  "assets/fonts/NotoSansJP-Variable.ttf",
);
const W = 640;
const H = 360;
/** デッキ名帯の高さ（以前92の約2/3） */
const TITLE_BAND = 61;
/** 読みやすい日本語ゴシック（同梱 Noto Sans JP） */
const FONT_FAMILY = "Noto Sans JP";
/** 白い／の太さ */
const SLASH_WIDTH = 14;
/** 「／」の傾き（上端・下端の中心からのオフセット） */
const SLASH_SKEW = 78;

/** sharp/librsvg が解決できるよう同梱フォントをユーザーフォントに登録 */
function ensureTitleFont() {
  if (!fs.existsSync(FONT_FILE)) {
    throw new Error(`Title font missing: ${FONT_FILE}`);
  }
  const destDir = path.join(
    process.env.HOME ?? "/tmp",
    ".local/share/fonts",
  );
  const dest = path.join(destDir, "NotoSansJP-Variable.ttf");
  fs.mkdirSync(destDir, { recursive: true });
  if (!fs.existsSync(dest) || fs.statSync(dest).size !== fs.statSync(FONT_FILE).size) {
    fs.copyFileSync(FONT_FILE, dest);
  }
}

const NON_POKEMON =
  /博士|ハルカ|アカギ|リーリエ|レッドカード|レッド|ナツメ|ルチア|グズマ|ヒカリ|コルニ|ミクリ|シルバー|イツキ|マーズ|モノマネ|ジャグラー|グリーンの|カンナ$|ポケモンセンター|ふしぎなアメ|モンスターボール|当たりつき|大きなマント|ゴツゴツ|スピーダー|フィールド|むしよけ|トレーニング|いにしえ|あまく|にじいろ|ふしぎな広場|ハイキング|でんきだま|しんかの|いんちき|まもりの|リーフマント|フレイム|エレキ|小さなふうせん/;

type Point = { x: number; y: number };

function isPokemon(name: string) {
  return !NON_POKEMON.test(name);
}

function cardRank(name: string) {
  let score = 0;
  if (/メガ/.test(name)) score += 30;
  if (/ex$/i.test(name) || /ex\b/i.test(name)) score += 20;
  if (/V$|VMAX|VSTAR/.test(name)) score += 10;
  return score;
}

function resolveCardFile(name: string, deckSlug?: string): string | undefined {
  const rel = getCardImage(name, deckSlug);
  if (!rel) return undefined;
  return path.join(root, "public", rel.replace(/^\//, ""));
}

function pickTwoCards(deck: (typeof gameGuildDecks)[number]): [string, string] {
  const fromRoles = deck.keyRoles
    .map((k) => k.name)
    .filter((n) => resolveCardFile(n, deck.slug) && isPokemon(n));
  const fromRecipe = deck.recipe
    .map((c) => c.name)
    .filter((n) => resolveCardFile(n, deck.slug) && isPokemon(n));
  const left = fromRoles[0] ?? fromRecipe[0];
  if (!left) throw new Error(`No pokemon cards for ${deck.slug}`);

  const seen = new Set<string>([left]);
  const rest: string[] = [];
  for (const n of [...fromRoles.slice(1), ...fromRecipe]) {
    if (seen.has(n)) continue;
    seen.add(n);
    rest.push(n);
  }
  if (rest.length === 0) return [left, left];

  // 右は「次のキー役割」を優先。同列なら ex/メガを優先
  const right = [...rest].sort((a, b) => {
    const ai = fromRoles.indexOf(a);
    const bi = fromRoles.indexOf(b);
    const aKey = ai >= 0 ? ai : 100;
    const bKey = bi >= 0 ? bi : 100;
    if (aKey !== bKey) return aKey - bKey;
    return cardRank(b) - cardRank(a);
  })[0];
  return [left, right];
}

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function slashAxis() {
  const cx = W / 2;
  return {
    topX: cx + SLASH_SKEW,
    bottomX: cx - SLASH_SKEW,
    half: SLASH_WIDTH / 2,
  };
}

function panelPolygons() {
  const { topX, bottomX, half } = slashAxis();
  const left: Point[] = [
    { x: 0, y: 0 },
    { x: topX - half, y: 0 },
    { x: bottomX - half, y: H },
    { x: 0, y: H },
  ];
  const right: Point[] = [
    { x: topX + half, y: 0 },
    { x: W, y: 0 },
    { x: W, y: H },
    { x: bottomX + half, y: H },
  ];
  return { left, right, topX, bottomX, half };
}

/** 各ハーフの視覚的中心（タイトル帯を避けて上寄り） */
function panelFaceCenter(side: "left" | "right"): Point {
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

function pointsAttr(points: Point[]) {
  return points.map((p) => `${p.x},${p.y}`).join(" ");
}

/** 白=残す / 透明=切る（dest-in 用） */
function maskSvg(points: Point[]) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <polygon points="${pointsAttr(points)}" fill="#ffffff"/>
</svg>`);
}

function slashOverlaySvg(topX: number, bottomX: number, half: number) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#000000" flood-opacity="0.5"/>
    </filter>
  </defs>
  <polygon
    points="${topX - half},0 ${topX + half},0 ${bottomX + half},${H} ${bottomX - half},${H}"
    fill="#ffffff"
    filter="url(#soft)"
  />
</svg>`);
}

function titleOverlaySvg(deckName: string) {
  const label = escapeXml(deckName);
  // 黒帯高さの約2/3。長い名前だけわずかに縮小
  const baseSize = Math.round(TITLE_BAND * (2 / 3));
  const fontSize =
    deckName.length >= 16 ? baseSize - 4 : deckName.length >= 13 ? baseSize - 2 : baseSize;
  const bandTop = H - TITLE_BAND;
  const textY = bandTop + TITLE_BAND / 2;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>
  <rect
    x="0"
    y="${bandTop}"
    width="${W}"
    height="${TITLE_BAND}"
    fill="#000000"
    fill-opacity="0.58"
  />
  <text
    x="${W / 2}"
    y="${textY}"
    text-anchor="middle"
    dominant-baseline="central"
    fill="#ffffff"
    font-family="${FONT_FAMILY}, WenQuanYi Micro Hei, sans-serif"
    font-size="${fontSize}"
    font-weight="600"
    filter="url(#textShadow)"
  >${label}</text>
</svg>`);
}

/**
 * Pocketカードのイラスト枠を切り出す（図鑑バーより上・顔が入る範囲）。
 */
async function extractArtRegion(filePath: string) {
  const meta = await sharp(filePath).metadata();
  const w = meta.width ?? 367;
  const h = meta.height ?? 512;
  const left = Math.round(w * 0.05);
  const top = Math.round(h * 0.11);
  const width = Math.round(w * 0.9);
  const height = Math.round(h * 0.4);
  return sharp(filePath)
    .extract({
      left: Math.max(0, left),
      top: Math.max(0, top),
      width: Math.min(width, w - left),
      height: Math.min(height, h - top),
    })
    .png()
    .toBuffer();
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

/**
 * 顔がパネル中央に来るようアートを配置し、斜めマスクでクリップ。
 * 焦点をパネル中心へ移せるだけの余白を確保する。
 */
async function maskedPanel(
  filePath: string,
  polygon: Point[],
  center: Point,
) {
  const art = await extractArtRegion(filePath);
  const artMeta = await sharp(art).metadata();
  const artW = artMeta.width ?? 330;
  const artH = artMeta.height ?? 200;

  // 顔全体が見える基本スケール
  const baseScale = Math.max(W / artW, H / artH) * 1.08;

  // 焦点 (bigW/2, bigH*0.4) を center に置ける最小サイズ
  // extractLeft = focalX - center.x ∈ [0, bigW - W]
  // ⇒ bigW >= 2 * max(center.x, W - center.x)
  const minBigW = Math.ceil(2 * Math.max(center.x, W - center.x)) + 2;
  // focalY = 0.4 * bigH が center.y に置ける最小高さ
  const minBigH =
    Math.ceil(Math.max(center.y / 0.4, (H - center.y) / 0.6)) + 2;

  const scale = Math.max(baseScale, minBigW / artW, minBigH / artH);
  const bigW = Math.max(W, Math.round(artW * scale));
  const bigH = Math.max(H, Math.round(artH * scale));

  const big = await sharp(art)
    .resize(bigW, bigH, { fit: "fill" })
    .ensureAlpha()
    .png()
    .toBuffer();

  const focalX = bigW / 2;
  const focalY = Math.round(bigH * 0.4);
  const extractLeft = clamp(Math.round(focalX - center.x), 0, bigW - W);
  const extractTop = clamp(Math.round(focalY - center.y), 0, bigH - H);

  const canvas = await sharp(big)
    .extract({
      left: extractLeft,
      top: extractTop,
      width: W,
      height: H,
    })
    .ensureAlpha()
    .png()
    .toBuffer();

  const mask = await sharp(maskSvg(polygon)).ensureAlpha().png().toBuffer();
  return sharp(canvas)
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

async function renderDeck(deck: (typeof gameGuildDecks)[number]) {
  const [leftName, rightName] = pickTwoCards(deck);
  const leftFile = resolveCardFile(leftName, deck.slug);
  const rightFile = resolveCardFile(rightName, deck.slug);
  if (!leftFile || !rightFile) {
    throw new Error(`Missing card file for ${deck.slug}`);
  }

  const { left, right, topX, bottomX, half } = panelPolygons();
  const leftCenter = panelFaceCenter("left");
  const rightCenter = panelFaceCenter("right");

  const leftPanel = await maskedPanel(leftFile, left, leftCenter);
  const rightPanel = await maskedPanel(rightFile, right, rightCenter);
  const slash = await sharp(slashOverlaySvg(topX, bottomX, half)).png().toBuffer();
  const title = await sharp(titleOverlaySvg(deck.name)).png().toBuffer();

  const base = await sharp({
    create: {
      width: W,
      height: H,
      channels: 4,
      background: { r: 14, g: 14, b: 20, alpha: 1 },
    },
  })
    .png()
    .toBuffer();

  const outPath = path.join(OUT_DIR, `${deck.slug}.webp`);
  await sharp(base)
    .composite([
      { input: leftPanel, left: 0, top: 0 },
      { input: rightPanel, left: 0, top: 0 },
      { input: slash, left: 0, top: 0 },
      { input: title, left: 0, top: 0 },
    ])
    .webp({ quality: 88 })
    .toFile(outPath);

  return { outPath, names: [leftName, rightName] as const };
}

async function main() {
  ensureTitleFont();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`decks: ${gameGuildDecks.length}`);
  console.log(`title font: ${FONT_FAMILY} (${path.relative(root, FONT_FILE)})`);
  const onlySlug = process.argv[2];
  const decks = onlySlug
    ? gameGuildDecks.filter((deck) => deck.slug === onlySlug)
    : gameGuildDecks;
  if (onlySlug && decks.length === 0) {
    throw new Error(`Unknown deck slug: ${onlySlug}`);
  }
  for (const deck of decks) {
    const { outPath, names } = await renderDeck(deck);
    console.log(
      `✓ ${deck.slug} ← ${names[0]} / ${names[1]} → ${path.relative(root, outPath)}`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
