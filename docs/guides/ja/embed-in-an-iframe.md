---
title: iframe で埋め込む
section: how-to
order: 15
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つで局面を表示できます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。局面と再生ボタンが表示され、ページのスタイルとも切り離されます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Narabe in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/narabe/embed/?game=freestyle&amp;grid=9&amp;moves=%5B%7B%22row%22%3A4%2C%22col%22%3A4%7D%2C%7B%22row%22%3A4%2C%22col%22%3A5%7D%2C%7B%22row%22%3A5%2C%22col%22%3A4%7D%5D&amp;width=480&amp;lang=en"
  title="Narabe: freestyle"
  width="480"
  height="630"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## アドレス

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `game` | ゲームの名前（`freestyle`、`reversi` など） | `freestyle` |
| `grid` | 1辺のマス数（大きさを選べるゲームのみ） | ゲームごとの既定値 |
| `moves` | 手を並べた JSON の配列 | 手なし |
| `step` | 何手目の局面か（0 から） | 最後の局面 |
| `last-move`, `winning-line`, `controls` | `true`, `false` | `true` |
| `legal`, `forbidden` | `true`, `false` | `false` |
| `width` | ピクセル（100〜2000） | `480` |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `auto`, `light`, `dark` | `auto` |

## 注意

- iframe には `title` と大きさを付けます。この例の高さは、再生ボタンとクレジットの分として、幅に 150 ピクセルを足した値です。
- この iframe は何も保存せず、ほかのサイトから何も読み込みません。
