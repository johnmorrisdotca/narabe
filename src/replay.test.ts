import { describe, expect, it } from "vitest";
import {
  cellAt,
  DRAW_LIMITS,
  MOVE_KINDS,
  NO_HANDICAP,
  NO_HEAD_START,
  OPENING_RULES,
  RULE_VARIANTS,
  replayGame,
  replayTimeline,
  STONES,
  type StoredGame,
} from "./index.ts";

const legacyGame: StoredGame = {
  size: 15,
  winLength: 5,
  variant: RULE_VARIANTS.freestyle,
  obstacles: "none",
  opener: STONES.white,
  moveTimeMs: null,
  moves: [
    { row: 7, col: 7 },
    { row: 6, col: 6 },
  ],
};

describe("stored games", () => {
  it("replays older records from their opening colour and fills in later settings", () => {
    const [before, first, last] = replayTimeline(legacyGame);
    expect(before.settings).toMatchObject({
      drawLimit: DRAW_LIMITS.none,
      handicap: NO_HANDICAP,
      headStart: NO_HEAD_START,
      opening: OPENING_RULES.free,
      seed: 0,
    });
    expect(before.toPlay).toBe(STONES.white);
    expect(cellAt(before, legacyGame.moves[0])).toBeNull();
    expect(cellAt(first, legacyGame.moves[0])).toBe(STONES.white);
    expect(cellAt(last, legacyGame.moves[1])).toBe(STONES.black);
    expect(replayGame(legacyGame)).toEqual(last);
  });

  it("retains the stored initial seed, draw limit and head start", () => {
    const headStart = { stone: STONES.white, freeTurns: 1, traditional: 0 };
    const stored = { ...legacyGame, headStart, drawLimit: DRAW_LIMITS.half, seed: 19, moves: [] };
    const position = replayGame(stored);
    expect(position.settings).toMatchObject({ headStart, drawLimit: DRAW_LIMITS.half, seed: 19 });
    expect(position.moves).toEqual([]);
    expect(position.toPlay).toBe(STONES.white);
  });

  it("accepts a clock forfeit only on a record that kept a clock", () => {
    const moves = [legacyGame.moves[0], { row: -1, col: -1, kind: MOVE_KINDS.forfeit }, legacyGame.moves[1]];
    const untimed = replayGame({ ...legacyGame, moves });
    expect(untimed.moves).toHaveLength(1);
    expect(untimed.toPlay).toBe(STONES.black);

    const timed = replayGame({ ...legacyGame, moves, moveTimeMs: 30_000 });
    expect(timed.moves).toHaveLength(3);
    expect(timed.moves[1]).toMatchObject({ kind: MOVE_KINDS.forfeit, stone: STONES.black });
    expect(cellAt(timed, moves[2])).toBe(STONES.white);
  });
});
