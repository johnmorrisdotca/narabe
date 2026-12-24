---
title: Plain HTML and CDNs
section: how-to
order: 13
description: Show a board position on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN registers the `<narabe-board>` element, and the element draws the position its attributes name.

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

## Notes

- Use `<script type="module">`. The element is an ES module.
- The address names the major version (`@1`), so a release that changes what you use is one you choose.
- A move is a row and a column, counted from 0 at the top left.
