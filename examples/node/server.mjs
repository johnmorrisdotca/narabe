// A server keeps a game as its moves, and takes a move only if the rules allow it. No DOM, no browser globals.
import { createGame, playMove, replayMoves } from "@johnmorrisdotca/narabe";

const settings = { variant: "freestyle", size: 9, seed: 2026 };
const saved = JSON.stringify(playMove(createGame(settings), { row: 4, col: 4 }).moves);
const game = replayMoves(createGame(settings), JSON.parse(saved)).at(-1);
console.log(playMove(game, { row: 4, col: 5 }) !== game, playMove(game, { row: 4, col: 4 }) !== game);
