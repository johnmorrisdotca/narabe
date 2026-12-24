---
title: TypeScript と Node
section: how-to
order: 17
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋な関数なので、Node、Deno、Bun、Worker、ブラウザーのどこでも同じ結果になります。

```ts
import { createGame, type GameState, playMove, VARIANT_SPECS } from "@johnmorrisdotca/narabe";

const game: GameState = playMove(createGame({ variant: "freestyle", size: 9 }), { row: 4, col: 4 });
console.log(game.moves.length, game.toPlay, VARIANT_SPECS[game.settings.variant].anyColour);

// @ts-expect-error a turn is a colour, not a number
const wrong: number = game.toPlay;
console.log(typeof wrong);
```

`@ts-expect-error` は、間違った型をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。保存した棋譜をルールに沿って読み込み、ルールで認められる手だけを受け付けます。認められない手を渡すと、同じ局面がそのまま返ります。

```mjs
// A server keeps a game as its moves, and takes a move only if the rules allow it. No DOM, no browser globals.
import { createGame, playMove, replayMoves } from "@johnmorrisdotca/narabe";

const settings = { variant: "freestyle", size: 9, seed: 2026 };
const saved = JSON.stringify(playMove(createGame(settings), { row: 4, col: 4 }).moves);
const game = replayMoves(createGame(settings), JSON.parse(saved)).at(-1);
console.log(playMove(game, { row: 4, col: 5 }) !== game, playMove(game, { row: 4, col: 4 }) !== game);
```
