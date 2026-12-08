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
const sharp = require("sharp") as typeof import("sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const OUT_DIR = path.join(root, "public/images/decks");
const W = 640;
const H = 360;
/** 回転後もキャンバス内に収まる高さ */
const CARD_H = 248;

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

function bgSvg(energy: string) {
  const [c0, c1, c2] = ENERGY_BG[energy] ?? ENERGY_BG["無"];
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c0}"/>
      <stop offset="55%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="v" cx="50%" cy="42%" r="70%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.35"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#v)"/>
</svg>`);
}

async function prepareCard(filePath: string, rotationDeg: number) {
  const resized = await sharp(filePath)
    .resize({ height: CARD_H, fit: "inside" })
    .png()
    .toBuffer();

  const meta = await sharp(resized).metadata();
  const cw = meta.width ?? 200;
  const ch = meta.height ?? CARD_H;
  const pad = 18;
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
            <rect x="${pad + 4}" y="${pad + 8}" width="${cw}" height="${ch}" rx="10" ry="10" fill="rgba(0,0,0,0.45)"/>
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
  const rots = n === 1 ? [0] : n === 2 ? [-9, 9] : [-14, 0, 14];
  const prepared = [];
  for (let i = 0; i < n; i++) {
    const file = resolveCardFile(names[i]);
    if (!file) throw new Error(`Missing file for ${names[i]}`);
    prepared.push(await prepareCard(file, rots[i]));
  }

  const centerY = Math.round(H * 0.52);
  let positions: { idx: number; left: number; top: number }[];

  if (n === 1) {
    positions = [
      {
        idx: 0,
        left: Math.round((W - prepared[0].width) / 2),
        top: Math.round(centerY - prepared[0].height / 2),
      },
    ];
  } else if (n === 2) {
    const overlap = 70;
    const total = prepared[0].width + prepared[1].width - overlap;
    const start = Math.round((W - total) / 2);
    positions = [
      {
        idx: 0,
        left: start,
        top: Math.round(centerY - prepared[0].height / 2) + 6,
      },
      {
        idx: 1,
        left: start + prepared[0].width - overlap,
        top: Math.round(centerY - prepared[1].height / 2) - 4,
      },
    ];
  } else {
    // left / right back, center front (ace)
    positions = [
      {
        idx: 0,
        left: Math.round(W * 0.05),
        top: Math.round(centerY - prepared[0].height / 2) + 12,
      },
      {
        idx: 2,
        left: Math.round(W * 0.95 - prepared[2].width),
        top: Math.round(centerY - prepared[2].height / 2) + 12,
      },
      {
        idx: 1,
        left: Math.round((W - prepared[1].width) / 2),
        top: Math.round(centerY - prepared[1].height / 2) - 10,
      },
    ];
  }

  const composites = positions.map((p) => ({
    input: prepared[p.idx].buf,
    left: Math.max(0, Math.min(W - prepared[p.idx].width, p.left)),
    top: Math.max(0, Math.min(H - prepared[p.idx].height, p.top)),
  }));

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
    console.log(`✓ ${deck.slug} ← ${names.join(" / ")} → ${path.relative(root, outPath)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
