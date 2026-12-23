import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/narabe/element/define";

@Component({
  selector: "app-board",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<narabe-board
    [attr.game]="board['game']"
    [attr.grid]="board['grid']"
    [attr.moves]="board['moves']"
    [attr.width]="board['width']"
    [attr.lang]="board['lang']"
  ></narabe-board>`,
})
export class BoardComponent {
  board = {
    game: "freestyle",
    grid: "9",
    moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
    width: "480",
    lang: "en",
  };
}
