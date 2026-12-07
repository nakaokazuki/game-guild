/**
 * Writes AppMedia chrome/article HTML fragments (paste CDP JSON output or use with extract runner).
 * Usage: node scripts/extract-appmedia-from-cdp.mjs < fragments.json
 */
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(
  process.cwd(),
  "src/components/sites/appmedia/chrome",
);

const stdin = await new Promise((resolve, reject) => {
  let data = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => (data += chunk));
  process.stdin.on("end", () => resolve(data));
  process.stdin.on("error", reject);
});

if (!stdin.trim()) {
  console.error("Expected JSON on stdin: { files: { name: html, ... } }");
  process.exit(1);
}

const parsed = JSON.parse(stdin);
const files = parsed.files ?? parsed;
fs.mkdirSync(outDir, { recursive: true });

for (const [name, html] of Object.entries(files)) {
  const file = name.endsWith(".html") ? name : `${name}.html`;
  fs.writeFileSync(path.join(outDir, file), html, "utf8");
  console.log("wrote", file, html.length);
}