/**
 * デッキキーカードを重ねた 16:9 サムネイルを生成する。
 * Usage: npx tsx scripts/gen-deck-thumbs.mts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { gameGuildDecks } from "../src/data/gameGuildDecks";
import { getCardImage } from "../src/data/cardImages";

const require = createRequire(import.meta.url);
// sharp は Next 経由の依存。スクリプト用に default export を解決する
const sharpMod = require("sharp");
const sharp = (sharpMod.default ?? sharpMod) as typeof import("sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const OUT_DIR = path.join(root, "public/images/decks");
const W = 640;
const H = 360;
/** キャンバスをほぼ埋めるカード高さ（はみ出しはクリップ） */
const CARD_H = 372;
const TITLE_BAND = 100;
const FONT_FAMILY = "Droid Sans Fallback";

const ENERGY_BG: Record<string, [string, string, string]> = {
  悪: ["#1a1028", "#4c1d95", "#7c3aed"],
  炎: ["#2a1008", "#9a3412", "#ea580c"],
  水: ["#0b1c2c", "#075985", "#0ea5e9"],
  草: ["#0f1f12", "#166534", "#22c55e"],
  雷: ["#2a2208", "#a16207", "#eab308"],
  超: ["#1c1024", "#6b21a8", "#d946ef"],
  闘: ["#2a1808", "#9a3412", "#d97706"],
  鋼: ["#1a1f24", "#475569", "#94a3b8"],
  龍: ["#101828", "#1d4ed8", "#6366f1"],
  無: ["#1a1a1a", "#525252", "#a3a3a3"],
};

const NON_POKEMON =
  /博士|ハルカ|アカギ|リーリエ|レッドカード|レッド|ナツメ|ルチア|グズマ|ヒカリ|コルニ|ミクリ|シルバー|イツキ|マーズ|モノマネ|ジャグラー|グリーンの|カンナ$|ポケモンセンター|ふしぎなアメ|モンスターボール|当たりつき|大きなマント|ゴツゴツ|スピーダー|フィールド|むしよけ|トレーニング|いにしえ|あまく|にじいろ|ふしぎな広場|ハイキング|でんきだま|しんかの|いんちき|まもりの|リーフマント|フレイム|エレキ|小さなふうせん/;

type PreparedCard = { buf: Buffer; width: number; height: number };

function isPokemon(name: string) {
  return !NON_POKEMON.test(name);
}

function resolveCardFile(name: string): string | undefined {
  const rel = getCardImage(name);
  if (!rel) return undefined;
  return path.join(root, "public", rel.replace(/^\//, ""));
}

function pickCards(deck: (typeof gameGuildDecks)[number]): string[] {
  const fromRoles = deck.keyRoles
    .map((k) => k.name)
    .filter((n) => resolveCardFile(n) && isPokemon(n));
  const fromRecipe = deck.recipe
    .map((c) => c.name)
    .filter((n) => resolveCardFile(n) && isPokemon(n) && !fromRoles.includes(n));
  let pick = [...fromRoles, ...fromRecipe].slice(0, 3);
  if (pick.length === 0) {
    pick = deck.keyRoles
      .map((k) => k.name)
      .filter((n) => resolveCardFile(n))
      .slice(0, 3);
  }
  return pick;
}

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function bgSvg(energy: string) {
  const [c0, c1, c2] = ENERGY_BG[energy] ?? ENERGY_BG["無"];
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c0}"/>
      <stop offset="55%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="v" cx="50%" cy="38%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.10"/>
      <stop offset="75%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.28"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#v)"/>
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

async function prepareCard(filePath: string, rotationDeg: number): Promise<PreparedCard> {
  const resized = await sharp(filePath)
    .resize({ height: CARD_H, fit: "inside" })
    .png()
    .toBuffer();

  const meta = await sharp(resized).metadata();
  const cw = meta.width ?? 200;
  const ch = meta.height ?? CARD_H;
  const pad = 10;
  const shadowed = await sharp({
    create: {
      width: cw + pad * 2,
      height: ch + pad * 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" width="${cw + pad * 2}" height="${ch + pad * 2}">
            <rect x="${pad + 3}" y="${pad + 6}" width="${cw}" height="${ch}" rx="8" ry="8" fill="rgba(0,0,0,0.40)"/>
          </svg>`,
        ),
        left: 0,
        top: 0,
      },
      { input: resized, left: pad, top: pad },
    ])
    .png()
    .toBuffer();

  const rotated =
    rotationDeg === 0
      ? shadowed
      : await sharp(shadowed)
          .rotate(rotationDeg, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toBuffer();

  const m = await sharp(rotated).metadata();
  return { buf: rotated, width: m.width ?? 0, height: m.height ?? 0 };
}

/** キャンバス外にはみ出す部分を切って composite 用にする */
async function clipToCanvas(
  card: PreparedCard,
  left: number,
  top: number,
): Promise<{ input: Buffer; left: number; top: number } | null> {
  const srcLeft = Math.max(0, -left);
  const srcTop = Math.max(0, -top);
  const dstLeft = Math.max(0, left);
  const dstTop = Math.max(0, top);
  const width = Math.min(card.width - srcLeft, W - dstLeft);
  const height = Math.min(card.height - srcTop, H - dstTop);
  if (width <= 0 || height <= 0) return null;

  const input =
    srcLeft === 0 &&
    srcTop === 0 &&
    width === card.width &&
    height === card.height
      ? card.buf
      : await sharp(card.buf)
          .extract({
            left: Math.round(srcLeft),
            top: Math.round(srcTop),
            width: Math.round(width),
            height: Math.round(height),
          })
          .png()
          .toBuffer();

  return {
    input,
    left: Math.round(dstLeft),
    top: Math.round(dstTop),
  };
}

async function renderDeck(deck: (typeof gameGuildDecks)[number]) {
  const picked = pickCards(deck);
  if (picked.length === 0) throw new Error(`No cards for ${deck.slug}`);

  const n = picked.length;
  // エース(先頭)を手前中央／右手前に
  const names =
    n === 3
      ? [picked[1], picked[0], picked[2]]
      : n === 2
        ? [picked[1], picked[0]]
        : picked;
  // 大きめカードなので回転は控えめ
  const rots = n === 1 ? [0] : n === 2 ? [-7, 7] : [-10, 0, 10];
  const prepared: PreparedCard[] = [];
  for (let i = 0; i < n; i++) {
    const file = resolveCardFile(names[i]);
    if (!file) throw new Error(`Missing file for ${names[i]}`);
    prepared.push(await prepareCard(file, rots[i]));
  }

  // カードで画面をほぼ埋め、上下にはみ出してクリップ
  const centerY = Math.round(H * 0.44);
  let rawPositions: { idx: number; left: number; top: number }[];

  if (n === 1) {
    rawPositions = [
      {
        idx: 0,
        left: Math.round((W - prepared[0].width) / 2),
        top: Math.round(centerY - prepared[0].height / 2),
      },
    ];
  } else if (n === 2) {
    const overlap = Math.round(prepared[0].width * 0.42);
    const total = prepared[0].width + prepared[1].width - overlap;
    const start = Math.round((W - total) / 2);
    rawPositions = [
      {
        idx: 0,
        left: start,
        top: Math.round(centerY - prepared[0].height / 2) + 2,
      },
      {
        idx: 1,
        left: start + prepared[0].width - overlap,
        top: Math.round(centerY - prepared[1].height / 2) - 2,
      },
    ];
  } else {
    rawPositions = [
      {
        idx: 0,
        left: Math.round(-prepared[0].width * 0.12),
        top: Math.round(centerY - prepared[0].height / 2) + 4,
      },
      {
        idx: 2,
        left: Math.round(W - prepared[2].width * 0.88),
        top: Math.round(centerY - prepared[2].height / 2) + 4,
      },
      {
        idx: 1,
        left: Math.round((W - prepared[1].width) / 2),
        top: Math.round(centerY - prepared[1].height / 2) - 4,
      },
    ];
  }

  const composites = (
    await Promise.all(
      rawPositions.map((p) => clipToCanvas(prepared[p.idx], p.left, p.top)),
    )
  ).filter((c): c is { input: Buffer; left: number; top: number } => c != null);

  const titleOverlay = await sharp(titleOverlaySvg(deck.name)).png().toBuffer();
  composites.push({ input: titleOverlay, left: 0, top: 0 });

  const outPath = path.join(OUT_DIR, `${deck.slug}.webp`);
  const base = await sharp(bgSvg(deck.energy)).png().toBuffer();
  await sharp(base)
    .composite(composites)
    .webp({ quality: 86 })
    .toFile(outPath);

  return { outPath, names };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`decks: ${gameGuildDecks.length}`);
  for (const deck of gameGuildDecks) {
    const { outPath, names } = await renderDeck(deck);
    console.log(
      `✓ ${deck.slug} ← ${names.join(" / ")} → ${path.relative(root, outPath)}`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
