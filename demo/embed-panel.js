// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import * as N from "./dist/index.js";
import { GROUPS } from "./games.js";
import { boardAttributes, embedAddress, snippet, USUAL } from "./snippets.js";

const panel = document.getElementById("embed-panel");
const options = document.getElementById("embed-options");
const gameList = document.getElementById("embed-game");
const grids = document.getElementById("embed-grid");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL, position: "few" };

const usualGrid = (game) => (game === "freestyle" || game === N.RULE_VARIANTS.go ? 9 : N.defaultBoardFor(game));

/** A few moves of the chosen game, each the middle one of what the rules allow. */
function fewMoves(game, grid) {
  const middle = (list) => list[Math.floor(list.length / 2)];
  let state = N.createGame({ variant: game, size: grid, seed: 0 });
  // Five in a row opens on three stones in the centre.
  if (game === USUAL.game) {
    const centre = Math.floor(grid / 2);
    return [
      { row: centre, col: centre },
      { row: centre, col: centre + 1 },
      { row: centre + 1, col: centre },
    ];
  }
  for (let turn = 0; turn < 3; turn += 1) {
    const before = state;
    const turns = N.turnChoices(state);
    if (turns?.kind === N.TURN_CHOICE_KINDS.move) {
      const from = state.chainAt ?? middle(turns.pieces);
      state = N.movePiece(state, from, middle(N.pieceMoves(state, from)));
    } else if (N.piecePlacements(state).length > 0) state = N.placePiece(state, middle(N.piecePlacements(state)));
    else if (N.legalPoints(state).length > 0) state = N.playMove(state, middle(N.legalPoints(state)));
    if (N.canTwist(state)) state = N.twistBoard(state, 0, true);
    if (state === before) break;
  }
  // The element's move reader refuses a "shoot" kind (Amazons); replay reads the shot from the position without it.
  return state.moves.map((move) => {
    if (move.kind !== "shoot") return move;
    const { kind: _shoot, ...shot } = move;
    return shot;
  });
}

function now() {
  const { position, ...rest } = choices;
  return { ...rest, moves: position === "empty" ? [] : fewMoves(choices.game, choices.grid), lang: lang() };
}

function fillGames() {
  gameList.replaceChildren(
    ...GROUPS.map((group) => {
      const optgroup = document.createElement("optgroup");
      optgroup.label = lang() === "ja" ? group.nameJa : group.name;
      for (const game of group.games) optgroup.append(new Option(lang() === "ja" ? game.kanji : game.name, game.key));
      return optgroup;
    }),
  );
  gameList.value = choices.game;
}

function fillGrids() {
  grids.replaceChildren(
    ...N.boardSizesFor(choices.game).map((size) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = String(size);
      button.setAttribute("aria-pressed", String(size === choices.grid));
      button.addEventListener("click", () => {
        choices.grid = size;
        fillGrids();
        refresh();
      });
      return button;
    }),
  );
}

/** The picture the code makes: the board itself. */
function preview() {
  const board = document.createElement("narabe-board");
  for (const [name, value] of Object.entries(boardAttributes(now())))
    if (name !== "width") board.setAttribute(name, value);
  return board;
}

function refreshOpen() {
  panel.openHref = embedAddress({ ...now(), size: panel.size }, "");
}

function refresh() {
  panel.setAttribute("lang", lang());
  for (const button of options.querySelectorAll('[data-choice="position"] button'))
    button.setAttribute("aria-pressed", String(button.dataset.value === choices.position));
  for (const button of options.querySelectorAll("[data-toggle]"))
    button.setAttribute("aria-pressed", String(choices[button.dataset.toggle]));
  refreshOpen();
  panel.update();
}

gameList.addEventListener("change", () => {
  choices.game = gameList.value;
  choices.grid = usualGrid(choices.game);
  fillGrids();
  refresh();
});
for (const button of options.querySelectorAll('[data-choice="position"] button'))
  button.addEventListener("click", () => {
    choices.position = button.dataset.value;
    refresh();
  });
for (const button of options.querySelectorAll("[data-toggle]"))
  button.addEventListener("click", () => {
    choices[button.dataset.toggle] = !choices[button.dataset.toggle];
    refresh();
  });

panel.addEventListener("kazoku-embedchange", (event) => {
  if (event.detail.reason === "size") refreshOpen();
});
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () =>
  lang() === "ja" ? "Narabe は MIT ライセンスのオープンソースです。" : "Narabe is open source under the MIT licence.";
new MutationObserver(() => {
  fillGames();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang"] });
fillGames();
fillGrids();
refresh();
