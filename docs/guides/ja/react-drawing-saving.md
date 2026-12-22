---
title: エンジン、React、盤の描画、棋譜の保存
section: how-to
order: 11
description: エンジンだけやReactで使う、駒を動かす、盤をSVGで描く、ゲームを保存して再生する方法です。
---

## エンジンだけを使う

```ts
import { createGame, playMove, pointName, RULE_VARIANTS } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: RULE_VARIANTS.renju, size: 15 });
game = playMove(game, { row: 7, col: 7 });   // Black takes the centre
game = playMove(game, { row: 7, col: 8 });   // White answers beside it

game.toPlay;                                 // "black"
game.status;                                 // "playing"
pointName(15, { row: 7, col: 7 });           // "H8"
playMove(game, { row: 7, col: 7 }) === game; // true: an occupied point changes nothing
```

## 駒を動かすゲーム

```ts no-check
import { createGame, movePiece, pieceMoves, turnChoices } from "@johnmorrisdotca/narabe";

let board = createGame({ variant: "checkers" });
const choices = turnChoices(board);
// { kind: "move", pieces: [{ row: 2, col: 1 }, …], count: 7, narrowedBy: null }

const from = choices.pieces[0];
board = movePiece(board, from, pieceMoves(board, from)[0]);
```

`turnChoices`は、どのゲームでも「手番の人は何ができるか」を返します。動かせる駒か打てる点と、取りの強制など、選択を絞ったルールです。盤はルールを知らなくても手を強調できます。

## Reactで使う

```tsx
import { useNarabe } from "@johnmorrisdotca/narabe/react";

export function Reversi() {
  const { state, choices, play, undo, canUndo } = useNarabe({ variant: "reversi" });
  // Draw state.board your own way, call play(point) on a click,
  // and mark choices.points as the legal moves.
}
```

## 盤を描く

```ts no-check
import { boardSvg } from "@johnmorrisdotca/narabe/draw";

element.innerHTML = boardSvg(game, { width: 400, title: "Renju, move 2" });
```

この文字列は1つの`<svg>`要素です。ファイルにしたり、`innerHTML`に入れたり、サーバーで作るページの一部にしたりできます。線を使うゲームは交点に、チェッカーとリバーシはマスの中に、Hexとダイヤモンドゲームは六角形の格子に描きます。渡された局面を描くだけで、何も判断しません。自分で描くこともできます。`VARIANT_SPECS[variant].grid`はそのゲームの伝統的な描き方を、`turnChoices`は印を付ける場所を教えます。

## ゲームを保存して再生する

ゲームは、設定と手の一覧として保存します。通ってきたすべての局面を作り直すために、ほかのものは必要ありません。

```ts no-check
import { createGame, replayMoves } from "@johnmorrisdotca/narabe";

const record = game.moves.map(({ row, col, kind }) => ({ row, col, kind }));
const positions = replayMoves(createGame(game.settings), record);
positions.at(-1);   // the game as it stands, rebuilt from its record
```

出力付きの例は、[そのほかの例](more-examples.md)と[README](../../../README.md#examples--例)にあります。
