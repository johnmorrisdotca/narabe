// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference, each put together
// from Kazoku UI's shared header, footer and stylesheet
// and this package's own pages, the two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { apiBody } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "narabe";
const ALT =
  "Narabe: three games in progress on its boards, Go on nine by nine, the star of Chinese Checkers and the rhombus of Hex.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23dcb67a'/%3E%3Ccircle cx='11' cy='16' r='7' fill='%231d1b19'/%3E%3Ccircle cx='22' cy='16' r='7' fill='%23fbfaf6' stroke='%231d1b19'/%3E%3C/svg%3E`;
const HEADER = {
  en: {
    name: "Narabe 並べ",
    what: "Board games on one screen",
    description: "Play fifty-two abstract board games, drawn and judged by one rules engine.",
  },
  ja: {
    name: "並べ Narabe",
    what: "ひとつの画面で遊ぶボードゲーム",
    description: "52種類の盤上ゲームを、ひとつのルールエンジンで遊べます。",
  },
};
const BUILDER_HEADER = {
  en: {
    name: "Narabe 並べ",
    what: "Embed builder",
    description: "Choose a board game and moves, preview a position and copy its embed code.",
  },
  ja: {
    name: "並べ Narabe",
    what: "埋め込みコードの作成",
    description: "ゲームと棋譜を選び、局面のプレビューを確認して、ページに埋め込むコードをコピーできます。",
  },
};
const API_HEADER = {
  en: {
    name: "Narabe 並べ",
    what: "API reference",
    description: "Every export of the Narabe package, with its signature and its documentation.",
  },
  ja: {
    name: "並べ Narabe",
    what: "API リファレンス",
    description: "Narabe パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Boards and stones are drawn by the package itself (MIT)."],
      ja: ["盤と石は、このパッケージ（MIT）が描いています。"],
    },
    { href: "https://github.com/johnmorrisdotca/narabe/blob/main/LICENSE" },
  );
const frame = ({ title, description, links, body, scripts }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Narabe 並べ — Board game rules engine: gomoku, Reversi, Go, checkers", ogDescription: "Pick any of fifty-two abstract board games and play it on one screen, on one rules engine." })}
    <link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="narabe.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
      ${pageHeaderHtml(API_HEADER)}
${body}
      ${credits()}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    <script type="module" src="page-frame.js"></script>
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["narabe.css", "page.js", "games.js"]) cpSync(`demo/${file}`, `site/${file}`);
// The demo, builder and generated docs all read this palette. Dark mode keeps the family's muted colour.
writeFileSync("site/family.css", `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n:root { --muted: #62675f; }\n`);
cpSync("dist", "site/dist", { recursive: true });

// The pages are demo/index.html, demo/builder.html and demo/embed/index.html; each <!-- family:key --> and <!--frame:key-->
// in them is replaced by the text below.
const filled = (file, parts, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => parts[key])
    .replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frameParts[key]);
const parts = {
  head: familyHead({
    id,
    title: "Narabe 並べ — Board game rules engine: gomoku, Reversi, Go, checkers",
    description:
      "Pick any of fifty-two abstract board games and play it on one screen: gomoku, renju, Connect Four, Reversi, Hex, Go, Halma, Chinese Checkers, checkers and draughts. Every rule runs on Narabe, a TypeScript rules engine. In English and Japanese.",
    ogTitle: "Narabe 並べ — Board game rules engine: gomoku, Reversi, Go, checkers",
    ogDescription: "Pick any of fifty-two abstract board games and play it on one screen, on one rules engine.",
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>
    <script type="module" src="embed-panel.js"></script>`,
};
writeFileSync("site/index.html", filled("index.html", parts, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");

const api = apiBody();
writeFileSync(
  "site/api.html",
  frame({
    title: "Narabe API reference: every export, with its signature",
    description:
      "The API reference of the Narabe package: every export of every entry point, with its signature and its documentation, made from the source.",
    links: [{ href: "./", say: "pageBack" }],
    body: `      ${api.html}\n      ${familyUnreviewed({ id })}`,
    scripts: `<script type="module">
      const words = (pitch, back, name, nameLink, foot) => ({ pitch, pageBack: back, name, nameLink, foot });
      familyLanguage({
        id: "narabe",
        words: {
          en: words("Every export of every entry point, with its signature and its doc comment.", "The games", "Narabe is Japanese for “line them up”: the verb in gomoku-narabe, five in a row.", "About the name", "Made by John Morris for Itsutsu."),
          ja: words("すべてのエントリポイントのすべてのエクスポートを、シグネチャとドキュメントコメントつきで載せています。", "ゲーム", "「並べ」は、五目並べの「並べ」。石を並べる、という意味です。", "名前について（英語）", "John Morris が Itsutsu のために作りました。"),
        },
      });
    </script>`,
  }),
);
console.log(`site/ is ready (${api.total} exports in api.html): serve it, or let the Pages workflow publish it.`);

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Narabe · build a board position embed",
    description: "Choose a game and moves, preview the board and copy its embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  filled("builder.html", builderParts, { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() }),
);
cpSync("demo/embed", "site/embed", { recursive: true });
const embedCredits = pageCreditsHtml(
  {
    en: ["A board from the Narabe package (MIT)."],
    ja: ["Narabe パッケージ（MIT）の盤面です。"],
  },
  { href: "https://johnmorrisdotca.github.io/narabe/", embed: true },
);
writeFileSync("site/embed/index.html", filled("embed/index.html", {}, { credits: embedCredits }));
for (const file of ["builder.js", "builder.css", "games.js"]) cpSync(`demo/${file}`, `site/${file}`);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  external: ["./dist/*", "./games.js"],
});
