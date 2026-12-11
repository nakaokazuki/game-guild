/** 検索結果・document title 用の共通プレフィックス */
export const POKEPOKE_TITLE_PREFIX = "【ポケポケ】";

export function withPokepokeTitlePrefix(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) return POKEPOKE_TITLE_PREFIX;
  if (trimmed.startsWith(POKEPOKE_TITLE_PREFIX)) return trimmed;
  return `${POKEPOKE_TITLE_PREFIX}${trimmed}`;
}