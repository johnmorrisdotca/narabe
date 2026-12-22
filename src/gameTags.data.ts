const TAG_DEFINITIONS = [
  {
    id: "alignment",
    en: "Alignment",
    ja: "駒を並べる",
    fr: "Alignement",
    reading: "こまをならべる",
    search: { en: ["line games", "in a row"], ja: ["並べる"], fr: ["jeux d’alignement", "en ligne"] },
  },
  {
    id: "capture",
    en: "Capture",
    ja: "駒を取る",
    fr: "Prise",
    reading: "こまをとる",
    search: { en: ["captures", "capturing pieces"], ja: ["駒取り"], fr: ["prises", "capture"] },
  },
  {
    id: "connection",
    en: "Connection",
    ja: "駒をつなぐ",
    fr: "Connexion",
    reading: "こまをつなぐ",
    search: { en: ["connection games", "joining pieces"], ja: ["つなげる"], fr: ["jeux de connexion", "relier"] },
  },
  {
    id: "drop",
    en: "Drop",
    ja: "駒を落とす",
    fr: "Chute de pièces",
    reading: "こまをおとす",
    search: { en: ["drop games", "gravity"], ja: ["落下"], fr: ["gravité", "jeux de chute"] },
  },
  {
    id: "five-in-a-row",
    en: "Five in a row",
    ja: "五目並べ系",
    fr: "Cinq en ligne",
    reading: "ごもくならべけい",
    parent: "alignment",
    search: { en: ["gomoku", "five in a line"], ja: ["五目並べ", "ごもくならべ"], fr: ["aligner cinq pièces"] },
  },
  {
    id: "flipping",
    en: "Flipping",
    ja: "駒を裏返す",
    fr: "Retournement de pièces",
    reading: "こまをうらがえす",
    search: { en: ["disc flipping", "flip discs"], ja: ["ひっくり返す"], fr: ["retourner des pions", "retournement"] },
  },
  {
    id: "jumping-capture",
    en: "Jumping capture",
    ja: "飛び越えて駒を取る",
    fr: "Prise par saut",
    reading: "とびこえてこまをとる",
    parent: "capture",
    search: { en: ["capture by jumping", "jump captures"], ja: ["飛び越しで取る"], fr: ["prises par saut", "sauter pour prendre"] },
  },
  {
    id: "misere",
    en: "Misère",
    ja: "逆ルール",
    fr: "Misère",
    reading: "ぎゃくるうる",
    search: { en: ["misère games", "giveaway"], ja: ["逆の勝ち方", "ぎゃくルール"], fr: ["jeux de misère", "règles inversées"] },
  },
  {
    id: "movement",
    en: "Movement",
    ja: "駒を動かす",
    fr: "Déplacement de pièces",
    reading: "こまをうごかす",
    search: { en: ["moving pieces", "piece movement"], ja: ["駒の移動"], fr: ["déplacer des pions", "déplacement"] },
  },
  {
    id: "obstacles",
    en: "Obstacles",
    ja: "障害物",
    fr: "Obstacles",
    reading: "しょうがいぶつ",
    search: { en: ["obstacle", "blocked squares", "rocks"], ja: ["じゃまなマス"], fr: ["cases bloquées", "obstacle"] },
  },
  {
    id: "opening-protocol",
    en: "Opening protocol",
    ja: "最初の手の決まり",
    fr: "Règle d’ouverture",
    reading: "さいしょのてのきまり",
    search: { en: ["opening protocols", "opening rules", "set openings"], ja: ["初手のルール"], fr: ["règles d’ouverture", "ouverture"] },
  },
  {
    id: "race",
    en: "Race",
    ja: "先にゴールを目指す",
    fr: "Course",
    reading: "さきにごおるをめざす",
    parent: "movement",
    search: { en: ["race games", "racing"], ja: ["駒の競走"], fr: ["jeux de course", "courses"] },
  },
  {
    id: "territory",
    en: "Territory",
    ja: "陣取り",
    fr: "Territoire",
    reading: "じんとり",
    search: { en: ["territory games", "area scoring"], ja: ["陣取りゲーム"], fr: ["jeux de territoire", "contrôle du territoire"] },
  },
  {
    id: "wraparound",
    en: "Wraparound",
    ja: "盤の端がつながる",
    fr: "Bords reliés",
    reading: "ばんのはしがつながる",
    search: { en: ["wrap around", "toroidal", "cylindrical"], ja: ["端と端がつながる"], fr: ["bords joints", "torique", "cylindrique"] },
  },
] as const;

/** The stable identifier for a mechanic or goal in the game catalogue.
 *
 * @example
 * ```ts
 * import type { GameTagId } from "@johnmorrisdotca/narabe/catalogue";
 * const tag: GameTagId = "jumping-capture";
 * console.log(tag);
 * ```
 */
export type GameTagId = (typeof TAG_DEFINITIONS)[number]["id"];

/** A game tag with labels, a Japanese reading, alternate search terms and an optional broader tag.
 *
 * @example
 * ```ts
 * import { TAGS, type GameTag } from "@johnmorrisdotca/narabe/catalogue";
 * const tag: GameTag | undefined = TAGS.find(({ id }) => id === "territory");
 * console.log(tag?.en);
 * ```
 */
export type GameTag = Readonly<{
  id: GameTagId;
  en: string;
  ja: string;
  fr: string;
  reading: string;
  parent?: GameTagId;
  search: Readonly<Record<"en" | "ja" | "fr", readonly string[]>>;
}>;

/** The English, Japanese and French vocabulary used by the game catalogue.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/narabe/catalogue";
 * console.log(TAGS.map(({ id, en }) => [id, en]));
 * ```
 */
export const TAGS: readonly GameTag[] = TAG_DEFINITIONS;
