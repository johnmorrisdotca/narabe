// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { cellAt, GAME_STATUS, MOVE_KINDS, RULE_VARIANTS, STONES, TURN_CHOICE_KINDS } from "./index.ts";
import { useNarabe } from "./react.ts";
import { piecePlacements } from "./rules/queue.ts";

afterEach(cleanup);

describe("useNarabe", () => {
  it("updates legal choices after playing and restores them on undo", () => {
    const { result } = renderHook(() => useNarabe({ variant: RULE_VARIANTS.tictactoe, allowUndo: true, seed: 7 }));
    const start = result.current.state;
    const centre = { row: 1, col: 1 };
    expect(result.current.choices).toMatchObject({ kind: TURN_CHOICE_KINDS.place, count: 9 });
    expect(result.current.canUndo).toBe(false);

    act(() => result.current.play(centre));
    const played = result.current.state;
    expect(cellAt(played, centre)).toBe(STONES.black);
    expect(played.toPlay).toBe(STONES.white);
    expect(result.current.choices).toMatchObject({ kind: TURN_CHOICE_KINDS.place, count: 8 });
    expect(result.current.canUndo).toBe(true);

    act(() => result.current.play(centre));
    expect(result.current.state).toBe(played);
    act(() => result.current.undo());
    expect(result.current.state).toEqual(start);
    expect(result.current.choices?.count).toBe(9);
    expect(result.current.canUndo).toBe(false);
    const undone = result.current.state;
    act(() => result.current.undo());
    expect(result.current.state).toBe(undone);
  });

  it("keeps the initial settings for a reset after switching games", () => {
    const settings = { variant: RULE_VARIANTS.tictactoe, seed: 31 };
    const { result, rerender } = renderHook((initial) => useNarabe(initial), { initialProps: settings });
    rerender({ ...settings, seed: 53 });
    expect(result.current.state.settings.seed).toBe(31);

    act(() => result.current.reset({ variant: RULE_VARIANTS.go, size: 9, seed: 53 }));
    expect(result.current.state.settings).toMatchObject({ variant: RULE_VARIANTS.go, size: 9, seed: 53 });
    expect(result.current.choices).toBeNull();

    act(() => {
      result.current.pass();
      result.current.pass();
    });
    expect(result.current.state.moves.map(({ kind }) => kind)).toEqual([MOVE_KINDS.pass, MOVE_KINDS.pass]);
    expect(result.current.state.status).toBe(GAME_STATUS.won);

    act(() => result.current.reset());
    expect(result.current.state.settings).toMatchObject(settings);
    expect(result.current.state.moves).toEqual([]);
  });

  it("plays a checkers move using the same source offered by the hook", () => {
    const { result } = renderHook(() => useNarabe({ variant: RULE_VARIANTS.checkers, seed: 7 }));
    const from = { row: 2, col: 1 };
    const to = { row: 3, col: 0 };
    expect(result.current.choices).toMatchObject({
      kind: TURN_CHOICE_KINDS.move,
      pieces: expect.arrayContaining([from]),
    });

    act(() => result.current.move(from, to));
    expect(cellAt(result.current.state, from)).toBeNull();
    expect(cellAt(result.current.state, to)).toBe(STONES.black);
    expect(result.current.state.toPlay).toBe(STONES.white);
  });

  it("records a queued piece as one turn", () => {
    const { result } = renderHook(() => useNarabe({ variant: RULE_VARIANTS.dominoFive, seed: 11 }));
    const [cells] = piecePlacements(result.current.state);
    expect(result.current.choices).toBeNull();

    act(() => result.current.place(cells));
    expect(result.current.state.moves).toHaveLength(1);
    expect(result.current.state.moves[0]).toMatchObject({ kind: MOVE_KINDS.piece, cells });
    for (const cell of cells) expect(cellAt(result.current.state, cell)).toBe(cell.stone);
  });

  it("passes the turn only after the pending twist", () => {
    const { result } = renderHook(() => useNarabe({ variant: RULE_VARIANTS.twistFive, seed: 7 }));
    const corner = { row: 0, col: 0 };

    act(() => result.current.play(corner));
    expect(result.current.state.pendingTwist).toBeTruthy();
    expect(result.current.state.toPlay).toBe(STONES.black);
    expect(result.current.choices).toBeNull();

    act(() => result.current.twist(0, true));
    expect(result.current.state.pendingTwist).toBeFalsy();
    expect(cellAt(result.current.state, corner)).toBeNull();
    expect(cellAt(result.current.state, { row: 0, col: 2 })).toBe(STONES.black);
    expect(result.current.state.toPlay).toBe(STONES.white);
  });
});
