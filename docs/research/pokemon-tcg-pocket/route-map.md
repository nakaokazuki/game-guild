# ポケポケ（Pokemon TCG Pocket）攻略サイト — ソースとローカルルート

| ソース | タイトル（抜粋） | ローカルルート | 状態 |
|--------|------------------|----------------|------|
| https://game8.jp/pokemon-tcg-pocket | ゲームエイト | `/pokemon-tcg-pocket/game8` | 未着手 |
| https://gamewith.jp/pokemon-tcg-pocket/ | ゲームウィズ | `/pokemon-tcg-pocket/gamewith` | 未着手 |
| https://appmedia.jp/pokepocke | AppMedia カテゴリTOP | `/pokepocke` | 土台のみ |
| https://pokemongo-raku.com/postcategory/tcgpocket | ポケらく | `/pokemon-tcg-pocket/pokemongo-raku` | 未着手 |
| https://pokemongo-raku.com/post155604 | サザンドラ＆オトシドリ デッキ | `/post155604` | 初版（JIN テーマ・抽出 HTML） |
| https://gameranbu.jp/pokemontcgpocket/ | ゲーム乱舞 | `/pokemon-tcg-pocket/gameranbu` | 未着手 |

## 備考

- 出所が5つあるため、1つの Next アプリ内では **ルートプレフィックスで分離**（`clone-website` の複数オリジン方針）。
- AppMedia は既存 `src/components/sites/appmedia/` を拡張。`body-pokepocke` + `category/pokepocke_add.css`。
- 既存 FGO 記事クローン: `/fategrandorder/90628`（ルート `/` からはハブ経由でリンク）。

## 検証

- 2026-12-04: 上記5 URL はすべて HTTP 200。