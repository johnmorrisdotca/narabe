import "@johnmorrisdotca/narabe/element/define";

const board = document.createElement("narabe-board");
for (const [name, value] of Object.entries({
  game: "freestyle",
  grid: "9",
  moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.querySelector("#narabe")!.append(board);
