import { describe, expect, it } from "vitest";
import { GAMES } from "../demo/games.js";
import { facets, findGames, GAME_CATALOGUE, TAGS } from "./catalogue.ts";
import { runCli } from "./cli.ts";
import { boardSizesFor, createGame, defaultBoardFor, RULE_VARIANT_LIST } from "./index.ts";

const variants = (games) => games.map(({ variant }) => variant);
const tagsById = new Map(TAGS.map((tag) => [tag.id, tag]));

describe("the game catalogue", () => {
  it("covers every rules variant and demo game with the engine's own sizes", () => {
    expect(variants(GAME_CATALOGUE)).toEqual(RULE_VARIANT_LIST);
    expect(GAMES.map(({ key }) => key).sort()).toEqual([...RULE_VARIANT_LIST].sort());
    for (const { variant, sizes, defaultSize } of GAME_CATALOGUE) {
      expect(sizes, variant).toEqual(boardSizesFor(variant));
      expect(defaultSize, variant).toBe(defaultBoardFor(variant));
    }
  });

  it("has distinct IDs, localized terms and an acyclic hierarchy", () => {
    expect(tagsById.size).toBe(TAGS.length);
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      for (const locale of ["en", "ja", "fr"]) {
        expect(tag[locale].trim()).not.toBe("");
        expect(tag.search[locale].length).toBeGreaterThan(0);
        for (const term of tag.search[locale]) expect(term.trim()).not.toBe("");
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = tagsById.get(parent).parent) {
        expect(tagsById.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("assigns known, sorted tags with parents to every game and uses every tag", () => {
    const used = new Set();
    for (const { variant, tags } of GAME_CATALOGUE) {
      expect(tags.length, variant).toBeGreaterThan(0);
      expect([...new Set(tags)].sort(), variant).toEqual(tags);
      for (const id of tags) {
        expect(tagsById.has(id), id).toBe(true);
        const { parent } = tagsById.get(id);
        if (parent !== undefined) expect(tags, variant).toContain(parent);
        used.add(id);
      }
    }
    expect([...used].sort()).toEqual([...tagsById.keys()].sort());
  });
});

describe("finding games by kind", () => {
  it("indexes every label, ID, reading and alternate spelling in all three languages", () => {
    for (const { id, en, ja, fr, reading, search } of TAGS) {
      const tagged = findGames({ tag: id });
      for (const text of [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr]) {
        expect(findGames({ text, tag: id }), text).toEqual(expect.arrayContaining(tagged));
      }
    }
  });

  it("finds the requested kinds and distinguishes their rules", () => {
    expect(variants(findGames("territory games"))).toEqual(["go"]);
    const jumps = variants(findGames("capture by jumping"));
    expect(jumps).toEqual([
      "checkers",
      "internationalDraughts",
      "brazilianDraughts",
      "canadianCheckers",
      "russianDraughts",
      "poolCheckers",
    ]);
    expect(variants(findGames("PRISES PAR SAUT"))).toEqual(jumps);
    expect(variants(findGames("五目並べ系"))).toEqual(expect.arrayContaining(["freestyle", "renju", "hexFive"]));
    expect(variants(findGames("ごもくならべ"))).not.toContain("connect6");
    expect(variants(findGames("ごもくならべ"))).not.toContain("dropFour");
    expect(variants(findGames("regles d'ouverture"))).toContain("renju");
  });

  it("ranks exact IDs first, matches words across IDs and tags, and handles empty and unknown text", () => {
    expect(variants(findGames("hex"))).toEqual(["hex", "hexFive"]);
    expect(variants(findGames("DROP_FOUR"))[0]).toBe("dropFour");
    expect(variants(findGames("russian capture"))).toEqual(["russianDraughts"]);
    expect(variants(findGames("alignment")).slice(0, 3)).toEqual(["freestyle", "ninuki", "obstacleFive"]);
    expect(findGames("   ")).toEqual(GAME_CATALOGUE);
    expect(findGames("quetzalfloop")).toEqual([]);
  });

  it("combines text, size and any requested tag and counts parents once", () => {
    expect(variants(findGames({ tag: ["connection", "territory"], size: 13 }))).toEqual(["hex", "go"]);
    expect(variants(findGames({ text: "capture", tag: ["jumping-capture", "territory"], size: 9 }))).toEqual(["go"]);
    expect(findGames({ tag: [] })).toEqual([]);
    expect(facets({ tag: "jumping-capture" }).tags).toEqual({ capture: 6, "jumping-capture": 6, movement: 6 });
    expect(facets("quetzalfloop").tags).toEqual({});
    for (const { id } of TAGS) expect(facets().tags[id]).toBe(findGames({ tag: id }).length);
  });

  it("searches from the game-list command with the usual list shape", () => {
    const run = (...args) => runCli(["games", ...args, "--json"]);
    const all = run();
    expect(all.code).toBe(0);
    const { games } = JSON.parse(all.out);
    expect(games.map(({ game }) => game)).toEqual(RULE_VARIANT_LIST);
    for (const { game, size } of games) expect(size, game).toBe(createGame({ variant: game }, 0).settings.size);
    expect(games).toContainEqual({ game: "go", sizes: [9, 13, 19], size: 19 });
    expect(JSON.parse(run("territory", "games").out).games).toEqual([{ game: "go", sizes: [9, 13, 19], size: 19 }]);
    expect(JSON.parse(run("五目並べ系", "--lang", "fr").out).games[0].game).toBe("freestyle");
    expect(JSON.parse(run("quetzalfloop").out).games).toEqual([]);
  });
});
