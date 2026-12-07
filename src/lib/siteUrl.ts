/** Canonical production origin (no trailing slash). Override for previews via env. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://game-guild.net"
).replace(/\/$/, "");