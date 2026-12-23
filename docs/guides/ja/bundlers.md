---
title: Vite と webpack
section: how-to
order: 14
description: パッケージをインストールして、Vite か webpack のプロジェクトで盤面を表示します。
---

まずインストールします。

```sh
npm install @johnmorrisdotca/narabe
```

## Vite

ページです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Narabe with Vite</title>
  </head>
  <body>
    <div id="narabe"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。Vite は設定なしでこの入口をビルドできます。

```ts no-check
import "@johnmorrisdotca/narabe/element/define";

const board = document.createElement("narabe-board");
for (const [name, value] of Object.entries({
  game: "freestyle",
  grid: "9",
  moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.querySelector("#narabe")!.append(board);
```

## webpack

入口のファイルです。要素は DOM で作るので、HTML は要りません。

```js no-check
import "@johnmorrisdotca/narabe/element/define";

const board = document.createElement("narabe-board");
for (const [name, value] of Object.entries({
  game: "freestyle",
  grid: "9",
  moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.body.append(board);
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
