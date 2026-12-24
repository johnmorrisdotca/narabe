import "@johnmorrisdotca/narabe/element/define";
import { createElement } from "react";

export function Board() {
  return createElement("narabe-board", {
    game: "freestyle",
    grid: "9",
    moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
    width: "480",
    lang: "en",
  });
}
