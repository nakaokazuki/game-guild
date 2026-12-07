import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

const chromeDir = path.join(
  process.cwd(),
  "src/components/sites/game-guild/chrome",
);

const readFragment = cache((filename: string) =>
  fs.readFileSync(path.join(chromeDir, filename), "utf8"),
);

type GameGuildChromeHtmlProps = {
  fragment: string;
};

export function GameGuildChromeHtml({ fragment }: GameGuildChromeHtmlProps) {
  const html = readFragment(fragment);

  return (
    <div
      className="contents"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
