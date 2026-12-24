import vue from "@vitejs/plugin-vue";

// `narabe-board` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "narabe-board" } } })],
};
