---
title: そのほかの例
section: how-to
order: 10
description: CDNだけのページ、シード付きの対局、石を取る例、序盤ルール、棋譜、盤の画像と色の例です。
---

## ほかに何もいらないページ

次の内容をファイルに保存して開きます。どこに打てるかはエンジンが決めます。`boardSvg`は局面を1つのSVG文字列として描きます。この例ではCDNから読み込み、クリックした点に打ちます。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Renju</title>
<div id="board"></div>
<script type="module">
  import { createGame, playMove, indexOf } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/narabe@1/dist/index.js";
  import { boardSvg } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/narabe@1/dist/draw.js";

  let game = createGame({ variant: "renju", size: 15 });
  const board = document.getElementById("board");
  const draw = () => (board.innerHTML = boardSvg(game, { width: 480, title: "Renju", legal: true }));
  board.addEventListener("click", (event) => {
    const { left, top, width } = board.getBoundingClientRect();
    const cell = width / 16;                        // the drawing has a margin of 0.9 of a cell
    const point = { row: Math.round((event.clientY - top) / cell - 0.9), col: Math.round((event.clientX - left) / cell - 0.9) };
    game = playMove(game, point);                   // an illegal point returns the same game
    draw();
  });
  draw();
</script>
```

## シードを使って1局を最後まで打つ

コンピューターの打ち手は自分で作ります。このエンジンはその土台です。シード付きの乱数とエンジンの`legalPoints`で、五目並べを終局まで打ちます。どのコンピューターでも同じ対局になります。

```ts
import { createGame, legalPoints, playMove, seededRandom } from "@johnmorrisdotca/narabe";

const random = seededRandom(3);
let game = createGame({ variant: "freestyle", size: 15 });
while (game.status === "playing") {
  const points = legalPoints(game);
  game = playMove(game, points[Math.floor(random() * points.length)]!);
}
console.log(game.status, game.winner, game.winBy, game.moves.length);   // → won white line 136
console.log(game.winningLine?.length);                                   // → 5
```

## 石を返して数える

リバーシでは、石で挟んだ相手の石が返ります。`discCount`は局面の石を数えます。

```ts
import { createGame, discCount, playMove } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "reversi" });
console.log(discCount(game.board));                                       // → { black: 2, white: 2 }
game = playMove(game, { row: 2, col: 3 });
console.log(discCount(game.board), game.toPlay);                          // → { black: 4, white: 1 } white
```

## 囲碁で石を取る

呼吸点がなくなった石は取られます。この例では、黒がとなりの2点目をふさいだ時点で、隅の白石が取られます。

```ts
import { createGame, discCount, playMove } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "go", size: 9 });
for (const [row, col] of [[1, 0], [0, 0], [0, 1]]) game = playMove(game, { row, col });
console.log(discCount(game.board));                                       // → { black: 2, white: 0 }
```

## 序盤ルールがあるゲーム

ゲームで選べる序盤ルールはエンジンが知っています。設定画面ではエンジンに聞いてください。

```ts
import { availableOpenings, createGame } from "@johnmorrisdotca/narabe";

console.log(availableOpenings(createGame({ variant: "renju", size: 15 }).settings));
// → [ 'free', 'rif', 'sakata', 'tarannikov', 'pro', 'longPro' ]
```

## ゲームを保存して再生する

ゲームは設定と手の一覧でできています。通ってきたすべての局面は、この2つから作り直せます。同じエンジンで再生した内容は、実際の対局と食い違いません。

```ts
import { createGame, playMove, replayMoves } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "renju", size: 15 });
for (const [row, col] of [[7, 7], [7, 8], [6, 7], [8, 8]]) game = playMove(game, { row, col });

const saved = JSON.stringify({ settings: game.settings, moves: game.moves.map(({ row, col, kind }) => ({ row, col, kind })) });
const { settings, moves } = JSON.parse(saved);
const positions = replayMoves(createGame(settings), moves);
console.log(positions.length, positions.at(-1)!.board.every((cell, at) => cell === game.board[at]));   // → 5 true
```

## 局面の画像

`boardSvg`は、そのゲームの伝統的な描き方で、局面を1つのSVG文字列にします。ページから変えられるCSS変数を使います。

```ts
import { createGame, playMove } from "@johnmorrisdotca/narabe";
import { boardSvg } from "@johnmorrisdotca/narabe/draw";

const game = playMove(createGame({ variant: "go", size: 9 }), { row: 4, col: 4 });
const svg = boardSvg(game, { width: 300, title: "Go, move 1" });
console.log(svg.startsWith("<svg"), svg.includes('role="img"'), svg.includes('aria-label="Go, move 1"'));   // → true true true
```

## 見た目を変える

`boardSvg`はCSS変数で色を塗ります。そのため、ページの側から、明るい表示と暗い表示の盤の色を変えられます。

```css
.board {
  --nb-wood: #d9b26f;
  --nb-line: #3b2a14;
  --nb-black: #1b1b1b;
  --nb-white: #fbf8ef;
}
@media (prefers-color-scheme: dark) {
  .board { --nb-wood: #8a6b3a; --nb-line: #1b1206; }
}
```
