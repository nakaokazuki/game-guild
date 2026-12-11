import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Maru_Gothic } from "next/font/google";
import { GameGuildAdSense } from "@/components/sites/game-guild/GameGuildAdSense";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  variable: "--font-pp-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-pp-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ポケポケ攻略｜ポケモンカードアプリ",
    template: "%s",
  },
  description:
    "ポケポケ(ポケモンカードアプリ)攻略サイトです。リセマラや最強デッキレシピ、イベントやおすすめパック、カード情報などを掲載。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${zenMaru.variable} h-full antialiased`}
    >
      <body
        className="min-h-full"
        style={{ fontFamily: "var(--font-pp-sans), 'Hiragino Sans', sans-serif" }}
      >
        <GameGuildAdSense />
        {children}
      </body>
    </html>
  );
}
