---
title: 通常の HTML と CDN
section: how-to
order: 13
description: jsDelivr か unpkg の script タグ1つで、ページに局面を表示します。
---

ビルドは要りません。CDN のモジュールの script 1つで `<narabe-board>` 要素が登録され、要素は属性に書いた局面を描きます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Narabe from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/narabe@1/dist/element-define.js"></script>
<narabe-board
  game="freestyle"
  grid="9"
  moves='[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]'
  width="480"
  lang="en"
></narabe-board>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Narabe from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/narabe@1/dist/element-define.js"></script>
<narabe-board
  game="freestyle"
  grid="9"
  moves='[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]'
  width="480"
  lang="en"
></narabe-board>
  </body>
</html>
```

## 注意

- `<script type="module">` を使います。この要素は ES モジュールです。
- アドレスにはメジャーバージョン（`@1`）を入れます。使い方が変わるリリースは、自分で選んだときだけ入ります。
- 手は行と列で書きます。左上が 0 です。
