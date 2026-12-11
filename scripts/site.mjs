// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference, each put together
// from the family's shared header and footer (scripts/family-template.mjs, which every package shares unchanged)
// and this package's own body, the two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { apiBody } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "narabe";
const ALT =
  "Narabe: three games in progress on its boards, Go on nine by nine, the star of Chinese Checkers and the rhombus of Hex.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23dcb67a'/%3E%3Ccircle cx='11' cy='16' r='7' fill='%231d1b19'/%3E%3Ccircle cx='22' cy='16' r='7' fill='%23fbfaf6' stroke='%231d1b19'/%3E%3C/svg%3E`;
const frame = ({ title, description, links, body, scripts, head = "" }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Narabe 並べ — Board game rules engine: gomoku, Reversi, Go, checkers", ogDescription: "Pick any of fifty-two abstract board games and play it on one screen, on one rules engine." })}
    ${head}<link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="narabe.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
${body}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["narabe.css", "page.js", "games.js"]) cpSync(`demo/${file}`, `site/${file}`);
// The demo, builder and generated docs all read this palette. Dark mode keeps the family's muted colour.
const familyCss = readFileSync("demo/family.css", "utf8");
writeFileSync("site/family.css", `${familyCss.slice(familyCss.indexOf("\n") + 1)}\n:root { --muted: #62675f; }\n`);
cpSync("dist", "site/dist", { recursive: true });

writeFileSync(
  "site/index.html",
  frame({
    title: "Narabe 並べ — Board game rules engine: gomoku, Reversi, Go, checkers",
    description:
      "Pick any of fifty-two abstract board games and play it on one screen: gomoku, renju, Connect Four, Reversi, Hex, Go, Halma, Chinese Checkers, checkers and draughts. Every rule runs on Narabe, a TypeScript rules engine. In English and Japanese.",
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
    body: readFileSync("demo/body.html", "utf8").replace("__UNREVIEWED__", familyUnreviewed({ id })).trimEnd(),
    scripts: `<script type="module" src="page.js"></script>`,
    head: `${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}\n    `,
  }),
);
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
          en: words("Every export of every entry point, with its signature and its doc comment. Made from the source when the site is built, so it cannot fall behind the code.", "The games", "Narabe is Japanese for “line them up”: the verb in gomoku-narabe, five in a row.", "About the name", "Made by John Morris for Itsutsu."),
          ja: words("すべてのエントリポイントのすべてのエクスポートを、シグネチャとドキュメントコメントつきで載せています。サイトをビルドするときにソースから作るので、コードとずれません。", "ゲーム", "「並べ」は、五目並べの「並べ」。石を並べる、という意味です。", "名前について（英語）", "John Morris が Itsutsu のために作りました。"),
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
  builderHead: familyHead({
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
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8").replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css", "games.js"]) cpSync(`demo/${file}`, `site/${file}`);
