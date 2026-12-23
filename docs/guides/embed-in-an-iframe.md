---
title: Embed in an iframe
section: how-to
order: 15
description: Show a board position on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It shows one position with its replay buttons, and keeps it apart from your page's styles.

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

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `game` | the name of a game, such as `freestyle` or `reversi` | `freestyle` |
| `grid` | the cells on a side, where the game has a choice | the game's own |
| `moves` | a JSON array of moves | an empty record |
| `step` | a position of the record, from 0 | the last one |
| `last-move`, `winning-line`, `controls` | `true`, `false` | `true` |
| `legal`, `forbidden` | `true`, `false` | `false` |
| `width` | pixels, 100 to 2000 | `480` |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `auto`, `light`, `dark` | `auto` |

## Notes

- Give the frame a `title` and a size. The height here is the width plus 150 pixels, for the replay buttons and the credit line.
- The frame stores nothing and loads nothing from another site.
