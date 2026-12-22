import { OPENING_RULES, PLACEMENTS, RULE_VARIANT_LIST, RULE_VARIANTS, WIN_LENGTH, WRAP_MODES } from "./constants.ts";
import { type GameTagId, TAGS } from "./gameTags.data.ts";
import type { RuleVariant, VariantSpec } from "./types.ts";
import { boardSizesFor, defaultBoardFor, VARIANT_SPECS } from "./variantSpecs.ts";

export { type GameTag, type GameTagId, TAGS } from "./gameTags.data.ts";

/** A variant's native ID, board sizes and searchable rule tags.
 *
 * @example
 * ```ts
 * import { GAME_CATALOGUE, type GameCatalogueEntry } from "@johnmorrisdotca/narabe/catalogue";
 * const game: GameCatalogueEntry | undefined = GAME_CATALOGUE.find(({ variant }) => variant === "go");
 * console.log(game?.tags);
 * ```
 */
export type GameCatalogueEntry = Readonly<{
  variant: RuleVariant;
  sizes: readonly number[];
  defaultSize: number;
  tags: readonly GameTagId[];
}>;

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

function tagsFor(spec: VariantSpec): GameTagId[] {
  const tags = new Set<GameTagId>();
  const add = (tag: GameTagId) => {
    for (let id: GameTagId | undefined = tag; id !== undefined && !tags.has(id); id = parents.get(id)) tags.add(id);
  };
  const race = spec.camps || spec.chineseCheckers || spec.movers === "breakthrough";
  const connection = spec.connects || spec.movers === "linesOfAction";
  const alignment = !(spec.go || spec.flips || spec.checkers || race || connection || spec.movers !== null);

  // Spec rows for non-line games also carry a default win length. Use it only in line games.
  if (alignment) add((spec.winLength ?? WIN_LENGTH) === WIN_LENGTH ? "five-in-a-row" : "alignment");
  if (spec.placement !== PLACEMENTS.free) add("drop");
  if (spec.flips) add("flipping");
  if (spec.checkers) add("jumping-capture");
  if (spec.captures || spec.go || spec.mills || spec.movers === "breakthrough" || spec.movers === "linesOfAction")
    add("capture");
  if (spec.pieces !== null || spec.checkers || spec.movers !== null) add("movement");
  if (race) add("race");
  if (connection) add("connection");
  if (spec.go) add("territory");
  if (spec.misere) add("misere");
  if (spec.deadSquares > 0 || spec.movers === "amazons") add("obstacles");
  if (spec.wrap !== WRAP_MODES.none) add("wraparound");
  if (spec.openings.some((opening) => opening !== OPENING_RULES.free)) add("opening-protocol");
  return [...tags].sort();
}

/** All built-in games in rule-variant order, with their supported board sizes and inherited tags.
 *
 * @example
 * ```ts
 * import { GAME_CATALOGUE } from "@johnmorrisdotca/narabe/catalogue";
 * console.log(GAME_CATALOGUE.find(({ variant }) => variant === "go"));
 * ```
 */
export const GAME_CATALOGUE: readonly GameCatalogueEntry[] = RULE_VARIANT_LIST.map((variant) => ({
  variant,
  sizes: boardSizesFor(variant),
  defaultSize: defaultBoardFor(variant),
  tags: tagsFor(VARIANT_SPECS[variant]),
}));

/** Filters for the game catalogue. Text and board size combine with any of the requested tag IDs.
 *
 * @example
 * ```ts
 * import { findGames, type GameQuery } from "@johnmorrisdotca/narabe/catalogue";
 * const query: GameQuery = { tag: ["territory", "connection"], size: 13 };
 * console.log(findGames(query));
 * ```
 */
export type GameQuery = Readonly<{
  text?: string;
  tag?: GameTagId | readonly GameTagId[];
  size?: number;
}>;

function words(text: string): string[] {
  return (
    text
      .normalize("NFKD")
      .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
      .normalize("NFC")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .toLowerCase()
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}

const tagWords = new Map(
  TAGS.map(({ id, en, ja, fr, reading, search }) => [
    id,
    [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr].flatMap(words),
  ]),
);

const searchIndex = GAME_CATALOGUE.map((game) => {
  const idWords = words(game.variant);
  return {
    game,
    id: idWords.join(""),
    idWords: new Set(idWords),
    allWords: new Set([...idWords, ...game.tags.flatMap((tag) => tagWords.get(tag) ?? [])]),
  };
});

// Put the usual examples of the main rule families ahead of their close variants in broad searches.
const representatives = new Set<RuleVariant>([
  RULE_VARIANTS.freestyle,
  RULE_VARIANTS.ninuki,
  RULE_VARIANTS.dropFour,
  RULE_VARIANTS.tictactoe,
  RULE_VARIANTS.obstacleFive,
  RULE_VARIANTS.twistFive,
  RULE_VARIANTS.reversi,
  RULE_VARIANTS.halma,
  RULE_VARIANTS.hex,
  RULE_VARIANTS.checkers,
  RULE_VARIANTS.go,
]);

/** Find games by their rule IDs or by tag labels, readings and search terms in any of the three languages.
 *
 * @param query - Search text, filters, or both. Every text word must match. Omit text to browse in catalogue order.
 * @returns All matching games, with exact IDs first and representative games first among tag matches.
 * @example
 * ```ts
 * import { findGames } from "@johnmorrisdotca/narabe/catalogue";
 * console.log(findGames("territory games").map(({ variant }) => variant)); // ["go"]
 * ```
 */
export function findGames(query: string | GameQuery = {}): GameCatalogueEntry[] {
  const { text, size, tag } = typeof query === "string" ? { text: query } : query;
  const parts = words(text ?? "");
  const idQuery = parts.join("");
  const tags = typeof tag === "string" ? [tag] : tag;
  const matches = [];
  for (const entry of searchIndex) {
    const { game, id, idWords, allWords } = entry;
    if (size !== undefined && !game.sizes.includes(size)) continue;
    if (tags !== undefined && !tags.some((id) => game.tags.includes(id))) continue;
    if (parts.length === 0 || id === idQuery) matches.push({ game, rank: 0 });
    else if (parts.every((word) => idWords.has(word))) matches.push({ game, rank: 1 });
    else if (parts.every((word) => allWords.has(word)))
      matches.push({ game, rank: representatives.has(game.variant) ? 2 : 3 });
  }
  return matches.sort((a, b) => a.rank - b.rank).map(({ game }) => game);
}

/** Count games once per tag, including parent tags, across the whole catalogue or a filtered set of games.
 *
 * @param query - The same search or filters accepted by `findGames`.
 * @returns Counts keyed by tag ID. Tags without any matching games are omitted.
 * @example
 * ```ts
 * import { facets } from "@johnmorrisdotca/narabe/catalogue";
 * console.log(facets({ tag: "jumping-capture" }).tags.capture);
 * ```
 */
export function facets(query?: string | GameQuery): { tags: Partial<Record<GameTagId, number>> } {
  const tags: Partial<Record<GameTagId, number>> = {};
  for (const game of findGames(query)) {
    for (const id of game.tags) tags[id] = (tags[id] ?? 0) + 1;
  }
  return { tags };
}
