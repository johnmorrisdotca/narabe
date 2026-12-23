import { createGame, type GameState, playMove, VARIANT_SPECS } from "@johnmorrisdotca/narabe";

const game: GameState = playMove(createGame({ variant: "freestyle", size: 9 }), { row: 4, col: 4 });
console.log(game.moves.length, game.toPlay, VARIANT_SPECS[game.settings.variant].anyColour);

// @ts-expect-error a turn is a colour, not a number
const wrong: number = game.toPlay;
console.log(typeof wrong);
