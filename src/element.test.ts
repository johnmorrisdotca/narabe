// @vitest-environment happy-dom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { defineBoard, type NarabeBoard } from "./element.ts";
import { cellAt, createGame, RULE_VARIANTS, STONES } from "./index.ts";

beforeAll(() => defineBoard());
afterEach(() => document.body.replaceChildren());

function mount(): NarabeBoard {
  const board = document.createElement("narabe-board") as NarabeBoard;
  document.body.append(board);
  return board;
}

describe("narabe-board", () => {
  it("reports a malformed stored game and recovers when its moves are replaced", () => {
    const board = mount();
    const onError = vi.fn();
    const onChange = vi.fn();
    board.addEventListener("narabe-error", onError);
    board.options = { onChange };
    board.moves = "[";
    expect(board.state).toBeNull();
    expect(board.querySelector('[role="status"]')?.textContent).toBe("Use a valid JSON move list.");
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ detail: { message: "Use a valid JSON move list." } }),
    );

    const centre = { row: 7, col: 7 };
    board.moves = [centre];
    expect(board.querySelector("svg")).not.toBeNull();
    expect(cellAt(board.state!, centre)).toBe(STONES.black);
    expect(onChange).toHaveBeenLastCalledWith(board.state);
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("uses host moves until an attribute supplies its own record and keeps a requested step in range", () => {
    const board = mount();
    const first = { row: 7, col: 7 };
    const second = { row: 7, col: 8 };
    board.options = { moves: [first, second], settings: { variant: RULE_VARIANTS.freestyle, size: 15, seed: 19 } };
    expect(board.state?.moves).toHaveLength(2);

    board.seek(500);
    expect(board.step).toBe("2");
    board.dispatchEvent(new KeyboardEvent("keydown", { key: "Home" }));
    expect(board.state?.moves).toHaveLength(0);
    board.querySelector<HTMLButtonElement>('button[aria-label="Next position"]')?.click();
    expect(board.state?.moves).toHaveLength(1);
    expect(cellAt(board.state!, first)).toBe(STONES.black);

    board.moves = [second];
    expect(cellAt(board.state!, first)).toBeNull();
    expect(cellAt(board.state!, second)).toBe(STONES.black);
    board.moves = null;
    board.seek(500);
    expect(board.state?.moves).toHaveLength(2);
    expect(cellAt(board.state!, second)).toBe(STONES.white);
  });

  it("renders a host position and restores the host's width and label after overrides are removed", () => {
    const board = mount();
    const state = createGame({ variant: RULE_VARIANTS.reversi, seed: 7 });
    board.setAttribute("aria-label", "Game preview");
    board.style.width = "60%";
    board.options = { state, draw: { legal: true } };
    board.controls = false;
    board.width = 600;
    board.label = "<img src=x>";
    expect(board.state).toBe(state);
    expect(board.style.width).toBe("600px");
    expect(board.getAttribute("aria-label")).toBe("<img src=x>");
    expect(board.querySelector("img, input")).toBeNull();

    board.width = null;
    board.label = null;
    expect(board.style.width).toBe("60%");
    expect(board.getAttribute("aria-label")).toBe("Game preview");
    expect(board.hasAttribute("role")).toBe(false);
  });

  it("rejects unsupported board settings and restores the last requested language on recovery", () => {
    const board = mount();
    board.lang = "ja-JP";
    board.game = "missing-game";
    expect(board.querySelector('[role="status"]')?.textContent).toBe("Choose a known board game.");

    board.grid = 999;
    board.game = RULE_VARIANTS.freestyle;
    expect(board.querySelector('[role="status"]')?.textContent).toBe("Choose a supported board size.");

    board.seed = -1;
    board.grid = 9;
    expect(board.querySelector('[role="status"]')?.textContent).toBe("Use a whole seed from 0 to 2147483647.");

    board.seed = 7;
    expect(board.state?.settings).toMatchObject({ size: 9, seed: 7 });
    expect(board.querySelector(".nb-step")?.textContent).toBe("0手中0手目");
    expect(board.querySelector('input[type="range"]')?.getAttribute("aria-label")).toBe("棋譜の手順");
  });
});
