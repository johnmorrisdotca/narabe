---
title: More examples
section: how-to
order: 10
description: A page from a CDN, a seeded game, captures, openings, saved games, pictures and colours.
---

## A page with nothing else

Save this as a file and open it. The engine decides who may play where; `boardSvg` draws the position as one SVG string, here from the CDN, and a click plays the point it lands on:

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

## Play a whole game, seeded

A bot is yours to write; this is what it plays on. A seeded random and the engine's `legalPoints` play a game of gomoku to its end, the same game on every machine:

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

## Flipping, and a count

Reversi's discs flip where a stone brackets them, and `discCount` reads the position:

```ts
import { createGame, discCount, playMove } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "reversi" });
console.log(discCount(game.board));                                       // → { black: 2, white: 2 }
game = playMove(game, { row: 2, col: 3 });
console.log(discCount(game.board), game.toPlay);                          // → { black: 4, white: 1 } white
```

## Go: capture

A stone with no liberties is captured. Here White's corner stone is taken the moment Black closes its second neighbour:

```ts
import { createGame, discCount, playMove } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "go", size: 9 });
for (const [row, col] of [[1, 0], [0, 0], [0, 1]]) game = playMove(game, { row, col });
console.log(discCount(game.board));                                       // → { black: 2, white: 0 }
```

## The games that start with an opening protocol

Which openings a game offers is the engine's to say, so a set-up screen asks it:

```ts
import { availableOpenings, createGame } from "@johnmorrisdotca/narabe";

console.log(availableOpenings(createGame({ variant: "renju", size: 15 }).settings));
// → [ 'free', 'rif', 'sakata', 'tarannikov', 'pro', 'longPro' ]
```

## Keep a game and play it back

A game is its settings and its list of moves, and nothing else is needed to rebuild every position it passed through. A replay through the same engine can never disagree with the game that was played:

```ts
import { createGame, playMove, replayMoves } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "renju", size: 15 });
for (const [row, col] of [[7, 7], [7, 8], [6, 7], [8, 8]]) game = playMove(game, { row, col });

const saved = JSON.stringify({ settings: game.settings, moves: game.moves.map(({ row, col, kind }) => ({ row, col, kind })) });
const { settings, moves } = JSON.parse(saved);
const positions = replayMoves(createGame(settings), moves);
console.log(positions.length, positions.at(-1)!.board.every((cell, at) => cell === game.board[at]));   // → 5 true
```

## A picture of a position

`boardSvg` draws a position as one SVG string, the way its game is traditionally drawn, with CSS variables a page can restyle:

```ts
import { createGame, playMove } from "@johnmorrisdotca/narabe";
import { boardSvg } from "@johnmorrisdotca/narabe/draw";

const game = playMove(createGame({ variant: "go", size: 9 }), { row: 4, col: 4 });
const svg = boardSvg(game, { width: 300, title: "Go, move 1" });
console.log(svg.startsWith("<svg"), svg.includes('role="img"'), svg.includes('aria-label="Go, move 1"'));   // → true true true
```

## A look of your own

`boardSvg` paints with CSS variables, so a page restyles a board from outside, in light and dark:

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
