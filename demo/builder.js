import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { NARABE_DRAW_OPTION_KEYS, NARABE_EMBED_OPTION_KEYS, NarabeBoard, parseEmbedMoves } from "./dist/element.js";
import { ALL_BOARD_SIZES, RULE_VARIANT_LIST } from "./dist/index.js";
import { NARABE_VERSION } from "./dist/version.js";
import { GAMES } from "./games.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    builderTitle: "Embed builder",
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a board game and moves, preview a position and copy its embed code.",
    name: "Narabe means arranging in Japanese.",
    foot: "The setup is in the link. No personal data is stored.",
    nameLink: "About the name",
    toGallery: "The board games",
    makerBoard: "A board position",
    makerBoardSays: "Show the native board and step through a JSON move record.",
    copyLink: "Copy a link to this position",
    onlyDifferent: "The code includes the game, size and choices that differ from the defaults.",
    badMoves: "Use a JSON array of board moves.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    builderTitle: "埋め込みコードの作成",
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "ゲームと棋譜を選び、局面のプレビューを確認して、ページに埋め込むコードをコピーできます。",
    name: "「並べ」は物を並べることを表す言葉です。",
    foot: "設定はリンクに入ります。個人情報は保存しません。",
    nameLink: "名前について",
    toGallery: "ボードゲームの一覧",
    makerBoard: "盤面",
    makerBoardSays: "盤面を表示し、JSON形式の棋譜を1手ずつ確認できます。",
    copyLink: "この局面へのリンクをコピー",
    onlyDifferent: "コードには、ゲーム、表示の大きさと、初期値と異なる設定が入ります。",
    badMoves: "盤面の手をJSONの配列で指定してください。",
  },
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "board",
  names: {
    board: id,
    ...({
      width: "width",
      label: "title",
      "last-move": "lastMove",
      "winning-line": "winningLine",
      forbidden: "forbidden",
      legal: "legal",
    }[id]
      ? {
          draw: {
            width: "width",
            label: "title",
            "last-move": "lastMove",
            "winning-line": "winningLine",
            forbidden: "forbidden",
            legal: "legal",
          }[id],
        }
      : {}),
    ...(id === "moves" ? { mount: "moves" } : {}),
  },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row("game", "choice", ["Game", "Choose one of the native rule sets."], ["ゲーム", "収録されたルールから選びます。"], {
    default: "freestyle",
    choices: RULE_VARIANT_LIST,
    control: "select",
    choiceLabels: Object.fromEntries(
      ["en", "ja", "fr"].map((lang) => [
        lang,
        Object.fromEntries(GAMES.map((game) => [game.key, lang === "ja" ? game.kanji : game.name])),
      ]),
    ),
  }),
  row(
    "grid",
    "choice",
    ["Board cells", "Cells on each side. Fixed-size games use their own board."],
    ["盤の大きさ", "1辺のマス数です。大きさが決まったゲームでは、その盤を使います。"],
    { choices: ALL_BOARD_SIZES.map(String), control: "select" },
  ),
  row("seed", "number", ["Seed", "The starting layout's seed."], ["シード", "最初の配置を決めるシードです。"], {
    default: 0,
    range: { min: 0, max: 2147483647, step: 1 },
  }),
  row(
    "moves",
    "text",
    ["Moves", 'A JSON array such as [{"row":7,"col":7}].'],
    ["棋譜", '[{"row":7,"col":7}]のようなJSONの配列です。'],
  ),
  row(
    "step",
    "number",
    ["Replay step", "A position index; leave blank for the last position."],
    ["棋譜の手数", "局面の番号です。空欄では最後の局面を表示します。"],
    { range: { min: 0, max: 1000, step: 1 } },
  ),
  ...["last-move", "winning-line", "forbidden", "legal", "controls"].map((id, at) =>
    row(
      id,
      "boolean",
      [
        ["Last move", "Mark the last move."],
        ["Winning line", "Ring the winning line."],
        ["Forbidden moves", "Cross forbidden points."],
        ["Legal moves", "Dot legal moves."],
        ["Replay controls", "Show previous/next buttons and the step slider."],
      ][at],
      [
        ["最後の手", "最後の手に印を付けます。"],
        ["勝ちの並び", "勝ちの並びに印を付けます。"],
        ["禁じ手", "禁じ手の位置に印を付けます。"],
        ["打てる手", "打てる位置に印を付けます。"],
        ["棋譜の操作", "前後のボタンと手順のスライダーを表示します。"],
      ][at],
      { default: ["last-move", "winning-line", "controls"].includes(id) },
    ),
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  row(
    "lang",
    "choice",
    ["Language", "Controls and spoken board positions."],
    ["読み上げる言語", "操作ボタンと局面の読み上げに使います。"],
    { choices: ["en", "ja", "fr"] },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = { "draw.selected": "Selected-piece coordinates belong to host drawing options." };
for (const name of ["state", "settings", "choices", "clocked", "draw", "onChange"])
  leftOut[`mount.${name}`] = "Structured host state, native engine/drawing options and callbacks belong to options.";
let mounted;
const panel = document.getElementById("bld-embed");
const copy = panel.shadowRoot.querySelector('[part="copy"]');
const page = globalThis.familyLanguage({
  id: "narabe",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
const builder = familyEmbedBuilder({
  id: "narabe",
  packageName: "@johnmorrisdotca/narabe",
  major: NARABE_VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/narabe/",
  title: "Narabe · board position",
  titleJa: "盤面の埋め込み",
  credits: ({ lang }) =>
    lang === "ja" ? "Narabe パッケージ（MIT）の盤面です。" : "A board from the Narabe package (MIT).",
  options,
  leftOut,
  groups: { board: { en: "The position", ja: "局面の設定" } },
  makers: {
    board: {
      names: "board",
      element: "board",
      tag: "narabe-board",
      embed: "embed/",
      required: ["game", "size"],
      description: "makerBoardSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) => heights[key(settings)] ?? 900,
    },
  },
  code: ({ maker, format, settings }) => {
    if (parseEmbedMoves(settings.moves ?? null) === null) return null;
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, { ...settings, lang: page.lang });
    return undefined;
  },
});
const embedAddress = builder.embedAddress;
builder.embedAddress = (list, settings, maker) =>
  embedAddress(list, { ...settings, lang: settings.lang ?? page.lang }, maker);
builder.validateCoverage({
  board: NarabeBoard.observedAttributes,
  mount: NARABE_EMBED_OPTION_KEYS,
  draw: NARABE_DRAW_OPTION_KEYS,
});
mounted = builder.mount({
  words,
  language: () => page,
  initial: {
    board: {
      game: "freestyle",
      size: "medium",
      lang: page.lang,
      moves: JSON.stringify([
        { row: 7, col: 7 },
        { row: 7, col: 8 },
        { row: 8, col: 7 },
      ]),
    },
  },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    const invalid = parseEmbedMoves(settings.moves ?? null) === null;
    panel.toggleAttribute("data-invalid", invalid);
    copy.disabled = invalid;
    if (invalid) {
      note.textContent = say("badMoves");
      return {
        destroy() {
          // A rejected record never mounted a board.
        },
      };
    }
    const board = globalThis.document.createElement("narabe-board");
    for (const [name, value] of attrs) board.setAttribute(name, value);
    board.addEventListener("narabe-load", () => {
      heights[key(settings)] = Math.ceil(board.getBoundingClientRect().height) + 120;
      mounted?.refreshCode();
    });
    stage.append(board);
    return {
      destroy() {
        board.remove();
      },
    };
  },
});

// The builder can disable Copy during the capture phase of the same click.
panel.addEventListener(
  "click",
  (event) => {
    if (copy.disabled && event.composedPath().includes(copy)) event.stopPropagation();
  },
  true,
);

function docsLink() {
  const href = page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html";
  panel.setAttribute("docs-href", href);
  for (const link of document.querySelectorAll('[data-say="pageDocs"]')) {
    link.setAttribute("href", href);
  }
}
docsLink();
