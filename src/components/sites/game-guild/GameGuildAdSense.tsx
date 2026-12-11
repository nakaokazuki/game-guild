import Script from "next/script";

/**
 * AdSense 審査・配信用。Cloudflare Pages の環境変数
 * `NEXT_PUBLIC_ADSENSE_CLIENT_ID`（例: ca-pub-xxxxxxxxxxxxxxxx）を設定する。
 */
export function GameGuildAdSense() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  if (!clientId) return null;

  return (
    <Script
      id="google-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}