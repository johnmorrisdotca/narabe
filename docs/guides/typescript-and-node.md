---
title: TypeScript and Node
section: how-to
order: 17
description: Use the package's types, and run the rules on a server with no DOM.
---

The package ships its own TypeScript types. The rules are plain functions, so the same call gives the same answer in Node, Deno, Bun, a worker and a browser.

```ts
import { createGame, type GameState, playMove, VARIANT_SPECS } from "@johnmorrisdotca/narabe";

const game: GameState = playMove(createGame({ variant: "freestyle", size: 9 }), { row: 4, col: 4 });
console.log(game.moves.length, game.toPlay, VARIANT_SPECS[game.settings.variant].anyColour);

// @ts-expect-error a turn is a colour, not a number
const wrong: number = game.toPlay;
console.log(typeof wrong);
```

`@ts-expect-error` is there to show that the compiler refuses the wrong type.

## On a server

A server needs no DOM. It reads a kept record through the rules and takes only moves they allow: a move the rules refuse gives back the same game.

```mjs
// A server keeps a game as its moves, and takes a move only if the rules allow it. No DOM, no browser globals.
import { createGame, playMove, replayMoves } from "@johnmorrisdotca/narabe";

const settings = { variant: "freestyle", size: 9, seed: 2026 };
const saved = JSON.stringify(playMove(createGame(settings), { row: 4, col: 4 }).moves);
const game = replayMoves(createGame(settings), JSON.parse(saved)).at(-1);
console.log(playMove(game, { row: 4, col: 5 }) !== game, playMove(game, { row: 4, col: 4 }) !== game);
```
