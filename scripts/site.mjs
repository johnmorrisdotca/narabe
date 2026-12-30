// Builds the demo and embed pages. The docs build supplies the API reference.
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
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "narabe";
const ALT =
  "Narabe: three games in progress on its boards, Go on nine by nine, the star of Chinese Checkers and the rhombus of Hex.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23dcb67a'/%3E%3Ccircle cx='11' cy='16' r='7' fill='%231d1b19'/%3E%3Ccircle cx='22' cy='16' r='7' fill='%23fbfaf6' stroke='%231d1b19'/%3E%3C/svg%3E`;
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
const cards = process.env.FAMILY_CARDS;
const footer = familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href, cards });

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["narabe.css", "page.js", "games.js"]) cpSync(`demo/${file}`, `site/${file}`);
// Keep the footer links at the same touch height on the demo and the docs.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}

.fam-foot .fam-kinds li a { min-height: var(--control-height); }
`,
);
cpSync("dist", "site/dist", { recursive: true });

// The pages are demo/index.html, demo/builder.html and demo/embed/index.html; each <!-- family:key --> and <!--frame:key-->
// in them is replaced by the text below.
const filled = (file, parts, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (match, key) => parts[key] ?? match)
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
  styles: `<link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="narabe.css" />`,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer,
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="embed-panel.js"></script>`,
};
const page = withFamilyTabs(filled("index.html", parts, {}), { id, api: "api.html", cards });
writeFileSync("site/index.html", page);
publishThumbnails(".", "site");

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
  header: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: parts.unreviewed,
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  filled("builder.html", builderParts, { header: builderParts.header, credits: footer }),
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
cpSync("demo/builder.css", "site/builder.css");

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  entryPoints: ["demo/builder.js"],
  outfile: "site/builder.js",
  external: ["./dist/*", "./games.js", "./family-embed-builder.js"],
});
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
