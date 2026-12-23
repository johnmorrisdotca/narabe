// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/narabe/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/narabe@1/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/narabe/element/define";

export const USUAL = {
  game: "freestyle",
  grid: 9,
  moves: [
    { row: 4, col: 4 },
    { row: 4, col: 5 },
    { row: 5, col: 4 },
  ],
  lastMove: true,
  legal: false,
  controls: true,
  size: 480,
  lang: "en",
};

/** The board's attributes for these choices: only what differs from the element's own behaviour is written. */
export function boardAttributes({ game, grid, moves, lastMove, legal, controls, size, lang }) {
  return {
    game,
    grid: String(grid),
    ...(moves.length > 0 ? { moves: JSON.stringify(moves) } : {}),
    ...(lastMove ? {} : { "last-move": "false" }),
    ...(legal ? { legal: "true" } : {}),
    ...(controls ? {} : { controls: "false" }),
    width: String(size),
    lang,
  };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  return `${base}embed/?${new URLSearchParams(boardAttributes(choices))}`;
}

export const frameHeight = (size) => size + 150;

const tag = (choices) => {
  const attributes = Object.entries(boardAttributes(choices)).map(([name, value]) =>
    name === "moves" ? `  ${name}='${value}'` : `  ${name}="${value}"`,
  );
  return `<narabe-board\n${attributes.join("\n")}\n></narabe-board>`;
};

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(boardAttributes(choices))
    .map(([name, value]) => {
      const key = name.includes("-") ? `"${name}"` : name;
      return `${pad}${key}: ${name === "moves" ? `'${value}'` : `"${value}"`},`;
    })
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
${tag(choices)}`;

const module = (choices) => `import "${DEFINE}";

const board = document.createElement("narabe-board");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  board.setAttribute(name, value);
document.querySelector("#narabe")!.append(board);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Board() {
  return createElement("narabe-board", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `<script setup lang="ts">
import "${DEFINE}";

const board = {
${object(choices, "  ")}
};
</script>

<template>
  <narabe-board v-bind="board"></narabe-board>
</template>`;

const svelte = (choices) => `<script lang="ts">
  import "${DEFINE}";

  const board = {
${object(choices, "    ")}
  };
</script>

<narabe-board {...board}></narabe-board>`;

const angular = (choices) => `import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "${DEFINE}";

@Component({
  selector: "app-board",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<narabe-board
${Object.keys(boardAttributes(choices))
  .map((name) => `    [attr.${name}]="board['${name}']"`)
  .join("\n")}
  ></narabe-board>\`,
})
export class BoardComponent {
  board = {
${object(choices, "    ")}
  };
}`;

const iframe = (choices, base) => `<iframe
  src="${embedAddress(choices, base).replace(/&/g, "&amp;")}"
  title="Narabe: ${choices.game}"
  width="${choices.size}"
  height="${frameHeight(choices.size)}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

const WRITERS = { html, module, react, vue, angular, svelte, iframe };

export const snippet = (kind, choices, base = SITE) => WRITERS[kind](choices, base);
