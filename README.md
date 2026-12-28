<p align="center"><a href="https://johnmorrisdotca.github.io/narabe/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/thumbnail.png" alt="Narabe: three games in progress on its boards, Go on nine by nine, the star of Chinese Checkers and the rhombus of Hex." width="1200"></picture></a></p>

<h1 align="center">Narabe <sub>並べ</sub> — Board game rules engine: gomoku, Reversi, Go, checkers</h1>

<p align="center"><strong>One rules engine for fifty-two abstract board games.</strong><br>
Gomoku and renju, Connect Four, tic-tac-toe, Reversi, Hex, Go, Halma, Chinese Checkers, checkers and five draughts rule sets. Every game is a row of data, every move returns a new state, and nothing depends on anything.</p>

<p align="center"><strong>52種類の盤上ゲームを、1つのルールエンジンで扱います。</strong><br>
五目並べと連珠、四目並べ、三目並べ、リバーシ、Hex、囲碁、Halma、ダイヤモンドゲーム、チェッカー、5種類のドラフツに対応します。どのゲームもデータの1行で、手を打つと新しい局面が返り、依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/narabe/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/narabe/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/narabe"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/narabe?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="52 games" src="https://img.shields.io/badge/games-52-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/narabe/docs/api/main/index.html"><img alt="23.0 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-23.0%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/narabe#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/narabe/"><strong>Play any of them →</strong></a> · <a href="https://johnmorrisdotca.github.io/narabe/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/narabe/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/narabe/api.html">API reference</a> · <a href="#the-games--ゲーム一覧">The 52 games</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, playing renju on a 15 by 15 board sixteen moves in, under the page's header: the game chooser and its settings on the left, the board of black and white stones on a wooden board in the middle and the move list on the right." width="720">
</picture>
<br><em>Renju on a desk, sixteen moves in: the game chooser, the rule, the board and the move list.</em><br><em>パソコンの画面で、16手進んだ連珠。ゲームの選択欄、ルール、盤、手の一覧があります。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: a Hex board of eleven by eleven hexagonal cells with black and white stones part way along two chains, the status line above it and the move list under it." width="220">
</picture>
<br><em>Hex on a phone, in Japanese, in the device's light or dark.</em><br><em>スマートフォンで見る、日本語表示のHex。端末の明るい表示と暗い表示に合わせます。</em>
</td>
</tr>
</table>

*Narabe* means "line them up", as in *gomoku-narabe*, the Japanese name for
five in a row. It began as the rules behind [Itsutsu](https://itsutsu.com), a
site where people play all of these games against each other and against
graded computer players, and it is the same code the site runs.

*Narabe*（並べ）は「並べる」という意味で、五目並べの「並べ」です。もともとは[Itsutsu](https://itsutsu.com)のルールとして作りました。Itsutsuでは、これらのゲームで人と対戦したり、強さを選べるコンピューターと遊んだりできます。サイトで動いているのも同じコードです。

## In 30 seconds / 30秒で使う

```sh
npm install @johnmorrisdotca/narabe    # or pnpm add, or yarn add
```

```ts
import { createGame, playMove, RULE_VARIANTS } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: RULE_VARIANTS.renju, size: 15 });
game = playMove(game, { row: 7, col: 7 });   // Black takes the centre
game.toPlay;                                 // "white"
```

Or, with nothing to install:

インストールせずに試すこともできます。

```sh
npx @johnmorrisdotca/narabe play hex --size 11 --seed 7
```

## Who it is for / 対象

- **Anybody building a board-game site or app.** The rules, legal moves,
  results and records of fifty-two games are done behind one set of
  functions, and `turnChoices` tells a board what to highlight without knowing
  a rule. You draw the board, or take the SVG one.
  **盤上ゲームのサイトやアプリを作る人。** 52種類のゲームのルール、合法手、結果、棋譜を、ひとまとまりの関数で扱えます。`turnChoices`を使うと、盤の側はルールを知らなくても、どこを強調すればよいかが分かります。盤は自分で描くか、SVGの盤を使います。
- **Computer players and research.** Pure functions over plain data, so a
  search can copy a state freely and play a million games in a loop. A bot is
  yours to write; this is what it plays on.
  **コンピューターの打ち手や研究。** 普通のデータに対する副作用のない関数なので、探索は局面を自由にコピーし、ループで100万局打てます。打ち手は自分で作ります。これはその土台です。
- **Teaching and rulebooks.** Each game's rules are a row of data and a few
  modules, with tests beside them, and a second hand-written statement of the
  rules that the simulator checks them against.
  **教材やルールブック。** 各ゲームのルールはデータの1行といくつかのモジュールで、横にテストがあります。手で別に書いたルールもあり、シミュレーターが照合します。

## Features / 機能

- **Fifty-two games, one engine.** Lines, drops, captures, flips, races,
  connections, territory and jumps. Each game is one row in `VARIANT_SPECS`,
  and the engine reads the row's fields rather than the game's name, so games
  that share a mechanism share its code, and a new game is often a new row.
  **52種類のゲームを1つのエンジンで。** 並べる、落とす、取る、返す、競走、つなぐ、地を取る、飛び越す。各ゲームは`VARIANT_SPECS`の1行です。エンジンはゲームの名前ではなく行の項目を読むため、同じ仕組みは同じコードを使い、新しいゲームは多くの場合1行の追加で済みます。
- **Square boards and the hexagon lattice.** Hex's rhombus, a hexagon of
  hexagons and the Chinese Checkers star all live on the same square grid,
  with the lattice's six directions and the cells outside the shape sealed.
  Boards can wrap into a cylinder or a torus, carry dead squares, hotspots
  and wormholes, grow and shrink mid-game, or have gravity from one edge or
  all four.
  **四角の盤と六角形の格子。** Hexのひし形、六角形を並べた六角形、ダイヤモンドゲームの星形は、どれも同じ四角の格子の上にあり、六角形の6方向を使い、形の外のマスを閉じます。盤は、端がつながって筒やドーナツ形になったり、使えないマス、ホットスポット、ワームホールを持ったり、対局中に大きくしたり小さくしたり、1辺か4辺に重力を持たせたりできます。
- **Pure and immutable.** Every function takes a `GameState` and returns a new
  one. An illegal move returns the state it was given, unchanged, so a caller
  can test `next === state` and never needs a try block.
  **副作用がなく、値を書き換えません。** どの関数も`GameState`を受け取り、新しい局面を返します。認められない手では受け取った局面がそのまま返るため、`next === state`で判断でき、tryは不要です。
- **Reproducible.** Anything decided by chance (where the rocks fall, the next
  domino, who opens) comes from a seed stored in the settings. A game is a
  move list, and replaying it through the same engine can never disagree with
  the game that was played.
  **同じ対局を再現できます。** 偶然で決まること（岩の落ちる場所、次のドミノ、最初の手番）は、設定に保存したシードから決めます。ゲームは手の一覧で、同じエンジンで再生すれば実際の対局と食い違いません。
- **The real rules, down to the corners.** Renju's forbidden double three,
  double four and overline for Black; Caro's blocked five; Go's suicide, simple
  ko and area scoring with komi; Reversi's forced pass; forced and maximal
  captures, flying kings, crowning mid-capture, repetition and endgame counts
  across six checkers and draughts rule sets; seven opening protocols (pro,
  long pro, swap, swap2, RIF, Sakata, Tarannikov); handicaps, head starts and
  a draw limit.
  **細かい所まで本来のルール。** 連珠の黒の三々、四々、長連の禁じ手。Caroの両側を止められた五。囲碁の自殺手、コウ、コミ付きの中国式の数え方。リバーシのパス。6種類のチェッカーとドラフツの取りの強制、最も多く取る手、遠くまで動くキング、取りの途中の成り、千日手と終盤の数え方。7種類の序盤ルール（pro、long pro、swap、swap2、RIF、Sakata、Tarannikov）、ハンデ、有利な開始、引き分けの上限があります。
- **Checked twice.** Every game is played to its end, over and over, by a
  simulator that re-checks each move against the rules written out a second
  way, by hand. Hundreds of tests in all.
  **2通りで確認。** シミュレーターがどのゲームも何度も最後まで打ち、各手を、別の方法で手で書いたルールと照合します。テストは全部で数百件あります。
- **Small, typed and dependency-free.** ES modules with full TypeScript types,
  a plain-function core that runs in any browser, Node, Deno or Bun, and an
  optional React hook.
  **小さく、型付きで、依存なし。** 完全なTypeScript型を持つESモジュールです。普通の関数でできた本体は、ブラウザー、Node、Deno、Bunで動きます。Reactフックは任意です。
- **A picture of any position.** `boardSvg(state)` draws it as one SVG string,
  the way its game is traditionally drawn, in colours a page can restyle.
  **どの局面も画像に。** `boardSvg(state)`は、そのゲームの伝統的な描き方で1つのSVG文字列にします。色はページから変えられます。
- **A command line**, `narabe`, that lists the games, draws a starting board,
  plays a game out at random and reads a saved game back through the engine.
  **コマンドライン。** `narabe`は、ゲームの一覧、開始の盤、ランダムな対局、保存したゲームの再生に対応します。

### What's in it / 中身

Each picture is a real board drawn by the package's `boardSvg`, taken from [the demo](https://johnmorrisdotca.github.io/narabe/) with `pnpm screenshots:readme`, in light and dark. The moves are played by the demo's "Random move" button on a seeded random, so the same pictures come again. These are nine of the fifty-two games: [The games](#the-games--ゲーム一覧) lists them all.

どの画像も、パッケージの`boardSvg`で描いた実際の盤です。[デモ](https://johnmorrisdotca.github.io/narabe/)から`pnpm screenshots:readme`で、明るい表示と暗い表示を撮っています。手は、シード付きの乱数を使うデモの「Random move」ボタンで打っているので、同じ画像をもう一度作れます。ここは52種類のうち9種類です。全部は[ゲーム一覧](#the-games--ゲーム一覧)にあります。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/gomoku-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/gomoku-desk-light.webp" alt="Gomoku on a fifteen by fifteen board of crossings: black and white stones scattered after twenty-one random moves on a light wood board." width="300">
</picture>
<br><em><strong>Gomoku</strong> and the other four-and-five-in-a-row games, drawn on the crossings.</em><br><em><strong>五目並べ</strong>など、4つや5つを並べるゲームは交点に描きます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/drop-four-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/drop-four-desk-light.webp" alt="Drop Four on seven columns of six: stones stacked from the bottom of their columns, black and white, in a blue-edged frame." width="300">
</picture>
<br><em><strong>Drop Four</strong> and the gravity games: stones fall to the bottom of a column.</em><br><em><strong>Drop Four</strong>など、重力があるゲームでは石が列の下に落ちます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/reversi-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/reversi-desk-light.webp" alt="Reversi on an eight by eight board of squares, with black and white discs and small green dots on the squares where the next player may play." width="300">
</picture>
<br><em><strong>Reversi</strong>: a stone goes where it brackets the other side's, which flip.</em><br><em><strong>リバーシ</strong>では相手の石を挟むように置き、挟んだ石を返します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/go-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/go-desk-light.webp" alt="Go on a nine by nine board of crossings, with black and white stones in several groups, some touching, and the last move marked." width="300">
</picture>
<br><em><strong>Go</strong>: liberties, capture, ko and area scoring with komi.</em><br><em><strong>囲碁</strong>は呼吸点、石の取り、コウ、コミ付きの地と石の数え方に対応します。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hex-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/hex-desk-light.webp" alt="Hex on an eleven by eleven rhombus of hexagonal cells, black and white stones in two chains, each side's two edges coloured to show where its chain must reach." width="300">
</picture>
<br><em><strong>Hex</strong>: connect your two sides; a rhombus on the hexagon lattice.</em><br><em><strong>Hex</strong>は自分の2辺をつなぎます。六角形の格子のひし形の盤です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/checkers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/checkers-desk-light.webp" alt="Checkers on an eight by eight board of dark and light squares: men of both colours in their camps after seven moves each, the pieces able to move marked." width="300">
</picture>
<br><em><strong>Checkers</strong> and five draughts rule sets: forced captures, kings, flying kings.</em><br><em><strong>チェッカー</strong>と5種類のドラフツ。取りの強制、キング、遠くまで動くキングがあります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/chinese-checkers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/chinese-checkers-desk-light.webp" alt="Chinese Checkers on a six-pointed star of holes on the hexagon lattice, with black and white pieces starting out of their opposite camps and some jumped forward." width="300">
</picture>
<br><em><strong>Chinese Checkers</strong>: a star board; race to fill the opposite point.</em><br><em><strong>ダイヤモンドゲーム</strong>は星形の盤で、反対側の角を先に埋めます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/honeycomb-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/honeycomb-desk-light.webp" alt="Honeycomb, Reversi on a hexagon of hexagons: black and white discs in lines across the board with a sealed empty hexagon in the middle and green dots for the legal moves." width="300">
</picture>
<br><em><strong>Honeycomb</strong>: Reversi with six ways to bracket, and a sealed centre.</em><br><em><strong>Honeycomb</strong>は6方向に挟むリバーシで、中央は使えません。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/twist-five-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/narabe/main/docs/images/twist-five-desk-light.webp" alt="Twist Five on a six by six board cut by thick lines into four quadrants: a few black and white stones, one marked as the last." width="300">
</picture>
<br><em><strong>Twist Five</strong>: place a stone, then turn one quarter of the board.</em><br><em><strong>Twist Five</strong>は石を置いてから、盤の4分の1を回します。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install board-games@npm:@johnmorrisdotca/narabe
```

```ts no-check
import { createGame } from "board-games";
console.log(createGame().settings.variant);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/narabe
```

```sh
pnpm add @johnmorrisdotca/narabe
```

```sh
yarn add @johnmorrisdotca/narabe
```

ES modules with TypeScript types. The engine has no dependencies; the React hook needs React 18 or later. A page with no bundler can import the files from a CDN, naming the major version:

TypeScript型付きのESモジュールです。エンジンに依存パッケージはありません。ReactフックにはReact 18以降が必要です。バンドラーを使わないページでは、メジャーバージョンを指定してCDNから読み込めます。

```html
<script type="module">
  import { createGame, playMove } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/narabe@1/dist/index.js";
</script>
```

### Embed builder / 埋め込みビルダー

[Build a board position](https://johnmorrisdotca.github.io/narabe/builder.html), preview a native game and move record, and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. Choices stay in the URL; embeds read no storage. `<narabe-board game="freestyle" grid="15" size="small">` draws the starting board. Set `moves` to a JSON move array and `step` to inspect a replay position.

[盤の局面を作り](https://johnmorrisdotca.github.io/narabe/builder.html)、ゲームと棋譜をその場で確かめて、element、iframe、module、React 19、Vue、Svelte、Angular、HTML、URL用のコードをコピーできます。選んだ内容はURLに残り、埋め込みはストレージを読みません。`<narabe-board game="freestyle" grid="15" size="small">`は開始の盤を描きます。`moves`にJSONの手の配列を、`step`に手数を指定すると、途中の局面を見られます。

For Svelte, register the custom element in the browser.

Svelteでは、ブラウザーでカスタム要素を登録します。

```svelte
<script>
  import { onMount } from "svelte";
  onMount(() => { void import("@johnmorrisdotca/narabe/element/define"); });
</script>
<narabe-board game="freestyle" grid="15" size="small"></narabe-board>
```

The optional `@johnmorrisdotca/narabe/element` entry exports `NarabeBoard`, `defineBoard`, `parseEmbedMoves`, `NARABE_EMBED_OPTION_KEYS`, `NARABE_DRAW_OPTION_KEYS` and `NarabeElementOptions`. `@johnmorrisdotca/narabe/element/define` registers the tag and reexports that entry. `state` exposes the structured position; `options` accepts advanced native settings and SVG drawing options. See [the embed guide](docs/embeds.md).

任意の`@johnmorrisdotca/narabe/element`エントリーは、`NarabeBoard`、`defineBoard`、`parseEmbedMoves`、`NARABE_EMBED_OPTION_KEYS`、`NARABE_DRAW_OPTION_KEYS`、`NarabeElementOptions`をエクスポートします。`@johnmorrisdotca/narabe/element/define`はタグを登録し、同じ内容を再エクスポートします。`state`は構造化した局面を返し、`options`にはくわしいゲーム設定とSVG描画の設定を渡せます。[埋め込みのガイド](docs/embeds.md)もご覧ください。

For Vue, register the element in the browser and configure `isCustomElement` to accept `narabe-board`.

Vueでは、ブラウザーで要素を登録し、`isCustomElement`が`narabe-board`を受け付けるように設定します。

```vue
<script setup>
import { onMounted } from "vue";
onMounted(() => { void import("@johnmorrisdotca/narabe/element/define"); });
</script>
<template><narabe-board game="freestyle" grid="15" size="small"></narabe-board></template>
```

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [More examples / そのほかの例](docs/guides/more-examples.md) ([日本語](docs/guides/ja/more-examples.md)) | A CDN page, seeded games, captures, openings, pictures and colours<br>CDNのページ、シード付きの対局、石の取り、序盤ルール、画像と色 |
| [Engine, React, drawing, saving / エンジン・React・描画・保存](docs/guides/react-drawing-saving.md) ([日本語](docs/guides/ja/react-drawing-saving.md)) | The engine alone, moving pieces, the React hook, SVG boards and saved games<br>エンジンだけの使い方、駒の移動、Reactフック、SVGの盤、棋譜の保存 |
| [The games / ゲーム一覧](docs/guides/games.md) ([日本語](docs/guides/ja/games.md)) | All fifty-two games by family and key<br>52種類すべてのゲームを系統とキーで一覧 |
| [Command line / コマンドライン](docs/guides/command-line.md) ([日本語](docs/guides/ja/command-line.md)) | Every command and option<br>すべてのコマンドとオプション |
| [API at a glance / APIの一覧](docs/guides/api-overview.md) ([日本語](docs/guides/ja/api-overview.md)) | Exports by task, and finding games by kind<br>用途別のエクスポートと、種類からゲームを探す方法 |
| [Architecture / 構成](docs/guides/architecture.md) ([日本語](docs/guides/ja/architecture.md)) | How the source is laid out<br>ソースの配置 |
| [Accessibility / アクセシビリティ](docs/guides/accessibility.md) ([日本語](docs/guides/ja/accessibility.md)) | What the drawing provides and where it falls short<br>描画が用意するものと足りない点 |
| [Plain HTML and CDNs / 通常の HTML と CDN](docs/guides/html-and-cdn.md) ([日本語](docs/guides/ja/html-and-cdn.md)) | One script tag from jsDelivr or unpkg<br>jsDelivr か unpkg の script タグ1つで使います |
| [Vite and webpack / Vite と webpack](docs/guides/bundlers.md) ([日本語](docs/guides/ja/bundlers.md)) | Install it and show a board in a bundled project<br>インストールして、バンドラーを使うプロジェクトで盤面を表示します |
| [Embed in an iframe / iframe で埋め込む](docs/guides/embed-in-an-iframe.md) ([日本語](docs/guides/ja/embed-in-an-iframe.md)) | A board position, with no code of your own<br>コードを書かずに、局面を置きます |
| [React, Vue, Svelte and Angular / React、Vue、Svelte、Angular](docs/guides/frameworks.md) ([日本語](docs/guides/ja/frameworks.md)) | The board element in each framework<br>各フレームワークで盤の要素を使います |
| [TypeScript and Node / TypeScript と Node](docs/guides/typescript-and-node.md) ([日本語](docs/guides/ja/typescript-and-node.md)) | The types, and the rules on a server<br>型定義と、サーバーでのルールの使い方です |
| [Embedding / 埋め込み](docs/embeds.md) | The board element and its options<br>盤の要素とオプション |

## Examples / 例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The engine runs anywhere JavaScript does and draws nothing, so nothing here needs a browser or a network unless it says so.

実行できるTypeScriptとJavaScriptの例は、`pnpm test:readme`でビルドしたパッケージを使って型チェックと実行をします。`// →`の後は実際の出力です。エンジンはJavaScriptが動く場所なら使え、何も描きません。断りがない限り、ブラウザーもネットワークも不要です。

More are in [More examples](docs/guides/more-examples.md).

ほかの例は[そのほかの例](docs/guides/ja/more-examples.md)にあります。

### Play a few moves / 何手か打つ

A game is a value, `playMove` returns the next one, and an illegal move returns the state it was given, so a caller tests `next === state` and never needs a `try`:

ゲームは1つの値です。`playMove`は次の局面を返します。認められない手では元の局面が返るため、`next === state`で判断でき、`try`は不要です。

```ts
import { createGame, playMove, pointName, RULE_VARIANTS } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: RULE_VARIANTS.renju, size: 15 });
for (const [row, col] of [[7, 7], [7, 8], [6, 7], [8, 8], [6, 6]]) game = playMove(game, { row, col });
console.log(game.toPlay, game.status, game.moves.length);     // → white playing 5
console.log(pointName(15, { row: 7, col: 7 }));               // → H8
console.log(playMove(game, { row: 7, col: 7 }) === game);     // → true: an occupied point changes nothing
```

### Renju's forbidden moves / 連珠の禁じ手

Black may not make a double three, a double four or an overline in Renju; the engine knows which points are forbidden now, and why. Black has three in a row either way through H8 here, so H8 is a double three:

連珠の黒は、三々、四々、長連を打てません。エンジンは、いま打てない点とその理由を知っています。この例では、黒がH8を通る2方向に石を2つずつ持つため、H8は三々です。

```ts
import { createGame, forbiddenPoints, forbiddenReason, playMove, pointName } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "renju", size: 15 });
// Black builds two open twos, crossing at H8; White plays out of the way.
for (const [row, col] of [[7, 5], [0, 0], [7, 6], [0, 2], [5, 7], [0, 4], [6, 7], [0, 6]]) game = playMove(game, { row, col });
const [point] = forbiddenPoints(game);
console.log(pointName(15, point!), forbiddenReason(game, point!));     // → H8 doubleThree
console.log(playMove(game, point!) === game);                          // → true: the move is refused
```

### Where a piece may go / 駒を動かせる場所

For a game of moving pieces, `turnChoices` says what the player to move may do, and `pieceMoves` where one piece may go. A board needs nothing else to highlight moves:

駒を動かすゲームでは、`turnChoices`が手番の人のできることを、`pieceMoves`が1つの駒の行き先を返します。手を強調表示するのに、盤の側で必要な情報はこれだけです。

```ts
import { createGame, movePiece, pieceMoves, turnChoices } from "@johnmorrisdotca/narabe";

let game = createGame({ variant: "checkers" });
const choices = turnChoices(game);
if (choices?.kind !== "move") throw new Error("checkers is a game of moving pieces");
console.log(choices.kind, choices.count, choices.narrowedBy);             // → move 7 null
const from = choices.pieces[0]!;
console.log(pieceMoves(game, from));                                      // → [ { row: 3, col: 0 }, { row: 3, col: 2 } ]
game = movePiece(game, from, pieceMoves(game, from)[0]!);
console.log(game.toPlay);                                                 // → white
```

### A hook for React / Reactのフック

`useNarabe` holds one game's state and its moves. It draws nothing, so the board is yours:

`useNarabe`は1局の局面と手を保持します。何も描かないので、盤は自分で作ります。

```tsx no-run
import { useNarabe } from "@johnmorrisdotca/narabe/react";
import { boardSvg } from "@johnmorrisdotca/narabe/draw";

export function Reversi() {
  const { state, choices, play, undo, canUndo, reset } = useNarabe({ variant: "reversi" });
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: boardSvg(state, { legal: true }) }} />
      <p>{choices?.kind === "place" ? `${choices.points.length} places to play` : state.status}</p>
      <button onClick={() => play(choices!.points[0]!)} disabled={choices === null}>First legal move</button>
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={() => reset()}>New game</button>
    </>
  );
}
```

### Use the command line / コマンドラインで使う

Every command is a function of its arguments, and the same seed plays the same game on every machine:

どのコマンドも引数だけで動きが決まります。同じシードなら、どのコンピューターでも同じ対局になります。

```sh
npx @johnmorrisdotca/narabe play renju --size 9 --seed 7 --lang en
```

```text
renju on 9 by 9, seed 7: 52 moves.
  A B C D E F G H J
9 X O O . X O . . X
8 . O X O . X X X .
7 . O X X . . X X .
6 X O O O O O X . .
5 X X . O . . X O X
4 . X O . X X . . X
3 O . O O X X O . .
2 X O O . X . . . O
1 . O O . O O O X .
White won by line.
```

X is Black and O is White, and the random play is the same on every machine. The other commands are in [The command line](docs/guides/command-line.md).

Xが黒、Oが白です。ランダムな対局はどのコンピューターでも同じです。ほかのコマンドは[コマンドライン](docs/guides/ja/command-line.md)にあります。

## The games / ゲーム一覧

All fifty-two, by family and key, are in [The games](docs/guides/games.md). To search them by rule tags, see [Find games by kind](docs/guides/api-overview.md#find-games-by-kind).

52種類すべてを系統とキーで並べた一覧は、[ゲーム一覧](docs/guides/ja/games.md)にあります。ルールのタグで探すには、[種類からゲームを探す](docs/guides/ja/api-overview.md#種類からゲームを探す)をご覧ください。

## API

The [documentation](https://johnmorrisdotca.github.io/narabe/docs/) has bilingual guides, local search, public signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/narabe/api.html) preserves export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/narabe/docs/)には、2つの言語のガイド、サイト内検索、公開している型と引数と戻り値、確認済みの例があります。`pnpm docs:site`でソースから作ります。[APIの索引](https://johnmorrisdotca.github.io/narabe/api.html)は、各エクスポートへの以前のリンクを残しています。

The signatures by task are in [The API at a glance](docs/guides/api-overview.md). `@johnmorrisdotca/narabe/draw` draws boards, `@johnmorrisdotca/narabe/react` is the React hook, `@johnmorrisdotca/narabe/catalogue` searches the games, and deeper modules such as `@johnmorrisdotca/narabe/rules/go` are reachable by path.

用途別の一覧は[APIの一覧](docs/guides/ja/api-overview.md)にあります。`@johnmorrisdotca/narabe/draw`は盤を描き、`@johnmorrisdotca/narabe/react`はReactフック、`@johnmorrisdotca/narabe/catalogue`はゲーム検索です。`@johnmorrisdotca/narabe/rules/go`のような深いモジュールも、パスで読み込めます。

## Theming / テーマ

`boardSvg` paints with CSS variables that each have a default, so a page
restyles a board from outside: `--nb-wood`, `--nb-wood-deep`, `--nb-line`,
`--nb-cell-light`, `--nb-cell-dark`, `--nb-black`, `--nb-white`, `--nb-accent`,
`--nb-good`, `--nb-hot` and `--nb-worm`. Set them on the element holding the SVG
or on any ancestor. The engine and the React hook draw nothing, so have no
theme.

`boardSvg`は、それぞれに初期値があるCSS変数で色を塗ります。ページの側から盤の色を変えられます。変数は`--nb-wood`、`--nb-wood-deep`、`--nb-line`、`--nb-cell-light`、`--nb-cell-dark`、`--nb-black`、`--nb-white`、`--nb-accent`、`--nb-good`、`--nb-hot`、`--nb-worm`です。SVGを入れた要素か、その親の要素に設定します。エンジンとReactフックは何も描かないので、テーマはありません。

## Limits / 上限

| Limit / 上限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Games<br>ゲーム | 52 | `RULE_VARIANT_LIST` |
| Players<br>対局者 | two colours, Black and White<br>黒と白の2色 | `STONES` |
| Board sides<br>盤の一辺 | 3 to 19; each game offers some of them<br>3から19。ゲームごとに使える大きさが違います | `ALL_BOARD_SIZES`, `boardSizesFor(variant)` |
| Rule sets of checkers and draughts<br>チェッカーとドラフツのルール | 6 | `VARIANT_SPECS[…].checkers` |
| Opening protocols besides none<br>序盤ルール（なしを除く） | 7 | `OPENING_RULE_LIST` |
| A seed<br>シード | a whole number below 2,147,483,648, when the engine draws one<br>エンジンが選ぶ場合は2,147,483,648未満の整数 | `SEED_RANGE` |
| The command line's seed<br>コマンドラインのシード | a whole number from 0 to 2,147,483,647<br>0から2,147,483,647までの整数 | |
| The command line's `--games`<br>コマンドラインの`--games` | 1 to 10,000<br>1から10,000 | |

`createGame` brings settings that disagree with their game into line (a pinned
line length wins over the player's choice, an opening the game does not offer
falls back to free) rather than refusing them, and every move function returns
the state it was given when a move is not allowed.

`createGame`は、ゲームに合わない設定を断らず、合うように直します（ゲームで決まっているそろえる数は利用者の指定より優先し、そのゲームにない序盤ルールは自由になります）。どの手の関数も、認められない手では元の局面を返します。

## Accessibility / アクセシビリティ

A board is a picture, so what a person who cannot see it hears, and what a person who cannot point at it can do, are the host's to build; the package gives it what it needs to.

盤は画像です。見えない人に何を読み上げるか、指し示せない人がどう操作するかは、使う側で作ります。このパッケージは、そのために必要なものを用意します。

What the drawing provides, and where it is known to fall short, is in [the accessibility guide](docs/guides/accessibility.md).

描画が用意するものと、分かっている不足は、[アクセシビリティのガイド](docs/guides/ja/accessibility.md)にあります。

## Browser support / 対応ブラウザー

Any browser from the last few years: the engine needs ES2020 and nothing else,
and the SVG is plain SVG with CSS variables. It also runs in Node 22 and later,
Deno and Bun, and is tested in Node 22 and 24 on Linux, macOS and Windows,
installed from the tarball npm makes. The demo is a static page with no build
step beyond the package's own, and its tests run in Chromium and WebKit,
Safari's engine.

ここ数年のブラウザーで使えます。エンジンに必要なのはES2020だけで、SVGはCSS変数を使う普通のSVGです。Node 22以降、Deno、Bunでも動きます。npmが作るtarballから入れた状態で、Linux、macOS、WindowsのNode 22と24でテストしています。デモは、パッケージ自体のビルド以外の手順がない静的ページで、テストはChromiumとWebKit（Safariのエンジン）で実行します。

## Languages / 言語

The engine speaks in constants, never in words: `RULE_VARIANTS.renju`,
`WIN_REASONS.captures`. Names, rules text and pictures belong to the app that
shows the games, in its own languages; the names in [the games table](docs/guides/games.md) are the
ones [Itsutsu](https://itsutsu.com/games) uses, and the demo page has its own
English and Japanese.

エンジンは言葉ではなく定数でやり取りします。例は`RULE_VARIANTS.renju`や`WIN_REASONS.captures`です。名前、ルール文、画像は、ゲームを見せるアプリが自分の言語で持ちます。ゲーム一覧の名前は[Itsutsu](https://itsutsu.com/games)で使っているもので、デモには独自の英語と日本語があります。

The command line speaks English,
Japanese and French (`--lang`, or the environment's language); the replay
element's few words (its title, buttons and step) are in the same three,
following its `lang`. **The Japanese and French are not yet reviewed by a
native reader. Corrections welcome.** The command-line strings and game tags are
listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and
[docs/strings-fr.md](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/narabe/issues/new?template=fix-a-translation.md)
for fixing one.

コマンドラインは英語、日本語、フランス語に対応します（`--lang`か環境の言語）。再生用の要素にあるわずかな文言（タイトル、ボタン、手数）も同じ3言語で、`lang`に従います。**日本語とフランス語は、まだ母語話者の確認を受けていません。修正を歓迎します。** コマンドラインの文言とゲームのタグは、英語と並べて[docs/strings-ja.md](./docs/strings-ja.md)と[docs/strings-fr.md](./docs/strings-fr.md)にあります。直すための[issueテンプレート](https://github.com/johnmorrisdotca/narabe/issues/new?template=fix-a-translation.md)もあります。

## Roadmap / 今後の予定

- **narabe-bots**, the computer players, as a companion package beside this
  one (`@johnmorrisdotca/narabe-bots`): graded players from a random mover to
  a threat-space search, and specialists for Reversi, Go, draughts and the
  races. Apart, so that a project that wants only the rules never downloads a
  search
  **narabe-bots**。このパッケージと並ぶ、コンピューターの打ち手のパッケージ（`@johnmorrisdotca/narabe-bots`）です。ランダムな打ち手から脅威を読む探索まで強さを分け、リバーシ、囲碁、ドラフツ、競走ゲーム専用の打ち手も用意します。ルールだけ使いたい場合に探索をダウンロードしないよう、分けます。
- Seeded choices through [Tane](https://github.com/johnmorrisdotca/tane), the
  family's seeded-random package
  このシリーズのシード付き乱数パッケージ[Tane](https://github.com/johnmorrisdotca/tane)を使った選択
- Standard notations in and out: SGF for Go, PDN for draughts, RIF records for
  renju
  標準の棋譜形式の読み書き。囲碁のSGF、ドラフツのPDN、連珠のRIF
- A board component for React on top of `turnChoices` and `boardSvg`
  `turnChoices`と`boardSvg`を使うReactの盤コンポーネント
- More games: Pente
  ゲームの追加: Pente

Ideas and pull requests are welcome.

アイデアとプルリクエストを歓迎します。

## Architecture / 構成

Every game is a row of data in the variants table, and the engine reads the
row, never the game's name, so games that share a mechanism share its code.
The engine itself (`engine.ts`) is small: it asks one module under `rules/`
for each mechanic (lines, captures, flips, checkers, Go and the rest) and
every function returns a new game. The rules are checked a second way by
`simulation/`, which plays whole games and restates each family's rules by
hand, so a wrong row cannot agree with itself.

どのゲームもルール一覧の表の1行です。エンジンはゲームの名前ではなく行の内容を読むため、同じ仕組みを持つゲームは同じコードを使います。エンジン本体（`engine.ts`）は小さく、仕組みごとに`rules/`のモジュールを使い、どの関数も新しいゲームを返します。ルールは`simulation/`でもう一度確かめます。ゲームを最後まで打ち、系統ごとのルールを手で書き直して照合するため、間違った行が自分自身と一致して通ることはありません。

Every source file is listed in [the architecture guide](docs/guides/architecture.md).

すべてのソースファイルは[構成のガイド](docs/guides/ja/architecture.md)にあります。

<a name="the-name"></a>

## The name / 名前

*Narabe* (並べ) is Japanese for "line them up", the command form of *naraberu*
(並べる), to set things in a row or side by side. It is the second half of
*gomoku-narabe* (五目並べ), five in a row, and is said in three beats,
*na-ra-be*. Most of the games here are won by lining stones up, which is why
the package carries it.

*Narabe*（並べ）は、*naraberu*（並べる）の命令形です。物を一列や横並びに置くことを指します。五目並べの後半で、*na-ra-be*と3拍で読みます。ここにあるゲームの多くは石を並べると勝つため、この名前にしました。

## Where it comes from, and where it is used / 由来と使われている場所

It is the rules behind [Itsutsu](https://itsutsu.com), a site where people play
all of these games against each other and against graded computer players, and
it is the same code the site runs: Itsutsu installs this package at a released
version. The [demo](https://johnmorrisdotca.github.io/narabe/) plays any of
them in the browser.

[Itsutsu](https://itsutsu.com)を動かしているルールです。Itsutsuでは、これらのゲームで人と対戦したり、強さを選べるコンピューターと遊んだりできます。サイトで動くのも同じコードで、Itsutsuはこのパッケージの公開版をインストールしています。[デモ](https://johnmorrisdotca.github.io/narabe/)では、どのゲームもブラウザーで遊べます。

**Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/narabe/issues/new?template=add-my-project.md).**

**どこかで使っていますか。[お知らせください](https://github.com/johnmorrisdotca/narabe/issues/new?template=add-my-project.md)。**

### Used by / 使っているプロジェクト

- [Itsutsu](https://itsutsu.com), which installs this package at a released version and runs every one of its games on it.
  [Itsutsu](https://itsutsu.com)は、このパッケージの公開版をインストールし、すべてのゲームを動かしています。

That is the whole list so far. Using Narabe in something? Open an [*Add my project*](https://github.com/johnmorrisdotca/narabe/issues/new?template=add-my-project.md) issue and we will add you.

今のところはこれだけです。Narabeを使っていますか。[*Add my project*](https://github.com/johnmorrisdotca/narabe/issues/new?template=add-my-project.md)のissueを開いてください。追加します。

### The family / シリーズ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Narabe is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Narabe は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Narabe.** All the demos share one header and footer and link to each other.

**このパッケージは Narabe です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check             # Biome, strict types, build, Vitest coverage, packed package and source size
pnpm test:coverage     # run Vitest and write the V8 coverage report to coverage/
NARABE_TEST_PORT=8801 pnpm test:demo  # build the demo and run Playwright with axe and screenshots
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it, install the tarball, and use it as published
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm site && pnpm docs:site  # build the demo and documentation with Narabe's palette
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

`pnpm lint` checks formatting and lint rules with Biome, and `pnpm format` applies safe fixes. The Vitest coverage floors are in `vitest.config.ts`. Playwright compares the screenshot baselines in the pinned Linux Chromium environment used by CI and runs axe in Chromium and WebKit.

`pnpm lint`はBiomeで書式とlintのルールを確認し、`pnpm format`は安全な修正を適用します。Vitestのカバレッジの下限は`vitest.config.ts`にあります。Playwrightは、CIと同じ固定バージョンのLinux Chromiumの環境でスクリーンショットを基準の画像と比較し、ChromiumとWebKitでaxeを実行します。

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs. [CONTRIBUTING.md](./CONTRIBUTING.md) also says how to add a game.

画像は管理者のMacで撮り、見た目が変わったときだけ撮り直します。画像は`docs/images`にあり、npmでインストールするパッケージには入りません。ゲームの追加方法は[CONTRIBUTING.md](./CONTRIBUTING.md)にもあります。

## Contributing / 貢献

See [CONTRIBUTING.md](./CONTRIBUTING.md), which also says how to add a game. In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md)をご覧ください。ゲームの追加方法もあります。pushする前に`pnpm check`を実行してください（[開発](#development--開発)をご覧ください）。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md)をご覧ください。

The latest release, 1.6.1, stops buttons, tabs and other controls being selected as text when they are pressed or dragged; 1.6.0 added a tagged game catalogue that can be searched by name or kind; 1.5.1 let Go play a snapback; 1.5.0 added French to the command line and the replay element; 1.4.0 added Nine Men's Morris, Breakthrough, Lines of Action and Amazons.

最新の1.6.1では、ボタンやタブなどを押したりドラッグしたりしても、文字が選択されないようにしました。1.6.0で名前や種類で探せるタグ付きのゲーム一覧を追加しました。1.5.1で囲碁のウッテガエシを打てるようにし、1.5.0でコマンドラインと再生用の要素にフランス語を追加し、1.4.0でNine Men's Morris、Breakthrough、Lines of Action、Amazonsを追加しました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris

[MIT](./LICENSE)ライセンスです。

The code is the only thing that ships: the package carries no data, art or sound of anyone else's, and the demo's pictures are drawn by the package.

配布するのはコードだけです。パッケージにはほかの人のデータ、画像、音は含まれません。デモの画像はパッケージが描いています。
