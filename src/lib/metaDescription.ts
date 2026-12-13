/** メタ description 用に文字列を切り詰める（日本語向け・句点優先） */
export function truncateMetaDescription(text: string, max = 120): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const slice = normalized.slice(0, max);
  const lastPeriod = Math.max(
    slice.lastIndexOf("。"),
    slice.lastIndexOf("、"),
    slice.lastIndexOf("."),
  );
  if (lastPeriod >= 40) return slice.slice(0, lastPeriod + 1);
  return `${slice}…`;
}