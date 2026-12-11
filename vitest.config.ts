import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,js}"],
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/simulation/**", "src/test-support.ts"],
      reporter: ["text", "json-summary", "html"],
    },
    // The simulator plays every game out many times over; a slow runner needs longer than five seconds for it.
    testTimeout: 60_000,
  },
});
