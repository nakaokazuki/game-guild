export type DeckPokemonSubstitute = {
  to: string;
  note: string;
};

/**
 * レシピ内ポケモン → 代用候補（ポケモンのみ）
 * note には「なぜ代用品か」を必ず書く
 */
export const pokemonSubstituteMap: Record<string, DeckPokemonSubstitute[]> = {
  サザンドラ: [
    {
      to: "ゾロアークex",
      note: "同じ悪エネルギーのまま戦えるため。1進化で早く場に出せるので、サザンドラが揃うまでの主力の穴埋めになる",
    },
    {
      to: "メガアブソルex",
      note: "同じ悪エネルギーで動き、手札干渉でテンポを作れるため。連打火力の代わりというより、盤面を崩して時間を稼ぐ代用",
    },
  ],
  ブラッキー: [
    {
      to: "オトシドリ",
      note: "同じ悪たねとしてベンチに置きやすく、序盤の点数や逃げ支援で「繋ぎ役」を代用できるため",
    },
  ],
  メガアブソルex: [
    {
      to: "ゾロアークex",
      note: "同じ悪エネルギーで攻撃でき、1進化の速さでアブソルがいないときの殴り役を代用できるため",
    },
  ],
  ゾロアークex: [
    {
      to: "メガアブソルex",
      note: "同じ悪エネルギーで運用でき、手札干渉込みで「悪exの出張枠」を代用できるため",
    },
    {
      to: "サザンドラ",
      note: "同じ悪エネルギーで高打点を狙えるため。非exなので倒されても1点で済み、ポイント効率の代用になる",
    },
  ],
  ダークライ: [
    {
      to: "ゾロアークex",
      note: "同じ悪エネルギーで攻撃でき、たね依存の低い1進化で「悪のメインアタッカー不在」を代用できるため",
    },
  ],
  ダークライex: [
    {
      to: "メガアブソルex",
      note: "同じ悪エネルギーのex枠として場に出せるため。追加圧の代わりに手札干渉で試合を動かせる代用",
    },
    {
      to: "ゾロアークex",
      note: "同じ悪エネルギーのexアタッカーとして、ベンチ数に応じた打点で点数を稼げるため",
    },
  ],
  フーパex: [
    {
      to: "メガアブソルex",
      note: "同じ悪エネルギーのexとして動き、ベンチ狙撃や手札干渉で「削ってから仕留める」流れを代用できるため",
    },
    {
      to: "ゾロアークex",
      note: "同じ悪エネルギーのexで、軽エネから点数を動かせるため。フーパの削り役がいないときの仮軸になる",
    },
  ],
  リーシャン: [
    {
      to: "オトシドリ",
      note: "どちらも悪たねでベンチを埋める枠になるため。グッズロックの代わりにはならないが、たね枚数不足の穴埋めになる",
    },
  ],
  オトシドリ: [
    {
      to: "リーシャン",
      note: "どちらも悪たねとして展開できるため。逃げ支援の代わりにはならないが、たね枠・ベンチ枠の代用になる",
    },
  ],
  モノズ: [
    {
      to: "リーシャン",
      note: "たねポケモンとして場を維持できるため。サザンドラ進化元の代わりにはならないが、初動のたね不足を補える",
    },
  ],
  ゲッコウガ: [
    {
      to: "ミロカロスex",
      note: "同じ水エネルギーでメインを張れるため。特性削りの代わりにはならないが、水軸のアタッカー不在を代用できる",
    },
  ],
  メガリザードンYex: [
    {
      to: "エンテイex",
      note: "同じ炎エネルギーで早く点数を取れるため。メガ進化前の準備時間を、エンテイの速攻で代用できる",
    },
  ],
  エンテイex: [
    {
      to: "メガリザードンYex",
      note: "同じ炎エネルギーで高打点を狙えるため。エンテイの速攻枠が足りないときの締め役代用になる",
    },
  ],
  ミライドンex: [
    {
      to: "デデンネex",
      note: "同じ雷エネルギーで攻撃できるため。ミライドン不在時でも雷軸として点数を動かす代用になる",
    },
  ],
  デデンネex: [
    {
      to: "ミライドンex",
      note: "同じ雷エネルギーで高打点を狙えるため。デデンネの代わりに雷軸の主力を張る代用になる",
    },
  ],
};

export type DeckSubstituteSwap = {
  from: string;
  to: string;
  note: string;
};

/** デッキレシピに含まれるポケモンの代用例だけ返す */
export function getDeckPokemonSubstitutes(
  recipeNames: string[],
): DeckSubstituteSwap[] {
  const seen = new Set<string>();
  const swaps: DeckSubstituteSwap[] = [];

  for (const from of recipeNames) {
    const list = pokemonSubstituteMap[from];
    if (!list) continue;
    for (const item of list) {
      const key = `${from}→${item.to}`;
      if (seen.has(key)) continue;
      seen.add(key);
      swaps.push({ from, to: item.to, note: item.note });
    }
  }

  return swaps;
}
