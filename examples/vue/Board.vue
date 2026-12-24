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
