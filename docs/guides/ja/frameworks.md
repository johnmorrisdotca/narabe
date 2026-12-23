---
title: React、Vue、Svelte、Angular
section: how-to
order: 16
description: React、Vue、Svelte、Angular で、パッケージの要素を使って局面を表示します。
---

`<narabe-board>` は通常のカスタム要素なので、どのフレームワークでも表示できます。`element/define` を読み込むと登録されます。React の状態でゲームを持つ方法は、[React、描画、保存](react-drawing-saving.md) を読んでください。

## React

`Board.tsx`

```tsx
import "@johnmorrisdotca/narabe/element/define";
import { createElement } from "react";

export function Board() {
  return createElement("narabe-board", {
    game: "freestyle",
    grid: "9",
    moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
    width: "480",
    lang: "en",
  });
}
```

いつもどおりに載せます。

```tsx
import { createRoot } from "react-dom/client";
import { Board } from "./Board";

createRoot(document.getElementById("app")!).render(<Board />);
```

## Vue

`Board.vue`

```vue
<script setup lang="ts">
import "@johnmorrisdotca/narabe/element/define";

const board = {
  game: "freestyle",
  grid: "9",
  moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
  width: "480",
  lang: "en",
};
</script>

<template>
  <narabe-board v-bind="board"></narabe-board>
</template>
```

```ts no-check
import { createApp } from "vue";
import Board from "./Board.vue";

createApp(Board).mount("#app");
```

このタグが Vue のコンポーネントではないことを設定します。

```js no-check
import vue from "@vitejs/plugin-vue";

// `narabe-board` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "narabe-board" } } })],
};
```

## Svelte

`Board.svelte` (Svelte 5)

```svelte
<script lang="ts">
  import "@johnmorrisdotca/narabe/element/define";

  const board = {
    game: "freestyle",
    grid: "9",
    moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
    width: "480",
    lang: "en",
  };
</script>

<narabe-board {...board}></narabe-board>
```

```ts no-check
import { mount } from "svelte";
import Board from "./Board.svelte";

mount(Board, { target: document.getElementById("app")! });
```

## Angular

`board.component.ts`

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/narabe/element/define";

@Component({
  selector: "app-board",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<narabe-board
    [attr.game]="board['game']"
    [attr.grid]="board['grid']"
    [attr.moves]="board['moves']"
    [attr.width]="board['width']"
    [attr.lang]="board['lang']"
  ></narabe-board>`,
})
export class BoardComponent {
  board = {
    game: "freestyle",
    grid: "9",
    moves: '[{"row":4,"col":4},{"row":4,"col":5},{"row":5,"col":4}]',
    width: "480",
    lang: "en",
  };
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { BoardComponent } from "./board.component";

void bootstrapApplication(BoardComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

ページがない環境で読み込んでもこのパッケージは何もしないので、これらのコンポーネントはサーバーでも描画できます。Next.js の App Router では、コンポーネントのファイルの先頭に `"use client"` を書きます。
