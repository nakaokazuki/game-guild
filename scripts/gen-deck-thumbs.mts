/**
 * デッキキーカード2枚の顔アップを横並び＋白い「／」でサムネ生成。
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
const W = 640;
const H = 360;
const TITLE_BAND = 92;
const FONT_FAMILY = "Droid Sans Fallback";
/** 中央の白い／の太さ */
const SLASH_WIDTH = 10;
/** 左右パネルがわずかに重なる幅（／の下に潜る） */
const OVERLAP = 28;

const NON_POKEMON =
  /博士|ハルカ|アカギ|リーリエ|レッドカード|レッド|ナツメ|ルチア|グズマ|ヒカリ|コルニ|ミクリ|シルバー|イツキ|マーズ|モノマネ|ジャグラー|グリーンの|カンナ$|ポケモンセンター|ふしぎなアメ|モンスターボール|当たりつき|大きなマント|ゴツゴツ|スピーダー|フィールド|むしよけ|トレーニング|いにしえ|あまく|にじいろ|ふしぎな広場|ハイキング|でんきだま|しんかの|いんちき|まもりの|リーフマント|フレイム|エレキ|小さなふうせん/;

function isPokemon(name: string) {
  return !NON_POKEMON.test(name);
}

function resolveCardFile(name: string): string | undefined {
  const rel = getCardImage(name);
  if (!rel) return undefined;
  return path.join(root, "public", rel.replace(/^\//, ""));
}

function pickTwoCards(deck: (typeof gameGuildDecks)[number]): [string, string] {
  const fromRoles = deck.keyRoles
    .map((k) => k.name)
    .filter((n) => resolveCardFile(n) && isPokemon(n));
  const fromRecipe = deck.recipe
    .map((c) => c.name)
    .filter((n) => resolveCardFile(n) && isPokemon(n) && !fromRoles.includes(n));
  const pick = [...fromRoles, ...fromRecipe];
  if (pick.length === 0) {
    throw new Error(`No pokemon cards for ${deck.slug}`);
  }
  if (pick.length === 1) {
    return [pick[0], pick[0]];
  }
  // エースを左、サポートを右
  return [pick[0], pick[1]];
}

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** カードイラストの顔〜上半身を切り出す */
async function faceCrop(filePath: string, outW: number, outH: number) {
  const meta = await sharp(filePath).metadata();
  const w = meta.width ?? 367;
  const h = meta.height ?? 512;
  const left = Math.round(w * 0.07);
  const top = Math.round(h * 0.14);
  const width = Math.round(w * 0.86);
  const height = Math.round(h * 0.32);
  return sharp(filePath)
    .extract({ left, top, width, height })
    .resize(outW, outH, { fit: "cover", position: "centre" })
    .png()
    .toBuffer();
}

function slashOverlaySvg() {
  // 白い「／」：右上→左下（画像の切り替え境界）
  const cx = W / 2;
  const half = SLASH_WIDTH / 2;
  const topX = cx + 48;
  const bottomX = cx - 48;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="1.4" flood-color="#000000" flood-opacity="0.35"/>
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
  const fontSize = deckName.length >= 14 ? 24 : deckName.length >= 10 ? 28 : 32;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="35%" stop-color="#000000" stop-opacity="0.28"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.82"/>
    </linearGradient>
    <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="2.2" flood-color="#000000" flood-opacity="0.75"/>
    </filter>
  </defs>
  <rect x="0" y="${H - TITLE_BAND}" width="${W}" height="${TITLE_BAND}" fill="url(#fade)"/>
  <text
    x="${W / 2}"
    y="${H - 28}"
    text-anchor="middle"
    fill="#ffffff"
    font-family="${FONT_FAMILY}"
    font-size="${fontSize}"
    font-weight="700"
    filter="url(#textShadow)"
  >${label}</text>
</svg>`);
}

async function renderDeck(deck: (typeof gameGuildDecks)[number]) {
  const [leftName, rightName] = pickTwoCards(deck);
  const leftFile = resolveCardFile(leftName);
  const rightFile = resolveCardFile(rightName);
  if (!leftFile || !rightFile) {
    throw new Error(`Missing card file for ${deck.slug}`);
  }

  const panelW = Math.round(W / 2 + OVERLAP);
  const leftBuf = await faceCrop(leftFile, panelW, H);
  const rightBuf = await faceCrop(rightFile, panelW, H);
  const slash = await sharp(slashOverlaySvg()).png().toBuffer();
  const title = await sharp(titleOverlaySvg(deck.name)).png().toBuffer();

  const base = await sharp({
    create: {
      width: W,
      height: H,
      channels: 3,
      background: { r: 20, g: 20, b: 28 },
    },
  })
    .png()
    .toBuffer();

  const outPath = path.join(OUT_DIR, `${deck.slug}.webp`);
  await sharp(base)
    .composite([
      { input: leftBuf, left: 0, top: 0 },
      { input: rightBuf, left: W - panelW, top: 0 },
      { input: slash, left: 0, top: 0 },
      { input: title, left: 0, top: 0 },
    ])
    .webp({ quality: 86 })
    .toFile(outPath);

  return { outPath, names: [leftName, rightName] as const };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`decks: ${gameGuildDecks.length}`);
  for (const deck of gameGuildDecks) {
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
