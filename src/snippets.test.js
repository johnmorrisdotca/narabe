// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { snippet, USUAL } from "../demo/snippets.js";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/Board.tsx"],
      ["vue", "vue/Board.vue"],
      ["svelte", "svelte/Board.svelte"],
      ["angular", "angular/board.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const chosen = {
      ...USUAL,
      game: "go",
      grid: 13,
      moves: [],
      lastMove: false,
      legal: true,
      controls: false,
      size: 640,
    };
    const code = snippet("html", chosen);
    for (const attribute of [
      'game="go"',
      'grid="13"',
      'legal="true"',
      'last-move="false"',
      'controls="false"',
      'width="640"',
    ])
      expect(code).toContain(attribute);
    expect(code).not.toContain("moves=");
    expect(snippet("iframe", chosen)).toContain("embed/?game=go&amp;grid=13&amp;last-move=false&amp;legal=true");
  });
});
